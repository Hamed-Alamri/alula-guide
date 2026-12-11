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
    cta: { src: "media/cta.jpg", by: "Sammy Six", page: "https://commons.wikimedia.org/wiki/File:Elephant_Rock_%286736020449%29.jpg" },
    turaifHero: { file: "At-Turaif_District_in_ad-Dir'iyah_(5).jpg", h: "16", by: "Radosław Botev" },
    turaif: { file: "At-Turaif_District_in_ad-Dir'iyah_(8).jpg", h: "64", by: "Radosław Botev" },
    masmak: { file: "Masmak_Fort_(12753717253).jpg", h: "81", by: "Francisco Anzola" },
    tuwaiq: { file: "Tuwaiq_Escarpment_(2981960802).jpg", h: "97", by: "Peter Dowley" },
    museum: { file: "National_Museum_Riyadh_(6781666263).jpg", h: "aa", by: "Sammy Six" },
    skyline: { file: "Riyadh_Skyline.jpg", h: "20", by: "B.alotaby" },
    jeddahHero: { file: "Old_Jeddah_(Al_Balad)_architecture_3_Feb_2022.jpg", h: "db", by: "Francisco Anzola" },
    balad: { file: "Traditional_architecture_in_old_Jeddah,_Saudi_Arabia_(34)_(50702710283).jpg", h: "8e", by: "Richard Mortel" },
    alawi: { file: "AlBalad_CoralHouses.JPG", h: "eb", by: "Jpatokal" },
    fountain: { file: "King_Fahd's_Fountain_Jeddah_Fountain_(5129797428).jpg", h: "00", by: "Basheer Olakara" },
    waterfront: { file: "Jeddah_Fountatain_1.jpg", h: "8f", by: "Mjakhro" },
    asirHero: { file: "Al_Souda_Hill_top_02.jpg", h: "6e", by: "Wikimedia Commons" },
    rijal: { file: "Rijal_Almaa_village_2021.jpg", h: "40", by: "Richard Mortel" },
    rijalMuseum: { file: "Rijal_Alma_village_from_the_inside,_2021.jpg", h: "d2", by: "Richard Mortel" },
    soudah: { file: "Al_Sawda_peak.jpg", h: "59", by: "Wikimedia Commons" },
    ahsaHero: { file: "Al-ahsa-oasis.jpg", h: "65", by: "Ron Mader" },
    qarah: { file: "Jabal_Qara,_al-Ahsa_(10)_(50619816548).jpg", h: "1f", by: "Richard Mortel" },
    jawatha: { file: "Juwatha_Mosque,_ca._628._al-Ahsa_(9)_(50620580916).jpg", h: "f3", by: "Richard Mortel" },
    ibrahim: { file: "قصر_ابراهيم.jpg", h: "fc", by: "هيئة التراث" },
    qaisariya: { file: "سوق_القيصرية.jpg", h: "86", by: "Wikimedia Commons" },
    tabukHero: { file: "Tabuk_desert.jpg", h: "81", by: "DanyelODACI" },
    tabukCastle: { file: "قلعة_تبوك.jpg", h: "d5", by: "هيئة التراث" },
    disah: { file: "وادي_الديسة.jpg", h: "33", by: "Wikimedia Commons" },
    hailHero: { file: "View_from_A'arif_Fort_(51207881939).jpg", h: "7d", by: "Chad Nagle" },
    jubbah: { file: "Petroglyphs,_Jubbah_rock_art_site,_Saudi_Arabia_(1).jpg", h: "49", by: "Wikimedia Commons" },
    nayif: { file: "Example_of_ancient_Arabian_rock_art,_al-Nayif_Old_Palace_Museum,_Jubbah_(1).jpg", h: "f8", by: "Wikimedia Commons" },
    aarif: { file: "قلعة_عيرف.jpg", h: "d4", by: "هيئة التراث" }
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
      id: "riyadh",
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
      id: "jeddah",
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
      id: "asir",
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
      id: "ahsa",
      theme: "ahsa",
      name: ["الأحساء", "Al-Ahsa"],
      province: ["المنطقة الشرقية", "Eastern Province"],
      lat: 25.3833,
      lon: 49.5867,
      zoom: 10,
      hero: "ahsaHero",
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
      id: "tabuk",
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
        { v: 200, prefix: "~", label: ["كم تقريبًا بين تبوك ووادي الديسة", "km, roughly, from Tabuk to Wadi Al-Disah"] }
      ],
      tips: [
        ["الشتاء بارد ليلًا، فاحمل ملابس دافئة.", "Winter nights are cold, so pack warm clothes."],
        ["وادي الديسة يحتاج سيارة دفع رباعي، ولا تدخله وقت السيول.", "Wadi Al-Disah needs a 4x4, and stay out of it during flash floods."],
        ["صحراء حسمى من أجمل أماكن رصد النجوم في المملكة.", "The Hisma desert is one of the Kingdom's finest stargazing spots."]
      ]
    },
    {
      id: "hail",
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
    }
  ];

  const PLACES = [
    {
      id: "hegra", region: "alula", cat: "history", lat: 26.7869, lon: 37.9542, hours: 3, cost: 95, img: "hegra",
      name: ["الحِجر", "Hegra"],
      where: ["نحو 20 كم شمال العُلا", "About 20 km north of AlUla"],
      costLabel: ["من 95 ريالًا للشخص", "From SAR 95 per person"],
      best: ["الصباح أو العصر", "Morning or late afternoon"],
      alt: ["صف من المقابر النبطية المنحوتة في واجهة صخرية بالحِجر", "A row of Nabataean tombs carved into a rock face at Hegra"],
      short: ["أول موقع سعودي في قائمة التراث العالمي.", "Saudi Arabia's first World Heritage Site."],
      text: ["مدينة نبطية تضم أكثر من 110 مقابر منحوتة في الحجر الرملي، يعود أغلبها إلى الفترة بين القرن الأول قبل الميلاد والقرن الأول الميلادي. أشهرها قصر الفريد، مقبرة تقف وحدها وسط الرمال ولم يكتمل نحتها. أُدرجت في قائمة التراث العالمي لليونسكو عام 2008، فكانت أول موقع سعودي يدخل القائمة.", "A Nabataean city with more than 110 tombs carved into sandstone, most dating from the 1st century BCE to the 1st century CE. The best known is Qasr al-Farid, a lone tomb standing in the sand that was never finished. In 2008 it became Saudi Arabia's first UNESCO World Heritage Site."],
      note: ["الدخول بجولة مع مرشد فقط، والحجز مسبقًا من موقع Experience AlUla.", "Entry is by guided tour only; book ahead on Experience AlUla."]
    },
    {
      id: "elephant", region: "alula", cat: "nature", lat: 26.6892, lon: 37.9816, hours: 1.5, cost: 0, img: "elephant",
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
      id: "maraya", region: "alula", cat: "experience", lat: 26.59, lon: 37.88, hours: 1, cost: 0, img: "maraya",
      name: ["مرايا", "Maraya"],
      where: ["في وادي عشار", "In Ashar Valley"],
      costLabel: ["حسب الفعالية", "Depends on the event"],
      best: ["العصر والمساء", "Afternoon and evening"],
      alt: ["واجهة مبنى مرايا تعكس الجبال المحيطة به", "Maraya's façade reflecting the surrounding mountains"],
      short: ["أكبر مبنى مكسو بالمرايا في العالم.", "The largest mirrored building in the world."],
      text: ["قاعة حفلات على هيئة مكعب في وادي عشار، تكسوها 9,740 مترًا مربعًا من المرايا، وتحمل رقم موسوعة غينيس لأكبر مبنى مكسو بالمرايا في العالم. اكتمل بناؤها عام 2019 وتتسع لنحو 500 شخص، ومن بعيد تكاد تختفي لأنها تعكس الصخور من حولها.", "A cube-shaped concert hall in Ashar Valley clad in 9,740 square metres of mirrors, holding the Guinness World Record for the largest mirrored building. Completed in 2019, it seats around 500 people and almost disappears from a distance as it reflects the rocks around it."],
      note: ["الحفلات والمطعم بحجز مسبق، والتكلفة تختلف حسب الفعالية.", "Concerts and the restaurant need booking; prices vary by event."]
    },
    {
      id: "oldtown", region: "alula", cat: "history", lat: 26.617, lon: 37.917, hours: 2, cost: 0, img: "oldtown",
      name: ["البلدة القديمة", "AlUla Old Town"],
      where: ["في قلب العُلا", "In the heart of AlUla"],
      costLabel: ["مجانًا", "Free"],
      best: ["بعد العصر", "From late afternoon"],
      alt: ["بيوت البلدة القديمة الطينية في العُلا كما تبدو من القلعة", "The Old Town's mud-brick houses seen from the fort"],
      short: ["قرابة 900 بيت طيني وأزقة عمرها قرون.", "Some 900 mud-brick houses and centuries-old lanes."],
      text: ["متاهة من الأزقة تضم قرابة 900 بيت من الطين و400 دكان وخمس ساحات. سكنها الناس منذ القرن الثاني عشر الميلادي حتى الثمانينات، وكانت محطة للحجاج على الطريق بين دمشق ومكة، وتطل عليها قلعة يبلغ ارتفاعها 45 مترًا.", "A maze of lanes with some 900 mud-brick houses, 400 shops and five squares. People lived here from the 12th century until the 1980s; it was a stop for pilgrims on the Damascus–Makkah road and is overlooked by a 45-metre-high fort."],
      note: ["الدخول مجاني، والبلدة تنبض بالحياة بعد العصر حتى آخر الليل.", "Entry is free, and the town comes alive from late afternoon until late at night."]
    },
    {
      id: "dadan", region: "alula", cat: "history", lat: 26.6445, lon: 37.9265, hours: 2, cost: 60, img: "dadan",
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
      id: "ikmah", region: "alula", cat: "history", lat: 26.6595, lon: 37.917, hours: 1, cost: 0, img: "ikmah",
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
      id: "harrat", region: "alula", cat: "nature", lat: 26.605, lon: 37.865, hours: 1.5, cost: 0, img: "harrat",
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
      id: "turaif", region: "riyadh", cat: "history", lat: 24.7336, lon: 46.5753, hours: 3, cost: null, img: "turaif",
      name: ["حي الطريف في الدرعية", "At-Turaif, Diriyah"],
      where: ["الدرعية، شمال غرب الرياض", "Diriyah, northwest of Riyadh"],
      costLabel: ["تذكرة دخول، تحقق من الموقع الرسمي", "Ticketed; check the official site"],
      best: ["العصر والمساء", "Late afternoon and evening"],
      alt: ["مبانٍ طينية نجدية في حي الطريف بالدرعية", "Najdi mud-brick buildings in At-Turaif, Diriyah"],
      short: ["عاصمة الدولة السعودية الأولى وموقع تراث عالمي.", "Capital of the First Saudi State and a World Heritage Site."],
      text: ["حي طيني على حافة وادي حنيفة كان عاصمة الدولة السعودية الأولى بين عامي 1727 و1818. تحفظ أطلاله قصورًا ومساجد مبنية على الطراز النجدي بالطين والحجر، وأدرجته اليونسكو في قائمة التراث العالمي عام 2010.", "A mud-brick quarter on the edge of Wadi Hanifa that was the capital of the First Saudi State from 1727 to 1818. Its ruins preserve palaces and mosques built in the Najdi style of mud and stone, and UNESCO inscribed it on the World Heritage List in 2010."],
      note: ["تحقق من مواعيد الزيارة والتذاكر من موقع الدرعية الرسمي قبل الذهاب.", "Check visiting hours and tickets on Diriyah's official website before you go."]
    },
    {
      id: "masmak", region: "riyadh", cat: "history", lat: 24.6311, lon: 46.7134, hours: 1.5, cost: 0, img: "masmak",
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
      id: "edge", region: "riyadh", cat: "nature", lat: 24.9536, lon: 45.9921, hours: 4, cost: 0, img: "tuwaiq",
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
      id: "museum", region: "riyadh", cat: "history", lat: 24.6477, lon: 46.7107, hours: 2, cost: null, img: "museum",
      name: ["المتحف الوطني", "National Museum"],
      where: ["مركز الملك عبدالعزيز التاريخي", "King Abdulaziz Historical Center"],
      costLabel: ["تحقق من الموقع الرسمي", "Check the official site"],
      best: ["الصباح", "Morning"],
      alt: ["مبنى المتحف الوطني في الرياض", "The National Museum building in Riyadh"],
      short: ["رحلة من ممالك الجزيرة القديمة إلى قيام الدولة.", "From Arabia's ancient kingdoms to the founding of the state."],
      text: ["افتُتح عام 1999 ضمن مركز الملك عبدالعزيز التاريخي، ويأخذك عبر قاعات متتابعة من نشأة الجزيرة العربية وممالكها القديمة إلى قيام الدولة السعودية وتوحيد المملكة، بمقتنيات أصلية ونماذج كاملة.", "Opened in 1999 within the King Abdulaziz Historical Center, it takes you through a sequence of halls from the formation of Arabia and its ancient kingdoms to the rise of the Saudi state and the unification of the Kingdom, with original artefacts and full-scale models."],
      note: ["حول المتحف حدائق واسعة تصلح للمشي بعد الزيارة.", "Wide gardens surround the museum, good for a walk afterwards."]
    },
    {
      id: "kingdom", region: "riyadh", cat: "experience", lat: 24.7113, lon: 46.6744, hours: 1.5, cost: null, img: "skyline",
      name: ["برج المملكة", "Kingdom Centre"],
      where: ["طريق الملك فهد، العليا", "King Fahd Road, Al-Olaya"],
      costLabel: ["تذكرة للجسر المعلّق", "Ticket for the Sky Bridge"],
      best: ["الغروب", "Sunset"],
      alt: ["أفق مدينة الرياض وأبراجها", "The Riyadh skyline and its towers"],
      short: ["جسر زجاجي على ارتفاع 300 متر فوق الرياض.", "A glass bridge 300 metres above Riyadh."],
      text: ["برج بارتفاع 302 متر افتُتح عام 2002، تعلوه فتحة مقوّسة يعبرها جسر معلّق على ارتفاع 300 متر تقريبًا، ومنه ترى الرياض تمتد إلى الأفق في كل اتجاه.", "A 302-metre tower opened in 2002, topped by an arched opening spanned by a sky bridge about 300 metres up, from which Riyadh stretches to the horizon in every direction."],
      note: ["أجمل وقت للصعود قبيل الغروب لترى المدينة نهارًا ثم مضاءة.", "Go up just before sunset to see the city by day and then lit up."]
    },
    {
      id: "balad", region: "jeddah", cat: "history", lat: 21.4858, lon: 39.1867, hours: 3, cost: 0, img: "balad",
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
      id: "alawi", region: "jeddah", cat: "experience", lat: 21.4836, lon: 39.1881, hours: 1.5, cost: 0, img: "alawi",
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
      id: "fountain", region: "jeddah", cat: "experience", lat: 21.515, lon: 39.1442, hours: 1, cost: 0, img: "fountain",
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
      id: "waterfront", region: "jeddah", cat: "nature", lat: 21.58, lon: 39.11, hours: 2, cost: 0, img: "waterfront",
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
      id: "rijal", region: "asir", cat: "history", lat: 18.2126, lon: 42.2737, hours: 2.5, cost: null, img: "rijal",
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
      id: "rijalmuseum", region: "asir", cat: "experience", lat: 18.2103, lon: 42.2727, hours: 1, cost: null, img: "rijalMuseum",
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
      id: "soudah", region: "asir", cat: "nature", lat: 18.27, lon: 42.37, hours: 3, cost: 0, img: "soudah",
      name: ["السودة", "Al-Soudah"],
      where: ["نحو 20 كم شمال غرب أبها", "About 20 km northwest of Abha"],
      costLabel: ["دون تذكرة، والتلفريك برسوم", "No ticket; the cable car is paid"],
      best: ["الصباح الباكر والصيف", "Early morning, and in summer"],
      alt: ["قمة السودة وغاباتها في منطقة عسير", "The peak of Al-Soudah and its forests in Asir"],
      short: ["أعلى قمم المملكة بين الغابات والضباب.", "The Kingdom's highest peak, wrapped in forest and mist."],
      text: ["أعلى قمم المملكة بارتفاع يقارب 3000 متر، تكسوها غابات العرعر ويغطيها الضباب أغلب أيام الصيف، فتبقى حرارتها معتدلة حين تشتد في بقية المناطق.", "The Kingdom's highest peak at close to 3,000 metres, covered in juniper forest and wrapped in mist on most summer days, so it stays mild while the rest of the country bakes."],
      note: ["احمل سترة حتى في الصيف؛ الحرارة تنخفض سريعًا مع الضباب.", "Bring a jacket even in summer; the temperature drops quickly in the mist."]
    },
    {
      id: "qarah", region: "ahsa", cat: "nature", lat: 25.4239, lon: 49.66, hours: 2, cost: null, img: "qarah",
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
      id: "jawatha", region: "ahsa", cat: "history", lat: 25.4721, lon: 49.6725, hours: 1, cost: 0, img: "jawatha",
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
      id: "ibrahim", region: "ahsa", cat: "history", lat: 25.3789, lon: 49.5868, hours: 1.5, cost: null, img: "ibrahim",
      name: ["قصر إبراهيم", "Ibrahim Palace"],
      where: ["وسط الهفوف", "Central Hofuf"],
      costLabel: ["تحقق من مواعيد الزيارة", "Check visiting hours"],
      best: ["الصباح", "Morning"],
      alt: ["أسوار قصر إبراهيم وقبة مسجده في الهفوف", "The walls of Ibrahim Palace and its domed mosque in Hofuf"],
      short: ["قلعة يتوسطها مسجد بقبة كبيرة.", "A fort with a great domed mosque at its centre."],
      text: ["قلعة في قلب الهفوف تجمع بين العمارة العسكرية والدينية، يتوسطها مسجد بقبة كبيرة، ولهذا يُعرف أيضًا بقصر القبة. ارتبط بالحقبة العثمانية في الأحساء، وهو اليوم من أبرز معالمها.", "A fort in the heart of Hofuf that blends military and religious architecture, with a great domed mosque at its centre, which is why it is also called the Palace of the Dome. It is linked to the Ottoman period in Al-Ahsa and is now one of its landmarks."],
      note: ["يقع قرب سوق القيصرية، فاجمعهما في جولة واحدة.", "It is close to Al-Qaisariya Souq, so visit both together."]
    },
    {
      id: "qaisariya", region: "ahsa", cat: "experience", lat: 25.3796, lon: 49.5878, hours: 1.5, cost: 0, img: "qaisariya",
      name: ["سوق القيصرية", "Al-Qaisariya Souq"],
      where: ["وسط الهفوف", "Central Hofuf"],
      costLabel: ["مجانًا", "Free"],
      best: ["العصر والمساء", "Afternoon and evening"],
      alt: ["ممرات سوق القيصرية المسقوف في الهفوف", "The covered lanes of Al-Qaisariya Souq in Hofuf"],
      short: ["سوق مسقوف للبشوت والتمور والبهارات.", "A covered market of bishts, dates and spices."],
      text: ["سوق شعبي مسقوف في وسط الهفوف يعود إلى العهد العثماني، تتجاور فيه دكاكين البشوت والتمور والبهارات والعطور، وهو جزء من موقع واحة الأحساء في قائمة التراث العالمي.", "A covered traditional market in central Hofuf dating from the Ottoman era, where shops selling bishts, dates, spices and perfumes stand side by side. It is part of the Al-Ahsa Oasis World Heritage Site."],
      note: ["البشت الحساوي من أشهر ما يُشترى هنا.", "The Hasawi bisht is one of the best-known buys here."]
    },
    {
      id: "tabukcastle", region: "tabuk", cat: "history", lat: 28.3972, lon: 36.5789, hours: 1, cost: 0, img: "tabukCastle",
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
      id: "disah", region: "tabuk", cat: "nature", lat: 27.6311, lon: 36.5494, hours: 5, cost: 0, img: "disah",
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
      id: "hisma", region: "tabuk", cat: "nature", lat: 28.85, lon: 35.75, hours: 4, cost: 0, img: "tabukHero",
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
      id: "jubbah", region: "hail", cat: "history", lat: 28.02, lon: 40.93, hours: 3, cost: null, img: "jubbah",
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
      id: "nayif", region: "hail", cat: "experience", lat: 28.0236, lon: 40.9368, hours: 1, cost: null, img: "nayif",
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
      id: "aarif", region: "hail", cat: "history", lat: 27.5171, lon: 41.7033, hours: 1, cost: 0, img: "aarif",
      name: ["قلعة أعيرف", "A'arif Fort"],
      where: ["وسط مدينة حائل", "Central Ha'il"],
      costLabel: ["مجانًا", "Free"],
      best: ["قبيل الغروب", "Just before sunset"],
      alt: ["قلعة أعيرف الطينية على تلة صخرية في حائل", "The mud-brick A'arif Fort on a rocky hill in Ha'il"],
      short: ["قلعة طينية على تلة تطل على المدينة.", "A mud fort on a hill above the city."],
      text: ["قلعة طينية تعتلي تلة صخرية في وسط مدينة حائل، كانت مرصدًا لمراقبة المدينة والطرق المؤدية إليها، ومن أعلاها إطلالة واسعة على المدينة والجبال المحيطة.", "A mud-brick fort crowning a rocky hill in central Ha'il, once a lookout over the city and the roads leading to it, with a wide view of the city and surrounding mountains from the top."],
      note: ["الصعود عبر درج، فارتدِ حذاءً مريحًا.", "The climb is by stairs, so wear comfortable shoes."]
    }
  ];

  const STARS = [
    ["ori_a", 5.9195, 7.4071, 0.5, 1.85], ["ori_b", 5.2423, -8.2017, 0.13, -0.03], ["ori_g", 5.4189, 6.3497, 1.64, -0.22], ["ori_d", 5.5334, -0.2991, 2.23, -0.22],
    ["ori_e", 5.6036, -1.2019, 1.69, -0.18], ["ori_z", 5.6793, -1.9426, 1.77, -0.2], ["ori_k", 5.7959, -9.6697, 2.06, -0.17], ["ori_l", 5.5856, 9.9342, 3.39, -0.18],
    ["ori_p3", 4.8307, 6.9614, 3.19, 0.45], ["ori_p2", 4.8435, 8.9003, 4.35, 0.01], ["ori_p1", 4.9149, 10.1508, 4.65, 0.08], ["ori_p4", 4.8534, 5.605, 3.69, -0.17],
    ["ori_p5", 4.9042, 2.4406, 3.72, -0.18], ["ori_h", 5.408, -2.397, 3.36, -0.17], ["ori_i", 5.5906, -5.91, 2.77, -0.24], ["ori_m", 6.0397, 9.6475, 4.12, 0.16],
    ["ori_x", 6.199, 14.2088, 4.45, -0.18], ["ori_n", 6.1262, 14.7683, 4.42, -0.17], ["ori_c1", 5.9064, 20.2761, 4.39, 0.59], ["ori_c2", 6.0653, 20.1384, 4.63, 0.28],
    ["tau_a", 4.5987, 16.5093, 0.87, 1.54], ["tau_b", 5.4382, 28.6075, 1.65, -0.13], ["tau_z", 5.6274, 21.1425, 3.0, -0.19], ["tau_g", 4.3299, 15.6275, 3.65, 0.99],
    ["tau_d", 4.3823, 17.5425, 3.76, 0.98], ["tau_e", 4.4769, 19.1804, 3.53, 1.01], ["tau_t", 4.4777, 15.8709, 3.4, 0.18], ["tau_l", 4.0113, 12.4903, 3.47, -0.12],
    ["tau_o", 3.4136, 9.0289, 3.6, 0.89], ["tau_xi", 3.4528, 9.7328, 3.74, -0.09], ["tau_eta", 3.7914, 24.1051, 2.87, -0.09], ["pl_atlas", 3.8194, 24.0533, 3.62, -0.08],
    ["pl_electra", 3.7479, 24.1133, 3.7, -0.11], ["pl_maia", 3.7638, 24.3678, 3.87, -0.07], ["pl_merope", 3.7721, 23.9483, 4.18, -0.06], ["pl_taygeta", 3.7535, 24.4672, 4.3, -0.11],
    ["pl_pleione", 3.8198, 24.1367, 5.05, -0.08],
    ["gem_a", 7.5766, 31.8883, 1.58, 0.03], ["gem_b", 7.7553, 28.0262, 1.14, 1.0], ["gem_g", 6.6285, 16.3993, 1.93, 0.0], ["gem_d", 7.3354, 21.9823, 3.53, 0.34],
    ["gem_e", 6.7322, 25.1311, 2.98, 1.4], ["gem_z", 7.0685, 20.5703, 3.79, 0.8], ["gem_eta", 6.248, 22.5068, 3.28, 1.6], ["gem_m", 6.3827, 22.5136, 2.88, 1.64],
    ["gem_xi", 6.7548, 12.8956, 3.35, 0.43], ["gem_k", 7.7408, 24.3981, 3.57, 0.93], ["gem_l", 7.3016, 16.5403, 3.58, 0.11], ["gem_i", 7.4288, 27.7981, 3.79, 1.03],
    ["gem_t", 7.1857, 30.2453, 4.41, 1.26], ["gem_th", 6.8798, 33.9611, 3.6, 0.1], ["gem_u", 7.5986, 26.8957, 4.06, 1.54],
    ["cma_a", 6.7525, -16.7161, -1.46, 0.0], ["cma_b", 6.3783, -17.9559, 1.98, -0.23], ["cma_d", 7.1399, -26.3932, 1.83, 0.68], ["cma_e", 6.9771, -28.9721, 1.5, -0.21],
    ["cma_eta", 7.4016, -29.3031, 2.45, -0.08], ["cma_z", 6.3386, -30.0634, 3.02, -0.19], ["cma_o2", 7.0504, -23.8333, 3.02, -0.08], ["cma_o1", 6.9022, -24.1842, 3.87, 1.73],
    ["cma_s", 7.0286, -27.9347, 3.47, 1.73], ["cma_th", 6.9032, -12.0386, 4.07, 1.43],
    ["cmi_a", 7.655, 5.225, 0.34, 0.42], ["cmi_b", 7.4525, 8.2894, 2.89, -0.09],
    ["aur_a", 5.2782, 45.998, 0.08, 0.8], ["aur_b", 5.9921, 44.9474, 1.9, 0.03], ["aur_th", 5.9954, 37.2125, 2.62, -0.08], ["aur_i", 4.9499, 33.1661, 2.69, 1.53],
    ["aur_e", 5.0328, 43.8233, 2.99, 0.54], ["aur_eta", 5.1086, 41.2344, 3.17, -0.18], ["aur_z", 5.0413, 41.0758, 3.75, 1.22],
    ["per_a", 3.4054, 49.8612, 1.79, 0.48], ["per_b", 3.1361, 40.9556, 2.09, -0.05], ["per_z", 3.9022, 31.8836, 2.85, 0.12], ["per_e", 3.9642, 40.0102, 2.89, -0.18],
    ["per_g", 3.0799, 53.5064, 2.93, 0.7], ["per_d", 3.7154, 47.7875, 3.01, -0.13], ["per_r", 3.0863, 38.8403, 3.39, 1.65], ["per_eta", 2.8449, 55.8956, 3.76, 1.68],
    ["per_n", 3.7532, 42.5786, 3.77, 0.42], ["per_k", 3.1583, 44.8575, 3.8, 0.98], ["per_xi", 3.9828, 35.7911, 4.04, 0.01], ["per_o", 3.7386, 32.2883, 3.83, 0.05],
    ["cas_a", 0.6751, 56.5373, 2.24, 1.17], ["cas_b", 0.153, 59.1498, 2.28, 0.34], ["cas_g", 0.9451, 60.7167, 2.15, -0.15], ["cas_d", 1.4303, 60.2353, 2.66, 0.13],
    ["cas_e", 1.9066, 63.67, 3.35, -0.15],
    ["and_a", 0.1398, 29.0906, 2.06, -0.11], ["and_b", 1.1622, 35.6206, 2.05, 1.58], ["and_g", 2.065, 42.3297, 2.1, 1.37], ["and_d", 0.6555, 30.8611, 3.27, 1.28],
    ["and_m", 0.9459, 38.4994, 3.87, 0.13], ["and_n", 0.8302, 41.0789, 4.53, -0.15],
    ["peg_a", 23.0794, 15.2053, 2.49, -0.04], ["peg_b", 23.0629, 28.0828, 2.42, 1.67], ["peg_g", 0.2206, 15.1836, 2.83, -0.23], ["peg_e", 21.7365, 9.875, 2.39, 1.53],
    ["peg_z", 22.691, 10.8314, 3.4, -0.09], ["peg_eta", 22.7167, 30.2214, 2.94, 0.86], ["peg_th", 22.17, 6.1978, 3.53, 0.08], ["peg_m", 22.8334, 24.6017, 3.48, 0.93],
    ["peg_l", 22.7755, 23.5656, 3.95, 1.07],
    ["cyg_a", 20.6905, 45.2803, 1.25, 0.09], ["cyg_b", 19.512, 27.9597, 3.08, 1.13], ["cyg_g", 20.3705, 40.2567, 2.23, 0.67], ["cyg_d", 19.7496, 45.1308, 2.87, -0.03],
    ["cyg_e", 20.7702, 33.9703, 2.48, 1.03], ["cyg_z", 21.2156, 30.2269, 3.21, 0.99], ["cyg_eta", 19.9384, 35.0834, 3.89, 1.02], ["cyg_i", 19.4951, 51.7297, 3.76, 0.14],
    ["cyg_k", 19.2851, 53.3686, 3.8, 0.96],
    ["lyr_a", 18.6156, 38.7836, 0.03, 0.0], ["lyr_b", 18.8347, 33.3627, 3.52, 0.0], ["lyr_g", 18.9824, 32.6896, 3.25, -0.05], ["lyr_d", 18.9084, 36.8986, 4.3, 1.68],
    ["lyr_z", 18.7462, 37.605, 4.36, 0.19], ["lyr_e", 18.739, 39.67, 4.67, 0.16],
    ["aql_a", 19.8464, 8.8683, 0.77, 0.22], ["aql_g", 19.771, 10.6133, 2.72, 1.52], ["aql_b", 19.9219, 6.4067, 3.71, 0.86], ["aql_z", 19.0902, 13.8633, 2.99, 0.01],
    ["aql_d", 19.425, 3.1147, 3.36, 0.32], ["aql_th", 20.1884, -0.8214, 3.23, -0.07], ["aql_l", 19.1041, -4.8825, 3.43, -0.09], ["aql_eta", 19.8746, 1.0056, 3.87, 0.89],
    ["sgr_e", 18.4029, -34.3847, 1.79, -0.03], ["sgr_s", 18.9211, -26.2967, 2.05, -0.22], ["sgr_z", 19.0435, -29.8801, 2.6, 0.08], ["sgr_d", 18.3499, -29.8281, 2.7, 1.38],
    ["sgr_l", 18.4662, -25.4217, 2.81, 1.04], ["sgr_g", 18.0968, -30.4242, 2.98, 1.0], ["sgr_ph", 18.7609, -26.9908, 3.17, -0.11], ["sgr_t", 19.1157, -27.6704, 3.32, 1.19],
    ["sgr_eta", 18.2938, -36.7617, 3.11, 1.56], ["sgr_p", 19.1627, -21.0236, 2.89, 0.35], ["sgr_m", 18.2294, -21.0589, 3.86, 0.23],
    ["sco_a", 16.4901, -26.432, 1.06, 1.83], ["sco_b", 16.0906, -19.8056, 2.62, -0.07], ["sco_d", 16.0056, -22.6217, 2.32, -0.12], ["sco_p", 15.9809, -26.1142, 2.89, -0.19],
    ["sco_s", 16.3532, -25.5928, 2.89, 0.13], ["sco_t", 16.598, -28.2161, 2.82, -0.25], ["sco_e", 16.8361, -34.2933, 2.29, 1.15], ["sco_m", 16.8645, -38.0475, 3.08, -0.2],
    ["sco_z", 16.9097, -42.3614, 3.62, 1.37], ["sco_eta", 17.2026, -43.2392, 3.32, 0.41], ["sco_th", 17.622, -42.9978, 1.86, 0.4], ["sco_i", 17.7931, -40.1269, 2.99, 0.51],
    ["sco_k", 17.7081, -39.03, 2.39, -0.22], ["sco_l", 17.5601, -37.1038, 1.62, -0.22], ["sco_u", 17.5127, -37.2958, 2.7, -0.22], ["sco_r", 15.9481, -29.2142, 3.87, -0.2],
    ["lib_a", 14.848, -16.0418, 2.75, 0.15], ["lib_b", 15.2834, -9.383, 2.61, -0.11], ["lib_s", 15.0678, -25.282, 3.29, 1.7], ["lib_g", 15.5921, -14.7895, 3.91, 1.01],
    ["vir_a", 13.4199, -11.1614, 0.97, -0.23], ["vir_g", 12.6943, -1.4494, 2.74, 0.36], ["vir_e", 13.0363, 10.9592, 2.85, 0.94], ["vir_z", 13.5782, -0.5958, 3.37, 0.11],
    ["vir_d", 12.9267, 3.3975, 3.38, 1.58], ["vir_b", 11.8449, 1.7647, 3.61, 0.55], ["vir_eta", 12.3318, -0.6667, 3.89, 0.02], ["vir_n", 11.7643, 6.5292, 4.04, 1.51],
    ["vir_i", 14.2669, -6.0006, 4.08, 0.52], ["vir_m", 14.7177, -5.6583, 3.88, 0.38], ["vir_109", 14.7708, 1.8928, 3.72, -0.01], ["vir_th", 13.1658, -5.5389, 4.38, -0.01],
    ["leo_a", 10.1395, 11.9672, 1.36, -0.09], ["leo_b", 11.8177, 14.572, 2.14, 0.09], ["leo_g", 10.3329, 19.8415, 2.01, 1.13], ["leo_d", 11.2351, 20.5237, 2.56, 0.12],
    ["leo_e", 9.7642, 23.7742, 2.98, 0.81], ["leo_th", 11.2373, 15.4295, 3.33, -0.01], ["leo_z", 10.2782, 23.4173, 3.44, 0.31], ["leo_eta", 10.1222, 16.7625, 3.48, -0.03],
    ["leo_m", 9.8794, 26.0069, 3.88, 1.22],
    ["uma_a", 11.0621, 61.751, 1.79, 1.07], ["uma_b", 11.0307, 56.3824, 2.37, -0.02], ["uma_g", 11.8972, 53.6948, 2.44, 0.04], ["uma_d", 12.2571, 57.0326, 3.31, 0.08],
    ["uma_e", 12.9005, 55.9598, 1.77, -0.02], ["uma_z", 13.3988, 54.9254, 2.27, 0.02], ["uma_eta", 13.7923, 49.3133, 1.86, -0.1], ["uma_psi", 11.1611, 44.4985, 3.01, 1.14],
    ["uma_m", 10.3721, 41.4995, 3.05, 1.59], ["uma_i", 8.9868, 48.0419, 3.14, 0.22], ["uma_th", 9.5476, 51.6773, 3.17, 0.46], ["uma_n", 11.308, 33.0943, 3.48, 1.4],
    ["uma_o", 8.5044, 60.7181, 3.36, 0.85], ["uma_l", 10.285, 42.9144, 3.45, 0.03], ["uma_k", 9.0604, 47.1567, 3.6, 0.01], ["uma_c", 11.7675, 47.7794, 3.71, 1.18],
    ["uma_xi", 11.3031, 31.5292, 3.79, 0.59], ["uma_u", 9.8498, 59.0387, 3.8, 0.28], ["uma_h", 9.5255, 63.0619, 3.67, 0.33],
    ["umi_a", 2.5303, 89.2641, 1.98, 0.6], ["umi_b", 14.8451, 74.1555, 2.08, 1.47], ["umi_g", 15.3455, 71.834, 3.05, 0.05], ["umi_d", 17.5369, 86.5864, 4.35, 0.02],
    ["umi_e", 16.7662, 82.0373, 4.21, 0.89], ["umi_z", 15.7343, 77.7945, 4.32, 0.04], ["umi_eta", 16.2918, 75.7553, 4.95, 0.37],
    ["dra_g", 17.9434, 51.4889, 2.24, 1.52], ["dra_b", 17.5072, 52.3014, 2.79, 0.98], ["dra_eta", 16.3999, 61.5142, 2.74, 0.91], ["dra_xi", 17.8921, 56.8728, 3.75, 1.18],
    ["dra_d", 19.2093, 67.6617, 3.07, 1.0], ["dra_z", 17.1464, 65.7147, 3.17, -0.12], ["dra_i", 15.4155, 58.9661, 3.29, 1.16], ["dra_a", 14.0731, 64.3758, 3.65, -0.05],
    ["dra_k", 12.5581, 69.7883, 3.87, -0.13], ["dra_l", 11.5234, 69.3311, 3.84, 1.62], ["dra_c", 18.3509, 72.7328, 3.57, 0.49], ["dra_e", 19.8029, 70.2681, 3.83, 0.89],
    ["boo_a", 14.261, 19.1825, -0.05, 1.23], ["boo_e", 14.7498, 27.0742, 2.37, 0.97], ["boo_eta", 13.9114, 18.3978, 2.68, 0.58], ["boo_g", 14.5346, 38.3083, 3.03, 0.19],
    ["boo_d", 15.2584, 33.3147, 3.47, 0.95], ["boo_b", 15.0324, 40.3906, 3.49, 0.97], ["boo_z", 14.6858, 13.7283, 3.78, 0.05], ["boo_r", 14.5305, 30.3714, 3.58, 1.3],
    ["crb_a", 15.5781, 26.7147, 2.23, -0.02], ["crb_b", 15.4638, 29.1058, 3.68, 0.28], ["crb_th", 15.5488, 31.3592, 4.14, -0.13], ["crb_g", 15.7124, 26.2956, 3.81, 0.0],
    ["crb_d", 15.8266, 26.0683, 4.59, 0.8], ["crb_e", 15.9598, 26.8778, 4.15, 1.23],
    ["her_b", 16.5037, 21.4896, 2.77, 0.94], ["her_z", 16.6881, 31.6027, 2.81, 0.65], ["her_a", 17.2441, 14.3903, 3.35, 1.44], ["her_d", 17.2505, 24.8392, 3.14, 0.08],
    ["her_p", 17.2508, 36.8092, 3.16, 1.44], ["her_m", 17.7743, 27.7206, 3.42, 0.75], ["her_eta", 16.7149, 38.9222, 3.53, 0.92], ["her_e", 17.0048, 30.9264, 3.92, -0.01],
    ["her_g", 16.3653, 19.1531, 3.75, 0.27],
    ["oph_a", 17.5822, 12.56, 2.07, 0.16], ["oph_eta", 17.173, -15.7248, 2.43, 0.06], ["oph_z", 16.6193, -10.5672, 2.56, 0.02], ["oph_d", 16.2391, -3.6944, 2.74, 1.58],
    ["oph_b", 17.7246, 4.5672, 2.77, 1.16], ["oph_k", 16.9611, 9.375, 3.2, 1.15], ["oph_e", 16.3054, -4.6925, 3.24, 0.97], ["oph_th", 17.3668, -24.9994, 3.27, -0.19],
    ["oph_n", 17.9838, -9.7736, 3.32, 0.99],
    ["ser_a", 15.7378, 6.4256, 2.63, 1.17], ["ser_m", 15.827, -3.4303, 3.53, -0.04], ["ser_e", 15.8469, 4.4778, 3.71, 0.15], ["ser_d", 15.58, 10.5389, 3.8, 0.26],
    ["ser_b", 15.7698, 15.4219, 3.65, 0.06], ["ser_g", 15.9409, 15.6617, 3.85, 0.48], ["ser_eta", 18.3552, -2.8989, 3.26, 0.94], ["ser_th", 18.937, 4.2036, 4.62, 0.17],
    ["ser_xi", 17.6265, -15.3986, 3.54, 0.26],
    ["ari_a", 2.1196, 23.4624, 2.01, 1.15], ["ari_b", 1.9107, 20.808, 2.64, 0.13], ["ari_g", 1.8922, 19.2937, 3.86, -0.04], ["ari_41", 2.8331, 27.2606, 3.61, -0.1],
    ["cet_a", 3.038, 4.0897, 2.54, 1.64], ["cet_b", 0.7265, -17.9866, 2.04, 1.02], ["cet_o", 2.3224, -2.9776, 3.04, 1.42], ["cet_g", 2.7217, 3.2358, 3.47, 0.09],
    ["cet_d", 2.658, 0.3286, 4.07, -0.22], ["cet_i", 0.3238, -8.8239, 3.56, 1.22], ["cet_eta", 1.1432, -10.1822, 3.45, 1.16], ["cet_th", 1.4004, -8.1831, 3.6, 1.06],
    ["cet_t", 1.7345, -15.9375, 3.5, 0.72], ["cet_z", 1.8577, -10.335, 3.73, 1.14],
    ["psc_eta", 1.5247, 15.3458, 3.62, 0.97], ["psc_g", 23.2861, 3.2822, 3.7, 0.92], ["psc_w", 23.9885, 6.8636, 4.01, 0.42], ["psc_a", 2.0341, 2.7636, 3.82, 0.03],
    ["psc_e", 1.0491, 7.89, 4.27, 0.96],
    ["aqr_b", 21.526, -5.5711, 2.9, 0.83], ["aqr_a", 22.0964, -0.3197, 2.95, 0.98], ["aqr_d", 22.9108, -15.8208, 3.27, 0.05], ["aqr_z", 22.4806, -0.0203, 3.65, 0.4],
    ["aqr_g", 22.3609, -1.3872, 3.84, -0.05], ["aqr_eta", 22.5893, -0.1175, 4.02, -0.09], ["aqr_l", 22.8769, -7.5797, 3.74, 1.64], ["aqr_e", 20.7946, -9.4958, 3.77, 0.0],
    ["cap_a", 20.3009, -12.5447, 3.57, 0.94], ["cap_b", 20.3502, -14.7814, 3.08, 0.79], ["cap_d", 21.784, -16.1272, 2.81, 0.29], ["cap_g", 21.6682, -16.6622, 3.67, 0.32],
    ["cap_z", 21.4444, -22.4114, 3.74, 1.0], ["cap_th", 21.0991, -17.2328, 4.07, -0.01], ["cap_w", 20.8637, -26.9192, 4.11, 1.64], ["cap_psi", 20.7682, -25.2708, 4.14, 0.43],
    ["psa_a", 22.9608, -29.6222, 1.16, 0.09],
    ["gru_a", 22.1372, -46.9611, 1.74, -0.07], ["gru_b", 22.7111, -46.8847, 2.07, 1.6], ["gru_g", 21.8988, -37.365, 3.01, -0.12], ["gru_e", 22.8093, -51.3169, 3.49, 0.08],
    ["gru_d", 22.4878, -43.4958, 3.97, 1.03], ["gru_z", 23.0147, -52.7542, 4.12, 0.98],
    ["phe_a", 0.4381, -42.3061, 2.4, 1.09], ["phe_b", 1.1014, -46.7186, 3.31, 0.89], ["phe_g", 1.4728, -43.3183, 3.41, 1.57],
    ["eri_a", 1.6286, -57.2367, 0.46, -0.16], ["eri_b", 5.1308, -5.0864, 2.79, 0.13], ["eri_th", 2.971, -40.3047, 2.88, 0.14], ["eri_g", 3.9672, -13.5086, 2.95, 1.59],
    ["eri_d", 3.7208, -9.7633, 3.52, 0.92], ["eri_e", 3.5488, -9.4583, 3.73, 0.88], ["eri_eta", 2.9405, -8.8981, 3.89, 1.11], ["eri_t4", 3.3253, -21.7578, 3.69, 1.62],
    ["eri_ph", 2.2752, -51.5122, 3.56, -0.12], ["eri_c", 1.9326, -51.6089, 3.7, 0.85],
    ["col_a", 5.6608, -34.0742, 2.65, -0.12], ["col_b", 5.8493, -35.7683, 3.12, 1.16],
    ["lep_a", 5.5455, -17.8222, 2.58, 0.21], ["lep_b", 5.4708, -20.7594, 2.84, 0.82], ["lep_e", 5.091, -22.3711, 3.19, 1.46], ["lep_m", 5.2155, -16.2056, 3.31, -0.11],
    ["lep_z", 5.7826, -14.8219, 3.55, 0.1], ["lep_g", 5.7411, -22.4483, 3.59, 0.47], ["lep_d", 5.8554, -20.8792, 3.81, 0.99], ["lep_eta", 5.9401, -14.1678, 3.71, 0.33],
    ["car_a", 6.3992, -52.6958, -0.74, 0.15], ["car_b", 9.22, -69.7172, 1.67, 0.07], ["car_e", 8.3752, -59.5097, 1.86, 1.28], ["car_i", 9.2848, -59.2753, 2.21, 0.18],
    ["car_th", 10.7159, -64.3944, 2.76, -0.22], ["car_u", 9.785, -65.0719, 2.97, 0.27], ["car_w", 10.229, -70.0381, 3.29, -0.08],
    ["vel_g", 8.1589, -47.3367, 1.83, -0.22], ["vel_d", 8.745, -54.7083, 1.96, 0.04], ["vel_l", 9.1333, -43.4325, 2.21, 1.66], ["vel_k", 9.3686, -55.0106, 2.47, -0.14],
    ["vel_m", 10.7795, -49.42, 2.69, 0.9], ["vel_ph", 9.9477, -54.5678, 3.54, -0.08], ["vel_psi", 9.5117, -40.4667, 3.6, 0.36],
    ["pup_z", 8.0597, -40.0033, 2.21, -0.27], ["pup_p", 7.2857, -37.0975, 2.7, 1.62], ["pup_r", 8.1257, -24.3042, 2.81, 0.43], ["pup_t", 6.8323, -50.6147, 2.94, 1.2],
    ["pup_n", 6.6294, -43.1961, 3.17, -0.11], ["pup_s", 7.4872, -43.3014, 3.25, 1.51], ["pup_xi", 7.8216, -24.8597, 3.34, 1.24],
    ["cen_a", 14.6601, -60.834, -0.27, 0.71], ["cen_b", 14.0637, -60.373, 0.61, -0.23], ["cen_th", 14.1114, -36.37, 2.06, 1.01], ["cen_g", 12.6919, -48.9597, 2.17, -0.01],
    ["cen_e", 13.6648, -53.4664, 2.3, -0.22], ["cen_eta", 14.5918, -42.1578, 2.35, -0.19], ["cen_z", 13.9257, -47.2883, 2.55, -0.18], ["cen_d", 12.1393, -50.7222, 2.52, -0.12],
    ["cen_i", 13.3433, -36.7122, 2.75, 0.04], ["cen_k", 14.986, -42.1042, 3.13, -0.2],
    ["cru_a", 12.4433, -63.0991, 0.76, -0.24], ["cru_b", 12.7954, -59.6886, 1.25, -0.23], ["cru_g", 12.5194, -57.1131, 1.64, 1.6], ["cru_d", 12.2524, -58.7489, 2.79, -0.23],
    ["cru_e", 12.356, -60.4011, 3.59, 1.42],
    ["lup_a", 14.6988, -47.3883, 2.3, -0.2], ["lup_b", 14.9755, -43.1339, 2.68, -0.22], ["lup_g", 15.5857, -41.1667, 2.78, -0.2], ["lup_d", 15.3562, -40.6475, 3.22, -0.22],
    ["ara_a", 17.5307, -49.8761, 2.84, -0.17], ["ara_b", 17.4217, -55.53, 2.84, 1.46], ["ara_z", 16.977, -55.99, 3.13, 1.6], ["ara_g", 17.4232, -56.3778, 3.34, -0.13],
    ["tra_a", 16.8111, -69.0277, 1.91, 1.44], ["tra_b", 15.919, -63.4306, 2.85, 0.32], ["tra_g", 15.3152, -68.6794, 2.89, 0.0],
    ["pav_a", 20.4275, -56.735, 1.94, -0.12],
    ["crv_g", 12.2634, -17.5419, 2.59, -0.11], ["crv_b", 12.5731, -23.3967, 2.65, 0.89], ["crv_d", 12.4977, -16.5156, 2.95, -0.05], ["crv_e", 12.1687, -22.6197, 3.0, 1.33],
    ["crv_a", 12.1402, -24.7289, 4.02, 0.32],
    ["crt_d", 11.3223, -14.7786, 3.56, 1.12], ["crt_a", 10.9963, -18.2989, 4.07, 1.09], ["crt_g", 11.4147, -17.6839, 4.06, 0.21], ["crt_b", 11.1943, -22.8258, 4.46, 0.03],
    ["hya_a", 9.4598, -8.6586, 1.98, 1.44], ["hya_g", 13.3154, -23.1714, 3.0, 0.92], ["hya_z", 8.9232, 5.9456, 3.11, 1.0], ["hya_n", 10.8271, -16.1936, 3.11, 1.25],
    ["hya_p", 14.1062, -26.6822, 3.27, 1.12], ["hya_e", 8.7796, 6.4189, 3.38, 0.68], ["hya_i", 9.6643, -1.1428, 3.91, 1.32], ["hya_d", 8.6276, 5.7039, 4.16, 0.0],
    ["hya_eta", 8.7204, 3.3986, 4.3, -0.2], ["hya_th", 9.2394, 2.3142, 3.88, -0.06], ["hya_l", 10.1765, -12.3542, 3.61, 1.01], ["hya_m", 10.4348, -16.8364, 3.81, 1.48],
    ["hya_xi", 11.55, -31.8575, 3.54, 0.94],
    ["cnc_b", 8.2753, 9.1856, 3.52, 1.48], ["cnc_d", 8.7448, 18.1542, 3.94, 1.08], ["cnc_g", 8.7214, 21.4686, 4.66, 0.02], ["cnc_i", 8.7783, 28.76, 4.02, 1.01],
    ["cnc_a", 8.9748, 11.8578, 4.26, 0.14],
    ["cvn_a", 12.9338, 38.3184, 2.9, -0.12], ["cvn_b", 12.5624, 41.3575, 4.26, 0.59],
    ["com_b", 13.1979, 27.8781, 4.26, 0.57], ["com_a", 13.1665, 17.5294, 4.32, 0.45], ["com_g", 12.449, 28.2683, 4.35, 1.13],
    ["cep_a", 21.3096, 62.5856, 2.45, 0.22], ["cep_g", 23.6558, 77.6325, 3.21, 1.03], ["cep_b", 21.4777, 70.5608, 3.23, -0.22], ["cep_z", 22.1809, 58.2014, 3.35, 1.57],
    ["cep_eta", 20.7548, 61.8389, 3.41, 0.92], ["cep_i", 22.828, 66.2006, 3.52, 1.05], ["cep_d", 22.4862, 58.4153, 4.07, 0.6],
    ["del_b", 20.6258, 14.5953, 3.63, 0.44], ["del_a", 20.6606, 15.9119, 3.77, -0.06], ["del_g", 20.7776, 16.1242, 4.27, 1.04], ["del_d", 20.7243, 15.0747, 4.43, 0.32],
    ["del_e", 20.5536, 11.3033, 4.03, -0.13],
    ["sge_g", 19.9793, 19.4922, 3.47, 1.57], ["sge_d", 19.7898, 18.5342, 3.82, 1.41], ["sge_a", 19.6683, 18.0139, 4.37, 0.78], ["sge_b", 19.6829, 17.4758, 4.37, 1.05],
    ["tri_b", 2.159, 34.9873, 3.0, 0.14], ["tri_a", 1.8847, 29.5789, 3.41, 0.49], ["tri_g", 2.2886, 33.8472, 4.01, 0.02]
  ];

  const CONSTELLATIONS = [
    ["ori", ["الجبار", "Orion"], "ori_a-ori_g ori_a-ori_z ori_g-ori_d ori_d-ori_e ori_e-ori_z ori_z-ori_k ori_d-ori_b ori_a-ori_l ori_l-ori_g ori_g-ori_p3 ori_p3-ori_p2 ori_p2-ori_p1 ori_p3-ori_p4 ori_p4-ori_p5 ori_a-ori_m ori_m-ori_x ori_x-ori_c2 ori_c2-ori_c1 ori_x-ori_n"],
    ["tau", ["الثور", "Taurus"], "tau_g-tau_d tau_d-tau_e tau_e-tau_b tau_g-tau_t tau_t-tau_a tau_a-tau_z tau_g-tau_l tau_l-tau_xi tau_xi-tau_o"],
    ["gem", ["التوأمان", "Gemini"], "gem_a-gem_t gem_t-gem_th gem_t-gem_e gem_e-gem_m gem_m-gem_eta gem_b-gem_u gem_u-gem_i gem_i-gem_t gem_u-gem_d gem_d-gem_z gem_z-gem_g gem_d-gem_l gem_l-gem_xi gem_b-gem_k"],
    ["cma", ["الكلب الأكبر", "Canis Major"], "cma_b-cma_a cma_a-cma_th cma_a-cma_o2 cma_o2-cma_d cma_d-cma_eta cma_d-cma_e cma_e-cma_z cma_o1-cma_o2 cma_e-cma_s"],
    ["cmi", ["الكلب الأصغر", "Canis Minor"], "cmi_a-cmi_b"],
    ["aur", ["ممسك الأعنة", "Auriga"], "aur_a-aur_b aur_b-aur_th aur_th-tau_b tau_b-aur_i aur_i-aur_a aur_a-aur_e aur_e-aur_z aur_z-aur_eta"],
    ["per", ["حامل رأس الغول", "Perseus"], "per_eta-per_g per_g-per_a per_a-per_d per_d-per_n per_n-per_e per_e-per_xi per_xi-per_z per_z-per_o per_a-per_k per_k-per_b per_b-per_r"],
    ["cas", ["ذات الكرسي", "Cassiopeia"], "cas_b-cas_a cas_a-cas_g cas_g-cas_d cas_d-cas_e"],
    ["and", ["المرأة المسلسلة", "Andromeda"], "and_a-and_d and_d-and_b and_b-and_g and_b-and_m and_m-and_n"],
    ["peg", ["الفرس الأعظم", "Pegasus"], "peg_a-peg_b peg_b-and_a and_a-peg_g peg_g-peg_a peg_a-peg_z peg_z-peg_th peg_th-peg_e peg_b-peg_m peg_m-peg_l peg_b-peg_eta"],
    ["cyg", ["الدجاجة", "Cygnus"], "cyg_a-cyg_g cyg_g-cyg_eta cyg_eta-cyg_b cyg_d-cyg_g cyg_g-cyg_e cyg_e-cyg_z cyg_d-cyg_i cyg_i-cyg_k"],
    ["lyr", ["القيثارة", "Lyra"], "lyr_a-lyr_e lyr_a-lyr_z lyr_z-lyr_b lyr_b-lyr_g lyr_g-lyr_d lyr_d-lyr_z"],
    ["aql", ["العقاب", "Aquila"], "aql_z-aql_g aql_g-aql_a aql_a-aql_b aql_a-aql_d aql_d-aql_l aql_d-aql_eta aql_eta-aql_th"],
    ["sgr", ["القوس", "Sagittarius"], "sgr_g-sgr_d sgr_g-sgr_e sgr_d-sgr_e sgr_d-sgr_l sgr_l-sgr_ph sgr_ph-sgr_d sgr_ph-sgr_z sgr_z-sgr_e sgr_ph-sgr_s sgr_s-sgr_t sgr_t-sgr_z sgr_l-sgr_m sgr_s-sgr_p sgr_e-sgr_eta"],
    ["sco", ["العقرب", "Scorpius"], "sco_b-sco_d sco_d-sco_p sco_p-sco_r sco_d-sco_s sco_s-sco_a sco_a-sco_t sco_t-sco_e sco_e-sco_m sco_m-sco_z sco_z-sco_eta sco_eta-sco_th sco_th-sco_i sco_i-sco_k sco_k-sco_l sco_l-sco_u"],
    ["lib", ["الميزان", "Libra"], "lib_a-lib_b lib_b-lib_g lib_g-lib_a lib_a-lib_s"],
    ["vir", ["العذراء", "Virgo"], "vir_n-vir_b vir_b-vir_eta vir_eta-vir_g vir_g-vir_d vir_d-vir_e vir_g-vir_th vir_th-vir_a vir_a-vir_z vir_z-vir_d vir_a-vir_i vir_i-vir_m vir_z-vir_109"],
    ["leo", ["الأسد", "Leo"], "leo_a-leo_eta leo_eta-leo_g leo_g-leo_z leo_z-leo_m leo_m-leo_e leo_g-leo_d leo_d-leo_b leo_b-leo_th leo_th-leo_d leo_th-leo_a"],
    ["uma", ["الدب الأكبر", "Ursa Major"], "uma_a-uma_b uma_b-uma_g uma_g-uma_d uma_d-uma_a uma_d-uma_e uma_e-uma_z uma_z-uma_eta uma_g-uma_c uma_c-uma_psi uma_psi-uma_m uma_m-uma_l uma_c-uma_n uma_n-uma_xi uma_b-uma_u uma_u-uma_th uma_th-uma_k uma_k-uma_i uma_a-uma_h uma_h-uma_o uma_o-uma_u"],
    ["umi", ["الدب الأصغر", "Ursa Minor"], "umi_a-umi_d umi_d-umi_e umi_e-umi_z umi_z-umi_b umi_b-umi_g umi_g-umi_eta umi_eta-umi_z"],
    ["dra", ["التنين", "Draco"], "dra_g-dra_b dra_b-dra_xi dra_xi-dra_g dra_xi-dra_d dra_d-dra_e dra_e-dra_c dra_c-dra_z dra_z-dra_eta dra_eta-dra_i dra_i-dra_a dra_a-dra_k dra_k-dra_l"],
    ["boo", ["العواء", "Boötes"], "boo_a-boo_e boo_e-boo_d boo_d-boo_b boo_b-boo_g boo_g-boo_r boo_r-boo_a boo_a-boo_eta boo_a-boo_z"],
    ["crb", ["الإكليل الشمالي", "Corona Borealis"], "crb_th-crb_b crb_b-crb_a crb_a-crb_g crb_g-crb_d crb_d-crb_e"],
    ["her", ["الجاثي", "Hercules"], "her_z-her_e her_e-her_p her_p-her_eta her_eta-her_z her_z-her_b her_b-her_g her_e-her_d her_d-her_a her_d-her_m"],
    ["oph", ["الحواء", "Ophiuchus"], "oph_a-oph_k oph_k-oph_d oph_d-oph_e oph_e-oph_z oph_z-oph_eta oph_eta-oph_n oph_n-oph_b oph_b-oph_a oph_eta-oph_th"],
    ["ser", ["الحية", "Serpens"], "ser_g-ser_b ser_b-ser_d ser_d-ser_a ser_a-ser_e ser_e-ser_m ser_xi-ser_eta ser_eta-ser_th"],
    ["ari", ["الحمل", "Aries"], "ari_g-ari_b ari_b-ari_a ari_a-ari_41"],
    ["cet", ["قيطس", "Cetus"], "cet_a-cet_g cet_g-cet_d cet_d-cet_o cet_o-cet_z cet_z-cet_t cet_t-cet_b cet_b-cet_i cet_i-cet_eta cet_eta-cet_th cet_th-cet_z"],
    ["psc", ["الحوت", "Pisces"], "psc_g-psc_w psc_w-psc_e psc_e-psc_a psc_a-psc_eta"],
    ["aqr", ["الدلو", "Aquarius"], "aqr_e-aqr_b aqr_b-aqr_a aqr_a-aqr_g aqr_g-aqr_z aqr_z-aqr_eta aqr_eta-aqr_l aqr_l-aqr_d"],
    ["cap", ["الجدي", "Capricornus"], "cap_a-cap_b cap_b-cap_psi cap_psi-cap_w cap_w-cap_z cap_z-cap_d cap_d-cap_g cap_g-cap_th cap_th-cap_b"],
    ["gru", ["الكركي", "Grus"], "gru_g-gru_d gru_d-gru_b gru_b-gru_e gru_e-gru_z gru_a-gru_b gru_a-gru_d"],
    ["phe", ["العنقاء", "Phoenix"], "phe_a-phe_b phe_b-phe_g"],
    ["eri", ["النهر", "Eridanus"], "eri_b-eri_g eri_g-eri_d eri_d-eri_e eri_e-eri_eta eri_eta-eri_t4 eri_t4-eri_th eri_th-eri_ph eri_ph-eri_c eri_c-eri_a"],
    ["col", ["الحمامة", "Columba"], "col_a-col_b"],
    ["lep", ["الأرنب", "Lepus"], "lep_m-lep_a lep_a-lep_b lep_b-lep_e lep_a-lep_z lep_z-lep_eta lep_b-lep_g lep_g-lep_d"],
    ["car", ["القاعدة", "Carina"], "car_e-car_i car_i-car_u car_u-car_th car_th-car_w car_w-car_b car_b-car_u"],
    ["vel", ["الشراع", "Vela"], "vel_g-vel_d vel_d-vel_k vel_k-vel_ph vel_ph-vel_m vel_m-vel_psi vel_psi-vel_l vel_l-vel_g"],
    ["pup", ["الكوثل", "Puppis"], "pup_r-pup_xi pup_xi-pup_p pup_p-pup_n pup_n-pup_t pup_t-pup_s pup_s-pup_p pup_r-pup_z"],
    ["cen", ["قنطورس", "Centaurus"], "cen_a-cen_b cen_b-cen_e cen_e-cen_z cen_z-cen_eta cen_eta-cen_k cen_e-cen_g cen_g-cen_d cen_z-cen_i cen_i-cen_th"],
    ["cru", ["الصليب الجنوبي", "Crux"], "cru_a-cru_g cru_b-cru_d"],
    ["lup", ["الذئب", "Lupus"], "lup_a-lup_b lup_b-lup_d lup_d-lup_g"],
    ["ara", ["المجمرة", "Ara"], "ara_a-ara_b ara_b-ara_g ara_b-ara_z"],
    ["tra", ["المثلث الجنوبي", "Triangulum Australe"], "tra_a-tra_b tra_b-tra_g tra_g-tra_a"],
    ["crv", ["الغراب", "Corvus"], "crv_g-crv_d crv_d-crv_b crv_b-crv_e crv_e-crv_g crv_e-crv_a"],
    ["crt", ["الباطية", "Crater"], "crt_a-crt_d crt_d-crt_g crt_g-crt_b crt_b-crt_a"],
    ["hya", ["الشجاع", "Hydra"], "hya_d-hya_e hya_e-hya_z hya_z-hya_eta hya_eta-hya_d hya_z-hya_th hya_th-hya_i hya_i-hya_a hya_a-hya_l hya_l-hya_m hya_m-hya_n hya_n-hya_xi hya_xi-hya_g hya_g-hya_p"],
    ["cnc", ["السرطان", "Cancer"], "cnc_b-cnc_d cnc_d-cnc_g cnc_g-cnc_i cnc_d-cnc_a"],
    ["cvn", ["كلاب الصيد", "Canes Venatici"], "cvn_a-cvn_b"],
    ["com", ["الهلبة", "Coma Berenices"], "com_a-com_b com_b-com_g"],
    ["cep", ["قيفاوس", "Cepheus"], "cep_a-cep_b cep_b-cep_g cep_g-cep_i cep_i-cep_z cep_z-cep_a cep_a-cep_eta cep_z-cep_d cep_i-cep_b"],
    ["del", ["الدلفين", "Delphinus"], "del_e-del_b del_b-del_a del_a-del_g del_g-del_d del_d-del_b"],
    ["sge", ["السهم", "Sagitta"], "sge_g-sge_d sge_d-sge_a sge_d-sge_b"],
    ["tri", ["المثلث", "Triangulum"], "tri_a-tri_b tri_b-tri_g tri_g-tri_a"]
  ];

  const STAR_NAMES = {
    cma_a: ["الشعرى اليمانية", "Sirius"], car_a: ["سهيل", "Canopus"], cen_a: ["رجل قنطورس", "Rigil Kentaurus"], boo_a: ["السماك الرامح", "Arcturus"],
    lyr_a: ["النسر الواقع", "Vega"], aur_a: ["العيوق", "Capella"], ori_b: ["رجل الجبار", "Rigel"], cmi_a: ["الشعرى الشامية", "Procyon"],
    ori_a: ["منكب الجوزاء", "Betelgeuse"], eri_a: ["آخر النهر", "Achernar"], cen_b: ["حضار", "Hadar"], aql_a: ["النسر الطائر", "Altair"],
    cru_a: ["أكروكس", "Acrux"], tau_a: ["الدبران", "Aldebaran"], vir_a: ["السماك الأعزل", "Spica"], sco_a: ["قلب العقرب", "Antares"],
    gem_b: ["رأس التوأم المؤخر", "Pollux"], psa_a: ["فم الحوت", "Fomalhaut"], cyg_a: ["ذنب الدجاجة", "Deneb"], cru_b: ["ميموزا", "Mimosa"],
    leo_a: ["قلب الأسد", "Regulus"], cma_e: ["العذارى", "Adhara"], gem_a: ["رأس التوأم المقدم", "Castor"], sco_l: ["الشولة", "Shaula"],
    ori_g: ["بيلاتريكس", "Bellatrix"], tau_b: ["النطح", "Elnath"], ori_e: ["النظام", "Alnilam"], ori_z: ["النطاق", "Alnitak"], ori_d: ["المنطقة", "Mintaka"],
    uma_a: ["الدب", "Dubhe"], uma_e: ["أليوث", "Alioth"], per_a: ["مرفق الثريا", "Mirfak"], per_b: ["رأس الغول", "Algol"], umi_a: ["الجدي (نجم القطب)", "Polaris"],
    tau_eta: ["الثريا", "Pleiades"], umi_b: ["الكوكب", "Kochab"], hya_a: ["الفرد", "Alphard"], ari_a: ["الحمل", "Hamal"], leo_b: ["ذنب الأسد", "Denebola"],
    oph_a: ["رأس الحواء", "Rasalhague"], dra_g: ["التنين", "Eltanin"], and_a: ["سرة الفرس", "Alpheratz"], and_b: ["المئزر", "Mirach"],
    peg_a: ["مركب", "Markab"], peg_b: ["الساق", "Scheat"], peg_e: ["أنف الفرس", "Enif"], uma_eta: ["القائد", "Alkaid"], cyg_b: ["منقار الدجاجة", "Albireo"],
    cyg_g: ["صدر الدجاجة", "Sadr"], lib_a: ["الزبانى الجنوبي", "Zubenelgenubi"], lib_b: ["الزبانى الشمالي", "Zubeneschamali"], sgr_e: ["القوس الجنوبي", "Kaus Australis"],
    ori_k: ["سيف الجبار", "Saiph"], aur_b: ["منكب ذي العنان", "Menkalinan"], gru_a: ["النير", "Alnair"], cet_b: ["الضفدع الثاني", "Diphda"],
    cet_a: ["المنخر", "Menkar"], cet_o: ["ميرا", "Mira"], leo_g: ["الجبهة", "Algieba"], lep_a: ["الأرنب", "Arneb"], cma_d: ["الوزن", "Wezen"],
    cma_eta: ["العذرة", "Aludra"], cma_b: ["المرزم", "Mirzam"], ser_a: ["عنق الحية", "Unukalhai"], oph_eta: ["السابق", "Sabik"], crb_a: ["الفكة", "Alphecca"],
    boo_e: ["الإزار", "Izar"], cas_b: ["الكف الخضيب", "Caph"], cas_a: ["الصدر", "Schedar"], phe_a: ["العنقاء", "Ankaa"], pav_a: ["الطاووس", "Peacock"],
    crv_g: ["الجناح", "Gienah"], crv_d: ["الغراب", "Algorab"], dra_a: ["الثعبان", "Thuban"], cep_a: ["الذراع اليمين", "Alderamin"], cap_d: ["ذنب الجدي", "Deneb Algedi"],
    aqr_b: ["سعد السعود", "Sadalsuud"], aqr_a: ["سعد الملك", "Sadalmelik"], aql_b: ["الشاهين", "Alshain"], cen_th: ["منكنت", "Menkent"], tra_a: ["أتريا", "Atria"],
    car_b: ["ميابلاسيدوس", "Miaplacidus"], car_e: ["أفيور", "Avior"], vel_g: ["ريجور", "Regor"]
  };

  const DEEP_SKY = [
    ["m31", 0.7122, 41.2692, 3.4, ["مجرة المرأة المسلسلة", "Andromeda Galaxy"]],
    ["m42", 5.5881, -5.3911, 4.0, ["سديم الجبار", "Orion Nebula"]],
    ["m44", 8.6733, 19.6667, 3.7, ["عنقود خلية النحل", "Beehive Cluster"]],
    ["m7", 17.8967, -34.7933, 3.3, ["عنقود بطليموس", "Ptolemy Cluster"]],
    ["omegacen", 13.4464, -47.4794, 3.9, ["أوميغا قنطورس", "Omega Centauri"]]
  ];

  window.GUIDE_DATA = { IMAGES, REGIONS, PLACES, SKY: { STARS, CONSTELLATIONS, STAR_NAMES, DEEP_SKY } };
})();

// #i18n.js
(() => {
  "use strict";

  window.GUIDE_I18N = {
    brand: ["دليل السعودية", "Saudi Guide"],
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

    auth_title_login: ["سجّل دخولك", "Sign in"],
    auth_title_register: ["أنشئ حسابك", "Create your account"],
    auth_tab_login: ["دخول", "Sign in"],
    auth_tab_register: ["حساب جديد", "New account"],
    auth_username: ["اسم المستخدم", "Username"],
    auth_password: ["كلمة المرور", "Password"],
    auth_display: ["اسمك (اختياري)", "Your name (optional)"],
    auth_show: ["إظهار", "Show"],
    auth_hide: ["إخفاء", "Hide"],
    auth_submit_login: ["ادخل", "Sign in"],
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

    title_home: ["دليل السعودية | سبع مناطق وسماء حقيقية", "Saudi Guide | Seven regions under a real sky"],
    desc_home: ["دليل سياحي تفاعلي لسبع مناطق في المملكة: معالم، ومخطط رحلات، وطقس وسماء حقيقيان.", "An interactive guide to seven Saudi regions: landmarks, a trip planner, and real weather and skies."],
    home_place: ["المملكة العربية السعودية", "Kingdom of Saudi Arabia"],
    home_h1: ["اكتشف السعودية", "Discover Saudi"],
    home_lead: ["سبع مناطق لكل منها هويتها، وتسعة وعشرون معلمًا بين الصحراء والجبال والبحر، وسماء حقيقية تتحرك فوقها الآن.", "Seven regions, each with its own identity, twenty-nine landmarks between desert, mountains and sea, and a real sky turning above them right now."],
    home_explore: ["استكشف المناطق", "Explore the regions"],
    home_plan: ["خطّط رحلتك", "Plan your trip"],
    home_regions_title: ["سبع مناطق، سبع هويات", "Seven regions, seven identities"],
    home_regions_lead: ["لكل منطقة تصميمها الخاص المستوحى من عمارتها وألوانها، وطقسها الذي تراه الآن على صورها.", "Each region has its own design drawn from its architecture and colours, and the weather you see on its photos is happening now."],
    stat_regions: ["مناطق في الدليل", "regions in the guide"],
    stat_places: ["معلمًا بين التاريخ والطبيعة", "landmarks of history and nature"],
    stat_unesco: ["مواقع تراث عالمي لليونسكو", "UNESCO World Heritage Sites"],
    stat_stars: ["نجمًا بموقعه الحقيقي في سماء الموقع", "stars at their true positions in our sky"],
    stats_title: ["الدليل في أرقام", "The guide in numbers"],
    stats_lead: ["كل ما في هذا الدليل مبني على بيانات حقيقية: مواقع المعالم، والطقس، وحتى النجوم.", "Everything here is built on real data: landmark locations, the weather and even the stars."],
    home_featured_title: ["ثلاثة أماكن لا تفوّتها", "Three places not to miss"],
    all_places: ["كل الأماكن", "All places"],
    home_cta_title: ["رتّب رحلتك يومًا بيوم", "Plan your trip day by day"],
    home_cta_text: ["اختر المنطقة وعدد الأيام ونقترح لك خطة، أو اسحب الأماكن بنفسك. احفظها في حسابك وتابعها في سجل رحلاتك.", "Pick a region and the number of days and we'll suggest a plan, or drag places in yourself. Save it to your account and track it in your trip history."],
    home_cta_btn: ["افتح المخطط", "Open the planner"],
    region_open: ["اكتشف {name}", "Discover {name}"],

    title_region: ["{name} | دليل السعودية", "{name} | Saudi Guide"],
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

    title_places: ["الأماكن | دليل السعودية", "Places | Saudi Guide"],
    desc_places: ["خريطة تفاعلية لمعالم سبع مناطق في المملكة مع وصف كل مكان ومدة زيارته وتكلفته.", "An interactive map of landmarks across seven Saudi regions, with descriptions, visit times and costs."],
    places_h1: ["أماكن السعودية", "Places in Saudi Arabia"],
    places_lead: ["تسعة وعشرون معلمًا في سبع مناطق. اختر من الخريطة أو القائمة، واستمع للوصف، وأضف ما يعجبك إلى رحلتك.", "Twenty-nine landmarks across seven regions. Pick from the map or the list, listen to the description and add favourites to your trip."],
    explorer_title: ["مستكشف الأماكن", "Place explorer"],
    filter_region: ["تصفية حسب المنطقة", "Filter by region"],
    filter_type: ["تصفية حسب النوع", "Filter by type"],
    search_ph: ["ابحث عن مكان", "Search for a place"],
    all_title: ["كل الأماكن", "All places"],
    no_results: ["لا يوجد مكان بهذا الاسم. جرّب كلمة أخرى أو اختر «الكل».", "No place matches. Try another word or choose “All”."],
    prices_note: ["الأسعار تقريبية وقد تتغير حسب الموسم، فتحقق من المصادر الرسمية قبل الزيارة.", "Prices are approximate and change with the season, so check official sources before you go."],

    title_planner: ["خطّط رحلتك | دليل السعودية", "Plan your trip | Saudi Guide"],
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

    title_tips: ["نصائح الرحلة | دليل السعودية", "Travel tips | Saudi Guide"],
    desc_tips: ["أفضل وقت لزيارة كل منطقة، ونصائح عملية، وقائمة تجهيز الحقيبة.", "The best time to visit each region, practical advice and a packing list."],
    tips_h1: ["نصائح قبل أن تنطلق", "Tips before you set off"],
    tips_lead: ["متى تزور كل منطقة، وماذا تحمل في حقيبتك، وكيف تتنقل بين معالمها.", "When to visit each region, what to pack and how to get around."],
    climate_title: ["متى تزور؟", "When to visit?"],
    climate_text: ["المملكة واسعة ومناخها متنوع: الشتاء معتدل في أغلب المناطق، والصيف حار جدًا في الوسط والشرق، بينما تبقى مرتفعات <b>عسير</b> لطيفة صيفًا. اختر المنطقة لترى متوسط حرارتها في كل شهر.", "The Kingdom is vast and its climate varies: winters are mild in most regions and summers are very hot in the centre and east, while the highlands of <b>Asir</b> stay pleasant in summer. Choose a region to see its monthly averages."],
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

    title_contact: ["تواصل معنا | دليل السعودية", "Contact | Saudi Guide"],
    desc_contact: ["راسل فريق دليل السعودية واحسب المسافة إلى وجهتك.", "Message the Saudi Guide team and work out the distance to your destination."],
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
    err_message: ["اكتب رسالتك (10 أحرف على الأقل)", "Write your message (at least 10 characters)"],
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

    title_account: ["حسابي | دليل السعودية", "My account | Saudi Guide"],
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

  const bvColor = (bv) => {
    if (bv < -0.1) return [170, 196, 255];
    if (bv < 0.15) return [206, 220, 255];
    if (bv < 0.45) return [244, 244, 255];
    if (bv < 0.75) return [255, 244, 226];
    if (bv < 1.1) return [255, 226, 186];
    if (bv < 1.45) return [255, 204, 150];
    return [255, 178, 118];
  };

  const mulberry = (seed) => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  let catalog = null;
  const buildCatalog = () => {
    if (catalog) return catalog;
    const data = window.GUIDE_DATA.SKY;
    const jd = Astro.jd(Date.now());
    const byId = {};
    const stars = data.STARS.map((s) => {
      const [ra, dec] = Astro.precess(s[1], s[2], jd);
      const star = { id: s[0], ra, dec, mag: s[3], col: bvColor(s[4]), name: data.STAR_NAMES[s[0]] || null, con: s[0].split("_")[0], tw: Math.random() * 6.28, tf: 1.5 + Math.random() * 2.5 };
      byId[s[0]] = star;
      return star;
    });
    const constellations = data.CONSTELLATIONS.map((c) => ({
      id: c[0],
      name: c[1],
      pairs: c[2].split(" ").map((p) => p.split("-").map((id) => byId[id]))
    }));
    const dso = data.DEEP_SKY.map((o) => {
      const [ra, dec] = Astro.precess(o[1], o[2], jd);
      return { id: o[0], ra, dec, mag: o[3], name: o[4] };
    });
    const rnd = mulberry(20261211);
    const gauss = () => {
      let u = 0;
      let v = 0;
      while (u === 0) u = rnd();
      while (v === 0) v = rnd();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    const weightL = (l) => {
      const dl = Math.min(l, 360 - l);
      return 0.22 + 0.6 * Math.exp(-((dl / 48) ** 2)) + 0.32 * Math.exp(-(((l - 78) / 16) ** 2)) + 0.26 * Math.exp(-(((l - 287) / 14) ** 2)) + 0.14 * Math.exp(-(((l - 27) / 8) ** 2)) + 0.08 * Math.exp(-(((l - 135) / 30) ** 2));
    };
    const rift = (l, b) => {
      const ll = l > 180 ? l - 360 : l;
      if (ll > -6 && ll < 82) {
        const center = 1.4 + 9 * Math.max(0, (24 - ll) / 30) ** 1.6;
        const width = 1.7 + (ll < 26 ? 2.4 : 0.6);
        if (Math.abs(b - center) < width) return 0.18;
      }
      const cs = Math.hypot(l - 301, (b + 1) * 1.1);
      if (cs < 3.2) return 0.25;
      return 1;
    };
    const milky = [];
    let guard = 0;
    while (milky.length < 9000 && guard < 90000) {
      guard += 1;
      const l = rnd() * 360;
      if (rnd() > weightL(l) / 1.3) continue;
      const dl = Math.min(l, 360 - l);
      const sigma = 3.2 + 6.5 * Math.exp(-((dl / 22) ** 2)) + 1.2 * Math.exp(-(((l - 78) / 14) ** 2));
      const b = gauss() * sigma;
      if (rnd() > rift(l, b)) continue;
      const [raH, decD] = Astro.galactic(l, b);
      const [ra, dec] = Astro.precess(raH, decD, jd);
      const core = Math.exp(-((dl / 30) ** 2));
      milky.push({ ra, dec, w: 0.5 + rnd() * 0.9 + core * 0.4, warm: core * 0.7 + rnd() * 0.15, big: rnd() < 0.14, s: 0.6 + rnd() * 0.8 });
    }
    const plane = [];
    for (let l = 0; l < 360; l += 3) {
      const [raH, decD] = Astro.galactic(l, 0);
      const [ra, dec] = Astro.precess(raH, decD, jd);
      plane.push({ l, ra, dec, w: weightL(l) });
    }
    catalog = { stars, constellations, dso, milky, plane };
    return catalog;
  };

  const PLANET_STYLE = {
    mercury: [232, 224, 208],
    venus: [255, 252, 236],
    mars: [255, 158, 104],
    jupiter: [255, 242, 214],
    saturn: [255, 230, 170]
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
      this.L = opts.L || ((v) => (Array.isArray(v) ? v[0] : v));
      this.lines = Boolean(opts.lines);
      this.labels = Boolean(opts.labels);
      this.forceNight = false;
      this.forceDay = false;
      this.simNight = false;
      this.speed = 1;
      this.anchorReal = Date.now();
      this.anchorSim = Date.now();
      this.heading = 180;
      this.fovScale = 1;
      this.cloudCover = 0;
      this.state = null;
      this.mwCanvas = document.createElement("canvas");
      this.mwStamp = 0;
      this.mwKey = "";
      this.points = [];
      this.onState = opts.onState || null;
      buildCatalog();
      this.resize();
      this.autoHeading();
    }

    setLocation(lat, lon) {
      this.lat = lat;
      this.lon = lon;
      this.mwKey = "";
      this.autoHeading();
    }

    setSpeed(k) {
      const sim = this.simNow();
      this.anchorSim = sim;
      this.anchorReal = Date.now();
      this.speed = k;
    }

    resetTime() {
      this.speed = 1;
      this.anchorSim = Date.now();
      this.anchorReal = Date.now();
      this.mwKey = "";
    }

    simNow() {
      return this.anchorSim + (Date.now() - this.anchorReal) * this.speed;
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = this.canvas.clientWidth || 300;
      const h = this.canvas.clientHeight || 200;
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      this.canvas.width = Math.round(w * dpr);
      this.canvas.height = Math.round(h * dpr);
      this.mwCanvas.width = Math.round(w * Math.min(dpr, 1.25));
      this.mwCanvas.height = Math.round(h * Math.min(dpr, 1.25));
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
    }

    setHeading(az) {
      this.heading = norm360(az);
      this.basis();
      this.mwKey = "";
    }

    zoom(k) {
      this.fovScale = clamp(this.fovScale * k, 0.6, 4);
      this.layout();
      this.mwKey = "";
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

    autoHeading() {
      const cat = buildCatalog();
      const jd = Astro.jd(this.simNow());
      const lst = Astro.lst(jd, this.lon);
      let best = 180;
      let bestScore = -1;
      for (let a = 0; a < 360; a += 10) {
        let score = 0;
        cat.plane.forEach((p) => {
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
        return { key, alt: Astro.refract(alt), az, mag: p.mag, ra: p.ra, dec: p.dec };
      });
      const dark = this.forceNight || this.simNight ? 1 : this.forceDay ? 0 : clamp((-sunAlt - 1.5) / 15, 0, 1) ** 1.3;
      const moonLight = moonAlt > 0 ? b.moon.illum * Math.sin(Math.min(moonAlt, 50) * RAD) : 0;
      this.state = { now, jd, lst, sunAlt, sunAz, moon: { ...b.moon, alt: Astro.refract(moonAlt), az: moonAz }, planets, dark, moonLight };
      return this.state;
    }

    milkyWay(st, limit) {
      const key = `${Math.round(st.lst * 20)}|${this.heading}|${this.w}|${this.h}|${this.fov.toFixed(2)}|${Math.round(st.dark * 20)}|${Math.round(this.cloudCover * 10)}`;
      if (key === this.mwKey && Date.now() - this.mwStamp < 4000) return;
      this.mwKey = key;
      this.mwStamp = Date.now();
      const c = this.mwCanvas;
      const g = c.getContext("2d");
      const k = c.width / this.w;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, c.width, c.height);
      const strength = st.dark * (1 - 0.75 * Math.min(st.moonLight * 1.6, 1)) * clamp((limit - 3.2) / 2.5, 0, 1);
      if (strength <= 0.02) return;
      g.globalCompositeOperation = "lighter";
      const cat = buildCatalog();
      const sz = Math.max(0.7, this.scale / 520);
      if (!this.sprites) {
        this.sprites = [0, 1].map((warm) => {
          const sp = document.createElement("canvas");
          sp.width = 64;
          sp.height = 64;
          const sg = sp.getContext("2d");
          const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
          const col = warm ? "255,232,200" : "205,218,255";
          grad.addColorStop(0, `rgba(${col},1)`);
          grad.addColorStop(0.35, `rgba(${col},0.45)`);
          grad.addColorStop(1, `rgba(${col},0)`);
          sg.fillStyle = grad;
          sg.fillRect(0, 0, 64, 64);
          return sp;
        });
      }
      cat.milky.forEach((p) => {
        const [alt, az] = Astro.horizontal(p.ra, p.dec, st.lst, this.lat);
        if (alt < -1) return;
        const pt = this.project(alt, az);
        if (!pt) return;
        const ext = clamp(Math.sin(Math.max(alt, 0.5) * RAD) * 2.2, 0.08, 1);
        if (p.big) {
          const r = 16 * sz * k * p.s;
          g.globalAlpha = clamp(strength * ext * 0.085 * p.w, 0, 1);
          g.drawImage(this.sprites[p.warm > 0.35 ? 1 : 0], pt[0] * k - r, pt[1] * k - r, r * 2, r * 2);
        } else {
          const r = 0.9 * sz * k * (0.7 + p.w * 0.4);
          const cr = Math.round(lerp(200, 255, p.warm));
          const cg = Math.round(lerp(212, 236, p.warm));
          const cb = Math.round(lerp(255, 208, p.warm));
          g.globalAlpha = 1;
          g.fillStyle = `rgba(${cr},${cg},${cb},${(strength * ext * 0.16 * p.w).toFixed(3)})`;
          g.fillRect(pt[0] * k - r / 2, pt[1] * k - r / 2, r, r);
        }
      });
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
    }

    draw(time) {
      const st = this.compute();
      const ctx = this.ctx;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.w, this.h);
      this.points = [];
      if (this.mode === "observatory") this.drawGround(st);
      if (st.dark < 0.03) {
        if (this.mode === "observatory") this.drawCompass();
        if (this.onState) this.onState(st);
        return st;
      }
      const limit = 1.2 + 5 * st.dark - 1.6 * Math.min(st.moonLight * 1.5, 1);
      this.milkyWay(st, limit);
      ctx.globalAlpha = 1;
      ctx.drawImage(this.mwCanvas, 0, 0, this.w, this.h);
      const cat = buildCatalog();
      const lstR = st.lst;
      const proj = {};
      const sizeK = clamp(this.scale / 600, 0.75, 1.6);
      cat.stars.forEach((s) => {
        const [alt0, az] = Astro.horizontal(s.ra, s.dec, lstR, this.lat);
        const alt = Astro.refract(alt0);
        if (alt < -0.5) return;
        const pt = this.project(alt, az);
        if (!pt || pt[0] < -20 || pt[0] > this.w + 20 || pt[1] < -20 || pt[1] > this.h + 20) return;
        proj[s.id] = pt;
        const airmass = 1 / (Math.sin(Math.max(alt, 0.2) * RAD) + 0.025 * Math.exp(-11 * Math.sin(Math.max(alt, 0.2) * RAD)));
        const m = s.mag + 0.22 * (airmass - 1);
        if (m > limit) return;
        const amp = 0.06 + 0.3 * (1 - Math.sin(Math.max(alt, 1) * RAD)) ** 2;
        const tw = 1 - amp * (0.5 + 0.5 * Math.sin(time * 0.001 * s.tf + s.tw));
        const rel = limit - m;
        const r = clamp(0.55 + rel * 0.36, 0.55, 3.4) * sizeK;
        const a = clamp((rel + 0.4) / 2.2, 0.18, 1) * tw * st.dark;
        const [cr, cg, cb] = s.col;
        if (m < 1.6) {
          const g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r * 5.5);
          g.addColorStop(0, `rgba(${cr},${cg},${cb},${(a * 0.45).toFixed(3)})`);
          g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(pt[0], pt[1], r * 5.5, 0, 6.2832);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], r, 0, 6.2832);
        ctx.fill();
        if (s.name || m < 2.6) this.points.push({ x: pt[0], y: pt[1], type: "star", obj: s, alt, az, mag: m });
      });
      if (this.lines) this.drawLines(cat, proj, st);
      cat.dso.forEach((o) => {
        const [alt0, az] = Astro.horizontal(o.ra, o.dec, lstR, this.lat);
        const alt = Astro.refract(alt0);
        if (alt < 3 || o.mag > limit - 0.4) return;
        const pt = this.project(alt, az);
        if (!pt) return;
        const g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], 7 * sizeK);
        g.addColorStop(0, `rgba(225,232,255,${(0.32 * st.dark).toFixed(3)})`);
        g.addColorStop(1, "rgba(225,232,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(pt[0], pt[1], 7 * sizeK, 4.5 * sizeK, 0.6, 0, 6.2832);
        ctx.fill();
        this.points.push({ x: pt[0], y: pt[1], type: "dso", obj: o, alt, az, mag: o.mag });
      });
      st.planets.forEach((p) => {
        if (p.alt < -0.5 || p.mag > limit + 0.5) return;
        const pt = this.project(p.alt, p.az);
        if (!pt) return;
        const [cr, cg, cb] = PLANET_STYLE[p.key];
        const r = clamp(1.2 + (limit - p.mag) * 0.34, 1.4, 4) * sizeK;
        const a = clamp(0.5 + st.dark * 0.6, 0.4, 1);
        const g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], r * 6);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${(a * 0.5).toFixed(3)})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], r * 6, 0, 6.2832);
        ctx.fill();
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], r, 0, 6.2832);
        ctx.fill();
        this.points.push({ x: pt[0], y: pt[1], type: "planet", obj: p, alt: p.alt, az: p.az, mag: p.mag });
      });
      this.drawMoon(st, sizeK);
      if (this.labels) this.drawLabels(st);
      if (this.mode === "observatory") this.drawCompass();
      if (this.onState) this.onState(st);
      return st;
    }

    drawLines(cat, proj, st) {
      const ctx = this.ctx;
      ctx.strokeStyle = `rgba(150,180,255,${(0.26 * st.dark).toFixed(3)})`;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      const centers = [];
      cat.constellations.forEach((c) => {
        let sx = 0;
        let sy = 0;
        let n = 0;
        c.pairs.forEach(([a, b]) => {
          const pa = proj[a.id];
          const pb = proj[b.id];
          if (!pa || !pb) return;
          if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) > this.w * 0.45) return;
          ctx.moveTo(pa[0], pa[1]);
          ctx.lineTo(pb[0], pb[1]);
          sx += pa[0] + pb[0];
          sy += pa[1] + pb[1];
          n += 2;
        });
        if (n >= 4) centers.push([sx / n, sy / n, c.name]);
      });
      ctx.stroke();
      if (this.labels) {
        ctx.fillStyle = `rgba(170,195,255,${(0.55 * st.dark).toFixed(3)})`;
        ctx.font = '500 11px "IBM Plex Sans Arabic", Tahoma, sans-serif';
        ctx.textAlign = "center";
        centers.forEach(([x, y, name]) => {
          if (y < this.h * this.horizon - 6) ctx.fillText(this.L(name), x, y);
        });
      }
    }

    drawMoon(st, sizeK) {
      const m = st.moon;
      if (m.alt < -0.6) return;
      const pt = this.project(m.alt, m.az);
      if (!pt) return;
      const ctx = this.ctx;
      const r = Math.max(0.26 * RAD * (this.scale * 2), 6.5 * sizeK);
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
      glow.addColorStop(0, `rgba(240,236,220,${(0.12 + m.illum * 0.22).toFixed(3)})`);
      glow.addColorStop(1, "rgba(240,236,220,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], r * (4 + m.illum * 6), 0, 6.2832);
      ctx.fill();
      ctx.save();
      ctx.translate(pt[0], pt[1]);
      ctx.rotate(ang);
      ctx.fillStyle = `rgba(70,72,82,${(0.35 + 0.4 * st.dark).toFixed(3)})`;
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
      this.points.push({ x: pt[0], y: pt[1], type: "moon", obj: m, alt: m.alt, az: m.az, mag: -12 });
    }

    vec(alt, az) {
      const ca = Math.cos(alt * RAD);
      return [ca * Math.sin(az * RAD), ca * Math.cos(az * RAD), Math.sin(alt * RAD)];
    }

    drawLabels(st) {
      const ctx = this.ctx;
      ctx.font = '500 12px "IBM Plex Sans Arabic", Tahoma, sans-serif';
      ctx.textAlign = "center";
      this.points.forEach((p) => {
        let text = "";
        if (p.type === "planet") text = this.t(`planet_${p.obj.key}`);
        else if (p.type === "moon") text = this.t("moon");
        else if (p.type === "star" && p.obj.name && p.mag < 1.7) text = this.L(p.obj.name);
        else if (p.type === "dso" && p.mag < 3.8) text = this.L(p.obj.name);
        if (!text) return;
        ctx.fillStyle = p.type === "star" ? `rgba(225,232,255,${(0.75 * st.dark).toFixed(3)})` : "rgba(255,226,170,0.92)";
        ctx.fillText(text, p.x, p.y - 10);
      });
    }

    drawGround(st) {
      const ctx = this.ctx;
      const y = this.h * this.horizon;
      const top = ctx.createLinearGradient(0, 0, 0, y);
      const day = 1 - st.dark;
      const sun = clamp((st.sunAlt + 12) / 18, 0, 1);
      top.addColorStop(0, `rgb(${Math.round(lerp(4, 46, day))},${Math.round(lerp(7, 108, day))},${Math.round(lerp(18, 178, day))})`);
      top.addColorStop(1, `rgb(${Math.round(lerp(10, lerp(180, 150, 1 - sun), day))},${Math.round(lerp(16, lerp(120, 170, sun), day))},${Math.round(lerp(34, lerp(110, 205, sun), day))})`);
      ctx.fillStyle = top;
      ctx.fillRect(0, 0, this.w, y);
      const ground = ctx.createLinearGradient(0, y, 0, this.h);
      ground.addColorStop(0, `rgb(${Math.round(lerp(14, 70, day))},${Math.round(lerp(11, 52, day))},${Math.round(lerp(10, 36, day))})`);
      ground.addColorStop(1, `rgb(${Math.round(lerp(6, 34, day))},${Math.round(lerp(5, 26, day))},${Math.round(lerp(5, 20, day))})`);
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.moveTo(0, this.h);
      for (let x = 0; x <= this.w; x += 8) {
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
        if (!pt || pt[0] < 10 || pt[0] > this.w - 10) return;
        ctx.fillStyle = i % 2 ? "rgba(243,231,214,0.45)" : "rgba(240,201,135,0.9)";
        ctx.fillText(this.t(k), pt[0], this.h * this.horizon + 20);
        ctx.fillRect(pt[0] - 0.5, this.h * this.horizon + 2, 1, 6);
      });
    }

    pick(x, y) {
      let best = null;
      let bestD = 18;
      this.points.forEach((p) => {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < bestD) {
          bestD = d;
          best = p;
        }
      });
      return best;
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
      for (const vars of [full, small]) {
        try {
          const r = await fetch(`${base}&current=${vars}`);
          if (r.ok) {
            data = await r.json();
            break;
          }
        } catch {}
      }
      if (!data || !data.current) throw new Error("weather");
      let dust = 0;
      try {
        const r = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}&current=dust,pm10`);
        if (r.ok) {
          const aq = await r.json();
          dust = (aq.current && (aq.current.dust || 0)) || 0;
        }
      } catch {}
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
    const job = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        try {
          const W = 96;
          const H = Math.max(24, Math.round((W * img.naturalHeight) / img.naturalWidth));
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
          const out = [];
          const gapMax = Math.max(3, Math.round(H * 0.14));
          for (let x = 0; x < W; x += 1) {
            let last = -1;
            let gap = 0;
            for (let y = 0; y < Math.round(H * 0.95); y += 1) {
              if (isSky(x, y)) {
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
            const win = out.slice(Math.max(0, i - 3), i + 4).sort((a, b) => a - b);
            return win[Math.floor(win.length / 2)];
          });
          const mean = smoothed.reduce((s, v) => s + v, 0) / smoothed.length;
          resolve(mean < 0.04 ? { none: true } : { values: smoothed, mean, max: Math.max(...smoothed), w: img.naturalWidth, h: img.naturalHeight });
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
  const COLORS = { alula: "#e0a85e", riyadh: "#d89150", jeddah: "#46b8b2", asir: "#e2573b", ahsa: "#9cc46a", tabuk: "#ef9473", hail: "#cfa94f" };
  const HERO_PLACE = { alula: "elephant", riyadh: "turaif", jeddah: "balad", asir: "soudah", tabuk: "hisma", hail: "aarif" };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const locale = isEn ? "en-GB" : "ar-SA-u-nu-latn";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const num = (n, digits = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
  const hoursText = (h) => (h === 1 ? t("hour_1") : h === 2 ? t("hour_2") : h === 1.5 ? t("hour_15") : t("hours_n", { n: num(h, 1) }));
  const daysText = (n) => (isEn ? `${n} ${n === 1 ? "day" : "days"}` : n === 1 ? "يوم واحد" : n === 2 ? "يومان" : n <= 10 ? `${n} أيام` : `${n} يومًا`);
  const placesText = (n) => (n === 1 ? t("place_1") : n === 2 ? t("place_2") : t("places_n", { n: num(n) }));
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
      return out;
    };
    const tripJson = (tr) => ({ id: tr.id, name: tr.name, days: tr.days, start: tr.start || "", status: tr.status || "planned", rating: tr.rating || 0, note: tr.note || "", created: tr.created, updated: tr.updated });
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
          if (text.length < 10) throw fail("bad_message");
          const msg = { user: user ? user.id : 0, username: user ? user.username : "", name: user ? user.displayName : String(body.name || "").trim().slice(0, 60), email: String(body.email || "").trim().slice(0, 120), topic: String(body.topic || "-").slice(0, 60), message: text, reply: "", replied: false, date: Date.now() };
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
          <p class="auth-need" hidden>${esc(t("auth_need"))}</p>
          <div class="auth-tabs" role="tablist">
            <button type="button" role="tab" data-mode="login">${esc(t("auth_tab_login"))}</button>
            <button type="button" role="tab" data-mode="register">${esc(t("auth_tab_register"))}</button>
          </div>
          <label class="field"><span>${esc(t("auth_username"))}</span><input type="text" name="username" autocomplete="username" dir="auto" maxlength="24" required></label>
          <label class="field auth-display"><span>${esc(t("auth_display"))}</span><input type="text" name="displayName" autocomplete="nickname" maxlength="40"></label>
          <label class="field"><span>${esc(t("auth_password"))}</span>
            <span class="pass-wrap"><input name="password" type="password" autocomplete="current-password" maxlength="128" required><button type="button" class="pass-eye" aria-pressed="false">${esc(t("auth_show"))}</button></span>
          </label>
          <p class="auth-error" role="alert"></p>
          <button type="submit" class="btn btn-gold auth-submit"></button>
          <p class="auth-hint">${esc(t("auth_hint"))}</p>
        </form>`;
      document.body.appendChild(dialog);
      const form = $("form", dialog);
      const setMode = (m) => {
        mode = m;
        $("#auth-title", dialog).textContent = t(m === "login" ? "auth_title_login" : "auth_title_register");
        $(".auth-submit", dialog).textContent = t(m === "login" ? "auth_submit_login" : "auth_submit_register");
        $(".auth-display", dialog).hidden = m === "login";
        $("[name=password]", dialog).autocomplete = m === "login" ? "current-password" : "new-password";
        $$(".auth-tabs button", dialog).forEach((b) => b.setAttribute("aria-selected", String(b.dataset.mode === m)));
        $(".auth-error", dialog).textContent = "";
      };
      dialog.setMode = setMode;
      $$(".auth-tabs button", dialog).forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
      $("[data-close]", dialog).addEventListener("click", () => close());
      dialog.addEventListener("click", (e) => {
        if (e.target === dialog) close();
      });
      $(".pass-eye", dialog).addEventListener("click", (e) => {
        const input = $("[name=password]", dialog);
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        e.currentTarget.textContent = t(show ? "auth_hide" : "auth_show");
        e.currentTarget.setAttribute("aria-pressed", String(show));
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
      $(".auth-need", dialog).hidden = !opts.need;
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
    const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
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
      this.cloudCanvas = add(make("canvas", "live-clouds"));
      this.dust = add(make("div", "live-dust"));
      this.precipCanvas = add(make("canvas", "live-precip"));
      if (this.mode === "observatory") this.horizon = 0.82;
      this.sky = new KIT.Sky(this.skyCanvas, { mode: this.mode === "observatory" ? "observatory" : "photo", lat: this.lat, lon: this.lon, horizon: this.horizon, t, L });
      this.clouds = new KIT.Clouds(this.cloudCanvas);
      this.precip = new KIT.Precip(this.precipCanvas);
      if ("ResizeObserver" in window) new ResizeObserver(() => this.resize()).observe(root);
      else window.addEventListener("resize", () => this.resize());
      this.detect();
      this.loadWeather();
      Loop.add(this);
    }

    resize() {
      this.sky.resize();
      this.clouds.resize();
      this.precip.resize();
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
      const job = await KIT.detectSkyline(src.replace(/\/(960|1280)px-/, "/330px-"));
      this.job = job;
      this.mapSkyline();
      this.apply(true);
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
        const n = 64;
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
        this.noSky = Math.max(...vals) < 0.05;
        this.horizon = KIT.clamp(Math.max(...vals) + 0.04, 0.2, 0.95);
        this.clouds.setSkyline(this.noSky ? null : vals);
      } else if (job && job.none) {
        this.noSky = true;
        this.clouds.setSkyline(null);
      } else {
        this.noSky = false;
        this.horizon = this.mode === "observatory" ? 0.82 : this.mode === "hero" ? 0.5 : 0.42;
        this.clouds.setSkyline(null);
      }
      this.applyHorizon();
    }

    maskStars() {
      const sky = this.sky;
      const ctx = sky.ctx;
      ctx.save();
      ctx.setTransform(sky.dpr, 0, 0, sky.dpr, 0, 0);
      ctx.globalCompositeOperation = "destination-in";
      if (this.screenSky) {
        const v = this.screenSky;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        v.forEach((y, i) => ctx.lineTo((i / (v.length - 1)) * sky.w, Math.max(0, y * sky.h - 4)));
        ctx.lineTo(sky.w, 0);
        ctx.closePath();
        ctx.fillStyle = "#000";
        ctx.fill();
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, sky.h);
        g.addColorStop(0, "#000");
        g.addColorStop(Math.max(0.05, this.horizon - 0.18), "#000");
        g.addColorStop(this.horizon, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, sky.w, sky.h);
      }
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
      this.override = phase && phase !== "auto" ? phase : null;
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
      this.sky.forceNight = this.override === "night";
      this.sky.forceDay = Boolean(this.override && this.override !== "night");
      const wx = this.conditions();
      const kind = condition(wx);
      this.root.dataset.wx = kind;
      const sunAlt = this.override ? { night: -24, dawn: 2, sunset: 2, day: 48 }[this.override] : st.sunAlt;
      const sunAz = this.override ? { night: 0, dawn: 105, sunset: 255, day: 180 }[this.override] : st.sunAz;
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
      const city = this.region === "riyadh" || this.region === "jeddah" ? 0.55 : this.region === "ahsa" || this.region === "tabuk" || this.region === "hail" ? 0.22 : 0.12;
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
      if (time - this.lastApply > 1500) this.apply();
      if (!this.noSky) {
        const st = this.sky.draw(time);
        if (this.mode !== "observatory" && st && st.dark >= 0.03) this.maskStars();
        this.sky.cloudCover = this.clouds.params.cover[0];
      } else if (this.sky.state) {
        this.sky.ctx.clearRect(0, 0, this.sky.canvas.width, this.sky.canvas.height);
      }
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
        Lf.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", { subdomains: "abcd", maxZoom: 18, attribution: "&copy; OpenStreetMap &copy; CARTO" }).addTo(map);
        const markers = {};
        places.forEach((p) => {
          const icon = Lf.divIcon({ className: "lpin-wrap", html: `<span class="lpin" style="--c:${COLORS[p.region]}"><i></i><b>${esc(L(p.name))}</b></span>`, iconSize: [16, 16], iconAnchor: [8, 8] });
          const m = Lf.marker([p.lat, p.lon], { icon, keyboard: true, title: L(p.name) }).addTo(map);
          m.on("click", () => onPick(p.id));
          markers[p.id] = m;
        });
        const bounds = Lf.latLngBounds(places.map((p) => [p.lat, p.lon]));
        api.fit = (ids) => {
          const list = ids ? places.filter((p) => ids.has(p.id)) : places;
          if (!list.length) return;
          const b = Lf.latLngBounds(list.map((p) => [p.lat, p.lon]));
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
      if (timeEl) timeEl.textContent = clockFmt.format(new Date());
      if (labelEl) labelEl.textContent = t("sky_time_in", { name: getName() });
    };
    tick();
    setInterval(tick, 15000);
    const phaseButtons = $$("[data-phase-btn]", panel);
    let mode = "auto";
    const showPhase = (phase) => {
      if (!phaseEl) return;
      phaseEl.textContent = mode === "auto" ? names[phase] : t("phase_preview", { p: names[phase] });
    };
    scene.onPhase = showPhase;
    phaseButtons.forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.dataset.phaseBtn;
        phaseButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        scene.setPhase(mode);
        showPhase(scene.root.dataset.phase);
      })
    );
    const wxButtons = $$("[data-wx-btn]", panel);
    wxButtons.forEach((b) =>
      b.addEventListener("click", () => {
        wxButtons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        scene.setPreset(b.dataset.wxBtn);
      })
    );
    const tryBtn = $("[data-wx-toggle]", panel);
    if (tryBtn)
      tryBtn.addEventListener("click", () => {
        const box = $(".wx-try", panel);
        const open = box.hidden;
        box.hidden = !open;
        tryBtn.setAttribute("aria-expanded", String(open));
      });
    scene.onWeather = (wx, cond) => {
      const set = (sel, v) => {
        const el = $(sel, panel);
        if (el) el.textContent = v;
      };
      if (!wx && !cond) {
        set("[data-w-desc]", t("wx_failed"));
        ["[data-w-temp]", "[data-w-wind]", "[data-w-sun]"].forEach((s) => set(s, "—"));
        return;
      }
      const c = cond || wx;
      set("[data-w-temp]", wx ? `${Math.round(wx.temp)}°` : "—");
      set("[data-w-desc]", wxLabel(c));
      set("[data-w-wind]", wx ? t("w_kmh", { n: Math.round(wx.wind) }) : "—");
      if (wx && wx.daily) set("[data-w-sun]", t("w_and", { a: shortTime(wx.daily.sunrise[0]), b: shortTime(wx.daily.sunset[0]) }));
    };
    showPhase(scene.root.dataset.phase || "day");
  }

  const skyPanelHTML = (opts = {}) => `
    <div class="sky-head">
      <div><span class="sky-label" data-sky-label></span><strong class="sky-time" data-sky-time>--:--</strong></div>
      <span class="sky-phase" data-sky-phase></span>
    </div>
    <dl class="weather">
      <div><dt>${esc(t("w_temp"))}</dt><dd data-w-temp>--</dd></div>
      <div><dt>${esc(t("w_desc"))}</dt><dd data-w-desc>${esc(t("loading"))}</dd></div>
      <div><dt>${esc(t("w_wind"))}</dt><dd data-w-wind>--</dd></div>
      <div><dt>${esc(t("w_sun"))}</dt><dd data-w-sun>--</dd></div>
    </dl>
    ${opts.phases === false ? "" : `<div class="phase-switch" role="group" aria-label="${esc(t("phase_group"))}">${["auto", "dawn", "day", "sunset", "night"].map((p) => `<button type="button" data-phase-btn="${p}" aria-pressed="${p === "auto"}">${esc(t(`phase_${p}`))}</button>`).join("")}</div>`}
    <button type="button" class="wx-toggle" data-wx-toggle aria-expanded="false">${esc(t("wx_try"))}</button>
    <div class="wx-try" hidden>
      <p>${esc(t("wx_try_hint"))}</p>
      <div class="wx-chips">${["live", "few", "scattered", "overcast", "rain", "storm", "fog", "dust", "snow"].map((k) => `<button type="button" data-wx-btn="${k}" aria-pressed="${k === "live"}">${esc(k === "live" ? t("wx_real") : t(`wx_${k}`))}</button>`).join("")}</div>
    </div>
    <p class="sky-note" data-sky-note></p>`;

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
      $(".sky-note", panel).textContent = t("sky_note", { name: L(r.name) });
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
    if (!reduceMotion) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            media.style.transform = `translate3d(0, ${Math.min(window.scrollY, window.innerHeight) * 0.3}px, 0)`;
            ticking = false;
          });
        },
        { passive: true }
      );
    }

    const grid = $("#regions-grid");
    if (grid) {
      grid.innerHTML = REGIONS.map((r, i) => {
        const count = PLACES.filter((p) => p.region === r.id).length;
        return `<a class="region-card theme-${r.theme}${i === 0 ? " region-card-lg" : ""}" href="region.html?r=${r.id}" style="--c:${COLORS[r.id]}">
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
            <p class="section-lead">${esc(t("obs_lead", { name }))}</p>
          </div>
          <div class="obs-grid">
            <div class="obs-stage" id="obs-stage">
              <div class="obs-tip" hidden></div>
              <div class="obs-day" hidden>${esc(t("obs_daytime"))}</div>
              <div class="obs-tools">
                <button type="button" class="obs-btn" data-obs="left" aria-label="${esc(t("obs_turn_left"))}">‹</button>
                <span class="obs-facing" data-obs-facing></span>
                <button type="button" class="obs-btn" data-obs="right" aria-label="${esc(t("obs_turn_right"))}">›</button>
                <button type="button" class="obs-btn" data-obs="zin" aria-label="${esc(t("obs_zoom_in"))}">+</button>
                <button type="button" class="obs-btn" data-obs="zout" aria-label="${esc(t("obs_zoom_out"))}">−</button>
              </div>
            </div>
            <aside class="obs-panel">
              <dl class="obs-info">
                <div><dt>${esc(t("obs_sun"))}</dt><dd data-obs-sun>--</dd></div>
                <div><dt>${esc(t("obs_moon"))}</dt><dd data-obs-moon>--</dd></div>
                <div><dt>${esc(t("obs_planets"))}</dt><dd data-obs-planets>--</dd></div>
                <div><dt>${esc(t("obs_mw"))}</dt><dd data-obs-mw>--</dd></div>
                <div><dt>${esc(t("obs_clouds"))}</dt><dd data-obs-clouds>--</dd></div>
              </dl>
              <p class="obs-time" data-obs-time></p>
              <div class="obs-controls">
                <span class="obs-label">${esc(t("obs_speed"))}</span>
                <div class="chips obs-speed" role="group" aria-label="${esc(t("obs_speed"))}">
                  ${[[1, t("obs_now")], [60, "×60"], [600, "×600"], [3600, "×3600"]].map(([k, label]) => `<button type="button" class="chip" data-speed="${k}" aria-pressed="${k === 1}">${esc(label)}</button>`).join("")}
                </div>
                <label class="switch"><input type="checkbox" data-obs-lines checked><span>${esc(t("obs_lines"))}</span></label>
                <label class="switch"><input type="checkbox" data-obs-labels checked><span>${esc(t("obs_labels"))}</span></label>
                <label class="switch"><input type="checkbox" data-obs-night><span>${esc(t("obs_night"))}</span></label>
                <button type="button" class="btn btn-ghost btn-sm" data-obs="center">${esc(t("obs_center"))}</button>
              </div>
            </aside>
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

      ${r.extras ? `<section class="band band-deep" aria-labelledby="film-title">
        <div class="wrap film-grid">
          <div class="film-player"><button class="film-facade" type="button" id="film-play" data-video="${r.extras.film}">${imgTag(r.extras.poster, "", 960, 'loading="lazy"')}<span class="play-icon" aria-hidden="true"></span><span class="film-caption">${esc(t("film_play"))}</span></button></div>
          <div class="film-text">
            <h2 id="film-title">${esc(t("film_title"))}</h2>
            <p>${t("film_text")}</p>
            <p><a class="link-ext" href="https://www.youtube.com/watch?v=${r.extras.film}" target="_blank" rel="noopener">${esc(t("film_open"))}</a></p>
            <div class="sound-card">
              <button class="sound-btn" type="button" id="sound-toggle" aria-pressed="false"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="sound-label">${esc(t("sound_on"))}</span></button>
              <p>${esc(t("sound_text"))}</p>
              <audio id="desert-audio" src="${r.extras.sound}" loop preload="none"></audio>
            </div>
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
    $("[data-sky-note]", panel).textContent = t("sky_note", { name });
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
    const panel = $(".obs-panel");
    const tip = $(".obs-tip", stage);
    const dayNote = $(".obs-day", stage);
    const gc = KIT.Astro.precess(17.761, -29.0078, KIT.Astro.jd(Date.now()));
    const set = (sel, v) => {
      const el = $(sel, panel) || $(sel, stage);
      if (el) el.textContent = v;
    };
    const moonPhase = (m) => {
      if (m.illum < 0.03) return t("moon_new");
      if (m.illum > 0.97) return t("moon_full");
      if (m.illum > 0.45 && m.illum < 0.55) return t(m.waxing ? "moon_first" : "moon_last");
      if (m.illum <= 0.45) return t(m.waxing ? "moon_wax_cres" : "moon_wan_cres");
      return t(m.waxing ? "moon_wax_gib" : "moon_wan_gib");
    };
    const simFmt = new Intl.DateTimeFormat(locale, { timeZone: "Asia/Riyadh", weekday: "short", hour: "numeric", minute: "2-digit", hour12: true });
    let last = 0;
    sky.onState = (st) => {
      const now = performance.now();
      if (now - last < 500) return;
      last = now;
      const sa = Math.round(st.sunAlt);
      set("[data-obs-sun]", sa < 0 ? t("obs_sun_below", { d: Math.abs(sa) }) : t("obs_sun_above", { d: sa }));
      set("[data-obs-moon]", `${moonPhase(st.moon)} · ${t("obs_moon_lit", { p: Math.round(st.moon.illum * 100) })}${st.moon.alt > 0 ? ` · ${bearing(st.moon.az)}` : ` · ${t("obs_moon_below")}`}`);
      const vis = st.planets.filter((p) => p.alt > 1).map((p) => `${t(`planet_${p.key}`)} (${bearing(p.az)})`);
      set("[data-obs-planets]", vis.length ? vis.join(isEn ? ", " : "، ") : t("obs_none"));
      const [ga] = KIT.Astro.horizontal(gc[0], gc[1], st.lst, r.lat);
      set("[data-obs-mw]", t(ga > 0 ? "obs_mw_up" : "obs_mw_down"));
      const c = scene.conditions();
      set("[data-obs-clouds]", c ? `${wxLabel(c)} · ${Math.round((c.cover || 0) * 100)}%` : "—");
      set("[data-obs-time]", t("obs_sim_time", { t: simFmt.format(new Date(st.now)) }));
      set("[data-obs-facing]", t("obs_dir", { d: bearing(sky.heading) }));
      dayNote.hidden = st.dark > 0.05;
    };
    sky.lines = true;
    sky.labels = true;
    const speedBtns = $$("[data-speed]", panel);
    speedBtns.forEach((b) =>
      b.addEventListener("click", () => {
        const k = Number(b.dataset.speed);
        speedBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        if (k === 1) sky.resetTime();
        else sky.setSpeed(k);
        Loop.kick();
      })
    );
    $("[data-obs-lines]", panel).addEventListener("change", (e) => (sky.lines = e.target.checked));
    $("[data-obs-labels]", panel).addEventListener("change", (e) => (sky.labels = e.target.checked));
    $("[data-obs-night]", panel).addEventListener("change", (e) => {
      sky.simNight = e.target.checked;
      sky.mwKey = "";
    });
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-obs]");
      if (!b) return;
      const a = b.dataset.obs;
      if (a === "left") sky.setHeading(sky.heading - 30);
      if (a === "right") sky.setHeading(sky.heading + 30);
      if (a === "zin") sky.zoom(1.25);
      if (a === "zout") sky.zoom(0.8);
      if (a === "center") sky.autoHeading();
      Loop.kick();
    });
    let drag = null;
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".obs-tools")) return;
      drag = { x: e.clientX, h: sky.heading, moved: false };
    });
    window.addEventListener("pointermove", (e) => {
      if (drag) {
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 4) drag.moved = true;
        if (drag.moved) {
          sky.setHeading(drag.h - (dx / sky.scale) * (180 / Math.PI));
          tip.hidden = true;
        }
      }
    });
    window.addEventListener("pointerup", (e) => {
      if (drag && !drag.moved) showTip(e);
      drag = null;
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag && e.pointerType === "mouse") showTip(e);
    });
    stage.addEventListener("pointerleave", () => (tip.hidden = true));
    const showTip = (e) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const hit = sky.pick(x, y);
      if (!hit) {
        tip.hidden = true;
        return;
      }
      let title = "";
      let type = "";
      let extra = "";
      if (hit.type === "star") {
        const s = hit.obj;
        title = s.name ? L(s.name) : "";
        type = t("obs_type_star");
        const con = KIT.buildCatalog().constellations.find((c) => c.id === s.con);
        if (con) extra = t("obs_in", { c: L(con.name) });
        if (!title) title = con ? L(con.name) : type;
      } else if (hit.type === "planet") {
        title = t(`planet_${hit.obj.key}`);
        type = t("obs_type_planet");
      } else if (hit.type === "moon") {
        title = t("moon");
        type = `${moonPhase(hit.obj)} · ${t("obs_moon_lit", { p: Math.round(hit.obj.illum * 100) })}`;
      } else {
        title = L(hit.obj.name);
        type = t("obs_type_dso");
      }
      tip.innerHTML = `<b>${esc(title)}</b><span>${esc(type)}${extra ? ` · ${esc(extra)}` : ""}</span><span>${esc(t("obs_pos", { a: Math.round(hit.alt), z: bearing(hit.az) }))}${hit.type !== "moon" ? ` · ${esc(t("obs_mag", { m: num(hit.mag, 1) }))}` : ""}</span>`;
      tip.hidden = false;
      tip.style.left = `${Math.min(Math.max(hit.x, 90), rect.width - 90)}px`;
      tip.style.top = `${Math.max(hit.y - 14, 60)}px`;
    };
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
        frame.title = t("film_title");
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
              <span class="day-stats"><span>${esc(t("hours_short", { n: num(hrs, 1) }))}</span><span>${num(dayCost(d))} ${esc(t("sar"))}</span>${km ? `<span>${num(km)} ${esc(t("km"))}</span>` : ""}</span>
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
    const renderSummary = () => {
      const all = state.days.flat();
      $("#sum-places").textContent = num(all.length);
      $("#sum-hours").textContent = num(state.days.reduce((s, d) => s + dayHours(d), 0), 1);
      $("#sum-cost").textContent = num(state.days.reduce((s, d) => s + dayCost(d), 0));
      $("#sum-km").textContent = num(state.days.reduce((s, d) => s + pathKm(d), 0));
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
      const list = PLACES.filter((p) => p.region === rid);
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
      state.active = 0;
      state.name = `${t("trip_default")} — ${L(regionById[rid].name)}`;
      filter = rid;
      poolRegion.value = rid;
      render();
      toast(t("auto_done", { n, name: L(regionById[rid].name) }));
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
          const payload = { name, days: state.days, start: state.start || "" };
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
      const count = $("#c-count");
      const userBox = $("#c-user");
      const sentBox = $("#sent-box");
      const sentList = $("#sent-list");
      const rules = {
        name: (v) => (Auth.user ? "" : v.trim().length < 2 ? t("err_name") : ""),
        email: (v) => {
          if (!v.trim()) return Auth.user ? "" : t("err_email_empty");
          return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : t("err_email_bad");
        },
        message: (v) => (v.trim().length < 10 ? t("err_message") : "")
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
        fields[key].addEventListener("blur", () => fields[key].value && check(key));
        fields[key].addEventListener("input", () => {
          if (fields[key].closest(".field").classList.contains("is-invalid")) check(key);
        });
      });
      fields.message.addEventListener("input", () => (count.textContent = `${fields.message.value.length} / 1000`));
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
        const nameField = fields.name.closest(".field");
        nameField.hidden = Boolean(u);
        $("label[for=c-email]").textContent = t(u ? "f_email_opt" : "f_email");
        userBox.innerHTML = u ? t("f_as_user", { u: esc(u.username) }) : t("f_guest");
        renderSent();
      });
      API.mode().then((m) => ($("#c-db").textContent = t(m === "server" ? "f_db_server" : "f_db_local")));
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const keys = Object.keys(fields);
        const results = keys.map(check);
        if (results.includes(false)) {
          fields[keys[results.indexOf(false)]].focus();
          toast(t("t_check_fields"));
          return;
        }
        const btn = $("button[type=submit]", form);
        btn.disabled = true;
        try {
          const sender = Auth.user ? Auth.user.displayName : fields.name.value.trim();
          await API.call("POST", "messages", { name: fields.name.value.trim(), email: fields.email.value.trim(), topic: $("#c-topic").selectedOptions[0].textContent, message: fields.message.value.trim() });
          form.reset();
          count.textContent = "0 / 1000";
          toast(t("t_sent", { name: sender }));
          renderSent();
        } catch (ex) {
          toast(errorText(ex));
        } finally {
          btn.disabled = false;
        }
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
        const d = distanceKm(from, r);
        $("#d-km").textContent = num(Math.round(d));
        $("#d-drive").textContent = num((d * 1.3) / 95, 1);
        $("#d-note").textContent = t("distance_note", { from: from.label, to: L(r.name) });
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
      const km = done.reduce((s, tr) => s + tr.days.reduce((a, d) => a + pathKm(d), 0), 0);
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
        ${u.isAdmin ? `<section class="panel acc-admin" aria-labelledby="acc-admin-t"><div class="section-head"><h3 id="acc-admin-t">${esc(t("admin_title"))}</h3><span class="fine" id="admin-stats"></span></div><ul class="sent-list" id="admin-list"></ul></section>` : ""}`;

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
                    <span class="trip-meta">${esc(t("trip_meta", { d: daysText(tr.days.length), p: placesText(count) }))} · ${num(tr.days.reduce((a, d) => a + pathKm(d), 0))} ${esc(t("km"))}</span>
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
