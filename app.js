const heroImage = "assets/motorcycle-profile.png";

const state = {
  route: "dashboard",
  selectedVehicleId: "mt09",
  selectedCategory: "All",
  selectedModId: "full-exhaust",
  editingVehicleId: null,
  search: "",
  showWarnings: true,
  dismissedWarnings: new Set(),
  installChecklist: new Set()
};

const vehicles = [
  {
    id: "mt09",
    nickname: "Canyon MT",
    year: 2022,
    make: "Yamaha",
    model: "MT-09",
    trim: "SP",
    category: "Naked",
    engine: "890 cc",
    mileage: "8,420 mi",
    use: "Street / Commuting",
    status: "Needs Review",
    image: "/public/bikes/yamaha-mt09-showroom.png",
    imageUrl: "/public/bikes/yamaha-mt09-showroom.png",
    imageAlt: "Showroom photo of a 2022 Yamaha MT-09",
    imageSource: "Curated showroom placeholder for Yamaha MT-09",
    imageType: "showroom",
    photoMode: "stock",
    color: "#2563eb",
    visualMods: ["Full exhaust", "Fender eliminator", "Frame sliders"],
    mods: ["full-exhaust", "fender", "frame-sliders", "air-filter", "ais-pair-delete"],
    notes: "Weekend canyon bike with daily commuter duty."
  },
  {
    id: "tiger",
    nickname: "Touring Build",
    year: 2020,
    make: "Triumph",
    model: "Tiger 900",
    trim: "Rally Pro",
    category: "ADV",
    engine: "888 cc",
    mileage: "18,910 mi",
    use: "Touring / Mixed",
    status: "Lightly Modified",
    image: "/public/bikes/triumph-tiger-900-showroom.png",
    imageUrl: "/public/bikes/triumph-tiger-900-showroom.png",
    imageAlt: "Showroom photo of a 2020 Triumph Tiger 900 Rally Pro",
    imageSource: "Curated showroom placeholder for Triumph Tiger 900",
    imageType: "showroom",
    photoMode: "stock",
    color: "#2f6f4e",
    visualMods: ["Luggage racks", "ADV tires", "Crash protection", "Aux lights"],
    mods: ["luggage", "tires-adv", "crash-bars", "aux-lights", "skid-plate"],
    notes: "Long trips, gravel roads, luggage and comfort upgrades."
  },
  {
    id: "grom",
    nickname: "City Grom",
    year: 2023,
    make: "Honda",
    model: "Grom",
    trim: "ABS",
    category: "Mini Moto",
    engine: "125 cc",
    mileage: "2,104 mi",
    use: "Commuting",
    status: "Stock",
    image: "/public/bikes/honda-grom-showroom.png",
    imageUrl: "/public/bikes/honda-grom-showroom.png",
    imageAlt: "Showroom photo of a 2023 Honda Grom ABS",
    imageSource: "Curated showroom placeholder for Honda Grom",
    imageType: "showroom",
    photoMode: "stock",
    color: "#dc2626",
    visualMods: ["Mostly stock"],
    mods: [],
    notes: "Urban errand bike. Keep reliability first."
  }
];

const vehicleDropdowns = {
  years: Array.from({ length: 28 }, (_, index) => String(2026 - index)),
  makes: ["Aprilia", "BMW", "Ducati", "Harley-Davidson", "Honda", "Husqvarna", "Indian", "Kawasaki", "KTM", "Suzuki", "Triumph", "Yamaha"],
  models: [
    "MT-09", "MT-07", "YZF-R7", "YZF-R1", "Tenere 700", "Grom", "CBR600RR", "CB650R", "Africa Twin", "Rebel 1100",
    "Tiger 900", "Street Triple", "Speed Twin", "Bonneville T120", "Ninja 400", "Ninja ZX-6R", "Z900", "KLR650",
    "GSX-R750", "GSX-S750", "V-Strom 800DE", "DR-Z400SM", "Panigale V2", "Monster", "Multistrada V4",
    "R 1250 GS", "S 1000 RR", "F 900 R", "890 Duke R", "890 Adventure", "701 Supermoto", "Sportster S", "Street Glide", "Scout Rogue"
  ],
  trims: ["Base", "ABS", "SP", "R", "RR", "Factory", "Rally Pro", "SE", "S", "RS", "Dark", "Special", "Limited", "Track build", "Custom"],
  categories: ["Sportbike", "Cruiser", "Touring", "Dirt Bike", "ADV", "Dual Sport", "Scooter", "Naked", "Supermoto", "Track Bike", "Mini Moto"],
  engines: ["50 cc", "110 cc", "125 cc", "250 cc", "300 cc", "400 cc", "500 cc", "650 cc", "689 cc", "765 cc", "821 cc", "888 cc", "890 cc", "998 cc", "1000 cc", "1100 cc", "1200 cc", "1250 cc", "1800 cc"],
  mileages: ["0-1,000 mi", "1,000-5,000 mi", "5,000-10,000 mi", "10,000-20,000 mi", "20,000-40,000 mi", "40,000+ mi", "2,104 mi", "8,420 mi", "18,910 mi"],
  uses: ["Street", "Street / Commuting", "Track", "Off-road", "Touring", "Touring / Mixed", "Commuting", "Stunt", "Mixed"],
  images: [
    { label: "Naked sport build", value: "assets/yamaha-mt09-build.png" },
    { label: "ADV touring build", value: "assets/triumph-tiger-build.png" },
    { label: "Mostly stock mini bike", value: "assets/honda-grom-stock.png" },
    { label: "Generic dark studio bike", value: "assets/motorcycle-profile.png" }
  ]
};

const basicBikeColors = [
  { name: "Raven Black", value: "#05070a" },
  { name: "Pearl White", value: "#f4f7fb" },
  { name: "Racing Blue", value: "#2563eb" },
  { name: "Factory Red", value: "#dc2626" },
  { name: "Lime Green", value: "#65a30d" },
  { name: "Graphite Gray", value: "#4b5563" },
  { name: "Matte Silver", value: "#a8b2bf" },
  { name: "Competition Orange", value: "#f97316" },
  { name: "Heritage Yellow", value: "#facc15" },
  { name: "Deep Purple", value: "#7c3aed" },
  { name: "Custom color", value: "custom" }
];

const exactShowroomImages = {
  "Yamaha MT-09": {
    imageUrl: "/public/bikes/yamaha-mt09-showroom.png",
    imageAlt: "Showroom photo of a Yamaha MT-09",
    imageSource: "Curated showroom placeholder for Yamaha MT-09",
    imageType: "showroom",
    confidence: "Exact showroom",
    match: "Yamaha MT-09 showroom image"
  },
  "Yamaha YZF-R7": {
    imageUrl: "/public/bikes/yamaha-yzf-r7-showroom.png",
    imageAlt: "Showroom product photo of a Yamaha YZF-R7 sportbike in Team Yamaha Blue.",
    imageSource: "Pro Performance 2024 Yamaha YZF-R7 Team Yamaha Blue listing",
    imageType: "showroom",
    confidence: "Exact showroom",
    match: "Yamaha YZF-R7 showroom photo"
  },
  "Triumph Tiger 900": {
    imageUrl: "/public/bikes/triumph-tiger-900-showroom.png",
    imageAlt: "Showroom photo of a Triumph Tiger 900 ADV motorcycle.",
    imageSource: "Curated showroom placeholder for Triumph Tiger 900",
    imageType: "showroom",
    confidence: "Exact showroom",
    match: "Triumph Tiger 900 showroom image"
  },
  "Honda Grom": {
    imageUrl: "/public/bikes/honda-grom-showroom.png",
    imageAlt: "Showroom photo of a Honda Grom mini motorcycle.",
    imageSource: "Curated showroom placeholder for Honda Grom",
    imageType: "showroom",
    confidence: "Exact showroom",
    match: "Honda Grom showroom image"
  }
};

const showroomCategoryImages = {
  naked: {
    imageUrl: "/public/bikes/naked-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a naked motorcycle.",
    imageSource: "Category showroom placeholder: naked motorcycle",
    imageType: "showroom"
  },
  sport: {
    imageUrl: "/public/bikes/sportbike-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a sportbike.",
    imageSource: "Category showroom placeholder: sportbike",
    imageType: "showroom"
  },
  track: {
    imageUrl: "/public/bikes/sportbike-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a track-focused sportbike.",
    imageSource: "Category showroom placeholder: track bike",
    imageType: "showroom"
  },
  adv: {
    imageUrl: "/public/bikes/adventure-showroom.png",
    imageAlt: "Showroom-style placeholder photo of an ADV motorcycle.",
    imageSource: "Category showroom placeholder: ADV motorcycle",
    imageType: "showroom"
  },
  touring: {
    imageUrl: "/public/bikes/touring-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a touring motorcycle.",
    imageSource: "Category showroom placeholder: touring motorcycle",
    imageType: "showroom"
  },
  cruiser: {
    imageUrl: "/public/bikes/cruiser-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a cruiser motorcycle.",
    imageSource: "Category showroom placeholder: cruiser",
    imageType: "showroom"
  },
  dual: {
    imageUrl: "/public/bikes/dual-sport-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a dual sport motorcycle.",
    imageSource: "Category showroom placeholder: dual sport motorcycle",
    imageType: "showroom"
  },
  supermoto: {
    imageUrl: "/public/bikes/dual-sport-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a supermoto motorcycle.",
    imageSource: "Category showroom placeholder: supermoto",
    imageType: "showroom"
  },
  dirt: {
    imageUrl: "/public/bikes/dirtbike-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a dirt bike.",
    imageSource: "Category showroom placeholder: dirt bike",
    imageType: "showroom"
  },
  mini: {
    imageUrl: "/public/bikes/mini-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a mini motorcycle.",
    imageSource: "Category showroom placeholder: mini motorcycle",
    imageType: "showroom"
  },
  scooter: {
    imageUrl: "/public/bikes/scooter-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a scooter or small-displacement motorcycle.",
    imageSource: "Category showroom placeholder: scooter",
    imageType: "showroom"
  }
};

const motorcycleCatalog = {
  Aprilia: [
    { model: "RS 660", trims: ["Base", "Extrema", "Factory"], category: "Sportbike", engine: "659 cc", image: heroImage },
    { model: "Tuono 660", trims: ["Base", "Factory"], category: "Naked", engine: "659 cc", image: heroImage },
    { model: "Tuareg 660", trims: ["Base", "Rally"], category: "ADV", engine: "659 cc", image: heroImage },
    { model: "RSV4", trims: ["Base", "Factory"], category: "Sportbike", engine: "1099 cc", image: heroImage },
    { model: "Tuono V4", trims: ["Base", "Factory"], category: "Naked", engine: "1077 cc", image: heroImage }
  ],
  BMW: [
    { model: "G 310 R", trims: ["Base"], category: "Naked", engine: "313 cc", image: heroImage },
    { model: "G 310 GS", trims: ["Base"], category: "ADV", engine: "313 cc", image: heroImage },
    { model: "F 900 R", trims: ["Base", "Sport"], category: "Naked", engine: "895 cc", image: heroImage },
    { model: "F 900 XR", trims: ["Base", "Premium"], category: "Touring", engine: "895 cc", image: heroImage },
    { model: "R 1250 GS", trims: ["Base", "Adventure", "Trophy"], category: "ADV", engine: "1254 cc", image: heroImage },
    { model: "R 1300 GS", trims: ["Base", "Triple Black", "Trophy"], category: "ADV", engine: "1300 cc", image: heroImage },
    { model: "S 1000 RR", trims: ["Base", "M Package"], category: "Sportbike", engine: "999 cc", image: heroImage },
    { model: "M 1000 RR", trims: ["Base", "Competition"], category: "Track Bike", engine: "999 cc", image: heroImage }
  ],
  Ducati: [
    { model: "Monster", trims: ["Base", "Plus", "SP"], category: "Naked", engine: "937 cc", image: heroImage },
    { model: "Panigale V2", trims: ["Base", "Bayliss"], category: "Sportbike", engine: "955 cc", image: heroImage },
    { model: "Panigale V4", trims: ["Base", "S", "R"], category: "Sportbike", engine: "1103 cc", image: heroImage },
    { model: "Streetfighter V2", trims: ["Base"], category: "Naked", engine: "955 cc", image: heroImage },
    { model: "Streetfighter V4", trims: ["Base", "S", "SP2"], category: "Naked", engine: "1103 cc", image: heroImage },
    { model: "Multistrada V4", trims: ["Base", "S", "Rally", "Pikes Peak"], category: "ADV", engine: "1158 cc", image: heroImage },
    { model: "DesertX", trims: ["Base", "Rally"], category: "ADV", engine: "937 cc", image: heroImage },
    { model: "Scrambler Icon", trims: ["Icon", "Full Throttle", "Nightshift"], category: "Naked", engine: "803 cc", image: heroImage }
  ],
  "Harley-Davidson": [
    { model: "Sportster S", trims: ["Base"], category: "Cruiser", engine: "1252 cc", image: heroImage },
    { model: "Nightster", trims: ["Base", "Special"], category: "Cruiser", engine: "975 cc", image: heroImage },
    { model: "Low Rider S", trims: ["Base", "ST"], category: "Cruiser", engine: "1923 cc", image: heroImage },
    { model: "Street Bob", trims: ["Base"], category: "Cruiser", engine: "1868 cc", image: heroImage },
    { model: "Fat Boy", trims: ["Base"], category: "Cruiser", engine: "1868 cc", image: heroImage },
    { model: "Street Glide", trims: ["Base", "Special", "CVO"], category: "Touring", engine: "1923 cc", image: heroImage },
    { model: "Road Glide", trims: ["Base", "Special", "CVO"], category: "Touring", engine: "1923 cc", image: heroImage },
    { model: "Pan America", trims: ["Base", "Special"], category: "ADV", engine: "1252 cc", image: heroImage }
  ],
  Honda: [
    { model: "Grom", trims: ["Base", "ABS", "SP"], category: "Mini Moto", engine: "125 cc", image: "assets/honda-grom-stock.png" },
    { model: "Monkey", trims: ["Base", "ABS"], category: "Mini Moto", engine: "125 cc", image: "assets/honda-grom-stock.png" },
    { model: "Super Cub C125", trims: ["ABS"], category: "Scooter", engine: "125 cc", image: "assets/honda-grom-stock.png" },
    { model: "Rebel 300", trims: ["Base", "ABS"], category: "Cruiser", engine: "286 cc", image: heroImage },
    { model: "Rebel 500", trims: ["Base", "ABS", "SE"], category: "Cruiser", engine: "471 cc", image: heroImage },
    { model: "Rebel 1100", trims: ["Base", "DCT", "T"], category: "Cruiser", engine: "1083 cc", image: heroImage },
    { model: "CB300R", trims: ["ABS"], category: "Naked", engine: "286 cc", image: heroImage },
    { model: "CB500F", trims: ["ABS"], category: "Naked", engine: "471 cc", image: heroImage },
    { model: "CB650R", trims: ["Base", "E-Clutch"], category: "Naked", engine: "649 cc", image: heroImage },
    { model: "CBR500R", trims: ["ABS"], category: "Sportbike", engine: "471 cc", image: heroImage },
    { model: "CBR600RR", trims: ["Base", "ABS"], category: "Sportbike", engine: "599 cc", image: heroImage },
    { model: "CBR1000RR-R", trims: ["Fireblade SP"], category: "Sportbike", engine: "1000 cc", image: heroImage },
    { model: "Africa Twin", trims: ["Base", "DCT", "Adventure Sports"], category: "ADV", engine: "1084 cc", image: heroImage },
    { model: "Transalp", trims: ["XL750"], category: "ADV", engine: "755 cc", image: heroImage },
    { model: "CRF300L", trims: ["Base", "Rally"], category: "Dual Sport", engine: "286 cc", image: heroImage },
    { model: "CRF450RL", trims: ["Base"], category: "Dual Sport", engine: "449 cc", image: heroImage }
  ],
  Husqvarna: [
    { model: "Svartpilen 401", trims: ["Base"], category: "Naked", engine: "399 cc", image: heroImage },
    { model: "Vitpilen 401", trims: ["Base"], category: "Naked", engine: "399 cc", image: heroImage },
    { model: "Svartpilen 801", trims: ["Base"], category: "Naked", engine: "799 cc", image: heroImage },
    { model: "Norden 901", trims: ["Base", "Expedition"], category: "ADV", engine: "889 cc", image: heroImage },
    { model: "701 Enduro", trims: ["Base"], category: "Dual Sport", engine: "692 cc", image: heroImage },
    { model: "701 Supermoto", trims: ["Base"], category: "Supermoto", engine: "692 cc", image: heroImage }
  ],
  Indian: [
    { model: "Scout", trims: ["Base", "Sport", "Classic"], category: "Cruiser", engine: "1250 cc", image: heroImage },
    { model: "Scout Rogue", trims: ["Base", "Sixty"], category: "Cruiser", engine: "1133 cc", image: heroImage },
    { model: "FTR", trims: ["Base", "Sport", "R Carbon"], category: "Naked", engine: "1203 cc", image: heroImage },
    { model: "Chief", trims: ["Base", "Bobber", "Super Chief"], category: "Cruiser", engine: "1890 cc", image: heroImage },
    { model: "Chieftain", trims: ["Base", "Limited", "Dark Horse"], category: "Touring", engine: "1890 cc", image: heroImage },
    { model: "Roadmaster", trims: ["Base", "Limited", "Dark Horse"], category: "Touring", engine: "1890 cc", image: heroImage }
  ],
  Kawasaki: [
    { model: "Ninja 400", trims: ["Base", "ABS"], category: "Sportbike", engine: "399 cc", image: heroImage },
    { model: "Ninja 500", trims: ["Base", "SE", "ABS"], category: "Sportbike", engine: "451 cc", image: heroImage },
    { model: "Ninja 650", trims: ["Base", "ABS", "KRT"], category: "Sportbike", engine: "649 cc", image: heroImage },
    { model: "Ninja ZX-4RR", trims: ["KRT"], category: "Sportbike", engine: "399 cc", image: heroImage },
    { model: "Ninja ZX-6R", trims: ["Base", "ABS", "KRT"], category: "Sportbike", engine: "636 cc", image: heroImage },
    { model: "Ninja ZX-10R", trims: ["Base", "KRT", "RR"], category: "Sportbike", engine: "998 cc", image: heroImage },
    { model: "Z400", trims: ["Base", "ABS"], category: "Naked", engine: "399 cc", image: heroImage },
    { model: "Z500", trims: ["Base", "SE"], category: "Naked", engine: "451 cc", image: heroImage },
    { model: "Z650", trims: ["Base", "RS"], category: "Naked", engine: "649 cc", image: heroImage },
    { model: "Z900", trims: ["Base", "SE", "RS"], category: "Naked", engine: "948 cc", image: heroImage },
    { model: "Versys 650", trims: ["Base", "LT"], category: "Touring", engine: "649 cc", image: heroImage },
    { model: "Versys 1000", trims: ["SE LT+"], category: "Touring", engine: "1043 cc", image: heroImage },
    { model: "KLR650", trims: ["Base", "Adventure", "S"], category: "Dual Sport", engine: "652 cc", image: heroImage }
  ],
  KTM: [
    { model: "390 Duke", trims: ["Base"], category: "Naked", engine: "399 cc", image: heroImage },
    { model: "390 Adventure", trims: ["Base", "R"], category: "ADV", engine: "399 cc", image: heroImage },
    { model: "690 SMC R", trims: ["Base"], category: "Supermoto", engine: "693 cc", image: heroImage },
    { model: "690 Enduro R", trims: ["Base"], category: "Dual Sport", engine: "693 cc", image: heroImage },
    { model: "790 Duke", trims: ["Base"], category: "Naked", engine: "799 cc", image: heroImage },
    { model: "890 Duke R", trims: ["Base"], category: "Naked", engine: "890 cc", image: heroImage },
    { model: "890 Adventure", trims: ["Base", "R"], category: "ADV", engine: "889 cc", image: heroImage },
    { model: "990 Duke", trims: ["Base", "R"], category: "Naked", engine: "947 cc", image: heroImage },
    { model: "1290 Super Duke R", trims: ["Base", "EVO"], category: "Naked", engine: "1301 cc", image: heroImage },
    { model: "1290 Super Adventure", trims: ["S", "R"], category: "ADV", engine: "1301 cc", image: heroImage }
  ],
  Suzuki: [
    { model: "GSX-8S", trims: ["Base"], category: "Naked", engine: "776 cc", image: heroImage },
    { model: "GSX-8R", trims: ["Base"], category: "Sportbike", engine: "776 cc", image: heroImage },
    { model: "GSX-S750", trims: ["Base", "Z"], category: "Naked", engine: "749 cc", image: heroImage },
    { model: "GSX-S1000", trims: ["Base", "GT", "GX"], category: "Naked", engine: "999 cc", image: heroImage },
    { model: "GSX-R600", trims: ["Base"], category: "Sportbike", engine: "599 cc", image: heroImage },
    { model: "GSX-R750", trims: ["Base"], category: "Sportbike", engine: "750 cc", image: heroImage },
    { model: "GSX-R1000", trims: ["Base", "R"], category: "Sportbike", engine: "999 cc", image: heroImage },
    { model: "V-Strom 650", trims: ["Base", "XT", "Adventure"], category: "ADV", engine: "645 cc", image: heroImage },
    { model: "V-Strom 800DE", trims: ["Base", "Adventure"], category: "ADV", engine: "776 cc", image: heroImage },
    { model: "V-Strom 1050", trims: ["Base", "DE", "Adventure"], category: "ADV", engine: "1037 cc", image: heroImage },
    { model: "DR-Z400SM", trims: ["Base"], category: "Supermoto", engine: "398 cc", image: heroImage },
    { model: "Hayabusa", trims: ["Base"], category: "Sportbike", engine: "1340 cc", image: heroImage }
  ],
  Triumph: [
    { model: "Speed 400", trims: ["Base"], category: "Naked", engine: "398 cc", image: heroImage },
    { model: "Scrambler 400 X", trims: ["Base"], category: "Dual Sport", engine: "398 cc", image: heroImage },
    { model: "Trident 660", trims: ["Base"], category: "Naked", engine: "660 cc", image: heroImage },
    { model: "Tiger Sport 660", trims: ["Base"], category: "Touring", engine: "660 cc", image: "assets/triumph-tiger-build.png" },
    { model: "Daytona 660", trims: ["Base"], category: "Sportbike", engine: "660 cc", image: heroImage },
    { model: "Street Triple", trims: ["R", "RS", "Moto2"], category: "Naked", engine: "765 cc", image: heroImage },
    { model: "Speed Triple", trims: ["RS", "RR"], category: "Naked", engine: "1160 cc", image: heroImage },
    { model: "Tiger 900", trims: ["GT", "GT Pro", "Rally", "Rally Pro"], category: "ADV", engine: "888 cc", image: "assets/triumph-tiger-build.png" },
    { model: "Tiger 1200", trims: ["GT", "GT Pro", "Rally Pro", "Explorer"], category: "ADV", engine: "1160 cc", image: "assets/triumph-tiger-build.png" },
    { model: "Bonneville T100", trims: ["Base"], category: "Cruiser", engine: "900 cc", image: heroImage },
    { model: "Bonneville T120", trims: ["Base", "Black"], category: "Cruiser", engine: "1200 cc", image: heroImage },
    { model: "Speed Twin", trims: ["900", "1200", "RS"], category: "Naked", engine: "1200 cc", image: heroImage },
    { model: "Rocket 3", trims: ["R", "GT", "Storm"], category: "Cruiser", engine: "2458 cc", image: heroImage }
  ],
  Yamaha: [
    { model: "YZF-R3", trims: ["Base", "ABS", "Monster Energy"], category: "Sportbike", engine: "321 cc", image: heroImage },
    { model: "YZF-R7", trims: ["Base", "World GP", "Raven"], category: "Sportbike", engine: "689 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "YZF-R1", trims: ["Base", "M"], category: "Sportbike", engine: "998 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "MT-03", trims: ["Base"], category: "Naked", engine: "321 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "MT-07", trims: ["Base", "Pure"], category: "Naked", engine: "689 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "MT-09", trims: ["Base", "SP"], category: "Naked", engine: "890 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "MT-10", trims: ["Base", "SP"], category: "Naked", engine: "998 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "XSR700", trims: ["Base"], category: "Naked", engine: "689 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "XSR900", trims: ["Base", "GP"], category: "Naked", engine: "890 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "Tenere 700", trims: ["Base", "Rally", "World Raid"], category: "ADV", engine: "689 cc", image: "assets/triumph-tiger-build.png" },
    { model: "Tracer 9", trims: ["GT", "GT+"], category: "Touring", engine: "890 cc", image: "assets/yamaha-mt09-build.png" },
    { model: "Bolt R-Spec", trims: ["Base"], category: "Cruiser", engine: "942 cc", image: heroImage },
    { model: "TW200", trims: ["Base"], category: "Dual Sport", engine: "196 cc", image: heroImage },
    { model: "WR250R", trims: ["Base"], category: "Dual Sport", engine: "250 cc", image: heroImage },
    { model: "WR450F", trims: ["Base"], category: "Dirt Bike", engine: "450 cc", image: heroImage }
  ]
};

const motorcyclePhotoDatabase = buildMotorcyclePhotoDatabase();

function makeMod(data) {
  return {
    difficulty: "Medium",
    compatibility: "Verify fitment for exact year, trim, ABS, emissions equipment, and local rules.",
    tools: ["Metric hand tools", "Torque wrench", "Service manual"],
    required: ["Bike-specific hardware may be required"],
    recommended: ["Confirm torque specs", "Inspect after the first ride"],
    warnings: ["Installation needs vary by motorcycle and part design. Verify with the service manual or a qualified mechanic."],
    maintenance: ["Retorque hardware after initial riding", "Inspect during routine service"],
    subtypes: [],
    brands: [],
    risk: "Medium",
    labor: { min: 0.5, max: 1.0, notes: "Rough estimate. Bike access and corrosion can change labor time." },
    access: [],
    ...data
  };
}

const mods = [
  makeMod({
    id: "full-exhaust",
    name: "Full Exhaust System",
    category: "Exhaust",
    family: "Complete exhaust",
    difficulty: "Medium",
    compatibility: "Check O2 sensor, catalytic converter, header routing, belly pan clearance, and emissions legality.",
    description: "Replaces headers and muffler for weight, sound, and airflow changes.",
    changes: "Exhaust flow, sound level, heat routing, fueling needs",
    tools: ["Metric sockets", "Torque wrench", "Spring puller", "O2 sensor socket", "Penetrating oil"],
    required: ["ECU tune or fuel controller may be required", "New exhaust gaskets may be needed", "O2 sensor bung or adapter may be needed"],
    recommended: ["Check local noise and emissions rules", "Inspect for exhaust leaks", "Retorque hardware after heat cycles"],
    warnings: ["Running without proper fuel adjustment may cause poor performance, overheating, lean/rich operation, or premature damage on some bikes."],
    maintenance: ["Recheck clamp tension", "Inspect heat shielding", "Confirm no wiring or bodywork contact"],
    subtypes: ["Full stainless system", "Titanium full system", "Race-only header", "Cat-delete header", "High-mount system"],
    brands: [
      { name: "Akrapovic", note: "Premium titanium/carbon options, often higher price." },
      { name: "Yoshimura", note: "Street and race systems with strong Japanese-bike coverage." },
      { name: "M4", note: "Popular sport/naked bike systems with louder race options." },
      { name: "Arrow", note: "European fitments and multiple canister styles." }
    ],
    risk: "High",
    labor: { min: 2.0, max: 4.0, notes: "Fairings, seized studs, O2 routing, and header access can add time." },
    access: ["exhaust", "o2-sensor"]
  }),
  makeMod({
    id: "slip-on",
    name: "Slip-On Exhaust",
    category: "Exhaust",
    family: "Muffler / canister",
    difficulty: "Easy",
    compatibility: "Confirm inlet diameter, hanger position, passenger peg clearance, and baffle legality.",
    description: "Replaces the muffler while retaining most stock headers and catalytic equipment.",
    changes: "Sound, rear weight, canister appearance",
    required: ["Mid-pipe gasket or clamp may be needed"],
    recommended: ["Check exhaust leak at the joint", "Confirm turn signal and luggage clearance"],
    warnings: ["Fueling changes are usually smaller than a full system, but some bikes may still benefit from mapping checks."],
    subtypes: ["Street legal slip-on", "Race baffle", "High mount", "Low mount", "Carbon canister", "Stainless canister"],
    brands: [
      { name: "LeoVince", note: "Common street slip-ons with removable baffles." },
      { name: "SC-Project", note: "Aggressive compact race-style cans." },
      { name: "Two Brothers", note: "Louder sport-bike focused options." }
    ],
    risk: "Medium",
    labor: { min: 0.4, max: 1.0, notes: "Usually quick unless bodywork or luggage racks block access." }
  }),
  makeMod({
    id: "air-filter",
    name: "High-Flow Air Filter",
    category: "Intake / Airbox",
    family: "Filter element",
    difficulty: "Easy",
    compatibility: "Verify filter seal, airbox fitment, washable vs dry-media service, and intake noise expectations.",
    description: "Adds a serviceable intake filter that may change airflow.",
    changes: "Airbox flow, intake sound, and maintenance interval",
    tools: ["Screwdrivers", "Metric sockets", "Shop towel"],
    required: ["No universal required supporting parts"],
    recommended: ["Consider fueling check if paired with exhaust changes", "Clean and oil only when specified by the filter maker"],
    warnings: ["Poor sealing can let debris into the engine."],
    maintenance: ["Inspect seal after dusty rides", "Use correct cleaner and oil"],
    subtypes: ["Drop-in filter", "Pod filter", "Foam filter", "DNA-style high-flow filter", "Pre-filter"],
    brands: [
      { name: "K&N", note: "Oiled cotton reusable filters." },
      { name: "DNA", note: "High-flow filters popular on sport and naked bikes." },
      { name: "Sprint Filter", note: "Dry-media performance filters." },
      { name: "Twin Air", note: "Foam options common in off-road use." }
    ],
    risk: "Medium",
    labor: { min: 0.4, max: 1.0, notes: "Tank lift/removal and airbox access drive the estimate." },
    access: ["airbox"]
  }),
  makeMod({
    id: "velocity-stacks",
    name: "Velocity Stacks / Intake Funnels",
    category: "Intake / Airbox",
    family: "Internal intake tuning",
    difficulty: "Hard",
    compatibility: "Match stack length and shape to exact throttle bodies, airbox, and tune.",
    description: "Changes intake tract behavior for throttle response or top-end power.",
    changes: "Power curve, intake resonance, fueling needs",
    required: ["Fueling review commonly recommended", "Airbox access"],
    recommended: ["Dyno verification", "Throttle body inspection"],
    warnings: ["Incorrect parts can reduce rideability or create fueling issues."],
    subtypes: ["Short stacks", "Tall stacks", "Variable-length stacks", "Mixed-length kits"],
    brands: [
      { name: "Graves", note: "Race-focused Yamaha/Kawasaki coverage." },
      { name: "Factory Pro", note: "Tuning-oriented intake components." },
      { name: "Rottweiler", note: "Adventure and V-twin intake systems." }
    ],
    risk: "High",
    labor: { min: 1.5, max: 3.5, notes: "Airbox removal and throttle body access can be time-consuming." },
    access: ["airbox", "throttle-body"]
  }),
  makeMod({
    id: "ais-pair-delete",
    name: "AIS / PAIR Valve Delete",
    category: "Emissions / Air Injection",
    family: "Air injection block-off",
    difficulty: "Medium",
    compatibility: "Check emissions legality, ECU codes, vacuum routing, and block-off plate fitment.",
    description: "Removes or blocks the secondary air injection system commonly accessed under the tank and airbox.",
    changes: "Exhaust popping, service access, emissions equipment",
    tools: ["Metric sockets", "Pliers", "Vacuum caps", "Service manual"],
    required: ["Block-off plates or caps", "Vacuum caps", "ECU or resistor solution may be needed on some bikes"],
    recommended: ["Pair with air filter service while the airbox is open", "Check for fault codes after install"],
    warnings: ["This may affect emissions legality. Confirm local rules before deleting emissions equipment."],
    maintenance: ["Inspect caps and plates for leaks", "Confirm no warning lights"],
    subtypes: ["Block-off plates", "Hose cap kit", "Electronic servo/resistor kit", "Race-only delete kit"],
    brands: [
      { name: "Graves", note: "Common sportbike block-off kits." },
      { name: "Driven Racing", note: "Billet block-off plates for multiple platforms." },
      { name: "SmartMoto", note: "PAIR/AIS removal kits and electronics on some bikes." }
    ],
    risk: "Medium",
    labor: { min: 1.2, max: 2.5, notes: "Often requires tank lift/removal and airbox access." },
    access: ["airbox", "emissions"]
  }),
  makeMod({
    id: "ecu-tune",
    name: "ECU Tune / Fuel Flash",
    category: "ECU / Fuel Management",
    family: "Fuel and throttle mapping",
    difficulty: "Professional Recommended",
    compatibility: "Match tune to exact model, ECU, exhaust, intake, emissions equipment, and fuel quality.",
    description: "Adjusts fueling, throttle behavior, ignition, and related parameters for the installed setup.",
    changes: "Fuel map, ignition behavior, throttle response, fan strategy",
    tools: ["Dealer or tuner interface", "Battery tender", "Dyno access when available"],
    required: ["Quality tune matched to installed parts"],
    recommended: ["Baseline inspection before tuning", "Dyno or data-log verification when available"],
    warnings: ["Incorrect maps can reduce reliability or create unsafe throttle response."],
    subtypes: ["ECU flash", "Piggyback fuel controller", "Auto-tune module", "Dyno tune", "Mail-in ECU service"],
    brands: [
      { name: "Woolich Racing", note: "ECU flashing suite for many sport/naked bikes." },
      { name: "FTECU", note: "Popular Yamaha and sportbike flashing support." },
      { name: "Dynojet Power Commander", note: "Piggyback fuel controller ecosystem." },
      { name: "Rapid Bike", note: "Adaptive fuel modules on selected bikes." }
    ],
    risk: "Medium",
    labor: { min: 0.5, max: 3.0, notes: "Flash-only can be short; dyno tuning can take several hours." },
    access: ["electronics"]
  }),
  makeMod({
    id: "quickshifter",
    name: "Quickshifter / Auto-Blipper",
    category: "ECU / Fuel Management",
    family: "Shift electronics",
    difficulty: "Medium",
    compatibility: "Confirm shift pattern, rod length, ECU support, and upshift/downshift capability.",
    description: "Adds clutchless shifting support where compatible.",
    changes: "Shift feel, ignition cut, throttle blip behavior",
    required: ["Bike-specific sensor and harness", "ECU configuration may be needed"],
    recommended: ["Check chain slack", "Verify shift rod geometry"],
    warnings: ["Poor setup can cause missed shifts or gearbox wear."],
    subtypes: ["Strain gauge sensor", "Push sensor", "Pull sensor", "Up-only quickshifter", "Up/down auto-blipper"],
    brands: [
      { name: "Dynojet", note: "Quickshifter expansion for Power Commander setups." },
      { name: "HealTech", note: "iQSE standalone quickshifter options." },
      { name: "HM Quickshifter", note: "Race-focused sensors and modules." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 2.5, notes: "Bodywork, tank access, and calibration affect time." },
    access: ["electronics", "controls"]
  }),
  makeMod({
    id: "brake-lines",
    name: "Stainless Brake Lines",
    category: "Brakes",
    family: "Hydraulic lines",
    difficulty: "Hard",
    compatibility: "Confirm ABS routing, banjo fitting angles, line length, and master cylinder compatibility.",
    description: "Improves lever feel by replacing rubber brake lines.",
    changes: "Brake lever feel and hydraulic routing",
    tools: ["Line wrench", "Torque wrench", "Brake fluid", "Bleeder kit"],
    required: ["Fresh brake fluid", "New crush washers"],
    recommended: ["Professional bleed for ABS systems", "Pad and rotor inspection"],
    warnings: ["Brake work must be leak-free and properly bled before riding."],
    subtypes: ["Front line kit", "Rear line kit", "Full ABS kit", "Race two-line front kit", "Custom-length lines"],
    brands: [
      { name: "Galfer", note: "Common stainless line kits and rotors." },
      { name: "Spiegler", note: "Custom colors, fittings, and line lengths." },
      { name: "Goodridge", note: "Established brake hose manufacturer." }
    ],
    risk: "High",
    labor: { min: 1.5, max: 3.5, notes: "ABS modules and hidden routing can add time." },
    access: ["brakes", "hydraulics"]
  }),
  makeMod({
    id: "brake-pads",
    name: "Brake Pads",
    category: "Brakes",
    family: "Friction material",
    difficulty: "Easy",
    compatibility: "Match caliper shape, rotor material, street/track heat range, and ABS needs.",
    description: "Changes braking bite, heat tolerance, dust, noise, and rotor wear.",
    changes: "Initial bite, fade resistance, brake feel",
    required: ["Correct pad shape", "Brake cleaner"],
    recommended: ["Inspect rotors", "Bed pads per manufacturer instructions"],
    warnings: ["Track pads may perform poorly when cold on the street."],
    subtypes: ["Organic", "Semi-metallic", "Sintered street", "Race compound", "Wet-weather compound"],
    brands: [
      { name: "EBC", note: "Broad street and track pad range." },
      { name: "Vesrah", note: "Track and racing pad options." },
      { name: "Brembo", note: "OEM and performance pad compounds." }
    ],
    risk: "Medium",
    labor: { min: 0.4, max: 1.2, notes: "Dual front discs and dirty calipers add time." },
    access: ["brakes", "wheel-end"]
  }),
  makeMod({
    id: "brake-rotors",
    name: "Brake Rotors",
    category: "Brakes",
    family: "Discs",
    difficulty: "Medium",
    compatibility: "Match rotor diameter, bolt pattern, offset, ABS ring, and pad compound.",
    description: "Replaces brake discs for performance, wear, or weight changes.",
    changes: "Brake feel, heat capacity, unsprung weight",
    required: ["Rotor bolts may need replacement", "Threadlocker when specified"],
    recommended: ["New pads with new rotors", "Check wheel bearings"],
    warnings: ["Incorrect rotor offset or torque can create brake pulsation or unsafe braking."],
    subtypes: ["Round rotor", "Wave rotor", "Floating rotor", "Oversize rotor", "Rear rotor"],
    brands: [
      { name: "Brembo", note: "Premium street and racing rotors." },
      { name: "Galfer", note: "Wave and performance rotors." },
      { name: "EBC", note: "Broad street replacement coverage." }
    ],
    risk: "High",
    labor: { min: 1.0, max: 2.5, notes: "Wheel removal and careful torque sequence are required." },
    access: ["brakes", "wheel-end"]
  }),
  makeMod({
    id: "master-cylinder",
    name: "Radial Master Cylinder",
    category: "Brakes",
    family: "Lever hydraulics",
    difficulty: "Hard",
    compatibility: "Match piston size, brake light switch, reservoir, lever clearance, and ABS system.",
    description: "Changes lever ratio and brake feel at the handlebar.",
    changes: "Lever feel, modulation, hydraulic pressure delivery",
    required: ["Brake fluid", "Reservoir mount", "Brake light switch solution"],
    recommended: ["Stainless lines", "Full system bleed", "Lever guard for track use"],
    warnings: ["Wrong piston size can make brakes too wooden or too grabby."],
    subtypes: ["16 mm", "17 mm", "19 mm", "Forged radial", "Billet radial", "Adjustable ratio"],
    brands: [
      { name: "Brembo", note: "RCS and racing master cylinder options." },
      { name: "Galespeed", note: "Premium adjustable-ratio masters." },
      { name: "Accossato", note: "Sport and race brake controls." }
    ],
    risk: "High",
    labor: { min: 1.5, max: 3.0, notes: "Hydraulic bleed and switch wiring can add time." },
    access: ["brakes", "controls"]
  }),
  makeMod({
    id: "rear-shock",
    name: "Adjustable Rear Shock",
    category: "Suspension",
    family: "Rear damping",
    difficulty: "Hard",
    compatibility: "Set spring rate for rider weight, luggage, linkage style, and ride height.",
    description: "Adds better damping and ride-height control.",
    changes: "Ride height, sag, damping, cornering behavior",
    tools: ["Rear stand", "Torque wrench", "Spanner wrench"],
    required: ["Correct spring rate", "Sag setup"],
    recommended: ["Front suspension setup to match", "Alignment and tire pressure check"],
    warnings: ["Incorrect setup may make handling worse."],
    subtypes: ["Emulsion shock", "Piggyback reservoir", "Remote reservoir", "Ride-height adjustable", "Electronic suspension compatible"],
    brands: [
      { name: "Ohlins", note: "Premium road and track dampers." },
      { name: "K-Tech", note: "Sport and racing suspension options." },
      { name: "Nitron", note: "Configurable street/track shocks." },
      { name: "YSS", note: "Value-oriented replacement shocks." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 2.5, notes: "Some bikes require tank, subframe, or exhaust clearance work." },
    access: ["suspension"]
  }),
  makeMod({
    id: "fork-cartridges",
    name: "Fork Cartridge Kit",
    category: "Suspension",
    family: "Front damping",
    difficulty: "Professional Recommended",
    compatibility: "Match fork diameter, spring rate, oil height, and riding use.",
    description: "Upgrades internal fork damping for better front-end control.",
    changes: "Compression, rebound, front-end feedback",
    required: ["Fork oil", "Fork seals may be needed", "Correct springs"],
    recommended: ["Professional setup", "Steering head bearing inspection"],
    warnings: ["Incorrect oil height or assembly can compromise handling."],
    subtypes: ["Drop-in cartridge", "20 mm kit", "25 mm kit", "Closed cartridge", "Spring and valve kit"],
    brands: [
      { name: "Ohlins", note: "Premium cartridge kits and springs." },
      { name: "Andreani", note: "Popular street cartridge upgrades." },
      { name: "Race Tech", note: "Gold Valve and spring solutions." }
    ],
    risk: "High",
    labor: { min: 2.5, max: 5.0, notes: "Fork removal, disassembly, oil height, and setup drive labor." },
    access: ["suspension", "front-end"]
  }),
  makeMod({
    id: "handlebars",
    name: "Handlebar Change",
    category: "Handlebars / Controls",
    family: "Bar geometry",
    difficulty: "Medium",
    compatibility: "Confirm clamp diameter, cable length, brake line length, tank clearance, and switchgear fit.",
    description: "Changes rider reach, leverage, comfort, and steering feel.",
    changes: "Ergonomics, leverage, wrist angle, cable routing",
    required: ["Correct bar diameter", "New grips may be needed", "Bar-end solution"],
    recommended: ["Check full-lock clearance", "Verify throttle snaps closed"],
    warnings: ["Incorrect routing can bind throttle, brake, or clutch controls."],
    subtypes: ["Flat bar", "Riser bar", "Clubman", "Clip-ons", "Ape hanger", "Tracker bar", "Fat bar"],
    brands: [
      { name: "Renthal", note: "Popular street, off-road, and fat bars." },
      { name: "ProTaper", note: "Motocross and supermoto bars." },
      { name: "Woodcraft", note: "Sportbike clip-ons and controls." },
      { name: "Vortex", note: "Race clip-ons and bar hardware." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 3.0, notes: "Controls, drilling locator holes, and cables can change the estimate." },
    access: ["controls"]
  }),
  makeMod({
    id: "levers",
    name: "Adjustable Levers",
    category: "Handlebars / Controls",
    family: "Hand controls",
    difficulty: "Easy",
    compatibility: "Match clutch type, brake master, switch tabs, and lever pivot design.",
    description: "Changes reach and feel for brake and clutch controls.",
    changes: "Lever reach, comfort, control feel",
    required: ["Bike-specific lever fitment"],
    recommended: ["Verify brake light switch", "Confirm clutch safety switch"],
    warnings: ["Poorly fitting levers can drag brakes or defeat safety switches."],
    subtypes: ["Shorty levers", "Long levers", "Folding levers", "Race levers", "Adjustable reach"],
    brands: [
      { name: "ASV", note: "Folding levers with broad fitment." },
      { name: "CRG", note: "Premium street and race levers." },
      { name: "Pazzo", note: "Adjustable sportbike lever options." }
    ],
    risk: "Medium",
    labor: { min: 0.3, max: 0.8, notes: "Usually quick, but switch tabs must be verified." },
    access: ["controls"]
  }),
  makeMod({
    id: "rearsets",
    name: "Rearsets / Foot Controls",
    category: "Ergonomics",
    family: "Foot controls",
    difficulty: "Medium",
    compatibility: "Confirm shift pattern, brake light switch, ABS lines, exhaust clearance, and rider position.",
    description: "Moves foot pegs and controls for clearance, comfort, or track use.",
    changes: "Foot position, lean clearance, shift linkage feel",
    required: ["Bike-specific rearset kit", "Brake light switch solution may be needed"],
    recommended: ["Threadlocker", "Shift linkage adjustment", "Brake pedal free play check"],
    warnings: ["Incorrect brake pedal setup can drag the rear brake or reduce brake light function."],
    subtypes: ["Street rearsets", "Race rearsets", "Adjustable pegs", "Reverse shift", "Folding pegs"],
    brands: [
      { name: "Woodcraft", note: "Race-friendly serviceable parts." },
      { name: "Vortex", note: "Popular sportbike rearsets." },
      { name: "Gilles Tooling", note: "Premium adjustable rearsets." },
      { name: "Bonamici", note: "High-end race controls." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 2.5, notes: "Brake switch and shift linkage setup affect labor." },
    access: ["controls"]
  }),
  makeMod({
    id: "tires-adv",
    name: "ADV 70/30 Tires",
    category: "Tires / Wheels",
    family: "Tires",
    difficulty: "Professional Recommended",
    compatibility: "Match wheel size, load rating, speed rating, tube/tubeless type, and clearance.",
    description: "Balances pavement stability with gravel-road traction.",
    changes: "Traction, steering feel, braking distance, road noise",
    tools: ["Tire machine", "Balancer", "Valve cores"],
    required: ["Correct tire sizes", "Wheel balancing"],
    recommended: ["New valve stems", "TPMS service when equipped"],
    warnings: ["Wrong size or rating can affect handling and safety."],
    subtypes: ["Street sport", "Sport touring", "Track slick", "Rain tire", "ADV 90/10", "ADV 70/30", "Knobby", "Whitewall cruiser"],
    brands: [
      { name: "Michelin", note: "Road, sport, touring, and ADV lines." },
      { name: "Pirelli", note: "Sport, track, and adventure options." },
      { name: "Dunlop", note: "Street, track, cruiser, and dirt options." },
      { name: "Bridgestone", note: "Sport and touring tire families." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 2.0, notes: "Estimate assumes wheels are on the bike; shop method varies." },
    access: ["wheel-end"]
  }),
  makeMod({
    id: "wheels",
    name: "Aftermarket Wheels",
    category: "Tires / Wheels",
    family: "Wheels",
    difficulty: "Professional Recommended",
    compatibility: "Confirm axle size, rotor spacing, cush drive, ABS ring, wheel width, and tire size.",
    description: "Changes weight, style, and handling response.",
    changes: "Unsprung weight, steering response, appearance",
    required: ["Correct spacers", "Rotor and sprocket hardware", "Wheel balancing"],
    recommended: ["New bearings and seals", "TPMS transfer if equipped"],
    warnings: ["Incorrect spacers or rotor offset can cause unsafe handling or brake issues."],
    subtypes: ["Forged aluminum", "Carbon fiber", "Spoked wheels", "Tubeless conversion", "Supermoto wheel set"],
    brands: [
      { name: "Marchesini", note: "Premium forged sportbike wheels." },
      { name: "Rotobox", note: "Carbon wheel options." },
      { name: "Warp 9", note: "Supermoto and off-road wheel sets." }
    ],
    risk: "High",
    labor: { min: 1.5, max: 3.5, notes: "Rotor/sprocket transfer and ABS spacing add time." },
    access: ["wheel-end", "brakes"]
  }),
  makeMod({
    id: "chain-sprockets",
    name: "Chain / Sprocket Kit",
    category: "Final Drive",
    family: "Gearing",
    difficulty: "Medium",
    compatibility: "Match chain pitch, sprocket tooth counts, swingarm clearance, and speedometer behavior.",
    description: "Changes acceleration, cruising RPM, and final drive wear items.",
    changes: "Acceleration, highway RPM, chain maintenance",
    required: ["Correct chain length", "Front and rear sprockets", "Riveted master link"],
    recommended: ["Chain tool", "Fresh countershaft nut or washer when specified", "Speedometer correction if needed"],
    warnings: ["Improper riveting or alignment can cause chain failure."],
    subtypes: ["520 conversion", "525 OEM pitch", "530 heavy-duty", "+2 rear sprocket", "-1 front sprocket", "Steel rear", "Aluminum rear"],
    brands: [
      { name: "DID", note: "Premium chain options." },
      { name: "EK", note: "Street and race chains." },
      { name: "Vortex", note: "Sprockets and conversion kits." },
      { name: "Supersprox", note: "Hybrid steel/aluminum rear sprockets." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 2.5, notes: "Countershaft access and chain riveting affect time." },
    access: ["final-drive"]
  }),
  makeMod({
    id: "clutch-kit",
    name: "Clutch Plates / Slipper Clutch",
    category: "Clutch / Transmission",
    family: "Clutch system",
    difficulty: "Hard",
    compatibility: "Match friction material, basket, spring rate, slipper ramp design, and oil type.",
    description: "Refreshes clutch drive or adds slipper/assist behavior where supported.",
    changes: "Clutch bite, engine braking behavior, lever effort",
    required: ["Clutch cover gasket", "Oil may be needed", "Correct torque specs"],
    recommended: ["Inspect basket notching", "Soak friction plates as directed"],
    warnings: ["Wrong stack height can cause slipping or dragging."],
    subtypes: ["Friction plate kit", "Heavy-duty springs", "Slipper clutch", "Assist/slipper conversion", "Clutch basket"],
    brands: [
      { name: "Barnett", note: "Clutch plates and springs." },
      { name: "Rekluse", note: "Auto-clutch and clutch upgrades." },
      { name: "STM", note: "Premium slipper clutches." }
    ],
    risk: "High",
    labor: { min: 1.5, max: 4.0, notes: "Oil drain, gasket cleanup, and stack measurement affect time." },
    access: ["engine-side"]
  }),
  makeMod({
    id: "fender",
    name: "Fender Eliminator",
    category: "Lighting / Electrical",
    family: "Rear lighting and plate mount",
    difficulty: "Easy",
    compatibility: "Check plate light, turn signal spacing, reflector rules, and local plate angle laws.",
    description: "Tidies the rear plate and signal assembly.",
    changes: "Rear lighting mount and license plate position",
    tools: ["Allen keys", "Wire connectors", "Threadlocker"],
    required: ["Plate illumination may be required"],
    recommended: ["Waterproof electrical connections", "Verify turn signal visibility"],
    warnings: ["Some plate angles or lighting setups may be illegal for street use."],
    subtypes: ["Fixed tail tidy", "Adjustable plate bracket", "Integrated signal kit", "Swingarm plate mount", "Plug-and-play harness"],
    brands: [
      { name: "TST Industries", note: "Popular sport/naked bike tail tidies and signals." },
      { name: "Yoshimura", note: "Clean plate kits for many street bikes." },
      { name: "R&G", note: "European-tail tidy coverage." }
    ],
    risk: "Low",
    labor: { min: 0.6, max: 1.5, notes: "Wiring and bodywork removal drive the range." },
    access: ["rear-body", "electrical"]
  }),
  makeMod({
    id: "integrated-tail",
    name: "Integrated Tail Light",
    category: "Lighting / Electrical",
    family: "Rear lighting",
    difficulty: "Medium",
    compatibility: "Confirm signal color, flash rate, legality, connector style, and visibility.",
    description: "Combines tail, brake, and turn signal functions in one rear light assembly.",
    changes: "Rear visibility, appearance, signal placement",
    required: ["Plug adapters or wiring work may be needed", "Flasher relay or resistors may be needed"],
    recommended: ["Keep or add visible turn signals where required", "Waterproof all connections"],
    warnings: ["Integrated signals may not meet local visibility or spacing rules."],
    subtypes: ["Sequential signal", "Smoked lens", "Clear lens", "Plug-and-play", "Brake strobe"],
    brands: [
      { name: "TST Industries", note: "Integrated lights with optional programming." },
      { name: "Custom LED", note: "Bright programmable tail lights." },
      { name: "Motodynamic", note: "Sequential integrated tail lights." }
    ],
    risk: "Medium",
    labor: { min: 0.7, max: 2.0, notes: "Tail bodywork and wiring quality matter." },
    access: ["rear-body", "electrical"]
  }),
  makeMod({
    id: "aux-lights",
    name: "Auxiliary Lights",
    category: "Lighting / Electrical",
    family: "Visibility lighting",
    difficulty: "Medium",
    compatibility: "Confirm charging capacity, mounting, switch location, beam pattern, and legality.",
    description: "Adds additional lighting for visibility, touring, or off-road use.",
    changes: "Night visibility, current draw, cockpit controls",
    required: ["Wiring harness with fuse", "Switch or controller", "Mounting brackets"],
    recommended: ["Relay harness", "Aim lights carefully", "Weatherproof connectors"],
    warnings: ["Poor wiring can drain the battery or create electrical faults."],
    subtypes: ["Fog lights", "Spot lights", "Flood lights", "Ditch lights", "DRL pods"],
    brands: [
      { name: "Denali", note: "Premium motorcycle lighting and controllers." },
      { name: "Baja Designs", note: "High-output off-road lighting." },
      { name: "Rigid", note: "Durable LED auxiliary lights." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 3.0, notes: "Clean wiring, switch routing, and fairing removal add time." },
    access: ["electrical", "front-end"]
  }),
  makeMod({
    id: "frame-sliders",
    name: "Frame Sliders",
    category: "Protection",
    family: "Frame-mounted protection",
    difficulty: "Easy",
    compatibility: "Use correct mount points, spacer stack, engine bolt torque, and cut/no-cut fitment.",
    description: "Adds bolt-on protection for minor tip-over or slide events.",
    changes: "Crash protection and mounting hardware",
    tools: ["Metric sockets", "Torque wrench"],
    required: ["Correct length bolts", "Service manual torque values"],
    recommended: ["Threadlocker when specified", "Check clearance to bodywork"],
    warnings: ["Poorly mounted sliders may damage engine mounts or frame tabs."],
    subtypes: ["No-cut sliders", "Cut-style sliders", "Aero puck sliders", "Offset bracket sliders", "Race replaceable pucks", "Street long-puck sliders"],
    brands: [
      { name: "Woodcraft", note: "Track-focused sliders with replaceable pucks." },
      { name: "R&G", note: "Broad street fitment and aero pucks." },
      { name: "Evotech Performance", note: "Machined street protection components." },
      { name: "Puig", note: "Street sliders and touring accessories." }
    ],
    risk: "Low",
    labor: { min: 0.4, max: 1.3, notes: "Cut-style fairing sliders can take much longer than no-cut kits." },
    access: ["protection"]
  }),
  makeMod({
    id: "crash-bars",
    name: "Crash Bars",
    category: "Protection",
    family: "Adventure / touring protection",
    difficulty: "Medium",
    compatibility: "Confirm engine mount points, skid plate fitment, bodywork clearance, and luggage compatibility.",
    description: "Adds tubular protection around engine or bodywork.",
    changes: "Drop protection, weight, service access",
    required: ["Bike-specific mounting hardware"],
    recommended: ["Threadlocker", "Retorque after first ride", "Check vibration points"],
    warnings: ["Poorly designed bars can transfer impact into expensive frame or engine points."],
    subtypes: ["Upper bars", "Lower bars", "Full cage", "Stunt cage", "Adventure engine guards"],
    brands: [
      { name: "SW-Motech", note: "ADV and touring protection systems." },
      { name: "Outback Motortek", note: "Heavy-duty adventure protection." },
      { name: "Heed", note: "Value-oriented crash bars for ADV/touring." }
    ],
    risk: "Low",
    labor: { min: 1.0, max: 2.5, notes: "Multiple engine mounts and skid plate conflicts can add time." },
    access: ["protection", "engine-mounts"]
  }),
  makeMod({
    id: "skid-plate",
    name: "Skid Plate / Bash Plate",
    category: "Protection",
    family: "Underside protection",
    difficulty: "Easy",
    compatibility: "Confirm exhaust clearance, oil drain access, center stand fitment, and mounting brackets.",
    description: "Protects engine cases and exhaust routing from debris and impacts.",
    changes: "Underside protection, service access, resonance",
    required: ["Mount brackets", "Correct fasteners"],
    recommended: ["Foam or isolation where specified", "Check oil-change access"],
    warnings: ["Incorrect mounting can vibrate, crack brackets, or contact the exhaust."],
    subtypes: ["Aluminum plate", "Composite plate", "Linkage guard", "Full rally plate", "Oil-filter guard"],
    brands: [
      { name: "AXP Racing", note: "Composite skid plates for dirt/ADV use." },
      { name: "AltRider", note: "Adventure protection accessories." },
      { name: "SW-Motech", note: "Touring/ADV skid plates." }
    ],
    risk: "Low",
    labor: { min: 0.4, max: 1.2, notes: "Usually quick unless crash bars share mounts." },
    access: ["protection"]
  }),
  makeMod({
    id: "case-covers",
    name: "Engine Case Covers",
    category: "Protection",
    family: "Case protection",
    difficulty: "Easy",
    compatibility: "Confirm stator/clutch cover shape, gasket requirements, and clearance.",
    description: "Adds protective covers over vulnerable engine cases.",
    changes: "Slide protection and engine side appearance",
    required: ["Bike-specific covers", "Sealant or gasket only when specified"],
    recommended: ["Clean case surfaces", "Check bolt length and torque"],
    warnings: ["Incorrect fasteners can damage engine covers."],
    subtypes: ["Clutch cover", "Stator cover", "Pulse cover", "Full race cover set", "Carbon cover"],
    brands: [
      { name: "GB Racing", note: "Race-approved engine protection." },
      { name: "Woodcraft", note: "Replaceable skid plates and covers." },
      { name: "R&G", note: "Street and track case covers." }
    ],
    risk: "Low",
    labor: { min: 0.4, max: 1.2, notes: "Some covers are bolt-on; replacement covers may need oil drain/gasket work." },
    access: ["engine-side", "protection"]
  }),
  makeMod({
    id: "luggage",
    name: "Side Luggage Racks",
    category: "Luggage / Touring",
    family: "Cargo mounting",
    difficulty: "Medium",
    compatibility: "Verify exhaust clearance, passenger peg mounts, subframe load limit, and case system.",
    description: "Adds hard or soft pannier mounting for touring.",
    changes: "Cargo capacity, weight distribution, rear width",
    tools: ["Sockets", "Threadlocker", "Torque wrench"],
    required: ["Rack-specific hardware"],
    recommended: ["Suspension preload adjustment", "Load limit check"],
    warnings: ["Overloading can change handling and braking distance."],
    subtypes: ["Hard pannier rack", "Soft luggage rack", "Top case rack", "Quick-release rack", "Rackless saddlebag system"],
    brands: [
      { name: "Givi", note: "Hard luggage and Monokey systems." },
      { name: "SW-Motech", note: "Quick-release racks and soft luggage." },
      { name: "Mosko Moto", note: "Adventure soft luggage systems." },
      { name: "Kriega", note: "Modular soft luggage." }
    ],
    risk: "Low",
    labor: { min: 0.8, max: 2.0, notes: "Turn signals, exhaust, and tail plastics affect install time." },
    access: ["rear-body", "touring"]
  }),
  makeMod({
    id: "windscreen",
    name: "Windscreen / Flyscreen",
    category: "Bodywork / Aero",
    family: "Wind management",
    difficulty: "Easy",
    compatibility: "Confirm mounting brackets, dash clearance, and buffeting expectations.",
    description: "Changes wind protection and front-end appearance.",
    changes: "Wind pressure, noise, cockpit airflow",
    required: ["Correct brackets and hardware"],
    recommended: ["Test different heights if touring", "Use rubber well nuts where specified"],
    warnings: ["Tall screens can create buffeting depending on rider height and helmet."],
    subtypes: ["Sport screen", "Touring screen", "Short flyscreen", "Tinted screen", "Adjustable screen"],
    brands: [
      { name: "Puig", note: "Street and touring screens." },
      { name: "MRA", note: "Adjustable and spoiler screens." },
      { name: "Zero Gravity", note: "Sportbike windscreen options." }
    ],
    risk: "Low",
    labor: { min: 0.2, max: 0.8, notes: "Usually quick if brackets are accessible." },
    access: ["front-body"]
  }),
  makeMod({
    id: "bodywork",
    name: "Bodywork / Fairing Kit",
    category: "Bodywork / Aero",
    family: "Panels and aero",
    difficulty: "Hard",
    compatibility: "Confirm mounting tabs, heat clearance, paint fitment, fasteners, and street equipment.",
    description: "Replaces or adds panels for track, protection, or appearance.",
    changes: "Aero, service access, appearance, heat management",
    required: ["Fastener kit", "Heat shielding where needed", "Paint or finish work may be needed"],
    recommended: ["Test fit before paint", "Check turn signal and mirror mounts"],
    warnings: ["Poorly fitted panels can rub tires, exhaust, or controls."],
    subtypes: ["Track fairings", "Carbon panels", "Belly pan", "Seat cowl", "Winglets", "Radiator shrouds"],
    brands: [
      { name: "Armour Bodies", note: "Track bodywork." },
      { name: "Hotbodies", note: "Race and street fairing kits." },
      { name: "Ilmberger", note: "Premium carbon bodywork." }
    ],
    risk: "Medium",
    labor: { min: 2.0, max: 6.0, notes: "Test fitting, drilling, and paint protection can take time." },
    access: ["bodywork"]
  }),
  makeMod({
    id: "radiator-guard",
    name: "Radiator Guard",
    category: "Cooling",
    family: "Cooling protection",
    difficulty: "Easy",
    compatibility: "Confirm radiator shape, fan clearance, and airflow needs.",
    description: "Protects the radiator from road debris.",
    changes: "Cooling protection and front-end airflow",
    required: ["Bike-specific guard"],
    recommended: ["Clean radiator fins before install", "Monitor temps after install"],
    warnings: ["Dense guards may affect cooling on some bikes in hot or slow traffic."],
    subtypes: ["Mesh guard", "Aluminum guard", "Oil cooler guard", "Combo radiator/oil cooler kit"],
    brands: [
      { name: "Evotech Performance", note: "Machined guards with clean fitment." },
      { name: "R&G", note: "Broad guard coverage." },
      { name: "Cox Racing", note: "Performance radiator guards." }
    ],
    risk: "Low",
    labor: { min: 0.3, max: 1.0, notes: "Fairings or beak panels may need removal." },
    access: ["front-body", "cooling"]
  }),
  makeMod({
    id: "cooling-fan",
    name: "Cooling Fan / Fan Switch",
    category: "Cooling",
    family: "Cooling control",
    difficulty: "Medium",
    compatibility: "Confirm fan size, thermostat behavior, ECU control, and charging system.",
    description: "Adds or changes cooling airflow behavior for slow riding or hot conditions.",
    changes: "Low-speed cooling, electrical load, fan activation point",
    required: ["Wiring harness or controller", "Fuse protection", "Mounting bracket"],
    recommended: ["Coolant inspection", "Check charging output"],
    warnings: ["Poor wiring or low-quality switches can create overheating or battery issues."],
    subtypes: ["Aux fan", "Manual fan switch", "Lower-temp fan switch", "High-flow fan"],
    brands: [
      { name: "Trail Tech", note: "Off-road fan kits and temperature control." },
      { name: "SPAL", note: "High-quality electric fans." },
      { name: "Samco", note: "Often paired with hose/cooling upgrades." }
    ],
    risk: "Medium",
    labor: { min: 1.0, max: 3.0, notes: "Radiator access and wiring routing drive the range." },
    access: ["cooling", "electrical"]
  }),
  makeMod({
    id: "cams",
    name: "Performance Cams",
    category: "Engine / Internal",
    family: "Valve train",
    difficulty: "Professional Recommended",
    compatibility: "Confirm piston-to-valve clearance, valve springs, cam timing, fueling, and reliability goals.",
    description: "Changes valve timing and lift for powerband changes.",
    changes: "Power curve, idle quality, tuning requirements",
    required: ["Valve cover gasket may be needed", "Cam timing tools", "Fueling/tuning work"],
    recommended: ["Valve clearance check", "Dyno tune", "Compression/leakdown baseline"],
    warnings: ["Internal engine work can cause severe damage if timing or clearance is incorrect."],
    subtypes: ["Street cams", "Race cams", "Intake cam swap", "Adjustable cam gears", "Valve spring kit"],
    brands: [
      { name: "Web Cam", note: "Custom and performance motorcycle cams." },
      { name: "Hot Cams", note: "Off-road and powersports cam options." },
      { name: "Yoshimura", note: "Race engine components on select platforms." }
    ],
    risk: "High",
    labor: { min: 4.0, max: 10.0, notes: "Engine layout, valve adjustment type, and timing tools change labor heavily." },
    access: ["engine-internal"]
  }),
  makeMod({
    id: "big-bore",
    name: "Big Bore / Piston Kit",
    category: "Engine / Internal",
    family: "Displacement",
    difficulty: "Professional Recommended",
    compatibility: "Confirm cylinder plating, compression ratio, fueling, cooling, clutch capacity, and reliability goals.",
    description: "Increases displacement or compression with piston and cylinder work.",
    changes: "Torque, heat load, fueling, reliability margin",
    required: ["Gasket kit", "Machine work may be needed", "Tune", "Break-in oil and procedure"],
    recommended: ["Clutch inspection", "Cooling review", "Dyno tune"],
    warnings: ["Engine internal modifications can reduce reliability if mismatched or poorly assembled."],
    subtypes: ["Big bore cylinder", "High-compression piston", "Forged piston", "Stroker kit", "Complete top-end kit"],
    brands: [
      { name: "JE Pistons", note: "Forged piston options." },
      { name: "Wiseco", note: "Piston kits across powersports." },
      { name: "Takegawa", note: "Mini-moto and small-displacement engine kits." }
    ],
    risk: "High",
    labor: { min: 6.0, max: 16.0, notes: "Top-end access, machine work, and tuning dominate time." },
    access: ["engine-internal"]
  }),
  makeMod({
    id: "turbo-supercharger",
    name: "Turbo / Supercharger Kit",
    category: "Forced Induction / Nitrous",
    family: "Forced induction",
    difficulty: "Professional Recommended",
    compatibility: "Confirm engine strength, fueling, compression, oiling, cooling, packaging, and tune support.",
    description: "Adds forced induction for major power gains.",
    changes: "Power, heat, fueling demand, reliability requirements",
    required: ["Fuel system upgrades", "ECU tuning", "Oil/cooling routing", "Fabrication may be needed"],
    recommended: ["Engine health baseline", "Clutch upgrade", "Boost control", "Wideband monitoring"],
    warnings: ["Forced induction can quickly damage an engine if fueling, heat, or boost control is wrong."],
    subtypes: ["Turbo kit", "Supercharger kit", "Intercooled kit", "Low-boost street kit", "Race-only kit"],
    brands: [
      { name: "TTS Performance", note: "Supercharger systems for select motorcycles." },
      { name: "RCC Turbos", note: "High-power turbo systems." },
      { name: "ProBoost", note: "Turbo kits for selected platforms." }
    ],
    risk: "High",
    labor: { min: 10.0, max: 30.0, notes: "Fabrication, oil routing, heat management, and tuning make this highly variable." },
    access: ["engine", "fuel", "cooling", "fabrication"]
  }),
  makeMod({
    id: "nitrous",
    name: "Nitrous System",
    category: "Forced Induction / Nitrous",
    family: "Power adder",
    difficulty: "Professional Recommended",
    compatibility: "Confirm fuel supply, bottle mounting, jetting, ignition timing, and engine strength.",
    description: "Adds a controlled nitrous oxide shot for short power increases.",
    changes: "Peak power, fuel demand, engine stress",
    required: ["Bottle mount", "Fuel/nitrous solenoids", "Switching and safety controls", "Tune review"],
    recommended: ["Window switch", "Wideband monitoring", "Colder plugs where appropriate"],
    warnings: ["Incorrect nitrous setup can cause immediate engine damage."],
    subtypes: ["Dry kit", "Wet kit", "Progressive controller", "Small shot street kit", "Race-only kit"],
    brands: [
      { name: "Nitrous Express", note: "Powersports nitrous systems." },
      { name: "DynoTune", note: "Compact nitrous components." },
      { name: "NOS", note: "General nitrous hardware." }
    ],
    risk: "High",
    labor: { min: 3.0, max: 8.0, notes: "Mounting, fuel routing, wiring, and tuning add time." },
    access: ["fuel", "electrical", "engine"]
  }),
  makeMod({
    id: "gps-tracker",
    name: "GPS Tracker / Alarm",
    category: "Electronics / Instruments",
    family: "Security electronics",
    difficulty: "Medium",
    compatibility: "Confirm battery draw, cellular coverage, hidden mounting, and subscription requirements.",
    description: "Adds theft tracking, alerts, or alarm behavior.",
    changes: "Security, standby current draw, app connectivity",
    required: ["Fused power connection", "Hidden mount location"],
    recommended: ["Battery tender if parked often", "Test alerts before relying on it"],
    warnings: ["Poor installation can drain the battery or expose the tracker location."],
    subtypes: ["GPS tracker", "Tilt alarm", "Immobilizer", "AirTag mount", "Dashcam/security camera"],
    brands: [
      { name: "Monimoto", note: "Motorcycle-focused GPS alarm tracker." },
      { name: "Datatool", note: "Motorcycle alarms and trackers." },
      { name: "Scorpio", note: "Motorcycle alarm systems." }
    ],
    risk: "Low",
    labor: { min: 0.5, max: 2.0, notes: "Hidden clean installs take longer than simple battery connections." },
    access: ["electrical"]
  }),
  makeMod({
    id: "dash-display",
    name: "Dash / Data Logger",
    category: "Electronics / Instruments",
    family: "Instrumentation",
    difficulty: "Hard",
    compatibility: "Confirm CAN bus support, sensor inputs, mount, power, and street equipment.",
    description: "Adds data display, lap timing, telemetry, or logging.",
    changes: "Instrumentation, diagnostics, track data",
    required: ["Power and signal wiring", "Mounting bracket", "Sensor adapters may be needed"],
    recommended: ["Backup stock settings", "Waterproof connectors", "Test all warning lights"],
    warnings: ["Incorrect wiring can disable critical warnings or create electrical faults."],
    subtypes: ["Lap timer", "Full race dash", "Data logger", "OBD display", "GPS speed display"],
    brands: [
      { name: "AiM", note: "Track-focused dashes and loggers." },
      { name: "Trail Tech", note: "Off-road and dual-sport instruments." },
      { name: "Koso", note: "Street dash replacements and gauges." }
    ],
    risk: "Medium",
    labor: { min: 1.5, max: 5.0, notes: "Signal wiring and custom mounting can take time." },
    access: ["electrical", "cockpit"]
  }),
  makeMod({
    id: "heated-grips",
    name: "Heated Grips",
    category: "Ergonomics",
    family: "Comfort controls",
    difficulty: "Medium",
    compatibility: "Confirm bar diameter, throttle tube, controller mount, and charging output.",
    description: "Adds heated hand grips for cold weather riding.",
    changes: "Rider comfort, electrical load, cockpit controls",
    required: ["Fused power", "Controller or switch", "Grip adhesive where specified"],
    recommended: ["Relay-switched power", "Check throttle return", "Battery health check"],
    warnings: ["Poor wiring can drain the battery; tight grips can affect throttle return."],
    subtypes: ["Integrated controller grips", "Separate controller", "Heated grip wraps", "OEM accessory grips"],
    brands: [
      { name: "Oxford", note: "Popular aftermarket heated grips." },
      { name: "Koso", note: "Heated grip and thumb warmer options." },
      { name: "BikeMaster", note: "Value heated grip kits." }
    ],
    risk: "Medium",
    labor: { min: 0.8, max: 2.0, notes: "Clean switched-power wiring takes more time than direct wiring." },
    access: ["controls", "electrical"]
  }),
  makeMod({
    id: "seat",
    name: "Seat Upgrade",
    category: "Ergonomics",
    family: "Comfort",
    difficulty: "Easy",
    compatibility: "Confirm seat height, latch design, passenger seat, and heating options.",
    description: "Changes comfort, reach to ground, and long-distance support.",
    changes: "Comfort, rider height, appearance",
    required: ["Bike-specific seat pan or cover"],
    recommended: ["Test height before long trips", "Waterproof seams if needed"],
    warnings: ["Tall or wide seats can make low-speed handling harder for some riders."],
    subtypes: ["Comfort seat", "Low seat", "Tall rally seat", "Gel insert", "Custom upholstery", "Heated seat"],
    brands: [
      { name: "Sargent", note: "Touring and sport-touring seats." },
      { name: "Corbin", note: "Custom formed seats." },
      { name: "Seat Concepts", note: "Dual-sport and ADV seat kits." }
    ],
    risk: "Low",
    labor: { min: 0.1, max: 1.5, notes: "Complete seats are quick; upholstery kits take longer." },
    access: ["ergonomics"]
  }),
  makeMod({
    id: "wrap-paint",
    name: "Wrap / Paint / Graphics",
    category: "Cosmetic",
    family: "Finish",
    difficulty: "Hard",
    compatibility: "Confirm material durability, fuel resistance, heat zones, and panel condition.",
    description: "Changes the bike's visual identity with finish work.",
    changes: "Appearance, paint protection, resale taste",
    required: ["Surface prep", "Panel removal may be needed"],
    recommended: ["Heat-resistant material near exhaust", "Clear coat or PPF where appropriate"],
    warnings: ["Poor prep can lift, bubble, or damage existing finish."],
    subtypes: ["Vinyl wrap", "Paint", "Powder coat", "Cerakote", "Decal kit", "Paint protection film"],
    brands: [
      { name: "3M", note: "Vinyl and protection films." },
      { name: "Avery Dennison", note: "Wrap films and colors." },
      { name: "Cerakote", note: "Durable coating for metal parts." }
    ],
    risk: "Low",
    labor: { min: 2.0, max: 12.0, notes: "Panel complexity and finish quality drive time." },
    access: ["bodywork", "finish"]
  })
];

const overlapRules = [
  {
    id: "airbox-filter-pair",
    title: "Airbox access overlap",
    modIds: ["ais-pair-delete", "air-filter"],
    reducedModId: "air-filter",
    adjustedLabor: { min: 0.1, max: 0.2 },
    note: "Air filter labor drops to about 0.1-0.2 hr when paired with AIS/PAIR valve work because the tank/airbox access is already open."
  },
  {
    id: "brake-rotor-pad",
    title: "Front brake access overlap",
    modIds: ["brake-rotors", "brake-pads"],
    reducedModId: "brake-pads",
    adjustedLabor: { min: 0.1, max: 0.3 },
    note: "Brake pad labor is reduced when rotors are already being changed because the wheel/caliper work overlaps."
  },
  {
    id: "wheels-tires",
    title: "Wheel and tire overlap",
    modIds: ["wheels", "tires-adv"],
    reducedModId: "tires-adv",
    adjustedLabor: { min: 0.3, max: 0.6 },
    note: "Tire mounting time is reduced when wheels are already being replaced, though balancing still applies."
  }
];

const laborBenchmarkDatabase = {
  "full-exhaust": { min: 2.0, max: 4.5, confidence: "Medium", source: "Online flat-rate style benchmark", basis: "Public install writeups, shop flat-rate conventions, and service-manual access steps for header, O2 sensor, and bodywork removal.", notes: "Fairings, seized exhaust studs, O2 routing, and header access can push this toward the high side." },
  "slip-on": { min: 0.3, max: 0.9, confidence: "High", source: "Online accessory install benchmark", basis: "Common muffler-only installs with stock headers retained.", notes: "Usually quick unless luggage racks, passenger pegs, or bodywork block the muffler joint." },
  "air-filter": { min: 0.4, max: 1.1, confidence: "High", source: "Online service interval benchmark", basis: "Air filter replacement procedures commonly require seat/tank/airbox access on street bikes.", notes: "Tank lift/removal and airbox fasteners drive the range." },
  "velocity-stacks": { min: 1.6, max: 3.8, confidence: "Medium", source: "Online race-prep benchmark", basis: "Airbox removal plus internal intake access and setup checks.", notes: "Throttle body access and calibration checks can add time." },
  "ais-pair-delete": { min: 1.2, max: 2.8, confidence: "Medium", source: "Online forum/install benchmark", basis: "PAIR/AIS delete kits commonly share airbox access with filter service.", notes: "Often requires tank lift/removal, airbox access, vacuum caps, and fault-code checks." },
  "ecu-tune": { min: 0.5, max: 3.0, confidence: "Medium", source: "Online tuner-service benchmark", basis: "Flash-only work is short; dyno setup, pulls, and map revisions take longer.", notes: "Mail-in or bench flashes are shorter than full dyno tuning." },
  "quickshifter": { min: 1.0, max: 2.6, confidence: "Medium", source: "Online electronics install benchmark", basis: "Sensor, shift rod, harness routing, and calibration steps vary by bike.", notes: "Bodywork, tank access, and ECU setup affect time." },
  "brake-lines": { min: 1.6, max: 3.8, confidence: "Medium", source: "Online brake-service benchmark", basis: "Line routing, ABS modules, fluid bleeding, and leak checks.", notes: "ABS routing and hidden line clips can make this a longer job." },
  "brake-pads": { min: 0.4, max: 1.1, confidence: "High", source: "Online brake-service benchmark", basis: "Pad swaps are routine service, with extra time for dual calipers and cleaning.", notes: "Dirty calipers, pad pins, and bedding checks affect time." },
  "brake-rotors": { min: 1.0, max: 2.6, confidence: "Medium", source: "Online wheel/brake benchmark", basis: "Wheel removal, rotor bolt service, ABS ring checks, and torque sequence.", notes: "Rotor bolt condition and dual front discs can add time." },
  "master-cylinder": { min: 1.4, max: 3.2, confidence: "Medium", source: "Online brake-control benchmark", basis: "Hydraulic control replacement, reservoir mount, switch wiring, and bleed.", notes: "Brake light switch and full bleed quality drive the range." },
  "rear-shock": { min: 1.0, max: 2.8, confidence: "Medium", source: "Online suspension benchmark", basis: "Shock swaps range from direct access to subframe/bodywork removal.", notes: "Some bikes require tank, subframe, exhaust, or linkage clearance work." },
  "fork-cartridges": { min: 2.8, max: 5.5, confidence: "Medium", source: "Online suspension-service benchmark", basis: "Fork removal, disassembly, spring/oil setup, and reinstall.", notes: "Oil height, specialty tools, and spring setup drive the estimate." },
  "handlebars": { min: 1.0, max: 3.2, confidence: "Medium", source: "Online controls install benchmark", basis: "Bar swap, controls transfer, locator holes, cable routing, and clearance checks.", notes: "Cable/brake-line length and switchgear locator holes can change labor." },
  "levers": { min: 0.3, max: 0.8, confidence: "High", source: "Online accessory install benchmark", basis: "Lever swaps are short but need safety-switch and free-play checks.", notes: "Fitment tabs and switch actuation must be verified." },
  "rearsets": { min: 1.0, max: 2.6, confidence: "Medium", source: "Online controls install benchmark", basis: "Foot controls, shift linkage, brake switch, and pedal setup.", notes: "Reverse shift and pressure switches can add time." },
  "tires-adv": { min: 1.0, max: 2.2, confidence: "Medium", source: "Online tire-service benchmark", basis: "Wheel removal, tire mounting, balancing, and valve/TPMS checks.", notes: "Estimate assumes wheels start on the bike; loose-wheel tire changes are shorter." },
  "wheels": { min: 1.6, max: 3.8, confidence: "Medium", source: "Online wheel-service benchmark", basis: "Wheel swap plus rotor/sprocket transfer, spacers, ABS rings, and balancing.", notes: "Rotor/sprocket transfer and ABS spacing add time." },
  "chain-sprockets": { min: 1.1, max: 2.7, confidence: "Medium", source: "Online final-drive benchmark", basis: "Sprocket access, chain sizing, riveting, alignment, and torque checks.", notes: "Countershaft access and chain riveting affect time." },
  "clutch-kit": { min: 1.8, max: 4.3, confidence: "Medium", source: "Online engine-side service benchmark", basis: "Cover removal, gasket cleanup, stack measurement, and oil/fluid handling.", notes: "Stack height, gasket cleanup, and oil drain needs affect time." },
  "fender": { min: 0.6, max: 1.6, confidence: "High", source: "Online tail-tidy install benchmark", basis: "Rear bodywork removal, plate light, turn signals, and wiring.", notes: "Plug-and-play kits are shorter; signal rewiring takes longer." },
  "integrated-tail": { min: 0.7, max: 2.1, confidence: "Medium", source: "Online lighting install benchmark", basis: "Tail bodywork, connectors, flasher/resistor work, and visibility checks.", notes: "Wiring quality and bodywork access matter." },
  "aux-lights": { min: 1.2, max: 3.4, confidence: "Medium", source: "Online electrical accessory benchmark", basis: "Mounts, fused power, relay/controller, switch routing, and aiming.", notes: "Clean wiring and switch placement are the main labor variables." },
  "frame-sliders": { min: 0.4, max: 1.4, confidence: "High", source: "Online protection accessory benchmark", basis: "No-cut sliders are quick; cut-style fairing sliders require measuring and trimming.", notes: "Cut-style fairing sliders can take much longer than no-cut kits." },
  "crash-bars": { min: 1.1, max: 2.8, confidence: "Medium", source: "Online protection accessory benchmark", basis: "Multiple engine mounts, bracket alignment, and skid-plate/bodywork conflicts.", notes: "Shared mounts and engine-bolt sequencing affect labor." },
  "skid-plate": { min: 0.4, max: 1.3, confidence: "High", source: "Online protection accessory benchmark", basis: "Mounting bracket install and exhaust/oil drain clearance checks.", notes: "Usually quick unless crash bars share mounts." },
  "case-covers": { min: 0.4, max: 1.3, confidence: "High", source: "Online protection accessory benchmark", basis: "Bolt-on covers are short; replacement covers may need gasket/oil work.", notes: "Confirm bolt length and whether the cover is protective or replacement." },
  "luggage": { min: 0.8, max: 2.2, confidence: "Medium", source: "Online touring accessory benchmark", basis: "Rack assembly, subframe mounts, turn signal clearance, and exhaust spacing.", notes: "Turn signals, exhaust, and tail plastics affect install time." },
  "windscreen": { min: 0.2, max: 0.8, confidence: "High", source: "Online accessory install benchmark", basis: "Screen/bracket swaps are commonly short front-body jobs.", notes: "Usually quick if brackets are accessible." },
  "bodywork": { min: 2.0, max: 6.5, confidence: "Low", source: "Online bodywork install benchmark", basis: "Track/street fairings vary widely by drilling, trimming, paint, and fastener setup.", notes: "Test fitting, drilling, heat shielding, and paint protection can take time." },
  "radiator-guard": { min: 0.3, max: 1.1, confidence: "High", source: "Online protection accessory benchmark", basis: "Guard install with possible front fairing/beak panel removal.", notes: "Fairings or beak panels may need removal." },
  "cooling-fan": { min: 1.0, max: 3.2, confidence: "Medium", source: "Online cooling/electrical benchmark", basis: "Radiator access, fan mounting, fused wiring, and switch/controller setup.", notes: "Radiator access and wiring routing drive the range." },
  "cams": { min: 4.5, max: 11.0, confidence: "Low", source: "Online engine-build benchmark", basis: "Valve cover access, timing setup, clearance checks, and engine layout vary heavily.", notes: "Engine layout, valve adjustment type, and timing tools change labor heavily." },
  "big-bore": { min: 7.0, max: 18.0, confidence: "Low", source: "Online engine-build benchmark", basis: "Top-end teardown, gasket prep, machine work coordination, break-in setup, and tune.", notes: "Machine work and model-specific top-end access make this highly variable." },
  "turbo-supercharger": { min: 12.0, max: 32.0, confidence: "Low", source: "Online custom-build benchmark", basis: "Forced-induction installs often include fabrication, oil/cooling routing, fueling, and tuning.", notes: "Fabrication, oil routing, heat management, and tuning make this highly variable." },
  "nitrous": { min: 3.0, max: 8.5, confidence: "Low", source: "Online power-adder benchmark", basis: "Bottle mount, solenoid routing, fuel/nitrous plumbing, wiring, and safety controls.", notes: "Mounting, fuel routing, wiring, and tuning add time." },
  "gps-tracker": { min: 0.5, max: 2.0, confidence: "Medium", source: "Online security accessory benchmark", basis: "Hidden tracker/alarm installs vary by power source, concealment, and testing.", notes: "Hidden clean installs take longer than simple battery connections." },
  "dash-display": { min: 1.6, max: 5.5, confidence: "Low", source: "Online electronics/race-dash benchmark", basis: "Mount fabrication, power, CAN/sensor integration, and warning-light verification.", notes: "Signal wiring and custom mounting can take time." },
  "heated-grips": { min: 0.8, max: 2.1, confidence: "High", source: "Online comfort accessory benchmark", basis: "Grip removal, throttle tube fitment, switched power, controller mount, and cable routing.", notes: "Clean switched-power wiring takes more time than direct wiring." },
  "seat": { min: 0.1, max: 1.5, confidence: "High", source: "Online comfort accessory benchmark", basis: "Complete seats are quick; seat-cover or upholstery work takes longer.", notes: "Complete seats are quick; upholstery kits take longer." },
  "wrap-paint": { min: 2.0, max: 12.0, confidence: "Low", source: "Online finish-work benchmark", basis: "Panel removal, prep, wrap/paint complexity, and finish quality vary widely.", notes: "Panel complexity and finish quality drive time." }
};

const categoryLaborFallbacks = {
  Exhaust: { min: 0.8, max: 3.5, confidence: "Low", source: "Category benchmark fallback", basis: "Exhaust jobs vary from slip-on to full header work." },
  "Intake / Airbox": { min: 0.5, max: 2.5, confidence: "Low", source: "Category benchmark fallback", basis: "Most intake jobs depend on tank and airbox access." },
  Brakes: { min: 0.6, max: 3.0, confidence: "Low", source: "Category benchmark fallback", basis: "Brake work depends on wheel removal, hydraulic bleeding, and ABS routing." },
  Suspension: { min: 1.0, max: 5.0, confidence: "Low", source: "Category benchmark fallback", basis: "Suspension labor depends on stand setup, access, disassembly, and setup." },
  "Lighting / Electrical": { min: 0.7, max: 3.0, confidence: "Low", source: "Category benchmark fallback", basis: "Electrical accessory time depends on bodywork and wiring quality." },
  Protection: { min: 0.4, max: 2.5, confidence: "Low", source: "Category benchmark fallback", basis: "Protection parts vary from bolt-on covers to engine-mount systems." },
  Ergonomics: { min: 0.3, max: 2.5, confidence: "Low", source: "Category benchmark fallback", basis: "Ergonomic changes depend on controls, wiring, upholstery, and setup." }
};

const categories = ["All", ...new Set(mods.map((mod) => mod.category))];

function selectedVehicle() {
  return vehicles.find((vehicle) => vehicle.id === state.selectedVehicleId) || vehicles[0];
}

function catalogMakes() {
  return Object.keys(motorcycleCatalog).sort();
}

function catalogModels(make) {
  return motorcycleCatalog[make] || [];
}

function catalogEntry(make, model) {
  return catalogModels(make).find((entry) => entry.model === model) || catalogModels(make)[0] || null;
}

function exactCatalogEntry(make, model) {
  return catalogModels(make).find((entry) => entry.model === model) || null;
}

function modelOptions(make) {
  return catalogModels(make).map((entry) => entry.model);
}

function trimOptions(make, model) {
  return catalogEntry(make, model)?.trims || vehicleDropdowns.trims;
}

function photoDatabaseKey(make, model) {
  return `${make} ${model}`;
}

function photoTypeFor(make, model, category = "") {
  const name = `${make} ${model} ${category}`.toLowerCase();
  if (/grom|monkey|cub|mini|scooter/.test(name)) return /cub|scooter/.test(name) ? "scooter" : "mini";
  if (/street glide|road glide|chieftain|roadmaster|bagger|low rider|street bob|fat boy|sportster|nightster|scout|chief|cruiser|bonneville|rocket|bolt/.test(name)) return "cruiser";
  if (/touring|tracer|versys|xr\b|gt\+|gt\b|tiger sport/.test(name)) return "touring";
  if (/adv|adventure|tiger|tenere|africa|transalp|v-strom|gs\b|tuareg|norden|pan america|desertx/.test(name)) return "adv";
  if (/supermoto|smc|dr-z|701/.test(name)) return "supermoto";
  if (/dirt|dual sport|crf|wr|klr|enduro|tw200/.test(name)) return "dual";
  if (/track|sportbike|r1|r7|r3|cbr|ninja|gsx-r|panigale|rs 660|s 1000|m 1000|zx-|daytona|hayabusa/.test(name)) return "sport";
  return "naked";
}

function photoRecordFor(make, model, category = "") {
  const key = photoDatabaseKey(make, model);
  const exact = exactShowroomImages[key];
  if (exact) {
    return {
      ...exact,
      asset: exact.imageUrl,
      type: photoTypeFor(make, model, category),
      key
    };
  }

  const type = photoTypeFor(make, model, category);
  const placeholder = showroomCategoryImages[type] || showroomCategoryImages.naked;
  const label = {
    adv: "ADV motorcycle",
    sport: "Sportbike",
    track: "Track bike",
    dual: "Dual sport motorcycle",
    mini: "Mini motorcycle",
    naked: "Naked motorcycle",
    cruiser: "Cruiser",
    touring: "Touring motorcycle",
    supermoto: "Supermoto",
    dirt: "Dirt bike",
    scooter: "Scooter"
  }[type] || "Motorcycle";
  return {
    ...placeholder,
    asset: placeholder.imageUrl,
    imageAlt: `${placeholder.imageAlt.replace(/\.$/, "")} for ${make} ${model}.`,
    confidence: "Category showroom placeholder",
    match: `${label} showroom placeholder`,
    type,
    key
  };
}

function buildMotorcyclePhotoDatabase() {
  return Object.fromEntries(
    Object.entries(motorcycleCatalog).flatMap(([make, entries]) =>
      entries.map((entry) => {
        const record = photoRecordFor(make, entry.model, entry.category);
        return [record.key, record];
      })
    )
  );
}

function stockPhotoFor(make, model, category = "") {
  return (motorcyclePhotoDatabase[photoDatabaseKey(make, model)] || photoRecordFor(make, model, category)).imageUrl;
}

function stockPhotoRecordFor(make, model, category = "") {
  return motorcyclePhotoDatabase[photoDatabaseKey(make, model)] || photoRecordFor(make, model, category);
}

function photoDatabaseSize() {
  return Object.keys(motorcyclePhotoDatabase).length;
}

function colorValue(vehicle) {
  return vehicle.color || "#4b5563";
}

function colorLabel(value) {
  return basicBikeColors.find((color) => color.value === value)?.name || "Custom color";
}

function vehicleFormDefaults() {
  const imageRecord = stockPhotoRecordFor("Yamaha", "MT-09", "Naked");
  return {
    id: "",
    nickname: "New Build",
    year: "2026",
    make: "Yamaha",
    model: "MT-09",
    trim: "Base",
    category: "Naked",
    engine: "890 cc",
    mileage: "0-1,000 mi",
    use: "Street",
    image: imageRecord.imageUrl,
    imageUrl: imageRecord.imageUrl,
    imageAlt: imageRecord.imageAlt,
    imageSource: imageRecord.imageSource,
    imageType: imageRecord.imageType,
    photoMode: "stock",
    color: "#2563eb",
    notes: ""
  };
}

function vehicleForForm() {
  return vehicles.find((vehicle) => vehicle.id === state.editingVehicleId) || vehicleFormDefaults();
}

function ensureOption(options, value) {
  if (!value || options.some((option) => String(option) === String(value))) return options;
  return [String(value), ...options];
}

function vehicleMods(vehicle = selectedVehicle()) {
  return vehicle.mods.map((id) => mods.find((mod) => mod.id === id)).filter(Boolean);
}

function byId(id) {
  return mods.find((mod) => mod.id === id);
}

function formatHours(range) {
  return `${range.min.toFixed(1)}-${range.max.toFixed(1)} hr`;
}

function laborBenchmarkForMod(mod) {
  const benchmark = laborBenchmarkDatabase[mod.id] || categoryLaborFallbacks[mod.category] || {};
  return {
    min: benchmark.min ?? mod.labor.min,
    max: benchmark.max ?? mod.labor.max,
    confidence: benchmark.confidence || "Low",
    source: benchmark.source || "Local estimator fallback",
    basis: benchmark.basis || "No public benchmark matched this exact modification yet; using the catalog fallback range.",
    notes: benchmark.notes || mod.labor.notes
  };
}

function modLaborRange(mod) {
  const benchmark = laborBenchmarkForMod(mod);
  return {
    min: benchmark.min,
    max: benchmark.max,
    notes: benchmark.notes
  };
}

function confidenceClass(confidence = "Low") {
  return confidence.toLowerCase();
}

function laborEstimate(vehicle = selectedVehicle()) {
  const installed = vehicleMods(vehicle);
  const installedIds = new Set(installed.map((mod) => mod.id));
  const lineItems = installed.map((mod) => {
    const benchmark = laborBenchmarkForMod(mod);
    const range = modLaborRange(mod);
    return {
      id: mod.id,
      name: mod.name,
      base: range,
      adjusted: { ...range },
      note: benchmark.notes,
      source: benchmark.source,
      confidence: benchmark.confidence,
      basis: benchmark.basis
    };
  });
  const savings = [];

  overlapRules.forEach((rule) => {
    const applies = rule.modIds.every((id) => installedIds.has(id));
    if (!applies) return;

    const target = lineItems.find((item) => item.id === rule.reducedModId);
    if (!target) return;

    const savedMin = Math.max(0, target.adjusted.min - rule.adjustedLabor.min);
    const savedMax = Math.max(0, target.adjusted.max - rule.adjustedLabor.max);
    target.adjusted = { ...rule.adjustedLabor };
    target.note = rule.note;
    target.adjustmentTitle = rule.title;
    savings.push({ ...rule, saved: { min: savedMin, max: savedMax } });
  });

  const totals = lineItems.reduce(
    (sum, item) => ({
      min: sum.min + item.adjusted.min,
      max: sum.max + item.adjusted.max
    }),
    { min: 0, max: 0 }
  );

  return { lineItems, savings, totals };
}

function missingSupportItems(vehicle = selectedVehicle()) {
  const installedNames = new Set(vehicleMods(vehicle).map((mod) => mod.name.toLowerCase()));
  const installedIds = new Set(vehicle.mods);
  const items = new Set();

  vehicleMods(vehicle).forEach((mod) => {
    [...mod.required, ...mod.recommended].forEach((item) => {
      const normalized = item.toLowerCase();
      if (normalized.includes("ecu") && installedIds.has("ecu-tune")) return;
      if (normalized.includes("air filter") && installedNames.has("high-flow air filter")) return;
      items.add(item);
    });
  });

  return [...items].slice(0, 10);
}

function mileageNumber(vehicle = selectedVehicle()) {
  const numbers = String(vehicle.mileage || "").match(/\d[\d,]*/g);
  if (!numbers) return 0;
  return Math.max(...numbers.map((value) => Number(value.replace(/,/g, ""))).filter(Boolean));
}

function serviceManualRecommendations(vehicle = selectedVehicle()) {
  const miles = mileageNumber(vehicle);
  const mileageLabel = vehicle.mileage || "unknown mileage";
  const recommendations = [
    `Current mileage is ${mileageLabel}. Compare this build against the original OEM service manual maintenance chart for the exact model and year.`
  ];

  if (!miles) {
    recommendations.push("Add current mileage to unlock better service-manual reminders.");
    return recommendations;
  }

  if (miles <= 1000) {
    recommendations.push("Confirm the initial break-in service is complete or scheduled, including oil/filter and basic fastener checks where specified.");
  }

  if (miles >= 4000) {
    recommendations.push("Oil/filter, chain slack, brake pad wear, controls, lights, tires, and fluid levels commonly appear in recurring mileage checks.");
  }

  if (miles >= 8000) {
    recommendations.push("At this mileage, inspect the air filter, cooling system condition, steering/suspension play, brake fluid age, and mod hardware after heat/vibration cycles.");
  }

  if (miles >= 12000) {
    recommendations.push("Plan for larger interval items that may include spark plugs, throttle body sync, valve clearance inspection, coolant, or brake fluid depending on the OEM manual.");
  }

  const checkpoints = [600, 4000, 8000, 12000, 16000, 24000, 32000, 48000];
  const nextCheckpoint = checkpoints.find((checkpoint) => checkpoint > miles);
  if (nextCheckpoint) {
    recommendations.push(`Next planning checkpoint: around ${nextCheckpoint.toLocaleString()} mi. Use the OEM manual interval, not this mock estimate, as the source of truth.`);
  }

  return recommendations.slice(0, 5);
}

function hasFuelManagement(vehicle = selectedVehicle()) {
  return vehicle.mods.some((id) => id === "ecu-tune");
}

function hasExhaustChange(vehicle = selectedVehicle()) {
  return vehicleMods(vehicle).some((mod) => mod.category === "Exhaust");
}

function warningKey(vehicle, warning) {
  return `${vehicle.id}:${String(warning).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 96)}`;
}

function isFuelWarning(warning) {
  return /fuel|fueling|mapping|lean|rich|ecu tune|fuel adjustment/i.test(warning);
}

function optimizedWarningItems(vehicle, warnings) {
  const unique = [...new Set(warnings.filter(Boolean))];
  return unique.filter((warning) => !(hasExhaustChange(vehicle) && hasFuelManagement(vehicle) && isFuelWarning(warning)));
}

function warningOptimizationNotes(vehicle, warnings) {
  if (hasExhaustChange(vehicle) && hasFuelManagement(vehicle) && warnings.some(isFuelWarning)) {
    return ["Fuel-related exhaust warning hidden because this build already includes ECU tune / fuel management."];
  }
  return [];
}

function riskLevel(vehicle = selectedVehicle()) {
  const risks = vehicleMods(vehicle).map((mod) => mod.risk);
  if (risks.includes("High")) return "High";
  if (risks.includes("Medium")) return "Medium";
  return "Low";
}

function resetRouteScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.querySelector(".main-area")?.scrollTo?.({ top: 0, left: 0, behavior: "auto" });
}

function setRoute(route, data = {}) {
  const nextData = { ...data };
  if (route === "vehicle-form" && !("editingVehicleId" in nextData)) {
    nextData.editingVehicleId = null;
  }
  Object.assign(state, nextData, { route });
  render();
  resetRouteScroll();
}

function statusClass(status) {
  if (status === "Stock" || status === "Lightly Modified") return "good";
  return "warn";
}

function riskClass(risk) {
  return risk.toLowerCase();
}

function brandPreview(mod) {
  return mod.brands.slice(0, 3).map((brand) => brand.name).join(", ");
}

function colorBadge(vehicle) {
  return `<span class="badge color-badge"><span class="color-dot" style="background: ${colorValue(vehicle)};"></span>${colorLabel(colorValue(vehicle))}</span>`;
}

function categoryShowroomRecord(category = "Naked", make = "Motorcycle", model = "") {
  return photoRecordFor(make, model || category, category);
}

function defaultShowroomRecord() {
  return {
    imageUrl: "/public/bikes/motorcycle-showroom.png",
    imageAlt: "Showroom-style placeholder photo of a motorcycle.",
    imageSource: "Generic showroom motorcycle placeholder",
    imageType: "showroom"
  };
}

function escapeAttr(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function vehicleShowroomImage(vehicle) {
  const uploadedImage = vehicle.imageUrl || vehicle.image || "";
  if (vehicle.photoMode === "upload" && String(uploadedImage).startsWith("data:image/")) {
    return {
      imageUrl: uploadedImage,
      imageAlt: vehicle.imageAlt || `Owner-uploaded showroom photo of ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
      imageSource: vehicle.imageSource || "Owner uploaded showroom photo",
      imageType: "showroom",
      confidence: "Owner upload",
      match: "Owner uploaded showroom photo"
    };
  }

  const storedImage = vehicle.imageUrl || vehicle.image;
  if (vehicle.imageType === "showroom" && storedImage) {
    return {
      imageUrl: storedImage,
      imageAlt: vehicle.imageAlt || `Showroom photo of ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
      imageSource: vehicle.imageSource || "Stored showroom image",
      imageType: "showroom",
      confidence: "Stored showroom",
      match: "Stored showroom image"
    };
  }

  return stockPhotoRecordFor(vehicle.make, vehicle.model, vehicle.category);
}

function visualSourceNote(vehicle) {
  const record = vehicleShowroomImage(vehicle);
  if (record.confidence === "Owner upload") return "Owner-uploaded showroom photo.";
  if (record.confidence === "Exact showroom" || record.confidence === "Stored showroom") return `${record.imageSource}.`;
  return `${record.imageSource}. Replace with an exact year/make/model showroom photo when available.`;
}

function renderTypeFor(category = "Naked", model = "") {
  const name = `${category} ${model}`.toLowerCase();
  if (/grom|monkey|mini|cub/.test(name)) return "mini";
  if (/adv|adventure|tiger|tenere|africa|transalp|v-strom|versys|gs\b|tuareg|norden|pan america/.test(name)) return "adv";
  if (/sportbike|track|r1|r7|r3|cbr|ninja|gsx-r|panigale|rs 660|s 1000|zx-|daytona/.test(name)) return "sport";
  if (/cruiser|rebel|sportster|glide|scout|chief|bonneville|bolt|fat boy|roadmaster|rocket/.test(name)) return "cruiser";
  if (/supermoto|smc|dr-z|701/.test(name)) return "supermoto";
  if (/dirt|dual sport|crf|wr|klr|enduro/.test(name)) return "dual";
  return "naked";
}

function renderBikeMarkup(vehicle, className = "") {
  const primarySrc = vehicle.imageUrl || vehicle.image || "";
  const record = vehicleShowroomImage(vehicle);
  const fallback = categoryShowroomRecord(vehicle.category, vehicle.make, vehicle.model);
  const defaultFallback = defaultShowroomRecord();
  const title = `${vehicle.year || ""} ${vehicle.make || ""} ${vehicle.model || ""}`.replace(/\s+/g, " ").trim();
  const imageSrc = primarySrc || fallback.imageUrl || defaultFallback.imageUrl;
  const imageAlt = vehicle.imageAlt || record.imageAlt || `Showroom photo of ${title}`;
  return `
    <div class="vehicle-image-wrap ${className}">
      <img
        class="vehicle-image bike-photo"
        src="${escapeAttr(imageSrc)}"
        alt="${escapeAttr(imageAlt)}"
        data-image-type="${escapeAttr(record.imageType || "showroom")}"
        data-image-source="${escapeAttr(record.imageSource || fallback.imageSource)}"
        data-fallback-src="${escapeAttr(fallback.imageUrl)}"
        data-fallback-alt="${escapeAttr(fallback.imageAlt)}"
        data-default-src="${escapeAttr(defaultFallback.imageUrl)}"
        data-default-alt="${escapeAttr(defaultFallback.imageAlt)}"
        data-fallback-title="${escapeAttr(title || "Motorcycle")}"
      />
      <div class="vehicle-image-fallback" aria-hidden="true">
        <strong>Showroom motorcycle image</strong>
        <span>${escapeAttr(title || "Motorcycle")}</span>
      </div>
    </div>
  `;
}

function vehicleMedia(vehicle, className = "") {
  return renderBikeMarkup(vehicle, className);
}

function handleVehicleImageError(image) {
  const wrap = image.closest(".vehicle-image-wrap");
  const fallbackSrc = image.dataset.fallbackSrc;
  const defaultSrc = image.dataset.defaultSrc;
  const currentSrc = image.getAttribute("src");

  if (fallbackSrc && currentSrc !== fallbackSrc && image.dataset.fallbackStep !== "category") {
    image.dataset.fallbackStep = "category";
    image.src = fallbackSrc;
    if (image.dataset.fallbackAlt) image.alt = image.dataset.fallbackAlt;
    return;
  }

  if (defaultSrc && currentSrc !== defaultSrc && image.dataset.fallbackStep !== "default") {
    image.dataset.fallbackStep = "default";
    image.src = defaultSrc;
    if (image.dataset.defaultAlt) image.alt = image.dataset.defaultAlt;
    return;
  }

  image.hidden = true;
  wrap?.classList.add("image-failed");
}

function warningToggleButton() {
  return `<button class="ghost-btn compact-btn" data-toggle-warnings>${state.showWarnings ? "Hide warnings" : "Show warnings"}</button>`;
}

function warningResetButton() {
  return `<button class="ghost-btn compact-btn" data-reset-warnings>Reset warnings</button>`;
}

function warningActions() {
  return `<div class="inline-actions">${warningToggleButton()}${warningResetButton()}</div>`;
}

function warningList(items, emptyText = "No major warnings from installed mock mods.", vehicle = selectedVehicle()) {
  const optimized = optimizedWarningItems(vehicle, items.length ? items : [emptyText]);
  const visibleWarnings = optimized.filter((warning) => !state.dismissedWarnings.has(warningKey(vehicle, warning)));
  const notes = warningOptimizationNotes(vehicle, items);

  if (!state.showWarnings) {
    return `
      <div class="warning-muted">
        <strong>Warnings hidden</strong>
        <p>You can show them again any time. Recommendations, service reminders, and install requirements stay in the build data.</p>
      </div>
      ${notes.length ? `<ul class="check-list compact-list">${notes.map((note) => `<li>${note}</li>`).join("")}</ul>` : ""}
    `;
  }

  if (!visibleWarnings.length) {
    return `
      <div class="warning-muted">
        <strong>No active warnings showing</strong>
        <p>Warnings are either resolved by installed supporting mods or dismissed. Use reset to bring dismissed warnings back.</p>
      </div>
      ${notes.length ? `<ul class="check-list compact-list">${notes.map((note) => `<li>${note}</li>`).join("")}</ul>` : ""}
    `;
  }

  return `
    <ul class="warning-list">
      ${visibleWarnings.map((warning) => `
        <li>
          <span>${warning}</span>
          <button class="ghost-btn micro-btn" data-dismiss-warning="${warningKey(vehicle, warning)}">Dismiss</button>
        </li>
      `).join("")}
    </ul>
    ${notes.length ? `<ul class="check-list compact-list">${notes.map((note) => `<li>${note}</li>`).join("")}</ul>` : ""}
  `;
}

function installChecklistItems(mod, vehicle = selectedVehicle()) {
  const required = mod.required.filter((item) => !/^no universal/i.test(item)).slice(0, 2);
  const recommended = mod.recommended.slice(0, 2);
  const tools = mod.tools.slice(0, 3);
  const maintenance = mod.maintenance.slice(0, 2);
  return [
    `Confirm ${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} fitment before ordering or installing.`,
    "Open the OEM service manual and confirm torque specs, routing, fluids, and safety steps.",
    "Take before photos and inspect nearby wiring, hoses, bodywork, and fasteners.",
    tools.length ? `Lay out tools: ${tools.join(", ")}.` : "Lay out required tools and fasteners before disassembly.",
    ...required.map((item) => `Have supporting item ready: ${item}.`),
    ...recommended.map((item) => `Pre-install check: ${item}.`),
    "Test fit the part loosely before final torque or permanent wiring.",
    "Torque fasteners in sequence and mark critical fasteners after tightening.",
    ...maintenance.map((item) => `Post-install: ${item}.`),
    "Do a short low-risk test ride, then recheck leaks, warning lights, rubbing, and loose hardware."
  ];
}

function checklistKey(vehicle, mod, index) {
  return `${vehicle.id}:${mod.id}:${index}`;
}

function checklistProgress(mod, vehicle = selectedVehicle()) {
  const items = installChecklistItems(mod, vehicle);
  const done = items.filter((_, index) => state.installChecklist.has(checklistKey(vehicle, mod, index))).length;
  return { done, total: items.length };
}

function installChecklistPanel(installed, vehicle = selectedVehicle(), className = "panel") {
  const modList = installed.length ? installed : [];
  return `
    <article class="${className}">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Optional install checklist</span>
          <h3>${modList.length ? "Track install steps" : "No installed mods yet"}</h3>
          <p>Use this while installing parts. It is a convenience checklist, not a replacement for the service manual.</p>
        </div>
      </div>
      ${modList.length ? modList.map((mod) => installChecklistForMod(mod, vehicle)).join("") : `<p class="muted">Add a modification to generate a checklist.</p>`}
    </article>
  `;
}

function installChecklistForMod(mod, vehicle = selectedVehicle()) {
  const items = installChecklistItems(mod, vehicle);
  const progress = checklistProgress(mod, vehicle);
  return `
    <section class="install-checklist">
      <div class="checklist-heading">
        <div>
          <strong>${mod.name}</strong>
          <p>${mod.category} · ${mod.difficulty}</p>
        </div>
        <span class="badge">${progress.done}/${progress.total} done</span>
      </div>
      <ul class="checklist-items">
        ${items.map((item, index) => {
          const key = checklistKey(vehicle, mod, index);
          return `
            <li>
              <label>
                <input type="checkbox" data-checklist-item="${key}" ${state.installChecklist.has(key) ? "checked" : ""} />
                <span>${item}</span>
              </label>
            </li>
          `;
        }).join("")}
      </ul>
    </section>
  `;
}

function modCard(mod) {
  const labor = modLaborRange(mod);
  const benchmark = laborBenchmarkForMod(mod);
  return `
    <button class="mod-card" data-mod="${mod.id}">
      <div class="mod-card-header">
        <div>
          <span class="eyebrow">${mod.category}</span>
          <div class="card-title">${mod.name}</div>
          <p>${mod.family} · ${mod.difficulty}</p>
        </div>
        <span class="risk-badge ${riskClass(mod.risk)}">${mod.risk}</span>
      </div>
      <p>${mod.description}</p>
      <div class="meta-grid">
        <span><strong>Labor</strong>${formatHours(labor)}</span>
        <span><strong>Benchmark</strong>${benchmark.confidence} confidence</span>
        <span><strong>Subtypes</strong>${mod.subtypes.slice(0, 2).join(", ") || "Bike-specific"}</span>
        <span><strong>Brands</strong>${brandPreview(mod) || "Varies by bike"}</span>
      </div>
    </button>
  `;
}

function vehicleCard(vehicle) {
  const estimate = laborEstimate(vehicle);
  return `
    <button class="vehicle-card vehicle-card-rich" data-vehicle="${vehicle.id}">
      ${vehicleMedia(vehicle, "card-media")}
      <div class="vehicle-card-body">
        <div class="vehicle-card-header">
          <div>
            <span class="eyebrow">${vehicle.year} ${vehicle.make}</span>
            <div class="card-title">${vehicle.nickname}</div>
            <p>${vehicle.model} ${vehicle.trim} · ${vehicle.category}</p>
          </div>
          <span class="status ${statusClass(vehicle.status)}">${vehicle.status}</span>
        </div>
        <div class="badge-row">
          <span class="badge">${vehicle.engine}</span>
          <span class="badge">${vehicle.mileage}</span>
          ${colorBadge(vehicle)}
          <span class="badge">${vehicle.mods.length} installed mods</span>
          <span class="badge">${formatHours(estimate.totals)} labor</span>
        </div>
        <p class="image-note">${visualSourceNote(vehicle)}</p>
      </div>
    </button>
  `;
}

function dashboardView() {
  const vehicle = selectedVehicle();
  const checks = missingSupportItems(vehicle);
  const estimate = laborEstimate(vehicle);
  return `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">MotoMod Guide</span>
        <h2>Build with fewer surprises.</h2>
        <p>Track bike-specific builds, compare mod subtypes and brands, and estimate rough labor while accounting for overlapping install work.</p>
        <div class="button-row">
          <button class="primary-btn" data-route="vehicles">Go to My Vehicles</button>
          <button class="secondary-btn" data-route="add-mod">Browse Mod Catalog</button>
        </div>
      </div>
      <div class="hero-media">
        ${vehicleMedia(vehicle, "hero-bike")}
        <div class="media-stats">
          <div class="stat"><span class="eyebrow">Active bike</span><strong>${vehicle.model}</strong></div>
          <div class="stat"><span class="eyebrow">Risk</span><strong>${riskLevel(vehicle)}</strong></div>
          <div class="stat"><span class="eyebrow">Labor</span><strong>${formatHours(estimate.totals)}</strong></div>
        </div>
      </div>
    </section>
    <section class="feature-grid">
      ${[
        ["Showroom Image Database", `${photoDatabaseSize()} motorcycle image records power the vehicle picker, using exact showroom photos where available and neutral showroom placeholders otherwise.`],
        ["Deep Mod Catalog", `${mods.length} mock modifications across ${categories.length - 1} systems, with subtypes and brand examples.`],
        ["Labor Estimator", "Benchmarked hour ranges include shared-access savings for jobs that overlap."],
        ["Compatibility Warnings", "Recommendations stay careful: may require, commonly recommended, verify fitment."]
      ].map(([title, copy]) => `
        <article class="panel">
          <span class="eyebrow">${title}</span>
          <p>${copy}</p>
        </article>
      `).join("")}
    </section>
    ${vehicleDetailView(true)}
  `;
}

function vehiclesView() {
  return `
    <section class="panel page-heading">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Garage</span>
          <h2>My Vehicles</h2>
          <p>Exact photo records show clean showroom bike images where available. Other catalog entries use neutral category showroom placeholders.</p>
        </div>
        <button class="primary-btn" data-route="vehicle-form">Add Vehicle</button>
      </div>
    </section>
    <section class="vehicle-grid">${vehicles.map(vehicleCard).join("")}</section>
  `;
}

function vehicleFormView() {
  const vehicle = vehicleForForm();
  const isEditing = Boolean(state.editingVehicleId);
  const selectedMake = catalogMakes().includes(vehicle.make) ? vehicle.make : "Yamaha";
  const selectedModel = catalogEntry(selectedMake, vehicle.model) || catalogModels(selectedMake)[0] || catalogEntry("Yamaha", "MT-09");
  const selectedModelName = selectedModel?.model || "MT-09";
  const selectedStockPhoto = stockPhotoFor(selectedMake, selectedModelName, selectedModel?.category || vehicle.category);
  const selectedImage = vehicle.photoMode === "upload" && String(vehicle.imageUrl || vehicle.image || "").startsWith("data:image/")
    ? vehicle.imageUrl || vehicle.image
    : selectedStockPhoto;
  const selectedColor = colorValue(vehicle);
  const selectedPhotoMode = vehicle.photoMode === "upload" && String(vehicle.imageUrl || vehicle.image || "").startsWith("data:image/")
    ? "upload"
    : "stock";
  return `
    <section class="form-panel">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Vehicle setup</span>
          <h2>${isEditing ? "Edit Vehicle" : "Add Vehicle"}</h2>
          <p class="form-note">Use the dropdowns for quick setup. Every built-in motorcycle image is a showroom-style product photo or neutral category placeholder.</p>
        </div>
      </div>
      <form class="form-grid" data-vehicle-form>
        ${field("Vehicle nickname", "nickname", vehicle.nickname)}
        ${selectField("Year", "year", vehicleDropdowns.years, vehicle.year)}
        ${selectField("Make", "make", catalogMakes(), selectedMake, "data-make-select")}
        ${selectField("Model", "model", ensureOption(modelOptions(selectedMake), selectedModelName), selectedModelName, "data-model-select")}
        ${selectField("Trim / version", "trim", ensureOption(trimOptions(selectedMake, selectedModelName), vehicle.trim), vehicle.trim, "data-trim-select")}
        ${selectField("Motorcycle category", "category", vehicleDropdowns.categories, vehicle.category)}
        ${selectField("Engine size", "engine", ensureOption(vehicleDropdowns.engines, vehicle.engine), vehicle.engine)}
        ${selectField("Current mileage", "mileage", ensureOption(vehicleDropdowns.mileages, vehicle.mileage), vehicle.mileage)}
        ${selectField("Use case", "use", ensureOption(vehicleDropdowns.uses, vehicle.use), vehicle.use)}
        ${colorSelectField("Bike color", "color", selectedColor)}
        ${photoPickerField(vehicle, selectedMake, selectedModelName, selectedImage, selectedColor, selectedPhotoMode)}
        <div class="field full">
          <label>Notes</label>
          <textarea name="notes">${vehicle.notes || ""}</textarea>
        </div>
        <div class="field full button-row">
          <button type="button" class="primary-btn" data-save-vehicle>${isEditing ? "Save Changes" : "Add Vehicle"}</button>
          <button type="button" class="ghost-btn" data-route="vehicles">Cancel</button>
        </div>
      </form>
    </section>
  `;
}

function field(label, name, value) {
  return `<div class="field"><label>${label}</label><input name="${name}" value="${value || ""}" /></div>`;
}

function selectField(label, name, options, value, attrs = "") {
  return `
    <div class="field">
      <label>${label}</label>
      <select name="${name}" ${attrs}>
        ${options.map((option) => `<option value="${option}" ${String(option) === String(value) ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </div>
  `;
}

function colorSelectField(label, name, value) {
  const selected = basicBikeColors.some((color) => color.value === value) ? value : "custom";
  return `
    <div class="field">
      <label>${label}</label>
      <div class="color-control">
        <select name="${name}" data-color-select>
          ${basicBikeColors.map((option) => `<option value="${option.value}" ${option.value === selected ? "selected" : ""}>${option.name}</option>`).join("")}
        </select>
        <input type="color" name="customColor" value="${selected === "custom" ? value : "#4b5563"}" data-custom-color aria-label="Custom bike color" />
      </div>
    </div>
  `;
}

function photoPickerField(vehicle, make, model, image, color, photoMode = "stock") {
  const isUploaded = photoMode === "upload" && String(image).startsWith("data:image/");
  const stockRecord = stockPhotoRecordFor(make, model, catalogEntry(make, model)?.category || vehicle.category);
  const stockPhoto = stockRecord.imageUrl;
  const isStock = photoMode === "stock" && stockPhoto;
  const stockOptionLabel = stockRecord.confidence === "Exact showroom" ? "Use exact showroom photo" : "Use showroom placeholder";
  const previewVehicle = {
    make,
    model,
    category: catalogEntry(make, model)?.category || vehicle.category,
    image: isStock ? stockPhoto : "",
    imageUrl: isStock ? stockPhoto : "",
    imageAlt: stockRecord.imageAlt,
    imageSource: stockRecord.imageSource,
    imageType: stockRecord.imageType,
    photoMode: "stock",
    color
  };
  return `
    <div class="field full">
      <label>Bike visual</label>
      <div class="photo-picker">
        <div class="vehicle-preview">
          <div data-render-preview>${renderBikeMarkup(previewVehicle, "form-bike")}</div>
          <img class="bike-photo form-upload-preview ${isUploaded ? "" : "is-hidden"}" src="${isUploaded ? image : ""}" alt="Uploaded motorcycle preview" data-upload-preview />
        </div>
        <div class="photo-controls">
          <select name="photoMode" data-photo-mode>
            ${stockPhoto ? `<option value="stock" ${photoMode === "stock" ? "selected" : ""}>${stockOptionLabel}</option>` : ""}
            <option value="upload" ${isUploaded ? "selected" : ""}>Upload my showroom photo</option>
          </select>
          <input type="file" accept="image/*" data-photo-upload />
          <input type="hidden" name="image" value="${image}" data-image-value />
          <p class="form-note" data-model-source>Visual source: ${stockRecord.imageSource}. ${stockRecord.match}. Upload your own clean showroom photo for the exact bike in your garage.</p>
        </div>
      </div>
    </div>
  `;
}

function vehicleDetailView(compact = false) {
  const vehicle = selectedVehicle();
  const installed = vehicleMods(vehicle);
  const checks = missingSupportItems(vehicle);
  const warnings = installed.flatMap((mod) => mod.warnings);
  const estimate = laborEstimate(vehicle);

  return `
    <section class="panel">
      <div class="vehicle-profile">
        ${vehicleMedia(vehicle, "profile-bike")}
        <div class="vehicle-title">
          <span class="eyebrow">${vehicle.year} ${vehicle.make}</span>
          <h2>${vehicle.nickname}</h2>
          <p>${vehicle.model} ${vehicle.trim} · ${vehicle.category} · ${vehicle.engine} · ${vehicle.mileage}</p>
          <div class="badge-row">
            <span class="status ${statusClass(vehicle.status)}">${vehicle.status}</span>
            <span class="badge">${vehicle.use}</span>
            ${colorBadge(vehicle)}
            <span class="risk-badge ${riskClass(riskLevel(vehicle))}">${riskLevel(vehicle)} attention</span>
            <span class="badge">${formatHours(estimate.totals)} estimated labor</span>
          </div>
          <p class="image-note">${visualSourceNote(vehicle)} Performance-only changes may not appear visually.</p>
          <div class="button-row">
            <button class="primary-btn" data-route="add-mod">Add Modification</button>
            <button class="secondary-btn" data-route="summary">View Build Summary</button>
            <button class="ghost-btn" data-edit-vehicle="${vehicle.id}">Edit Vehicle</button>
            ${vehicles.length > 1 ? `<button class="danger-btn" data-delete-vehicle="${vehicle.id}">Remove Bike</button>` : ""}
          </div>
        </div>
      </div>
    </section>
    <section class="detail-grid">
      <div class="panel">
        <div class="panel-header">
          <div>
            <span class="eyebrow">Current mods</span>
            <h3>${installed.length} installed</h3>
          </div>
          <span class="badge">${mods.length} catalog items</span>
        </div>
        <ul class="mod-list">
          ${installed.map((mod) => `
            <li>
              <div class="mod-line">
                <div>
                  <strong>${mod.name}</strong>
                  <br><span class="muted">${mod.category} · ${mod.family} · ${mod.difficulty}</span>
                  <div class="mini-meta">Labor ${formatHours(modLaborRange(mod))} · ${laborBenchmarkForMod(mod).confidence} confidence · Checklist ${checklistProgress(mod, vehicle).done}/${checklistProgress(mod, vehicle).total} · Examples: ${brandPreview(mod) || "bike-specific"}</div>
                </div>
                <button class="ghost-btn micro-btn" data-remove-mod="${mod.id}">Remove</button>
              </div>
            </li>
          `).join("") || "<li>No modifications recorded yet.</li>"}
        </ul>
      </div>
      <aside class="attention-panel">
        <div class="panel-header">
          <div>
            <span class="eyebrow">Risk / Attention</span>
            <h3>${riskLevel(vehicle)} review priority</h3>
          </div>
          ${warningActions()}
        </div>
        ${warningList(warnings.slice(0, 5), "No major warnings from installed mock mods.", vehicle)}
      </aside>
    </section>
    ${compact ? "" : `
      <section class="detail-grid">
        <div class="panel">
          <span class="eyebrow">Recommended checks</span>
          <ul class="check-list">${checks.map((check) => `<li>${check}</li>`).join("")}</ul>
        </div>
        ${laborPanel(estimate)}
        ${serviceManualPanel(vehicle)}
        ${installChecklistPanel(installed, vehicle)}
      </section>
    `}
  `;
}

function serviceManualPanel(vehicle, className = "panel") {
  return `
    <article class="${className}">
      <span class="eyebrow">OEM service manual mileage</span>
      <h3>${vehicle.mileage || "Mileage not set"}</h3>
      <ul class="check-list">
        ${serviceManualRecommendations(vehicle).map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </article>
  `;
}

function laborPanel(estimate) {
  const confidenceCounts = estimate.lineItems.reduce((counts, item) => {
    counts[item.confidence] = (counts[item.confidence] || 0) + 1;
    return counts;
  }, {});
  const confidenceSummary = Object.entries(confidenceCounts).map(([label, count]) => `${count} ${label.toLowerCase()}`).join(", ");
  return `
    <div class="panel">
      <span class="eyebrow">Benchmarked labor estimate</span>
      <h3>${formatHours(estimate.totals)}</h3>
      <p>Ranges use online/public install benchmarks and flat-rate-style service patterns where available. Exact shop hours still vary by motorcycle, part design, corrosion, access, tools, and installer experience.</p>
      ${confidenceSummary ? `<p class="mini-meta">Confidence mix: ${confidenceSummary} line item${estimate.lineItems.length === 1 ? "" : "s"}.</p>` : ""}
      ${estimate.savings.length ? `<ul class="check-list">${estimate.savings.map((saving) => `<li><strong>${saving.title}</strong><br>${saving.note}</li>`).join("")}</ul>` : ""}
    </div>
  `;
}

function addModView() {
  const filtered = mods.filter((mod) => {
    const haystack = `${mod.name} ${mod.category} ${mod.family} ${mod.description} ${mod.subtypes.join(" ")} ${mod.brands.map((brand) => brand.name).join(" ")}`.toLowerCase();
    const categoryMatch = state.selectedCategory === "All" || mod.category === state.selectedCategory;
    const textMatch = haystack.includes(state.search.toLowerCase());
    return categoryMatch && textMatch;
  });

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Add modification</span>
          <h2>Choose an upgrade for ${selectedVehicle().nickname}</h2>
          <p>Search categories, subtypes, brands, or systems. Labor ranges use benchmarked public install patterns and adjust when related work overlaps.</p>
        </div>
      </div>
      <div class="search-row">
        <input class="search-input" id="mod-search" value="${state.search}" placeholder="Search bars, brakes, AIS, Ohlins, Akrapovic..." />
        <button class="ghost-btn" data-route="summary">Review Build</button>
      </div>
      <div class="filter-bar">
        ${categories.map((category) => `<button class="filter-chip ${category === state.selectedCategory ? "active" : ""}" data-category="${category}">${category}</button>`).join("")}
      </div>
    </section>
    <section class="catalog-count"><span>${filtered.length} matching mods</span><span>${categories.length - 1} systems covered</span></section>
    <section class="library-grid">${filtered.map((mod) => modCard(mod)).join("")}</section>
  `;
}

function modDetailView() {
  const mod = byId(state.selectedModId) || mods[0];
  const labor = modLaborRange(mod);
  const benchmark = laborBenchmarkForMod(mod);
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <span class="eyebrow">${mod.category} · ${mod.family}</span>
          <h2>${mod.name}</h2>
          <p>${mod.description}</p>
        </div>
        <span class="risk-badge ${riskClass(mod.risk)}">${mod.risk} attention</span>
      </div>
      <div class="badge-row">
        <span class="badge">${mod.difficulty}</span>
        <span class="badge">${formatHours(labor)} labor</span>
        <span class="source-pill confidence-${confidenceClass(benchmark.confidence)}">${benchmark.confidence} confidence</span>
        <span class="badge">${mod.compatibility}</span>
      </div>
      <div class="button-row">
        <button class="primary-btn" data-add-mod="${mod.id}">Add to this vehicle</button>
        <button class="ghost-btn" data-route="add-mod">Back to catalog</button>
      </div>
    </section>
    <section class="summary-grid">
      ${detailBlock("What it changes", [mod.changes])}
      ${laborBenchmarkBlock(mod)}
      ${detailBlock("Subtypes / sections", mod.subtypes.length ? mod.subtypes : ["Bike-specific versions vary."])}
      ${brandBlock(mod)}
      ${detailBlock("Tools commonly needed", mod.tools)}
      ${detailBlock("Required supporting items", mod.required)}
      ${detailBlock("Recommended supporting items", mod.recommended)}
      ${warningDetailBlock(mod.warnings, selectedVehicle())}
      ${installChecklistPanel([mod], selectedVehicle(), "summary-card")}
      ${detailBlock("Maintenance after install", mod.maintenance)}
    </section>
  `;
}

function laborBenchmarkBlock(mod) {
  const benchmark = laborBenchmarkForMod(mod);
  const labor = modLaborRange(mod);
  return `
    <article class="summary-card labor-source-card">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Benchmarked labor</span>
          <h3>${formatHours(labor)}</h3>
        </div>
        <span class="source-pill confidence-${confidenceClass(benchmark.confidence)}">${benchmark.confidence}</span>
      </div>
      <p>${benchmark.notes}</p>
      <ul class="check-list compact-list">
        <li><strong>Source type:</strong> ${benchmark.source}</li>
        <li><strong>Benchmark basis:</strong> ${benchmark.basis}</li>
        <li>Use this as a planning range. A shop, OEM manual, or paid flat-rate database should override it for final quotes.</li>
      </ul>
    </article>
  `;
}

function warningDetailBlock(warnings, vehicle = selectedVehicle()) {
  return `
    <article class="summary-card">
      <div class="panel-header">
        <span class="eyebrow">Warnings</span>
        ${warningActions()}
      </div>
      ${warningList(warnings, "No major warnings from installed mock mods.", vehicle)}
    </article>
  `;
}

function brandBlock(mod) {
  return `
    <article class="summary-card">
      <span class="eyebrow">Example brands</span>
      <div class="brand-grid">
        ${(mod.brands.length ? mod.brands : [{ name: "Bike-specific", note: "Brands vary by year/model and region." }]).map((brand) => `
          <div>
            <strong>${brand.name}</strong>
            <p>${brand.note}</p>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

function detailBlock(title, items, className = "check-list") {
  return `<article class="summary-card"><span class="eyebrow">${title}</span><ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul></article>`;
}

function summaryView() {
  const vehicle = selectedVehicle();
  const installed = vehicleMods(vehicle);
  const checks = missingSupportItems(vehicle);
  const warnings = [...new Set(installed.flatMap((mod) => mod.warnings))];
  const estimate = laborEstimate(vehicle);
  const hardJobs = installed.filter((mod) => ["Hard", "Professional Recommended"].includes(mod.difficulty)).length;

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <span class="eyebrow">Build summary</span>
          <h2>${vehicle.nickname}</h2>
          <p>${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}. Missing support items are recommendations to verify, not universal requirements.</p>
        </div>
        <button class="primary-btn" data-route="add-mod">Add Modification</button>
      </div>
    </section>
    <section class="summary-grid">
      <article class="summary-card">
        <span class="eyebrow">Vehicle information</span>
        ${vehicleMedia(vehicle, "summary-bike")}
        <p>${vehicle.category} · ${vehicle.engine} · ${vehicle.mileage} · ${vehicle.use} · ${colorLabel(colorValue(vehicle))}</p>
      </article>
      <article class="summary-card">
        <span class="eyebrow">Difficulty and labor</span>
        <h3>${formatHours(estimate.totals)}</h3>
        <p>${hardJobs} professional or hard jobs in this build. Overall attention: ${riskLevel(vehicle)}.</p>
      </article>
      ${installedModsBlock(installed)}
      ${laborLineItemBlock(estimate)}
      ${detailBlock("Shared labor savings", estimate.savings.length ? estimate.savings.map((saving) => `${saving.title}: ${saving.note}`) : ["No shared-access labor savings detected yet."])}
      ${detailBlock("Missing recommended supporting mods", checks.length ? checks : ["No missing supporting items from current mock data."])}
      ${warningDetailBlock(warnings.length ? warnings.slice(0, 8) : ["No major warnings from installed mock mods."], vehicle)}
      ${serviceManualPanel(vehicle, "summary-card")}
      ${installChecklistPanel(installed, vehicle, "summary-card")}
      ${detailBlock("Maintenance reminders", installed.flatMap((mod) => mod.maintenance).slice(0, 10))}
    </section>
  `;
}

function installedModsBlock(installed) {
  return `
    <article class="summary-card">
      <span class="eyebrow">Installed mods</span>
      <ul class="mod-list">
        ${installed.map((mod) => {
          const benchmark = laborBenchmarkForMod(mod);
          return `
            <li>
              <div class="mod-line">
                <div>
                  <strong>${mod.name}</strong><br>
                  <span class="muted">${mod.category} · ${formatHours(modLaborRange(mod))} · ${benchmark.confidence} confidence · Checklist ${checklistProgress(mod, selectedVehicle()).done}/${checklistProgress(mod, selectedVehicle()).total}</span>
                </div>
                <button class="ghost-btn micro-btn" data-remove-mod="${mod.id}">Remove</button>
              </div>
            </li>
          `;
        }).join("") || "<li>No modifications recorded yet.</li>"}
      </ul>
    </article>
  `;
}

function laborLineItemBlock(estimate) {
  return `
    <article class="summary-card">
      <span class="eyebrow">Labor line items</span>
      <ul class="check-list">
        ${estimate.lineItems.map((item) => `
          <li>
            <strong>${item.name}</strong><br>
            Base ${formatHours(item.base)} · Estimated in this build ${formatHours(item.adjusted)}
            <div class="mini-meta">${item.adjustmentTitle ? `${item.adjustmentTitle}: ` : ""}${item.note}</div>
            <div class="labor-source-row">
              <span class="source-pill confidence-${confidenceClass(item.confidence)}">${item.confidence} confidence</span>
              <span>${item.source}</span>
            </div>
          </li>
        `).join("") || "<li>No labor to estimate yet.</li>"}
      </ul>
    </article>
  `;
}

function libraryView() {
  return `
    <section class="panel">
      <span class="eyebrow">Mod library</span>
      <h2>Browse common motorcycle upgrades</h2>
      <p>The catalog now covers performance, handling, braking, protection, electronics, bodywork, comfort, touring, cosmetic, and engine work. Brand examples are illustrative and must be checked for exact bike fitment.</p>
    </section>
    <section class="library-grid">${mods.map((mod) => modCard(mod)).join("")}</section>
  `;
}

function settingsView() {
  return `
    <section class="panel settings-panel">
      <div>
        <span class="eyebrow">Settings</span>
        <h2>Preferences</h2>
        <p>Future versions can add labor-rate settings, uploaded bike photos, region-specific legality notes, mechanic contacts, and saved brand preferences.</p>
      </div>
      <div class="preference-row">
        <div>
          <strong>Safety warning visibility</strong>
          <p>${state.showWarnings ? "Warnings are visible in mod details and build summaries." : "Warnings are hidden. Supporting items, OEM mileage reminders, and labor data still show."}</p>
          <p>${state.dismissedWarnings.size} dismissed warning${state.dismissedWarnings.size === 1 ? "" : "s"} stored for this session.</p>
        </div>
        ${warningActions()}
      </div>
    </section>
  `;
}

function setSelectOptions(select, options, value) {
  if (!select) return;
  const selectedValue = options.includes(value) ? value : options[0];
  select.innerHTML = options.map((option) => `<option value="${option}" ${option === selectedValue ? "selected" : ""}>${option}</option>`).join("");
}

function selectedFormColor(form) {
  const color = form.elements.color?.value || "#4b5563";
  return color === "custom" ? form.elements.customColor?.value || "#4b5563" : color;
}

function applyVehicleFormReference(form) {
  const make = form.elements.make?.value || "Yamaha";
  const model = form.elements.model?.value || "MT-09";
  const entry = catalogEntry(make, model);
  const photoMode = form.querySelector("[data-photo-mode]");
  const imageInput = form.querySelector("[data-image-value]");
  const renderPreview = form.querySelector("[data-render-preview]");
  const uploadPreview = form.querySelector("[data-upload-preview]");
  const source = form.querySelector("[data-model-source]");
  const color = selectedFormColor(form);
  const stockRecord = stockPhotoRecordFor(make, model, entry?.category || form.elements.category?.value || "Naked");
  const stockPhoto = stockRecord.imageUrl;
  const stockOption = photoMode?.querySelector('option[value="stock"]');

  if (entry) {
    setSelectOptions(form.elements.trim, entry.trims, form.elements.trim?.value);
    setSelectOptions(form.elements.engine, ensureOption(vehicleDropdowns.engines, entry.engine), entry.engine);
    if (form.elements.category) form.elements.category.value = entry.category;
  }

  if (stockOption) {
    stockOption.textContent = stockRecord.confidence === "Exact showroom" ? "Use exact showroom photo" : "Use showroom placeholder";
  }

  if (photoMode?.value !== "upload") photoMode.value = "stock";
  if (photoMode?.value === "stock") imageInput.value = stockPhoto;
  if (photoMode?.value === "upload" && !String(imageInput.value || "").startsWith("data:image/")) imageInput.value = "";

  if (renderPreview) {
    const showStock = photoMode?.value !== "upload" || !String(imageInput.value || "").startsWith("data:image/");
    renderPreview.innerHTML = renderBikeMarkup({
      make,
      model,
      category: entry?.category || form.elements.category?.value || "Naked",
      image: showStock ? stockPhoto : imageInput.value,
      imageUrl: showStock ? stockPhoto : imageInput.value,
      imageAlt: showStock ? stockRecord.imageAlt : `Uploaded showroom photo of ${make} ${model}.`,
      imageSource: showStock ? stockRecord.imageSource : "Owner uploaded showroom photo",
      imageType: "showroom",
      photoMode: showStock ? "stock" : "upload",
      color
    }, "form-bike");
  }
  if (uploadPreview) {
    const hasUploadedPhoto = String(imageInput.value || "").startsWith("data:image/");
    uploadPreview.src = hasUploadedPhoto ? imageInput.value : "";
    uploadPreview.classList.toggle("is-hidden", !(photoMode?.value === "upload" && hasUploadedPhoto));
  }
  if (source) {
    const modeText = photoMode?.value === "upload"
      ? String(imageInput.value || "").startsWith("data:image/")
        ? "owner-uploaded showroom photo"
        : "upload mode selected; choose a photo file to use it"
      : photoMode?.value === "stock" && stockPhoto
        ? `${stockRecord.imageSource}. ${stockRecord.match}`
      : `${stockRecord.imageSource}. ${stockRecord.match}`;
    source.textContent = `Visual source: ${modeText}. Built-in images are showroom-style only; upload a clean full-bike showroom photo for exact owner images.`;
  }
}

function syncVehicleForm(eventTarget) {
  const form = document.querySelector("[data-vehicle-form]");
  if (!form) return;

  if (eventTarget?.matches("[data-make-select]")) {
    const models = modelOptions(form.elements.make.value);
    setSelectOptions(form.elements.model, models, models[0]);
    const entry = catalogEntry(form.elements.make.value, form.elements.model.value);
    setSelectOptions(form.elements.trim, entry?.trims || vehicleDropdowns.trims, entry?.trims?.[0]);
  }

  if (eventTarget?.matches("[data-model-select]")) {
    const entry = catalogEntry(form.elements.make.value, form.elements.model.value);
    setSelectOptions(form.elements.trim, entry?.trims || vehicleDropdowns.trims, entry?.trims?.[0]);
  }

  applyVehicleFormReference(form);
}

function handleVehiclePhotoUpload(input) {
  const form = input.closest("[data-vehicle-form]");
  const file = input.files?.[0];
  if (!form || !file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    form.querySelector("[data-photo-mode]").value = "upload";
    form.querySelector("[data-image-value]").value = reader.result;
    applyVehicleFormReference(form);
  });
  reader.readAsDataURL(file);
}

function saveVehicleFromForm() {
  const form = document.querySelector("[data-vehicle-form]");
  if (!form) return;

  const formData = new FormData(form);
  const values = Object.fromEntries(formData.entries());
  const existing = vehicles.find((vehicle) => vehicle.id === state.editingVehicleId);
  const hasUploadedPhoto = values.photoMode === "upload" && String(values.image || "").startsWith("data:image/");
  const showroomRecord = stockPhotoRecordFor(values.make, values.model, values.category);
  const imageRecord = hasUploadedPhoto
    ? {
        imageUrl: values.image,
        imageAlt: `Owner-uploaded showroom photo of ${values.year} ${values.make} ${values.model}.`,
        imageSource: "Owner uploaded showroom photo",
        imageType: "showroom"
      }
    : {
        imageUrl: showroomRecord.imageUrl,
        imageAlt: showroomRecord.imageAlt,
        imageSource: showroomRecord.imageSource,
        imageType: showroomRecord.imageType
      };
  const vehicleData = {
    nickname: values.nickname,
    year: values.year,
    make: values.make,
    model: values.model,
    trim: values.trim,
    category: values.category,
    engine: values.engine,
    mileage: values.mileage,
    use: values.use,
    image: imageRecord.imageUrl,
    imageUrl: imageRecord.imageUrl,
    imageAlt: imageRecord.imageAlt,
    imageSource: imageRecord.imageSource,
    imageType: imageRecord.imageType,
    photoMode: hasUploadedPhoto ? "upload" : "stock",
    color: values.color === "custom" ? values.customColor : values.color,
    notes: values.notes
  };

  if (existing) {
    Object.assign(existing, vehicleData);
    state.selectedVehicleId = existing.id;
    setRoute("detail");
    return;
  }

  const created = {
    id: `vehicle-${Date.now()}`,
    ...vehicleData,
    status: "Stock",
    visualMods: ["Mostly stock"],
    mods: []
  };
  vehicles.unshift(created);
  state.selectedVehicleId = created.id;
  setRoute("detail", { editingVehicleId: null });
}

function render() {
  const app = document.querySelector("#app");
  const title = document.querySelector("#view-title");
  const views = {
    dashboard: ["Dashboard", dashboardView],
    vehicles: ["My Vehicles", vehiclesView],
    "vehicle-form": ["Add Vehicle", vehicleFormView],
    detail: ["Vehicle Detail", () => vehicleDetailView(false)],
    "add-mod": ["Add Modification", addModView],
    "mod-detail": ["Mod Detail", modDetailView],
    library: ["Mod Library", libraryView],
    summary: ["Build Summary", summaryView],
    settings: ["Settings", settingsView]
  };

  const [viewTitle, view] = views[state.route] || views.dashboard;
  title.textContent = state.route === "vehicle-form" && state.editingVehicleId ? "Edit Vehicle" : viewTitle;
  app.innerHTML = view();
  document.querySelector("#garage-score").textContent = `${vehicles.length} bikes · ${mods.length} mods`;
  document.querySelectorAll(".nav-link, .mobile-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === state.route);
  });
}

document.addEventListener("click", (event) => {
  const resetWarnings = event.target.closest("[data-reset-warnings]");
  if (resetWarnings) {
    state.dismissedWarnings.clear();
    state.showWarnings = true;
    render();
    return;
  }

  const dismissWarning = event.target.closest("[data-dismiss-warning]");
  if (dismissWarning) {
    state.dismissedWarnings.add(dismissWarning.dataset.dismissWarning);
    render();
    return;
  }

  const warningToggle = event.target.closest("[data-toggle-warnings]");
  if (warningToggle) {
    state.showWarnings = !state.showWarnings;
    render();
    return;
  }

  const saveVehicle = event.target.closest("[data-save-vehicle]");
  if (saveVehicle) {
    saveVehicleFromForm();
    return;
  }

  const editVehicle = event.target.closest("[data-edit-vehicle]");
  if (editVehicle) {
    setRoute("vehicle-form", { editingVehicleId: editVehicle.dataset.editVehicle });
    return;
  }

  const deleteVehicle = event.target.closest("[data-delete-vehicle]");
  if (deleteVehicle) {
    const id = deleteVehicle.dataset.deleteVehicle;
    const index = vehicles.findIndex((vehicle) => vehicle.id === id);
    if (index >= 0 && vehicles.length > 1) {
      vehicles.splice(index, 1);
      state.selectedVehicleId = vehicles[0].id;
      setRoute("vehicles", { editingVehicleId: null });
    }
    return;
  }

  const removeMod = event.target.closest("[data-remove-mod]");
  if (removeMod) {
    const vehicle = selectedVehicle();
    const removed = byId(removeMod.dataset.removeMod);
    vehicle.mods = vehicle.mods.filter((id) => id !== removeMod.dataset.removeMod);
    [...state.installChecklist].forEach((key) => {
      if (key.startsWith(`${vehicle.id}:${removeMod.dataset.removeMod}:`)) state.installChecklist.delete(key);
    });
    if (removed) {
      const removedName = removed.name.toLowerCase();
      vehicle.visualMods = vehicle.visualMods.filter((item) => {
        const visual = item.toLowerCase();
        return visual !== removedName && !removedName.includes(visual) && !visual.includes(removedName.split(" ")[0]);
      });
      if (!vehicle.visualMods.length) vehicle.visualMods = vehicle.mods.length ? ["Performance/supporting mods"] : ["Mostly stock"];
    }
    vehicle.status = vehicle.mods.length === 0 ? "Stock" : riskLevel(vehicle) === "High" ? "Needs Review" : "Lightly Modified";
    render();
    return;
  }

  const routeTarget = event.target.closest("[data-route]");
  if (routeTarget) setRoute(routeTarget.dataset.route);

  const vehicleTarget = event.target.closest("[data-vehicle]");
  if (vehicleTarget) setRoute("detail", { selectedVehicleId: vehicleTarget.dataset.vehicle });

  const categoryTarget = event.target.closest("[data-category]");
  if (categoryTarget) setRoute("add-mod", { selectedCategory: categoryTarget.dataset.category });

  const modTarget = event.target.closest("[data-mod]");
  if (modTarget) setRoute("mod-detail", { selectedModId: modTarget.dataset.mod });

  const addTarget = event.target.closest("[data-add-mod]");
  if (addTarget) {
    const vehicle = selectedVehicle();
    if (!vehicle.mods.includes(addTarget.dataset.addMod)) vehicle.mods.unshift(addTarget.dataset.addMod);
    const added = byId(addTarget.dataset.addMod);
    if (added && !vehicle.visualMods.includes(added.name) && ["Exhaust", "Protection", "Lighting / Electrical", "Luggage / Touring", "Tires / Wheels", "Bodywork / Aero", "Cosmetic"].includes(added.category)) {
      vehicle.visualMods.unshift(added.name);
    }
    vehicle.status = riskLevel(vehicle) === "High" ? "Needs Review" : "Lightly Modified";
    setRoute("summary");
  }
});

document.addEventListener("error", (event) => {
  if (event.target instanceof HTMLImageElement && event.target.classList.contains("vehicle-image")) {
    handleVehicleImageError(event.target);
  }
}, true);

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-checklist-item]")) {
    if (event.target.checked) state.installChecklist.add(event.target.dataset.checklistItem);
    else state.installChecklist.delete(event.target.dataset.checklistItem);
    render();
    return;
  }

  if (event.target.matches("[data-photo-upload]")) {
    handleVehiclePhotoUpload(event.target);
    return;
  }

  if (event.target.closest("[data-vehicle-form]")) {
    syncVehicleForm(event.target);
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "mod-search") {
    state.search = event.target.value;
    render();
    const input = document.querySelector("#mod-search");
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }

  if (event.target.matches("[data-custom-color]")) {
    syncVehicleForm(event.target);
  }
});

render();
