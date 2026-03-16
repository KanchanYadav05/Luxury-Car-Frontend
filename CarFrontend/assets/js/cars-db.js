/* ===================================================================
   CARS-DB.JS  —  Single Source of Truth for the entire frontend
   Used by: fleet.js, home.js, gallery.js, Modals.js
   =================================================================== */

window.CARS_DB = [
  /* ── SPORTS ─────────────────────────────────────────────────────── */
  {
    _id: '1',
    name: 'Lamborghini Aventador SVJ',
    brand: 'Lamborghini',
    category: 'sports',
    pricePerDay: 1200,
    available: true,
    description: 'The Aventador SVJ — the most powerful naturally-aspirated V12 road car Lamborghini has ever built. 770hp, 0–100 in 2.8s, and a sound that rewrites your definition of extraordinary.',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=700&h=450&fit=crop',
    tags: ['supercar', 'v12', 'track-ready']
  },
  {
    _id: '2',
    name: 'Ferrari F8 Tributo',
    brand: 'Ferrari',
    category: 'sports',
    pricePerDay: 1100,
    available: true,
    description: 'A tribute to the most powerful V8 in Ferrari history. 710hp of pure Italian passion wrapped in aerodynamic perfection. The F8 is a masterclass in accessible supercar design.',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=700&h=450&fit=crop',
    tags: ['supercar', 'v8', 'ferrari']
  },
  {
    _id: '4',
    name: 'Porsche 911 Turbo S',
    brand: 'Porsche',
    category: 'sports',
    pricePerDay: 900,
    available: true,
    description: 'The benchmark sports car. 650hp, 0–100km/h in 2.7s. Precision engineering at its finest — a car that defines the genre it created.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=450&fit=crop',
    tags: ['sports', 'flat-six', 'iconic']
  },
  {
    _id: '12',
    name: 'Maserati GranTurismo Folgore',
    brand: 'Maserati',
    category: 'sports',
    pricePerDay: 950,
    available: true,
    description: 'Italian artistry meets electric performance. The new GranTurismo Folgore delivers 761hp from three motors, blending Maserati\'s operatic soul with zero-emission technology.',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=700&h=450&fit=crop',
    tags: ['electric', 'italian', 'grand tourer']
  },

  /* ── LUXURY ──────────────────────────────────────────────────────── */
  {
    _id: '3',
    name: 'Rolls-Royce Ghost',
    brand: 'Rolls-Royce',
    category: 'luxury',
    pricePerDay: 1500,
    available: true,
    description: 'The Ghost redefines luxury travel. A 6.75L twin-turbocharged V12 beneath unmatched refinement — 563hp yet whisper-quiet. The architecture of absolute calm.',
    image: 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?w=700&h=450&fit=crop',
    tags: ['ultra-luxury', 'chauffeur', 'rolls-royce']
  },
  {
    _id: '6',
    name: 'Mercedes-Maybach S680',
    brand: 'Mercedes',
    category: 'luxury',
    pricePerDay: 1000,
    available: true,
    description: 'The pinnacle of Mercedes-Benz luxury. Rear lounge seating, massaging chairs, a 4.0L V8 biturbo. The Maybach S680 is a five-star hotel that navigates traffic.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=700&h=500&fit=crop',
    tags: ['chauffeur', 'ultra-luxury', 'saloon']
  },
  {
    _id: '13',
    name: 'Rolls-Royce Phantom',
    brand: 'Rolls-Royce',
    category: 'luxury',
    pricePerDay: 2200,
    available: true,
    description: 'The Phantom is the pinnacle of motoring. A cathedral on wheels — bespoke in every dimension, powered by a 6.75L V12. The greatest luxury car ever made.',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&h=450&fit=crop',
    tags: ['ultra-luxury', 'bespoke', 'rolls-royce']
  },

  /* ── EXOTIC ──────────────────────────────────────────────────────── */
  {
    _id: '14',
    name: 'Bugatti Chiron Sport',
    brand: 'Bugatti',
    category: 'exotic',
    pricePerDay: 3500,
    available: true,
    description: 'The Chiron Sport — a W16 quad-turbocharged 1,500hp hypercar that redefines what\'s possible on public roads. Capable of 420km/h, limited to 304 for your safety.',
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=700&h=450&fit=crop',
    tags: ['hypercar', 'w16', 'record']
  },
  {
    _id: '15',
    name: 'Koenigsegg Jesko Absolut',
    brand: 'Koenigsegg',
    category: 'exotic',
    pricePerDay: 4200,
    available: false,
    description: 'Designed to reach 330mph — the fastest Koenigsegg ever made. A 1,600hp twin-turbo V8 in a carbon-fibre body that weighs less than your expectations.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=700&h=450&fit=crop',
    tags: ['hypercar', 'record', 'swedish']
  },
  {
    _id: '16',
    name: 'McLaren 720S Spider',
    brand: 'McLaren',
    category: 'exotic',
    pricePerDay: 1800,
    available: true,
    description: 'The 720S Spider is pure McLaren engineering with the wind in your hair. 720hp, a retractable hardtop, and a twin-turbo V8 that sings at every rpm.',
    image: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=700&h=450&fit=crop',
    tags: ['supercar', 'convertible', 'mclaren']
  },

  /* ── CONVERTIBLE ─────────────────────────────────────────────────── */
  {
    _id: '17',
    name: 'Ferrari Portofino M',
    brand: 'Ferrari',
    category: 'convertible',
    pricePerDay: 1250,
    available: true,
    description: 'The Portofino M — an open-top Ferrari for every occasion. A 620hp V8 retractable hardtop convertible that turns every Portuguese road into the Riviera.',
    image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=700&h=450&fit=crop',
    tags: ['convertible', 'v8', 'ferrari']
  },
  {
    _id: '18',
    name: 'Lamborghini Huracán Evo Spyder',
    brand: 'Lamborghini',
    category: 'convertible',
    pricePerDay: 1350,
    available: true,
    description: 'The Huracán Evo Spyder — a 640hp naturally-aspirated V10 under the Algarve sky. Open the roof and let the symphonic engine note fill the Portuguese countryside.',
    image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=700&h=450&fit=crop',
    tags: ['convertible', 'v10', 'lamborghini']
  },
  {
    _id: '19',
    name: 'Bentley Continental GTC',
    brand: 'Bentley',
    category: 'convertible',
    pricePerDay: 1400,
    available: true,
    description: 'The GTC — a Bentley Continental GT with the sky as its ceiling. 626hp, a hood that retracts in 19 seconds, and hand-stitched British leather across every surface.',
    image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=700&h=500&fit=crop',
    tags: ['convertible', 'grand tourer', 'bentley']
  },

  /* ── SUV ─────────────────────────────────────────────────────────── */
  {
    _id: '8',
    name: 'Range Rover Autobiography',
    brand: 'Land Rover',
    category: 'suv',
    pricePerDay: 1100,
    available: true,
    description: 'The definitive luxury SUV. All-terrain capability with first-class cabin refinement — perfect for both Lisbon\'s boulevards and the Alentejo\'s dirt roads.',
    image: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=700&h=450&fit=crop',
    tags: ['suv', 'off-road', 'land rover']
  },
  {
    _id: '9',
    name: 'Lamborghini Urus Performante',
    brand: 'Lamborghini',
    category: 'suv',
    pricePerDay: 1300,
    available: true,
    description: 'The world\'s fastest production SUV. A 666hp twin-turbo V8 in a body that looks like it\'s designed by the same pencil that drew the Aventador.',
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=700&h=450&fit=crop',
    tags: ['suv', 'super-suv', 'lamborghini']
  },
  {
    _id: '10',
    name: 'Ferrari Purosangue',
    brand: 'Ferrari',
    category: 'suv',
    pricePerDay: 1400,
    available: true,
    description: 'Ferrari\'s first four-door vehicle — a 725hp naturally-aspirated V12 SUV. The Purosangue is the car that proves Ferrari can break their own rules magnificently.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&h=450&fit=crop',
    tags: ['suv', 'v12', 'ferrari']
  },
  {
    _id: '11',
    name: 'Bentley Bentayga EWB',
    brand: 'Bentley',
    category: 'suv',
    pricePerDay: 1250,
    available: true,
    description: 'The world\'s most luxurious SUV in its extended wheelbase form. Handcrafted perfection, a 4.0L V8 twin-turbo, and rear seats that rival private aviation.',
    image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=700&h=500&fit=crop',
    tags: ['suv', 'ultra-luxury', 'bentley']
  },

  /* ── GRAND TOURER ────────────────────────────────────────────────── */
  {
    _id: '5',
    name: 'Bentley Continental GT V8',
    brand: 'Bentley',
    category: 'grand tourer',
    pricePerDay: 1300,
    available: true,
    description: 'The ultimate grand tourer. Hand-crafted luxury meets 626hp W12 performance across any distance — a car that makes 1,000 kilometre journeys feel like 100.',
    image: 'https://images.unsplash.com/photo-1626668893632-6f3a4466d22f?w=700&h=450&fit=crop',
    tags: ['grand tourer', 'v8', 'bentley']
  },
  {
    _id: '7',
    name: 'Aston Martin DB12',
    brand: 'Aston Martin',
    category: 'grand tourer',
    pricePerDay: 1400,
    available: true,
    description: 'The DB12 — the world\'s first super tourer. A 671hp twin-turbo V8, next-generation styling, and that unmistakable British character that makes every drive theatrical.',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=700&h=450&fit=crop',
    tags: ['grand tourer', 'v8', 'aston martin']
  },
  {
    _id: '20',
    name: 'Porsche Panamera Turbo S',
    brand: 'Porsche',
    category: 'grand tourer',
    pricePerDay: 1050,
    available: true,
    description: 'The Panamera Turbo S — a four-door sports car that refuses to compromise. 630hp, 3.1s to 100km/h, and enough interior space for four adults in total comfort.',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=700&h=450&fit=crop',
    tags: ['grand tourer', 'four-door', 'porsche']
  },

  /* ── ECONOMY ─────────────────────────────────────────────────────── */
  {
    _id: '21',
    name: 'BMW M4 Competition',
    brand: 'BMW',
    category: 'economy',
    pricePerDay: 450,
    available: true,
    description: 'The M4 Competition — the most focused BMW M car in a generation. A 503hp inline-six, adaptive M suspension, and M-specific everything. Performance within reach.',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700&h=450&fit=crop',
    tags: ['performance', 'bmw', 'coupe']
  },
  {
    _id: '22',
    name: 'Mercedes-AMG C63 S',
    brand: 'Mercedes',
    category: 'economy',
    pricePerDay: 420,
    available: true,
    description: 'The AMG C63 S — a compact performance saloon with a 680hp hybrid powertrain. Mercedes-AMG\'s answer to what a sports car should feel like every single day.',
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=700&h=450&fit=crop',
    tags: ['performance', 'amg', 'hybrid']
  },
  {
    _id: '23',
    name: 'Audi RS6 Avant',
    brand: 'Audi',
    category: 'economy',
    pricePerDay: 480,
    available: true,
    description: 'The RS6 Avant — the sleeper estate that will outrun sports cars. A 600hp twin-turbo V8, quattro AWD, and enough space for luggage, family, and still lap the Nürburgring.',
    image: 'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=700&h=450&fit=crop',
    tags: ['estate', 'quattro', 'practical']
  },
];

/* ───────────────────────────────────────────────────────────────────
   Helper — get cars (tries API first, falls back to CARS_DB)
─────────────────────────────────────────────────────────────────── */
window.getCars = async function () {
  try {
    const data = await apiFetch('/cars');
    const cars = data.data || data.cars || [];
    if (cars.length) return cars;
  } catch (_) {}
  return window.CARS_DB;
};

/* ───────────────────────────────────────────────────────────────────
   Brand logo map (used by header mega-menu & fleet page)
─────────────────────────────────────────────────────────────────── */
window.BRAND_LOGOS = {
  'Ferrari':       'https://upload.wikimedia.org/wikipedia/de/thumb/f/f1/Ferrari-Logo.svg/120px-Ferrari-Logo.svg.png',
  'Lamborghini':   'https://upload.wikimedia.org/wikipedia/en/thumb/5/fifty/Lamborghini_logo.svg/120px-Lamborghini_logo.svg.png',
  'Bentley':       'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Bentley_logo.svg/120px-Bentley_logo.svg.png',
  'Rolls-Royce':   'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Rolls_Royce.svg/120px-Rolls_Royce.svg.png',
  'Porsche':       'https://upload.wikimedia.org/wikipedia/de/thumb/7/70/Porsche_logo.svg/120px-Porsche_logo.svg.png',
  'Mercedes':      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/120px-Mercedes-Logo.svg.png',
  'BMW':           'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/120px-BMW.svg.png',
  'Audi':          'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/120px-Audi-Logo_2016.svg.png',
  'McLaren':       'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/McLaren_logo.svg/120px-McLaren_logo.svg.png',
  'Maserati':      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Maserati_logo.svg/120px-Maserati_logo.svg.png',
  'Aston Martin':  'https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/Aston_Martin_Lagonda_logo.svg/120px-Aston_Martin_Lagonda_logo.svg.png',
  'Land Rover':    'https://upload.wikimedia.org/wikipedia/en/thumb/2/22/Land_Rover_logo.svg/120px-Land_Rover_logo.svg.png',
  'Bugatti':       'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Bugatti_logo.svg/120px-Bugatti_logo.svg.png',
  'Koenigsegg':    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Koenigsegg_logo.svg/120px-Koenigsegg_logo.svg.png',
};

/* ───────────────────────────────────────────────────────────────────
   Category meta — icons + display names
─────────────────────────────────────────────────────────────────── */
window.CATEGORY_META = {
  'all':          { icon: 'fas fa-th-large',   label: 'All Cars' },
  'luxury':       { icon: 'fas fa-star',        label: 'Luxury Cars' },
  'sports':       { icon: 'fas fa-bolt',        label: 'Sports Cars' },
  'exotic':       { icon: 'fas fa-gem',         label: 'Exotic Cars' },
  'convertible':  { icon: 'fas fa-wind',        label: 'Convertible Cars' },
  'suv':          { icon: 'fas fa-mountain',    label: 'SUV Cars' },
  'grand tourer': { icon: 'fas fa-road',        label: 'Grand Tourers' },
  'economy':      { icon: 'fas fa-leaf',        label: 'Economy Cars' },
};
