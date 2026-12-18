import base64
import gzip
import hashlib
import hmac
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import urllib.error
import urllib.request
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, quote, unquote, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(ROOT, "data")
DB_PATH = os.environ.get("GUIDE_DB", os.path.join(DATA_DIR, "guide.db"))
ADMINS = {u.strip().lower() for u in os.environ.get("GUIDE_ADMIN", "").split(",") if u.strip()}
TRUST_PROXY = os.environ.get("GUIDE_TRUST_PROXY", "") == "1"
FORCE_SECURE = os.environ.get("GUIDE_SECURE", "") == "1"
OSRM_URL = os.environ.get("GUIDE_OSRM", "https://router.project-osrm.org").rstrip("/")
SESSION_DAYS = 30
MAX_SESSIONS = 10
MAX_BODY = 64 * 1024
PBKDF2_ROUNDS = 240000
GZIP_TYPES = {".html", ".css", ".js", ".json", ".svg", ".txt", ".webmanifest"}
CSP = (
    "default-src 'self'; "
    "script-src 'self' https://cdnjs.cloudflare.com{hashes}; "
    "style-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com; "
    "img-src 'self' data: blob: https://upload.wikimedia.org https://commons.wikimedia.org https://server.arcgisonline.com https://cdnjs.cloudflare.com; "
    "connect-src 'self' https://api.open-meteo.com https://air-quality-api.open-meteo.com https://router.project-osrm.org; "
    "frame-src https://www.youtube-nocookie.com https://www.google.com; "
    "media-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
)
INLINE_SCRIPT_RE = re.compile(rb"<script>(.*?)</script>", re.S)
KSA_BOX = (15.0, 33.5, 34.0, 56.5)
STATIC_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".ico": "image/x-icon",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".mp3": "audio/mpeg",
    ".txt": "text/plain; charset=utf-8",
    ".webmanifest": "application/manifest+json",
}
USERNAME_RE = re.compile(r"^[A-Za-z0-9_.\-؀-ۿ]{3,24}$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
PLACE_RE = re.compile(r"^[a-z0-9_-]{2,32}$")

SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name TEXT NOT NULL,
  pass_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  is_admin INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS trips (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  days TEXT NOT NULL,
  start_date TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'planned',
  rating INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS favorites (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  place_id TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (user_id, place_id)
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  username TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  reply TEXT NOT NULL DEFAULT '',
  replied INTEGER NOT NULL DEFAULT 0,
  created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS routes (
  key TEXT PRIMARY KEY,
  km REAL NOT NULL,
  minutes REAL NOT NULL,
  legs TEXT NOT NULL,
  created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_trips_user ON trips(user_id);
CREATE INDEX IF NOT EXISTS idx_messages_user ON messages(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
"""


class ApiError(Exception):
    def __init__(self, status, code):
        super().__init__(code)
        self.status = status
        self.code = code


def now_ms():
    return int(time.time() * 1000)


def connect():
    db = sqlite3.connect(DB_PATH, timeout=10)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def init_db():
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with connect() as db:
        db.execute("PRAGMA journal_mode = WAL")
        db.executescript(SCHEMA)
        cols = {r[1] for r in db.execute("PRAGMA table_info(trips)")}
        if "km" not in cols:
            db.execute("ALTER TABLE trips ADD COLUMN km REAL NOT NULL DEFAULT 0")


def hash_password(password, salt_hex=None):
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, PBKDF2_ROUNDS)
    return digest.hex(), salt.hex()


def token_hash(token):
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def is_admin(row):
    return bool(row["is_admin"]) or row["username"].lower() in ADMINS


def user_json(row):
    return {
        "id": row["id"],
        "username": row["username"],
        "displayName": row["display_name"],
        "isAdmin": is_admin(row),
        "created": row["created"],
    }


def trip_json(row):
    return {
        "id": row["id"],
        "name": row["name"],
        "days": json.loads(row["days"]),
        "start": row["start_date"],
        "status": row["status"],
        "rating": row["rating"],
        "note": row["note"],
        "km": row["km"],
        "created": row["created"],
        "updated": row["updated"],
    }


def message_json(row, admin=False):
    data = {
        "id": row["id"],
        "topic": row["topic"],
        "message": row["message"],
        "reply": row["reply"],
        "replied": bool(row["replied"]),
        "date": row["created"],
        "name": row["name"],
        "username": row["username"],
    }
    if admin:
        data["email"] = row["email"]
    return data


def clean_text(value, limit):
    if not isinstance(value, str):
        return ""
    return value.strip()[:limit]


def clean_days(value):
    if not isinstance(value, list) or not 1 <= len(value) <= 10:
        raise ApiError(HTTPStatus.BAD_REQUEST, "bad_days")
    days = []
    for day in value:
        if not isinstance(day, list) or len(day) > 30:
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_days")
        items = []
        for place in day:
            if not isinstance(place, str) or not PLACE_RE.match(place):
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_days")
            items.append(place)
        days.append(items)
    return days


def clean_trip(body, partial=False):
    out = {}
    if not partial or "name" in body:
        name = clean_text(body.get("name"), 40)
        if not name:
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_name")
        out["name"] = name
    if not partial or "days" in body:
        out["days"] = json.dumps(clean_days(body.get("days")), ensure_ascii=False)
    if "start" in body:
        start = body.get("start") or ""
        if start and not DATE_RE.match(str(start)):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_date")
        out["start_date"] = start
    if "status" in body:
        status = body.get("status")
        if status not in ("planned", "done"):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_status")
        out["status"] = status
    if "rating" in body:
        try:
            rating = int(body.get("rating") or 0)
        except (TypeError, ValueError):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_rating")
        out["rating"] = max(0, min(5, rating))
    if "note" in body:
        out["note"] = clean_text(body.get("note"), 500)
    if "km" in body:
        try:
            out["km"] = round(max(0.0, min(20000.0, float(body.get("km") or 0))), 1)
        except (TypeError, ValueError):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_km")
    return out


def parse_float(value, lo, hi):
    try:
        v = float(value)
    except (TypeError, ValueError):
        return None
    return v if lo <= v <= hi else None


def fetch_json(url, timeout=8):
    req = urllib.request.Request(url, headers={"User-Agent": "Rahhal/1.0", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=timeout) as res:
        return json.loads(res.read().decode("utf-8"))


weather_cache = {}
weather_lock = threading.Lock()
WX_FULL = "temperature_2m,relative_humidity_2m,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_speed_10m,wind_direction_10m,visibility"
WX_SMALL = "temperature_2m,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m"


def get_weather(lat, lon):
    key = "%.2f,%.2f" % (lat, lon)
    stamp = time.time()
    with weather_lock:
        hit = weather_cache.get(key)
        if hit and hit[1] is None and stamp - hit[0] < 60:
            raise ApiError(HTTPStatus.BAD_GATEWAY, "weather_unavailable")
        if hit and hit[1] is not None and stamp - hit[0] < 600:
            return hit[1]
    base = (
        "https://api.open-meteo.com/v1/forecast?latitude=%.4f&longitude=%.4f&timezone=Asia%%2FRiyadh&forecast_days=16"
        "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset" % (lat, lon)
    )
    forecast = None
    for current in (WX_FULL, WX_SMALL):
        try:
            forecast = fetch_json(base + "&current=" + current)
            if forecast.get("current"):
                break
        except (urllib.error.URLError, OSError, ValueError):
            forecast = None
    if not forecast or not forecast.get("current"):
        with weather_lock:
            weather_cache[key] = (stamp, None)
        raise ApiError(HTTPStatus.BAD_GATEWAY, "weather_unavailable")
    air = None
    try:
        air = fetch_json("https://air-quality-api.open-meteo.com/v1/air-quality?latitude=%.4f&longitude=%.4f&current=dust,pm10" % (lat, lon))
    except (urllib.error.URLError, OSError, ValueError):
        air = None
    payload = {"forecast": forecast, "air": air}
    with weather_lock:
        if len(weather_cache) > 500:
            weather_cache.clear()
        weather_cache[key] = (stamp, payload)
    return payload


def get_route(db, points):
    key = ";".join("%.4f,%.4f" % p for p in points)
    row = db.execute("SELECT * FROM routes WHERE key = ? AND created > ?", (key, now_ms() - 30 * 86400000)).fetchone()
    if row:
        return {"km": row["km"], "minutes": row["minutes"], "legs": json.loads(row["legs"]), "source": "road"}
    url = "%s/route/v1/driving/%s?overview=false" % (OSRM_URL, quote(";".join("%.5f,%.5f" % (lon, lat) for lat, lon in points), safe=",;."))
    try:
        data = fetch_json(url, timeout=8)
    except (urllib.error.URLError, OSError, ValueError):
        raise ApiError(HTTPStatus.BAD_GATEWAY, "route_unavailable")
    routes = data.get("routes") if isinstance(data, dict) else None
    if data.get("code") != "Ok" or not routes:
        raise ApiError(HTTPStatus.BAD_GATEWAY, "route_unavailable")
    best = routes[0]
    legs = [round(leg.get("distance", 0) / 1000, 1) for leg in best.get("legs", [])]
    km = round(best.get("distance", 0) / 1000, 1)
    minutes = round(best.get("duration", 0) / 60, 1)
    db.execute(
        "INSERT OR REPLACE INTO routes (key, km, minutes, legs, created) VALUES (?, ?, ?, ?, ?)",
        (key, km, minutes, json.dumps(legs), now_ms()),
    )
    return {"km": km, "minutes": minutes, "legs": legs, "source": "road"}


static_cache = {}


def static_entry(full, ext):
    st = os.stat(full)
    sig = (st.st_mtime_ns, st.st_size)
    hit = static_cache.get(full)
    if hit and hit["sig"] == sig:
        return hit
    entry = {"sig": sig, "etag": '"%x-%x"' % sig, "size": st.st_size, "gz": None, "csp": None}
    if ext in GZIP_TYPES:
        with open(full, "rb") as fh:
            raw = fh.read()
        if len(raw) > 1024:
            entry["gz"] = gzip.compress(raw, 6)
        if ext == ".html":
            hashes = "".join(
                " 'sha256-%s'" % base64.b64encode(hashlib.sha256(m.group(1)).digest()).decode("ascii")
                for m in INLINE_SCRIPT_RE.finditer(raw)
            )
            entry["csp"] = CSP.format(hashes=hashes)
    static_cache[full] = entry
    return entry


class RateLimiter:
    def __init__(self, limit, window):
        self.limit = limit
        self.window = window
        self.hits = {}
        self.lock = threading.Lock()

    def allow(self, key):
        stamp = time.time()
        with self.lock:
            if len(self.hits) > 5000:
                self.hits = {k: v for k, v in self.hits.items() if v and stamp - v[-1] < self.window}
            recent = [t for t in self.hits.get(key, []) if stamp - t < self.window]
            if len(recent) >= self.limit:
                self.hits[key] = recent
                return False
            recent.append(stamp)
            self.hits[key] = recent
            return True


auth_limiter = RateLimiter(20, 600)
user_limiter = RateLimiter(8, 600)
message_limiter = RateLimiter(8, 600)
lookup_limiter = RateLimiter(120, 600)


class Handler(BaseHTTPRequestHandler):
    server_version = "Rahhal"
    sys_version = ""
    protocol_version = "HTTP/1.1"
    timeout = 30

    def log_message(self, fmt, *args):
        sys.stderr.write("%s  %s\n" % (self.log_date_time_string(), fmt % args))

    def do_GET(self):
        self.dispatch("GET")

    def do_POST(self):
        self.dispatch("POST")

    def do_PUT(self):
        self.dispatch("PUT")

    def do_DELETE(self):
        self.dispatch("DELETE")

    def do_HEAD(self):
        self.dispatch("HEAD")

    def dispatch(self, method):
        path = urlparse(self.path).path
        if path.startswith("/api/"):
            self.handle_api(method, path[5:].strip("/"))
        elif method in ("GET", "HEAD"):
            self.serve_static(path, method == "HEAD")
        else:
            self.send_json(HTTPStatus.METHOD_NOT_ALLOWED, {"error": "method"})

    def is_secure(self):
        return FORCE_SECURE or (TRUST_PROXY and self.headers.get("X-Forwarded-Proto", "") == "https")

    def common_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=(self), payment=()")
        if self.is_secure():
            self.send_header("Strict-Transport-Security", "max-age=31536000")

    def send_json(self, status, payload, cookies=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.common_headers()
        for cookie in cookies or []:
            self.send_header("Set-Cookie", cookie)
        self.end_headers()
        self.wfile.write(body)

    def serve_static(self, path, head_only):
        rel = unquote(path).lstrip("/") or "index.html"
        if rel.endswith("/"):
            rel += "index.html"
        parts = [p for p in rel.split("/") if p]
        blocked = not parts or any(p.startswith(".") for p in parts) or parts[0] in ("data", "__pycache__")
        full = os.path.realpath(os.path.join(ROOT, *parts)) if parts else ROOT
        ext = os.path.splitext(full)[1].lower()
        if blocked or not full.startswith(ROOT + os.sep) or ext not in STATIC_TYPES or not os.path.isfile(full):
            self.send_error_page()
            return
        entry = static_entry(full, ext)
        query = urlparse(self.path).query
        if ext == ".html":
            cache = "no-cache"
        elif ext in (".js", ".css"):
            cache = "public, max-age=31536000, immutable" if "v=" in query else "no-cache"
        else:
            cache = "public, max-age=2592000"
        if self.headers.get("If-None-Match") == entry["etag"]:
            self.send_response(HTTPStatus.NOT_MODIFIED)
            self.send_header("ETag", entry["etag"])
            self.send_header("Cache-Control", cache)
            self.send_header("Content-Length", "0")
            self.common_headers()
            self.end_headers()
            return
        use_gz = entry["gz"] is not None and "gzip" in self.headers.get("Accept-Encoding", "")
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", STATIC_TYPES.get(ext) or mimetypes.guess_type(full)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(len(entry["gz"]) if use_gz else entry["size"]))
        self.send_header("Cache-Control", cache)
        self.send_header("ETag", entry["etag"])
        if entry["gz"] is not None:
            self.send_header("Vary", "Accept-Encoding")
        if use_gz:
            self.send_header("Content-Encoding", "gzip")
        if entry["csp"]:
            self.send_header("Content-Security-Policy", entry["csp"])
        self.common_headers()
        self.end_headers()
        if head_only:
            return
        if use_gz:
            self.wfile.write(entry["gz"])
            return
        with open(full, "rb") as fh:
            while True:
                chunk = fh.read(65536)
                if not chunk:
                    break
                self.wfile.write(chunk)

    def send_error_page(self):
        body = "<!DOCTYPE html><meta charset=utf-8><title>404</title><p style='font-family:sans-serif'>الصفحة غير موجودة &middot; Page not found</p><p><a href='/'>Home</a></p>".encode("utf-8")
        self.send_response(HTTPStatus.NOT_FOUND)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.common_headers()
        self.end_headers()
        self.wfile.write(body)

    def client_ip(self):
        if TRUST_PROXY:
            forwarded = self.headers.get("X-Forwarded-For", "")
            if forwarded:
                return forwarded.split(",")[-1].strip()
        return self.client_address[0]

    def check_request(self, method):
        if method not in ("POST", "PUT", "DELETE"):
            return
        origin = self.headers.get("Origin")
        if origin:
            host = (self.headers.get("X-Forwarded-Host") if TRUST_PROXY else None) or self.headers.get("Host", "")
            if urlparse(origin).netloc.lower() != host.lower():
                raise ApiError(HTTPStatus.FORBIDDEN, "bad_origin")
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length > 0 and not self.headers.get("Content-Type", "").startswith("application/json"):
            raise ApiError(HTTPStatus.UNSUPPORTED_MEDIA_TYPE, "bad_type")

    def read_body(self):
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length > MAX_BODY:
            raise ApiError(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, "too_large")
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_json")
        if not isinstance(data, dict):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_json")
        return data

    def session_token(self):
        raw = self.headers.get("Cookie")
        if not raw:
            return None
        cookie = SimpleCookie()
        try:
            cookie.load(raw)
        except Exception:
            return None
        morsel = cookie.get("sid")
        return morsel.value if morsel else None

    def cookie_header(self, token, max_age):
        secure = "; Secure" if self.is_secure() else ""
        return "sid=%s; Path=/; HttpOnly; SameSite=Lax; Max-Age=%d%s" % (token, max_age, secure)

    def current_user(self, db):
        token = self.session_token()
        if not token:
            return None
        row = db.execute(
            "SELECT users.* FROM sessions JOIN users ON users.id = sessions.user_id WHERE token_hash = ? AND expires > ?",
            (token_hash(token), now_ms()),
        ).fetchone()
        return row

    def require_user(self, db):
        user = self.current_user(db)
        if not user:
            raise ApiError(HTTPStatus.UNAUTHORIZED, "login_required")
        return user

    def start_session(self, db, user_id):
        token = secrets.token_urlsafe(32)
        stamp = now_ms()
        db.execute(
            "INSERT INTO sessions (token_hash, user_id, created, expires) VALUES (?, ?, ?, ?)",
            (token_hash(token), user_id, stamp, stamp + SESSION_DAYS * 86400000),
        )
        db.execute("DELETE FROM sessions WHERE expires < ?", (stamp,))
        db.execute(
            "DELETE FROM sessions WHERE user_id = ? AND token_hash NOT IN (SELECT token_hash FROM sessions WHERE user_id = ? ORDER BY created DESC LIMIT ?)",
            (user_id, user_id, MAX_SESSIONS),
        )
        return self.cookie_header(token, SESSION_DAYS * 86400)

    def handle_api(self, method, route):
        parts = route.split("/") if route else []
        try:
            self.check_request(method)
            body = self.read_body() if method in ("POST", "PUT") else {}
            with connect() as db:
                status, payload, cookies = self.route(db, method, parts, body)
            self.send_json(status, payload, cookies)
        except ApiError as err:
            self.send_json(err.status, {"error": err.code})
        except sqlite3.Error:
            self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": "db"})
        except Exception:
            self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": "generic"})

    def route(self, db, method, parts, body):
        head = parts[0] if parts else ""
        if head == "health" and method == "GET":
            return HTTPStatus.OK, {"ok": True, "db": "sqlite", "version": sqlite3.sqlite_version}, None
        if head == "register" and method == "POST":
            return self.api_register(db, body)
        if head == "login" and method == "POST":
            return self.api_login(db, body)
        if head == "logout" and method == "POST":
            token = self.session_token()
            if token:
                db.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash(token),))
            return HTTPStatus.OK, {"ok": True}, [self.cookie_header("", 0)]
        if head == "me":
            return self.api_me(db, method, body, parts[1:])
        if head == "trips":
            return self.api_trips(db, method, parts[1:], body)
        if head == "favorites":
            return self.api_favorites(db, method, parts[1:], body)
        if head == "messages":
            return self.api_messages(db, method, body)
        if head == "admin":
            return self.api_admin(db, method, parts[1:], body)
        if head == "weather" and method == "GET":
            return self.api_weather()
        if head == "route" and method == "GET":
            return self.api_route(db)
        raise ApiError(HTTPStatus.NOT_FOUND, "not_found")

    def query(self):
        return parse_qs(urlparse(self.path).query)

    def api_weather(self):
        q = self.query()
        lat = parse_float((q.get("lat") or [""])[0], KSA_BOX[0], KSA_BOX[1])
        lon = parse_float((q.get("lon") or [""])[0], KSA_BOX[2], KSA_BOX[3])
        if lat is None or lon is None:
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_point")
        if not lookup_limiter.allow("w:" + self.client_ip()):
            raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
        return HTTPStatus.OK, get_weather(lat, lon), None

    def api_route(self, db):
        raw = (self.query().get("p") or [""])[0]
        points = []
        for pair in raw.split(";"):
            bits = pair.split(",")
            if len(bits) != 2:
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_point")
            lat = parse_float(bits[0], KSA_BOX[0], KSA_BOX[1])
            lon = parse_float(bits[1], KSA_BOX[2], KSA_BOX[3])
            if lat is None or lon is None:
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_point")
            points.append((round(lat, 4), round(lon, 4)))
        if not 2 <= len(points) <= 25:
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_point")
        if not lookup_limiter.allow("r:" + self.client_ip()):
            raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
        return HTTPStatus.OK, get_route(db, points), None

    def api_register(self, db, body):
        if not auth_limiter.allow(self.client_ip()):
            raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
        username = clean_text(body.get("username"), 24)
        password = body.get("password") if isinstance(body.get("password"), str) else ""
        display = clean_text(body.get("displayName"), 40) or username
        if not USERNAME_RE.match(username):
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_username")
        if not 6 <= len(password) <= 128:
            raise ApiError(HTTPStatus.BAD_REQUEST, "bad_password")
        if db.execute("SELECT 1 FROM users WHERE username = ?", (username,)).fetchone():
            raise ApiError(HTTPStatus.CONFLICT, "username_taken")
        digest, salt = hash_password(password)
        try:
            cur = db.execute(
                "INSERT INTO users (username, display_name, pass_hash, salt, is_admin, created) VALUES (?, ?, ?, ?, ?, ?)",
                (username, display, digest, salt, 0, now_ms()),
            )
        except sqlite3.IntegrityError:
            raise ApiError(HTTPStatus.CONFLICT, "username_taken")
        user = db.execute("SELECT * FROM users WHERE id = ?", (cur.lastrowid,)).fetchone()
        cookie = self.start_session(db, user["id"])
        return HTTPStatus.CREATED, {"user": user_json(user)}, [cookie]

    def api_login(self, db, body):
        if not auth_limiter.allow(self.client_ip()):
            raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
        username = clean_text(body.get("username"), 24)
        password = body.get("password") if isinstance(body.get("password"), str) else ""
        if not user_limiter.allow(username.lower()):
            raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
        user = db.execute("SELECT * FROM users WHERE username = ?", (username,)).fetchone()
        if not user:
            hash_password(password or "x")
            raise ApiError(HTTPStatus.UNAUTHORIZED, "bad_credentials")
        digest, _ = hash_password(password, user["salt"])
        if not hmac.compare_digest(digest, user["pass_hash"]):
            raise ApiError(HTTPStatus.UNAUTHORIZED, "bad_credentials")
        cookie = self.start_session(db, user["id"])
        return HTTPStatus.OK, {"user": user_json(user)}, [cookie]

    def api_me(self, db, method, body, rest=None):
        if rest == ["delete"] and method == "POST":
            user = self.require_user(db)
            password = body.get("password") if isinstance(body.get("password"), str) else ""
            digest, _ = hash_password(password, user["salt"])
            if not hmac.compare_digest(digest, user["pass_hash"]):
                raise ApiError(HTTPStatus.UNAUTHORIZED, "bad_credentials")
            db.execute("DELETE FROM users WHERE id = ?", (user["id"],))
            return HTTPStatus.OK, {"ok": True}, [self.cookie_header("", 0)]
        if method == "GET":
            user = self.current_user(db)
            return HTTPStatus.OK, {"user": user_json(user) if user else None}, None
        if method == "PUT":
            user = self.require_user(db)
            display = clean_text(body.get("displayName"), 40)
            if not display:
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_name")
            db.execute("UPDATE users SET display_name = ? WHERE id = ?", (display, user["id"]))
            user = db.execute("SELECT * FROM users WHERE id = ?", (user["id"],)).fetchone()
            return HTTPStatus.OK, {"user": user_json(user)}, None
        raise ApiError(HTTPStatus.METHOD_NOT_ALLOWED, "method")

    def api_trips(self, db, method, rest, body):
        user = self.require_user(db)
        if method == "GET" and not rest:
            rows = db.execute("SELECT * FROM trips WHERE user_id = ? ORDER BY updated DESC", (user["id"],)).fetchall()
            return HTTPStatus.OK, {"trips": [trip_json(r) for r in rows]}, None
        if method == "POST" and not rest:
            if db.execute("SELECT COUNT(*) FROM trips WHERE user_id = ?", (user["id"],)).fetchone()[0] >= 200:
                raise ApiError(HTTPStatus.BAD_REQUEST, "too_many")
            data = clean_trip(body)
            stamp = now_ms()
            cur = db.execute(
                "INSERT INTO trips (user_id, name, days, start_date, status, rating, note, km, created, updated) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                (user["id"], data["name"], data["days"], data.get("start_date", ""), data.get("status", "planned"), data.get("rating", 0), data.get("note", ""), data.get("km", 0), stamp, stamp),
            )
            row = db.execute("SELECT * FROM trips WHERE id = ?", (cur.lastrowid,)).fetchone()
            return HTTPStatus.CREATED, {"trip": trip_json(row)}, None
        if len(rest) == 1 and rest[0].isdigit():
            trip_id = int(rest[0])
            row = db.execute("SELECT * FROM trips WHERE id = ? AND user_id = ?", (trip_id, user["id"])).fetchone()
            if not row:
                raise ApiError(HTTPStatus.NOT_FOUND, "not_found")
            if method == "GET":
                return HTTPStatus.OK, {"trip": trip_json(row)}, None
            if method == "PUT":
                data = clean_trip(body, partial=True)
                if data:
                    data["updated"] = now_ms()
                    cols = ", ".join("%s = ?" % k for k in data)
                    db.execute("UPDATE trips SET %s WHERE id = ?" % cols, (*data.values(), trip_id))
                row = db.execute("SELECT * FROM trips WHERE id = ?", (trip_id,)).fetchone()
                return HTTPStatus.OK, {"trip": trip_json(row)}, None
            if method == "DELETE":
                db.execute("DELETE FROM trips WHERE id = ?", (trip_id,))
                return HTTPStatus.OK, {"ok": True}, None
        raise ApiError(HTTPStatus.NOT_FOUND, "not_found")

    def api_favorites(self, db, method, rest, body):
        user = self.require_user(db)
        if method == "GET" and not rest:
            rows = db.execute("SELECT place_id, created FROM favorites WHERE user_id = ? ORDER BY created DESC", (user["id"],)).fetchall()
            return HTTPStatus.OK, {"favorites": [r["place_id"] for r in rows]}, None
        if method == "POST" and not rest:
            place = body.get("place")
            if not isinstance(place, str) or not PLACE_RE.match(place):
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_place")
            db.execute("INSERT OR IGNORE INTO favorites (user_id, place_id, created) VALUES (?, ?, ?)", (user["id"], place, now_ms()))
            return HTTPStatus.CREATED, {"ok": True}, None
        if method == "DELETE" and len(rest) == 1:
            db.execute("DELETE FROM favorites WHERE user_id = ? AND place_id = ?", (user["id"], rest[0]))
            return HTTPStatus.OK, {"ok": True}, None
        raise ApiError(HTTPStatus.NOT_FOUND, "not_found")

    def api_messages(self, db, method, body):
        user = self.current_user(db)
        if method == "GET":
            if not user:
                raise ApiError(HTTPStatus.UNAUTHORIZED, "login_required")
            rows = db.execute("SELECT * FROM messages WHERE user_id = ? ORDER BY created DESC", (user["id"],)).fetchall()
            return HTTPStatus.OK, {"messages": [message_json(r) for r in rows]}, None
        if method == "POST":
            if not message_limiter.allow(self.client_ip()):
                raise ApiError(HTTPStatus.TOO_MANY_REQUESTS, "slow_down")
            text = clean_text(body.get("message"), 1000)
            topic = clean_text(body.get("topic"), 60) or "-"
            name = clean_text(body.get("name"), 60) or (user["display_name"] if user else "")
            email = clean_text(body.get("email"), 120)
            if len(name) < 2:
                raise ApiError(HTTPStatus.BAD_REQUEST, "name")
            if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]{2,}", email):
                raise ApiError(HTTPStatus.BAD_REQUEST, "email_bad")
            if len(text) < 2:
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_message")
            cur = db.execute(
                "INSERT INTO messages (user_id, username, name, email, topic, message, created) VALUES (?, ?, ?, ?, ?, ?, ?)",
                (user["id"] if user else None, user["username"] if user else "", name, email, topic, text, now_ms()),
            )
            row = db.execute("SELECT * FROM messages WHERE id = ?", (cur.lastrowid,)).fetchone()
            return HTTPStatus.CREATED, {"message": message_json(row)}, None
        raise ApiError(HTTPStatus.METHOD_NOT_ALLOWED, "method")

    def api_admin(self, db, method, rest, body):
        user = self.require_user(db)
        if not is_admin(user):
            raise ApiError(HTTPStatus.FORBIDDEN, "forbidden")
        if rest == ["messages"] and method == "GET":
            rows = db.execute("SELECT * FROM messages ORDER BY replied ASC, created DESC LIMIT 500").fetchall()
            stats = {
                "users": db.execute("SELECT COUNT(*) FROM users").fetchone()[0],
                "trips": db.execute("SELECT COUNT(*) FROM trips").fetchone()[0],
                "messages": db.execute("SELECT COUNT(*) FROM messages").fetchone()[0],
            }
            return HTTPStatus.OK, {"messages": [message_json(r, admin=True) for r in rows], "stats": stats}, None
        if len(rest) == 3 and rest[0] == "messages" and rest[1].isdigit() and rest[2] == "reply" and method == "POST":
            reply = clean_text(body.get("reply"), 1000)
            if not reply:
                raise ApiError(HTTPStatus.BAD_REQUEST, "bad_reply")
            db.execute("UPDATE messages SET reply = ?, replied = 1 WHERE id = ?", (reply, int(rest[1])))
            row = db.execute("SELECT * FROM messages WHERE id = ?", (int(rest[1]),)).fetchone()
            if not row:
                raise ApiError(HTTPStatus.NOT_FOUND, "not_found")
            return HTTPStatus.OK, {"message": message_json(row, admin=True)}, None
        raise ApiError(HTTPStatus.NOT_FOUND, "not_found")


def make_admin(username):
    init_db()
    with connect() as db:
        cur = db.execute("UPDATE users SET is_admin = 1 WHERE username = ?", (username,))
        print("OK" if cur.rowcount else "User not found: %s" % username)


def main():
    args = sys.argv[1:]
    if len(args) == 2 and args[0] == "--make-admin":
        make_admin(args[1])
        return
    init_db()
    hosted = "PORT" in os.environ
    host = os.environ.get("HOST", "0.0.0.0" if hosted else "127.0.0.1")
    port = int(os.environ.get("PORT", args[0] if args and args[0].isdigit() else 8000))
    httpd = ThreadingHTTPServer((host, port), Handler)
    httpd.daemon_threads = True
    print("Rahhal is running on http://%s:%d  (SQLite: %s)" % ("localhost" if host in ("127.0.0.1", "0.0.0.0") else host, port, DB_PATH))
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
