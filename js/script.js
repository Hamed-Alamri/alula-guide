// #data.js
(() => {
  "use strict";

  const IMAGES = {
    hegra: { src: "media/hegra.jpg", by: "Franksuresh", page: "https://commons.wikimedia.org/wiki/File:20141006_143132_resized.jpg" },
    elephant: { src: "media/elephant-rock.jpg", by: "Lukas31", page: "https://commons.wikimedia.org/wiki/File:Elephant_Rock_Al_Ula.jpg" },
    maraya: { src: "media/maraya.jpg", by: "Z thomas", page: "https://commons.wikimedia.org/wiki/File:Maraya_Concert_Hall_20260130_5.jpg" },
    oldtown: { src: "media/old-town.jpg", by: "Richard Mortel", page: "https://commons.wikimedia.org/wiki/File:Al-Ula_Old_Town_2021.jpg" },
    dadan: { src: "media/dadan.jpg", by: "Richard Mortel", page: "https://commons.wikimedia.org/wiki/File:Ancient_site_of_Dadan_at_al-Ula%2C_1st_millenium_BCE%2C_Saudi_Arabia_1.jpg" },
    ikmah: { src: "media/ikmah.jpg", by: "Richard Mortel", page: "https://commons.wikimedia.org/wiki/File:Jabal_Ikmah%2C_ancient_Arabian_rock_art_and_inscription_site%3B_1st_millenium_BCE%3B_al-Ula%2C_Saudi_Arabia_%2819%29.jpg" },
    harrat: { src: "media/harrat.jpg", by: "Sammy Six", page: "https://commons.wikimedia.org/wiki/File:Al_Ula_%286748577917%29.jpg" },
    bannerPlaces: { src: "media/banner-places.jpg", by: "واس", page: "https://commons.wikimedia.org/wiki/File:%D9%82%D8%B5%D8%B1_%D8%A7%D9%84%D9%81%D8%B1%D9%8A%D8%AF.jpg" },
    bannerPlanner: { src: "media/banner-planner.jpg", by: "Sammy Six", page: "https://commons.wikimedia.org/wiki/File:Al_Ula_%286749309959%29.jpg" },
    bannerTips: { src: "media/banner-tips.jpg", by: "Richard Mortel", page: "https://commons.wikimedia.org/wiki/File:Ancient_site_of_Dadan_at_al-Ula%2C_1st_millenium_BCE%2C_Saudi_Arabia_36.jpg" },
    bannerContact: { src: "media/banner-contact.jpg", by: "Richard Mortel", page: "https://commons.wikimedia.org/wiki/File:Al-Ula_Old_Town_2021_Wikivoyage_banner.jpg" },
    filmPoster: { src: "media/film-poster.jpg", by: "Ahmad AlHasanat", page: "https://commons.wikimedia.org/wiki/File:Madain_Saleh_2017_02.jpg" },
    cta: { src: "media/cta.jpg", cut: true, by: "Sammy Six", page: "https://commons.wikimedia.org/wiki/File:Elephant_Rock_%286736020449%29.jpg" },
    turaifHero: { file: "At-Turaif_District_in_ad-Dir'iyah_(5).jpg", h: "16", sky: 0.16, by: "Radosław Botev" },
    turaif: { file: "At-Turaif_District_in_ad-Dir'iyah_(8).jpg", h: "64", by: "Radosław Botev" },
    masmak: { file: "Masmak_Fort_(12753717253).jpg", h: "81", by: "Francisco Anzola" },
    tuwaiq: { file: "Tuwaiq_Escarpment_(2981960802).jpg", h: "97", by: "Peter Dowley" },
    museum: { file: "National_Museum_Riyadh_(6781666263).jpg", h: "aa", by: "Sammy Six" },
    skyline: { file: "Riyadh_Skyline.jpg", h: "20", by: "B.alotaby" },
    jeddahHero: { file: "Old_Jeddah_(Al_Balad)_architecture_3_Feb_2022.jpg", h: "db", sky: 0, by: "Francisco Anzola" },
    balad: { file: "Traditional_architecture_in_old_Jeddah,_Saudi_Arabia_(34)_(50702710283).jpg", h: "8e", by: "Richard Mortel" },
    alawi: { file: "AlBalad_CoralHouses.JPG", h: "eb", by: "Jpatokal" },
    fountain: { file: "King_Fahd's_Fountain_Jeddah_Fountain_(5129797428).jpg", h: "00", by: "Basheer Olakara" },
    waterfront: { file: "Jeddah_Fountatain_1.jpg", h: "8f", by: "Mjakhro" },
    asirHero: { file: "Al_Souda_Hill_top_02.jpg", h: "6e", sky: 0, by: "Wikimedia Commons" },
    rijal: { file: "Rijal_Almaa_village_2021.jpg", h: "40", by: "Richard Mortel" },
    rijalMuseum: { file: "Rijal_Alma_village_from_the_inside,_2021.jpg", h: "d2", by: "Richard Mortel" },
    soudah: { file: "Al_Sawda_peak.jpg", h: "59", by: "Wikimedia Commons" },
    qarah: { file: "Jabal_Qara,_al-Ahsa_(10)_(50619816548).jpg", h: "1f", sky: 0.33, by: "Richard Mortel" },
    jawatha: { file: "Juwatha_Mosque,_ca._628._al-Ahsa_(9)_(50620580916).jpg", h: "f3", by: "Richard Mortel" },
    ibrahim: { file: "قصر_ابراهيم.jpg", h: "fc", by: "هيئة التراث" },
    qaisariya: { file: "سوق_القيصرية.jpg", h: "86", by: "Wikimedia Commons" },
    tabukHero: { file: "Tabuk_desert.jpg", h: "81", sky: 0.35, by: "DanyelODACI" },
    tabukCastle: { file: "قلعة_تبوك.jpg", h: "d5", by: "هيئة التراث" },
    disah: { file: "وادي_الديسة.jpg", h: "33", by: "Wikimedia Commons" },
    hailHero: { file: "View_from_A'arif_Fort_(51207881939).jpg", h: "7d", sky: 0.11, by: "Chad Nagle" },
    jubbah: { file: "Petroglyphs,_Jubbah_rock_art_site,_Saudi_Arabia_(1).jpg", h: "49", by: "Wikimedia Commons" },
    nayif: { file: "Example_of_ancient_Arabian_rock_art,_al-Nayif_Old_Palace_Museum,_Jubbah_(1).jpg", h: "f8", by: "Wikimedia Commons" },
    aarif: { file: "قلعة_عيرف.jpg", h: "d4", by: "هيئة التراث" },
    fawSite: { file: "موقع_الفاو_الأثري.jpg", h: "0f", by: "هيئة التراث" },
    najranHero: { file: "1قصر_الامارة_نجران.jpg", h: "3c", sky: 0.15, by: "هيئة التراث" },
    emara: { file: "Najran_Fort,_Saudi_Arabia.jpg", h: "1e", by: "Irshadpp" },
    ukhdood: { file: "Ancient_site_of_al-Ukhdud,_Najran,_Saudi_Arabia_(63).jpg", h: "c5", by: "Richard Mortel" },
    hima: { file: "Ancient_petroglyphs_at_Hima_Cultural_Area,_near_Najran,_Saudi_Arabia_(41).jpg", h: "77", by: "Richard Mortel" },
    uruq: { file: "Rub_al_khali_sunset_Nov_2007.jpg", h: "5c", by: "Javierblas" }
  };

  const REGIONS = [
    {
      id: "alula",
      theme: "alula",
      name: ["العُلا", "AlUla"],
      province: ["منطقة المدينة المنورة", "Madinah Province"],
      lat: 26.6086,
      lon: 37.9232,
      zoom: 11,
      hero: "cta",
      card: "hegra",
      tagline: ["واحة التاريخ والنجوم", "An oasis of history and stars"],
      lead: [
        "وادٍ من الحجر الرملي يحفظ مقابر الأنباط المنحوتة، وبلدةً من الطين عمرها قرون، وسماءً من أصفى سماوات العالم.",
        "A sandstone valley that guards carved Nabataean tombs, a centuries-old mud-brick town and one of the clearest night skies on Earth."
      ],
      intro: [
        [
          "العُلا ليست معلمًا واحدًا تزوره ثم تمضي، بل وادٍ طويل عبرته قوافل البخور قبل أكثر من ألفي عام، واستوطنته مملكتا دادان ولحيان ثم الأنباط، فبقيت آثارهم منحوتة في الصخر حتى اليوم.",
          "AlUla is not a single landmark you visit and leave. It is a long valley crossed by incense caravans more than two thousand years ago, settled by the kingdoms of Dadan and Lihyan and then by the Nabataeans, whose work is still carved into the rock today."
        ],
        [
          "بعيدًا عن أضواء المدن، تصفو سماء العُلا في ليالي الشتاء حتى ترى المجرة بعينك المجردة، ولهذا صارت من أشهر وجهات رصد النجوم في المنطقة.",
          "Far from city lights, AlUla's winter nights are clear enough to see the Milky Way with the naked eye, which has made it one of the region's best-known stargazing destinations."
        ]
      ],
      season: ["من أكتوبر إلى مارس", "October to March"],
      climate: { hi: [21, 24, 28, 32, 36, 39, 40, 40, 37, 33, 27, 22], lo: [5, 7, 11, 15, 20, 23, 24, 24, 21, 16, 11, 6] },
      facts: [
        { v: 110, suffix: "+", label: ["مقبرة نبطية في الحِجر", "Nabataean tombs at Hegra"] },
        { v: 52, label: ["مترًا ارتفاع جبل الفيل", "metres: height of Elephant Rock"] },
        { v: 9740, label: ["مترًا مربعًا من المرايا تكسو مرايا", "square metres of mirrors on Maraya"] },
        { v: 900, label: ["بيت طيني في البلدة القديمة", "mud-brick houses in the Old Town"] }
      ],
      timeline: [
        [["الألفية الأولى ق.م", "1st millennium BCE"], ["دادان ولحيان", "Dadan and Lihyan"], ["تقوم في الوادي مملكتا دادان ولحيان، وتترك نقوشها على صخور جبل عكمة.", "The kingdoms of Dadan and Lihyan rise in the valley and leave their inscriptions on the rocks of Jabal Ikmah."]],
        [["القرن الأول ق.م", "1st century BCE"], ["الأنباط في الحِجر", "The Nabataeans at Hegra"], ["ينحت الأنباط مقابرهم الضخمة في الحجر الرملي ويزيّنون واجهاتها.", "The Nabataeans carve their monumental tombs into the sandstone and decorate their façades."]],
        [["القرن الثاني عشر", "12th century"], ["البلدة القديمة", "The Old Town"], ["تنشأ بلدة الطين على طريق الحج بين دمشق ومكة، ويسكنها الناس حتى الثمانينات.", "The mud-brick town grows on the pilgrim road between Damascus and Makkah and stays inhabited until the 1980s."]],
        [["2008", "2008"], ["أول موقع سعودي في اليونسكو", "Saudi Arabia's first UNESCO site"], ["تُدرج الحِجر في قائمة التراث العالمي، لتكون أول موقع في المملكة يدخل القائمة.", "Hegra is inscribed on the World Heritage List, the first site in the Kingdom to join it."]],
        [["2019", "2019"], ["مرايا", "Maraya"], ["يكتمل بناء قاعة مرايا، ثم تدخل موسوعة غينيس بوصفها أكبر مبنى مكسو بالمرايا في العالم.", "Maraya is completed and enters Guinness World Records as the largest mirrored building in the world."]]
      ],
      tips: [
        ["احجز جولتي الحِجر ودادان مسبقًا، خاصة في الإجازات.", "Book the Hegra and Dadan tours in advance, especially during holidays."],
        ["ليالي الشتاء باردة، فاحمل سترة إن كنت ستبقى لرصد النجوم.", "Winter nights are cold, so bring a jacket if you stay for stargazing."],
        ["المسافات بين المعالم طويلة، والسيارة أسهل وسيلة للتنقل.", "Distances between sites are long, and a car is the easiest way around."]
      ],
      extras: { film: "z8A0LpX7_yM", poster: "filmPoster", sound: "media/desert-wind.mp3" }
    },
    {
      id: "riyadh", film: { id: "BHemRvVSFIE", poster: "turaif", title: ["جولة مصوّرة في حي الطريف", "A filmed walk through At-Turaif"], text: ["مشاهد من حي الطريف في الدرعية، أول عاصمة للدولة السعودية وأحد مواقع التراث العالمي.", "Footage of At-Turaif in Diriyah, the first capital of the Saudi state and a World Heritage Site."] },
      theme: "riyadh",
      name: ["الرياض", "Riyadh"],
      province: ["منطقة الرياض", "Riyadh Province"],
      lat: 24.7136,
      lon: 46.6753,
      zoom: 9,
      hero: "turaifHero",
      card: "turaif",
      tagline: ["قلب نجد وعاصمة المملكة", "The heart of Najd and the nation's capital"],
      lead: [
        "مدينة تمتد من أطلال الطين في الدرعية إلى أبراج الزجاج، وتحيط بها جبال طويق التي تنتهي فجأة عند حافة العالم.",
        "A city that stretches from the mud-brick ruins of Diriyah to towers of glass, ringed by the Tuwaiq mountains that end abruptly at the Edge of the World."
      ],
      intro: [
        [
          "في الدرعية على ضفاف وادي حنيفة قامت الدولة السعودية الأولى عام 1727، ومن قصر المصمك بدأت قصة توحيد المملكة عام 1902. اليوم تحفظ الرياض هذا التاريخ في متاحفها وأحيائها القديمة.",
          "The First Saudi State was founded in 1727 at Diriyah on the banks of Wadi Hanifa, and the story of the Kingdom's unification began at Masmak Fortress in 1902. Today Riyadh keeps that history alive in its museums and old quarters."
        ],
        [
          "وخارج المدينة تنتظرك صحراء نجد بجبالها ورمالها الحمراء، وأشهرها منحدرات طويق الشاهقة.",
          "Beyond the city lies the Najd desert with its escarpments and red sands, most famously the towering cliffs of Tuwaiq."
        ]
      ],
      season: ["من نوفمبر إلى مارس", "November to March"],
      climate: { hi: [20, 23, 28, 33, 40, 43, 44, 44, 41, 35, 27, 22], lo: [8, 11, 15, 20, 26, 28, 29, 29, 26, 21, 14, 10] },
      facts: [
        { v: 1727, year: true, label: ["قيام الدولة السعودية الأولى في الدرعية", "the First Saudi State is founded at Diriyah"] },
        { v: 1902, year: true, label: ["استعادة الملك عبدالعزيز للرياض", "King Abdulaziz recaptures Riyadh"] },
        { v: 2010, year: true, label: ["إدراج حي الطريف في قائمة اليونسكو", "At-Turaif joins the UNESCO list"] },
        { v: 302, label: ["مترًا ارتفاع برج المملكة", "metres: height of Kingdom Centre"] }
      ],
      timeline: [
        [["القرن الخامس عشر", "15th century"], ["تأسيس الدرعية", "Diriyah is founded"], ["تنشأ الدرعية على ضفاف وادي حنيفة وسط واحات النخيل.", "Diriyah grows on the banks of Wadi Hanifa among palm groves."]],
        [["1727", "1727"], ["الدولة السعودية الأولى", "The First Saudi State"], ["تصبح الدرعية عاصمة للدولة السعودية الأولى حتى عام 1818.", "Diriyah becomes the capital of the First Saudi State until 1818."]],
        [["1902", "1902"], ["استعادة الرياض", "Riyadh recaptured"], ["يدخل الملك عبدالعزيز الرياض ويستعيد قصر المصمك.", "King Abdulaziz enters Riyadh and retakes Masmak Fortress."]],
        [["1932", "1932"], ["توحيد المملكة", "Unification"], ["يُعلن توحيد المملكة العربية السعودية وتصبح الرياض عاصمتها.", "The Kingdom of Saudi Arabia is proclaimed, with Riyadh as its capital."]],
        [["2010", "2010"], ["الطريف في اليونسكو", "At-Turaif and UNESCO"], ["يُدرج حي الطريف في الدرعية في قائمة التراث العالمي.", "At-Turaif District in Diriyah is inscribed on the World Heritage List."]]
      ],
      tips: [
        ["زر الدرعية والمصمك بعد العصر، فالحرارة أخف والإضاءة أجمل.", "Visit Diriyah and Masmak in the late afternoon, when it is cooler and the light is softer."],
        ["حافة العالم تحتاج سيارة مرتفعة ووقتًا كافيًا قبل الغروب.", "The Edge of the World needs a high-clearance car and plenty of time before sunset."],
        ["المترو يربط كثيرًا من أحياء الرياض ويوفّر عناء الزحام.", "The metro links many of Riyadh's districts and saves you the traffic."]
      ]
    },
    {
      id: "jeddah", film: { id: "KJgYXgxx35A", poster: "alawi", title: ["نكهات جدة التاريخية", "The flavours of Historic Jeddah"], text: ["الشيف بسمة الخريجي تأخذك بين أزقة البلد وأسواقها لتتذوق نكهات عمرها قرون.", "Chef Basma Elkhereiji takes you through the lanes and markets of Al-Balad to taste centuries-old flavours."] },
      theme: "jeddah",
      name: ["جدة", "Jeddah"],
      province: ["منطقة مكة المكرمة", "Makkah Province"],
      lat: 21.5292,
      lon: 39.1611,
      zoom: 11,
      hero: "jeddahHero",
      card: "balad",
      tagline: ["عروس البحر الأحمر", "The bride of the Red Sea"],
      lead: [
        "بيوت من الحجر المرجاني ورواشين خشبية في جدة التاريخية، وكورنيش طويل يطل على البحر الأحمر حيث ترتفع أطول نافورة في العالم.",
        "Coral-stone houses and wooden rawasheen in Historic Jeddah, and a long corniche on the Red Sea where the world's tallest fountain rises."
      ],
      intro: [
        [
          "اتخذها الخليفة عثمان بن عفان ميناءً لمكة المكرمة عام 647م، فصارت بوابة الحجاج القادمين بحرًا، وتجارتهم صنعت مدينة مفتوحة على العالم.",
          "Caliph Uthman ibn Affan made Jeddah the port of Makkah in 647 CE. It became the gateway for pilgrims arriving by sea, and their trade built a city open to the world."
        ],
        [
          "امشِ في أزقة البلد مساءً، ثم انتقل إلى الواجهة البحرية لتشاهد الغروب فوق البحر.",
          "Walk the lanes of Al-Balad in the evening, then head to the waterfront to watch the sun set over the sea."
        ]
      ],
      season: ["من نوفمبر إلى مارس", "November to March"],
      climate: { hi: [29, 29, 31, 33, 35, 37, 38, 37, 36, 35, 32, 30], lo: [19, 19, 20, 22, 25, 26, 28, 28, 27, 24, 22, 20] },
      facts: [
        { v: 647, year: true, label: ["اتخاذ جدة ميناءً لمكة", "Jeddah becomes the port of Makkah"] },
        { v: 2014, year: true, label: ["إدراج جدة التاريخية في قائمة اليونسكو", "Historic Jeddah joins the UNESCO list"] },
        { v: 312, label: ["مترًا أقصى ارتفاع لمياه نافورة الملك فهد", "metres: maximum height of King Fahd's Fountain"] }
      ],
      timeline: [
        [["647م", "647 CE"], ["ميناء مكة", "The port of Makkah"], ["يختار الخليفة عثمان جدة ميناءً لمكة المكرمة.", "Caliph Uthman chooses Jeddah as the port of Makkah."]],
        [["القرن التاسع عشر", "19th century"], ["عصر الرواشين", "The age of the rawasheen"], ["تزدهر بيوت التجار الكبيرة بحجرها المرجاني ونوافذها الخشبية.", "Large merchant houses of coral stone and carved wooden windows flourish."]],
        [["الثمانينيات", "1980s"], ["النافورة", "The fountain"], ["تبدأ نافورة الملك فهد العمل على الواجهة البحرية.", "King Fahd's Fountain begins operating on the waterfront."]],
        [["2014", "2014"], ["جدة في اليونسكو", "Jeddah and UNESCO"], ["تُدرج جدة التاريخية في قائمة التراث العالمي.", "Historic Jeddah is inscribed on the World Heritage List."]]
      ],
      tips: [
        ["البلد أجمل بعد المغرب حين تُضاء الأزقة وتفتح المحلات.", "Al-Balad is at its best after sunset when the lanes light up and shops open."],
        ["الرطوبة عالية في الصيف، فاجعل جولاتك صباحًا أو مساءً.", "Humidity is high in summer, so plan walks for morning or evening."],
        ["النافورة تُضاء ليلًا وتُرى من أغلب الكورنيش.", "The fountain is lit at night and visible from most of the corniche."]
      ]
    },
    {
      id: "asir", film: { id: "GS5lcy5eCfY", poster: "soudah", title: ["أبها فوق الغيم", "Abha above the clouds"], text: ["مشاهد من أبها وجبال عسير التي تتجاوز ألفي متر فوق سطح البحر.", "Scenes from Abha and the Asir mountains, more than two thousand metres above sea level."] },
      theme: "asir",
      name: ["عسير", "Asir"],
      province: ["منطقة عسير", "Asir Province"],
      lat: 18.2164,
      lon: 42.5053,
      zoom: 10,
      hero: "asirHero",
      card: "rijal",
      tagline: ["جبال الضباب وألوان القط العسيري", "Mountains of mist and the colours of Al-Qatt"],
      lead: [
        "قمم خضراء يعلوها الضباب، وقرى حجرية تتدرج على السفوح، وجدران مرسومة بألوان القط العسيري.",
        "Green peaks crowned with mist, stone villages stepping down the slopes and walls painted in the colours of Al-Qatt Al-Asiri."
      ],
      intro: [
        [
          "ترتفع جبال السروات في عسير لتقترب من ثلاثة آلاف متر، فتبقى حرارتها معتدلة صيفًا وتكسوها غابات العرعر.",
          "The Sarawat mountains in Asir climb close to three thousand metres, keeping summers mild and the slopes covered in juniper forest."
        ],
        [
          "وفي قراها رسمت النساء على جدران البيوت نقوش القط العسيري، الفن الذي أدرجته اليونسكو عام 2017 في قائمة التراث الثقافي غير المادي.",
          "In its villages, women painted the walls with Al-Qatt Al-Asiri, the art that UNESCO added to its Intangible Cultural Heritage list in 2017."
        ]
      ],
      season: ["الصيف من يونيو إلى سبتمبر، وتصلح للزيارة طوال العام", "Summer, June to September, though good all year"],
      climate: { hi: [19, 21, 23, 25, 29, 31, 31, 30, 28, 25, 22, 20], lo: [8, 9, 11, 13, 15, 17, 18, 18, 16, 12, 10, 9] },
      facts: [
        { v: 3000, prefix: "~", label: ["متر تقريبًا ارتفاع قمة السودة", "metres: approximate height of Al-Soudah"] },
        { v: 2017, year: true, label: ["إدراج القط العسيري في قائمة اليونسكو", "Al-Qatt Al-Asiri inscribed by UNESCO"] },
        { v: 2015, year: true, label: ["دخول رجال ألمع القائمة التمهيدية للتراث العالمي", "Rijal Almaa added to the tentative list"] }
      ],
      tips: [
        ["احمل سترة حتى في الصيف، فالضباب يخفض الحرارة بسرعة.", "Bring a jacket even in summer, as the mist drops the temperature quickly."],
        ["طرق العقبات منحدرة ومتعرجة، فقد بحذر خاصة وقت الضباب.", "Mountain passes are steep and winding, so drive carefully, especially in fog."],
        ["زر رجال ألمع صباحًا قبل أن يزدحم الطريق.", "Visit Rijal Almaa in the morning before the road gets busy."]
      ]
    },
    {
      id: "ahsa", film: { id: "fr8L0MPM9dw", poster: "qarah", title: ["كنوز أكبر واحة في العالم", "Treasures of the world's largest oasis"], text: ["جولة في واحة الأحساء بنخيلها الذي يتجاوز مليونين ونصف المليون نخلة.", "A journey through Al-Ahsa Oasis and its more than 2.5 million palm trees."] },
      theme: "ahsa",
      name: ["الأحساء", "Al-Ahsa"],
      province: ["المنطقة الشرقية", "Eastern Province"],
      lat: 25.3833,
      lon: 49.5867,
      zoom: 10,
      hero: "qarah",
      card: "qarah",
      tagline: ["أكبر واحة نخيل في العالم", "The world's largest palm oasis"],
      lead: [
        "ملايين النخيل وعيون الماء، وجبل تتخلله كهوف باردة، وأسواق عتيقة في قلب الهفوف.",
        "Millions of palms and natural springs, a mountain riddled with cool caves and old markets in the heart of Hofuf."
      ],
      intro: [
        [
          "واحة الأحساء مسكونة منذ آلاف السنين، وأدرجتها اليونسكو في قائمة التراث العالمي عام 2018 بوصفها مشهدًا ثقافيًا متطورًا يجمع النخيل والقنوات والقلاع والأسواق.",
          "Al-Ahsa Oasis has been inhabited for thousands of years. UNESCO inscribed it on the World Heritage List in 2018 as an evolving cultural landscape of palms, canals, forts and markets."
        ],
        [
          "وتسجلها موسوعة غينيس أكبر واحة نخيل قائمة بذاتها في العالم، بنحو مليونين ونصف المليون نخلة.",
          "Guinness World Records lists it as the largest self-contained palm oasis in the world, with around two and a half million palms."
        ]
      ],
      season: ["من نوفمبر إلى مارس، وموسم التمور في الصيف", "November to March, with the date harvest in summer"],
      climate: { hi: [21, 24, 29, 34, 40, 44, 45, 45, 42, 37, 29, 23], lo: [9, 11, 15, 20, 25, 28, 29, 29, 26, 21, 15, 11] },
      facts: [
        { v: 2018, year: true, label: ["إدراج واحة الأحساء في قائمة اليونسكو", "Al-Ahsa Oasis joins the UNESCO list"] },
        { v: 2.5, suffix: "M", label: ["نخلة تقريبًا في الواحة", "palm trees in the oasis, approximately"] },
        { v: 628, year: true, label: ["تاريخ تقريبي لبناء مسجد جواثا", "approximate date of Jawatha Mosque"] }
      ],
      tips: [
        ["كهوف جبل القارة لطيفة الحرارة حتى في الظهيرة.", "The caves of Jabal Al-Qarah stay pleasant even at midday."],
        ["جرّب الأرز الحساوي وتمر الخلاص من أسواق الهفوف.", "Try Hasawi rice and Khalas dates in the markets of Hofuf."],
        ["سوق القيصرية يغلق وقت الظهيرة ويعود مساءً.", "Al-Qaisariya Souq closes at midday and reopens in the evening."]
      ]
    },
    {
      id: "tabuk", film: { id: "NGspW_QNcuM", poster: "disah", title: ["وادي الديسة", "Wadi Al-Disah"], text: ["مشاهد من وادي الديسة بين جباله الرملية وينابيعه ونخيله.", "Scenes from Wadi Al-Disah, between its sandstone mountains, springs and palms."] },
      theme: "tabuk",
      name: ["تبوك", "Tabuk"],
      province: ["منطقة تبوك", "Tabuk Province"],
      lat: 28.3835,
      lon: 36.5662,
      zoom: 8,
      hero: "tabukHero",
      card: "tabukCastle",
      tagline: ["بوابة الشمال بين الجبال والبحر", "The northern gateway between mountains and sea"],
      lead: [
        "أودية عميقة بين جبال الحجر الرملي، وصحراء حسمى بلونها الوردي، وقلعة على طريق الحج الشامي.",
        "Deep canyons between sandstone mountains, the rose-coloured desert of Hisma and a fort on the old Syrian pilgrim road."
      ],
      intro: [
        [
          "كانت تبوك محطة رئيسية على طريق الحج الشامي، ولا تزال قلعتها في وسط المدينة شاهدة على ذلك.",
          "Tabuk was a major stop on the Syrian pilgrimage route, and its fort in the city centre still bears witness to that."
        ],
        [
          "وجنوبها وغربها تمتد مناظر طبيعية مدهشة، من وادي الديسة بعيونه ونخيله إلى صحراء حسمى وجبالها المنحوتة.",
          "To the south and west lie striking landscapes, from Wadi Al-Disah with its springs and palms to the Hisma desert and its sculpted mountains."
        ]
      ],
      season: ["من أكتوبر إلى أبريل", "October to April"],
      climate: { hi: [18, 21, 25, 30, 34, 37, 38, 38, 36, 31, 24, 19], lo: [4, 6, 9, 13, 18, 21, 23, 23, 20, 15, 9, 5] },
      facts: [
        { v: 4, label: ["فصول واضحة، وشتاء بارد قد تنخفض فيه الحرارة إلى الصفر", "distinct seasons, with cold winters that can reach freezing"] },
        { v: 260, prefix: "~", label: ["كم تقريبًا بين تبوك ووادي الديسة", "km, roughly, from Tabuk to Wadi Al-Disah"] }
      ],
      tips: [
        ["الشتاء بارد ليلًا، فاحمل ملابس دافئة.", "Winter nights are cold, so pack warm clothes."],
        ["وادي الديسة يحتاج سيارة دفع رباعي، ولا تدخله وقت السيول.", "Wadi Al-Disah needs a 4x4, and stay out of it during flash floods."],
        ["صحراء حسمى من أجمل أماكن رصد النجوم في المملكة.", "The Hisma desert is one of the Kingdom's finest stargazing spots."]
      ]
    },
    {
      id: "hail", film: { id: "gyDrjxM-nJk", poster: "jubbah", title: ["الفن الصخري في جبة", "The rock art of Jubbah"], text: ["نقوش جبل أم سنمان في جبة، أشهر مواقع الفن الصخري في المملكة.", "The engravings of Jabal Umm Sinman in Jubbah, the Kingdom's best-known rock art site."] },
      theme: "hail",
      name: ["حائل", "Ha'il"],
      province: ["منطقة حائل", "Ha'il Province"],
      lat: 27.5219,
      lon: 41.6907,
      zoom: 8,
      hero: "hailHero",
      card: "jubbah",
      tagline: ["رسوم على الصخر منذ آلاف السنين", "Pictures carved in stone for thousands of years"],
      lead: [
        "مدينة بين جبلي أجا وسلمى، وقلاع طينية على التلال، ونقوش صخرية في جبة تروي حكاية الإنسان الأول في الجزيرة العربية.",
        "A city between the Aja and Salma mountains, mud forts on the hills and rock art at Jubbah that tells the story of early people in Arabia."
      ],
      intro: [
        [
          "في جبة والشويمس آلاف الرسوم المحفورة لبشر وحيوانات، أدرجتها اليونسكو عام 2015 في قائمة التراث العالمي باسم الفن الصخري في منطقة حائل.",
          "At Jubbah and Shuwaymis, thousands of engraved figures of people and animals were inscribed by UNESCO in 2015 as the Rock Art in the Hail Region."
        ],
        [
          "واشتهرت حائل بالكرم وبقصص حاتم الطائي، وتحيط بها جبال الجرانيت ورمال النفود الكبير.",
          "Ha'il is famed for hospitality and the tales of Hatim al-Tai, and is surrounded by granite mountains and the sands of the Great Nafud."
        ]
      ],
      season: ["من نوفمبر إلى مارس", "November to March"],
      climate: { hi: [17, 20, 25, 30, 35, 39, 40, 41, 38, 32, 24, 19], lo: [4, 6, 10, 15, 20, 23, 24, 24, 21, 16, 9, 5] },
      facts: [
        { v: 2015, year: true, label: ["إدراج الفن الصخري في حائل في قائمة اليونسكو", "Hail rock art joins the UNESCO list"] },
        { v: 100, prefix: "~", label: ["كم تقريبًا من حائل إلى جبة", "km, roughly, from Ha'il to Jubbah"] }
      ],
      tips: [
        ["خصص نصف يوم لجبة، فالطريق إليها طويل.", "Set aside half a day for Jubbah, as the drive is long."],
        ["لا تلمس النقوش الصخرية؛ فالزيوت تتلفها مع الوقت.", "Do not touch the rock art; skin oils damage it over time."],
        ["أعلى قلعة أعيرف إطلالة جميلة على المدينة عند الغروب.", "The top of A'arif Fort gives a fine view over the city at sunset."]
      ]
    },
    {
      id: "najran", film: { id: "sHHiBgc8pQU", poster: "ukhdood", title: ["قرية الأخدود الأثرية", "Al-Ukhdood archaeological village"], text: ["تقرير من هيئة الإذاعة والتلفزيون عن موقع الأخدود وتاريخه الممتد لأكثر من ألفي عام.", "A Saudi Broadcasting Authority report on Al-Ukhdood and its history of more than two thousand years."] },
      theme: "najran",
      name: ["نجران", "Najran"],
      province: ["منطقة نجران", "Najran Province"],
      lat: 17.4917,
      lon: 44.1322,
      zoom: 9,
      hero: "najranHero",
      card: "ukhdood",
      tagline: ["قصور الطين ونقوش سبعة آلاف عام", "Mud palaces and 7,000 years of rock art"],
      lead: [
        "واحة على وادي نجران تحرسها قصور الطين متعددة الطوابق، وحولها أطلال الأخدود ونقوش حمى، وإلى الشمال الشرقي رمال الربع الخالي.",
        "An oasis on Wadi Najran guarded by multi-storey mud palaces, with the ruins of Al-Ukhdood and the rock art of Hima around it, and the sands of the Empty Quarter to the north-east."
      ],
      intro: [
        [
          "كانت نجران محطة رئيسة على طريق البخور بين جنوب الجزيرة العربية وشمالها، وفي موقع الأخدود تقوم أطلال مدينتها القديمة التي يرتبط اسمها بقصة أصحاب الأخدود في سورة البروج.",
          "Najran was a major stop on the Incense Road between southern and northern Arabia. At Al-Ukhdood stand the ruins of its ancient city, whose name is tied to the story of the People of the Ditch in Surat Al-Buruj."
        ],
        [
          "وإلى الشمال تمتد منطقة حمى الثقافية بآبارها التي يزيد عمرها على 3,000 عام، وعلى صخورها رسوم ونقوش تركتها القوافل عبر آلاف السنين، وأدرجتها اليونسكو في قائمة التراث العالمي عام 2021.",
          "To the north lies the Hima Cultural Area, whose wells are more than 3,000 years old and whose rocks carry art and inscriptions left by caravans over thousands of years. UNESCO inscribed it on the World Heritage List in 2021."
        ]
      ],
      season: ["من أكتوبر إلى أبريل", "October to April"],
      climate: { hi: [26, 29, 32, 34, 36, 37, 38, 37, 37, 33, 29, 26], lo: [9, 12, 16, 19, 21, 24, 26, 25, 22, 16, 13, 9] },
      facts: [
        { v: 2021, year: true, label: ["إدراج حمى الثقافية في قائمة اليونسكو", "Hima Cultural Area joins the UNESCO list"] },
        { v: 7000, label: ["عام من الرسوم الصخرية في حمى", "years of rock art at Hima"] },
        { v: 2023, year: true, label: ["عروق بني معارض أول موقع طبيعي سعودي في التراث العالمي", "'Uruq Bani Ma'arid becomes Saudi Arabia's first natural World Heritage Site"] }
      ],
      timeline: [
        [["منتصف القرن الأول ق.م", "Mid-1st century BCE"], ["مدينة على طريق البخور", "A city on the Incense Road"], ["تزدهر المدينة القائمة في موقع الأخدود محطةً تجارية على طريق البخور.", "The city at Al-Ukhdood flourishes as a trading stop on the Incense Road."]],
        [["أوائل القرن السادس", "Early 6th century"], ["نقش ذي نواس", "The Dhu Nuwas inscription"], ["يترك الملك الحميري ذو نواس نقشًا على صخور حمى يوثّق فيه حملاته.", "The Himyarite king Dhu Nuwas leaves an inscription on the rocks of Hima recording his campaigns."]],
        [["1944", "1944"], ["قصر الإمارة", "The Emara Palace"], ["يكتمل بناء قصر الإمارة في حي أبا السعود مقرًا لإمارة نجران.", "The Emara Palace is completed in Aba Al-Saud as the seat of the Najran emirate."]],
        [["2021", "2021"], ["حمى في اليونسكو", "Hima and UNESCO"], ["تُدرج منطقة حمى الثقافية في قائمة التراث العالمي.", "The Hima Cultural Area is inscribed on the World Heritage List."]],
        [["2023", "2023"], ["عروق بني معارض", "'Uruq Bani Ma'arid"], ["تصبح المحمية أول موقع طبيعي سعودي في قائمة التراث العالمي.", "The reserve becomes Saudi Arabia's first natural World Heritage Site."]]
      ],
      tips: [
        ["حمى بعيدة عن الخدمات، فاملأ خزان الوقود واحمل الماء قبل أن تنطلق.", "Hima is far from services, so fill up and carry water before you set off."],
        ["لا تلمس النقوش ولا تبلّلها للتصوير؛ فذلك يتلفها.", "Don't touch the rock art or wet it for photos; it damages it."],
        ["زر الأخدود صباحًا، ثم انتقل إلى قصر الإمارة والأسواق الشعبية حوله.", "See Al-Ukhdood in the morning, then move on to the Emara Palace and the traditional markets around it."]
      ]
    }
  ];

  const PLACES = [
    {
      id: "hegra", region: "alula", link: "https://www.experiencealula.com/en/things-to-do/experiences/hegra-tour", cat: "history", lat: 26.7869, lon: 37.9542, hours: 3, cost: 95, img: "hegra",
      name: ["الحِجر", "Hegra"],
      where: ["نحو 20 كم شمال العُلا", "About 20 km north of AlUla"],
      costLabel: ["من 95 ريالًا للشخص", "From SAR 95 per person"],
      best: ["الصباح أو العصر", "Morning or late afternoon"],
      alt: ["صف من المقابر النبطية المنحوتة في واجهة صخرية بالحِجر", "A row of Nabataean tombs carved into a rock face at Hegra"],
      short: ["أول موقع سعودي في قائمة التراث العالمي.", "Saudi Arabia's first World Heritage Site."],
      text: ["مدينة نبطية تضم أكثر من 110 مقابر منحوتة في الحجر الرملي، يعود أغلبها إلى الفترة بين القرن الأول قبل الميلاد والقرن الأول الميلادي. أشهرها قصر الفريد، مقبرة تقف وحدها وسط الرمال ولم يكتمل نحتها. أُدرجت في قائمة التراث العالمي لليونسكو عام 2008، فكانت أول موقع سعودي يدخل القائمة.", "A Nabataean city with more than 110 tombs carved into sandstone, most dating from the 1st century BCE to the 1st century CE. The best known is Qasr al-Farid, a lone tomb standing in the sand that was never finished. In 2008 it became Saudi Arabia's first UNESCO World Heritage Site."],
      note: ["الدخول بتذكرة تُحجز مسبقًا من موقع Experience AlUla: جولة بالحافلة مع مرشد، أو جولة ذاتية تبدأ من مركز زوار الحِجر.", "Entry needs a ticket booked ahead on Experience AlUla: a guided bus tour, or a self-guided visit starting from the Hegra Visitor Centre."]
    },
    {
      id: "elephant", region: "alula", link: "https://www.experiencealula.com/en/places-to-go/elephant-rock", cat: "nature", lat: 26.6892, lon: 37.9816, hours: 1.5, cost: 0, img: "elephant",
      name: ["جبل الفيل", "Elephant Rock"],
      where: ["20 دقيقة بالسيارة من البلدة القديمة", "20 minutes' drive from the Old Town"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["قبيل الغروب", "Just before sunset"],
      alt: ["جبل الفيل في ضوء ذهبي تحت سماء زرقاء", "Elephant Rock in golden light under a blue sky"],
      short: ["صخرة طبيعية بارتفاع 52 مترًا على هيئة فيل.", "A 52-metre natural rock shaped like an elephant."],
      text: ["تكوين طبيعي من الحجر الرملي يرتفع 52 مترًا، نحتته الرياح والأمطار والرمال على مدى ملايين السنين حتى صار على هيئة فيل يلامس خرطومه الأرض. يبعد نحو 20 دقيقة بالسيارة عن البلدة القديمة، وحوله جلسات ومقاهٍ تفتح من العصر.", "A 52-metre sandstone formation shaped by wind, rain and sand over millions of years into an elephant whose trunk touches the ground. It is about 20 minutes from the Old Town, with seating areas and cafés that open in the afternoon."],
      note: ["أجمل وقت للزيارة عند الغروب حين يتوهج لون الصخرة.", "Visit at sunset, when the rock glows."]
    },
    {
      id: "maraya", region: "alula", link: "https://www.experiencealula.com/en/places-to-go/maraya", cat: "experience", lat: 26.59, lon: 37.88, hours: 1, cost: 95, img: "maraya",
      name: ["مرايا", "Maraya"],
      where: ["في وادي عشار", "In Ashar Valley"],
      costLabel: ["جولة مرايا من 95 ريالًا، والحفلات بأسعار منفصلة", "Maraya tour from SAR 95; concerts priced separately"],
      best: ["العصر والمساء", "Afternoon and evening"],
      alt: ["واجهة مبنى مرايا تعكس الجبال المحيطة به", "Maraya's façade reflecting the surrounding mountains"],
      short: ["أكبر مبنى مكسو بالمرايا في العالم.", "The largest mirrored building in the world."],
      text: ["قاعة حفلات على هيئة مكعب في وادي عشار، تكسوها 9,740 مترًا مربعًا من المرايا، وتحمل رقم موسوعة غينيس لأكبر مبنى مكسو بالمرايا في العالم. اكتمل بناؤها عام 2019 وتتسع لنحو 500 شخص، ومن بعيد تكاد تختفي لأنها تعكس الصخور من حولها.", "A cube-shaped concert hall in Ashar Valley clad in 9,740 square metres of mirrors, holding the Guinness World Record for the largest mirrored building. Completed in 2019, it seats around 500 people and almost disappears from a distance as it reflects the rocks around it."],
      note: ["الدخول إلى المبنى بتذكرة: جولة إرشادية مدتها 45 دقيقة أو حفلة أو حجز في المطعم.", "Entry needs a ticket: a 45-minute guided tour, a concert or a restaurant booking."]
    },
    {
      id: "oldtown", region: "alula", link: "https://www.experiencealula.com/en/places-to-go/alula-old-town", cat: "history", lat: 26.617, lon: 37.917, hours: 2, cost: 0, img: "oldtown",
      name: ["البلدة القديمة", "AlUla Old Town"],
      where: ["في قلب العُلا", "In the heart of AlUla"],
      costLabel: ["مجانًا", "Free"],
      best: ["بعد العصر", "From late afternoon"],
      alt: ["بيوت البلدة القديمة الطينية في العُلا كما تبدو من القلعة", "The Old Town's mud-brick houses seen from the fort"],
      short: ["قرابة 900 بيت طيني وأزقة عمرها قرون.", "Some 900 mud-brick houses and centuries-old lanes."],
      text: ["متاهة من الأزقة تضم قرابة 900 بيت من الطين ومئات الدكاكين وخمس ساحات. سكنها الناس منذ القرن الثاني عشر الميلادي حتى الثمانينات، وكانت محطة للحجاج على الطريق بين دمشق ومكة، وتطل عليها قلعة يبلغ ارتفاعها 45 مترًا.", "A maze of lanes with some 900 mud-brick houses, hundreds of shops and five squares. People lived here from the 12th century until the 1980s; it was a stop for pilgrims on the Damascus–Makkah road and is overlooked by a 45-metre-high fort."],
      note: ["الدخول مجاني، والبلدة تنبض بالحياة بعد العصر حتى آخر الليل.", "Entry is free, and the town comes alive from late afternoon until late at night."]
    },
    {
      id: "dadan", region: "alula", link: "https://www.experiencealula.com/en/things-to-do/experiences/dadan-and-jabal-ikmah-tour", cat: "history", lat: 26.6445, lon: 37.9265, hours: 2, cost: 60, img: "dadan",
      name: ["دادان", "Dadan"],
      where: ["شمال البلدة القديمة", "North of the Old Town"],
      costLabel: ["من 60 ريالًا للشخص", "From SAR 60 per person"],
      best: ["الصباح", "Morning"],
      alt: ["جرف صخري شاهق في موقع دادان الأثري", "A towering cliff at the archaeological site of Dadan"],
      short: ["عاصمة مملكتي دادان ولحيان ومقابر الأسود.", "Capital of Dadan and Lihyan, home of the Lion Tombs."],
      text: ["عاصمة مملكتي دادان ولحيان قبل أكثر من ألفي عام. أشهر ما فيها مقابر الأسود: مقابر منحوتة في جرف أحمر تحرسها منحوتات أسود يُعتقد أنها رمز للقوة والحماية، وبعض المقابر على ارتفاع يصل إلى 50 مترًا عن الأرض.", "Capital of the Dadan and Lihyan kingdoms more than two thousand years ago. Its highlight is the Lion Tombs, carved into a red cliff and guarded by lion reliefs believed to symbolise strength and protection, some as high as 50 metres above the ground."],
      note: ["الجولة تشمل جبل عكمة وتستغرق نحو ساعتين، ولا يُسمح بالقيادة الذاتية داخل الموقع.", "The tour includes Jabal Ikmah and lasts about two hours; self-driving inside the site is not allowed."]
    },
    {
      id: "ikmah", region: "alula", part: "dadan", link: "https://www.experiencealula.com/en/things-to-do/experiences/dadan-and-jabal-ikmah-tour", cat: "history", lat: 26.6595, lon: 37.917, hours: 1, cost: 0, img: "ikmah",
      name: ["جبل عكمة", "Jabal Ikmah"],
      where: ["بجوار دادان", "Next to Dadan"],
      costLabel: ["ضمن جولة دادان", "Included in the Dadan tour"],
      best: ["الصباح", "Morning"],
      alt: ["نقوش ورسوم صخرية قديمة على صخور جبل عكمة", "Ancient inscriptions on the rocks of Jabal Ikmah"],
      short: ["مكتبة مفتوحة من مئات النقوش القديمة.", "An open-air library of ancient inscriptions."],
      text: ["يُسمّى المكتبة المفتوحة؛ مئات النقوش محفورة على صخور وادٍ ضيق، أغلبها بالخط الدادني ويعود إلى النصف الثاني من الألفية الأولى قبل الميلاد. وهو مسجل في سجل ذاكرة العالم لليونسكو.", "Known as the open-air library: hundreds of inscriptions carved into the rocks of a narrow valley, mostly in Dadanitic script from the second half of the first millennium BCE. It is listed on UNESCO's Memory of the World register."],
      note: ["الزيارة ضمن جولة دادان نفسها.", "Visited as part of the Dadan tour."]
    },
    {
      id: "harrat", region: "alula", link: "https://experiencealula.com/en/places-to-go/harrat-viewpoint", cat: "nature", lat: 26.605, lon: 37.865, hours: 1.5, cost: 0, img: "harrat",
      name: ["مطل حرة عويرض", "Harrat Uwayrid Viewpoint"],
      where: ["30 دقيقة بالسيارة من البلدة القديمة", "30 minutes' drive from the Old Town"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["الغروب وأول الليل", "Sunset and early evening"],
      alt: ["إطلالة من مكان مرتفع على واحة العُلا والجبال المحيطة", "A high view over the AlUla oasis and surrounding mountains"],
      short: ["إطلالة على الوادي من قمة بركانية.", "A view over the valley from a volcanic summit."],
      text: ["قمة جبل بركاني على ارتفاع 1,219 مترًا فوق سطح البحر، تطل على الواحة والبلدة القديمة ودادان. يفتح آخر العصر، وبعد الغروب تستطيع رصد النجوم عبر المناظير المتاحة هناك.", "The summit of a volcanic mountain at 1,219 metres above sea level, overlooking the oasis, the Old Town and Dadan. It opens in the late afternoon, and after sunset you can stargaze through the telescopes available there."],
      note: ["يبعد نحو 30 دقيقة بالسيارة عن البلدة القديمة.", "About 30 minutes' drive from the Old Town."]
    },
    {
      id: "turaif", region: "riyadh", link: "https://www.diriyah.sa/en/at-turaif", cat: "history", lat: 24.7336, lon: 46.5753, hours: 3, cost: null, img: "turaif",
      name: ["حي الطريف في الدرعية", "At-Turaif, Diriyah"],
      where: ["الدرعية، شمال غرب الرياض", "Diriyah, northwest of Riyadh"],
      costLabel: ["تذكرة الدرعية (Diriyah Pass)، ويختلف سعرها بحسب الموسم والوقت", "Diriyah Pass required; the price varies by season and time"],
      best: ["العصر والمساء", "Late afternoon and evening"],
      alt: ["مبانٍ طينية نجدية في حي الطريف بالدرعية", "Najdi mud-brick buildings in At-Turaif, Diriyah"],
      short: ["عاصمة الدولة السعودية الأولى وموقع تراث عالمي.", "Capital of the First Saudi State and a World Heritage Site."],
      text: ["حي طيني على حافة وادي حنيفة كان عاصمة الدولة السعودية الأولى بين عامي 1727 و1818. تحفظ أطلاله قصورًا ومساجد مبنية على الطراز النجدي بالطين والحجر، وأدرجته اليونسكو في قائمة التراث العالمي عام 2010.", "A mud-brick quarter on the edge of Wadi Hanifa that was the capital of the First Saudi State from 1727 to 1818. Its ruins preserve palaces and mosques built in the Najdi style of mud and stone, and UNESCO inscribed it on the World Heritage List in 2010."],
      note: ["تحقق من مواعيد الزيارة والتذاكر من موقع الدرعية الرسمي قبل الذهاب.", "Check visiting hours and tickets on Diriyah's official website before you go."]
    },
    {
      id: "masmak", region: "riyadh", link: "https://www.visitsaudi.com/en/riyadh/attractions/al-masmak-palace-in-riyadh", cat: "history", lat: 24.6311, lon: 46.7134, hours: 1.5, cost: 0, img: "masmak",
      name: ["قصر المصمك", "Masmak Fortress"],
      where: ["حي الديرة، وسط الرياض", "Al-Dirah, central Riyadh"],
      costLabel: ["دخول مجاني", "Free entry"],
      best: ["الصباح أو بعد العصر", "Morning or late afternoon"],
      alt: ["قصر المصمك الطيني بأبراجه في وسط الرياض", "The mud-brick Masmak Fortress and its towers in central Riyadh"],
      short: ["حصن الطين الذي بدأت منه قصة التوحيد.", "The mud fortress where the story of unification began."],
      text: ["حصن من الطين والطوب اللبن في قلب الرياض القديمة، بُني نحو عام 1865. ارتبط اسمه بليلة استعادة الملك عبدالعزيز للرياض عام 1902، وهو اليوم متحف يروي قصة تأسيس المملكة بالصور والمقتنيات.", "A fortress of mud and mud brick in the heart of old Riyadh, built around 1865. It is tied to the night King Abdulaziz recaptured Riyadh in 1902 and is now a museum telling the story of the Kingdom's founding through photographs and artefacts."],
      note: ["قريب منه سوق الزل وجامع الإمام تركي، فاجمعها في جولة واحدة.", "Souq Al-Zal and Imam Turki Mosque are nearby, so combine them in one walk."]
    },
    {
      id: "edge", region: "riyadh", link: "https://www.visitsaudi.com/en/riyadh/attractions/edge-of-the-world", cat: "nature", lat: 24.9536, lon: 45.9921, hours: 4, cost: 0, img: "tuwaiq",
      name: ["حافة العالم", "Edge of the World"],
      where: ["نحو 90 كم شمال غرب الرياض", "About 90 km northwest of Riyadh"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["قبيل الغروب", "Just before sunset"],
      alt: ["إطلالة من حافة جبال طويق على سهل صحراوي واسع", "The view from the edge of the Tuwaiq escarpment over a wide desert plain"],
      short: ["منحدرات طويق الشاهقة فوق سهل لا ينتهي.", "Tuwaiq's towering cliffs above an endless plain."],
      text: ["منحدرات شاهقة في جبال طويق تنتهي فجأة فوق سهل واسع، فتشعر أن الأرض تنقطع عند قدميك. كان هذا السهل قاع بحر قديم، ولهذا تجد في صخوره أصدافًا متحجرة.", "Sheer cliffs of the Tuwaiq escarpment drop suddenly to a vast plain, as if the land ends at your feet. The plain was once an ancient seabed, which is why fossil shells turn up in its rocks."],
      note: ["الطريق الأخير ترابي، فيُفضّل سيارة دفع رباعي أو جولة منظمة، وابتعد عن الحافة في الأجواء العاصفة.", "The last stretch is unpaved, so a 4x4 or an organised tour is best; keep away from the edge in windy weather."]
    },
    {
      id: "museum", region: "riyadh", link: "https://www.visitsaudi.com/en/riyadh/attractions/the-national-museum-of-saudi-arabia", cat: "history", lat: 24.6477, lon: 46.7107, hours: 2, cost: 0, img: "museum",
      name: ["المتحف الوطني", "National Museum"],
      where: ["مركز الملك عبدالعزيز التاريخي", "King Abdulaziz Historical Center"],
      costLabel: ["دخول مجاني، ويغلق يوم الأحد", "Free entry; closed on Sundays"],
      best: ["الصباح", "Morning"],
      alt: ["مبنى المتحف الوطني في الرياض", "The National Museum building in Riyadh"],
      short: ["رحلة من ممالك الجزيرة القديمة إلى قيام الدولة.", "From Arabia's ancient kingdoms to the founding of the state."],
      text: ["افتُتح عام 1999 ضمن مركز الملك عبدالعزيز التاريخي، ويأخذك عبر قاعات متتابعة من نشأة الجزيرة العربية وممالكها القديمة إلى قيام الدولة السعودية وتوحيد المملكة، بمقتنيات أصلية ونماذج كاملة.", "Opened in 1999 within the King Abdulaziz Historical Center, it takes you through a sequence of halls from the formation of Arabia and its ancient kingdoms to the rise of the Saudi state and the unification of the Kingdom, with original artefacts and full-scale models."],
      note: ["يستقبل الزوار من السبت إلى الخميس صباحًا، والجمعة بعد الظهر، ويتوقف الدخول قبل الإغلاق بساعة. حوله حدائق واسعة تصلح للمشي بعد الزيارة.", "Open Saturday to Thursday from the morning and Friday from the afternoon; entry stops an hour before closing. Wide gardens surround it for a walk afterwards."]
    },
    {
      id: "kingdom", region: "riyadh", link: "https://www.visitsaudi.com/en/riyadh/attractions/kingdom-centre", cat: "experience", lat: 24.7113, lon: 46.6744, hours: 1.5, cost: null, img: "skyline",
      name: ["برج المملكة", "Kingdom Centre"],
      where: ["طريق الملك فهد، العليا", "King Fahd Road, Al-Olaya"],
      costLabel: ["تذكرة للجسر المعلّق، وسعرها تغيّر أكثر من مرة في 2026", "Sky Bridge ticket; its price changed more than once in 2026"],
      best: ["الغروب", "Sunset"],
      alt: ["أفق مدينة الرياض وأبراجها", "The Riyadh skyline and its towers"],
      short: ["جسر زجاجي على ارتفاع 300 متر فوق الرياض.", "A glass bridge 300 metres above Riyadh."],
      text: ["برج بارتفاع 302 متر من 99 طابقًا افتُتح عام 2003، تعلوه فتحة مقوّسة يعبرها جسر معلّق على ارتفاع 300 متر تقريبًا، ومنه ترى الرياض تمتد إلى الأفق في كل اتجاه.", "A 302-metre, 99-floor tower opened in 2003, topped by an arched opening spanned by a sky bridge about 300 metres up, from which Riyadh stretches to the horizon in every direction."],
      note: ["أجمل وقت للصعود قبيل الغروب لترى المدينة نهارًا ثم مضاءة.", "Go up just before sunset to see the city by day and then lit up."]
    },
    {
      id: "faw", region: "riyadh", far: true, link: "https://whc.unesco.org/en/list/1712", cat: "history", lat: 19.7826, lon: 45.1479, hours: 3, cost: null, img: "fawSite",
      name: ["قرية الفاو الأثرية", "Al-Faw Archaeological Area"],
      where: ["نحو 700 كم جنوب غرب الرياض، في محافظة وادي الدواسر", "About 700 km south-west of Riyadh, in Wadi ad-Dawasir Governorate"],
      costLabel: ["تحقق من إمكانية الزيارة قبل الذهاب", "Check whether visits are allowed before you go"],
      best: ["الشتاء", "Winter"],
      alt: ["منظر لموقع الفاو الأثري على حافة الربع الخالي", "A view of the Al-Faw archaeological site on the edge of the Empty Quarter"],
      short: ["عاصمة مملكة كندة الأولى، وثامن موقع سعودي في التراث العالمي.", "Capital of the first Kingdom of Kindah, and Saudi Arabia's eighth World Heritage Site."],
      text: ["عاصمة مملكة كندة الأولى، قامت عند ثغرة في جبال طويق على طريق القوافل بين جنوب الجزيرة العربية وشرقها، وازدهرت قرونًا قبل أن تُهجر. كشفت التنقيبات التي بدأتها جامعة الملك سعود عام 1972 عن بيوت وسوق ومعابد ومقابر ونقوش، وفي المنطقة آثار استيطان بشري يمتد أكثر من 6,000 عام. أُدرجت في قائمة التراث العالمي عام 2024، وتجاورها محمية عروق بني معارض.", "The capital of the first Kingdom of Kindah grew at a gap in the Tuwaiq mountains on the caravan road between southern and eastern Arabia, and flourished for centuries before it was abandoned. Excavations begun by King Saud University in 1972 uncovered houses, a market, temples, tombs and inscriptions, and the area holds traces of human settlement going back more than 6,000 years. It was inscribed on the World Heritage List in 2024 and borders the 'Uruq Bani Ma'arid reserve."],
      note: ["لم يكن الموقع مفتوحًا للزيارة العامة عند إدراجه في 2024، فتحقق من هيئة التراث قبل الرحلة، ولا تدخل الأسوار دون إذن.", "The site was not open to general visitors when it was inscribed in 2024, so check with the Heritage Commission before you travel and never enter the fenced area without permission."]
    },
    {
      id: "balad", region: "jeddah", link: "https://www.visitsaudi.com/en/jeddah/attractions/summer-night-adventures-in-al-balad", cat: "history", lat: 21.4858, lon: 39.1867, hours: 3, cost: 0, img: "balad",
      name: ["جدة التاريخية (البلد)", "Historic Jeddah (Al-Balad)"],
      where: ["وسط جدة", "Central Jeddah"],
      costLabel: ["مجانًا", "Free"],
      best: ["بعد العصر والمساء", "Late afternoon and evening"],
      alt: ["بيوت جدة التاريخية بواجهاتها الحجرية ورواشينها الخشبية", "Historic Jeddah houses with stone façades and wooden rawasheen"],
      short: ["بيوت الحجر المرجاني والرواشين، تراث عالمي.", "Coral-stone houses and rawasheen, a World Heritage Site."],
      text: ["قلب جدة القديم: بيوت من الحجر المنقبي ترتفع عدة طوابق، تزيّنها رواشين خشبية تلطّف الحر وتحجب الداخل. كانت المدينة بوابة الحجاج القادمين بحرًا إلى مكة، وأُدرجت في قائمة اليونسكو للتراث العالمي عام 2014.", "The old heart of Jeddah: multi-storey houses of coral stone decorated with wooden rawasheen that cool the air and screen the interiors. The city was the gateway for pilgrims arriving by sea for Makkah, and UNESCO inscribed it on the World Heritage List in 2014."],
      note: ["ارتدِ حذاءً مريحًا، فأجمل ما في البلد يُكتشف مشيًا.", "Wear comfortable shoes; Al-Balad is best discovered on foot."]
    },
    {
      id: "alawi", region: "jeddah", link: "https://www.visitsaudi.com/en/jeddah/attractions/summer-night-adventures-in-al-balad", cat: "experience", lat: 21.4836, lon: 39.1881, hours: 1.5, cost: 0, img: "alawi",
      name: ["سوق العلوي", "Souq Al-Alawi"],
      where: ["داخل جدة التاريخية", "Inside Historic Jeddah"],
      costLabel: ["مجانًا", "Free"],
      best: ["بعد المغرب", "After sunset"],
      alt: ["بيوت مرجانية تقليدية عند مدخل سوق العلوي", "Traditional coral houses at the entrance of Souq Al-Alawi"],
      short: ["سوق عتيق للبهارات والعطور والأقمشة.", "An old market of spices, perfumes and fabrics."],
      text: ["من أقدم أسواق جدة التاريخية، يمتد بين البيوت العتيقة ويقود إلى قلب البلد. تجد فيه البهارات والعطور والأقمشة والحلويات، وتزدحم أزقته بالحياة بعد المغرب.", "One of the oldest markets in Historic Jeddah, winding between old houses into the heart of Al-Balad. It sells spices, perfumes, fabrics and sweets, and its lanes come alive after sunset."],
      note: ["المساومة جزء من متعة السوق.", "Bargaining is part of the fun."]
    },
    {
      id: "fountain", region: "jeddah", link: "https://www.visitsaudi.com/en/jeddah/attractions/visit-king-fahd-s-fountain", cat: "experience", lat: 21.515, lon: 39.1442, hours: 1, cost: 0, img: "fountain",
      name: ["نافورة الملك فهد", "King Fahd's Fountain"],
      where: ["الواجهة البحرية، جدة", "Jeddah waterfront"],
      costLabel: ["مجانًا", "Free"],
      best: ["بعد المغرب", "After sunset"],
      alt: ["نافورة الملك فهد مضاءة ليلًا على ساحل جدة", "King Fahd's Fountain lit up at night on the Jeddah coast"],
      short: ["أطول نافورة في العالم بارتفاع 312 مترًا.", "The world's tallest fountain at 312 metres."],
      text: ["أطول نافورة في العالم، تقذف مياه البحر إلى ارتفاع يصل إلى 312 مترًا. تعمل منذ ثمانينيات القرن الماضي، وتُرى من أغلب أنحاء الواجهة البحرية، وتبدو أجمل حين تُضاء ليلًا.", "The tallest fountain in the world, firing seawater up to 312 metres. It has run since the 1980s, can be seen from most of the waterfront and looks its best when lit at night."],
      note: ["تتوقف أحيانًا بسبب الرياح القوية.", "It sometimes stops in strong winds."]
    },
    {
      id: "waterfront", region: "jeddah", link: "https://www.visitsaudi.com/en/jeddah/attractions/jeddah-corniche", cat: "nature", lat: 21.58, lon: 39.11, hours: 2, cost: 0, img: "waterfront",
      name: ["الواجهة البحرية", "Jeddah Waterfront"],
      where: ["كورنيش جدة", "Jeddah Corniche"],
      costLabel: ["مجانًا", "Free"],
      best: ["الغروب", "Sunset"],
      alt: ["غروب الشمس على البحر الأحمر ونافورة الملك فهد", "Sunset over the Red Sea and King Fahd's Fountain"],
      short: ["ممشى طويل على البحر الأحمر.", "A long promenade on the Red Sea."],
      text: ["ممشى طويل على ساحل البحر الأحمر فيه مساحات خضراء وملاعب وأماكن للجلوس، ومنه تشاهد نافورة الملك فهد والغروب فوق البحر.", "A long promenade on the Red Sea coast with lawns, playgrounds and places to sit, with views of King Fahd's Fountain and the sun setting over the water."],
      note: ["مناسب للعائلات، وتكثر حوله المطاعم والمقاهي.", "Family friendly, with plenty of restaurants and cafés nearby."]
    },
    {
      id: "rijal", region: "asir", link: "https://www.visitsaudi.com/en/aseer/attractions/rijal-almaa-of-aseer", cat: "history", lat: 18.2126, lon: 42.2737, hours: 2.5, cost: null, img: "rijal",
      name: ["قرية رجال ألمع", "Rijal Almaa Village"],
      where: ["غرب أبها", "West of Abha"],
      costLabel: ["تذكرة للمتحف", "Museum ticket"],
      best: ["الصباح", "Morning"],
      alt: ["بيوت رجال ألمع الحجرية متعددة الطوابق على سفح الجبل", "The multi-storey stone houses of Rijal Almaa on the mountainside"],
      short: ["قرية حجرية تتدرج على سفح الوادي.", "A stone village stepping down the valley side."],
      text: ["قرية تاريخية في وادٍ غرب أبها، تتدرج بيوتها الحجرية متعددة الطوابق على سفح الجبل، وتزيّن واجهاتها أحجار المرو البيضاء. كانت محطة تجارية بين اليمن والحجاز، وهي على القائمة التمهيدية للتراث العالمي منذ 2015.", "A historic village in a valley west of Abha, its multi-storey stone houses stepping down the mountainside, their façades trimmed with white quartz. It was a trading stop between Yemen and the Hejaz and has been on the World Heritage tentative list since 2015."],
      note: ["الطريق إليها عبر عقبة منحدرة، فقد بحذر.", "The road down is a steep mountain pass, so drive carefully."]
    },
    {
      id: "rijalmuseum", region: "asir", link: "https://www.visitsaudi.com/en/aseer/attractions/rijal-almaa-of-aseer", cat: "experience", lat: 18.2103, lon: 42.2727, hours: 1, cost: null, img: "rijalMuseum",
      name: ["متحف رجال ألمع", "Rijal Almaa Museum"],
      where: ["داخل قرية رجال ألمع", "Inside Rijal Almaa Village"],
      costLabel: ["تذكرة دخول", "Entry ticket"],
      best: ["الصباح", "Morning"],
      alt: ["غرفة تقليدية بجدران ملونة داخل أحد بيوت رجال ألمع", "A traditional painted room inside a Rijal Almaa house"],
      short: ["بيت قديم بنقوش القط ومقتنيات الأهالي.", "An old house with Al-Qatt murals and village heirlooms."],
      text: ["متحف داخل أحد قصور القرية، جمع أبناؤها مقتنياته من أدوات وحلي وأسلحة قديمة تبرع بها الأهالي، وزيّنت نساء القرية جدرانه بنقوش القط العسيري.", "A museum inside one of the village's tower houses. Villagers gathered its tools, jewellery and old weapons from family donations, and the women of the village painted its walls with Al-Qatt Al-Asiri."],
      note: ["التصوير مسموح في أغلب القاعات، فاسأل قبل أن تصور.", "Photography is allowed in most rooms, but ask first."]
    },
    {
      id: "soudah", region: "asir", link: "https://www.visitsaudi.com/en/destinations/aseer", cat: "nature", lat: 18.27, lon: 42.37, hours: 3, cost: 0, img: "soudah",
      name: ["السودة", "Al-Soudah"],
      where: ["نحو 20 كم شمال غرب أبها", "About 20 km northwest of Abha"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["الصباح الباكر والصيف", "Early morning, and in summer"],
      alt: ["قمة السودة وغاباتها في منطقة عسير", "The peak of Al-Soudah and its forests in Asir"],
      short: ["أعلى قمة رسميًا في المملكة، بين الغابات والضباب.", "Officially the Kingdom's highest peak, in forest and mist."],
      text: ["القمة المعتمدة رسميًا أعلى قمة في المملكة، بارتفاع يقارب 3000 متر، تكسوها غابات العرعر ويغطيها الضباب أغلب أيام الصيف، فتبقى حرارتها معتدلة حين تشتد في بقية المناطق.", "Officially recognised as the Kingdom's highest peak at close to 3,000 metres, covered in juniper forest and wrapped in mist on most summer days, so it stays mild while the rest of the country bakes."],
      note: ["احمل سترة حتى في الصيف؛ الحرارة تنخفض سريعًا مع الضباب.", "Bring a jacket even in summer; the temperature drops quickly in the mist."]
    },
    {
      id: "qarah", region: "ahsa", link: "https://www.visitsaudi.com/en/al-ahsa", cat: "nature", lat: 25.4239, lon: 49.66, hours: 2, cost: null, img: "qarah",
      name: ["جبل القارة", "Jabal Al-Qarah"],
      where: ["شرق الهفوف", "East of Hofuf"],
      costLabel: ["تذكرة لدخول الكهوف", "Ticket for the caves"],
      best: ["أي وقت، حتى الظهيرة", "Any time, even midday"],
      alt: ["صخور جبل القارة الجيرية وممراته الضيقة", "The limestone rocks and narrow passages of Jabal Al-Qarah"],
      short: ["كهوف باردة تحيط بها مزارع النخيل.", "Cool caves surrounded by palm groves."],
      text: ["جبل من الصخر الجيري تتخلله كهوف وممرات ضيقة نحتتها عوامل التعرية، يبقى هواؤها لطيفًا حتى في أشد أيام الصيف. تحيط به مزارع النخيل، ومن أعلاه تطل على الواحة.", "A limestone mountain riddled with caves and narrow passages carved by erosion, where the air stays pleasant even on the hottest summer days. Palm groves surround it, and its top looks out over the oasis."],
      note: ["بعض الممرات ضيقة ومنخفضة، فانتبه لرأسك.", "Some passages are narrow and low, so mind your head."]
    },
    {
      id: "jawatha", region: "ahsa", link: "https://www.visitsaudi.com/en/stories/4-stunning-mosques-in-saudi-arabia", cat: "history", lat: 25.4721, lon: 49.6725, hours: 1, cost: 0, img: "jawatha",
      name: ["مسجد جواثا", "Jawatha Mosque"],
      where: ["شمال شرق الهفوف", "Northeast of Hofuf"],
      costLabel: ["مجانًا", "Free"],
      best: ["الصباح", "Morning"],
      alt: ["أعمدة وجدران مسجد جواثا التاريخي في الأحساء", "The columns and walls of the historic Jawatha Mosque in Al-Ahsa"],
      short: ["من أقدم المساجد في الجزيرة العربية.", "One of the oldest mosques in Arabia."],
      text: ["من أقدم المساجد في الجزيرة العربية، يعود إلى نحو عام 628م، ويُروى أنه شهد ثاني صلاة جمعة في الإسلام بعد المسجد النبوي. بقي منه اليوم جدران وأعمدة رُممت بعناية.", "One of the oldest mosques in Arabia, dating to around 628 CE, and said to have hosted the second Friday prayer in Islam after the Prophet's Mosque. Today its walls and columns have been carefully restored."],
      note: ["احترم المكان بوصفه مسجدًا، والتزم باللباس المحتشم.", "Respect it as a mosque and dress modestly."]
    },
    {
      id: "ibrahim", region: "ahsa", link: "https://www.visitsaudi.com/en/destinations/al-ahsa/stories/24-hours-in-al-ahsa", cat: "history", lat: 25.3789, lon: 49.5868, hours: 1.5, cost: null, img: "ibrahim",
      name: ["قصر إبراهيم", "Ibrahim Palace"],
      where: ["وسط الهفوف", "Central Hofuf"],
      costLabel: ["تحقق من مواعيد الزيارة", "Check visiting hours"],
      best: ["الصباح", "Morning"],
      alt: ["أسوار قصر إبراهيم وقبة مسجده في الهفوف", "The walls of Ibrahim Palace and its domed mosque in Hofuf"],
      short: ["قلعة يتوسطها مسجد بقبة كبيرة.", "A fort with a great domed mosque at its centre."],
      text: ["قلعة في قلب الهفوف تجمع بين العمارة العسكرية والدينية، يتوسطها مسجد بقبة كبيرة، ولهذا يُعرف أيضًا بقصر القبة. بُني في القرن السادس عشر الميلادي ثم صار قاعدة عسكرية عثمانية، وهو اليوم من أبرز معالم الأحساء.", "A fort in the heart of Hofuf that blends military and religious architecture, with a great domed mosque at its centre, which is why it is also called the Palace of the Dome. Built in the 16th century and later used as an Ottoman military base, it is now one of Al-Ahsa's landmarks."],
      note: ["يقع قرب سوق القيصرية، فاجمعهما في جولة واحدة.", "It is close to Al-Qaisariya Souq, so visit both together."]
    },
    {
      id: "qaisariya", region: "ahsa", link: "https://www.visitsaudi.com/en/al-ahsa/stories/al-ahsa-activities-for-the-whole-family", cat: "experience", lat: 25.3796, lon: 49.5878, hours: 1.5, cost: 0, img: "qaisariya",
      name: ["سوق القيصرية", "Al-Qaisariya Souq"],
      where: ["وسط الهفوف", "Central Hofuf"],
      costLabel: ["مجانًا", "Free"],
      best: ["العصر والمساء", "Afternoon and evening"],
      alt: ["ممرات سوق القيصرية المسقوف في الهفوف", "The covered lanes of Al-Qaisariya Souq in Hofuf"],
      short: ["سوق مسقوف للبشوت والتمور والبهارات.", "A covered market of bishts, dates and spices."],
      text: ["من أقدم أسواق المملكة، سوق مسقوف في وسط الهفوف فيه أكثر من 420 دكانًا تحت أقبية وممرات ضيقة، تتجاور فيها دكاكين البشوت والتمور والبهارات والعطور، وهو جزء من موقع واحة الأحساء في قائمة التراث العالمي.", "One of the oldest markets in the Kingdom: a covered souq in central Hofuf with more than 420 shops under vaulted roofs, where stalls selling bishts, dates, spices and perfumes stand side by side. It is part of the Al-Ahsa Oasis World Heritage Site."],
      note: ["البشت الحساوي من أشهر ما يُشترى هنا.", "The Hasawi bisht is one of the best-known buys here."]
    },
    {
      id: "tabukcastle", region: "tabuk", link: "https://www.visitsaudi.com/en/tabuk/attractions/islamic-archaeological-tabuk-castle", cat: "history", lat: 28.3972, lon: 36.5789, hours: 1, cost: 0, img: "tabukCastle",
      name: ["قلعة تبوك", "Tabuk Castle"],
      where: ["وسط مدينة تبوك", "Central Tabuk"],
      costLabel: ["مجانًا", "Free"],
      best: ["الصباح", "Morning"],
      alt: ["قلعة تبوك الحجرية في وسط المدينة", "The stone Tabuk Castle in the city centre"],
      short: ["محطة على طريق الحج الشامي.", "A stop on the Syrian pilgrim road."],
      text: ["قلعة حجرية في وسط مدينة تبوك كانت إحدى محطات طريق الحج الشامي، يتوسطها فناء ومسجد صغير، ومن سطحها تطل على المدينة. تحولت اليوم إلى متحف يعرض تاريخ المنطقة.", "A stone fort in central Tabuk that was a stop on the Syrian pilgrimage road, with a courtyard and a small mosque inside and a view over the city from its roof. Today it is a museum of the region's history."],
      note: ["قريبة من سوق تبوك القديم.", "Close to Tabuk's old market."]
    },
    {
      id: "disah", region: "tabuk", link: "https://www.visitsaudi.com/en/tabuk/stories/must-try-day-trips-in-tabuk", cat: "nature", lat: 27.6311, lon: 36.5494, hours: 5, cost: 0, img: "disah",
      name: ["وادي الديسة", "Wadi Al-Disah"],
      where: ["جنوب منطقة تبوك", "Southern Tabuk Province"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["الشتاء والربيع", "Winter and spring"],
      alt: ["جدران صخرية شاهقة ونخيل في وادي الديسة", "Towering rock walls and palms in Wadi Al-Disah"],
      short: ["وادٍ عميق بين جبال الحجر الرملي ونخيله.", "A deep canyon of sandstone and palms."],
      text: ["وادٍ عميق بين جبال من الحجر الرملي، تجري في بطنه عيون ماء وتنمو النخيل والقصب بين جدرانه الصخرية الشاهقة. من أجمل وجهات المغامرة في شمال غرب المملكة.", "A deep valley between sandstone mountains, with springs running along its floor and palms and reeds growing between its towering rock walls. One of the finest adventure destinations in the northwest."],
      note: ["الطريق داخل الوادي يحتاج سيارة دفع رباعي، ولا تدخله وقت السيول.", "The track inside the valley needs a 4x4; stay out during flash floods."]
    },
    {
      id: "hisma", region: "tabuk", link: "https://www.visitsaudi.com/en/tabuk", cat: "nature", lat: 28.85, lon: 35.75, hours: 4, cost: 0, img: "tabukHero",
      name: ["صحراء حسمى", "Hisma Desert"],
      where: ["شمال غرب تبوك", "Northwest of Tabuk"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["الشتاء", "Winter"],
      alt: ["جبال صخرية وسط صحراء منطقة تبوك", "Rock mountains in the desert of Tabuk Province"],
      short: ["جبال منحوتة فوق رمال وردية.", "Sculpted mountains over rose-coloured sand."],
      text: ["هضبة صحراوية واسعة شمال غرب تبوك، تتناثر فيها جبال الحجر الرملي المنحوتة بأشكال غريبة فوق رمال وردية اللون، وتشتهر بلياليها الصافية المثالية لرصد النجوم.", "A wide desert plateau northwest of Tabuk, scattered with strangely sculpted sandstone mountains over rose-coloured sand, and known for clear nights that are ideal for stargazing."],
      note: ["لا تدخل الصحراء دون دليل أو سيارتين على الأقل.", "Do not go into the desert without a guide or at least two cars."]
    },
    {
      id: "jubbah", region: "hail", link: "https://www.visitsaudi.com/en/hail/stories/hail-iconic-heritage-sites", cat: "history", lat: 28.02, lon: 40.93, hours: 3, cost: null, img: "jubbah",
      name: ["الرسوم الصخرية في جبة", "Jubbah Rock Art"],
      where: ["نحو 100 كم شمال غرب حائل", "About 100 km northwest of Ha'il"],
      costLabel: ["تحقق قبل الزيارة", "Check before visiting"],
      best: ["الصباح", "Morning"],
      alt: ["رسوم صخرية محفورة لبشر وحيوانات في جبة", "Engraved figures of people and animals at Jubbah"],
      short: ["آلاف الرسوم الصخرية، تراث عالمي.", "Thousands of rock engravings, a World Heritage Site."],
      text: ["في جبل أم سنمان قرب بلدة جبة رسوم ونقوش صخرية لبشر وحيوانات تعود إلى آلاف السنين، حين كانت المنطقة تحيط ببحيرة قديمة. أُدرجت مع موقع الشويمس في قائمة التراث العالمي لليونسكو عام 2015.", "On Jabal Umm Sinman near the town of Jubbah, engravings of people and animals date back thousands of years to when the area bordered an ancient lake. Together with Shuwaymis they were inscribed on UNESCO's World Heritage List in 2015."],
      note: ["الطريق طويل، فخصص لجبة نصف يوم على الأقل.", "The drive is long, so set aside at least half a day."]
    },
    {
      id: "nayif", region: "hail", link: "https://www.visitsaudi.com/en/hail/stories/hail-iconic-heritage-sites", cat: "experience", lat: 28.0236, lon: 40.9368, hours: 1, cost: null, img: "nayif",
      name: ["متحف قصر النايف في جبة", "Al-Nayif Palace Museum, Jubbah"],
      where: ["بلدة جبة", "Jubbah town"],
      costLabel: ["تحقق قبل الزيارة", "Check before visiting"],
      best: ["الصباح", "Morning"],
      alt: ["حجر عليه نقش صخري قديم معروض في متحف قصر النايف", "An ancient rock engraving on display at Al-Nayif Palace Museum"],
      short: ["قصر طيني يعرض نماذج من الفن الصخري.", "A mud palace showing examples of rock art."],
      text: ["قصر طيني تقليدي في بلدة جبة تحول إلى متحف صغير، يعرض نماذج من الفن الصخري القديم وأدوات الحياة اليومية في المنطقة.", "A traditional mud palace in Jubbah turned into a small museum, displaying examples of ancient rock art and tools of everyday life in the area."],
      note: ["مكمّل لزيارة موقع الرسوم الصخرية.", "A good companion to the rock art site."]
    },
    {
      id: "aarif", region: "hail", link: "https://www.visitsaudi.com/en/hail", cat: "history", lat: 27.5171, lon: 41.7033, hours: 1, cost: 0, img: "aarif",
      name: ["قلعة أعيرف", "A'arif Fort"],
      where: ["وسط مدينة حائل", "Central Ha'il"],
      costLabel: ["مجانًا", "Free"],
      best: ["قبيل الغروب", "Just before sunset"],
      alt: ["قلعة أعيرف الطينية على تلة صخرية في حائل", "The mud-brick A'arif Fort on a rocky hill in Ha'il"],
      short: ["قلعة طينية على تلة تطل على المدينة.", "A mud fort on a hill above the city."],
      text: ["قلعة طينية تعتلي تلة صخرية في وسط مدينة حائل، كانت مرصدًا لمراقبة المدينة والطرق المؤدية إليها، ومن أعلاها إطلالة واسعة على المدينة والجبال المحيطة.", "A mud-brick fort crowning a rocky hill in central Ha'il, once a lookout over the city and the roads leading to it, with a wide view of the city and surrounding mountains from the top."],
      note: ["الصعود عبر درج، فارتدِ حذاءً مريحًا.", "The climb is by stairs, so wear comfortable shoes."]
    },
    {
      id: "hima", region: "najran", link: "https://whc.unesco.org/en/list/1619", cat: "history", lat: 18.3761, lon: 44.4883, hours: 3, cost: 0, img: "hima",
      name: ["منطقة حمى الثقافية", "Hima Cultural Area"],
      where: ["نحو 100 كم شمال مدينة نجران", "About 100 km north of Najran city"],
      costLabel: ["دون تذكرة", "No ticket"],
      best: ["الصباح الباكر في الشتاء", "Early morning in winter"],
      alt: ["رسوم صخرية قديمة على صخور منطقة حمى الثقافية قرب نجران", "Ancient petroglyphs on the rocks of the Hima Cultural Area near Najran"],
      short: ["رسوم ونقوش تمتد سبعة آلاف عام، تراث عالمي.", "Rock art and inscriptions spanning 7,000 years, a World Heritage Site."],
      text: ["على طريق قديم للقوافل شمال نجران، ترك المسافرون والجيوش على صخور حمى رسومًا للصيد والحيوانات ونقوشًا بخطوط المسند والثمودي والنبطي والعربي المبكر، في تتابع يمتد سبعة آلاف عام. وفيها آبار يزيد عمرها على 3,000 عام وما زالت تعطي ماءً عذبًا. أدرجتها اليونسكو في قائمة التراث العالمي عام 2021.", "On an ancient caravan route north of Najran, travellers and armies left hunting scenes, animals and inscriptions in Musnad, Thamudic, Nabataean and early Arabic scripts on Hima's rocks, a sequence spanning 7,000 years. Its wells are more than 3,000 years old and still give fresh water. UNESCO inscribed it on the World Heritage List in 2021."],
      note: ["المواقع متفرقة وبعيدة عن الخدمات، فاحمل الماء والوقود، ولا تلمس النقوش.", "The sites are scattered and far from services, so carry water and fuel, and do not touch the engravings."]
    },
    {
      id: "ukhdood", region: "najran", link: "https://visitsaudi.com/en/najran/attractions/alukhdud-archaeological-site-in-najran", cat: "history", lat: 17.4773, lon: 44.1793, hours: 2, cost: null, img: "ukhdood",
      name: ["موقع الأخدود الأثري", "Al-Ukhdood Archaeological Site"],
      where: ["جنوب شرق مدينة نجران، على ضفة وادي نجران", "South-east of Najran city, on the bank of Wadi Najran"],
      costLabel: ["تحقق من مواعيد الزيارة قبل الذهاب", "Check visiting times before you go"],
      best: ["الصباح أو العصر", "Morning or late afternoon"],
      alt: ["أطلال موقع الأخدود الأثري في نجران", "The ruins of Al-Ukhdood in Najran"],
      short: ["أطلال نجران القديمة على طريق البخور.", "The ruins of ancient Najran on the Incense Road."],
      text: ["موقع مدينة نجران القديمة، وكانت محطة تجارية على طريق البخور منذ منتصف القرن الأول قبل الميلاد. يحيط بقلعتها سور يمتد نحو 235 مترًا طولًا و220 مترًا عرضًا، وتنتشر فيها أساسات حجرية ونقوش بخط المسند، ويرتبط اسمها بقصة أصحاب الأخدود الواردة في سورة البروج. وفيها مركز زوار أنشأته هيئة التراث يعرّف بتاريخ المكان.", "The site of ancient Najran, a trading stop on the Incense Road from the mid-1st century BCE. Its citadel is enclosed by a wall about 235 metres long and 220 metres wide, stone foundations and Musnad inscriptions lie all around, and its name is tied to the story of the People of the Ditch in Surat Al-Buruj. A visitor centre built by the Heritage Commission introduces its history."],
      note: ["ابدأ بمركز الزوار ليتضح لك المكان قبل التجول بين الأطلال.", "Start at the visitor centre to make sense of the site before walking the ruins."]
    },
    {
      id: "emara", region: "najran", link: "https://www.visitsaudi.com/en/najran/attractions/historical-amarah-palace-in-najran", cat: "history", lat: 17.49, lon: 44.1319, hours: 1, cost: 0, img: "emara",
      name: ["قصر الإمارة التاريخي", "Historical Emara Palace"],
      where: ["حي أبا السعود، وسط نجران القديمة", "Aba Al-Saud, the old centre of Najran"],
      costLabel: ["مجانًا", "Free"],
      best: ["العصر", "Late afternoon"],
      alt: ["قصر الإمارة التاريخي في نجران بجدرانه الطينية وأبراجه", "Najran's Historical Emara Palace with its mud walls and towers"],
      short: ["قصر طيني بأبراج دائرية، مقر إمارة نجران سابقًا.", "A towered mud palace, once the seat of the Najran emirate."],
      text: ["قصر من الطين على أساس من الحجر في قلب حي أبا السعود، اكتمل بناؤه عام 1944 بأمر من الملك عبدالعزيز ليكون مقرًا لإمارة نجران، وبقي كذلك حتى عام 1958. يضم نحو ستين غرفة ومسجدًا وبئرًا، وتقوم في أركانه الأربعة أبراج دائرية للمراقبة.", "A mud palace on stone foundations in the heart of Aba Al-Saud, completed in 1944 on the orders of King Abdulaziz as the seat of the Najran emirate, a role it kept until 1958. It has about sixty rooms, a mosque and a well, with round watchtowers at its four corners."],
      note: ["حوله أسواق شعبية للجنابي والحرف النجرانية، فاجمعهما في جولة واحدة.", "Traditional markets for jambiya daggers and Najrani crafts surround it, so combine them in one walk."]
    },
    {
      id: "uruq", region: "najran", far: true, link: "https://whc.unesco.org/en/list/1699", cat: "nature", lat: 19.3639, lon: 45.5983, hours: 4, cost: 0, img: "uruq",
      name: ["محمية عروق بني معارض", "'Uruq Bani Ma'arid"],
      where: ["على الحافة الغربية للربع الخالي، شمال شرق نجران", "On the western edge of the Empty Quarter, north-east of Najran"],
      costLabel: ["دون تذكرة، والدخول عبر المسارات المعتمدة", "No ticket; enter by the approved trails"],
      best: ["الشتاء", "Winter"],
      alt: ["كثبان رملية في الربع الخالي عند الغروب", "Sand dunes in the Empty Quarter at sunset"],
      short: ["أول موقع طبيعي سعودي في قائمة التراث العالمي.", "Saudi Arabia's first natural World Heritage Site."],
      text: ["محمية تتجاوز مساحتها 12,000 كم² في الطرف الغربي من الربع الخالي، حيث تلتقي الكثبان الرملية العالية بنهاية جبال طويق. أُعيد إليها المها العربي وظباء الريم والأدمي، وأُدرجت عام 2023 أول موقع طبيعي سعودي في قائمة التراث العالمي. وفي أبريل 2026 افتتح المركز الوطني لتنمية الحياة الفطرية فيها مسار كندة السياحي بطول 50 كيلومترًا.", "A reserve of more than 12,000 km² on the western rim of the Empty Quarter, where tall dunes meet the end of the Tuwaiq mountains. Arabian oryx and sand and mountain gazelles have been returned to it, and in 2023 it became Saudi Arabia's first natural World Heritage Site. In April 2026 the National Center for Wildlife opened the 50-kilometre Kinda tourist trail there."],
      note: ["رحلة صحراوية بعيدة: التزم بالمسارات المعتمدة وتعليمات المحمية، واحمل ماءً ووقودًا كافيين، ولا تذهب بسيارة واحدة.", "A remote desert trip: keep to the approved trails and the reserve's rules, carry enough water and fuel, and never go with a single car."]
    }
  ];

  const BSC = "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";

  const DEEP_SKY = [
    ["m31", 0.7122, 41.2692, 3.4, ["مجرة المرأة المسلسلة", "Andromeda Galaxy"]],
    ["m42", 5.5881, -5.3911, 4.0, ["سديم الجبار", "Orion Nebula"]],
    ["m44", 8.6733, 19.6667, 3.7, ["عنقود خلية النحل", "Beehive Cluster"]],
    ["m7", 17.8967, -34.7933, 3.3, ["عنقود بطليموس", "Ptolemy Cluster"]],
    ["omegacen", 13.4464, -47.4794, 3.9, ["أوميغا قنطورس", "Omega Centauri"]]
  ];

  window.GUIDE_DATA = { IMAGES, REGIONS, PLACES, SKY: { BSC, DEEP_SKY } };
})();

// #i18n.js
(() => {
  "use strict";

  window.GUIDE_I18N = {
    brand: ["رحّال", "Rahhal"],
    skip: ["انتقل إلى المحتوى", "Skip to content"],
    menu: ["القائمة", "Menu"],
    nav_main: ["التنقل الرئيسي", "Main navigation"],
    nav_home: ["الرئيسية", "Home"],
    nav_regions: ["المناطق", "Regions"],
    nav_places: ["الأماكن", "Places"],
    nav_planner: ["خطّط رحلتك", "Plan a trip"],
    nav_tips: ["نصائح", "Tips"],
    nav_contact: ["تواصل", "Contact"],
    nav_account: ["حسابي", "My account"],
    login: ["دخول", "Sign in"],
    logout: ["تسجيل الخروج", "Sign out"],
    lang_label: ["English", "العربية"],
    footer_about: ["دليل سياحي تفاعلي لمناطق المملكة العربية السعودية، أُعدّ ضمن مشروع مقرر تطوير الويب <span dir=\"ltr\">CS3810</span> في قسم الحوسبة بالليث، جامعة أم القرى.", "An interactive travel guide to the regions of Saudi Arabia, built for the Web Development course <span dir=\"ltr\">CS3810</span> at the Computing Department in Al-Laith, Umm Al-Qura University."],
    footer_pages: ["الصفحات", "Pages"],
    footer_regions: ["المناطق", "Regions"],
    footer_sources: ["مصادر رسمية", "Official sources"],
    src_visitsaudi: ["روح السعودية", "Visit Saudi"],
    src_unesco: ["التراث العالمي في السعودية", "Saudi World Heritage"],
    db_server: ["متصل بقاعدة بيانات SQLite", "Connected to an SQLite database"],
    db_local: ["وضع العرض: بياناتك محفوظة في متصفحك", "Demo mode: your data is stored in this browser"],
    cat_all: ["الكل", "All"],
    cat_history: ["تاريخ", "History"],
    cat_nature: ["طبيعة", "Nature"],
    cat_experience: ["تجارب", "Experiences"],
    all_regions: ["كل المناطق", "All regions"],
    km: ["كم", "km"],
    sar: ["ريال", "SAR"],
    hour_1: ["ساعة", "1 hour"],
    hour_2: ["ساعتان", "2 hours"],
    hour_15: ["ساعة ونصف", "1.5 hours"],
    hours_n: ["{n} ساعات", "{n} hours"],
    hours_short: ["{n} س", "{n} h"],
    place_1: ["مكان واحد", "1 place"],
    place_2: ["مكانان", "2 places"],
    places_n: ["{n} أماكن", "{n} places"],
    places_many: ["{n} مكانًا", "{n} places"],
    day_n: ["اليوم {n}", "Day {n}"],
    day_1: ["يوم", "day"],
    days_n: ["أيام", "days"],
    open: ["افتح", "Open"],
    delete: ["احذف", "Delete"],
    confirm_delete: ["اضغط للتأكيد", "Tap to confirm"],
    close: ["إغلاق", "Close"],
    save: ["احفظ", "Save"],
    saved: ["حُفظ", "Saved"],
    loading: ["جارٍ التحميل", "Loading"],

    auth_title_login: ["تسجيل الدخول", "Sign in"],
    auth_title_register: ["إنشاء حساب", "Create account"],
    auth_q_login: ["ما عندك حساب؟", "No account?"],
    auth_go_register: ["أنشئ حساب", "Create one"],
    auth_q_register: ["عندك حساب؟", "Have an account?"],
    auth_go_login: ["سجّل دخولك", "Sign in"],
    auth_tab_login: ["دخول", "Sign in"],
    auth_tab_register: ["حساب جديد", "New account"],
    auth_username: ["اسم المستخدم", "Username"],
    auth_password: ["كلمة المرور", "Password"],
    auth_display: ["اسمك (اختياري)", "Your name (optional)"],
    auth_show: ["إظهار", "Show"],
    auth_hide: ["إخفاء", "Hide"],
    auth_submit_login: ["دخول", "Sign in"],
    auth_submit_register: ["أنشئ الحساب", "Create account"],
    auth_hint: ["اسم مستخدم وكلمة مرور فقط، بدون بريد ولا رسائل تحقق.", "Just a username and password. No email, no verification codes."],
    auth_need: ["سجّل دخولك لتستفيد من هذه الخدمة.", "Sign in to use this service."],
    auth_welcome: ["أهلًا {name}", "Welcome, {name}"],
    auth_bye: ["سجّلت خروجك", "You have signed out"],
    err_bad_username: ["اسم المستخدم من 3 إلى 24 حرفًا أو رقمًا، بدون مسافات", "Usernames are 3–24 letters or numbers, no spaces"],
    err_bad_password: ["كلمة المرور 6 أحرف على الأقل", "Passwords need at least 6 characters"],
    err_username_taken: ["اسم المستخدم مستخدم، جرّب اسمًا آخر", "That username is taken, try another"],
    err_bad_credentials: ["اسم المستخدم أو كلمة المرور غير صحيحة", "Wrong username or password"],
    err_slow_down: ["محاولات كثيرة، انتظر قليلًا ثم حاول", "Too many attempts, wait a moment"],
    err_login_required: ["سجّل دخولك أولًا", "Please sign in first"],
    err_no_crypto: ["المتصفح لا يدعم التشفير هنا، افتح الموقع عبر الخادم أو رابط https", "This browser can't hash passwords here; open the site via the server or https"],
    err_generic: ["حدث خطأ، حاول مرة أخرى", "Something went wrong, please try again"],

    svc_title: ["خدمات حسابك", "Your account services"],
    svc_lead: ["حساب بسيط باسم مستخدم وكلمة مرور يفتح لك هذه الخدمات:", "A simple account with just a username and password unlocks:"],
    svc_history_t: ["سجل رحلاتك", "Trip history"],
    svc_history_d: ["كل رحلة تخططها تُحفظ في حسابك مع تاريخها وحالتها وتقييمك لها.", "Every trip you plan is saved with its date, status and your rating."],
    svc_fav_t: ["المفضلة", "Favourites"],
    svc_fav_d: ["احفظ الأماكن التي تعجبك وأضفها إلى رحلتك بضغطة.", "Save the places you love and add them to a trip in one tap."],
    svc_passport_t: ["جواز السفر السياحي", "Travel passport"],
    svc_passport_d: ["ختم لكل منطقة تزورها، مع إحصاءات رحلاتك والمسافات التي قطعتها.", "A stamp for every region you visit, plus stats and distances travelled."],
    svc_weather_t: ["طقس رحلتك القادمة", "Your next trip's weather"],
    svc_weather_d: ["عدّ تنازلي لرحلتك وتوقعات الطقس في وجهتك قبلها بأسبوعين.", "A countdown to your trip and the forecast at your destination two weeks ahead."],
    svc_messages_t: ["رسائلك وردود الفريق", "Messages and replies"],
    svc_messages_d: ["تُحفظ رسائلك باسم المستخدم وترى رد الفريق في حسابك.", "Your messages are saved under your username and replies appear in your account."],
    svc_cta: ["أنشئ حسابك", "Create your account"],
    svc_cta_in: ["افتح حسابك", "Open your account"],

    wx_clear: ["صافٍ", "Clear"],
    wx_few: ["غيوم خفيفة", "Light clouds"],
    wx_scattered: ["غيوم متفرقة", "Scattered clouds"],
    wx_overcast: ["غائم", "Overcast"],
    wx_rain: ["مطر", "Rain"],
    wx_storm: ["عاصفة رعدية", "Thunderstorm"],
    wx_fog: ["ضباب", "Fog"],
    wx_dust: ["غبار", "Dust"],
    wx_snow: ["ثلج", "Snow"],
    wx_failed: ["تعذّر جلب الطقس", "Weather unavailable"],
    wx_try: ["جرّب الطقس", "Try the weather"],
    wx_real: ["الطقس الفعلي", "Actual weather"],
    wx_try_hint: ["شاهد المعالم في أجواء مختلفة، ثم عُد إلى الطقس الفعلي.", "See the landmarks in different weather, then return to the actual weather."],
    w_temp: ["الحرارة", "Temperature"],
    w_desc: ["الحالة", "Conditions"],
    w_wind: ["الرياح", "Wind"],
    w_sun: ["الشروق والغروب", "Sunrise and sunset"],
    w_kmh: ["{n} كم/س", "{n} km/h"],
    w_and: ["{a} و {b}", "{a} and {b}"],
    sky_time_in: ["الساعة في {name}", "Time in {name}"],
    sky_tonight_in: ["الليلة في {name}", "Tonight in {name}"],
    phase_tonight: ["الليلة", "Tonight"],
    obs_now_at: ["الآن · {t}", "Now · {t}"],
    obs_tonight_at: ["الليلة · {t}", "Tonight · {t}"],
    phase_auto: ["الآن", "Now"],
    phase_dawn: ["فجر", "Dawn"],
    phase_day: ["نهار", "Day"],
    phase_sunset: ["غروب", "Sunset"],
    phase_night: ["ليل", "Night"],
    phase_preview: ["معاينة: {p}", "Preview: {p}"],
    phase_group: ["غيّر وقت الصورة", "Change the time of day"],
    sky_note: ["الإضاءة والغيوم والنجوم في الصورة تتبع الوقت والطقس الفعليين في {name}.", "The light, clouds and stars in the photo follow the actual time and weather in {name}."],
    cam_pick: ["اختر المنطقة", "Choose a region"],

    obs_title: ["سماء {name} الليلة", "{name}'s sky tonight"],
    obs_lead: ["النجوم والكواكب والقمر والمجرة في مواقعها الحقيقية فوق {name} الآن، تتحرك مع دوران الأرض. اسحب السماء لتغيّر الاتجاه، والمس أي نجم لتعرف اسمه.", "Stars, planets, the Moon and the Milky Way in their real positions over {name} right now, moving as the Earth turns. Drag the sky to look around and tap any star to see its name."],
    obs_lines: ["خطوط الكوكبات", "Constellation lines"],
    obs_labels: ["الأسماء", "Names"],
    obs_speed: ["سرعة الزمن", "Time speed"],
    obs_now: ["الوقت الحقيقي", "Real time"],
    obs_night: ["اعرضها كأنها ليل", "Show as night"],
    obs_center: ["اتجه إلى المجرة", "Face the Milky Way"],
    obs_zoom_in: ["تقريب", "Zoom in"],
    obs_zoom_out: ["تبعيد", "Zoom out"],
    obs_turn_left: ["التفت يسارًا", "Turn left"],
    obs_turn_right: ["التفت يمينًا", "Turn right"],
    obs_daytime: ["الشمس فوق الأفق الآن، فالنجوم مختفية خلف ضوء النهار.", "The sun is up, so the stars are hidden by daylight."],
    obs_sim_time: ["الوقت في السماء: {t}", "Sky time: {t}"],
    obs_moon: ["القمر", "Moon"],
    obs_moon_lit: ["{p}٪ مضاء", "{p}% lit"],
    obs_moon_below: ["تحت الأفق", "Below the horizon"],
    obs_planets: ["الكواكب الظاهرة", "Visible planets"],
    obs_none: ["لا يوجد فوق الأفق الآن", "None above the horizon now"],
    obs_sun: ["الشمس", "Sun"],
    obs_sun_below: ["تحت الأفق بـ {d}°", "{d}° below the horizon"],
    obs_sun_above: ["فوق الأفق بـ {d}°", "{d}° above the horizon"],
    obs_mw: ["المجرة", "Milky Way"],
    obs_mw_up: ["مركز المجرة فوق الأفق", "Galactic centre is up"],
    obs_mw_down: ["مركز المجرة تحت الأفق", "Galactic centre is below the horizon"],
    obs_clouds: ["الغيوم", "Clouds"],
    obs_pos: ["الارتفاع {a}° · الاتجاه {z}", "Altitude {a}° · Bearing {z}"],
    obs_mag: ["القدر الظاهري {m}", "Magnitude {m}"],
    obs_type_star: ["نجم", "Star"],
    obs_type_planet: ["كوكب", "Planet"],
    obs_type_moon: ["القمر", "The Moon"],
    obs_type_dso: ["جرم عميق", "Deep-sky object"],
    obs_in: ["في كوكبة {c}", "in {c}"],
    obs_dir: ["الاتجاه: {d}", "Facing: {d}"],
    moon: ["القمر", "Moon"],
    moon_new: ["محاق", "New moon"],
    moon_wax_cres: ["هلال متزايد", "Waxing crescent"],
    moon_first: ["تربيع أول", "First quarter"],
    moon_wax_gib: ["أحدب متزايد", "Waxing gibbous"],
    moon_full: ["بدر", "Full moon"],
    moon_wan_gib: ["أحدب متناقص", "Waning gibbous"],
    moon_last: ["تربيع ثانٍ", "Last quarter"],
    moon_wan_cres: ["هلال متناقص", "Waning crescent"],
    planet_mercury: ["عطارد", "Mercury"],
    planet_venus: ["الزهرة", "Venus"],
    planet_mars: ["المريخ", "Mars"],
    planet_jupiter: ["المشتري", "Jupiter"],
    planet_saturn: ["زحل", "Saturn"],
    dir_n: ["شمال", "N"],
    dir_ne: ["شمال شرق", "NE"],
    dir_e: ["شرق", "E"],
    dir_se: ["جنوب شرق", "SE"],
    dir_s: ["جنوب", "S"],
    dir_sw: ["جنوب غرب", "SW"],
    dir_w: ["غرب", "W"],
    dir_nw: ["شمال غرب", "NW"],

    title_home: ["رحّال | دليل سياحي لثماني مناطق سعودية", "Rahhal | A travel guide to eight Saudi regions"],
    desc_home: ["دليل سياحي تفاعلي لثماني مناطق في المملكة: معالم، ومخطط رحلات، وطقس وسماء حقيقيان.", "An interactive guide to eight Saudi regions: landmarks, a trip planner, and real weather and skies."],
    home_place: ["المملكة العربية السعودية", "Kingdom of Saudi Arabia"],
    home_h1: ["اكتشف السعودية", "Discover Saudi"],
    home_lead: ["ثماني مناطق لكل منها هويتها، وأربعة وثلاثون معلمًا بين الصحراء والجبال والبحر، منها مواقع التراث العالمي السعودية الثمانية، وسماء حقيقية تتحرك فوقها الآن.", "Eight regions, each with its own identity, thirty-four landmarks between desert, mountains and sea, including all eight Saudi World Heritage Sites, and a real sky turning above them right now."],
    home_explore: ["استكشف المناطق", "Explore the regions"],
    home_plan: ["خطّط رحلتك", "Plan your trip"],
    home_regions_title: ["ثماني مناطق، ثماني هويات", "Eight regions, eight identities"],
    home_regions_lead: ["لكل منطقة تصميمها الخاص المستوحى من عمارتها وألوانها، وطقسها الذي تراه الآن على صورها.", "Each region has its own design drawn from its architecture and colours, and the weather you see on its photos is happening now."],
    stat_regions: ["مناطق في الدليل", "regions in the guide"],
    stat_places: ["معلمًا بين التاريخ والطبيعة", "landmarks of history and nature"],
    stat_unesco: ["مواقع سعودية في التراث العالمي، كلها في الدليل", "Saudi World Heritage Sites, all in the guide"],
    auto_skip: ["لم يتسع الوقت لـ: {names}. زد عدد الأيام لتشملها.", "No time left for: {names}. Add days to include them."],
    cost_open: ["بعض الأماكن سعرها متغير ولم يُحسب في المجموع", "Some places have variable prices that are not in the total"],
    stat_stars: ["نجمًا بموقعه الحقيقي في سماء الموقع", "stars at their true positions in our sky"],
    stats_title: ["الدليل في أرقام", "The guide in numbers"],
    stats_lead: ["كل ما في هذا الدليل مبني على بيانات حقيقية: مواقع المعالم، والطقس، وحتى النجوم.", "Everything here is built on real data: landmark locations, the weather and even the stars."],
    home_featured_title: ["ثلاثة أماكن لا تفوّتها", "Three places not to miss"],
    all_places: ["كل الأماكن", "All places"],
    home_cta_title: ["رتّب رحلتك يومًا بيوم", "Plan your trip day by day"],
    home_cta_text: ["اختر المنطقة وعدد الأيام ونقترح لك خطة، أو اسحب الأماكن بنفسك. احفظها في حسابك وتابعها في سجل رحلاتك.", "Pick a region and the number of days and we'll suggest a plan, or drag places in yourself. Save it to your account and track it in your trip history."],
    home_cta_btn: ["افتح المخطط", "Open the planner"],
    region_open: ["اكتشف {name}", "Discover {name}"],

    title_region: ["{name} | رحّال", "{name} | Rahhal"],
    region_explore: ["استكشف الأماكن", "Explore the places"],
    region_plan: ["خطّط رحلة إلى {name}", "Plan a trip to {name}"],
    region_intro_title: ["عن {name}", "About {name}"],
    region_timeline_title: ["محطات من تاريخ {name}", "Moments in {name}'s history"],
    region_places_title: ["معالم {name}", "Landmarks of {name}"],
    region_climate_title: ["متى تزور {name}؟", "When to visit {name}?"],
    region_best: ["أفضل وقت للزيارة", "Best time to visit"],
    region_tips_title: ["قبل أن تذهب", "Before you go"],
    region_climate_note: ["متوسط درجات الحرارة الشهرية بالدرجة المئوية، قيم تقريبية.", "Average monthly temperatures in °C, approximate."],
    region_other: ["مناطق أخرى", "Other regions"],
    region_map_title: ["خريطة معالم {name}", "Map of {name}'s landmarks"],
    film_title: ["شاهد العُلا واسمعها", "Watch and hear AlUla"],
    film_text: ["فيلم <i>مهندسو الجزيرة العربية القديمة</i> من إنتاج Discovery، يروي قصة الأنباط الذين نحتوا مدنهم في صخور العُلا.", "<i>Engineers of Ancient Arabia</i>, a Discovery documentary about the Nabataeans who carved their cities into AlUla's rocks."],
    film_open: ["افتح الفيلم في يوتيوب", "Open the film on YouTube"],
    film_play: ["شغّل الفيلم الوثائقي", "Play the documentary"],
    film_play_clip: ["شغّل المقطع", "Play the video"],
    film_open_clip: ["افتح المقطع في يوتيوب", "Open the video on YouTube"],
    sound_on: ["شغّل صوت الريح", "Play the desert wind"],
    sound_off: ["أوقف صوت الريح", "Stop the desert wind"],
    sound_text: ["صوت ريح هادئة يرافقك وأنت تتصفّح.", "A gentle wind to keep you company while you browse."],
    sound_blocked: ["المتصفح منع تشغيل الصوت، حاول مرة أخرى", "The browser blocked the sound, try again"],
    hi: ["العظمى", "High"],
    lo: ["الصغرى", "Low"],
    month_now: ["الشهر الحالي", "This month"],
    m1: ["يناير", "Jan"], m2: ["فبراير", "Feb"], m3: ["مارس", "Mar"], m4: ["أبريل", "Apr"], m5: ["مايو", "May"], m6: ["يونيو", "Jun"],
    m7: ["يوليو", "Jul"], m8: ["أغسطس", "Aug"], m9: ["سبتمبر", "Sep"], m10: ["أكتوبر", "Oct"], m11: ["نوفمبر", "Nov"], m12: ["ديسمبر", "Dec"],

    d_duration: ["مدة الزيارة", "Visit length"],
    d_cost: ["التكلفة", "Cost"],
    d_best: ["أفضل وقت", "Best time"],
    d_where: ["الموقع", "Location"],
    d_add: ["أضف إلى رحلتي", "Add to my trip"],
    d_added: ["أُضيف «{name}» إلى رحلتك، تجده في صفحة المخطط", "“{name}” was added to your trip; find it in the planner"],
    d_listen: ["استمع للوصف", "Listen"],
    d_stop: ["أوقف القراءة", "Stop"],
    d_maps: ["افتح في الخرائط", "Open in Maps"],
    d_fav: ["أضف إلى المفضلة", "Save to favourites"],
    d_unfav: ["في المفضلة", "In favourites"],
    fav_added: ["حُفظ «{name}» في المفضلة", "“{name}” saved to favourites"],
    fav_removed: ["أُزيل من المفضلة", "Removed from favourites"],
    tts_none: ["متصفحك لا يدعم القراءة الصوتية", "Your browser does not support speech"],
    tts_novoice: ["لا يوجد صوت مناسب في جهازك، سيُقرأ بالصوت الافتراضي", "No matching voice on this device; using the default voice"],
    map_note: ["اضغط على أي دبوس لتقرأ عن المكان.", "Tap any pin to read about the place."],
    map_fallback: ["تعذّر تحميل الخريطة التفصيلية، فهذه مواقع تقريبية.", "The detailed map could not load, so positions are approximate."],
    in_region: ["في {name}", "in {name}"],

    title_places: ["الأماكن | رحّال", "Places | Rahhal"],
    desc_places: ["خريطة تفاعلية لمعالم ثماني مناطق في المملكة مع وصف كل مكان ومدة زيارته وتكلفته.", "An interactive map of landmarks across eight Saudi regions, with descriptions, visit times and costs."],
    places_h1: ["أماكن السعودية", "Places in Saudi Arabia"],
    places_lead: ["أربعة وثلاثون معلمًا في ثماني مناطق. اختر من الخريطة أو القائمة، واستمع للوصف، وأضف ما يعجبك إلى رحلتك.", "Thirty-four landmarks across eight regions. Pick from the map or the list, listen to the description and add favourites to your trip."],
    explorer_title: ["مستكشف الأماكن", "Place explorer"],
    filter_region: ["تصفية حسب المنطقة", "Filter by region"],
    filter_type: ["تصفية حسب النوع", "Filter by type"],
    search_ph: ["ابحث عن مكان", "Search for a place"],
    all_title: ["كل الأماكن", "All places"],
    no_results: ["لا يوجد مكان بهذا الاسم. جرّب كلمة أخرى أو اختر «الكل».", "No place matches. Try another word or choose “All”."],
    prices_note: ["الأسعار تقريبية وقد تتغير حسب الموسم، فتحقق من المصادر الرسمية قبل الزيارة.", "Prices are approximate and change with the season, so check official sources before you go."],

    title_planner: ["خطّط رحلتك | رحّال", "Plan your trip | Rahhal"],
    desc_planner: ["رتّب رحلتك في السعودية يومًا بيوم واحفظها في حسابك.", "Plan your Saudi trip day by day and save it to your account."],
    planner_h1: ["خطّط رحلتك", "Plan your trip"],
    planner_lead: ["اسحب الأماكن إلى أيام رحلتك أو دعنا نقترح خطة. نحسب الوقت والتكلفة والمسافة لكل يوم، وتُحفظ رحلاتك في حسابك.", "Drag places into your days or let us suggest a plan. We work out the time, cost and distance for each day, and your trips are saved to your account."],
    planner_title: ["مخطط الرحلة", "Trip planner"],
    trip_name: ["اسم الرحلة", "Trip name"],
    trip_default: ["رحلتي", "My trip"],
    trip_date: ["تاريخ البداية", "Start date"],
    trip_days: ["عدد أيام الرحلة", "Number of days"],
    day_minus: ["إنقاص يوم", "Remove a day"],
    day_plus: ["إضافة يوم", "Add a day"],
    sum_places: ["الأماكن", "Places"],
    sum_hours: ["الساعات", "Hours"],
    sum_cost: ["التكلفة التقريبية", "Approx. cost"],
    sum_km: ["المسافة", "Distance"],
    pool_title: ["الأماكن", "Places"],
    pool_hint: ["اسحب المكان إلى اليوم الذي تريده، أو اضغط <b>+</b> ليُضاف إلى اليوم المحدد.", "Drag a place into a day, or press <b>+</b> to add it to the selected day."],
    pool_region: ["أماكن منطقة", "Places in"],
    auto_title: ["اقترح لي خطة", "Suggest a plan"],
    auto_region: ["المنطقة", "Region"],
    auto_days: ["الأيام", "Days"],
    auto_btn: ["اقترح", "Suggest"],
    auto_done: ["جهّزنا لك خطة من {n} أيام في {name}", "Here is a {n}-day plan for {name}"],
    board_label: ["أيام الرحلة", "Trip days"],
    add_to_day: ["أضف {name} إلى اليوم {n}", "Add {name} to day {n}"],
    remove_item: ["احذف {name}", "Remove {name}"],
    save_trip: ["احفظ الرحلة في حسابي", "Save trip to my account"],
    export_trip: ["نزّل الخطة صورة", "Download as image"],
    new_trip: ["رحلة جديدة", "New trip"],
    share_trip: ["انسخ رابط الخطة", "Copy plan link"],
    saved_title: ["رحلاتك المحفوظة", "Your saved trips"],
    saved_empty: ["لم تحفظ أي رحلة بعد. رتّب أيامك ثم اضغط «احفظ الرحلة».", "No saved trips yet. Arrange your days, then press “Save trip”."],
    saved_login: ["سجّل دخولك لتحفظ رحلاتك في حسابك وتتابعها في سجل رحلاتك.", "Sign in to save trips to your account and follow them in your trip history."],
    day_empty: ["اسحب مكانًا إلى هنا", "Drag a place here"],
    day_busy: ["هذا اليوم مزدحم، جرّب نقل مكان إلى يوم آخر.", "This day is packed; try moving a place to another day."],
    day_far: ["أماكن هذا اليوم متباعدة ({km} كم)، فكّر في تقسيمها على يومين.", "Places on this day are far apart ({km} km); consider splitting them."],
    t_added_day: ["أُضيف «{name}» إلى اليوم {n}", "Added “{name}” to day {n}"],
    t_saved: ["حُفظت الرحلة في حسابك", "Trip saved to your account"],
    t_new: ["بدأت رحلة جديدة", "Started a new trip"],
    t_opened: ["فُتحت «{name}»", "Opened “{name}”"],
    t_deleted: ["حُذفت الرحلة", "Trip deleted"],
    t_need_name: ["اكتب اسمًا للرحلة أولًا", "Give the trip a name first"],
    t_need_place: ["أضف مكانًا واحدًا على الأقل قبل الحفظ", "Add at least one place before saving"],
    t_empty: ["خطتك فارغة، أضف أماكن أولًا", "Your plan is empty; add places first"],
    t_exported: ["نُزّلت الخطة صورة", "Plan downloaded as an image"],
    t_export_fail: ["تعذّر إنشاء الصورة", "Could not create the image"],
    t_moved: ["نُقلت أماكن اليوم المحذوف إلى اليوم الأخير", "Places from the removed day moved to the last day"],
    t_pending: ["أُضيفت {n} أماكن إلى رحلتك", "{n} places were added to your trip"],
    t_link: ["نُسخ رابط الخطة", "Plan link copied"],
    t_link_loaded: ["فُتحت خطة مشتركة", "Opened a shared plan"],
    free_day: ["يوم حر", "Free day"],
    export_sum: ["{p} أماكن، {h} ساعات، نحو {c} ريال", "{p} places, {h} hours, about SAR {c}"],
    last_edit: ["آخر تعديل {d}", "Edited {d}"],
    status_planned: ["مخطط لها", "Planned"],
    status_done: ["تمت", "Completed"],
    status_upcoming: ["قادمة", "Upcoming"],

    title_tips: ["نصائح الرحلة | رحّال", "Travel tips | Rahhal"],
    desc_tips: ["أفضل وقت لزيارة كل منطقة، ونصائح عملية، وقائمة تجهيز الحقيبة.", "The best time to visit each region, practical advice and a packing list."],
    tips_h1: ["نصائح قبل أن تنطلق", "Tips before you set off"],
    tips_lead: ["متى تزور كل منطقة، وماذا تحمل في حقيبتك، وكيف تتنقل بين معالمها.", "When to visit each region, what to pack and how to get around."],
    climate_title: ["متى تزور؟", "When to visit?"],
    climate_text: ["المملكة واسعة ومناخها متنوع: الشتاء معتدل في أغلب المناطق، والصيف حار جدًا في الوسط والشرق، بينما تبقى مرتفعات <b>عسير</b> لطيفة صيفًا. <em>اختر المنطقة لترى متوسط حرارتها في كل شهر.</em>", "The Kingdom is vast and its climate varies: winters are mild in most regions and summers are very hot in the centre and east, while the highlands of <b>Asir</b> stay pleasant in summer. <em>Choose a region to see its monthly averages.</em>"],
    climate_pick: ["اختر المنطقة", "Choose a region"],
    climate_now: ["الصف المميز هو الشهر الحالي.", "The highlighted row is the current month."],
    climate_caption: ["متوسط درجات الحرارة الشهرية في {name} بالدرجة المئوية (قيم تقريبية)", "Average monthly temperatures in {name}, °C (approximate)"],
    col_month: ["الشهر", "Month"],
    col_rate: ["مناسب للزيارة", "Good to visit"],
    rate_good: ["ممتاز", "Great"],
    rate_ok: ["جيد", "Good"],
    rate_hot: ["حار", "Hot"],
    rate_vhot: ["حار جدًا", "Very hot"],
    rate_cold: ["بارد ليلًا", "Cold nights"],
    advice_title: ["نصائح عملية", "Practical advice"],
    acc_dress_t: ["اللباس المناسب", "What to wear"],
    acc_dress_p: ["البس ملابس خفيفة فاتحة اللون في النهار، واحمل سترة للمساء؛ فليالي الشتاء باردة في الشمال والمرتفعات. واختر حذاءً مريحًا للمشي على الرمل والصخور.", "Wear light, pale clothes by day and bring a jacket for the evening; winter nights are cold in the north and the highlands. Choose comfortable shoes for sand and rock."],
    acc_book_t: ["الحجز المسبق", "Book ahead"],
    acc_book_p: ["بعض المواقع مثل الحِجر ودادان والطريف تُزار بتذاكر أو جولات بمواعيد، فاحجز من مواقعها الرسمية قبل موعدك بوقت كافٍ، خاصة في الإجازات والمواسم.", "Some sites such as Hegra, Dadan and At-Turaif need tickets or timed tours, so book on their official sites well ahead, especially during holidays."],
    acc_move_t: ["التنقل بين المعالم", "Getting around"],
    acc_move_p: ["المسافات بين المناطق كبيرة، فالطيران الداخلي أسرع للتنقل بينها، والسيارة أسهل وسيلة داخل كل منطقة. وبعض المواقع الصحراوية تحتاج سيارة دفع رباعي.", "Distances between regions are large, so domestic flights are fastest between them, and a car is easiest within each region. Some desert sites need a 4x4."],
    acc_photo_t: ["التصوير", "Photography"],
    acc_photo_p: ["أجمل ضوء عند الشروق والغروب، حين تتحول الصخور إلى الأحمر والذهبي. واستأذن قبل تصوير الناس، والتزم بتعليمات التصوير في المتاحف.", "The best light is at sunrise and sunset, when the rocks turn red and gold. Ask before photographing people and follow museum photo rules."],
    acc_respect_t: ["احترام المواقع الأثرية", "Respect heritage sites"],
    acc_respect_p: ["لا تلمس النقوش ولا تتسلق الصخور الأثرية، والتزم بالممرات المحددة للزوار. هذه المواقع صمدت آلاف السنين، وحمايتها مسؤولية كل زائر.", "Don't touch inscriptions or climb ancient rocks, and stay on marked paths. These sites have survived thousands of years, and protecting them is every visitor's job."],
    steps_title: ["قبل أن تغادر منزلك", "Before you leave home"],
    step_1: ["تحقق من طقس وجهتك من صفحة المنطقة.", "Check your destination's weather on its region page."],
    step_2: ["احجز الجولات والتذاكر مسبقًا.", "Book tours and tickets in advance."],
    step_3: ["رتّب أيامك في <a href=\"planner.html\">مخطط الرحلة</a> واحفظها في حسابك.", "Plan your days in the <a href=\"planner.html\">trip planner</a> and save them to your account."],
    step_4: ["جهّز حقيبتك من القائمة أدناه.", "Pack using the list below."],
    step_5: ["نزّل خرائط وجهتك على جوالك لتعمل دون إنترنت.", "Download offline maps of your destination to your phone."],
    fact_title: ["هل تعلم؟", "Did you know?"],
    fact_next: ["معلومة أخرى", "Another fact"],
    fact_1: ["قصر الفريد في الحِجر لم يكتمل نحته، ولهذا يكشف للباحثين مراحل نحت الواجهات النبطية.", "Qasr al-Farid at Hegra was never finished, which shows researchers how Nabataean façades were carved."],
    fact_2: ["نافورة الملك فهد في جدة أطول نافورة في العالم، وتقذف الماء حتى 312 مترًا.", "King Fahd's Fountain in Jeddah is the world's tallest, shooting water up to 312 metres."],
    fact_3: ["قمة السودة في عسير أعلى قمم المملكة بارتفاع يقارب 3000 متر.", "Al-Soudah in Asir is the Kingdom's highest peak at close to 3,000 metres."],
    fact_4: ["تسجل موسوعة غينيس واحة الأحساء أكبر واحة نخيل في العالم.", "Guinness World Records lists Al-Ahsa as the world's largest palm oasis."],
    fact_5: ["كثير من أسماء النجوم المستخدمة عالميًا عربية الأصل، مثل الدبران والطائر وذنب الدجاجة.", "Many star names used worldwide are Arabic, such as Aldebaran, Altair and Deneb."],
    fact_6: ["رسوم جبة الصخرية في حائل تعود إلى آلاف السنين، حين كانت المنطقة تحيط ببحيرة.", "The rock art of Jubbah in Ha'il dates back thousands of years, to when a lake lay nearby."],
    fact_7: ["مبنى مرايا في العُلا تكسوه 9,740 مترًا مربعًا من المرايا.", "Maraya in AlUla is clad in 9,740 square metres of mirrors."],
    fact_8: ["حي الطريف في الدرعية كان عاصمة الدولة السعودية الأولى بين 1727 و1818.", "At-Turaif in Diriyah was the capital of the First Saudi State from 1727 to 1818."],
    pack_title: ["حقيبة الرحلة", "Packing list"],
    pack_text: ["أشّر على ما جهّزته، وتبقى اختياراتك محفوظة حين تعود للصفحة.", "Tick what you've packed; your choices stay saved when you come back."],
    pack_reset: ["ابدأ من جديد", "Start over"],
    pack_done: ["حقيبتك جاهزة، رحلة موفقة", "You're all packed. Have a great trip"],
    pack_progress: ["جهّزت {d} من {t}", "{d} of {t} packed"],
    pack_water: ["ماء يكفي اليوم", "Enough water for the day"],
    pack_sunscreen: ["واقي شمس", "Sunscreen"],
    pack_glasses: ["نظارة شمسية", "Sunglasses"],
    pack_hat: ["قبعة أو شماغ", "A hat or shemagh"],
    pack_jacket: ["سترة للمساء", "A jacket for the evening"],
    pack_shoes: ["حذاء مريح للمشي", "Comfortable walking shoes"],
    pack_power: ["شاحن متنقل", "A power bank"],
    pack_id: ["الهوية أو الجواز", "ID or passport"],
    pack_tickets: ["تذاكر الجولات", "Tour tickets"],

    title_contact: ["تواصل معنا | رحّال", "Contact | Rahhal"],
    desc_contact: ["راسل فريق رحّال واحسب المسافة إلى وجهتك.", "Message the Rahhal team and work out the distance to your destination."],
    contact_h1: ["تواصل معنا", "Contact us"],
    contact_lead: ["سؤال عن مكان، أو اقتراح نضيفه إلى الدليل؟ اكتب لنا.", "A question about a place, or a suggestion for the guide? Write to us."],
    form_title: ["أرسل رسالة", "Send a message"],
    f_name: ["الاسم", "Name"],
    f_email: ["البريد الإلكتروني", "Email"],
    f_email_opt: ["البريد الإلكتروني (اختياري)", "Email (optional)"],
    f_topic: ["الموضوع", "Topic"],
    topic_q: ["سؤال عن مكان", "A question about a place"],
    topic_s: ["اقتراح مكان جديد", "Suggest a new place"],
    topic_n: ["ملاحظة على الموقع", "Feedback on the site"],
    topic_t: ["شكر وإشادة", "Thanks and praise"],
    f_message: ["الرسالة", "Message"],
    f_send: ["أرسل الرسالة", "Send message"],
    f_as_user: ["ستُحفظ رسالتك باسم المستخدم <b dir=\"ltr\">@{u}</b> وترى رد الفريق في حسابك.", "Your message will be saved under <b dir=\"ltr\">@{u}</b> and replies will appear in your account."],
    f_guest: ["<a href=\"#\" data-login>سجّل دخولك</a> لتُحفظ رسائلك باسمك وتتابع ردود الفريق.", "<a href=\"#\" data-login>Sign in</a> to save messages under your name and follow replies."],
    f_db_server: ["تُحفظ الرسائل في قاعدة بيانات SQLite على الخادم.", "Messages are stored in an SQLite database on the server."],
    f_db_local: ["الموقع الآن في وضع العرض، فتُحفظ رسائلك في متصفحك.", "The site is in demo mode, so messages are stored in your browser."],
    err_name: ["اكتب اسمك (حرفان على الأقل)", "Enter your name (at least 2 characters)"],
    err_email_empty: ["اكتب بريدك الإلكتروني", "Enter your email"],
    err_email_bad: ["صيغة البريد غير صحيحة، مثال: name@example.com", "That email doesn't look right, e.g. name@example.com"],
    err_message: ["اكتب رسالتك", "Write your message"],
    t_check_fields: ["راجع الحقول المظللة قبل الإرسال", "Check the highlighted fields before sending"],
    t_sent: ["شكرًا {name}، وصلت رسالتك", "Thanks {name}, your message has arrived"],
    my_messages: ["رسائلك", "Your messages"],
    msg_waiting: ["بانتظار الرد", "Awaiting reply"],
    msg_replied: ["رد الفريق", "Team reply"],
    distance_title: ["كم تبعد عن وجهتك؟", "How far is your destination?"],
    distance_lead: ["اختر مدينتك ووجهتك، أو استخدم موقعك الحالي.", "Choose your city and destination, or use your current location."],
    your_city: ["مدينتك", "Your city"],
    pick_city: ["اختر مدينة", "Choose a city"],
    dest: ["الوجهة", "Destination"],
    use_location: ["استخدم موقعي", "Use my location"],
    locating: ["جارٍ تحديد موقعك", "Finding you"],
    km_straight: ["كم بخط مستقيم", "km in a straight line"],
    km_road: ["كم بالطريق", "km by road"],
    drive_road: ["مدة القيادة", "Driving time"],
    road_note: ["حسب مسار الطريق من {from} إلى {to}.", "Following the road from {from} to {to}."],
    approx_line: ["مسافة تقريبية بخط مستقيم", "Approximate straight-line distance"],
    dur_hm: ["{h} س {m} د", "{h} h {m} min"],
    dur_m: ["{m} د", "{m} min"],
    d_official: ["الموقع الرسمي والحجز", "Official site & booking"],
    acc_delete_title: ["حذف الحساب", "Delete account"],
    acc_delete_btn: ["احذف حسابي", "Delete my account"],
    acc_delete_confirm: ["اكتب كلمة المرور لتأكيد الحذف", "Enter your password to confirm"],
    t_deleted: ["حُذف حسابك وكل بياناته", "Your account and its data were deleted"],
    drive_hours: ["ساعات قيادة تقريبًا", "hours' drive, roughly"],
    distance_note: ["المسافة من {from} إلى {to}. تقدير القيادة مبني على متوسط سرعة 95 كم/س، والطريق الفعلي أطول من الخط المستقيم.", "Distance from {from} to {to}. Driving time assumes 95 km/h, and real roads are longer than a straight line."],
    distance_hint: ["تقدير القيادة مبني على المسافة المستقيمة وسرعة متوسطة، والطريق الفعلي أطول.", "Driving estimates use straight-line distance and an average speed; real roads are longer."],
    geo_none: ["متصفحك لا يدعم تحديد الموقع، اختر مدينتك من القائمة", "Your browser can't share location; choose a city"],
    geo_fail: ["لم نتمكن من تحديد موقعك، اختر مدينتك من القائمة", "We couldn't find you; choose a city"],
    my_location: ["موقعك الحالي", "your location"],
    city_jeddah: ["جدة", "Jeddah"],
    city_makkah: ["مكة المكرمة", "Makkah"],
    city_madinah: ["المدينة المنورة", "Madinah"],
    city_laith: ["الليث", "Al-Laith"],
    city_taif: ["الطائف", "Taif"],
    city_riyadh: ["الرياض", "Riyadh"],
    city_dammam: ["الدمام", "Dammam"],
    city_tabuk: ["تبوك", "Tabuk"],
    city_abha: ["أبها", "Abha"],
    map_embed_title: ["خريطة الوجهة", "Destination map"],

    title_account: ["حسابي | رحّال", "My account | Rahhal"],
    desc_account: ["سجل رحلاتك، والمفضلة، وجواز السفر السياحي، ورسائلك.", "Your trip history, favourites, travel passport and messages."],
    acc_h1_guest: ["حسابك في الدليل", "Your guide account"],
    acc_lead_guest: ["سجّل دخولك أو أنشئ حسابًا في ثوانٍ لتحفظ رحلاتك وتتابعها.", "Sign in or create an account in seconds to save and follow your trips."],
    acc_hello: ["أهلًا {name}", "Hello, {name}"],
    acc_since: ["عضو منذ {d}", "Member since {d}"],
    acc_admin: ["مشرف", "Admin"],
    acc_stat_trips: ["رحلات", "trips"],
    acc_stat_done: ["رحلات منجزة", "completed"],
    acc_stat_regions: ["مناطق زرتها", "regions visited"],
    acc_stat_places: ["أماكن زرتها", "places visited"],
    acc_stat_km: ["كم بين المعالم", "km between sites"],
    acc_next_title: ["رحلتك القادمة", "Your next trip"],
    acc_next_none: ["لا توجد رحلة قادمة. حدّد تاريخ بداية لإحدى رحلاتك في السجل أدناه.", "No upcoming trip. Set a start date on one of your trips below."],
    acc_count_days: ["بعد {d}", "In {d}"],
    acc_count_today: ["رحلتك تبدأ اليوم", "Your trip starts today"],
    acc_count_tomorrow: ["رحلتك تبدأ غدًا", "Your trip starts tomorrow"],
    acc_forecast: ["الطقس المتوقع في {name}", "Forecast for {name}"],
    acc_forecast_far: ["تظهر التوقعات قبل الرحلة بـ 16 يومًا. المعدل في {month}: العظمى {hi}° والصغرى {lo}°.", "The forecast appears 16 days before the trip. Average for {month}: high {hi}°, low {lo}°."],
    acc_rain_prob: ["احتمال المطر {p}٪", "{p}% chance of rain"],
    acc_history_title: ["سجل رحلاتك", "Your trip history"],
    filter_all: ["الكل", "All"],
    filter_upcoming: ["القادمة", "Upcoming"],
    filter_done: ["المنجزة", "Completed"],
    filter_draft: ["بلا تاريخ", "No date"],
    acc_history_empty: ["لا توجد رحلات هنا بعد.", "No trips here yet."],
    go_planner: ["افتح المخطط", "Open the planner"],
    trip_mark_done: ["تمت الرحلة", "Mark as completed"],
    trip_mark_planned: ["أعدها إلى المخطط لها", "Mark as planned"],
    trip_rate: ["قيّم الرحلة", "Rate this trip"],
    trip_rate_n: ["{n} من 5", "{n} of 5"],
    trip_note_ph: ["ملاحظاتك عن الرحلة", "Your notes about the trip"],
    trip_open: ["افتح في المخطط", "Open in planner"],
    trip_meta: ["{d}، {p}", "{d}, {p}"],
    acc_passport_title: ["جواز السفر السياحي", "Travel passport"],
    acc_passport_lead: ["ختم لكل منطقة أنجزت فيها رحلة.", "A stamp for every region where you completed a trip."],
    stamp_empty: ["لم تُختم بعد", "Not stamped yet"],
    acc_fav_title: ["المفضلة", "Favourites"],
    acc_fav_empty: ["لم تحفظ أي مكان بعد. اضغط «أضف إلى المفضلة» في صفحة أي مكان.", "No favourites yet. Press “Save to favourites” on any place."],
    fav_to_trip: ["أضف المفضلة إلى رحلتي", "Add favourites to my trip"],
    acc_msgs_title: ["رسائلك", "Your messages"],
    acc_msgs_empty: ["لم ترسل رسائل بعد.", "You haven't sent any messages yet."],
    acc_write: ["اكتب لنا", "Write to us"],
    acc_profile: ["الاسم الظاهر", "Display name"],
    admin_title: ["لوحة المشرف", "Admin panel"],
    admin_stats: ["{u} مستخدم · {t} رحلة · {m} رسالة", "{u} users · {t} trips · {m} messages"],
    admin_reply_ph: ["اكتب ردك", "Write your reply"],
    admin_send: ["أرسل الرد", "Send reply"],
    admin_guest: ["زائر", "Guest"],
    admin_empty: ["لا توجد رسائل.", "No messages."],
    t_reply_sent: ["أُرسل الرد", "Reply sent"]
  };
})();

// #sky.js
(() => {
  "use strict";

  const RAD = Math.PI / 180;
  const DEG = 180 / Math.PI;
  const norm360 = (x) => ((x % 360) + 360) % 360;
  const sind = (x) => Math.sin(x * RAD);
  const cosd = (x) => Math.cos(x * RAD);
  const atan2d = (y, x) => Math.atan2(y, x) * DEG;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };

  const Astro = {
    jd(ms) {
      return ms / 86400000 + 2440587.5;
    },
    lst(jd, lon) {
      const d = jd - 2451545.0;
      const T = d / 36525;
      return norm360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - (T * T * T) / 38710000 + lon);
    },
    precess(raHours, decDeg, jd) {
      const T = (jd - 2451545.0) / 36525;
      const as = (s) => (s / 3600) * RAD;
      const zeta = as(2306.2181 * T + 0.30188 * T * T + 0.017998 * T * T * T);
      const z = as(2306.2181 * T + 1.09468 * T * T + 0.018203 * T * T * T);
      const theta = as(2004.3109 * T - 0.42665 * T * T - 0.041833 * T * T * T);
      const a0 = raHours * 15 * RAD;
      const d0 = decDeg * RAD;
      const A = Math.cos(d0) * Math.sin(a0 + zeta);
      const B = Math.cos(theta) * Math.cos(d0) * Math.cos(a0 + zeta) - Math.sin(theta) * Math.sin(d0);
      const C = Math.sin(theta) * Math.cos(d0) * Math.cos(a0 + zeta) + Math.cos(theta) * Math.sin(d0);
      return [Math.atan2(A, B) + z, Math.asin(clamp(C, -1, 1))];
    },
    galactic(l, b) {
      const ag = 192.85948;
      const dg = 27.12825;
      const ln = 122.93192;
      const dec = Math.asin(sind(dg) * sind(b) + cosd(dg) * cosd(b) * cosd(ln - l)) * DEG;
      const ra = norm360(ag + atan2d(cosd(b) * sind(ln - l), cosd(dg) * sind(b) - sind(dg) * cosd(b) * cosd(ln - l)));
      return [ra / 15, dec];
    },
    horizontal(ra, dec, lstDeg, lat) {
      const H = lstDeg * RAD - ra;
      const sl = Math.sin(lat * RAD);
      const cl = Math.cos(lat * RAD);
      const sd = Math.sin(dec);
      const cd = Math.cos(dec);
      const ch = Math.cos(H);
      const alt = Math.asin(clamp(sl * sd + cl * cd * ch, -1, 1));
      const az = Math.atan2(-Math.sin(H) * cd, sd * cl - cd * sl * ch);
      return [alt * DEG, norm360(az * DEG)];
    },
    refract(alt) {
      if (alt < -1.5) return alt;
      return alt + 1.02 / Math.tan((alt + 10.3 / (alt + 5.11)) * RAD) / 60;
    },
    kepler(M, e) {
      let E = M + e * DEG * sind(M) * (1 + e * cosd(M));
      for (let i = 0; i < 6; i += 1) E -= (E - e * DEG * sind(E) - M) / (1 - e * cosd(E));
      return E;
    },
    orbit(N, i, w, a, e, M) {
      const E = Astro.kepler(norm360(M), e);
      const xv = a * (cosd(E) - e);
      const yv = a * Math.sqrt(1 - e * e) * sind(E);
      const v = atan2d(yv, xv);
      const r = Math.hypot(xv, yv);
      const x = r * (cosd(N) * cosd(v + w) - sind(N) * sind(v + w) * cosd(i));
      const y = r * (sind(N) * cosd(v + w) + cosd(N) * sind(v + w) * cosd(i));
      const z = r * sind(v + w) * sind(i);
      return { r, lon: norm360(atan2d(y, x)), lat: atan2d(z, Math.hypot(x, y)) };
    },
    toEquatorial(x, y, z, ecl) {
      const ye = y * cosd(ecl) - z * sind(ecl);
      const ze = y * sind(ecl) + z * cosd(ecl);
      return [Math.atan2(ye, x), Math.atan2(ze, Math.hypot(x, ye)), Math.hypot(x, y, z)];
    },
    bodies(jd) {
      const d = jd - 2451543.5;
      const ecl = 23.4393 - 3.563e-7 * d;
      const ws = 282.9404 + 4.70935e-5 * d;
      const es = 0.016709 - 1.151e-9 * d;
      const Ms = norm360(356.047 + 0.9856002585 * d);
      const Es = Astro.kepler(Ms, es);
      const sx = cosd(Es) - es;
      const sy = Math.sqrt(1 - es * es) * sind(Es);
      const rs = Math.hypot(sx, sy);
      const slon = norm360(atan2d(sy, sx) + ws);
      const xs = rs * cosd(slon);
      const ys = rs * sind(slon);
      const sun = Astro.toEquatorial(xs, ys, 0, ecl);

      const Nm = 125.1228 - 0.0529538083 * d;
      const wm = 318.0634 + 0.1643573223 * d;
      const Mm = norm360(115.3654 + 13.0649929509 * d);
      const mo = Astro.orbit(Nm, 5.1454, wm, 60.2666, 0.0549, Mm);
      const Lm = norm360(Nm + wm + Mm);
      const Ls = norm360(ws + Ms);
      const D = Lm - Ls;
      const F = Lm - Nm;
      const mlon = mo.lon - 1.274 * sind(Mm - 2 * D) + 0.658 * sind(2 * D) - 0.186 * sind(Ms) - 0.059 * sind(2 * Mm - 2 * D) - 0.057 * sind(Mm - 2 * D + Ms) + 0.053 * sind(Mm + 2 * D) + 0.046 * sind(2 * D - Ms) + 0.041 * sind(Mm - Ms) - 0.035 * sind(D) - 0.031 * sind(Mm + Ms) - 0.015 * sind(2 * F - 2 * D) + 0.011 * sind(Mm - 4 * D);
      const mlat = mo.lat - 0.173 * sind(F - 2 * D) - 0.055 * sind(Mm - F - 2 * D) - 0.046 * sind(Mm + F - 2 * D) + 0.033 * sind(F + 2 * D) + 0.017 * sind(2 * Mm + F);
      const mr = mo.r - 0.58 * cosd(Mm - 2 * D) - 0.46 * cosd(2 * D);
      const moon = Astro.toEquatorial(mr * cosd(mlon) * cosd(mlat), mr * sind(mlon) * cosd(mlat), mr * sind(mlat), ecl);
      const elong = Math.acos(clamp(cosd(slon - mlon) * cosd(mlat), -1, 1)) * DEG;
      const illum = (1 - cosd(elong)) / 2;
      const waxing = norm360(mlon - slon) < 180;

      const el = {
        mercury: [48.3313, 3.24587e-5, 7.0047, 5.0e-8, 29.1241, 1.01444e-5, 0.387098, 0, 0.205635, 5.59e-10, 168.6562, 4.0923344368],
        venus: [76.6799, 2.4659e-5, 3.3946, 2.75e-8, 54.891, 1.38374e-5, 0.72333, 0, 0.006773, -1.302e-9, 48.0052, 1.6021302244],
        mars: [49.5574, 2.11081e-5, 1.8497, -1.78e-8, 286.5016, 2.92961e-5, 1.523688, 0, 0.093405, 2.516e-9, 18.6021, 0.5240207766],
        jupiter: [100.4542, 2.76854e-5, 1.303, -1.557e-7, 273.8777, 1.64505e-5, 5.20256, 0, 0.048498, 4.469e-9, 19.895, 0.0830853001],
        saturn: [113.6634, 2.3898e-5, 2.4886, -1.081e-7, 339.3939, 2.97661e-5, 9.55475, 0, 0.055546, -9.499e-9, 316.967, 0.0334442282]
      };
      const Mj = norm360(19.895 + 0.0830853001 * d);
      const Msa = norm360(316.967 + 0.0334442282 * d);
      const base = { mercury: -0.36, venus: -4.34, mars: -1.51, jupiter: -9.25, saturn: -9.0 };
      const phaseK = { mercury: 0.027, venus: 0.013, mars: 0.016, jupiter: 0.014, saturn: 0.044 };
      const planets = {};
      Object.keys(el).forEach((key) => {
        const e = el[key];
        const p = Astro.orbit(e[0] + e[1] * d, e[2] + e[3] * d, e[4] + e[5] * d, e[6], e[8] + e[9] * d, e[10] + e[11] * d);
        let { lon, lat } = p;
        if (key === "jupiter") {
          lon += -0.332 * sind(2 * Mj - 5 * Msa - 67.6) - 0.056 * sind(2 * Mj - 2 * Msa + 21) + 0.042 * sind(3 * Mj - 5 * Msa + 21) - 0.036 * sind(Mj - 2 * Msa) + 0.022 * cosd(Mj - Msa) + 0.023 * sind(2 * Mj - 3 * Msa + 52) - 0.016 * sind(Mj - 5 * Msa - 69);
        }
        if (key === "saturn") {
          lon += 0.812 * sind(2 * Mj - 5 * Msa - 67.6) - 0.229 * cosd(2 * Mj - 4 * Msa - 2) + 0.119 * sind(Mj - 2 * Msa - 3) + 0.046 * sind(2 * Mj - 6 * Msa - 69) + 0.014 * sind(Mj - 3 * Msa + 32);
          lat += -0.02 * cosd(2 * Mj - 4 * Msa - 2) + 0.018 * sind(2 * Mj - 6 * Msa - 49);
        }
        const xh = p.r * cosd(lon) * cosd(lat);
        const yh = p.r * sind(lon) * cosd(lat);
        const zh = p.r * sind(lat);
        const eq = Astro.toEquatorial(xh + xs, yh + ys, zh, ecl);
        const R = eq[2];
        const fv = Math.acos(clamp((p.r * p.r + R * R - rs * rs) / (2 * p.r * R), -1, 1)) * DEG;
        planets[key] = { ra: eq[0], dec: eq[1], mag: base[key] + 5 * Math.log10(p.r * R) + phaseK[key] * fv };
      });
      return { sun: { ra: sun[0], dec: sun[1] }, moon: { ra: moon[0], dec: moon[1], r: mr, illum, waxing, elong }, planets };
    }
  };

  const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

  const kelvinColor = (k) => {
    const t = k / 100;
    let r;
    let g;
    let b;
    if (t <= 66) {
      r = 255;
      g = 99.47 * Math.log(t) - 161.12;
      b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
    } else {
      r = 329.7 * (t - 60) ** -0.1332;
      g = 288.12 * (t - 60) ** -0.0755;
      b = 255;
    }
    return [r, g, b].map((v) => Math.round(lerp(clamp(v, 0, 255), 238, 0.42)));
  };

  const mulberry = (seed) => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const vhash = (x, y) => {
    let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };

  const vnoise = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const a = vhash(xi, yi);
    const b = vhash(xi + 1, yi);
    const c = vhash(xi, yi + 1);
    const d = vhash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };

  const fbm = (x, y, oct, seed) => {
    let v = 0;
    let amp = 0.5;
    let f = 1;
    let norm = 0;
    for (let i = 0; i < oct; i += 1) {
      v += amp * vnoise(x * f + seed * 17.1 + i * 31.7, y * f - seed * 9.3 + i * 12.9);
      norm += amp;
      amp *= 0.5;
      f *= 2.03;
    }
    return v / norm;
  };

  const wrapNoise = (l, b, scale, oct, seed) => {
    const n = fbm(l * scale, b * scale, oct, seed);
    const al = Math.abs(l);
    if (al < 150) return n;
    return lerp(n, fbm((l - Math.sign(l) * 360) * scale, b * scale, oct, seed), 0.5 * smooth(150, 180, al));
  };

  const gauss1 = (x, s) => Math.exp(-0.5 * (x / s) ** 2);

  const galaxyAt = (l, b) => {
    const n1 = wrapNoise(l, b, 0.42, 4, 1);
    const n2 = wrapNoise(l, b, 1.25, 3, 2);
    const n3 = wrapNoise(l, b, 0.8, 3, 3);
    const n4 = wrapNoise(l, b, 0.3, 3, 4);
    const width = 2.4 + 4.2 * gauss1(l, 22) + 1.3 * gauss1(l - 76, 16) + 0.8 * gauss1(l + 70, 20);
    const profile = 0.15 + 0.5 * gauss1(l, 34) + 0.34 * gauss1(l - 78, 12) + 0.2 * gauss1(l - 27, 6) + 0.12 * gauss1(l - 48, 10) + 0.3 * gauss1(l + 73, 11) + 0.2 * gauss1(l + 50, 12) + 0.08 * gauss1(l - 130, 28);
    const disk = profile * gauss1(b, width) * (0.42 + 0.85 * n1 + 0.45 * (n2 - 0.5));
    const thick = (0.07 + 0.1 * gauss1(l, 50)) * Math.exp(-Math.abs(b) / 8.5) * (0.8 + 0.4 * n4);
    const bulge = 0.9 * Math.exp(-0.5 * ((l / 8) ** 2 + ((b + 2.5) / 6.2) ** 2)) * (0.7 + 0.55 * n1);
    let rift = 0;
    if (l > -12 && l < 90) {
      const c = 1.3 + 8.5 * Math.max(0, (22 - l) / 30) ** 1.6;
      const w = 1.9 + 2.1 * (1 - smooth(16, 32, l)) + 0.6 * n3;
      rift = gauss1(b - c, w) * smooth(-12, -2, l) * (1 - smooth(78, 90, l)) * (0.55 + 0.9 * n3);
    }
    const mid = 0.5 * gauss1(b + 0.2, 0.9) * (0.4 + 0.9 * n3);
    const oph = 1.1 * Math.exp(-0.5 * (((l - 5) / 9) ** 2 + ((b - 13) / 7) ** 2)) * smooth(0.38, 0.68, n4);
    const coal = 1.5 * Math.exp(-0.5 * (((l + 59) / 2.4) ** 2 + ((b + 0.8) / 2.2) ** 2));
    const lupus = 0.6 * Math.exp(-0.5 * (((l + 20) / 6) ** 2 + ((b - 12) / 5) ** 2)) * smooth(0.4, 0.7, n4);
    const tau = 1.6 * rift + mid + oph + coal + lupus;
    const I = disk + thick + bulge;
    const warm = clamp(bulge * 1.3 + 0.3 * gauss1(l, 30), 0, 1);
    return [I * lerp(0.8, 1, warm) * Math.exp(-tau * 0.85), I * 0.86 * Math.exp(-tau), I * lerp(1, 0.66, warm) * Math.exp(-tau * 1.18)];
  };

  const GAL = [
    [-0.0548755604, -0.8734370902, -0.4838350155],
    [0.4941094279, -0.44482963, 0.7469822445],
    [-0.867666149, -0.1980763734, 0.4559837762]
  ];

  let galaxyJob = null;
  const buildGalaxy = () => {
    if (galaxyJob) return galaxyJob;
    galaxyJob = new Promise((resolve) => {
      const W = 720;
      const H = 180;
      const data = new Float32Array(W * H * 3);
      let row = 0;
      const later = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 120 }) : setTimeout(fn, 16));
      const step = () => {
        const end = Math.min(H, row + 3);
        for (; row < end; row += 1) {
          const b = 45 - (row + 0.5) * 0.5;
          for (let col = 0; col < W; col += 1) {
            const c = galaxyAt(-180 + (col + 0.5) * 0.5, b);
            const i = (row * W + col) * 3;
            data[i] = c[0];
            data[i + 1] = c[1];
            data[i + 2] = c[2];
          }
        }
        if (row < H) later(step);
        else resolve({ W, H, data, grains: makeGrains(W, H, data) });
      };
      later(step);
    });
    return galaxyJob;
  };

  const toVec = (ra, dec) => [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];

  const makeGrains = (W, H, data) => {
    const jd = Astro.jd(Date.now());
    const rnd = mulberry(20261211);
    const grains = [];
    let guard = 0;
    while (grains.length < 7000 && guard < 120000) {
      guard += 1;
      const col = Math.floor(rnd() * W);
      const row = Math.floor(rnd() * H);
      const g = data[(row * W + col) * 3 + 1];
      if (rnd() > clamp((g + 0.03) * 1.5, 0, 1)) continue;
      const l = -180 + (col + rnd()) * 0.5;
      const b = 45 - (row + rnd()) * 0.5;
      const [raH, decD] = Astro.galactic(l < 0 ? l + 360 : l, b);
      const [ra, dec] = Astro.precess(raH, decD, jd);
      const core = Math.exp(-((l / 30) ** 2));
      grains.push({ v: toVec(ra, dec), a: 0.35 + rnd() * 0.65, warm: core * 0.6 + rnd() * 0.2 });
    }
    return grains;
  };

  let plane = null;
  const buildPlane = () => {
    if (plane) return plane;
    const jd = Astro.jd(Date.now());
    const weightL = (l) => {
      const dl = Math.min(l, 360 - l);
      return 0.22 + 0.6 * Math.exp(-((dl / 48) ** 2)) + 0.32 * Math.exp(-(((l - 78) / 16) ** 2)) + 0.26 * Math.exp(-(((l - 287) / 14) ** 2)) + 0.14 * Math.exp(-(((l - 27) / 8) ** 2)) + 0.08 * Math.exp(-(((l - 135) / 30) ** 2));
    };
    plane = [];
    for (let l = 0; l < 360; l += 3) {
      const [raH, decD] = Astro.galactic(l, 0);
      const [ra, dec] = Astro.precess(raH, decD, jd);
      plane.push({ l, ra, dec, v: toVec(ra, dec), w: weightL(l) });
    }
    return plane;
  };

  let catalog = null;
  const buildCatalog = () => {
    if (catalog) return catalog;
    const data = window.GUIDE_DATA.SKY;
    const jd = Astro.jd(Date.now());
    const idx = {};
    for (let i = 0; i < 64; i += 1) idx[B64[i]] = i;
    const stars = [];
    const src = data.BSC;
    const kLo = Math.log(2400);
    const kHi = Math.log(40000);
    for (let i = 0; i + 7 <= src.length; i += 7) {
      let v = 0;
      for (let j = 0; j < 7; j += 1) v = v * 64 + idx[src[i + j]];
      const ki = v % 32;
      v = Math.floor(v / 32);
      const mg = v % 256;
      v = Math.floor(v / 256);
      const dd = v % 16384;
      const rr = Math.floor(v / 16384);
      const [ra, dec] = Astro.precess(rr / 750, dd / 50 - 90, jd);
      stars.push({ v: toVec(ra, dec), mag: mg / 20 - 1.5, col: kelvinColor(Math.exp(kLo + (ki / 31) * (kHi - kLo))), tw: Math.random() * 6.28, tf: 1.5 + Math.random() * 2.5 });
    }
    stars.sort((a, b) => a.mag - b.mag);
    const dso = data.DEEP_SKY.map((o) => {
      const [ra, dec] = Astro.precess(o[1], o[2], jd);
      return { v: toVec(ra, dec), mag: o[3] };
    });
    catalog = { stars, bright: stars.filter((s) => s.mag <= 3.4), faint: stars.filter((s) => s.mag > 3.4), dso };
    return catalog;
  };

  const PLANET_STYLE = {
    mercury: [232, 224, 208],
    venus: [255, 252, 236],
    mars: [255, 170, 120],
    jupiter: [255, 244, 222],
    saturn: [255, 234, 186]
  };

  class Sky {
    constructor(canvas, opts = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.mode = opts.mode || "hero";
      this.lat = opts.lat || 26.6;
      this.lon = opts.lon || 37.9;
      this.horizon = opts.horizon || 0.78;
      this.t = opts.t || ((k) => k);
      this.forceNight = false;
      this.forceDay = false;
      this.anchorReal = Date.now();
      this.anchorSim = Date.now();
      this.heading = 180;
      this.fovScale = 1;
      this.state = null;
      this.mwCanvas = document.createElement("canvas");
      this.mwKey = "";
      this.gal = null;
      this.galWait = false;
      this.onState = opts.onState || null;
      this.resize();
      this.autoHeading();
    }

    setLocation(lat, lon) {
      this.lat = lat;
      this.lon = lon;
      this.mwKey = "";
      this.autoHeading();
    }

    resetTime() {
      this.anchorSim = Date.now();
      this.anchorReal = Date.now();
      this.mwKey = "";
    }

    simNow() {
      return this.anchorSim + (Date.now() - this.anchorReal);
    }

    nightTime(from = Date.now()) {
      for (let k = 0; k <= 24 * 6; k += 1) {
        const ms = from + k * 600000;
        const jd = Astro.jd(ms);
        const b = Astro.bodies(jd);
        const [alt] = Astro.horizontal(b.sun.ra, b.sun.dec, Astro.lst(jd, this.lon), this.lat);
        if (alt < -19) return ms + 1800000;
      }
      return from;
    }

    showTonight(on) {
      const now = Date.now();
      this.anchorReal = now;
      this.anchorSim = on ? this.nightTime(now) : now;
      this.mwKey = "";
      this.autoHeading();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = this.canvas.clientWidth || 300;
      const h = this.canvas.clientHeight || 200;
      if (w === this.w && h === this.h && dpr === this.dpr) return;
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.mwKey = "";
      this.layout();
    }

    layout() {
      const aspect = this.w / Math.max(this.h, 1);
      const base = this.mode === "observatory" ? clamp(aspect * 62, 70, 150) : clamp(aspect * 60, 64, 130);
      this.fov = clamp(base / this.fovScale, 20, 170);
      this.scale = this.w / 2 / (2 * Math.tan((this.fov / 4) * RAD));
      const yh = this.horizon * this.h;
      this.h0 = 2 * Math.atan((yh - this.h / 2) / (2 * this.scale)) * DEG;
      this.basis();
    }

    basis() {
      const A = this.heading * RAD;
      const h = this.h0 * RAD;
      this.f = [Math.cos(h) * Math.sin(A), Math.cos(h) * Math.cos(A), Math.sin(h)];
      this.r = [Math.cos(A), -Math.sin(A), 0];
      this.u = [-Math.sin(A) * Math.sin(h), -Math.cos(A) * Math.sin(h), Math.cos(h)];
      this.mwKey = "";
    }

    setHeading(az) {
      this.heading = norm360(az);
      this.basis();
    }

    zoom(k) {
      this.fovScale = clamp(this.fovScale * k, 0.7, 3);
      this.layout();
    }

    project(alt, az) {
      const ca = Math.cos(alt * RAD);
      const v = [ca * Math.sin(az * RAD), ca * Math.cos(az * RAD), Math.sin(alt * RAD)];
      const X = v[0] * this.r[0] + v[1] * this.r[1];
      const Y = v[0] * this.u[0] + v[1] * this.u[1] + v[2] * this.u[2];
      const Z = v[0] * this.f[0] + v[1] * this.f[1] + v[2] * this.f[2];
      if (Z < -0.6) return null;
      const k = 2 / (1 + Z);
      return [this.w / 2 + X * k * this.scale, this.h / 2 - Y * k * this.scale];
    }

    matrices(st) {
      const th = st.lst * RAD;
      const ph = this.lat * RAD;
      const s = Math.sin(th);
      const c = Math.cos(th);
      const sp = Math.sin(ph);
      const cp = Math.cos(ph);
      const E2H = [[-s, c, 0], [-sp * c, -sp * s, cp], [cp * c, cp * s, sp]];
      const cam = [this.r, this.u, this.f].map((row) => [0, 1, 2].map((j) => row[0] * E2H[0][j] + row[1] * E2H[1][j] + row[2] * E2H[2][j]));
      const C = GAL.map((row) => [0, 1, 2].map((j) => row[0] * E2H[j][0] + row[1] * E2H[j][1] + row[2] * E2H[j][2]));
      return { E2H, cam, C };
    }

    place(M, v) {
      const up = M.E2H[2][0] * v[0] + M.E2H[2][1] * v[1] + M.E2H[2][2] * v[2];
      if (up < -0.008) return null;
      const c = M.cam;
      const Z = c[2][0] * v[0] + c[2][1] * v[1] + c[2][2] * v[2];
      if (Z < -0.6) return null;
      const k = (2 / (1 + Z)) * this.scale;
      const x = this.w / 2 + (c[0][0] * v[0] + c[0][1] * v[1] + c[0][2] * v[2]) * k;
      const y = this.h / 2 - (c[1][0] * v[0] + c[1][1] * v[1] + c[1][2] * v[2]) * k;
      if (x < -12 || x > this.w + 12 || y < -12 || y > this.h + 12) return null;
      return [x, y, up];
    }

    autoHeading() {
      const pl = buildPlane();
      const jd = Astro.jd(this.simNow());
      const lst = Astro.lst(jd, this.lon);
      let best = 180;
      let bestScore = -1;
      for (let a = 0; a < 360; a += 10) {
        let score = 0;
        pl.forEach((p) => {
          const [alt, az] = Astro.horizontal(p.ra, p.dec, lst, this.lat);
          if (alt < 6 || alt > 75) return;
          let da = Math.abs(az - a);
          if (da > 180) da = 360 - da;
          if (da > 55) return;
          score += p.w * Math.sin(alt * RAD + 0.2) * (1 - da / 70);
        });
        if (score > bestScore) {
          bestScore = score;
          best = a;
        }
      }
      if (bestScore < 1) best = this.lat >= 0 ? 180 : 0;
      this.setHeading(best);
    }

    fitHeading(mask) {
      if (!mask || !mask.length) {
        this.autoHeading();
        return;
      }
      const pl = buildPlane();
      const st = this.compute();
      let best = this.heading;
      let bestScore = -1;
      for (let a = 0; a < 360; a += 10) {
        this.setHeading(a);
        const M = this.matrices(st);
        let score = 0;
        pl.forEach((p) => {
          const pt = this.place(M, p.v);
          if (!pt || pt[2] < 0.08) return;
          const i = Math.round(clamp(pt[0] / this.w, 0, 1) * (mask.length - 1));
          if (pt[1] < mask[i] * this.h - 12) score += p.w * (0.4 + pt[2]);
        });
        if (score > bestScore) {
          bestScore = score;
          best = a;
        }
      }
      this.setHeading(bestScore > 0 ? best : this.heading);
      if (bestScore <= 0) this.autoHeading();
    }

    compute() {
      const now = this.simNow();
      const jd = Astro.jd(now);
      const lst = Astro.lst(jd, this.lon);
      const b = Astro.bodies(jd);
      const [sunAlt, sunAz] = Astro.horizontal(b.sun.ra, b.sun.dec, lst, this.lat);
      let [moonAlt, moonAz] = Astro.horizontal(b.moon.ra, b.moon.dec, lst, this.lat);
      moonAlt -= Math.asin(1 / b.moon.r) * DEG * Math.cos(moonAlt * RAD);
      const planets = Object.keys(b.planets).map((key) => {
        const p = b.planets[key];
        const [alt, az] = Astro.horizontal(p.ra, p.dec, lst, this.lat);
        return { key, alt: Astro.refract(alt), az, mag: p.mag };
      });
      const dark = this.forceNight ? 1 : this.forceDay ? 0 : clamp((-sunAlt - 1.5) / 15, 0, 1) ** 1.3;
      const moonLight = moonAlt > 0 ? b.moon.illum * Math.sin(Math.min(moonAlt, 50) * RAD) : 0;
      const astro = this.forceNight ? 1 : smooth(-10, -18, sunAlt);
      this.state = { now, jd, lst, sunAlt, sunAz, moon: { ...b.moon, alt: Astro.refract(moonAlt), az: moonAz }, planets, dark, moonLight, astro };
      return this.state;
    }

    starLook(m, limit, sizeK) {
      const rel = limit - m;
      return [clamp(0.55 + rel * 0.3, 0.55, 2.9) * sizeK, clamp((rel + 0.7) / 2.3, 0.26, 1)];
    }

    layer(st, M, limit, mw) {
      const key = `${Math.round(st.lst * 30)}|${this.heading.toFixed(2)}|${this.w}|${this.h}|${this.fov.toFixed(2)}|${Math.round(mw * 40)}|${Math.round(limit * 10)}|${Math.round(st.dark * 40)}|${this.gal ? 1 : 0}`;
      if (key === this.mwKey) return;
      this.mwKey = key;
      const cw = Math.round(this.w * this.dpr);
      const chh = Math.round(this.h * this.dpr);
      if (this.mwCanvas.width !== cw || this.mwCanvas.height !== chh) {
        this.mwCanvas.width = cw;
        this.mwCanvas.height = chh;
      }
      const g = this.mwCanvas.getContext("2d");
      const kx = this.mwCanvas.width / this.w;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalCompositeOperation = "source-over";
      g.clearRect(0, 0, this.mwCanvas.width, this.mwCanvas.height);
      const cat = buildCatalog();
      if (mw > 0.01 && this.gal) {
        const cell = Math.max(3, Math.round(this.w / 320));
        const gw = Math.ceil(this.w / cell) + 1;
        const gh = Math.ceil(this.h / cell) + 1;
        if (!this.glow || this.glow.width !== gw || this.glow.height !== gh) {
          this.glow = document.createElement("canvas");
          this.glow.width = gw;
          this.glow.height = gh;
          this.glowData = this.glow.getContext("2d").createImageData(gw, gh);
        }
        const D = this.glowData.data;
        const C = M.C;
        const { r, u, f } = this;
        const { W, H, data } = this.gal;
        const gain = 255 * 1.18 * mw;
        for (let y = 0; y < gh; y += 1) {
          const sy = (this.h / 2 - y * cell) / this.scale;
          for (let x = 0; x < gw; x += 1) {
            const i = (y * gw + x) * 4;
            const sx = (x * cell - this.w / 2) / this.scale;
            const s = (sx * sx + sy * sy) / 4;
            const inv = 1 / (1 + s);
            const X = sx * inv;
            const Y = sy * inv;
            const Z = (1 - s) * inv;
            const vz = X * r[2] + Y * u[2] + Z * f[2];
            if (vz < -0.005) {
              D[i + 3] = 0;
              continue;
            }
            const vx = X * r[0] + Y * u[0] + Z * f[0];
            const vy = X * r[1] + Y * u[1] + Z * f[1];
            const gz = C[2][0] * vx + C[2][1] * vy + C[2][2] * vz;
            const b = Math.asin(clamp(gz, -1, 1)) * DEG;
            const fy = (45 - b) * 2 - 0.5;
            if (fy < 0 || fy > H - 1) {
              D[i + 3] = 0;
              continue;
            }
            const l = Math.atan2(C[1][0] * vx + C[1][1] * vy + C[1][2] * vz, C[0][0] * vx + C[0][1] * vy + C[0][2] * vz) * DEG;
            const fx = (l + 180) * 2 - 0.5;
            const x0 = ((Math.floor(fx) % W) + W) % W;
            const x1 = (x0 + 1) % W;
            const y0 = Math.floor(fy);
            const y1 = Math.min(y0 + 1, H - 1);
            const tx = fx - Math.floor(fx);
            const ty = fy - y0;
            const a00 = (y0 * W + x0) * 3;
            const a01 = (y0 * W + x1) * 3;
            const a10 = (y1 * W + x0) * 3;
            const a11 = (y1 * W + x1) * 3;
            const alt = Math.max(vz, 0.002);
            const airmass = 1 / (alt + 0.025 * Math.exp(-11 * alt));
            const k = gain * Math.exp(-0.3 * (airmass - 1)) * smooth(0, 0.05, vz);
            let mx = 0;
            const out = [0, 0, 0];
            for (let ch = 0; ch < 3; ch += 1) {
              const top = data[a00 + ch] + (data[a01 + ch] - data[a00 + ch]) * tx;
              const bot = data[a10 + ch] + (data[a11 + ch] - data[a10 + ch]) * tx;
              const val = Math.min(255, (top + (bot - top) * ty) * k);
              out[ch] = val;
              if (val > mx) mx = val;
            }
            if (mx < 0.5) {
              D[i + 3] = 0;
              continue;
            }
            D[i] = (out[0] / mx) * 255;
            D[i + 1] = (out[1] / mx) * 255;
            D[i + 2] = (out[2] / mx) * 255;
            D[i + 3] = mx;
          }
        }
        this.glow.getContext("2d").putImageData(this.glowData, 0, 0);
        g.imageSmoothingEnabled = true;
        g.imageSmoothingQuality = "high";
        g.drawImage(this.glow, (-cell * kx) / 2, (-cell * kx) / 2, gw * cell * kx, gh * cell * kx);
      }
      g.setTransform(kx, 0, 0, kx, 0, 0);
      g.globalCompositeOperation = "lighter";
      if (mw > 0.01 && this.gal) {
        const ga = 0.4 * mw;
        this.gal.grains.forEach((p) => {
          const pt = this.place(M, p.v);
          if (!pt) return;
          const ext = smooth(0, 0.2, pt[2]);
          const cr = Math.round(lerp(205, 255, p.warm));
          const cb = Math.round(lerp(255, 215, p.warm));
          g.fillStyle = `rgba(${cr},232,${cb},${(ga * p.a * ext).toFixed(3)})`;
          g.fillRect(pt[0] - 0.45, pt[1] - 0.45, 0.9, 0.9);
        });
      }
      const sizeK = clamp(this.scale / 600, 0.8, 1.5);
      cat.faint.forEach((s) => {
        const pt = this.place(M, s.v);
        if (!pt) return;
        const sa = Math.max(pt[2], 0.002);
        const m = s.mag + 0.25 * (1 / (sa + 0.025 * Math.exp(-11 * sa)) - 1);
        if (m > limit) return;
        const [rad, a] = this.starLook(m, limit, sizeK);
        g.fillStyle = `rgba(${s.col[0]},${s.col[1]},${s.col[2]},${(a * st.dark).toFixed(3)})`;
        if (rad < 0.8) g.fillRect(pt[0] - rad, pt[1] - rad, rad * 2, rad * 2);
        else {
          g.beginPath();
          g.arc(pt[0], pt[1], rad, 0, 6.2832);
          g.fill();
        }
      });
      cat.dso.forEach((o) => {
        const pt = this.place(M, o.v);
        if (!pt || pt[2] < 0.1 || o.mag > limit - 0.6) return;
        const rr = 6 * sizeK;
        const gr = g.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], rr);
        gr.addColorStop(0, `rgba(225,230,250,${(0.2 * st.dark).toFixed(3)})`);
        gr.addColorStop(1, "rgba(225,230,250,0)");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(pt[0], pt[1], rr, 0, 6.2832);
        g.fill();
      });
      g.globalCompositeOperation = "source-over";
    }

    paintSky(st) {
      const ctx = this.ctx;
      const y = this.h * this.horizon;
      const ml = Math.min(st.moonLight * 1.6, 1);
      if (this.mode === "observatory") {
        const day = 1 - st.dark;
        const sun = clamp((st.sunAlt + 12) / 18, 0, 1);
        const top = ctx.createLinearGradient(0, 0, 0, y);
        top.addColorStop(0, `rgb(${Math.round(lerp(lerp(1, 9, ml), 46, day))},${Math.round(lerp(lerp(2, 14, ml), 108, day))},${Math.round(lerp(lerp(7, 32, ml), 178, day))})`);
        top.addColorStop(1, `rgb(${Math.round(lerp(lerp(6, 20, ml), lerp(180, 150, 1 - sun), day))},${Math.round(lerp(lerp(9, 28, ml), lerp(120, 170, sun), day))},${Math.round(lerp(lerp(18, 50, ml), lerp(110, 205, sun), day))})`);
        ctx.fillStyle = top;
        ctx.fillRect(0, 0, this.w, y + 4);
        return;
      }
      const a = smooth(0.12, 0.8, st.dark) * 0.985;
      if (a < 0.01) return;
      const gr = ctx.createLinearGradient(0, 0, 0, Math.max(y, 40));
      gr.addColorStop(0, `rgba(${Math.round(lerp(1, 9, ml))},${Math.round(lerp(2, 14, ml))},${Math.round(lerp(6, 30, ml))},${a.toFixed(3)})`);
      gr.addColorStop(1, `rgba(${Math.round(lerp(6, 22, ml))},${Math.round(lerp(9, 30, ml))},${Math.round(lerp(18, 52, ml))},${a.toFixed(3)})`);
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, this.w, this.h);
    }

    draw(time) {
      const st = this.compute();
      const ctx = this.ctx;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, this.w, this.h);
      this.paintSky(st);
      if (st.dark >= 0.03) {
        if (!this.galWait) {
          this.galWait = true;
          buildGalaxy().then((gal) => {
            this.gal = gal;
            this.mwKey = "";
          });
        }
        const M = this.matrices(st);
        const ml = Math.min(st.moonLight * 1.5, 1);
        const limit = 1.6 + 5.1 * st.dark - 1.5 * ml;
        const mw = st.astro * (1 - 0.85 * Math.min(st.moonLight * 2.2, 1));
        this.layer(st, M, limit, mw);
        ctx.globalCompositeOperation = "lighter";
        ctx.drawImage(this.mwCanvas, 0, 0, this.w, this.h);
        const sizeK = clamp(this.scale / 600, 0.8, 1.5);
        buildCatalog().bright.forEach((s) => {
          const pt = this.place(M, s.v);
          if (!pt) return;
          const sa = Math.max(pt[2], 0.002);
          const m = s.mag + 0.25 * (1 / (sa + 0.025 * Math.exp(-11 * sa)) - 1);
          if (m > limit) return;
          const [rad, a0] = this.starLook(m, limit, sizeK);
          const amp = 0.05 + 0.28 * (1 - sa) ** 3;
          const a = a0 * (1 - amp * (0.5 + 0.5 * Math.sin(time * 0.001 * s.tf + s.tw))) * st.dark;
          const [cr, cg, cb] = s.col;
          if (m < 1.8) {
            const gr = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], rad * 5);
            gr.addColorStop(0, `rgba(${cr},${cg},${cb},${(a * 0.4).toFixed(3)})`);
            gr.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
            ctx.fillStyle = gr;
            ctx.beginPath();
            ctx.arc(pt[0], pt[1], rad * 5, 0, 6.2832);
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], rad, 0, 6.2832);
          ctx.fill();
        });
        st.planets.forEach((p) => {
          if (p.alt < -0.5 || p.mag > limit) return;
          const pt = this.project(p.alt, p.az);
          if (!pt) return;
          const [cr, cg, cb] = PLANET_STYLE[p.key];
          const rad = clamp(1.1 + (limit - p.mag) * 0.3, 1.2, 3.4) * sizeK;
          const a = clamp(0.45 + st.dark * 0.6, 0.4, 1);
          const gr = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], rad * 5);
          gr.addColorStop(0, `rgba(${cr},${cg},${cb},${(a * 0.45).toFixed(3)})`);
          gr.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], rad * 5, 0, 6.2832);
          ctx.fill();
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], rad, 0, 6.2832);
          ctx.fill();
        });
        ctx.globalCompositeOperation = "source-over";
        this.drawMoon(st, sizeK);
      }
      if (this.mode === "observatory") {
        this.drawGround(st);
        this.drawCompass();
      }
      if (this.onState) this.onState(st);
      return st;
    }

    drawMoon(st, sizeK) {
      const m = st.moon;
      if (m.alt < -0.6) return;
      const pt = this.project(m.alt, m.az);
      if (!pt) return;
      const ctx = this.ctx;
      const r = Math.max(0.26 * RAD * (this.scale * 2), 5.5 * sizeK);
      const sunV = this.vec(st.sunAlt, st.sunAz);
      const mv = this.vec(m.alt, m.az);
      const dot = sunV[0] * mv[0] + sunV[1] * mv[1] + sunV[2] * mv[2];
      const tv = [sunV[0] - dot * mv[0], sunV[1] - dot * mv[1], sunV[2] - dot * mv[2]];
      const tl = Math.hypot(...tv) || 1;
      const off = [mv[0] + (tv[0] / tl) * 0.02, mv[1] + (tv[1] / tl) * 0.02, mv[2] + (tv[2] / tl) * 0.02];
      const offAlt = Math.asin(clamp(off[2] / Math.hypot(...off), -1, 1)) * DEG;
      const offAz = norm360(atan2d(off[0], off[1]));
      const p2 = this.project(offAlt, offAz);
      const ang = p2 ? Math.atan2(p2[1] - pt[1], p2[0] - pt[0]) : 0;
      const glow = ctx.createRadialGradient(pt[0], pt[1], r * 0.8, pt[0], pt[1], r * (4 + m.illum * 6));
      glow.addColorStop(0, `rgba(240,236,220,${(0.1 + m.illum * 0.22).toFixed(3)})`);
      glow.addColorStop(1, "rgba(240,236,220,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], r * (4 + m.illum * 6), 0, 6.2832);
      ctx.fill();
      ctx.save();
      ctx.translate(pt[0], pt[1]);
      ctx.rotate(ang);
      ctx.fillStyle = `rgba(40,42,50,${(0.3 + 0.4 * st.dark).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 6.2832);
      ctx.fill();
      const k = m.illum;
      ctx.fillStyle = "#f4efe0";
      ctx.beginPath();
      ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
      const rx = Math.abs(r * (1 - 2 * k));
      if (k >= 0.5) ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, (3 * Math.PI) / 2, false);
      else ctx.ellipse(0, 0, rx, r, 0, Math.PI / 2, -Math.PI / 2, true);
      ctx.fill();
      ctx.restore();
    }

    vec(alt, az) {
      const ca = Math.cos(alt * RAD);
      return [ca * Math.sin(az * RAD), ca * Math.cos(az * RAD), Math.sin(alt * RAD)];
    }

    drawGround(st) {
      const ctx = this.ctx;
      const y = this.h * this.horizon;
      const day = 1 - st.dark;
      const ground = ctx.createLinearGradient(0, y, 0, this.h);
      ground.addColorStop(0, `rgb(${Math.round(lerp(13, 70, day))},${Math.round(lerp(11, 52, day))},${Math.round(lerp(10, 36, day))})`);
      ground.addColorStop(1, `rgb(${Math.round(lerp(6, 34, day))},${Math.round(lerp(5, 26, day))},${Math.round(lerp(5, 20, day))})`);
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, this.h);
      for (let x = 0; x <= this.w; x += 6) {
        const az = this.heading + ((x - this.w / 2) / this.scale) * DEG * 0.5;
        const n = Math.sin(az * 0.11) * 3 + Math.sin(az * 0.37 + 1.3) * 2 + Math.sin(az * 1.7) * 0.8;
        ctx.lineTo(x, y - 2 - Math.max(0, n));
      }
      ctx.lineTo(this.w, this.h);
      ctx.closePath();
      ctx.fill();
    }

    drawCompass() {
      const ctx = this.ctx;
      const keys = ["dir_n", "dir_ne", "dir_e", "dir_se", "dir_s", "dir_sw", "dir_w", "dir_nw"];
      ctx.font = '600 12px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      ctx.textAlign = "center";
      keys.forEach((k, i) => {
        const pt = this.project(0, i * 45);
        if (!pt || pt[0] < 14 || pt[0] > this.w - 14) return;
        ctx.fillStyle = i % 2 ? "rgba(243,231,214,0.4)" : "rgba(240,201,135,0.85)";
        ctx.fillText(this.t(k), pt[0], this.h * this.horizon + 22);
      });
    }
  }

  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform float uHorizon;uniform vec3 uCover;uniform vec2 uWind;uniform vec3 uLight;uniform vec3 uShade;uniform vec2 uSun;uniform float uDark;uniform float uFog;uniform vec3 uFogCol;uniform float uFlash;uniform sampler2D uSky;uniform float uUseSky;uniform vec3 uGlow;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.;float a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
vec4 over(vec4 top,vec4 base){return top+base*(1.-top.a);}
void main(){
vec2 uv=gl_FragCoord.xy/uRes;float yTop=1.-uv.y;float aspect=uRes.x/uRes.y;
float skyEnd=mix(uHorizon,texture2D(uSky,vec2(uv.x,.5)).r,uUseSky);
float above=uHorizon-yTop;
vec4 acc=vec4(0.);
if(above>0.){
float dist=min(1./(above*1.7+.04),12.);
vec2 pl=vec2((uv.x-.5)*aspect*dist,dist)*1.35*mix(1.,1.85,smoothstep(.55,.95,uHorizon));
vec2 drift=uWind*uTime;
vec2 pH=vec2(pl.x*.32,pl.y*1.4)+drift*.045;
float nH=fbm(pH*vec2(1.,3.4)+fbm(pH*.7)*1.3);
float thH=mix(.66,.42,uCover.z);float cH=smoothstep(thH,thH+.2,nH)*min(uCover.z*1.6,1.)*.7;
vec3 colH=mix(uShade,uLight,.85);
acc=over(vec4(colH*cH,cH),acc);
vec2 pM=pl*1.25+drift*.03+vec2(7.3,1.9);
float wM=fbm(pM*.5+uTime*.006);
float nM=fbm(pM+wM*.9);
float thM=mix(.65,.33,uCover.y);
float cM=smoothstep(thM,thM+.11,nM)*.85*step(.02,uCover.y);
float lM=clamp(.55+(nM-fbm(pM+wM*.9+uSun*.06))*4.,0.,1.);
vec3 colM=mix(uShade,uLight,lM);
acc=over(vec4(colM*cM,cM),acc);
float deck=smoothstep(.7,1.,uCover.x);
vec3 deckCol=mix(uShade,uLight,.5+.6*(fbm(pl*.35+drift*.01)-.5));
acc=over(vec4(deckCol*deck*.94,deck*.94),acc);
vec2 pL=pl*.62+drift*.022+vec2(-3.1,4.7);
float wL=fbm(pL*.55+vec2(uTime*.004,0.));
float nL=fbm(pL+wL*.85);
float thL=mix(.62,.21,pow(uCover.x,.9));
float cL=smoothstep(thL,thL+.13,nL)*step(.02,uCover.x);
float lL=clamp(.5+(nL-fbm(pL+wL*.85+uSun*.07))*4.2,0.,1.);
float thick=smoothstep(thL,thL+.3,nL);
vec3 colL=mix(uShade,uLight,lL)*mix(1.,.5,thick*(.35+uDark*.65));
colL+=uGlow*(1.-smoothstep(0.,.35,above))*cL;
acc=over(vec4(colL*cL,cL),acc);
acc.rgb+=vec3(uFlash)*acc.a;
float hf=smoothstep(0.,.08,above);
acc*=hf;
}
float mask=uUseSky>.5?1.-smoothstep(skyEnd-.035,skyEnd+.012,yTop):1.;
acc*=mask;
if(uFog>0.){
float fn=fbm(vec2(uv.x*2.6+uTime*.012,yTop*1.8-uTime*.004));
float fa=uFog*(.55+.45*fn)*mix(.75,1.,smoothstep(.1,.9,yTop));
acc=over(vec4(uFogCol*fa,fa),acc);
}
gl_FragColor=acc;
}`;

  class Clouds {
    constructor(canvas) {
      this.canvas = canvas;
      this.ok = false;
      this.params = { cover: [0, 0, 0], wind: [0.4, 0.1], light: [1, 1, 1], shade: [0.6, 0.63, 0.68], sun: [0.6, 0.3], dark: 0, fog: 0, fogCol: [0.85, 0.86, 0.88], flash: 0, horizon: 0.5, glow: [0, 0, 0] };
      this.skyline = null;
      try {
        const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false, depth: false, preserveDrawingBuffer: false });
        if (!gl) return;
        const sh = (type, src) => {
          const s = gl.createShader(type);
          gl.shaderSource(s, src);
          gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
          return s;
        };
        const prog = gl.createProgram();
        gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
        gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        this.u = {};
        ["uRes", "uTime", "uHorizon", "uCover", "uWind", "uLight", "uShade", "uSun", "uDark", "uFog", "uFogCol", "uFlash", "uSky", "uUseSky", "uGlow"].forEach((n) => (this.u[n] = gl.getUniformLocation(prog, n)));
        this.tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, this.tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 1, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array([128]));
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        this.gl = gl;
        this.ok = true;
        this.resize();
      } catch (err) {
        this.ok = false;
      }
    }

    setSkyline(values) {
      if (!this.ok) return;
      const gl = this.gl;
      this.skyline = values;
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      if (!values) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 1, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, new Uint8Array([128]));
        return;
      }
      const data = new Uint8Array(values.map((v) => Math.round(clamp(v, 0, 1) * 255)));
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, data.length, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, data);
    }

    resize() {
      if (!this.ok) return;
      const k = 0.6;
      this.canvas.width = Math.max(2, Math.round((this.canvas.clientWidth || 300) * k));
      this.canvas.height = Math.max(2, Math.round((this.canvas.clientHeight || 200) * k));
      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    active() {
      const p = this.params;
      return this.ok && (p.cover[0] + p.cover[1] + p.cover[2] > 0.02 || p.fog > 0.01);
    }

    render(time) {
      if (!this.ok) return;
      const gl = this.gl;
      const p = this.params;
      const u = this.u;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!this.active()) return;
      gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
      gl.uniform1f(u.uTime, (time / 1000) % 100000);
      gl.uniform1f(u.uHorizon, p.horizon);
      gl.uniform3f(u.uCover, p.cover[0], p.cover[1], p.cover[2]);
      gl.uniform2f(u.uWind, p.wind[0], p.wind[1]);
      gl.uniform3f(u.uLight, ...p.light);
      gl.uniform3f(u.uShade, ...p.shade);
      gl.uniform2f(u.uSun, p.sun[0], p.sun[1]);
      gl.uniform1f(u.uDark, p.dark);
      gl.uniform1f(u.uFog, p.fog);
      gl.uniform3f(u.uFogCol, ...p.fogCol);
      gl.uniform1f(u.uFlash, p.flash);
      gl.uniform3f(u.uGlow, ...p.glow);
      gl.uniform1f(u.uUseSky, this.skyline ? 1 : 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.tex);
      gl.uniform1i(u.uSky, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  class Precip {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.drops = [];
      this.kind = "none";
      this.amount = 0;
      this.wind = 0;
      this.flash = 0;
      this.nextFlash = 0;
      this.thunder = false;
      this.last = 0;
      this.resize();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      this.w = this.canvas.clientWidth || 300;
      this.h = this.canvas.clientHeight || 200;
      this.dpr = dpr;
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.seed();
    }

    set(kind, amount, wind, thunder) {
      const changed = kind !== this.kind || Math.abs(amount - this.amount) > 0.01;
      this.kind = kind;
      this.amount = amount;
      this.wind = wind;
      this.thunder = thunder;
      if (changed) this.seed();
    }

    seed() {
      const area = (this.w * this.h) / 1e6;
      let n = 0;
      if (this.kind === "rain") n = Math.round(clamp(140 + this.amount * 110, 140, 1500) * area);
      if (this.kind === "snow") n = Math.round(clamp(120 + this.amount * 260, 120, 900) * area);
      this.drops = Array.from({ length: n }, () => this.spawn(true));
    }

    spawn(anywhere) {
      const z = Math.random();
      return { x: Math.random() * (this.w + 200) - 100, y: anywhere ? Math.random() * this.h : -20 - Math.random() * 80, z, len: 10 + z * 26, v: 650 + z * 900, r: 0.6 + z * 1.9, ph: Math.random() * 6.28 };
    }

    active() {
      return this.kind !== "none" || this.flash > 0.01;
    }

    render(time) {
      const ctx = this.ctx;
      const dt = this.last ? Math.min((time - this.last) / 1000, 0.05) : 0.016;
      this.last = time;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.w, this.h);
      if (this.kind === "rain") {
        const slant = clamp(this.wind / 40, -0.6, 0.6);
        ctx.lineCap = "round";
        this.drops.forEach((d) => {
          d.y += d.v * dt;
          d.x += d.v * slant * dt;
          if (d.y > this.h + 30) Object.assign(d, this.spawn(false));
          ctx.strokeStyle = `rgba(205,214,228,${(0.08 + d.z * 0.26).toFixed(3)})`;
          ctx.lineWidth = 0.6 + d.z * 1.1;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.len * slant, d.y - d.len);
          ctx.stroke();
        });
      } else if (this.kind === "snow") {
        this.drops.forEach((d) => {
          d.y += (40 + d.z * 70) * dt;
          d.x += (Math.sin(time * 0.001 + d.ph) * 18 + this.wind * 1.2) * dt;
          if (d.y > this.h + 10) Object.assign(d, this.spawn(false));
          ctx.fillStyle = `rgba(255,255,255,${(0.45 + d.z * 0.45).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, 6.2832);
          ctx.fill();
        });
      }
      if (this.thunder) {
        if (!this.nextFlash) this.nextFlash = time + 3000 + Math.random() * 7000;
        if (time > this.nextFlash) {
          this.flash = 1;
          this.nextFlash = time + 4000 + Math.random() * 9000;
          this.flicker = time + 140;
        }
        if (this.flicker && time > this.flicker) {
          this.flash = Math.max(this.flash, 0.7);
          this.flicker = 0;
        }
      }
      if (this.flash > 0.01) {
        ctx.fillStyle = `rgba(232,236,255,${(this.flash * 0.35).toFixed(3)})`;
        ctx.fillRect(0, 0, this.w, this.h);
        this.flash *= Math.pow(0.002, dt);
      } else {
        this.flash = 0;
      }
    }
  }

  const Weather = {
    cache: new Map(),
    async get(lat, lon) {
      const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
      const hit = this.cache.get(key);
      if (hit && Date.now() - hit.at < 10 * 60000) return hit.value;
      try {
        const raw = sessionStorage.getItem(`wx:${key}`);
        if (raw) {
          const saved = JSON.parse(raw);
          if (Date.now() - saved.at < 10 * 60000) {
            this.cache.set(key, saved);
            return saved.value;
          }
        }
      } catch {}
      const promise = this.fetchNow(lat, lon);
      this.cache.set(key, { at: Date.now(), value: promise });
      const value = await promise;
      const entry = { at: Date.now(), value };
      this.cache.set(key, entry);
      try {
        sessionStorage.setItem(`wx:${key}`, JSON.stringify(entry));
      } catch {}
      return value;
    },
    async fetchNow(lat, lon) {
      const full = "temperature_2m,relative_humidity_2m,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_speed_10m,wind_direction_10m,visibility";
      const small = "temperature_2m,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m";
      const base = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&timezone=Asia%2FRiyadh&forecast_days=16&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset`;
      let data = null;
      let aq = null;
      let proxied = false;
      if (this.useProxy && (await this.useProxy())) {
        try {
          const r = await fetch(`api/weather?lat=${lat.toFixed(4)}&lon=${lon.toFixed(4)}`, { credentials: "same-origin" });
          if (r.ok) {
            const j = await r.json();
            data = j.forecast;
            aq = j.air;
            proxied = true;
          }
        } catch {}
      }
      if (!data || !data.current) {
        for (const vars of [full, small]) {
          try {
            const r = await fetch(`${base}&current=${vars}`);
            if (r.ok) {
              data = await r.json();
              break;
            }
          } catch {}
        }
      }
      if (!data || !data.current) throw new Error("weather");
      if (!proxied) {
        try {
          const r = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=dust,pm10`);
          if (r.ok) aq = await r.json();
        } catch {}
      }
      const dust = (aq && aq.current && (aq.current.dust || 0)) || 0;
      const c = data.current;
      const cover = (c.cloud_cover || 0) / 100;
      return {
        temp: c.temperature_2m,
        humidity: c.relative_humidity_2m,
        isDay: c.is_day,
        code: c.weather_code,
        cover,
        low: c.cloud_cover_low !== undefined ? c.cloud_cover_low / 100 : cover * 0.7,
        mid: c.cloud_cover_mid !== undefined ? c.cloud_cover_mid / 100 : cover * 0.5,
        high: c.cloud_cover_high !== undefined ? c.cloud_cover_high / 100 : cover * 0.4,
        rain: (c.rain || 0) + (c.showers || 0) || (c.precipitation || 0),
        snow: c.snowfall || 0,
        wind: c.wind_speed_10m || 0,
        windDir: c.wind_direction_10m || 0,
        visibility: c.visibility !== undefined ? c.visibility : 20000,
        dust,
        daily: data.daily || null,
        time: c.time
      };
    }
  };

  const PRESETS = {
    clear: { cover: 0, low: 0, mid: 0, high: 0, rain: 0, snow: 0, code: 0, dust: 0, visibility: 30000 },
    few: { cover: 0.28, low: 0.22, mid: 0.12, high: 0.35, rain: 0, snow: 0, code: 1, dust: 0, visibility: 30000 },
    scattered: { cover: 0.55, low: 0.5, mid: 0.35, high: 0.3, rain: 0, snow: 0, code: 2, dust: 0, visibility: 25000 },
    overcast: { cover: 1, low: 0.95, mid: 0.8, high: 0.4, rain: 0, snow: 0, code: 3, dust: 0, visibility: 15000 },
    rain: { cover: 1, low: 1, mid: 0.9, high: 0.5, rain: 3.5, snow: 0, code: 63, dust: 0, visibility: 6000 },
    storm: { cover: 1, low: 1, mid: 1, high: 0.8, rain: 11, snow: 0, code: 95, dust: 0, visibility: 3000 },
    fog: { cover: 0.35, low: 0.3, mid: 0.1, high: 0.1, rain: 0, snow: 0, code: 45, dust: 0, visibility: 400 },
    dust: { cover: 0.1, low: 0.05, mid: 0.05, high: 0.2, rain: 0, snow: 0, code: 0, dust: 1400, visibility: 1200 },
    snow: { cover: 1, low: 0.95, mid: 0.7, high: 0.3, rain: 0, snow: 1.2, code: 73, dust: 0, visibility: 4000 }
  };

  const classify = (w) => {
    if (!w) return "clear";
    if (w.code >= 95) return "storm";
    if (w.snow > 0.05 || (w.code >= 71 && w.code <= 77) || w.code === 85 || w.code === 86) return "snow";
    if (w.rain > 0.05 || (w.code >= 51 && w.code <= 67) || (w.code >= 80 && w.code <= 82)) return "rain";
    if (w.code === 45 || w.code === 48 || w.visibility < 1000) return w.dust > 300 ? "dust" : "fog";
    if (w.dust > 300) return "dust";
    if (w.cover > 0.85) return "overcast";
    if (w.cover > 0.45) return "scattered";
    if (w.cover > 0.1) return "few";
    return "clear";
  };

  const skylineCache = new Map();
  const detectSkyline = (src) => {
    if (skylineCache.has(src)) return skylineCache.get(src);
    const key = `sky3:${src}`;
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      if (saved) {
        const hit = Promise.resolve(saved);
        skylineCache.set(src, hit);
        return hit;
      }
    } catch {}
    const keep = (value) => {
      try {
        if (value) localStorage.setItem(key, JSON.stringify(value.values ? { ...value, values: value.values.map((v) => Math.round(v * 1000) / 1000) } : value));
      } catch {}
      return value;
    };
    const job = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        try {
          const W = 192;
          const H = Math.max(48, Math.round((W * img.naturalHeight) / img.naturalWidth));
          const c = document.createElement("canvas");
          c.width = W;
          c.height = H;
          const g = c.getContext("2d", { willReadFrequently: true });
          g.drawImage(img, 0, 0, W, H);
          const px = g.getImageData(0, 0, W, H).data;
          const lumAt = new Float32Array(W * H);
          for (let i = 0; i < W * H; i += 1) lumAt[i] = 0.3 * px[i * 4] + 0.59 * px[i * 4 + 1] + 0.11 * px[i * 4 + 2];
          const grain = (x, y) => {
            const c = lumAt[y * W + x];
            let g = 0;
            if (x + 1 < W) g += Math.abs(lumAt[y * W + x + 1] - c);
            if (x > 0) g += Math.abs(lumAt[y * W + x - 1] - c);
            if (y + 1 < H) g += Math.abs(lumAt[(y + 1) * W + x] - c);
            return (g * 2) / 3;
          };
          const isSky = (x, y) => {
            const i = (y * W + x) * 4;
            const r = px[i];
            const gg = px[i + 1];
            const b = px[i + 2];
            const lum = lumAt[y * W + x];
            const mx = Math.max(r, gg, b);
            const mn = Math.min(r, gg, b);
            const sat = mx ? (mx - mn) / mx : 0;
            const tone = (b >= r - 10 && b >= gg - 25 && lum > 60) || (lum > 135 && sat < 0.3);
            return tone && grain(x, y) < 22;
          };
          const sk = new Uint8Array(W * H);
          for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) sk[y * W + x] = isSky(x, y) ? 1 : 0;
          const out = [];
          const gapMax = Math.max(3, Math.round(H * 0.14));
          for (let x = 0; x < W; x += 1) {
            let last = -1;
            let gap = 0;
            for (let y = 0; y < Math.round(H * 0.95); y += 1) {
              if (sk[y * W + x]) {
                last = y;
                gap = 0;
              } else {
                gap += 1;
                if (gap > gapMax || last < 0) break;
              }
            }
            out.push((last + 1) / H);
          }
          const smoothed = out.map((v, i) => {
            const win = out.slice(Math.max(0, i - 1), i + 2).sort((a, b) => a - b);
            return win[Math.floor(win.length / 2)];
          });
          const mean = smoothed.reduce((s, v) => s + v, 0) / smoothed.length;
          if (mean < 0.04) {
            resolve(keep({ none: true }));
            return;
          }
          const mask = new Uint8Array(W * H);
          smoothed.forEach((v, x) => {
            const rows = Math.round(v * H);
            for (let y = 0; y < rows; y += 1) mask[y * W + x] = 1;
          });
          const queue = [];
          for (let x = 0; x < W; x += 1) if (sk[x]) queue.push(x);
          const seen = new Uint8Array(W * H);
          while (queue.length) {
            const i = queue.pop();
            if (seen[i] || !sk[i]) continue;
            seen[i] = 1;
            mask[i] = 1;
            const x = i % W;
            if (x > 0) queue.push(i - 1);
            if (x + 1 < W) queue.push(i + 1);
            if (i >= W) queue.push(i - W);
            if (i + W < W * H) queue.push(i + W);
          }
          const blue = new Uint8Array(W * H);
          for (let i = 0; i < W * H; i += 1) {
            const r = px[i * 4];
            const gg = px[i * 4 + 1];
            const b = px[i * 4 + 2];
            blue[i] = b > r + 25 && b > gg + 8 && lumAt[i] > 50 && grain(i % W, Math.floor(i / W)) < 16 ? 1 : 0;
          }
          for (let y = 1; y < H - 1; y += 1)
            for (let x = 1; x < W - 1; x += 1) {
              const i = y * W + x;
              if (!blue[i] || mask[i]) continue;
              let n = 0;
              for (let dy = -1; dy <= 1; dy += 1) for (let dx = -1; dx <= 1; dx += 1) n += blue[i + dy * W + dx];
              if (n >= 6) mask[i] = 1;
            }
          const grown = mask.slice();
          for (let i = 0; i < W * H; i += 1) {
            if (mask[i]) continue;
            const x = i % W;
            if ((x > 0 && mask[i - 1]) || (x + 1 < W && mask[i + 1]) || (i >= W && mask[i - W]) || (i + W < W * H && mask[i + W])) grown[i] = 1;
          }
          let bits = "";
          for (let i = 0; i < W * H; i += 8) {
            let byte = 0;
            for (let k = 0; k < 8; k += 1) if (grown[i + k]) byte |= 1 << k;
            bits += String.fromCharCode(byte);
          }
          resolve(keep({ values: smoothed, mean, max: Math.max(...smoothed), w: img.naturalWidth, h: img.naturalHeight, gw: W, gh: H, grid: btoa(bits) }));
        } catch {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
    skylineCache.set(src, job);
    return job;
  };

  window.SkyKit = { Astro, Sky, Clouds, Precip, Weather, PRESETS, classify, detectSkyline, buildCatalog, clamp, lerp, smooth };
})();

// #app.js
(() => {
  "use strict";

  const { IMAGES, REGIONS, PLACES } = window.GUIDE_DATA;
  const DICT = window.GUIDE_I18N;
  const KIT = window.SkyKit;
  const html = document.documentElement;
  const isEn = html.lang === "en";
  const L = (v) => (Array.isArray(v) ? (isEn && v[1] !== undefined ? v[1] : v[0]) : v);
  const t = (key, vars) => {
    const entry = DICT[key];
    let s = entry ? entry[isEn ? 1 : 0] : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  };
  const byId = Object.fromEntries(PLACES.map((p) => [p.id, p]));
  const regionById = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
  const COLORS = { alula: "#e0a85e", riyadh: "#d89150", jeddah: "#46b8b2", asir: "#e2573b", ahsa: "#9cc46a", tabuk: "#ef9473", hail: "#cfa94f", najran: "#c9a0dc" };
  const HERO_PLACE = { alula: "elephant", riyadh: "turaif", jeddah: "balad", asir: "soudah", ahsa: "qarah", tabuk: "hisma", hail: "aarif", najran: "emara" };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const locale = isEn ? "en-GB" : "ar-SA-u-nu-latn";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = (n, digits = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
  const hoursText = (h) => (h === 1 ? t("hour_1") : h === 2 ? t("hour_2") : h === 1.5 ? t("hour_15") : t("hours_n", { n: num(h, 1) }));
  const daysText = (n) => (isEn ? `${n} ${n === 1 ? "day" : "days"}` : n === 1 ? "يوم واحد" : n === 2 ? "يومان" : n <= 10 ? `${n} أيام` : `${n} يومًا`);
  const placesText = (n) => (n === 1 ? t("place_1") : n === 2 ? t("place_2") : t(isEn || n <= 10 ? "places_n" : "places_many", { n: num(n) }));
  const dateText = (stamp) => new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(stamp));
  const todayISO = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(new Date());
  const distanceKm = (a, b) => {
    const rad = (d) => (d * Math.PI) / 180;
    const dLat = rad(b.lat - a.lat);
    const dLon = rad(b.lon - a.lon);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  };
  const pathKm = (ids) => ids.reduce((s, id, i) => (i ? s + distanceKm(byId[ids[i - 1]], byId[id]) : 0), 0);
  const tripRegions = (days) => Array.from(new Set(days.flat().filter((id) => byId[id]).map((id) => byId[id].region)));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {}
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch {}
    }
  };

  let toastEl = null;
  let toastTimer = 0;
  const toast = (message) => {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    requestAnimationFrame(() => toastEl.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  };

  const imgUrl = (key, width = 960) => {
    const im = IMAGES[key];
    if (!im) return "";
    if (im.src) return im.src;
    const enc = encodeURIComponent(im.file);
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${im.h[0]}/${im.h}/${enc}/${width}px-${enc}`;
  };
  const imgFallback = (key, width = 960) => {
    const im = IMAGES[key];
    return im && im.file ? `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(im.file)}?width=${width}` : "";
  };
  const imageMeta = (src) => {
    let s = src || "";
    try {
      s = decodeURIComponent(s);
    } catch {}
    for (const key in IMAGES) {
      const im = IMAGES[key];
      if ((im.src && s.endsWith(im.src)) || (im.file && s.includes(`/${im.file}`))) return im;
    }
    return null;
  };
  const imgTag = (key, alt, width = 960, extra = "") => `<img src="${imgUrl(key, width)}" data-fallback="${esc(imgFallback(key, width))}" alt="${esc(alt)}" ${extra}>`;
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (!(el instanceof HTMLImageElement)) return;
      if (el.dataset.fallback && !el.dataset.retried) {
        el.dataset.retried = "1";
        el.src = el.dataset.fallback;
        return;
      }
      el.classList.add("is-missing");
    },
    true
  );

  function applyLanguage() {
    if (!isEn) return;
    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    $$("[data-i18n-attr]").forEach((el) =>
      el.dataset.i18nAttr.split("|").forEach((pair) => {
        const [attr, key] = pair.split(":");
        el.setAttribute(attr, t(key));
      })
    );
    $$("[data-rname]").forEach((el) => {
      const r = regionById[el.dataset.rname];
      if (r) el.textContent = L(r.name);
    });
    const body = document.body;
    if (body.dataset.titleKey) document.title = t(body.dataset.titleKey);
    if (body.dataset.descKey) {
      const meta = $('meta[name="description"]');
      if (meta) meta.setAttribute("content", t(body.dataset.descKey));
    }
  }

  // #api.js
  const LocalDB = (() => {
    let opening = null;
    const open = () =>
      opening ||
      (opening = new Promise((resolve, reject) => {
        if (!("indexedDB" in window)) {
          reject(new Error("generic"));
          return;
        }
        const r = indexedDB.open("saudi-guide", 1);
        r.onupgradeneeded = () => {
          const db = r.result;
          db.createObjectStore("users", { keyPath: "id", autoIncrement: true }).createIndex("uname", "uname", { unique: true });
          db.createObjectStore("trips", { keyPath: "id", autoIncrement: true }).createIndex("user", "user");
          db.createObjectStore("favorites", { keyPath: ["user", "place"] }).createIndex("user", "user");
          db.createObjectStore("messages", { keyPath: "id", autoIncrement: true }).createIndex("user", "user");
        };
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      }));
    const wrap = (req) =>
      new Promise((resolve, reject) => {
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    const os = async (name, mode = "readonly") => (await open()).transaction(name, mode).objectStore(name);
    return {
      get: async (name, key) => wrap((await os(name)).get(key)),
      all: async (name) => wrap((await os(name)).getAll()),
      find: async (name, index, value) => wrap((await os(name)).index(index).getAll(value)),
      one: async (name, index, value) => wrap((await os(name)).index(index).get(value)),
      put: async (name, value) => wrap((await os(name, "readwrite")).put(value)),
      del: async (name, key) => wrap((await os(name, "readwrite")).delete(key))
    };
  })();

  const fail = (code, status = 400) => {
    const err = new Error(code);
    err.code = code;
    err.status = status;
    return err;
  };

  const LocalApi = (() => {
    const hash = async (password, saltHex) => {
      if (!window.crypto || !crypto.subtle) throw fail("no_crypto");
      const salt = saltHex ? new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16))) : crypto.getRandomValues(new Uint8Array(16));
      const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
      const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
      const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
      return [hex(bits), hex(salt)];
    };
    const userJson = (u) => ({ id: u.id, username: u.username, displayName: u.displayName, isAdmin: Boolean(u.isAdmin), created: u.created });
    const me = async () => {
      const id = store.get("guide-session", null);
      if (!id) return null;
      return (await LocalDB.get("users", id)) || null;
    };
    const need = async () => {
      const u = await me();
      if (!u) throw fail("login_required", 401);
      return u;
    };
    const cleanTrip = (body, partial) => {
      const out = {};
      if (!partial || "name" in body) {
        out.name = String(body.name || "").trim().slice(0, 40);
        if (!out.name) throw fail("bad_name");
      }
      if (!partial || "days" in body) {
        if (!Array.isArray(body.days) || !body.days.length || body.days.length > 10) throw fail("bad_days");
        out.days = body.days.map((d) => (Array.isArray(d) ? d.filter((id) => byId[id]).slice(0, 30) : []));
      }
      if ("start" in body) out.start = /^\d{4}-\d{2}-\d{2}$/.test(body.start || "") ? body.start : "";
      if ("status" in body) out.status = body.status === "done" ? "done" : "planned";
      if ("rating" in body) out.rating = Math.max(0, Math.min(5, Number(body.rating) || 0));
      if ("note" in body) out.note = String(body.note || "").slice(0, 500);
      if ("km" in body) out.km = Math.max(0, Math.min(20000, Number(body.km) || 0));
      return out;
    };
    const tripJson = (tr) => ({ id: tr.id, name: tr.name, days: tr.days, start: tr.start || "", status: tr.status || "planned", rating: tr.rating || 0, note: tr.note || "", km: tr.km || 0, created: tr.created, updated: tr.updated });
    const msgJson = (m, admin) => ({ id: m.id, topic: m.topic, message: m.message, reply: m.reply || "", replied: Boolean(m.replied), date: m.date, name: m.name, username: m.username || "", ...(admin ? { email: m.email || "" } : {}) });

    return async (method, path, body = {}) => {
      const parts = path.split("/").filter(Boolean);
      const head = parts[0];
      if (head === "health") return { ok: true, db: "browser" };
      if (head === "register" && method === "POST") {
        const username = String(body.username || "").trim();
        if (!/^[A-Za-z0-9_.\-؀-ۿ]{3,24}$/.test(username)) throw fail("bad_username");
        if (String(body.password || "").length < 6) throw fail("bad_password");
        if (await LocalDB.one("users", "uname", username.toLowerCase())) throw fail("username_taken", 409);
        const [digest, salt] = await hash(body.password);
        const first = (await LocalDB.all("users")).length === 0;
        const user = { uname: username.toLowerCase(), username, displayName: String(body.displayName || "").trim().slice(0, 40) || username, hash: digest, salt, isAdmin: first, created: Date.now() };
        user.id = await LocalDB.put("users", user);
        store.set("guide-session", user.id);
        return { user: userJson(user) };
      }
      if (head === "login" && method === "POST") {
        const user = await LocalDB.one("users", "uname", String(body.username || "").trim().toLowerCase());
        if (!user) throw fail("bad_credentials", 401);
        const [digest] = await hash(String(body.password || ""), user.salt);
        if (digest !== user.hash) throw fail("bad_credentials", 401);
        store.set("guide-session", user.id);
        return { user: userJson(user) };
      }
      if (head === "logout") {
        store.remove("guide-session");
        return { ok: true };
      }
      if (head === "me") {
        if (parts[1] === "delete" && method === "POST") {
          const user = await need();
          const [digest] = await hash(String(body.password || ""), user.salt);
          if (digest !== user.hash) throw fail("bad_credentials", 401);
          for (const tr of await LocalDB.find("trips", "user", user.id)) await LocalDB.del("trips", tr.id);
          for (const f of await LocalDB.find("favorites", "user", user.id)) await LocalDB.del("favorites", [user.id, f.place]);
          for (const m of await LocalDB.find("messages", "user", user.id)) await LocalDB.del("messages", m.id);
          await LocalDB.del("users", user.id);
          store.remove("guide-session");
          return { ok: true };
        }
        if (method === "PUT") {
          const user = await need();
          user.displayName = String(body.displayName || "").trim().slice(0, 40) || user.displayName;
          await LocalDB.put("users", user);
          return { user: userJson(user) };
        }
        const user = await me();
        return { user: user ? userJson(user) : null };
      }
      if (head === "trips") {
        const user = await need();
        if (!parts[1]) {
          if (method === "GET") return { trips: (await LocalDB.find("trips", "user", user.id)).sort((a, b) => b.updated - a.updated).map(tripJson) };
          if (method === "POST") {
            const data = cleanTrip(body, false);
            const trip = { user: user.id, start: "", status: "planned", rating: 0, note: "", ...data, created: Date.now(), updated: Date.now() };
            trip.id = await LocalDB.put("trips", trip);
            return { trip: tripJson(trip) };
          }
        }
        const trip = await LocalDB.get("trips", Number(parts[1]));
        if (!trip || trip.user !== user.id) throw fail("not_found", 404);
        if (method === "GET") return { trip: tripJson(trip) };
        if (method === "PUT") {
          Object.assign(trip, cleanTrip(body, true), { updated: Date.now() });
          await LocalDB.put("trips", trip);
          return { trip: tripJson(trip) };
        }
        if (method === "DELETE") {
          await LocalDB.del("trips", trip.id);
          return { ok: true };
        }
      }
      if (head === "favorites") {
        const user = await need();
        if (method === "GET") return { favorites: (await LocalDB.find("favorites", "user", user.id)).sort((a, b) => b.created - a.created).map((f) => f.place) };
        if (method === "POST") {
          if (!byId[body.place]) throw fail("bad_place");
          await LocalDB.put("favorites", { user: user.id, place: body.place, created: Date.now() });
          return { ok: true };
        }
        if (method === "DELETE") {
          await LocalDB.del("favorites", [user.id, parts[1]]);
          return { ok: true };
        }
      }
      if (head === "messages") {
        const user = await me();
        if (method === "GET") {
          if (!user) throw fail("login_required", 401);
          return { messages: (await LocalDB.find("messages", "user", user.id)).sort((a, b) => b.date - a.date).map((m) => msgJson(m)) };
        }
        if (method === "POST") {
          const text = String(body.message || "").trim().slice(0, 1000);
          const name = String(body.name || "").trim().slice(0, 60) || (user ? user.displayName : "");
          const email = String(body.email || "").trim().slice(0, 120);
          if (name.length < 2) throw fail("name");
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) throw fail("email_bad");
          if (text.length < 2) throw fail("bad_message");
          const msg = { user: user ? user.id : null, username: user ? user.username : "", name, email, topic: String(body.topic || "-").slice(0, 60), message: text, reply: "", replied: false, date: Date.now() };
          msg.id = await LocalDB.put("messages", msg);
          return { message: msgJson(msg) };
        }
      }
      if (head === "admin") {
        const user = await need();
        if (!user.isAdmin) throw fail("forbidden", 403);
        if (parts[1] === "messages" && method === "GET") {
          const all = await LocalDB.all("messages");
          return { messages: all.sort((a, b) => a.replied - b.replied || b.date - a.date).map((m) => msgJson(m, true)), stats: { users: (await LocalDB.all("users")).length, trips: (await LocalDB.all("trips")).length, messages: all.length } };
        }
        if (parts[1] === "messages" && parts[3] === "reply" && method === "POST") {
          const msg = await LocalDB.get("messages", Number(parts[2]));
          if (!msg) throw fail("not_found", 404);
          msg.reply = String(body.reply || "").trim().slice(0, 1000);
          msg.replied = true;
          await LocalDB.put("messages", msg);
          return { message: msgJson(msg, true) };
        }
      }
      throw fail("not_found", 404);
    };
  })();

  const API = (() => {
    let detecting = null;
    const mode = () =>
      detecting ||
      (detecting =
        location.protocol === "file:"
          ? Promise.resolve("local")
          : fetch("api/health", { cache: "no-store" })
              .then((r) => (r.ok ? r.json() : null))
              .then((j) => (j && j.ok && j.db === "sqlite" ? "server" : "local"))
              .catch(() => "local"));
    const server = async (method, path, body) => {
      let r;
      try {
        r = await fetch(`api/${path}`, { method, headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, credentials: "same-origin" });
      } catch {
        throw fail("generic", 0);
      }
      let data = {};
      try {
        data = await r.json();
      } catch {}
      if (!r.ok) throw fail(data.error || "generic", r.status);
      return data;
    };
    return {
      mode,
      async call(method, path, body) {
        return (await mode()) === "server" ? server(method, path, body) : LocalApi(method, path, body || {});
      }
    };
  })();

  const Routes = (() => {
    const cache = new Map();
    const lineKm = (pts) => pts.reduce((sum, p, i) => (i ? sum + distanceKm(pts[i - 1], p) : 0), 0);
    const direct = async (pts) => {
      const r = await fetch(`https://router.project-osrm.org/route/v1/driving/${pts.map((p) => `${p.lon.toFixed(5)},${p.lat.toFixed(5)}`).join(";")}?overview=false`);
      const j = await r.json();
      if (j.code !== "Ok" || !j.routes || !j.routes.length) throw new Error("route");
      return { km: Math.round(j.routes[0].distance / 100) / 10, minutes: Math.round(j.routes[0].duration / 6) / 10 };
    };
    return {
      lineKm,
      get(pts) {
        if (pts.length < 2) return Promise.resolve({ km: 0, minutes: 0, road: true });
        const key = pts.map((p) => `${p.lat.toFixed(4)},${p.lon.toFixed(4)}`).join(";");
        if (cache.has(key)) return cache.get(key);
        let stored = null;
        try {
          stored = JSON.parse(sessionStorage.getItem(`rt:${key}`) || "null");
        } catch {}
        if (stored) {
          const hit = Promise.resolve(stored);
          cache.set(key, hit);
          return hit;
        }
        const job = API.mode()
          .then((m) => (m === "server" ? API.call("GET", `route?p=${encodeURIComponent(key)}`) : direct(pts)))
          .then((r) => {
            const v = { km: r.km, minutes: r.minutes, road: true };
            try {
              sessionStorage.setItem(`rt:${key}`, JSON.stringify(v));
            } catch {}
            return v;
          })
          .catch(() => ({ km: Math.round(lineKm(pts)), minutes: 0, road: false }));
        cache.set(key, job);
        return job;
      }
    };
  })();

  const durText = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    return h ? t("dur_hm", { h: num(h), m: num(m) }) : t("dur_m", { m: num(Math.max(1, m)) });
  };

  KIT.Weather.useProxy = () => API.mode().then((m) => m === "server");

  const kmText = (k) => num(k, k < 10 ? 1 : 0);
  const tripKm = (tr) => (tr.km > 0 ? tr.km : tr.days.reduce((a, d) => a + pathKm(d), 0));

  const errorText = (err) => {
    const key = `err_${(err && err.code) || "generic"}`;
    return DICT[key] ? t(key) : t("err_generic");
  };

  // #auth.js
  const Auth = (() => {
    let user = null;
    const listeners = new Set();
    let ready = null;
    const emit = () => listeners.forEach((fn) => fn(user));
    return {
      get user() {
        return user;
      },
      load() {
        if (!ready)
          ready = API.call("GET", "me")
            .then((r) => {
              user = r.user;
            })
            .catch(() => {
              user = null;
            })
            .then(() => {
              emit();
              return user;
            });
        return ready;
      },
      set(u) {
        user = u;
        emit();
      },
      on(fn) {
        listeners.add(fn);
      },
      async logout() {
        try {
          await API.call("POST", "logout");
        } catch {}
        user = null;
        emit();
        toast(t("auth_bye"));
      }
    };
  })();

  const AuthDialog = (() => {
    let dialog = null;
    let mode = "login";
    let after = null;
    const build = () => {
      dialog = document.createElement("dialog");
      dialog.className = "auth-dialog";
      dialog.setAttribute("aria-labelledby", "auth-title");
      dialog.innerHTML = `
        <form class="auth-card" novalidate>
          <button type="button" class="auth-x" data-close aria-label="${esc(t("close"))}">×</button>
          <svg class="brand-mark auth-mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="12" r="6"/><path d="M3 37v-6h6v-6h6v-6h10v6h6v6h6v6z"/></svg>
          <h2 id="auth-title"></h2>
          <label class="field"><span class="sr-only">${esc(t("auth_username"))}</span><input type="text" name="username" placeholder="${esc(t("auth_username"))}" autocomplete="username" autocapitalize="none" spellcheck="false" dir="auto" maxlength="24" required></label>
          <label class="field"><span class="sr-only">${esc(t("auth_password"))}</span><input type="password" name="password" placeholder="${esc(t("auth_password"))}" autocomplete="current-password" maxlength="128" required></label>
          <p class="auth-error" role="alert"></p>
          <button type="submit" class="btn btn-gold auth-submit"></button>
          <p class="auth-switch"><span data-switch-q></span> <button type="button" class="link-btn" data-switch></button></p>
        </form>`;
      document.body.appendChild(dialog);
      const form = $("form", dialog);
      const setMode = (m) => {
        mode = m;
        const login = m === "login";
        $("#auth-title", dialog).textContent = t(login ? "auth_title_login" : "auth_title_register");
        $(".auth-submit", dialog).textContent = t(login ? "auth_submit_login" : "auth_submit_register");
        $("[data-switch-q]", dialog).textContent = t(login ? "auth_q_login" : "auth_q_register");
        $("[data-switch]", dialog).textContent = t(login ? "auth_go_register" : "auth_go_login");
        $("[name=password]", dialog).autocomplete = login ? "current-password" : "new-password";
        $(".auth-error", dialog).textContent = "";
      };
      dialog.setMode = setMode;
      $("[data-switch]", dialog).addEventListener("click", () => {
        setMode(mode === "login" ? "register" : "login");
        $("[name=username]", dialog).focus();
      });
      $("[data-close]", dialog).addEventListener("click", () => close());
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) close();
      });
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const err = $(".auth-error", dialog);
        const submit = $(".auth-submit", dialog);
        const data = Object.fromEntries(new FormData(form));
        submit.disabled = true;
        err.textContent = "";
        try {
          const r = await API.call("POST", mode === "login" ? "login" : "register", data);
          Auth.set(r.user);
          form.reset();
          close(true);
          toast(t("auth_welcome", { name: r.user.displayName }));
          if (after) {
            const fn = after;
            after = null;
            fn(r.user);
          }
        } catch (ex) {
          err.textContent = errorText(ex);
        } finally {
          submit.disabled = false;
        }
      });
    };
    const close = (ok) => {
      if (!dialog) return;
      if (!ok) after = null;
      if (dialog.close) dialog.close();
      else dialog.removeAttribute("open");
    };
    const open = (opts = {}) => {
      if (!dialog) build();
      dialog.setMode(opts.mode || "login");
      after = opts.after || null;
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute("open", "");
      setTimeout(() => $("[name=username]", dialog).focus(), 30);
    };
    return { open, close };
  })();

  const requireLogin = (fn) => {
    if (Auth.user) fn(Auth.user);
    else AuthDialog.open({ need: true, after: fn });
  };

  const Favs = (() => {
    let set = new Set();
    let loaded = null;
    const listeners = new Set();
    const load = () => {
      if (!Auth.user) {
        set = new Set();
        listeners.forEach((fn) => fn());
        return Promise.resolve(set);
      }
      return (loaded = API.call("GET", "favorites")
        .then((r) => {
          set = new Set(r.favorites);
        })
        .catch(() => {})
        .then(() => {
          listeners.forEach((fn) => fn());
          return set;
        }));
    };
    Auth.on(() => load());
    return {
      has: (id) => set.has(id),
      list: () => Array.from(set),
      on: (fn) => listeners.add(fn),
      load,
      toggle(id) {
        requireLogin(async () => {
          const on = !set.has(id);
          try {
            if (on) await API.call("POST", "favorites", { place: id });
            else await API.call("DELETE", `favorites/${id}`);
            if (on) set.add(id);
            else set.delete(id);
            toast(on ? t("fav_added", { name: L(byId[id].name) }) : t("fav_removed"));
            listeners.forEach((fn) => fn());
          } catch (ex) {
            toast(errorText(ex));
          }
        });
      }
    };
  })();

  // #layout.js
  function initHeader() {
    const header = $(".site-header");
    if (!header) return;
    const toggle = $(".nav-toggle");
    const nav = $("#site-nav");
    let solid = null;
    const onScroll = () => {
      const now = window.scrollY > 40;
      if (now === solid) return;
      solid = now;
      header.classList.toggle("is-solid", now);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const setOpen = (open) => {
      if (!toggle) return;
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      header.classList.toggle("is-open", open);
    };
    if (toggle) toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    const menuBtn = $(".nav-menu-btn");
    const menu = $("#regions-menu");
    const setMenu = (open) => {
      if (!menuBtn) return;
      menuBtn.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    };
    if (menuBtn) {
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
      });
      document.addEventListener("click", (e) => {
        if (!e.target.closest(".has-menu")) setMenu(false);
      });
    }
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        setOpen(false);
        setMenu(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(false);
      }
    });
    const page = document.body.dataset.page;
    const current = new URLSearchParams(location.search).get("r");
    $$("#regions-menu a").forEach((a) => {
      if (page === "region" && a.dataset.rname === (current || "alula")) a.setAttribute("aria-current", "page");
    });
    const lang = $("#lang-toggle");
    if (lang) {
      lang.textContent = isEn ? "ع" : "EN";
      lang.setAttribute("aria-label", t("lang_label"));
      lang.addEventListener("click", () => {
        try {
          localStorage.setItem("guide-lang", isEn ? "ar" : "en");
        } catch {}
        location.reload();
      });
    }
    const account = $("#account-btn");
    if (account) {
      const label = $(".account-label", account);
      const avatar = $(".avatar", account);
      Auth.on((u) => {
        label.textContent = u ? u.displayName : t("login");
        avatar.textContent = u ? u.displayName.trim().charAt(0).toUpperCase() : "";
        account.classList.toggle("is-in", Boolean(u));
      });
      account.addEventListener("click", () => {
        if (Auth.user) location.href = "account.html";
        else AuthDialog.open();
      });
    }
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-login]");
      if (!trigger) return;
      e.preventDefault();
      AuthDialog.open({ mode: trigger.dataset.login === "register" ? "register" : "login" });
    });
    API.mode().then((mode) => {
      const el = $("#db-status");
      if (el) {
        el.textContent = t(mode === "server" ? "db_server" : "db_local");
        el.dataset.mode = mode;
      }
    });
  }

  function initCounters(root = document) {
    const items = $$("[data-count]", root);
    if (!items.length || !("IntersectionObserver" in window)) return;
    const play = (el) => {
      const target = Number(el.dataset.count);
      const digits = target % 1 ? 1 : 0;
      const pre = el.dataset.prefix || "";
      const suf = el.dataset.suffix || "";
      if (reduceMotion) {
        el.textContent = pre + num(target, digits) + suf;
        return;
      }
      const start = performance.now();
      const tick = (time) => {
        const k = Math.min((time - start) / 1600, 1);
        el.textContent = pre + num(target * (1 - Math.pow(1 - k, 3)), digits) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          play(entry.target);
          seen.unobserve(entry.target);
        }),
      { threshold: 0.5 }
    );
    items.forEach((el) => {
      el.textContent = (el.dataset.prefix || "") + "0" + (el.dataset.suffix || "");
      seen.observe(el);
    });
  }

  // #live.js
  const Loop = (() => {
    const items = new Set();
    let raf = 0;
    const tick = (time) => {
      raf = 0;
      let any = false;
      items.forEach((it) => {
        if (!it.visible || document.hidden) return;
        any = true;
        it.frame(time);
      });
      if (any) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((e) => {
      const it = Array.from(items).find((x) => x.el === e.target);
      if (it) it.visible = e.isIntersecting;
      kick();
    })) : null;
    document.addEventListener("visibilitychange", kick);
    return {
      add(item) {
        item.visible = !io;
        items.add(item);
        if (io) io.observe(item.el);
        kick();
      },
      kick
    };
  })();

  const condition = (wx) => KIT.classify(wx);
  const WEATHER_FX = false;

  class LiveScene {
    constructor(root, opts) {
      this.root = root;
      this.el = root;
      this.img = $("img", root);
      this.lat = opts.lat;
      this.lon = opts.lon;
      this.region = opts.region || "";
      this.mode = opts.mode || "photo";
      this.onWeather = opts.onWeather || null;
      this.onPhase = opts.onPhase || null;
      this.override = null;
      this.preset = null;
      this.wx = null;
      this.lastApply = 0;
      this.horizon = 0.42;
      this.noSky = false;
      root.classList.add("live");
      const make = (tag, cls) => {
        const el = document.createElement(tag);
        el.className = cls;
        el.setAttribute("aria-hidden", "true");
        return el;
      };
      const anchor = $(".live-shade", root);
      const add = (el) => (anchor ? root.insertBefore(el, anchor) : root.appendChild(el));
      ["dawn", "sunset", "night"].forEach((p) => add(make("div", `live-tint tint-${p}`)));
      this.skyCanvas = add(make("canvas", "live-sky"));
      if (WEATHER_FX) {
        this.cloudCanvas = add(make("canvas", "live-clouds"));
        this.dust = add(make("div", "live-dust"));
        this.precipCanvas = add(make("canvas", "live-precip"));
      }
      if (this.mode === "observatory") this.horizon = 0.8;
      this.sky = new KIT.Sky(this.skyCanvas, { mode: this.mode === "observatory" ? "observatory" : "photo", lat: this.lat, lon: this.lon, horizon: this.horizon, t, L });
      this.clouds = WEATHER_FX ? new KIT.Clouds(this.cloudCanvas) : null;
      this.precip = WEATHER_FX ? new KIT.Precip(this.precipCanvas) : null;
      this.lastFrame = 0;
      if ("ResizeObserver" in window) new ResizeObserver(() => this.resize()).observe(root);
      else window.addEventListener("resize", () => this.resize());
      this.detect();
      this.loadWeather();
      Loop.add(this);
    }

    resize() {
      this.sky.resize();
      if (this.clouds) this.clouds.resize();
      if (this.precip) this.precip.resize();
      if (this.mode === "observatory") this.applyHorizon();
      else this.mapSkyline();
    }

    setPlace({ lat, lon, region }) {
      this.lat = lat;
      this.lon = lon;
      if (region) this.region = region;
      this.sky.setLocation(lat, lon);
      this.detect();
      this.loadWeather();
    }

    applyHorizon() {
      this.sky.horizon = this.horizon;
      this.sky.layout();
    }

    async detect() {
      if (!this.img) {
        this.applyHorizon();
        this.apply(true);
        return;
      }
      const src = this.img.currentSrc || this.img.src;
      if (!src) return;
      const attr = this.img.getAttribute("src");
      const meta = imageMeta(src);
      let job;
      if (meta && typeof meta.sky === "number") {
        if (!this.img.naturalWidth) await new Promise((r) => {
          this.img.addEventListener("load", r, { once: true });
          this.img.addEventListener("error", r, { once: true });
        });
        job = this.flatJob(meta.sky);
      } else {
        job = await KIT.detectSkyline(src.replace(/\/(960|1280)px-/, "/500px-"));
        if (job && job.values && !(meta && meta.cut)) {
          const sorted = job.values.slice().sort((a, b) => a - b);
          job = this.flatJob(sorted[Math.floor(sorted.length * 0.1)] || 0);
        }
      }
      if (this.img.getAttribute("src") !== attr) return;
      this.job = job;
      this.mapSkyline();
      this.apply(true);
    }

    flatJob(v) {
      if (v < 0.04) return { none: true };
      return { values: [v, v], mean: v, max: v, w: this.img.naturalWidth, h: this.img.naturalHeight };
    }

    mapSkyline() {
      const job = this.job;
      this.screenSky = null;
      if (job && job.values) {
        const W = this.root.clientWidth || 1;
        const Hh = this.root.clientHeight || 1;
        const iw = job.w || this.img.naturalWidth || W;
        const ih = job.h || this.img.naturalHeight || Hh;
        const s = Math.max(W / iw, Hh / ih);
        const pos = (getComputedStyle(this.img).objectPosition || "50% 50%").split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
        const offX = (iw * s - W) * pos[0];
        const offY = (ih * s - Hh) * (pos[1] === undefined ? 0.5 : pos[1]);
        const n = 160;
        const vals = [];
        for (let i = 0; i < n; i += 1) {
          const ix = ((i / (n - 1)) * W + offX) / (iw * s);
          const k = KIT.clamp(ix, 0, 0.9999) * (job.values.length - 1);
          const a = job.values[Math.floor(k)];
          const b = job.values[Math.min(Math.ceil(k), job.values.length - 1)];
          const yImg = a + (b - a) * (k - Math.floor(k));
          vals.push(KIT.clamp((yImg * ih * s - offY) / Hh, 0, 1));
        }
        this.screenSky = vals;
        this.gridMap = job.grid ? { x: -offX, y: -offY, w: iw * s, h: ih * s, job } : null;
        this.noSky = Math.max(...vals) < 0.05;
        this.horizon = KIT.clamp(Math.max(...vals) + 0.04, 0.2, 0.95);
        this.sky.horizon = this.horizon;
        this.sky.layout();
        if (!this.noSky) this.sky.fitHeading(vals);
        if (this.clouds) this.clouds.setSkyline(this.noSky ? null : vals);
      } else if (job && job.none) {
        this.noSky = true;
        if (this.clouds) this.clouds.setSkyline(null);
      } else {
        this.noSky = false;
        this.horizon = this.mode === "observatory" ? 0.8 : this.mode === "hero" ? 0.5 : 0.42;
        if (this.clouds) this.clouds.setSkyline(null);
      }
      this.applyHorizon();
    }

    maskStars() {
      const sky = this.sky;
      const ctx = sky.ctx;
      const gm = this.gridMap;
      const key = `${sky.w}|${sky.h}|${this.horizon}|${this.screenSky ? this.screenSky.join(",") : ""}|${gm ? `${gm.x},${gm.y},${gm.w},${gm.h}` : ""}`;
      if (key !== this.maskKey) {
        this.maskKey = key;
        const m = this.mask || (this.mask = document.createElement("canvas"));
        const k = 0.5;
        m.width = Math.max(2, Math.round(sky.w * k));
        m.height = Math.max(2, Math.round(sky.h * k));
        const g = m.getContext("2d");
        g.setTransform(k, 0, 0, k, 0, 0);
        g.clearRect(0, 0, sky.w, sky.h);
        if (gm) {
          const job = gm.job;
          if (!this.gridCanvas || this.gridKey !== job.grid) {
            const gc = document.createElement("canvas");
            gc.width = job.gw;
            gc.height = job.gh;
            const gx = gc.getContext("2d");
            const data = gx.createImageData(job.gw, job.gh);
            const raw = atob(job.grid);
            for (let i = 0; i < job.gw * job.gh; i += 1) if (raw.charCodeAt(i >> 3) & (1 << (i & 7))) data.data[i * 4 + 3] = 255;
            gx.putImageData(data, 0, 0);
            this.gridKey = job.grid;
            this.gridCanvas = gc;
          }
          g.imageSmoothingEnabled = true;
          g.imageSmoothingQuality = "high";
          g.drawImage(this.gridCanvas, gm.x, gm.y, gm.w, gm.h);
          if (gm.y > 0) g.fillRect(0, 0, sky.w, gm.y);
        } else if (this.screenSky) {
          const y = Math.min(...this.screenSky) * sky.h;
          const f = Math.min(sky.h * 0.12, Math.max(24, y * 0.5));
          const gr = g.createLinearGradient(0, Math.max(0, y - f), 0, y + f * 0.3);
          gr.addColorStop(0, "#000");
          gr.addColorStop(1, "rgba(0,0,0,0)");
          g.fillStyle = gr;
          g.fillRect(0, 0, sky.w, sky.h);
        } else {
          const gr = g.createLinearGradient(0, 0, 0, sky.h);
          gr.addColorStop(0, "#000");
          gr.addColorStop(Math.max(0.05, this.horizon - 0.18), "#000");
          gr.addColorStop(this.horizon, "rgba(0,0,0,0)");
          g.fillStyle = gr;
          g.fillRect(0, 0, sky.w, sky.h);
        }
      }
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "destination-in";
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.mask, 0, 0, sky.canvas.width, sky.canvas.height);
      ctx.restore();
    }

    async loadWeather() {
      const key = `${this.lat},${this.lon}`;
      this.wxKey = key;
      try {
        const wx = await KIT.Weather.get(this.lat, this.lon);
        if (this.wxKey !== key) return;
        this.wx = wx;
      } catch {
        this.wx = null;
      }
      this.apply(true);
      if (this.onWeather) this.onWeather(this.wx, this.conditions());
      Loop.kick();
    }

    setPreset(name) {
      this.preset = name && name !== "live" ? name : null;
      this.apply(true);
      if (this.onWeather) this.onWeather(this.wx, this.conditions());
      Loop.kick();
    }

    setPhase(phase) {
      this.override = phase === "night" ? "night" : null;
      this.sky.showTonight(Boolean(this.override));
      if (this.mode !== "observatory") this.sky.fitHeading(this.screenSky);
      this.apply(true);
      Loop.kick();
    }

    conditions() {
      if (this.preset) return { ...KIT.PRESETS[this.preset], wind: this.wx ? this.wx.wind : 14, windDir: this.wx ? this.wx.windDir : 300, temp: this.wx ? this.wx.temp : null, preview: true };
      return this.wx;
    }

    phase(st) {
      if (this.override) return this.override;
      if (st.sunAlt > 7) return "day";
      if (st.sunAlt < -7) return "night";
      return st.sunAz < 180 ? "dawn" : "sunset";
    }

    apply(force) {
      const st = this.sky.state || this.sky.compute();
      const phase = this.phase(st);
      if (phase !== this.root.dataset.phase) {
        this.root.dataset.phase = phase;
        if (this.onPhase) this.onPhase(phase);
      }
      const wx = this.conditions();
      const kind = condition(wx);
      this.root.dataset.wx = kind;
      if (!this.clouds) {
        this.lastApply = performance.now();
        if (force) Loop.kick();
        return;
      }
      const sunAlt = st.sunAlt;
      const sunAz = st.sunAz;
      const dayK = KIT.clamp((sunAlt + 5) / 17, 0, 1);
      const gold = KIT.clamp(1 - Math.abs(sunAlt - 3) / 9, 0, 1);
      const moon = st.moonLight || 0;
      const mix = (a, b, k) => a.map((v, i) => KIT.lerp(v, b[i], k));
      let light = mix([0.29 + moon * 0.2, 0.26 + moon * 0.22, 0.27 + moon * 0.25], [0.97, 0.97, 0.98], dayK);
      let shade = mix([0.1, 0.095, 0.105], [0.6, 0.63, 0.68], dayK);
      light = mix(light, [1.0, 0.76, 0.55], gold * 0.75);
      shade = mix(shade, [0.42, 0.33, 0.38], gold * 0.6);
      let dark = 0;
      if (kind === "overcast") dark = 0.45;
      if (kind === "rain" || kind === "snow") dark = 0.75;
      if (kind === "storm") dark = 1;
      light = light.map((v) => v * (1 - dark * 0.38));
      shade = shade.map((v) => v * (1 - dark * 0.45));
      const p = this.clouds.params;
      const show = !this.noSky;
      p.cover = show && wx ? [KIT.clamp(Math.max(wx.low, kind === "overcast" || dark > 0.6 ? 0.9 : 0), 0, 1), KIT.clamp(wx.mid, 0, 1), KIT.clamp(wx.high, 0, 1)] : [0, 0, 0];
      const speed = wx ? 0.25 + (wx.wind || 0) / 26 : 0.4;
      const toward = (((wx ? wx.windDir : 300) + 180) * Math.PI) / 180;
      p.wind = [-Math.sin(toward) * speed, Math.cos(toward) * speed * 0.35 + 0.05];
      p.light = light;
      p.shade = shade;
      p.sun = [Math.sin(((sunAz - 180) * Math.PI) / 180) * 0.8, KIT.clamp(sunAlt / 40, -0.5, 1)];
      p.dark = dark;
      p.horizon = this.horizon;
      const city = this.region === "riyadh" || this.region === "jeddah" ? 0.55 : this.region === "ahsa" || this.region === "tabuk" || this.region === "hail" || this.region === "najran" ? 0.22 : 0.12;
      p.glow = [0.34 * city * (1 - dayK), 0.2 * city * (1 - dayK), 0.1 * city * (1 - dayK)];
      let fog = 0;
      let fogCol = [0.84, 0.86, 0.88].map((v) => v * KIT.lerp(0.18, 1, dayK));
      if (kind === "fog") fog = 0.62;
      else if (wx && wx.visibility < 4000) fog = KIT.clamp((4000 - wx.visibility) / 5000, 0, 0.5);
      if (kind === "rain") fog = Math.max(fog, 0.14);
      if (kind === "storm") fog = Math.max(fog, 0.22);
      const dustK = wx ? KIT.clamp((wx.dust - 120) / 1100, 0, 0.8) : 0;
      if (dustK > 0) {
        fog = Math.max(fog, dustK * 0.85);
        fogCol = [0.8, 0.64, 0.44].map((v) => v * KIT.lerp(0.25, 1, dayK));
      }
      p.fog = fog;
      p.fogCol = fogCol;
      this.dust.style.opacity = dustK.toFixed(3);
      const precipKind = kind === "rain" || kind === "storm" ? "rain" : kind === "snow" ? "snow" : "none";
      this.precip.set(precipKind, wx ? (precipKind === "snow" ? wx.snow : wx.rain) : 0, wx ? Math.sin(toward) * (wx.wind || 0) * -1 : 0, kind === "storm");
      const filters = { clear: "", few: "", scattered: "brightness(.95) saturate(.92)", overcast: "brightness(.84) saturate(.72) contrast(.92)", rain: "brightness(.7) saturate(.62) contrast(.9)", storm: "brightness(.56) saturate(.55) contrast(.92)", snow: "brightness(.86) saturate(.5) contrast(.85)", fog: "brightness(1.02) saturate(.62) contrast(.72)", dust: "sepia(.38) saturate(.82) brightness(.88) contrast(.86)" };
      this.root.style.setProperty("--wx-filter", filters[kind] || "brightness(1)");
      this.lastApply = performance.now();
      if (force) Loop.kick();
    }

    frame(time) {
      if (time - this.lastFrame < 50) return;
      this.lastFrame = time;
      if (time - this.lastApply > 1500) this.apply();
      if (!this.noSky) {
        const st = this.sky.draw(time);
        if (this.mode !== "observatory" && st && st.dark >= 0.01) this.maskStars();
      } else if (this.sky.state) {
        this.sky.ctx.clearRect(0, 0, this.sky.canvas.width, this.sky.canvas.height);
      }
      if (!this.clouds) return;
      this.clouds.params.flash = this.precip.flash * 0.6;
      if (this.clouds.active() || this.clouds.wasActive) {
        this.clouds.render(time);
        this.clouds.wasActive = this.clouds.active();
      }
      this.precip.render(time);
    }
  }

  const wxLabel = (w) => t(`wx_${condition(w)}`);

  // #map.js
  const loadLeaflet = (() => {
    let job = null;
    return () =>
      job ||
      (job = new Promise((resolve, reject) => {
        if (window.L) {
          resolve(window.L);
          return;
        }
        const css = document.createElement("link");
        css.rel = "stylesheet";
        css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
        document.head.appendChild(css);
        const s = document.createElement("script");
        s.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
        s.async = true;
        s.onload = () => (window.L ? resolve(window.L) : reject(new Error("leaflet")));
        s.onerror = () => reject(new Error("leaflet"));
        document.head.appendChild(s);
        setTimeout(() => reject(new Error("timeout")), 9000);
      }));
  })();

  function createMap(el, places, onPick) {
    const api = { select() {}, filter() {}, fit() {} };
    const fallback = () => {
      el.classList.add("map-fallback");
      const lats = places.map((p) => p.lat);
      const lons = places.map((p) => p.lon);
      const pad = 0.12;
      const box = { n: Math.max(...lats), s: Math.min(...lats), w: Math.min(...lons), e: Math.max(...lons) };
      const dy = Math.max(box.n - box.s, 0.05);
      const dx = Math.max(box.e - box.w, 0.05);
      const W = 600;
      const H = 600;
      const k = Math.min(W / (dx * (1 + pad * 2)), H / (dy * (1 + pad * 2)));
      const px = (p) => [W / 2 + (p.lon - (box.w + box.e) / 2) * k, H / 2 - (p.lat - (box.n + box.s) / 2) * k];
      el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="map-svg" role="group"><rect width="${W}" height="${H}" class="map-bg"/>${places
        .map((p) => {
          const [x, y] = px(p);
          return `<g class="pin" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(L(p.name))}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" style="--c:${COLORS[p.region]}"><circle class="pin-ring" r="15"/><circle class="pin-dot" r="7"/><text class="pin-label" x="12" y="5">${esc(L(p.name))}</text></g>`;
        })
        .join("")}</svg><p class="map-note">${esc(t("map_fallback"))}</p>`;
      const pins = $$(".pin", el);
      el.addEventListener("click", (e) => {
        const pin = e.target.closest(".pin");
        if (pin) onPick(pin.dataset.id);
      });
      el.addEventListener("keydown", (e) => {
        const pin = e.target.closest(".pin");
        if (pin && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onPick(pin.dataset.id);
        }
      });
      api.select = (id) => pins.forEach((p) => p.classList.toggle("is-active", p.dataset.id === id));
      api.filter = (ids) => pins.forEach((p) => p.classList.toggle("is-dim", !ids.has(p.dataset.id)));
    };
    loadLeaflet()
      .then((Lf) => {
        el.classList.add("map-live");
        const map = Lf.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true });
        map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
        Lf.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 18, attribution: "Tiles &copy; Esri" }).addTo(map);
        const near = () => el.classList.toggle("map-near", map.getZoom() >= 14);
        map.on("zoomend", near);
        const markers = {};
        places.forEach((p) => {
          const icon = Lf.divIcon({ className: "lpin-wrap", html: `<span class="lpin" style="--c:${COLORS[p.region]}"><i></i><b>${esc(L(p.name))}</b></span>`, iconSize: [16, 16], iconAnchor: [8, 8] });
          const m = Lf.marker([p.lat, p.lon], { icon, keyboard: true, title: L(p.name) }).addTo(map);
          m.on("click", () => onPick(p.id));
          markers[p.id] = m;
        });
        const core = (list) => (list.some((p) => !p.far) ? list.filter((p) => !p.far) : list);
        const bounds = Lf.latLngBounds(core(places).map((p) => [p.lat, p.lon]));
        api.fit = (ids) => {
          const list = ids ? places.filter((p) => ids.has(p.id)) : places;
          if (!list.length) return;
          const b = Lf.latLngBounds(core(list).map((p) => [p.lat, p.lon]));
          map.fitBounds(b.pad(0.25), { maxZoom: 12 });
        };
        map.fitBounds(bounds.pad(0.25), { maxZoom: 12 });
        api.select = (id) => {
          Object.entries(markers).forEach(([pid, m]) => {
            const node = m.getElement();
            if (node) node.classList.toggle("is-active", pid === id);
            if (pid === id) m.setZIndexOffset(1000);
            else m.setZIndexOffset(0);
          });
          const p = byId[id];
          if (p && !map.getBounds().pad(-0.1).contains([p.lat, p.lon])) map.panTo([p.lat, p.lon]);
        };
        api.filter = (ids) =>
          Object.entries(markers).forEach(([pid, m]) => {
            const node = m.getElement();
            if (node) node.classList.toggle("is-dim", !ids.has(pid));
          });
        near();
        if (api.pending) api.select(api.pending);
        setTimeout(() => map.invalidateSize(), 300);
      })
      .catch(() => {
        el.innerHTML = "";
        fallback();
        if (api.pending) api.select(api.pending);
      });
    return {
      select: (id) => {
        api.pending = id;
        api.select(id);
      },
      filter: (ids) => api.filter(ids),
      fit: (ids) => api.fit(ids)
    };
  }

  // #explorer.js
  const Pending = {
    add(id) {
      const list = store.get("guide-pending", []);
      if (!list.includes(id)) list.push(id);
      store.set("guide-pending", list);
    }
  };

  function createExplorer({ mapEl, detailEl, places, initial }) {
    let current = null;
    let speaking = false;
    detailEl.innerHTML = `<div class="detail-media"><img class="live-img" alt=""><div class="live-shade"></div></div><div class="detail-body"></div>`;
    const media = $(".detail-media", detailEl);
    const img = $("img", media);
    const body = $(".detail-body", detailEl);
    let scene = null;
    const map = createMap(mapEl, places, (id) => select(id, { scroll: window.innerWidth < 1080 }));

    const stopSpeech = () => {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      speaking = false;
      const btn = $("[data-speak]", body);
      if (btn) {
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = t("d_listen");
      }
    };
    const speak = (p) => {
      if (!("speechSynthesis" in window)) {
        toast(t("tts_none"));
        return;
      }
      if (speaking) {
        stopSpeech();
        return;
      }
      const u = new SpeechSynthesisUtterance(`${L(p.name)}. ${L(p.text)}`);
      const want = isEn ? "en" : "ar";
      const voice = speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(want));
      u.lang = voice ? voice.lang : isEn ? "en-GB" : "ar-SA";
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.onend = stopSpeech;
      u.onerror = stopSpeech;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      speaking = true;
      const btn = $("[data-speak]", body);
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = t("d_stop");
      if (!voice) toast(t("tts_novoice"));
    };

    const renderBody = (p) => {
      const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.lat},${p.lon}`)}`;
      const fav = Favs.has(p.id);
      const r = regionById[p.region];
      body.innerHTML = `
        <div class="detail-tags"><span class="tag">${esc(t(`cat_${p.cat}`))}</span><a class="tag tag-region" href="region.html?r=${r.id}" style="--c:${COLORS[r.id]}">${esc(L(r.name))}</a></div>
        <h2>${esc(L(p.name))}</h2>
        <p>${esc(L(p.text))}</p>
        <ul class="facts-list">
          <li><span>${esc(t("d_duration"))}</span><b>${esc(hoursText(p.hours))}</b></li>
          <li><span>${esc(t("d_cost"))}</span><b>${esc(L(p.costLabel))}</b></li>
          <li><span>${esc(t("d_best"))}</span><b>${esc(L(p.best))}</b></li>
          <li><span>${esc(t("d_where"))}</span><b>${esc(L(p.where))}</b></li>
        </ul>
        <p class="note">${esc(L(p.note))}</p>
        <div class="detail-actions">
          <button type="button" class="btn btn-gold" data-add>${esc(t("d_add"))}</button>
          <button type="button" class="btn btn-ghost fav-btn" data-fav aria-pressed="${fav}">${esc(t(fav ? "d_unfav" : "d_fav"))}</button>
          <button type="button" class="btn btn-ghost" data-speak aria-pressed="false">${esc(t("d_listen"))}</button>
          <a class="btn btn-ghost" href="${maps}" target="_blank" rel="noopener">${esc(t("d_maps"))}</a>
          ${p.link ? `<a class="btn btn-ghost" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t("d_official"))}</a>` : ""}
        </div>`;
    };

    const show = (p) => {
      delete img.dataset.retried;
      img.classList.remove("is-missing");
      img.src = imgUrl(p.img, 960);
      img.dataset.fallback = imgFallback(p.img, 960);
      img.alt = L(p.alt);
      renderBody(p);
      const go = () => {
        if (!scene) scene = new LiveScene(media, { lat: p.lat, lon: p.lon, region: p.region, mode: "photo" });
        else scene.setPlace({ lat: p.lat, lon: p.lon, region: p.region });
      };
      if (img.complete && img.naturalWidth) go();
      else img.addEventListener("load", go, { once: true });
    };

    const select = (id, opts = {}) => {
      const p = byId[id];
      if (!p || (current && current.id === id)) return;
      stopSpeech();
      current = p;
      map.select(id);
      if (reduceMotion || !opts.animate) show(p);
      else {
        detailEl.classList.add("is-swapping");
        setTimeout(() => {
          show(p);
          detailEl.classList.remove("is-swapping");
        }, 200);
      }
      if (opts.hash !== false && history.replaceState) history.replaceState(null, "", `${location.search}#${id}`);
      if (opts.scroll) detailEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    };

    body.addEventListener("click", (e) => {
      if (!current) return;
      if (e.target.closest("[data-add]")) {
        Pending.add(current.id);
        toast(t("d_added", { name: L(current.name) }));
      }
      if (e.target.closest("[data-speak]")) speak(current);
      if (e.target.closest("[data-fav]")) Favs.toggle(current.id);
    });
    Favs.on(() => current && renderBody(current));
    if ("speechSynthesis" in window) speechSynthesis.getVoices();
    const start = byId[location.hash.slice(1)] && places.includes(byId[location.hash.slice(1)]) ? location.hash.slice(1) : initial || places[0].id;
    select(start, { hash: false });
    window.addEventListener("hashchange", () => {
      const id = location.hash.slice(1);
      if (byId[id] && places.includes(byId[id])) select(id, { animate: true });
    });
    return { select: (id, o) => select(id, { animate: true, ...o }), map };
  }

  const placeCard = (p, opts = {}) => `
    <li class="place-card" data-id="${p.id}" data-region="${p.region}" data-cat="${p.cat}">
      <button type="button" class="place-open" data-open="${p.id}" style="--c:${COLORS[p.region]}">
        ${imgTag(p.img, L(p.alt), 960, 'loading="lazy"')}
        <span class="place-info">
          <span class="place-tags"><span class="tag">${esc(t(`cat_${p.cat}`))}</span>${opts.region ? `<span class="tag tag-region">${esc(L(regionById[p.region].name))}</span>` : ""}</span>
          <span class="place-name">${esc(L(p.name))}</span>
          <span class="place-short">${esc(L(p.short))}</span>
          <span class="place-meta"><span>${esc(hoursText(p.hours))}</span><span>${esc(L(p.costLabel))}</span></span>
        </span>
      </button>
    </li>`;

  const normalize = (s) => s.replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").toLowerCase().trim();

  const clockFmt = new Intl.DateTimeFormat(locale, { timeZone: "Asia/Riyadh", hour: "numeric", minute: "2-digit", hour12: true });
  const shortTime = (iso) => {
    if (!iso) return "—";
    const [h, m] = iso.split("T")[1].split(":").map(Number);
    return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? (isEn ? "am" : "ص") : isEn ? "pm" : "م"}`;
  };
  const bearing = (az) => t(["dir_n", "dir_ne", "dir_e", "dir_se", "dir_s", "dir_sw", "dir_w", "dir_nw"][Math.round(az / 45) % 8]);
  const codeKind = (code) => KIT.classify({ code, cover: code >= 3 ? 1 : code === 2 ? 0.55 : code === 1 ? 0.25 : 0, rain: (code >= 51 && code <= 67) || (code >= 80 && code <= 82) ? 1 : 0, snow: 0, dust: 0, visibility: 20000 });

  function skyPanel(panel, scene, getName) {
    const timeEl = $("[data-sky-time]", panel);
    const labelEl = $("[data-sky-label]", panel);
    const phaseEl = $("[data-sky-phase]", panel);
    const names = { dawn: t("phase_dawn"), day: t("phase_day"), sunset: t("phase_sunset"), night: t("phase_night") };
    const tick = () => {
      if (timeEl) timeEl.textContent = clockFmt.format(new Date(scene.sky.simNow()));
      if (labelEl) labelEl.textContent = t(scene.override ? "sky_tonight_in" : "sky_time_in", { name: getName() });
    };
    tick();
    setInterval(tick, 15000);
    const showPhase = (phase) => {
      if (phaseEl) phaseEl.textContent = names[phase] || "";
    };
    scene.onPhase = showPhase;
    const phaseButtons = $$("[data-phase-btn]", panel);
    phaseButtons.forEach((b) =>
      b.addEventListener("click", () => {
        phaseButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        scene.setPhase(b.dataset.phaseBtn);
        tick();
        showPhase(scene.root.dataset.phase);
      })
    );
    scene.onWeather = (wx) => {
      const set = (sel, v) => {
        const el = $(sel, panel);
        if (el) el.textContent = v;
      };
      if (!wx) {
        set("[data-w-desc]", t("wx_failed"));
        ["[data-w-temp]", "[data-w-sun]"].forEach((x) => set(x, "—"));
        return;
      }
      set("[data-w-temp]", `${Math.round(wx.temp)}°`);
      set("[data-w-desc]", wxLabel(wx));
      if (wx.daily) set("[data-w-sun]", t("w_and", { a: shortTime(wx.daily.sunrise[0]), b: shortTime(wx.daily.sunset[0]) }));
    };
    showPhase(scene.root.dataset.phase || "day");
  }

  const skyPanelHTML = () => `
    <div class="sky-head">
      <div><span class="sky-label" data-sky-label></span><strong class="sky-time" data-sky-time>--:--</strong></div>
      <span class="sky-phase" data-sky-phase></span>
    </div>
    <dl class="weather">
      <div><dt>${esc(t("w_temp"))}</dt><dd data-w-temp>--</dd></div>
      <div><dt>${esc(t("w_desc"))}</dt><dd data-w-desc>${esc(t("loading"))}</dd></div>
      <div class="w-wide"><dt>${esc(t("w_sun"))}</dt><dd data-w-sun>--</dd></div>
    </dl>
    <div class="phase-switch" role="group" aria-label="${esc(t("phase_group"))}">${["auto", "night"].map((p) => `<button type="button" data-phase-btn="${p}" aria-pressed="${p === "auto"}">${esc(t(p === "auto" ? "phase_auto" : "phase_tonight"))}</button>`).join("")}</div>`;

  // #home.js
  function initHome() {
    const hero = $("#hero");
    if (!hero) return;
    const media = $(".hero-media", hero);
    const img = $("img", media);
    const panel = $(".sky-panel", hero);
    const caption = $("#hero-caption");
    let region = regionById[store.get("guide-cam", "alula")] || REGIONS[0];
    panel.innerHTML = `<div class="cams" role="group" aria-label="${esc(t("cam_pick"))}">${REGIONS.map((r) => `<button type="button" data-cam="${r.id}" aria-pressed="${r.id === region.id}" style="--c:${COLORS[r.id]}">${esc(L(r.name))}</button>`).join("")}</div>${skyPanelHTML()}`;
    const setImage = (r) => {
      const key = r.hero;
      img.dataset.fallback = imgFallback(key, 1280);
      delete img.dataset.retried;
      if (img.getAttribute("src") !== imgUrl(key, 1280)) img.src = imgUrl(key, 1280);
      const p = byId[HERO_PLACE[r.id]];
      if (caption) caption.innerHTML = `<span class="cap-dot" style="--c:${COLORS[r.id]}"></span>${esc(p ? `${L(p.name)}، ${L(r.name)}`.replace("، ", isEn ? ", " : "، ") : L(r.name))}`;
    };
    setImage(region);
    const scene = new LiveScene(media, { lat: region.lat, lon: region.lon, region: region.id, mode: "hero" });
    skyPanel(panel, scene, () => L(region.name));
    $$("[data-cam]", panel).forEach((b) =>
      b.addEventListener("click", () => {
        const r = regionById[b.dataset.cam];
        if (r === region) return;
        region = r;
        store.set("guide-cam", r.id);
        $$("[data-cam]", panel).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        media.classList.add("is-switching");
        setTimeout(() => {
          setImage(r);
          const done = () => {
            scene.setPlace({ lat: r.lat, lon: r.lon, region: r.id });
            media.classList.remove("is-switching");
          };
          if (img.complete && img.naturalWidth) done();
          else {
            img.addEventListener("load", done, { once: true });
            img.addEventListener("error", () => setTimeout(done, 600), { once: true });
          }
        }, reduceMotion ? 0 : 380);
      })
    );
    const grid = $("#regions-grid");
    if (grid) {
      grid.innerHTML = REGIONS.map((r, i) => {
        const count = PLACES.filter((p) => p.region === r.id).length;
        return `<a class="region-card theme-${r.theme}${i === 0 ? " region-card-lg" : ""}${i && i === REGIONS.length - 1 && (REGIONS.length + 3) % 4 === 3 ? " region-card-wide" : ""}" href="region.html?r=${r.id}" style="--c:${COLORS[r.id]}">
          ${imgTag(r.card, L(r.name), 960, 'loading="lazy"')}
          <span class="region-pattern" aria-hidden="true"></span>
          <span class="region-info">
            <span class="region-prov">${esc(L(r.province))}</span>
            <span class="region-name">${esc(L(r.name))}</span>
            <span class="region-tag">${esc(L(r.tagline))}</span>
            <span class="region-meta"><span>${esc(placesText(count))}</span><span class="region-wx" data-wx-for="${r.id}"></span></span>
          </span>
        </a>`;
      }).join("");
      const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const r = regionById[e.target.dataset.wxFor];
        KIT.Weather.get(r.lat, r.lon).then((w) => (e.target.textContent = `${Math.round(w.temp)}° · ${wxLabel(w)}`)).catch(() => {});
      })) : null;
      $$("[data-wx-for]", grid).forEach((el) => io && io.observe(el));
    }

    const featured = $("#featured");
    if (featured) {
      featured.innerHTML = ["hegra", "turaif", "balad"].map((id, i) => {
        const p = byId[id];
        return `<a class="feature${i === 0 ? " feature-lg" : ""}" href="places.html#${id}">
          ${imgTag(p.img, L(p.alt), i === 0 ? 1280 : 960, 'loading="lazy"')}
          <div class="feature-text"><span class="tag">${esc(L(regionById[p.region].name))}</span><h3>${esc(L(p.name))}</h3><p>${esc(L(p.short))}</p></div>
        </a>`;
      }).join("");
    }
    Auth.on((u) => {
      $$("[data-auth-cta]").forEach((a) => {
        a.textContent = t(u ? "svc_cta_in" : "svc_cta");
        a.setAttribute("href", u ? "account.html" : "#");
        if (u) a.removeAttribute("data-login");
        else a.setAttribute("data-login", "register");
      });
    });
  }

  // #region.js
  function initRegion() {
    const params = new URLSearchParams(location.search);
    const r = regionById[params.get("r")] || REGIONS[0];
    html.dataset.region = r.id;
    document.body.dataset.theme = r.theme;
    document.title = t("title_region", { name: L(r.name) });
    const meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", L(r.lead));
    const places = PLACES.filter((p) => p.region === r.id);
    const name = L(r.name);
    const film = r.film || (r.extras && r.extras.film ? { id: r.extras.film, poster: r.extras.poster } : null);
    const root = $("#region-root");
    const month = Number(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Riyadh", month: "numeric" }).format(new Date()));
    const maxT = 46;
    root.innerHTML = `
      <section class="rhero theme-${r.theme}" id="rhero" aria-labelledby="rhero-title">
        <div class="rhero-media"><img class="live-img" src="${imgUrl(r.hero, 1280)}" data-fallback="${esc(imgFallback(r.hero, 1280))}" alt="${esc(HERO_PLACE[r.id] ? L(byId[HERO_PLACE[r.id]].alt) : L(r.tagline))}" fetchpriority="high"><div class="live-shade"></div></div>
        <span class="rhero-ornament" aria-hidden="true"></span>
        <div class="wrap rhero-layout">
          <div class="rhero-copy">
            <p class="rhero-prov">${esc(L(r.province))}</p>
            <h1 id="rhero-title">${esc(name)}</h1>
            <p class="rhero-tagline">${esc(L(r.tagline))}</p>
            <p class="rhero-lead">${esc(L(r.lead))}</p>
            <div class="hero-actions">
              <a class="btn btn-gold" href="#places">${esc(t("region_explore"))}</a>
              <a class="btn btn-ghost" href="planner.html?region=${r.id}">${esc(t("region_plan", { name }))}</a>
            </div>
          </div>
          <aside class="sky-panel" aria-label="${esc(t("sky_time_in", { name }))}">${skyPanelHTML()}</aside>
        </div>
      </section>

      <section class="band band-r1 r-steps" aria-labelledby="r-intro-title">
        <div class="wrap intro-grid">
          <div class="intro-text">
            <h2 id="r-intro-title">${esc(t("region_intro_title", { name }))}</h2>
            ${r.intro.map((p) => `<p>${esc(L(p))}</p>`).join("")}
          </div>
          <ul class="facts">${r.facts.map((f) => `<li><strong ${f.year ? "" : `data-count="${f.v}"`} data-prefix="${f.prefix || ""}" data-suffix="${f.suffix || ""}">${f.prefix || ""}${f.year ? f.v : num(f.v, f.v % 1 ? 1 : 0)}${f.suffix || ""}</strong><span>${esc(L(f.label))}</span></li>`).join("")}</ul>
        </div>
      </section>

      ${r.timeline ? `<section class="band band-r2 r-steps" aria-labelledby="r-tl-title">
        <div class="wrap">
          <h2 id="r-tl-title">${esc(t("region_timeline_title", { name }))}</h2>
          <ol class="timeline" style="--n:${r.timeline.length}">${r.timeline.map(([when, title, text]) => `<li><span class="tl-when">${esc(L(when))}</span><h3>${esc(L(title))}</h3><p>${esc(L(text))}</p></li>`).join("")}</ol>
        </div>
      </section>` : ""}

      <section class="band band-ink" id="places" aria-labelledby="r-places-title">
        <div class="wrap">
          <div class="section-head"><h2 id="r-places-title">${esc(t("region_places_title", { name }))}</h2><a class="link-more" href="places.html?r=${r.id}">${esc(t("all_places"))}</a></div>
          <div class="explorer">
            <figure class="map-card"><div class="map" id="map" role="region" aria-label="${esc(t("region_map_title", { name }))}"></div><figcaption>${esc(t("map_note"))}</figcaption></figure>
            <article class="detail" id="detail" aria-live="polite"></article>
          </div>
          <ul class="place-grid r-grid">${places.map((p) => placeCard(p)).join("")}</ul>
        </div>
      </section>

      <section class="band band-night obs" id="sky" aria-labelledby="obs-title">
        <div class="wrap">
          <div class="obs-head">
            <h2 id="obs-title">${esc(t("obs_title", { name }))}</h2>
            <p class="obs-when" data-obs-when></p>
          </div>
          <div class="obs-stage" id="obs-stage">
            <div class="obs-tools">
              <button type="button" class="obs-btn" data-obs="left" aria-label="${esc(t("obs_turn_left"))}">‹</button>
              <span class="obs-facing" data-obs-facing></span>
              <button type="button" class="obs-btn" data-obs="right" aria-label="${esc(t("obs_turn_right"))}">›</button>
            </div>
          </div>
        </div>
      </section>

      <section class="band band-r1 r-steps" aria-labelledby="r-climate-title">
        <div class="wrap climate-grid">
          <div class="climate-text">
            <h2 id="r-climate-title">${esc(t("region_climate_title", { name }))}</h2>
            <p class="best"><span>${esc(t("region_best"))}</span><b>${esc(L(r.season))}</b></p>
            <h3>${esc(t("region_tips_title"))}</h3>
            <ul class="r-tips">${r.tips.map((tip) => `<li>${esc(L(tip))}</li>`).join("")}</ul>
          </div>
          <figure class="climate-chart">
            <div class="bars">${r.climate.hi.map((hi, i) => `<div class="bar-col${i + 1 === month ? " is-current" : ""}"><span class="cbar cbar-hi" style="--h:${((hi / maxT) * 100).toFixed(1)}"><em>${hi}°</em></span><span class="cbar cbar-lo" style="--h:${((r.climate.lo[i] / maxT) * 100).toFixed(1)}"><em>${r.climate.lo[i]}°</em></span><span class="bar-m">${esc(t(`m${i + 1}`))}</span></div>`).join("")}</div>
            <figcaption><span class="key key-hi">${esc(t("hi"))}</span><span class="key key-lo">${esc(t("lo"))}</span><span>${esc(t("region_climate_note"))}</span></figcaption>
          </figure>
        </div>
      </section>

      ${film ? `<section class="band band-deep" aria-labelledby="film-title">
        <div class="wrap film-grid">
          <div class="film-player"><button class="film-facade" type="button" id="film-play" data-video="${film.id}">${imgTag(film.poster, "", 960, 'loading="lazy"')}<span class="play-icon" aria-hidden="true"></span><span class="film-caption">${esc(t(film.title ? "film_play_clip" : "film_play"))}</span></button></div>
          <div class="film-text">
            <h2 id="film-title">${esc(film.title ? L(film.title) : t("film_title"))}</h2>
            <p>${film.text ? esc(L(film.text)) : t("film_text")}</p>
            <p><a class="link-ext" href="https://www.youtube.com/watch?v=${film.id}" target="_blank" rel="noopener">${esc(t(film.title ? "film_open_clip" : "film_open"))}</a></p>
            ${r.extras && r.extras.sound ? `<div class="sound-card">
              <button class="sound-btn" type="button" id="sound-toggle" aria-pressed="false"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="sound-label">${esc(t("sound_on"))}</span></button>
              <p>${esc(t("sound_text"))}</p>
            </div>` : ""}
          </div>
        </div>
      </section>` : ""}

      <section class="band band-ink" aria-labelledby="r-other-title">
        <div class="wrap">
          <h2 id="r-other-title">${esc(t("region_other"))}</h2>
          <div class="other-regions">${REGIONS.filter((x) => x.id !== r.id).map((x) => `<a class="mini-region theme-${x.theme}" href="region.html?r=${x.id}" style="--c:${COLORS[x.id]}">${imgTag(x.card, "", 500, 'loading="lazy"')}<span><b>${esc(L(x.name))}</b><small>${esc(L(x.tagline))}</small></span></a>`).join("")}</div>
        </div>
      </section>`;

    const heroMedia = $(".rhero-media", root);
    const heroImg = $("img", heroMedia);
    const panel = $(".sky-panel", root);
    const startScene = () => {
      const scene = new LiveScene(heroMedia, { lat: r.lat, lon: r.lon, region: r.id, mode: "hero" });
      skyPanel(panel, scene, () => name);
    };
    if (heroImg.complete && heroImg.naturalWidth) startScene();
    else {
      heroImg.addEventListener("load", startScene, { once: true });
      heroImg.addEventListener("error", () => setTimeout(() => !heroMedia.classList.contains("live") && startScene(), 1500), { once: true });
    }
    const explorer = createExplorer({ mapEl: $("#map"), detailEl: $("#detail"), places, initial: places[0].id });
    $$(".place-open", root).forEach((btn) => btn.addEventListener("click", () => explorer.select(btn.dataset.open, { scroll: true })));
    initObservatory(r);
    initMedia();
    initCounters(root);
    if (location.hash && $(location.hash, root)) setTimeout(() => $(location.hash, root).scrollIntoView(), 50);
  }

  function initObservatory(r) {
    const stage = $("#obs-stage");
    if (!stage) return;
    const scene = new LiveScene(stage, { lat: r.lat, lon: r.lon, region: r.id, mode: "observatory" });
    const sky = scene.sky;
    const when = $("[data-obs-when]");
    const facing = $("[data-obs-facing]", stage);
    const fmt = new Intl.DateTimeFormat(locale, { timeZone: "Asia/Riyadh", hour: "numeric", minute: "2-digit", hour12: true });
    let tonight = null;
    const sync = () => {
      const A = KIT.Astro;
      const jd = A.jd(Date.now());
      const b = A.bodies(jd);
      const [alt] = A.horizontal(b.sun.ra, b.sun.dec, A.lst(jd, r.lon), r.lat);
      const want = alt > -12;
      if (want !== tonight) {
        tonight = want;
        sky.showTonight(want);
        Loop.kick();
      }
    };
    sync();
    setInterval(sync, 60000);
    let last = 0;
    sky.onState = (st) => {
      const now = performance.now();
      if (now - last < 1000) return;
      last = now;
      if (when) when.textContent = t(tonight ? "obs_tonight_at" : "obs_now_at", { t: fmt.format(new Date(st.now)) });
      if (facing) facing.textContent = t("obs_dir", { d: bearing(sky.heading) });
    };
    stage.addEventListener("click", (e) => {
      const b = e.target.closest("[data-obs]");
      if (!b) return;
      sky.setHeading(sky.heading + (b.dataset.obs === "left" ? -30 : 30));
      last = 0;
      Loop.kick();
    });
    let drag = null;
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".obs-tools")) return;
      drag = { x: e.clientX, h: sky.heading };
    });
    window.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) < 3) return;
      sky.setHeading(drag.h - (dx / sky.scale) * (180 / Math.PI));
      last = 0;
      Loop.kick();
    });
    const end = () => (drag = null);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  function initMedia() {
    const audio = $("#desert-audio");
    const soundBtn = $("#sound-toggle");
    if (audio && soundBtn) {
      const label = $(".sound-label", soundBtn);
      audio.volume = 0.55;
      const sync = () => {
        const on = !audio.paused;
        soundBtn.setAttribute("aria-pressed", String(on));
        label.textContent = t(on ? "sound_off" : "sound_on");
      };
      soundBtn.addEventListener("click", () => {
        if (audio.paused) audio.play().catch(() => toast(t("sound_blocked")));
        else audio.pause();
      });
      audio.addEventListener("play", sync);
      audio.addEventListener("pause", sync);
    }
    const facade = $("#film-play");
    if (facade)
      facade.addEventListener("click", () => {
        const frame = document.createElement("iframe");
        frame.src = `https://www.youtube-nocookie.com/embed/${facade.dataset.video}?autoplay=1&rel=0`;
        frame.title = ($("#film-title") || {}).textContent || t("film_title");
        frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        frame.allowFullscreen = true;
        facade.replaceWith(frame);
        if (audio && !audio.paused) audio.pause();
      });
  }

  // #places.js
  function initPlaces() {
    const mapEl = $("#map");
    const detailEl = $("#detail");
    if (!mapEl || !detailEl) return;
    const grid = $("#place-grid");
    const regionChips = $("#region-chips");
    const search = $("#place-search");
    const empty = $("#no-results");
    const countEl = $("#result-count");
    const params = new URLSearchParams(location.search);
    let region = regionById[params.get("r")] ? params.get("r") : "all";
    let cat = "all";
    regionChips.innerHTML = [`<button class="chip" type="button" data-region="all" aria-pressed="${region === "all"}">${esc(t("all_regions"))}</button>`].concat(REGIONS.map((r) => `<button class="chip chip-region" type="button" data-region="${r.id}" aria-pressed="${region === r.id}" style="--c:${COLORS[r.id]}">${esc(L(r.name))}</button>`)).join("");
    grid.innerHTML = PLACES.map((p) => placeCard(p, { region: true })).join("");
    const first = region !== "all" ? PLACES.find((p) => p.region === region).id : "hegra";
    const explorer = createExplorer({ mapEl, detailEl, places: PLACES, initial: first });
    $$(".place-open", grid).forEach((btn) => btn.addEventListener("click", () => explorer.select(btn.dataset.open, { scroll: true })));
    const apply = (fit) => {
      const q = normalize(search.value || "");
      const ids = new Set();
      $$(".place-card", grid).forEach((card) => {
        const p = byId[card.dataset.id];
        const ok = (region === "all" || p.region === region) && (cat === "all" || p.cat === cat) && (!q || normalize(`${p.name.join(" ")} ${p.text.join(" ")} ${regionById[p.region].name.join(" ")}`).includes(q));
        card.hidden = !ok;
        if (ok) ids.add(p.id);
      });
      explorer.map.filter(ids);
      if (fit) explorer.map.fit(ids.size ? ids : null);
      empty.hidden = ids.size > 0;
      countEl.textContent = placesText(ids.size);
    };
    regionChips.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-region]");
      if (!chip) return;
      region = chip.dataset.region;
      $$("[data-region]", regionChips).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      apply(true);
      if (history.replaceState) history.replaceState(null, "", region === "all" ? location.pathname + location.hash : `?r=${region}${location.hash}`);
    });
    $$(".chip[data-filter]").forEach((chip) =>
      chip.addEventListener("click", () => {
        cat = chip.dataset.filter;
        $$(".chip[data-filter]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        apply(false);
      })
    );
    search.addEventListener("input", () => apply(false));
    apply(region !== "all");
  }

  // #planner.js
  function initPlanner() {
    const board = $("#board");
    const pool = $("#pool");
    if (!board || !pool) return;
    const nameInput = $("#trip-name");
    const dateInput = $("#trip-date");
    const dayCount = $("#day-count");
    const poolRegion = $("#pool-region");
    const autoRegion = $("#auto-region");
    const autoDays = $("#auto-days");
    const savedList = $("#saved-list");
    const savedEmpty = $("#saved-empty");
    const MAX_DAYS = 10;
    const params = new URLSearchParams(location.search);
    const options = REGIONS.map((r) => `<option value="${r.id}">${esc(L(r.name))}</option>`).join("");
    poolRegion.innerHTML = `<option value="all">${esc(t("all_regions"))}</option>${options}`;
    autoRegion.innerHTML = options;
    const blank = () => ({ id: null, name: t("trip_default"), start: "", days: [[], []], active: 0 });
    let state = Object.assign(blank(), store.get("guide-draft", {}));
    const sanitize = () => {
      state.days = Array.isArray(state.days) && state.days.length ? state.days.slice(0, MAX_DAYS).map((d) => (Array.isArray(d) ? d.filter((id) => byId[id]) : [])) : [[], []];
      state.active = Math.min(state.active || 0, state.days.length - 1);
    };
    sanitize();
    let filter = regionById[params.get("region")] ? params.get("region") : store.get("guide-pool", "all");
    if (filter !== "all" && !regionById[filter]) filter = "all";
    poolRegion.value = filter;
    if (regionById[params.get("region")]) autoRegion.value = params.get("region");
    const persist = () => store.set("guide-draft", state);
    const used = () => new Set(state.days.flat());
    const dayHours = (d) => d.reduce((s, id) => s + byId[id].hours, 0);
    const dayCost = (d) => d.reduce((s, id) => s + (byId[id].cost || 0), 0);
    const costOpen = (d) => d.some((id) => byId[id].cost == null);
    const costText = (d) => (costOpen(d) ? (dayCost(d) ? `${num(dayCost(d))}+` : "—") : num(dayCost(d)));

    const place = (id, day, index) => {
      state.days = state.days.map((d) => d.filter((x) => x !== id));
      const list = state.days[day];
      list.splice(index === undefined || index > list.length ? list.length : index, 0, id);
      render();
    };
    const renderPool = () => {
      const inTrip = used();
      const list = PLACES.filter((p) => filter === "all" || p.region === filter);
      pool.innerHTML = list
        .map((p) => `<li class="pool-item${inTrip.has(p.id) ? " in-trip" : ""}" draggable="true" data-id="${p.id}" style="--c:${COLORS[p.region]}">
          ${imgTag(p.img, "", 330, 'loading="lazy"')}
          <span class="item-text"><span class="item-name">${esc(L(p.name))}</span><span class="item-meta">${esc(L(regionById[p.region].name))} · ${esc(hoursText(p.hours))}</span></span>
          <button type="button" class="icon-btn" data-add="${p.id}" aria-label="${esc(t("add_to_day", { name: L(p.name), n: state.active + 1 }))}">+</button>
        </li>`)
        .join("");
    };
    const renderBoard = () => {
      board.innerHTML = state.days
        .map((d, i) => {
          const hrs = dayHours(d);
          const km = pathKm(d);
          return `<section class="day${i === state.active ? " is-active" : ""}" data-day="${i}" aria-label="${esc(t("day_n", { n: i + 1 }))}">
            <div class="day-head">
              <button type="button" class="day-title" data-day-select="${i}" aria-pressed="${i === state.active}">${esc(t("day_n", { n: i + 1 }))}</button>
              <span class="day-stats"><span>${esc(t("hours_short", { n: num(hrs, 1) }))}</span><span${costOpen(d) ? ` title="${esc(t("cost_open"))}"` : ""}>${costText(d)} ${esc(t("sar"))}</span><span data-day-km="${i}"${km ? ` title="${esc(t("approx_line"))}"` : " hidden"}>≈ ${kmText(km)} ${esc(t("km"))}</span></span>
            </div>
            <ol class="day-list" data-day="${i}">${d
              .map(
                (id, j) => `<li class="trip-item" draggable="true" data-id="${id}" style="--c:${COLORS[byId[id].region]}">
                  <span class="order">${j + 1}</span>
                  <span class="item-text"><span class="item-name">${esc(L(byId[id].name))}</span><span class="item-meta">${esc(L(regionById[byId[id].region].name))} · ${esc(hoursText(byId[id].hours))}</span></span>
                  <button type="button" class="icon-btn" data-remove="${id}" aria-label="${esc(t("remove_item", { name: L(byId[id].name) }))}">×</button>
                </li>`
              )
              .join("")}</ol>
            ${d.length ? "" : `<p class="day-empty">${esc(t("day_empty"))}</p>`}
            ${hrs > 8 ? `<p class="warn">${esc(t("day_busy"))}</p>` : ""}
            ${km > 250 ? `<p class="warn">${esc(t("day_far", { km: num(km) }))}</p>` : ""}
          </section>`;
        })
        .join("");
    };
    let roadToken = 0;
    let roadKm = [];
    const paintRoads = () => {
      roadKm.forEach((r, i) => {
        const el = $(`[data-day-km="${i}"]`, board);
        if (!el || !r || !r.km) return;
        el.hidden = false;
        el.textContent = r.road ? `${kmText(r.km)} ${t("km")} · ${durText(r.minutes)}` : `≈ ${kmText(r.km)} ${t("km")}`;
        if (r.road) el.removeAttribute("title");
        else el.title = t("approx_line");
      });
      const done = roadKm.length === state.days.length && roadKm.every(Boolean);
      if (!done) return;
      const total = roadKm.reduce((s, r) => s + r.km, 0);
      $("#sum-km").textContent = roadKm.every((r) => r.road) ? num(Math.round(total)) : `≈ ${num(Math.round(total))}`;
    };
    const updateRoads = () => {
      const token = ++roadToken;
      roadKm = state.days.map((d) => (d.length < 2 ? { km: 0, minutes: 0, road: true } : null));
      state.days.forEach((d, i) => {
        if (d.length < 2) return;
        Routes.get(d.map((id) => byId[id])).then((r) => {
          if (token !== roadToken) return;
          roadKm[i] = r;
          paintRoads();
        });
      });
      paintRoads();
    };
    const currentKm = () => (roadKm.length === state.days.length && roadKm.every(Boolean) ? roadKm.reduce((s, r) => s + r.km, 0) : state.days.reduce((s, d) => s + pathKm(d), 0));
    const renderSummary = () => {
      const all = state.days.flat();
      $("#sum-places").textContent = num(all.length);
      $("#sum-hours").textContent = num(state.days.reduce((s, d) => s + dayHours(d), 0), 1);
      $("#sum-cost").textContent = costText(state.days.flat());
      $("#sum-cost").title = costOpen(state.days.flat()) ? t("cost_open") : "";
      $("#sum-km").textContent = `≈ ${num(state.days.reduce((s, d) => s + pathKm(d), 0))}`;
      updateRoads();
      dayCount.textContent = state.days.length;
      $("#day-minus").disabled = state.days.length <= 1;
      $("#day-plus").disabled = state.days.length >= MAX_DAYS;
    };
    const render = () => {
      renderPool();
      renderBoard();
      renderSummary();
      if (nameInput.value !== state.name) nameInput.value = state.name;
      if (dateInput.value !== (state.start || "")) dateInput.value = state.start || "";
      persist();
    };
    let tripsCache = [];
    const renderSaved = async () => {
      if (!Auth.user) {
        savedList.innerHTML = "";
        savedEmpty.hidden = false;
        savedEmpty.innerHTML = `${esc(t("saved_login"))} <a href="#" data-login>${esc(t("login"))}</a>`;
        return;
      }
      try {
        tripsCache = (await API.call("GET", "trips")).trips;
      } catch {
        tripsCache = [];
      }
      savedEmpty.hidden = tripsCache.length > 0;
      savedEmpty.textContent = t("saved_empty");
      savedList.innerHTML = tripsCache
        .map((tr) => {
          const count = tr.days.flat().length;
          const regs = tripRegions(tr.days);
          return `<li class="saved-item${tr.id === state.id ? " is-current" : ""}">
            <b>${esc(tr.name)}</b>
            <span class="saved-regions">${regs.map((id) => `<i style="--c:${COLORS[id]}">${esc(L(regionById[id].name))}</i>`).join("")}</span>
            <span>${esc(t("trip_meta", { d: daysText(tr.days.length), p: placesText(count) }))}</span>
            <span>${tr.start ? esc(dateText(`${tr.start}T12:00:00`)) + " · " : ""}${esc(t(tr.status === "done" ? "status_done" : "status_planned"))}</span>
            <span class="row">
              <button type="button" class="btn btn-ghost btn-sm" data-open="${tr.id}">${esc(t("open"))}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-delete="${tr.id}">${esc(t("delete"))}</button>
            </span>
          </li>`;
        })
        .join("");
    };
    Auth.on(() => renderSaved());

    pool.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      place(btn.dataset.add, state.active);
      toast(t("t_added_day", { name: L(byId[btn.dataset.add].name), n: state.active + 1 }));
    });
    board.addEventListener("click", (e) => {
      const remove = e.target.closest("[data-remove]");
      if (remove) {
        state.days = state.days.map((d) => d.filter((x) => x !== remove.dataset.remove));
        render();
        return;
      }
      const sel = e.target.closest("[data-day-select]");
      if (sel) {
        state.active = Number(sel.dataset.daySelect);
        render();
      }
    });
    poolRegion.addEventListener("change", () => {
      filter = poolRegion.value;
      store.set("guide-pool", filter);
      renderPool();
    });

    let dragId = null;
    document.addEventListener("dragstart", (e) => {
      const item = e.target.closest && e.target.closest(".pool-item, .trip-item");
      if (!item) return;
      dragId = item.dataset.id;
      item.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", dragId);
    });
    document.addEventListener("dragend", (e) => {
      const item = e.target.closest && e.target.closest(".pool-item, .trip-item");
      if (item) item.classList.remove("dragging");
      $$(".day.is-over").forEach((d) => d.classList.remove("is-over"));
      dragId = null;
    });
    const indexAt = (list, y) => {
      const items = $$(".trip-item:not(.dragging)", list);
      const i = items.findIndex((el) => {
        const r = el.getBoundingClientRect();
        return y < r.top + r.height / 2;
      });
      return i === -1 ? items.length : i;
    };
    board.addEventListener("dragover", (e) => {
      const day = e.target.closest(".day");
      if (!day || !dragId) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      $$(".day.is-over").forEach((d) => d !== day && d.classList.remove("is-over"));
      day.classList.add("is-over");
    });
    board.addEventListener("dragleave", (e) => {
      const day = e.target.closest(".day");
      if (day && !day.contains(e.relatedTarget)) day.classList.remove("is-over");
    });
    board.addEventListener("drop", (e) => {
      const day = e.target.closest(".day");
      if (!day) return;
      e.preventDefault();
      const id = dragId || e.dataTransfer.getData("text/plain");
      if (!byId[id]) return;
      const d = Number(day.dataset.day);
      const others = state.days[d].filter((x) => x !== id);
      const idx = Math.min(indexAt($(".day-list", day), e.clientY), others.length);
      state.days = state.days.map((x) => x.filter((y) => y !== id));
      state.days[d].splice(idx, 0, id);
      state.active = d;
      render();
    });

    $("#day-plus").addEventListener("click", () => {
      if (state.days.length >= MAX_DAYS) return;
      state.days.push([]);
      state.active = state.days.length - 1;
      render();
    });
    $("#day-minus").addEventListener("click", () => {
      if (state.days.length <= 1) return;
      const last = state.days.pop();
      state.days[state.days.length - 1].push(...last);
      state.active = Math.min(state.active, state.days.length - 1);
      render();
      if (last.length) toast(t("t_moved"));
    });
    nameInput.addEventListener("input", () => {
      state.name = nameInput.value;
      persist();
    });
    dateInput.addEventListener("change", () => {
      state.start = dateInput.value;
      persist();
    });

    const autoPlan = (rid, n) => {
      let room = 9 * n;
      const keep = new Set();
      const list = PLACES.filter((p) => p.region === rid && !p.far).filter((p) => (p.hours <= room && (!p.part || keep.has(p.part)) ? ((room -= p.hours), keep.add(p.id), true) : false));
      const center = regionById[rid];
      const order = [];
      let cur = list.slice().sort((a, b) => distanceKm(center, a) - distanceKm(center, b))[0];
      const left = new Set(list.map((p) => p.id));
      while (cur) {
        order.push(cur.id);
        left.delete(cur.id);
        const from = cur;
        cur = Array.from(left).map((id) => byId[id]).sort((a, b) => distanceKm(from, a) - distanceKm(from, b))[0];
      }
      const total = order.reduce((s, id) => s + byId[id].hours, 0);
      const per = Math.max(total / n, 2.5);
      const days = Array.from({ length: n }, () => []);
      let d = 0;
      let acc = 0;
      order.forEach((id) => {
        if (acc >= per - 0.5 && d < n - 1 && days[d].length) {
          d += 1;
          acc = 0;
        }
        if (dayHours(days[d]) + byId[id].hours > 9 && d === n - 1) return;
        days[d].push(id);
        acc += byId[id].hours;
      });
      return days;
    };
    $("#auto-go").addEventListener("click", () => {
      const rid = autoRegion.value;
      const n = Math.max(1, Math.min(MAX_DAYS, Number(autoDays.value) || 2));
      state.days = autoPlan(rid, n);
      const placed = new Set(state.days.flat());
      const skipped = PLACES.filter((p) => p.region === rid && !p.far && !placed.has(p.id));
      state.active = 0;
      state.name = `${t("trip_default")} — ${L(regionById[rid].name)}`;
      filter = rid;
      poolRegion.value = rid;
      render();
      toast(skipped.length ? t("auto_skip", { names: skipped.map((p) => L(p.name)).join(isEn ? ", " : "، ") }) : t("auto_done", { n, name: L(regionById[rid].name) }));
    });
    $("#new-trip").addEventListener("click", () => {
      state = blank();
      render();
      nameInput.focus();
      toast(t("t_new"));
      renderSaved();
    });
    $("#save-trip").addEventListener("click", () => {
      const name = (state.name || "").trim();
      if (!name) {
        toast(t("t_need_name"));
        nameInput.focus();
        return;
      }
      if (!state.days.flat().length) {
        toast(t("t_need_place"));
        return;
      }
      requireLogin(async () => {
        try {
          const payload = { name, days: state.days, start: state.start || "", km: Math.round(currentKm() * 10) / 10 };
          let r;
          if (state.id) {
            try {
              r = await API.call("PUT", `trips/${state.id}`, payload);
            } catch (ex) {
              if (ex.status !== 404) throw ex;
              r = await API.call("POST", "trips", payload);
            }
          } else r = await API.call("POST", "trips", payload);
          state.id = r.trip.id;
          persist();
          toast(t("t_saved"));
          renderSaved();
        } catch (ex) {
          toast(errorText(ex));
        }
      });
    });
    $("#share-trip").addEventListener("click", async () => {
      if (!state.days.flat().length) {
        toast(t("t_empty"));
        return;
      }
      const url = `${location.origin}${location.pathname}#plan=${state.days.map((d) => d.join(",")).join(";")}&name=${encodeURIComponent(state.name || "")}`;
      try {
        await navigator.clipboard.writeText(url);
        toast(t("t_link"));
      } catch {
        window.prompt(t("share_trip"), url);
      }
    });
    const pendingDelete = new Set();
    savedList.addEventListener("click", async (e) => {
      const open = e.target.closest("[data-open]");
      const del = e.target.closest("[data-delete]");
      if (open) {
        const tr = tripsCache.find((x) => String(x.id) === open.dataset.open);
        if (!tr) return;
        state = { id: tr.id, name: tr.name, start: tr.start || "", days: tr.days, active: 0 };
        sanitize();
        render();
        renderSaved();
        board.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        toast(t("t_opened", { name: tr.name }));
      }
      if (del) {
        const key = del.dataset.delete;
        if (!pendingDelete.has(key)) {
          pendingDelete.add(key);
          del.textContent = t("confirm_delete");
          setTimeout(() => {
            pendingDelete.delete(key);
            if (del.isConnected) del.textContent = t("delete");
          }, 3000);
          return;
        }
        pendingDelete.delete(key);
        try {
          await API.call("DELETE", `trips/${key}`);
          if (String(state.id) === key) state.id = null;
          persist();
          renderSaved();
          toast(t("t_deleted"));
        } catch (ex) {
          toast(errorText(ex));
        }
      }
    });

    $("#export-trip").addEventListener("click", async () => {
      if (!state.days.flat().length) {
        toast(t("t_empty"));
        return;
      }
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const w = 1080;
      const lineH = 64;
      const rows = state.days.reduce((s, d) => s + Math.max(d.length, 1) + 1.6, 0);
      const h = Math.max(1080, Math.round(420 + rows * lineH + 160));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d");
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2a140c");
      g.addColorStop(0.45, "#160f0c");
      g.addColorStop(1, "#0c0907");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(217,165,91,0.12)";
      ctx.beginPath();
      ctx.arc(isEn ? w * 0.8 : w * 0.2, 150, 110, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d9a55b";
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 300);
        [[0, 288], [6, 288], [6, 276], [12, 276], [12, 264], [18, 264], [18, 252], [30, 252], [30, 264], [36, 264], [36, 276], [42, 276], [42, 288], [48, 288], [48, 300]].forEach(([dx, y]) => ctx.lineTo(x + dx, y));
        ctx.closePath();
        ctx.fill();
      }
      const start = isEn ? 80 : w - 80;
      const end = isEn ? w - 80 : 80;
      const align = isEn ? "left" : "right";
      const alignEnd = isEn ? "right" : "left";
      ctx.direction = isEn ? "ltr" : "rtl";
      ctx.textAlign = align;
      ctx.fillStyle = "#f0c987";
      ctx.font = '500 34px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      ctx.fillText(t("brand"), start, 110);
      ctx.fillStyle = "#f3e7d6";
      ctx.font = '700 66px "Reem Kufi", Tahoma, sans-serif';
      ctx.fillText((state.name || "").trim() || t("trip_default"), start, 200);
      let y = 390;
      state.days.forEach((d, i) => {
        ctx.fillStyle = "#f0c987";
        ctx.font = '600 44px "Reem Kufi", Tahoma, sans-serif';
        ctx.fillText(t("day_n", { n: i + 1 }), start, y);
        ctx.textAlign = alignEnd;
        ctx.fillStyle = "#b5a08a";
        ctx.font = '400 28px "IBM Plex Sans Arabic", Tahoma, sans-serif';
        ctx.fillText(`${t("hours_short", { n: num(dayHours(d), 1) })} · ${num(dayCost(d))} ${t("sar")}`, end, y);
        ctx.textAlign = align;
        y += lineH;
        if (!d.length) {
          ctx.fillStyle = "#b5a08a";
          ctx.font = '400 32px "IBM Plex Sans Arabic", Tahoma, sans-serif';
          ctx.fillText(t("free_day"), isEn ? start + 30 : start - 30, y);
          y += lineH;
        }
        d.forEach((id) => {
          ctx.fillStyle = COLORS[byId[id].region];
          ctx.beginPath();
          ctx.arc(isEn ? start + 16 : start - 16, y - 12, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#f3e7d6";
          ctx.font = '500 36px "IBM Plex Sans Arabic", Tahoma, sans-serif';
          ctx.fillText(`${L(byId[id].name)}`, isEn ? start + 44 : start - 44, y);
          y += lineH;
        });
        y += lineH * 0.6;
      });
      ctx.strokeStyle = "rgba(243,231,214,0.18)";
      ctx.beginPath();
      ctx.moveTo(80, h - 120);
      ctx.lineTo(w - 80, h - 120);
      ctx.stroke();
      ctx.fillStyle = "#b5a08a";
      ctx.font = '400 28px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      ctx.fillText(t("export_sum", { p: state.days.flat().length, h: num(state.days.reduce((s, d) => s + dayHours(d), 0), 1), c: num(state.days.reduce((s, d) => s + dayCost(d), 0)) }), start, h - 70);
      c.toBlob((blob) => {
        if (!blob) {
          toast(t("t_export_fail"));
          return;
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${((state.name || "").trim() || "saudi-trip").replace(/[\\/:*?"<>|]/g, "")}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        toast(t("t_exported"));
      }, "image/png");
    });

    const hash = location.hash.match(/plan=([^&]*)(?:&name=(.*))?/);
    if (hash) {
      const days = hash[1].split(";").map((d) => d.split(",").filter((id) => byId[id])).slice(0, MAX_DAYS);
      if (days.flat().length) {
        state = { ...blank(), days, name: hash[2] ? decodeURIComponent(hash[2]) : t("trip_default") };
        sanitize();
        toast(t("t_link_loaded"));
      }
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
    }
    const pending = store.get("guide-pending", []).filter((id) => byId[id]);
    if (pending.length) {
      pending.forEach((id) => place(id, state.active));
      store.remove("guide-pending");
      toast(pending.length === 1 ? t("t_added_day", { name: L(byId[pending[0]].name), n: state.active + 1 }) : t("t_pending", { n: pending.length }));
    }
    render();
    const wanted = params.get("trip");
    Auth.load().then(async () => {
      await renderSaved();
      if (wanted && Auth.user) {
        const tr = tripsCache.find((x) => String(x.id) === wanted);
        if (tr) {
          state = { id: tr.id, name: tr.name, start: tr.start || "", days: tr.days, active: 0 };
          sanitize();
          render();
          renderSaved();
        }
      }
    });
  }

  // #tips.js
  function initTips() {
    const select = $("#climate-region");
    const body = $("#climate-body");
    if (select && body) {
      const month = Number(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Riyadh", month: "numeric" }).format(new Date()));
      select.innerHTML = REGIONS.map((r) => `<option value="${r.id}">${esc(L(r.name))}</option>`).join("");
      select.value = store.get("guide-climate", "alula");
      const rate = (hi, lo) => {
        if (hi >= 40) return ["hot", t("rate_vhot")];
        if (hi >= 35) return ["hot", t("rate_hot")];
        if (lo <= 6) return ["ok", t("rate_cold")];
        if (hi >= 31) return ["ok", t("rate_ok")];
        return ["good", t("rate_good")];
      };
      const draw = () => {
        const r = regionById[select.value] || REGIONS[0];
        store.set("guide-climate", r.id);
        $("#climate-caption").textContent = t("climate_caption", { name: L(r.name) });
        body.innerHTML = r.climate.hi
          .map((hi, i) => {
            const lo = r.climate.lo[i];
            const [cls, label] = rate(hi, lo);
            return `<tr class="${i + 1 === month ? "is-current" : ""}"><th scope="row" data-now="${esc(t("month_now"))}">${esc(t(`m${i + 1}`))}</th><td><span class="temp-bar" style="--v:${hi}"></span>${hi}°</td><td>${lo}°</td><td><span class="rate ${cls}">${esc(label)}</span></td></tr>`;
          })
          .join("");
      };
      select.addEventListener("change", draw);
      draw();
    }
    $$(".acc-btn").forEach((btn) =>
      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        $(`#${btn.getAttribute("aria-controls")}`).hidden = open;
      })
    );
    const checklist = $("#checklist");
    if (checklist) {
      const boxes = $$("input[type=checkbox]", checklist);
      const bar = $("#pack-bar");
      const text = $("#pack-text");
      const progress = $("#pack-progress");
      const saved = new Set(store.get("guide-pack", []));
      boxes.forEach((b) => (b.checked = saved.has(b.value)));
      const update = () => {
        const done = boxes.filter((b) => b.checked);
        store.set("guide-pack", done.map((b) => b.value));
        bar.style.width = `${(done.length / boxes.length) * 100}%`;
        progress.setAttribute("aria-valuenow", done.length);
        text.textContent = done.length === boxes.length ? t("pack_done") : t("pack_progress", { d: done.length, t: boxes.length });
      };
      checklist.addEventListener("change", update);
      $("#pack-reset").addEventListener("click", () => {
        boxes.forEach((b) => (b.checked = false));
        update();
      });
      update();
    }
    const factText = $("#fact-text");
    const next = $("#next-fact");
    if (factText && next) {
      let i = 0;
      next.addEventListener("click", () => {
        i = (i % 8) + 1;
        factText.classList.add("is-fading");
        setTimeout(() => {
          factText.textContent = t(`fact_${i}`);
          factText.classList.remove("is-fading");
        }, reduceMotion ? 0 : 280);
      });
    }
  }

  // #contact.js
  function initContact() {
    const form = $("#contact-form");
    if (form) {
      const fields = { name: $("#c-name"), email: $("#c-email"), message: $("#c-message") };
      const sentBox = $("#sent-box");
      const sentList = $("#sent-list");
      const rules = {
        name: (v) => (v.trim().length < 2 ? t("err_name") : ""),
        email: (v) => (!v.trim() ? t("err_email_empty") : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : t("err_email_bad")),
        message: (v) => (v.trim().length < 2 ? t("err_message") : "")
      };
      const check = (key) => {
        const input = fields[key];
        const msg = rules[key](input.value);
        $(`#${input.id}-error`).textContent = msg;
        input.closest(".field").classList.toggle("is-invalid", Boolean(msg));
        input.setAttribute("aria-invalid", String(Boolean(msg)));
        return !msg;
      };
      Object.keys(fields).forEach((key) => {
        fields[key].addEventListener("input", () => {
          if (fields[key].closest(".field").classList.contains("is-invalid")) check(key);
        });
      });
      const renderSent = async () => {
        if (!Auth.user) {
          sentBox.hidden = true;
          return;
        }
        let msgs = [];
        try {
          msgs = (await API.call("GET", "messages")).messages;
        } catch {}
        sentBox.hidden = !msgs.length;
        sentList.innerHTML = msgs.map((m) => messageItem(m)).join("");
      };
      Auth.on((u) => {
        if (u && !fields.name.value.trim()) fields.name.value = u.displayName || "";
        renderSent();
      });
      const send = async () => {
        const btn = $("button[type=submit]", form);
        btn.disabled = true;
        const sender = fields.name.value.trim();
        try {
          await API.call("POST", "messages", { name: sender, email: fields.email.value.trim(), topic: $("#c-topic").selectedOptions[0].textContent, message: fields.message.value.trim() });
          form.reset();
          if (Auth.user) fields.name.value = Auth.user.displayName || "";
          toast(t("t_sent", { name: sender }));
          renderSent();
        } catch (ex) {
          toast(errorText(ex));
        } finally {
          btn.disabled = false;
        }
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const keys = Object.keys(fields);
        const results = keys.map(check);
        if (results.includes(false)) {
          fields[keys[results.indexOf(false)]].focus();
          toast(t("t_check_fields"));
          return;
        }
        send();
      });
    }
    const city = $("#city");
    const dest = $("#dest");
    const locate = $("#locate");
    if (city && dest) {
      dest.innerHTML = REGIONS.map((r) => `<option value="${r.id}">${esc(L(r.name))}</option>`).join("");
      let from = null;
      const show = () => {
        const r = regionById[dest.value];
        const frame = $("#dest-map");
        if (frame) frame.src = `https://www.google.com/maps?q=${r.lat},${r.lon}&z=${Math.min(r.zoom + 1, 12)}&output=embed`;
        if (!from) return;
        const ask = `${from.lat},${from.lon}>${r.id}`;
        show.last = ask;
        $("#d-km").textContent = "…";
        $("#d-drive").textContent = "…";
        Routes.get([from, r]).then((res) => {
          if (show.last !== ask) return;
          $("#d-km").textContent = num(Math.round(res.km));
          $("#d-drive").textContent = res.road ? durText(res.minutes) : num((res.km * 1.3) / 95, 1);
          $("#d-km-label").textContent = t(res.road ? "km_road" : "km_straight");
          $("#d-drive-label").textContent = t(res.road ? "drive_road" : "drive_hours");
          $("#d-note").textContent = t(res.road ? "road_note" : "distance_note", { from: from.label, to: L(r.name) });
        });
      };
      city.addEventListener("change", () => {
        if (!city.value) return;
        const [lat, lon] = city.value.split(",").map(Number);
        from = { lat, lon, label: city.options[city.selectedIndex].text };
        show();
      });
      dest.addEventListener("change", show);
      locate.addEventListener("click", () => {
        if (!("geolocation" in navigator)) {
          toast(t("geo_none"));
          return;
        }
        locate.disabled = true;
        locate.textContent = t("locating");
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            from = { lat: pos.coords.latitude, lon: pos.coords.longitude, label: t("my_location") };
            city.value = "";
            show();
            locate.disabled = false;
            locate.textContent = t("use_location");
          },
          () => {
            toast(t("geo_fail"));
            locate.disabled = false;
            locate.textContent = t("use_location");
          },
          { timeout: 10000, maximumAge: 600000 }
        );
      });
      show();
    }
  }

  const messageItem = (m, admin) => `
    <li class="msg${m.replied ? " is-replied" : ""}" data-id="${m.id}">
      <span class="row"><span>${esc(m.topic)} · ${esc(dateText(m.date))}${admin ? ` · <b dir="auto">${esc(m.username ? `@${m.username}` : `${m.name} (${t("admin_guest")})`)}</b>${m.email ? ` <span dir="ltr">${esc(m.email)}</span>` : ""}` : ""}</span><span class="msg-state">${esc(t(m.replied ? "msg_replied" : "msg_waiting"))}</span></span>
      <p>${esc(m.message)}</p>
      ${m.replied ? `<blockquote class="msg-reply"><b>${esc(t("msg_replied"))}</b>${esc(m.reply)}</blockquote>` : ""}
      ${admin && !m.replied ? `<form class="reply-form" data-reply="${m.id}"><textarea rows="2" maxlength="1000" placeholder="${esc(t("admin_reply_ph"))}" required></textarea><button class="btn btn-gold btn-sm" type="submit">${esc(t("admin_send"))}</button></form>` : ""}
    </li>`;

  // #account.js
  function initAccount() {
    const root = $("#account-root");
    if (!root) return;
    const render = async (u) => {
      if (!u) {
        root.innerHTML = `
          <div class="acc-guest">
            <div class="panel acc-auth">
              <h2>${esc(t("acc_h1_guest"))}</h2>
              <p>${esc(t("acc_lead_guest"))}</p>
              <div class="acc-auth-actions">
                <button type="button" class="btn btn-gold" data-login="register">${esc(t("svc_cta"))}</button>
                <button type="button" class="btn btn-ghost" data-login="login">${esc(t("login"))}</button>
              </div>
              <p class="fine">${esc(t("auth_hint"))}</p>
            </div>
            <ul class="services">${["history", "fav", "passport", "weather", "messages"].map((k) => `<li class="svc svc-${k}"><b>${esc(t(`svc_${k}_t`))}</b><span>${esc(t(`svc_${k}_d`))}</span></li>`).join("")}</ul>
          </div>`;
        return;
      }
      let trips = [];
      let favs = [];
      let msgs = [];
      try {
        [trips, favs, msgs] = await Promise.all([API.call("GET", "trips").then((r) => r.trips), API.call("GET", "favorites").then((r) => r.favorites), API.call("GET", "messages").then((r) => r.messages)]);
      } catch {}
      const today = todayISO();
      const done = trips.filter((tr) => tr.status === "done");
      const visitedRegions = new Map();
      done.forEach((tr) =>
        tripRegions(tr.days).forEach((rid) => {
          const when = tr.start || new Date(tr.updated).toISOString().slice(0, 10);
          if (!visitedRegions.has(rid) || visitedRegions.get(rid) > when) visitedRegions.set(rid, when);
        })
      );
      const visitedPlaces = new Set(done.flatMap((tr) => tr.days.flat()));
      const km = done.reduce((s, tr) => s + tripKm(tr), 0);
      const upcoming = trips.filter((tr) => tr.status !== "done" && tr.start && tr.start >= today).sort((a, b) => a.start.localeCompare(b.start))[0];
      root.innerHTML = `
        <div class="acc-head">
          <span class="acc-avatar">${esc(u.displayName.trim().charAt(0).toUpperCase())}</span>
          <div>
            <h2>${esc(t("acc_hello", { name: u.displayName }))}</h2>
            <p><span dir="ltr">@${esc(u.username)}</span> · ${esc(t("acc_since", { d: dateText(u.created) }))}${u.isAdmin ? ` · <span class="tag">${esc(t("acc_admin"))}</span>` : ""}</p>
          </div>
          <form class="acc-name" id="acc-name"><label class="sr-only" for="acc-display">${esc(t("acc_profile"))}</label><input type="text" id="acc-display" maxlength="40" value="${esc(u.displayName)}"><button class="btn btn-ghost btn-sm" type="submit">${esc(t("save"))}</button></form>
          <button type="button" class="btn btn-ghost btn-sm" id="logout">${esc(t("logout"))}</button>
        </div>
        <ul class="acc-stats">
          <li><b>${num(trips.length)}</b><span>${esc(t("acc_stat_trips"))}</span></li>
          <li><b>${num(done.length)}</b><span>${esc(t("acc_stat_done"))}</span></li>
          <li><b>${num(visitedRegions.size)}</b><span>${esc(t("acc_stat_regions"))}</span></li>
          <li><b>${num(visitedPlaces.size)}</b><span>${esc(t("acc_stat_places"))}</span></li>
          <li><b>${num(km)}</b><span>${esc(t("acc_stat_km"))}</span></li>
        </ul>
        <div class="acc-grid">
          <section class="panel acc-next" aria-labelledby="acc-next-t">
            <h3 id="acc-next-t">${esc(t("acc_next_title"))}</h3>
            <div id="acc-next">${upcoming ? "" : `<p class="empty">${esc(t("acc_next_none"))}</p>`}</div>
          </section>
          <section class="panel acc-passport" aria-labelledby="acc-pass-t">
            <h3 id="acc-pass-t">${esc(t("acc_passport_title"))}</h3>
            <p class="fine">${esc(t("acc_passport_lead"))}</p>
            <ul class="stamps">${REGIONS.map((r) => {
              const when = visitedRegions.get(r.id);
              return `<li class="stamp${when ? " is-on" : ""}" style="--c:${COLORS[r.id]};--rot:${(r.id.length * 7) % 17 - 8}deg"><span class="stamp-ring"><b>${esc(L(r.name))}</b><small>${when ? esc(when.slice(0, 4)) : esc(t("stamp_empty"))}</small></span></li>`;
            }).join("")}</ul>
          </section>
        </div>
        <section class="panel acc-history" aria-labelledby="acc-hist-t">
          <div class="section-head"><h3 id="acc-hist-t">${esc(t("acc_history_title"))}</h3><a class="link-more" href="planner.html">${esc(t("go_planner"))}</a></div>
          <div class="chips" role="group" id="hist-filter">${["all", "upcoming", "done", "draft"].map((k) => `<button type="button" class="chip" data-hf="${k}" aria-pressed="${k === "all"}">${esc(t(`filter_${k}`))}</button>`).join("")}</div>
          <ol class="history" id="history"></ol>
        </section>
        <div class="acc-grid">
          <section class="panel acc-favs" aria-labelledby="acc-fav-t">
            <div class="section-head"><h3 id="acc-fav-t">${esc(t("acc_fav_title"))}</h3>${favs.length ? `<button type="button" class="btn btn-ghost btn-sm" id="fav-to-trip">${esc(t("fav_to_trip"))}</button>` : ""}</div>
            ${favs.length ? `<ul class="fav-list">${favs.filter((id) => byId[id]).map((id) => `<li><a href="places.html#${id}">${imgTag(byId[id].img, "", 330, 'loading="lazy"')}<span><b>${esc(L(byId[id].name))}</b><small>${esc(L(regionById[byId[id].region].name))}</small></span></a><button type="button" class="icon-btn" data-unfav="${id}" aria-label="${esc(t("fav_removed"))}">×</button></li>`).join("")}</ul>` : `<p class="empty">${esc(t("acc_fav_empty"))}</p>`}
          </section>
          <section class="panel acc-msgs" aria-labelledby="acc-msg-t">
            <div class="section-head"><h3 id="acc-msg-t">${esc(t("acc_msgs_title"))}</h3><a class="link-more" href="contact.html">${esc(t("acc_write"))}</a></div>
            ${msgs.length ? `<ul class="sent-list">${msgs.map((m) => messageItem(m)).join("")}</ul>` : `<p class="empty">${esc(t("acc_msgs_empty"))}</p>`}
          </section>
        </div>
        ${u.isAdmin ? `<section class="panel acc-admin" aria-labelledby="acc-admin-t"><div class="section-head"><h3 id="acc-admin-t">${esc(t("admin_title"))}</h3><span class="fine" id="admin-stats"></span></div><ul class="sent-list" id="admin-list"></ul></section>` : ""}
        <details class="acc-delete">
          <summary>${esc(t("acc_delete_title"))}</summary>
          <form id="acc-delete-form"><label class="sr-only" for="acc-delete-pass">${esc(t("acc_delete_confirm"))}</label><input type="password" id="acc-delete-pass" autocomplete="current-password" placeholder="${esc(t("acc_delete_confirm"))}" required><button type="submit" class="btn btn-danger btn-sm">${esc(t("acc_delete_btn"))}</button></form>
        </details>`;

      let hf = "all";
      const drawHistory = () => {
        const list = trips
          .filter((tr) => (hf === "all" ? true : hf === "done" ? tr.status === "done" : hf === "upcoming" ? tr.status !== "done" && tr.start && tr.start >= today : !tr.start))
          .sort((a, b) => (b.start || "").localeCompare(a.start || "") || b.updated - a.updated);
        $("#history").innerHTML = list.length
          ? list
              .map((tr) => {
                const regs = tripRegions(tr.days);
                const count = tr.days.flat().length;
                const state = tr.status === "done" ? "done" : tr.start && tr.start >= today ? "upcoming" : "planned";
                return `<li class="trip-card is-${state}" data-trip="${tr.id}">
                  <div class="trip-top">
                    <span class="trip-status">${esc(t(state === "done" ? "status_done" : state === "upcoming" ? "status_upcoming" : "status_planned"))}</span>
                    <h4>${esc(tr.name)}</h4>
                    <span class="saved-regions">${regs.map((id) => `<i style="--c:${COLORS[id]}">${esc(L(regionById[id].name))}</i>`).join("")}</span>
                    <span class="trip-meta">${esc(t("trip_meta", { d: daysText(tr.days.length), p: placesText(count) }))} · ${num(Math.round(tripKm(tr)))} ${esc(t("km"))}</span>
                  </div>
                  <div class="trip-controls">
                    <label class="field-inline"><span>${esc(t("trip_date"))}</span><input type="date" value="${esc(tr.start || "")}" data-start></label>
                    <button type="button" class="btn btn-ghost btn-sm" data-toggle-done>${esc(t(tr.status === "done" ? "trip_mark_planned" : "trip_mark_done"))}</button>
                    <span class="rating" role="group" aria-label="${esc(t("trip_rate"))}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-rate="${n}" aria-pressed="${n <= tr.rating}" aria-label="${esc(t("trip_rate_n", { n }))}">★</button>`).join("")}</span>
                  </div>
                  <textarea rows="2" maxlength="500" placeholder="${esc(t("trip_note_ph"))}" data-note>${esc(tr.note || "")}</textarea>
                  <div class="row">
                    <a class="btn btn-ghost btn-sm" href="planner.html?trip=${tr.id}">${esc(t("trip_open"))}</a>
                    <button type="button" class="btn btn-ghost btn-sm" data-save-note>${esc(t("save"))}</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-del-trip>${esc(t("delete"))}</button>
                  </div>
                </li>`;
              })
              .join("")
          : `<li class="empty">${esc(t("acc_history_empty"))} <a href="planner.html">${esc(t("go_planner"))}</a></li>`;
      };
      drawHistory();
      $("#hist-filter").addEventListener("click", (e) => {
        const b = e.target.closest("[data-hf]");
        if (!b) return;
        hf = b.dataset.hf;
        $$("[data-hf]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        drawHistory();
      });
      const update = async (id, patch, msg) => {
        try {
          const r = await API.call("PUT", `trips/${id}`, patch);
          const i = trips.findIndex((x) => x.id === r.trip.id);
          trips[i] = r.trip;
          if (msg) toast(msg);
          return r.trip;
        } catch (ex) {
          toast(errorText(ex));
          return null;
        }
      };
      $("#history").addEventListener("click", async (e) => {
        const card = e.target.closest("[data-trip]");
        if (!card) return;
        const id = Number(card.dataset.trip) || card.dataset.trip;
        const tr = trips.find((x) => String(x.id) === String(id));
        if (e.target.closest("[data-toggle-done]")) {
          if (await update(tr.id, { status: tr.status === "done" ? "planned" : "done" }, t("saved"))) render(u);
        }
        const rate = e.target.closest("[data-rate]");
        if (rate) {
          const n = Number(rate.dataset.rate);
          if (await update(tr.id, { rating: n === tr.rating ? 0 : n })) drawHistory();
        }
        if (e.target.closest("[data-save-note]")) await update(tr.id, { note: $("[data-note]", card).value }, t("saved"));
        const del = e.target.closest("[data-del-trip]");
        if (del) {
          if (del.dataset.armed !== "1") {
            del.dataset.armed = "1";
            del.textContent = t("confirm_delete");
            setTimeout(() => {
              if (del.isConnected) {
                del.dataset.armed = "";
                del.textContent = t("delete");
              }
            }, 3000);
            return;
          }
          try {
            await API.call("DELETE", `trips/${tr.id}`);
            toast(t("t_deleted"));
            render(u);
          } catch (ex) {
            toast(errorText(ex));
          }
        }
      });
      $("#history").addEventListener("change", async (e) => {
        const input = e.target.closest("[data-start]");
        if (!input) return;
        const card = input.closest("[data-trip]");
        const tr = trips.find((x) => String(x.id) === card.dataset.trip);
        if (await update(tr.id, { start: input.value }, t("saved"))) render(u);
      });
      if (upcoming) {
        const box = $("#acc-next");
        const days = Math.round((new Date(`${upcoming.start}T00:00:00`) - new Date(`${today}T00:00:00`)) / 86400000);
        const rid = tripRegions(upcoming.days)[0] || "alula";
        const r = regionById[rid];
        box.innerHTML = `<p class="count-big">${esc(days === 0 ? t("acc_count_today") : days === 1 ? t("acc_count_tomorrow") : t("acc_count_days", { d: daysText(days) }))}</p><p><b>${esc(upcoming.name)}</b> · ${esc(dateText(`${upcoming.start}T12:00:00`))}</p><div class="forecast" id="forecast"><span class="fine">${esc(t("loading"))}</span></div>`;
        KIT.Weather.get(r.lat, r.lon)
          .then((w) => {
            const idx = w.daily ? w.daily.time.indexOf(upcoming.start) : -1;
            const f = $("#forecast");
            if (idx < 0) {
              const m = Number(upcoming.start.slice(5, 7));
              f.innerHTML = `<p>${esc(t("acc_forecast_far", { month: t(`m${m}`), hi: r.climate.hi[m - 1], lo: r.climate.lo[m - 1] }))}</p>`;
              return;
            }
            const kind = codeKind(w.daily.weather_code[idx]);
            f.innerHTML = `<p class="fine">${esc(t("acc_forecast", { name: L(r.name) }))}</p><p class="fc"><b>${Math.round(w.daily.temperature_2m_max[idx])}° / ${Math.round(w.daily.temperature_2m_min[idx])}°</b><span>${esc(t(`wx_${kind}`))}</span>${w.daily.precipitation_probability_max ? `<span>${esc(t("acc_rain_prob", { p: w.daily.precipitation_probability_max[idx] || 0 }))}</span>` : ""}</p>`;
          })
          .catch(() => ($("#forecast").innerHTML = `<p class="fine">${esc(t("wx_failed"))}</p>`));
      }
      $("#logout").addEventListener("click", () => Auth.logout());
      $("#acc-delete-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        try {
          await API.call("POST", "me/delete", { password: $("#acc-delete-pass").value });
          Auth.set(null);
          Favs.load();
          toast(t("t_deleted"));
        } catch (ex) {
          toast(errorText(ex));
        }
      });
      $("#acc-name").addEventListener("submit", async (e) => {
        e.preventDefault();
        try {
          const r = await API.call("PUT", "me", { displayName: $("#acc-display").value });
          Auth.set(r.user);
          toast(t("saved"));
        } catch (ex) {
          toast(errorText(ex));
        }
      });
      root.addEventListener("click", async (e) => {
        const un = e.target.closest("[data-unfav]");
        if (un) {
          await API.call("DELETE", `favorites/${un.dataset.unfav}`).catch(() => {});
          Favs.load();
          render(u);
        }
      });
      const favTrip = $("#fav-to-trip");
      if (favTrip)
        favTrip.addEventListener("click", () => {
          favs.forEach((id) => Pending.add(id));
          location.href = "planner.html";
        });
      if (u.isAdmin) {
        const list = $("#admin-list");
        const loadAdmin = async () => {
          try {
            const r = await API.call("GET", "admin/messages");
            $("#admin-stats").textContent = t("admin_stats", { u: r.stats.users, t: r.stats.trips, m: r.stats.messages });
            list.innerHTML = r.messages.length ? r.messages.map((m) => messageItem(m, true)).join("") : `<li class="empty">${esc(t("admin_empty"))}</li>`;
          } catch (ex) {
            list.innerHTML = `<li class="empty">${esc(errorText(ex))}</li>`;
          }
        };
        list.addEventListener("submit", async (e) => {
          const f = e.target.closest("[data-reply]");
          if (!f) return;
          e.preventDefault();
          try {
            await API.call("POST", `admin/messages/${f.dataset.reply}/reply`, { reply: $("textarea", f).value });
            toast(t("t_reply_sent"));
            loadAdmin();
          } catch (ex) {
            toast(errorText(ex));
          }
        });
        loadAdmin();
      }
    };
    let lastUser;
    Auth.on((u) => {
      const key = u ? `${u.id}:${u.displayName}` : "";
      if (key === lastUser) return;
      lastUser = key;
      render(u);
    });
  }

  applyLanguage();
  initHeader();
  const pages = { home: initHome, region: initRegion, places: initPlaces, planner: initPlanner, tips: initTips, contact: initContact, account: initAccount };
  const page = document.body.dataset.page;
  if (pages[page]) pages[page]();
  if (page !== "region") initCounters();
  Auth.load();
})();
