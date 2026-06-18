export type Category = {
  slug: string;
  name: string;
  icon?: string;
  children?: Category[];
};

export const CATEGORIES: Category[] = [
  {
    slug: "power-tools",
    name: "أدوات كهربائية",
    children: [
      { slug: "sawing", name: "المناشير" },
      { slug: "air-blowers", name: "منفاخ هواء" },
      { slug: "heat-guns", name: "مسدس حراري" },
      { slug: "multi-tools", name: "أدوات متعددة المهام" },
      { slug: "power-mixers", name: "خلاطات مواد البناء" },
      { slug: "routers-planers", name: "راوترات وفارات خشب" },
      { slug: "grinding-cutting", name: "صواريخ ومكائن قص" },
      { slug: "drilling-fastening", name: "دريلات ومعدات ربط" },
      { slug: "sanding-polishing", name: "مكائن صنفرة وتلميع" },
      { slug: "rotary-demolition", name: "دريلات التخريم والتكسير" },
      { slug: "cordless-power-tools", name: "أدوات لاسلكية" },
      { slug: "cable-reels", name: "توصيلات كهرباء" },
    ],
  },
  {
    slug: "hand-tools",
    name: "عدد وأدوات يدوية",
    children: [
      { slug: "pullers", name: "زراجين" },
      { slug: "tool-sets", name: "أطقم عدد" },
      { slug: "hammers", name: "مطارق" },
      { slug: "toolboxes", name: "صناديق عدة" },
      { slug: "multimeters", name: "أجهزة فحص" },
      { slug: "screwdrivers", name: "مفكات يدوية" },
      { slug: "wrenches-sockets", name: "مفاتيح وحبوب" },
      { slug: "measuring-tapes", name: "أشرطة قياس" },
    ],
  },
  {
    slug: "pneumatic-tools",
    name: "معدات هوائية وضواغط",
    children: [
      { slug: "air-compressors", name: "ضواغط الهواء" },
      { slug: "air-powered-tools", name: "عدد هوائية" },
      { slug: "air-dryers", name: "مجففات الهواء" },
      { slug: "air-tanks", name: "خزانات الهواء" },
    ],
  },
  {
    slug: "cleaning-solutions",
    name: "معدات تنظيف وجلي",
    children: [
      { slug: "floor-grinders", name: "جلايات الأرضيات" },
      { slug: "vacuum-cleaners", name: "مكانس كهربائية" },
      { slug: "pressure-washers", name: "مكائن غسيل بالضغط" },
    ],
  },
  {
    slug: "generators-engines",
    name: "مولدات ومحركات",
    children: [
      { slug: "diesel-generators", name: "مولدات ديزل" },
      { slug: "gasoline-generators", name: "مولدات بنزين" },
      { slug: "diesel-engines", name: "محركات ديزل" },
      { slug: "gasoline-engines", name: "محركات بنزين" },
    ],
  },
  {
    slug: "construction-equipment",
    name: "معدات بناء ومقاولات",
    children: [
      { slug: "road-rollers", name: "مداحل الطرق" },
      { slug: "plate-compactor", name: "رصاصات تربة" },
      { slug: "tamping-rammer", name: "دكاك أرضيات" },
      { slug: "concrete-solutions", name: "حلول الخرسانة" },
      { slug: "core-drills", name: "كور تخريم الخرسانة" },
      { slug: "tile-cutters-saws", name: "مقصات ومناشير بلاط" },
    ],
  },
  {
    slug: "lifting-material-handling",
    name: "معدات رفع وتحميل",
    children: [
      { slug: "scales", name: "موازين صناعية" },
      { slug: "pallet-trucks", name: "رافعة شوكية" },
      { slug: "stackers", name: "ستاكر طبالي" },
      { slug: "chain-blocks", name: "أوناش يدوية" },
      { slug: "electric-hoists", name: "أوناش كهربائية" },
    ],
  },
  {
    slug: "automotive-workshop-tools",
    name: "معدات ورش سيارات",
    children: [
      { slug: "floor-jacks", name: "جاكات أرضية" },
      { slug: "tire-changers", name: "مكائن تغيير كفرات" },
      { slug: "wheel-balancers", name: "مكائن ترصيص" },
      { slug: "battery-chargers", name: "شواحن بطاريات" },
    ],
  },
  {
    slug: "welding-cutting-equipment",
    name: "معدات لحام وقطع",
    children: [
      { slug: "arc-welders", name: "مكائن لحام كهرباء" },
      { slug: "tig-welders", name: "مكائن لحام TIG" },
      { slug: "mig-welders", name: "مكائن لحام MIG" },
      { slug: "plasma-cutters", name: "مكائن قطع بلازما" },
    ],
  },
  {
    slug: "garden-agriculture-equipment",
    name: "معدات زراعة وحدائق",
    children: [
      { slug: "water-pumps", name: "مضخات المياه" },
      { slug: "chain-saws", name: "مناشير حطب" },
      { slug: "lawn-mowers", name: "جزازات عشب" },
      { slug: "hedge-trimmers", name: "مقصات شجر" },
    ],
  },
  {
    slug: "building-materials",
    name: "مواد البناء",
    children: [
      { slug: "cement", name: "الأسمنت" },
      { slug: "blocks-bricks", name: "بلوك وطوب" },
      { slug: "sand-gravel", name: "رمل وحصى" },
      { slug: "rebar", name: "حديد التسليح" },
      { slug: "ready-mix", name: "خرسانة جاهزة" },
    ],
  },
  {
    slug: "paints-coatings",
    name: "الدهانات والطلاء",
    children: [
      { slug: "interior-paint", name: "دهانات داخلية" },
      { slug: "exterior-paint", name: "دهانات خارجية" },
      { slug: "wood-metal-paint", name: "دهانات خشب ومعادن" },
      { slug: "primers", name: "البريمر والأساس" },
      { slug: "painting-tools", name: "أدوات الدهان" },
    ],
  },
  {
    slug: "decor-finishes",
    name: "الديكور والتشطيبات",
    children: [
      { slug: "wallpaper", name: "ورق جدران" },
      { slug: "wall-panels", name: "ألواح جدارية" },
      { slug: "moldings", name: "كرانيش وزخارف" },
      { slug: "ceiling-tiles", name: "بلاط أسقف ديكور" },
      { slug: "flooring", name: "أرضيات ديكور" },
    ],
  },
  {
    slug: "cement-board",
    name: "أسمنت بورد",
    children: [
      { slug: "cement-board-sheets", name: "ألواح أسمنت بورد" },
      { slug: "fiber-cement", name: "فايبر سمنت" },
      { slug: "cement-board-screws", name: "براغي ومثبتات" },
    ],
  },
  {
    slug: "gypsum-board",
    name: "جبس بورد",
    children: [
      { slug: "regular-gypsum", name: "ألواح جبس عادية" },
      { slug: "moisture-resistant-gypsum", name: "جبس مقاوم للرطوبة" },
      { slug: "fire-resistant-gypsum", name: "جبس مقاوم للحريق" },
      { slug: "gypsum-profiles", name: "بروفايلات الجبس" },
      { slug: "joint-compound", name: "معجون التجبيس" },
    ],
  },
  {
    slug: "steel-profiles",
    name: "حديد البروفايل",
    children: [
      { slug: "square-tube", name: "مواسير مربعة" },
      { slug: "rectangular-tube", name: "مواسير مستطيلة" },
      { slug: "angle-iron", name: "زوايا حديد" },
      { slug: "c-channel", name: "حديد C" },
      { slug: "h-beam", name: "كمر H" },
      { slug: "galvanized-profiles", name: "بروفايلات مجلفنة" },
    ],
  },
  {
    slug: "construction-accessories",
    name: "اكسسوارات البناء",
    children: [
      { slug: "fasteners", name: "براغي ومسامير" },
      { slug: "anchors", name: "خوابير ومثبتات" },
      { slug: "hinges-handles", name: "مفصلات ومقابض" },
      { slug: "safety-gear", name: "معدات السلامة" },
      { slug: "adhesives-sealants", name: "لواصق وسيليكون" },
    ],
  },
  {
    slug: "insulation",
    name: "مواد العزل",
    children: [
      { slug: "rock-wool", name: "الصوف الصخري" },
      { slug: "glass-wool", name: "الصوف الزجاجي" },
      { slug: "foam-insulation", name: "عزل فومي" },
      { slug: "thermal-insulation", name: "عزل حراري" },
      { slug: "waterproofing", name: "عزل مائي" },
      { slug: "sound-insulation", name: "عزل صوتي" },
    ],
  },
];

export const QUICK_CATEGORIES = [
  { slug: "cement", name: "الأسمنت", emoji: "🧱" },
  { slug: "rebar", name: "حديد التسليح", emoji: "🔩" },
  { slug: "gypsum-board", name: "جبس بورد", emoji: "🪵" },
  { slug: "cement-board", name: "أسمنت بورد", emoji: "🧰" },
  { slug: "steel-profiles", name: "حديد البروفايل", emoji: "🏗️" },
  { slug: "rock-wool", name: "الصوف الصخري", emoji: "🧶" },
  { slug: "interior-paint", name: "دهانات داخلية", emoji: "🎨" },
  { slug: "wallpaper", name: "ورق جدران", emoji: "🖼️" },
  { slug: "waterproofing", name: "عزل مائي", emoji: "💧" },
  { slug: "diesel-generators", name: "مولدات ديزل", emoji: "⚡" },
  { slug: "air-compressors", name: "ضواغط الهواء", emoji: "💨" },
  { slug: "fasteners", name: "براغي ومسامير", emoji: "🔧" },
];

export const BRANDS = [
  "JOTUN", "SIPES", "KNAUF", "SAINT-GOBAIN", "ROCKWOOL",
  "SIKA", "DEWALT", "MAKITA", "BOSCH", "HONDA",
];

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: "جديد" | "الأكثر مبيعاً" | "عرض";
};

export const PRODUCTS: Product[] = [
  { id: "p1", name: "أسمنت بورتلاندي 50 كجم", brand: "SAINT-GOBAIN", category: "cement", price: 24, oldPrice: 28, image: "cement", badge: "عرض" },
  { id: "p2", name: "ألواح جبس بورد 12 مم — 1.2×2.4م", brand: "KNAUF", category: "regular-gypsum", price: 38, image: "gypsum", badge: "الأكثر مبيعاً" },
  { id: "p3", name: "صوف صخري كثافة 100 — لوح 5سم", brand: "ROCKWOOL", category: "rock-wool", price: 95, oldPrice: 115, image: "rockwool", badge: "عرض" },
  { id: "p4", name: "ألواح أسمنت بورد 9 مم", brand: "SAINT-GOBAIN", category: "cement-board-sheets", price: 78, image: "cementboard", badge: "جديد" },
  { id: "p5", name: "دهان داخلي مطفي 18 لتر", brand: "JOTUN", category: "interior-paint", price: 320, oldPrice: 380, image: "paint", badge: "عرض" },
  { id: "p6", name: "دهان خارجي مقاوم للعوامل 18 لتر", brand: "SIPES", category: "exterior-paint", price: 295, image: "paint-ext" },
  { id: "p7", name: "حديد تسليح قطر 12 مم", brand: "SAINT-GOBAIN", category: "rebar", price: 2650, image: "rebar", badge: "الأكثر مبيعاً" },
  { id: "p8", name: "ماسورة بروفايل مربعة 40×40×2.5 مم", brand: "SAINT-GOBAIN", category: "square-tube", price: 145, image: "profile" },
  { id: "p9", name: "عازل مائي بيتوميني 20 كجم", brand: "SIKA", category: "waterproofing", price: 210, image: "waterproof", badge: "جديد" },
  { id: "p10", name: "ورق جدران فاخر — لفة 10م", brand: "JOTUN", category: "wallpaper", price: 165, image: "wallpaper" },
  { id: "p11", name: "مولد ديزل صامت 10 كيلو", brand: "HONDA", category: "diesel-generators", price: 8900, image: "generator", badge: "الأكثر مبيعاً" },
  { id: "p12", name: "ضاغط هواء بستم 100 لتر", brand: "MAKITA", category: "air-compressors", price: 2450, oldPrice: 2900, image: "compressor", badge: "عرض" },
  { id: "p13", name: "بروفايل جبس مجلفن U 60 — 3م", brand: "KNAUF", category: "gypsum-profiles", price: 22, image: "uchannel" },
  { id: "p14", name: "معجون تجبيس 25 كجم", brand: "KNAUF", category: "joint-compound", price: 65, image: "compound" },
  { id: "p15", name: "صوف زجاجي رول 5سم — 12م", brand: "SAINT-GOBAIN", category: "glass-wool", price: 180, oldPrice: 210, image: "glasswool", badge: "عرض" },
  { id: "p16", name: "طقم براغي ومسامير 500 قطعة", brand: "DEWALT", category: "fasteners", price: 89, image: "fasteners", badge: "جديد" },
];

export const BRANCHES = [
  { city: "الرياض", address: "حي الصناعية القديمة، شارع الستين", phone: "+966 11 234 5678" },
  { city: "جدة", address: "حي الصناعية، طريق المدينة", phone: "+966 12 345 6789" },
  { city: "الدمام", address: "حي الصناعية الثانية", phone: "+966 13 456 7890" },
];

export const COMPANY = {
  name: "أراك التجارية",
  domain: "araak.net",
  phone: "920012345",
  whatsapp: "966500000000",
  email: "info@araak.net",
  tagline: "شريكك الموثوق في مواد البناء والدهانات ومواد العزل والمعدات الصناعية",
};