/* =====================================================================
   Skyz Restaurant & Banquet — Unified Multi-Page App Engine
   Prahlad Nagar, Ahmedabad • Pure Veg Fine Dining & Grand Banquets
   ===================================================================== */

const SKYZ_CONFIG = {
  brand: 'Skyz',
  fullName: 'Skyz Restaurant & Banquet',
  tagline: 'Fine Rooftop Dining & Grand Celebrations',
  locationShort: 'Prahlad Nagar, Ahmedabad',
  address: '3rd Floor, Shivalik Arcade, Opp. Prahlad Nagar Garden, Anand Nagar Road, Prahlad Nagar, Ahmedabad, Gujarat 380015',
  landmark: 'Opp. Prahlad Nagar Garden • Near Anand Nagar Crossroads',
  phoneDisplay: '+91 82380 97831',
  phoneRaw: '918238097831',
  whatsappNumber: '918238097831',
  email: 'reservations@skyzbanquet.demo',
  hoursDisplay: 'Daily: 11:30 AM – 3:30 PM & 7:00 PM – 11:00 PM',
  rating: '4.4',
  reviewCount: '2,400+',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Skyz+Restaurant+and+Banquet+Shivalik+Arcade+Prahlad+Nagar+Ahmedabad',
  liveUrl: 'https://abdulahad-mansuri.github.io/skyz-restaurant-banquet-Demo/',
  storageBagKey: 'skyz_bag_v1',
  storageEventKey: 'skyz_event_v1'
};

/* ---------- Inline SVG Icons ---------- */
const ICONS = {
  crest: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="19" cy="18" r="2"/></svg>`,
  banquet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20V10l7-5 7 5v10"/><path d="M9 20v-5h6v5"/><path d="M12 5V3"/></svg>`,
  gallery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
  bag: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 016 0"/></svg>`,
  hamburger: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h12"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  phone: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>`,
  pin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  clock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  sparkle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
  packages: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/></svg>`
};

/* ---------- Navigation Definition (6 Distinct Pages) ---------- */
const NAV_PAGES = [
  { key: 'home', href: 'index.html', label: 'Home', desc: 'Rooftop dining & highlights' },
  { key: 'menu', href: 'menu.html', label: 'Menu', desc: '28 pure-veg & Jain dishes' },
  { key: 'banquets', href: 'banquets.html', label: 'Banquets', desc: 'Halls & budget estimator' },
  { key: 'packages', href: 'packages.html', label: 'Packages', desc: 'Buffet tiers & live counters' },
  { key: 'gallery', href: 'gallery.html', label: 'Gallery', desc: 'Venues, food & guest stories' },
  { key: 'contact', href: 'contact.html', label: 'Reserve', desc: 'Table booking, map & QR' }
];

const MOBILE_TABS = [
  { key: 'home', href: 'index.html', label: 'Home', icon: ICONS.home },
  { key: 'menu', href: 'menu.html', label: 'Menu', icon: ICONS.menu },
  { key: 'banquets', href: 'banquets.html', label: 'Banquets', icon: ICONS.banquet },
  { key: 'gallery', href: 'gallery.html', label: 'Gallery', icon: ICONS.gallery },
  { key: 'contact', href: 'contact.html', label: 'Reserve', icon: ICONS.calendar }
];

/* ---------- Curated Pure Veg Menu (28 Dishes) ---------- */
const MENU_ITEMS = [
  // Starters & Kebabs
  { id: 'st-1', name: 'Skyz Hara Bhara Kebab', cat: 'Starters & Kebabs', price: 320, jain: true, sig: true, desc: 'Crisp emerald spinach & green-pea medallions crowned with roasted cashews, saffron oil & mint chutney.', img: 'assets/dish-kebab.jpg' },
  { id: 'st-2', name: 'Karari Rumali Roti', cat: 'Starters & Kebabs', price: 245, jain: true, sig: true, desc: 'Our iconic paper-thin dome roti crisped golden with roasted masala, fresh herbs & cooling mint dip.', img: 'assets/dish-karari-roti.jpg' },
  { id: 'st-3', name: 'Smoked Paneer Angara Tikka', cat: 'Starters & Kebabs', price: 395, jain: true, sig: true, desc: 'Char-grilled malai cottage cheese marinated in Kashmiri chilli, hung curd & warm charcoal smoke.' },
  { id: 'st-4', name: 'Stuffed Tandoori Mushrooms', cat: 'Starters & Kebabs', price: 365, jain: false, sig: false, desc: 'Button mushrooms filled with herbed cream cheese, charred crisp in the clay oven.' },
  { id: 'st-5', name: 'Crispy Lotus Stem Honey Chilli', cat: 'Starters & Kebabs', price: 340, jain: false, sig: false, desc: 'Thinly sliced lotus crisps tossed in smoky chilli glaze, toasted sesame & spring greens.' },
  { id: 'st-6', name: 'Dahi Ke Sholay', cat: 'Starters & Kebabs', price: 330, jain: true, sig: false, desc: 'Velvety hung-curd & bell-pepper rolls wrapped in crisp golden bread pockets.' },

  // North Indian Mains
  { id: 'nm-1', name: 'Royal Paneer Lababdar', cat: 'North Indian Mains', price: 425, jain: true, sig: true, desc: 'Slow-simmered tomato-cashew velvety gravy with fresh cottage cheese cubes & aromatic fenugreek.', img: 'assets/dish-royal-spread.jpg' },
  { id: 'nm-2', name: 'Dal Skyz Bukhara (24-Hr)', cat: 'North Indian Mains', price: 360, jain: true, sig: true, desc: 'Whole black lentils slow-cooked overnight on dying embers with white butter & gentle cream.' },
  { id: 'nm-3', name: 'Kaju Butter Masala', cat: 'North Indian Mains', price: 455, jain: true, sig: false, desc: 'Roasted golden cashews folded into rich makhani gravy with saffron & cardamom notes.' },
  { id: 'nm-4', name: 'Subz Diwani Handi', cat: 'North Indian Mains', price: 375, jain: true, sig: false, desc: 'Seasonal garden vegetables finished with spiced spinach-cashew velouté in a copper handi.' },
  { id: 'nm-5', name: 'Malai Kofta Shahi', cat: 'North Indian Mains', price: 410, jain: true, sig: false, desc: 'Melt-in-mouth paneer-khoya dumplings simmered in mildly sweet saffron almond curry.' },

  // Tandoor & Breads
  { id: 'tb-1', name: 'Truffle Butter Garlic Naan', cat: 'Tandoor & Breads', price: 115, jain: false, sig: true, desc: 'Blistered tandoor naan brushed with white truffle oil, roasted garlic & flaky sea salt.' },
  { id: 'tb-2', name: 'Lachha Paratha', cat: 'Tandoor & Breads', price: 85, jain: true, sig: false, desc: 'Multi-layered crisp whole-wheat flatbread brushed generously with clarified butter.' },
  { id: 'tb-3', name: 'Cheese Chilli Kulcha', cat: 'Tandoor & Breads', price: 135, jain: true, sig: false, desc: 'Fluffy leavened kulcha stuffed with aged cheddar, fresh herbs & green chilli.' },
  { id: 'tb-4', name: 'Assorted Royal Bread Basket', cat: 'Tandoor & Breads', price: 295, jain: true, sig: false, desc: 'Chef’s platter of Butter Naan, Lachha Paratha, Missi Roti & Tandoori Roti.' },

  // Continental & Italian
  { id: 'ci-1', name: 'Truffle Burrata Artisanal Pizza', cat: 'Continental & Italian', price: 540, jain: true, sig: true, desc: 'Wood-fired sourdough crust, creamy burrata, confit cherry tomatoes, basil oil & wild mushrooms.', img: 'assets/dish-continental.jpg' },
  { id: 'ci-2', name: 'Creamy Basil Pesto Penne', cat: 'Continental & Italian', price: 420, jain: true, sig: false, desc: 'Al-dente penne coated in toasted pine-nut basil pesto, grilled zucchini & parmesan crisp.' },
  { id: 'ci-3', name: 'Baked Mac & Three-Cheese', cat: 'Continental & Italian', price: 410, jain: true, sig: false, desc: 'Silky cheddar, gouda & mozzarella sauce baked golden under herbed garlic panko crust.' },
  { id: 'ci-4', name: 'Exotic Veg Sizzler Platter', cat: 'Continental & Italian', price: 560, jain: false, sig: true, desc: 'Grilled cottage cheese steak, herb rice, buttered greens, fries & smoky peppercorn jus.' },

  // Oriental Wok
  { id: 'ow-1', name: 'Burnt Garlic Hakka Noodles', cat: 'Oriental Wok', price: 325, jain: false, sig: false, desc: 'Wok-tossed noodles with crisp julienne peppers, bok choy & fragrant golden garlic oil.' },
  { id: 'ow-2', name: 'Paneer Chilli Dry (Skyz Style)', cat: 'Oriental Wok', price: 360, jain: true, sig: false, desc: 'Crisp paneer batons glazed in soy-ginger reduction with bell peppers & toasted cashews.' },
  { id: 'ow-3', name: 'Thai Green Curry & Jasmine Rice', cat: 'Oriental Wok', price: 445, jain: false, sig: true, desc: 'Silky coconut-lemongrass curry loaded with exotic veggies served beside steamed jasmine rice.' },

  // Biryanis & Khichdi
  { id: 'bk-1', name: 'Awadhi Subz Dum Biryani', cat: 'Biryanis & Khichdi', price: 415, jain: true, sig: true, desc: 'Saffron-layered aged basmati rice sealed under dough with caramelised onions & mint raita.', img: 'assets/dish-biryani.jpg' },
  { id: 'bk-2', name: 'Skyz Masala Tadka Khichdi', cat: 'Biryanis & Khichdi', price: 295, jain: true, sig: true, desc: 'Comforting ghee-roasted rice & yellow dal khichdi finished with crisp papad & pickle.' },

  // Mocktails & Desserts
  { id: 'md-1', name: 'Passionfruit Elderflower Fizz', cat: 'Mocktails & Desserts', price: 265, jain: true, sig: true, desc: 'Sparkling rooftop coupe with passionfruit nectar, elderflower mist & dehydrated orange.' },
  { id: 'md-2', name: 'Ruby Hibiscus Berry Cooler', cat: 'Mocktails & Desserts', price: 245, jain: true, sig: false, desc: 'Cold-steeped hibiscus infusion, muddled wild berries & crisp botanical tonic.' },
  { id: 'md-3', name: 'Sizzling Walnut Brownie & Gelato', cat: 'Mocktails & Desserts', price: 315, jain: true, sig: true, desc: 'Warm dark-chocolate brownie poured tableside with salted caramel & Madagascar vanilla gelato.', img: 'assets/dish-dessert.jpg' },
  { id: 'md-4', name: 'Saffron Pistachio Rasmalai', cat: 'Mocktails & Desserts', price: 245, jain: true, sig: false, desc: 'Cloud-soft chhena medallions soaked in Kashmiri saffron milk, rose petals & gold leaf.' }
];

/* ---------- Banquet Halls ---------- */
const BANQUET_HALLS = [
  {
    id: 'crystal',
    name: 'Crystal Grand Hall 1',
    subtitle: 'Indoor Opulence • 3rd Floor',
    tagline: 'Soaring ivory-gold drapery, cascading crystal chandeliers & polished marble crafted for grand weddings and receptions.',
    img: 'assets/hall-crystal.jpg',
    seating: '250 Guests',
    floating: '450 Guests',
    area: '5,200 sq ft',
    idealFor: 'Weddings, Receptions, Ring Ceremonies',
    minPlate: 610,
    features: [
      'Grand crystal chandelier ceiling',
      'Bridal green room & VIP lounge',
      'Dedicated in-house floral stage decor',
      'Column-free clear viewing sightlines',
      'Acoustic DJ & live band setup',
      'Wheelchair-accessible lift entry'
    ]
  },
  {
    id: 'sapphire',
    name: 'Sapphire Hall 2',
    subtitle: 'Contemporary Gala • 3rd Floor',
    tagline: 'Refined midnight-blue lighting, warm brass pendant fixtures & tailored seating built for sangeets, engagements & corporate galas.',
    img: 'assets/hall-sapphire.jpg',
    seating: '250 Guests',
    floating: '450 Guests',
    area: '4,800 sq ft',
    idealFor: 'Engagements, Corporate Dinners, Milestone Birthdays',
    minPlate: 610,
    features: [
      'Programmable mood & stage lighting',
      'HD LED screen & conference AV ready',
      'Separate pre-function welcome foyer',
      'Direct service link to pure-veg kitchen',
      'Valet parking & guest concierge desk',
      'Full 100% power backup assurance'
    ]
  },
  {
    id: 'terrace',
    name: 'Skyz Rooftop Terrace',
    subtitle: 'Open-Air Under The Stars • Rooftop',
    tagline: 'An enchanting twilight sky canopy of fairy lights, white floral arches & lush palms overlooking Prahlad Nagar.',
    img: 'assets/hall-terrace.jpg',
    seating: '200 Guests',
    floating: '400 Guests',
    area: '4,500 sq ft',
    idealFor: 'Cocktail Mocktail Nights, Anniversaries, Intimate Weddings',
    minPlate: 750,
    features: [
      'Open-sky twilight city skyline views',
      'Warm fairy-light canopy & brass lanterns',
      'Dedicated live mocktail & chaat counters',
      'Cabana lounge & candlelit dining mix',
      'Live acoustic music acoustic staging',
      'Can combine with indoor hall up to 750'
    ]
  }
];

/* ---------- Live Counter Add-ons (Packages Page) ---------- */
const LIVE_COUNTERS = [
  { id: 'lc-1', name: 'Royal Chaat Atelier', price: 110, unit: 'per guest', desc: 'Avocado dahi puri, crispy palak patta chaat & nitro papdi crafted live in brass vessels.' },
  { id: 'lc-2', name: 'Wood-Fired Pizza Station', price: 140, unit: 'per guest', desc: 'Hand-stretched sourdough pizzas baked live with burrata, truffle oil & exotic toppings.' },
  { id: 'lc-3', name: 'Artisan Pasta & Risotto Bar', price: 125, unit: 'per guest', desc: 'Live parmesan-wheel penne, pesto & wild-mushroom Alfredo tossed to order.' },
  { id: 'lc-4', name: 'Signature Mocktail Mixology', price: 130, unit: 'per guest', desc: 'Smoked botanical coolers, passionfruit spritzes & fresh fruit blends poured live.' },
  { id: 'lc-5', name: 'Live Charcoal Sigri Grill', price: 135, unit: 'per guest', desc: 'Skewered malai paneer tikka, smoked mushrooms & karari rumali roti straight off the flame.' },
  { id: 'lc-6', name: 'Dessert & Kulfi Studio', price: 95, unit: 'per guest', desc: 'Live rabdi jalebi, stuffed matka kulfi, Belgian chocolate fountain & warm brownies.' }
];

/* ---------- Gallery Items ---------- */
const GALLERY_ITEMS = [
  { src: 'assets/hero-rooftop.jpg', title: 'Twilight Rooftop Dining', cat: 'Rooftop Dining', wide: true },
  { src: 'assets/hall-crystal.jpg', title: 'Crystal Grand Hall 1', cat: 'Banquet Halls' },
  { src: 'assets/dish-royal-spread.jpg', title: 'Royal North Indian Spread', cat: 'Culinary' },
  { src: 'assets/hall-terrace.jpg', title: 'Starlit Terrace Celebration', cat: 'Events' },
  { src: 'assets/hall-sapphire.jpg', title: 'Sapphire Gala Hall 2', cat: 'Banquet Halls', wide: true },
  { src: 'assets/dish-karari-roti.jpg', title: 'Signature Karari Rumali Roti', cat: 'Culinary' },
  { src: 'assets/catering-buffet.jpg', title: 'Grand Pure-Veg Buffet', cat: 'Events', wide: true },
  { src: 'assets/dish-kebab.jpg', title: 'Emerald Hara Bhara Kebab', cat: 'Culinary' },
  { src: 'assets/dish-biryani.jpg', title: 'Awadhi Subz Dum Biryani', cat: 'Culinary' },
  { src: 'assets/dish-continental.jpg', title: 'Truffle Burrata & Pesto', cat: 'Culinary' },
  { src: 'assets/dish-dessert.jpg', title: 'Brownie & Saffron Rasmalai', cat: 'Culinary' }
];

/* ---------- Guest Reviews ---------- */
const REVIEWS = [
  { text: 'Hosted our sister’s ring ceremony for 320 guests in Crystal Hall. The lighting, hospitality, and pure-veg Jain buffet had every relative asking for the venue name.', author: 'Neha & Parth Patel', meta: 'Ring Ceremony • 320 Guests' },
  { text: 'Hands down the most peaceful rooftop ambience in Prahlad Nagar. Karari Rumali Roti, Paneer Lababdar, and their mocktails made our anniversary unforgettable.', author: 'Rohan Shah', meta: 'Rooftop Dinner • Verified Google' },
  { text: 'Seamless valet parking, spotless halls, and custom catering that easily handled our corporate dinner for 180 executives. Will book Skyz again.', author: 'Ananya Mehta', meta: 'Corporate Gala • Sapphire Hall' }
];

/* ---------- Helpers ---------- */
const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

function getISTStatus() {
  try {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
    const mins = ist.getHours() * 60 + ist.getMinutes();
    const lunchOpen = 11 * 60 + 30;
    const lunchClose = 15 * 60 + 30;
    const dinnerOpen = 19 * 60;
    const dinnerClose = 23 * 60;
    if (mins >= lunchOpen && mins < lunchClose) return { open: true, text: 'Open Now • Lunch till 3:30 PM' };
    if (mins >= dinnerOpen && mins < dinnerClose) return { open: true, text: 'Open Now • Dinner till 11:00 PM' };
    if (mins < lunchOpen) return { open: false, text: 'Opens at 11:30 AM for Lunch' };
    if (mins < dinnerOpen) return { open: false, text: 'Dinner Service at 7:00 PM' };
    return { open: false, text: 'Opens Tomorrow • 11:30 AM' };
  } catch {
    return { open: true, text: 'Open Daily • 11:30 AM – 11:00 PM' };
  }
}

/* ---------- Persistent Shortlist / Bag State ---------- */
function getBag() {
  try {
    return JSON.parse(localStorage.getItem(SKYZ_CONFIG.storageBagKey) || '[]');
  } catch { return []; }
}
function saveBag(bag) {
  try { localStorage.setItem(SKYZ_CONFIG.storageBagKey, JSON.stringify(bag)); } catch {}
  updateBagUI();
}
function addToBag(item) {
  const bag = getBag();
  const existing = bag.find((x) => x.id === item.id);
  if (existing) existing.qty += 1;
  else bag.push({ id: item.id, name: item.name, price: item.price, unit: item.unit || 'dish', qty: 1 });
  saveBag(bag);
  showToast(`Added "${item.name}" to your shortlist`);
}
function changeBagQty(id, delta) {
  let bag = getBag();
  const idx = bag.findIndex((x) => x.id === id);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) bag.splice(idx, 1);
  saveBag(bag);
}
function getBagQty(id) {
  const found = getBag().find((x) => x.id === id);
  return found ? found.qty : 0;
}
function clearBag() {
  saveBag([]);
  showToast('Shortlist cleared');
}

function buildWhatsAppBagUrl() {
  const bag = getBag();
  if (!bag.length) return `https://wa.me/${SKYZ_CONFIG.whatsappNumber}?text=${encodeURIComponent('Hello Skyz Restaurant & Banquet, I would like to reserve a table or enquire about a banquet event.')}`;
  const total = bag.reduce((sum, x) => sum + x.price * x.qty, 0);
  const lines = [
    'Hello *Skyz Restaurant & Banquet*!',
    'I would like to enquire / pre-order these shortlisted items:',
    '',
    ...bag.map((x) => `• ${x.name} × ${x.qty} (${fmtINR(x.price * x.qty)})`),
    '',
    `*Estimated Subtotal:* ${fmtINR(total)}`,
    'Please confirm availability & reservation details.'
  ];
  return `https://wa.me/${SKYZ_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(msg) {
  let el = document.getElementById('skyzToast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}

/* ---------- Shared Chrome Renderer ---------- */
function renderShell() {
  const page = document.body.dataset.page || 'home';
  const status = getISTStatus();

  // Header
  const headerMount = document.getElementById('siteHeaderMount');
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="${SKYZ_CONFIG.fullName} Home">
            <span class="brand-crest">${ICONS.crest}</span>
            <span class="brand-text">
              <span class="brand-name">${SKYZ_CONFIG.brand}</span>
              <span class="brand-sub">Restaurant &amp; Banquet</span>
            </span>
          </a>

          <nav class="desktop-nav" aria-label="Primary Navigation">
            ${NAV_PAGES.map((p) => `<a href="${p.href}" class="nav-link ${p.key === page ? 'active' : ''}">${p.label}</a>`).join('')}
          </nav>

          <div class="header-actions">
            <button type="button" class="icon-btn" id="openBagBtn" aria-label="Open shortlist bag">
              ${ICONS.bag}
              <span class="badge-count hidden" id="headerBagBadge">0</span>
            </button>
            <a href="contact.html" class="btn btn-gold btn-sm header-reserve-btn">Book Table / Hall</a>
            <button type="button" class="icon-btn mobile-menu-btn" id="openMenuDrawerBtn" aria-label="Open navigation menu">
              ${ICONS.hamburger}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  // Footer
  const footerMount = document.getElementById('siteFooterMount');
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:14px;">
                <span class="brand-crest">${ICONS.crest}</span>
                <span class="brand-text">
                  <span class="brand-name" style="color:#fff;">${SKYZ_CONFIG.brand}</span>
                  <span class="brand-sub" style="color:var(--gold-bright);">Restaurant &amp; Banquet</span>
                </span>
              </a>
              <p style="margin:0 0 16px; color:var(--ink-light-muted); font-size:14px; max-width:34ch;">
                Prahlad Nagar’s destination for pure-vegetarian rooftop dining, grand weddings, engagements, and corporate galas up to 750 guests.
              </p>
              <div class="pill pill-glass">
                <span class="live-dot ${status.open ? '' : 'closed'}"></span>
                <span>${status.text}</span>
              </div>
            </div>

            <div>
              <h4>Explore Pages</h4>
              <div class="footer-links">
                ${NAV_PAGES.map((p) => `<a href="${p.href}">${p.label}</a>`).join('')}
              </div>
            </div>

            <div>
              <h4>Celebrations</h4>
              <div class="footer-links">
                <a href="banquets.html#crystal">Crystal Grand Hall (450)</a>
                <a href="banquets.html#sapphire">Sapphire Hall 2 (450)</a>
                <a href="banquets.html#terrace">Skyz Rooftop Terrace (400)</a>
                <a href="banquets.html#estimator">Budget Estimator</a>
                <a href="packages.html">Pure-Veg Buffet Packages</a>
              </div>
            </div>

            <div>
              <h4>Visit &amp; Contact</h4>
              <div class="footer-links">
                <span>${SKYZ_CONFIG.address}</span>
                <a href="tel:+${SKYZ_CONFIG.phoneRaw}" style="color:var(--gold-bright); font-weight:600;">${SKYZ_CONFIG.phoneDisplay}</a>
                <span>${SKYZ_CONFIG.hoursDisplay}</span>
                <a href="${SKYZ_CONFIG.mapsUrl}" target="_blank" rel="noopener">Get Google Maps Directions →</a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${SKYZ_CONFIG.fullName} • Pure Vegetarian Venue</span>
            <span>Demo Showcase crafted for Prahlad Nagar, Ahmedabad</span>
          </div>
        </div>
      </footer>

      <!-- Mobile Frosted Bottom Tab Bar -->
      <nav class="mobile-tabbar" aria-label="Mobile Navigation">
        ${MOBILE_TABS.map((t) => `
          <a href="${t.href}" class="tab-item ${t.key === page ? 'active' : ''}">
            ${t.icon}
            <span>${t.label}</span>
          </a>
        `).join('')}
      </nav>

      <!-- Floating Bag Bar (Mobile) -->
      <button type="button" class="floating-bag-bar" id="floatingBagBar">
        <div style="text-align:left;">
          <strong id="floatBagCount">0 items shortlisted</strong>
          <span>Tap to review &amp; send on WhatsApp</span>
        </div>
        <strong id="floatBagTotal" style="font-family:var(--font-mono); font-size:15px;">₹0 →</strong>
      </button>

      <!-- Backdrop -->
      <div class="backdrop" id="globalBackdrop"></div>

      <!-- Mobile All-Pages Navigation Drawer -->
      <aside class="drawer drawer-sheet" id="mobileNavDrawer" aria-label="All Pages Menu">
        <div class="sheet-handle"></div>
        <div class="drawer-head">
          <h3>Explore Skyz</h3>
          <button type="button" class="icon-btn" id="closeMenuDrawerBtn" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <div class="drawer-body">
          <div class="mobile-nav-list">
            ${NAV_PAGES.map((p) => `
              <a href="${p.href}" class="mobile-nav-item ${p.key === page ? 'active' : ''}">
                <div>
                  ${p.label}
                  <small>${p.desc}</small>
                </div>
                ${ICONS.arrowRight}
              </a>
            `).join('')}
          </div>
          <div class="mobile-drawer-meta">
            <div style="display:flex; align-items:center; gap:8px; font-size:13px; color:var(--gold-bright); font-weight:600;">
              <span class="live-dot ${status.open ? '' : 'closed'}"></span> ${status.text}
            </div>
            <p>${SKYZ_CONFIG.landmark}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <a href="tel:+${SKYZ_CONFIG.phoneRaw}" class="btn btn-outline-light btn-sm">Call Venue</a>
              <a href="https://wa.me/${SKYZ_CONFIG.whatsappNumber}" target="_blank" rel="noopener" class="btn btn-gold btn-sm">WhatsApp</a>
            </div>
          </div>
        </div>
      </aside>

      <!-- Shortlist / Order Bag Drawer -->
      <aside class="drawer drawer-sheet" id="bagDrawer" aria-label="Shortlist Bag">
        <div class="sheet-handle"></div>
        <div class="drawer-head">
          <h3>Your Shortlist</h3>
          <button type="button" class="icon-btn" id="closeBagBtn" aria-label="Close shortlist">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="bagItemsMount"></div>
        <div class="drawer-foot" id="bagFootMount"></div>
      </aside>

      <!-- Toast -->
      <div class="toast" id="skyzToast" role="status" aria-live="polite"></div>
    `;
  }

  // Wire Chrome Events
  const backdrop = document.getElementById('globalBackdrop');
  const navDrawer = document.getElementById('mobileNavDrawer');
  const bagDrawer = document.getElementById('bagDrawer');

  const closeAllDrawers = () => {
    navDrawer?.classList.remove('open');
    bagDrawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };
  const openDrawer = (el) => {
    closeAllDrawers();
    el?.classList.add('open');
    backdrop?.classList.add('open');
    document.body.classList.add('no-scroll');
  };

  document.getElementById('openMenuDrawerBtn')?.addEventListener('click', () => openDrawer(navDrawer));
  document.getElementById('closeMenuDrawerBtn')?.addEventListener('click', closeAllDrawers);
  document.getElementById('openBagBtn')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('floatingBagBar')?.addEventListener('click', () => openDrawer(bagDrawer));
  document.getElementById('closeBagBtn')?.addEventListener('click', closeAllDrawers);
  backdrop?.addEventListener('click', closeAllDrawers);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllDrawers();
  });

  // Sticky Header Scroll State
  const header = document.getElementById('siteHeader');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 28);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  updateBagUI();
  initScrollReveal();
}

function updateBagUI() {
  const bag = getBag();
  const count = bag.reduce((s, x) => s + x.qty, 0);
  const total = bag.reduce((s, x) => s + x.price * x.qty, 0);

  const badge = document.getElementById('headerBagBadge');
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);
  }

  const floatBar = document.getElementById('floatingBagBar');
  if (floatBar) {
    floatBar.classList.toggle('show', count > 0);
    const fc = document.getElementById('floatBagCount');
    const ft = document.getElementById('floatBagTotal');
    if (fc) fc.textContent = `${count} ${count === 1 ? 'item' : 'items'} shortlisted`;
    if (ft) ft.textContent = `${fmtINR(total)} →`;
  }

  const body = document.getElementById('bagItemsMount');
  const foot = document.getElementById('bagFootMount');
  if (body && foot) {
    if (!bag.length) {
      body.innerHTML = `
        <div class="bag-empty">
          <div class="bag-empty-icon">${ICONS.bag}</div>
          <h4 style="font-family:var(--font-display); font-size:24px; margin-bottom:6px; color:var(--ink);">Nothing shortlisted yet</h4>
          <p style="font-size:13.5px; margin:0 0 18px;">Add favourite dishes from the Menu or live counters from Packages to send one neat WhatsApp request.</p>
          <a href="menu.html" class="btn btn-gold btn-sm">Browse Pure-Veg Menu</a>
        </div>
      `;
      foot.innerHTML = '';
    } else {
      body.innerHTML = bag.map((x) => `
        <div class="bag-item">
          <div class="bag-item-info">
            <strong>${x.name}</strong>
            <span>${fmtINR(x.price)} each ${x.unit === 'per guest' ? '(live counter / guest)' : ''}</span>
          </div>
          <div class="qty-stepper">
            <button type="button" class="qty-btn" data-bag-dec="${x.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${x.qty}</span>
            <button type="button" class="qty-btn" data-bag-inc="${x.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `).join('');
      foot.innerHTML = `
        <div class="bag-total-row">
          <span>Estimated Total (excl. taxes)</span>
          <strong>${fmtINR(total)}</strong>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
          <a href="${buildWhatsAppBagUrl()}" target="_blank" rel="noopener" class="btn btn-emerald btn-block">Send Shortlist on WhatsApp →</a>
          <button type="button" class="btn btn-outline btn-sm btn-block" id="clearBagBtn">Clear Shortlist</button>
        </div>
      `;
      body.querySelectorAll('[data-bag-dec]').forEach((b) => b.addEventListener('click', () => changeBagQty(b.dataset.bagDec, -1)));
      body.querySelectorAll('[data-bag-inc]').forEach((b) => b.addEventListener('click', () => changeBagQty(b.dataset.bagInc, 1)));
      document.getElementById('clearBagBtn')?.addEventListener('click', clearBag);
    }
  }

  // Re-sync page-level menu steppers if present
  if (typeof window.__syncMenuSteppers === 'function') window.__syncMenuSteppers();
}

function initScrollReveal() {
  const nodes = document.querySelectorAll('.reveal');
  if (!nodes.length) return;
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  nodes.forEach((n) => io.observe(n));
}

/* =====================================================================
   PAGE 1: HOME
   ===================================================================== */
function initHomePage() {
  const statusEl = document.getElementById('heroLiveStatus');
  if (statusEl) {
    const s = getISTStatus();
    statusEl.innerHTML = `<span class="live-dot ${s.open ? '' : 'closed'}"></span> ${s.text}`;
  }

  const grid = document.getElementById('homeSignatureGrid');
  if (grid) {
    const picks = [
      MENU_ITEMS.find((d) => d.id === 'nm-1'),
      MENU_ITEMS.find((d) => d.id === 'st-2'),
      MENU_ITEMS.find((d) => d.id === 'md-3')
    ].filter(Boolean);
    grid.innerHTML = picks.map((d) => `
      <article class="spot-card reveal">
        <div class="spot-img-wrap">
          <img src="${d.img}" alt="${d.name}" loading="lazy" />
          <span class="pill pill-glass">Chef’s Pick</span>
        </div>
        <div class="spot-body">
          <div class="dish-meta">
            <span class="veg-mark" title="100% Pure Veg"></span>
            ${d.jain ? '<span class="dish-tag jain">Jain Available</span>' : ''}
            <span class="dish-tag">${d.cat}</span>
          </div>
          <h3>${d.name}</h3>
          <p>${d.desc}</p>
          <div class="spot-foot">
            <span class="price-tag">${fmtINR(d.price)}</span>
            <button type="button" class="btn btn-dark btn-sm" data-quick-add="${d.id}">+ Shortlist</button>
          </div>
        </div>
      </article>
    `).join('');
    grid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = MENU_ITEMS.find((x) => x.id === btn.dataset.quickAdd);
        if (item) addToBag(item);
      });
    });
  }

  const revGrid = document.getElementById('homeReviewsGrid');
  if (revGrid) {
    revGrid.innerHTML = REVIEWS.map((r) => `
      <article class="review-card reveal">
        <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
        <p>“${r.text}”</p>
        <div class="review-author">
          <strong>${r.author}</strong>
          <span>${r.meta}</span>
        </div>
      </article>
    `).join('');
  }
  initScrollReveal();
}

/* =====================================================================
   PAGE 2: DIGITAL MENU
   ===================================================================== */
function initMenuPage() {
  const catStrip = document.getElementById('menuCatStrip');
  const grid = document.getElementById('menuItemsGrid');
  const countEl = document.getElementById('menuResultCount');
  const searchEl = document.getElementById('menuSearchInput');
  const jainBtn = document.getElementById('filterJainBtn');
  const sigBtn = document.getElementById('filterSigBtn');
  if (!grid || !catStrip) return;

  const categories = ['All', ...new Set(MENU_ITEMS.map((d) => d.cat))];
  let activeCat = 'All';
  let jainOnly = false;
  let sigOnly = false;
  let query = '';

  catStrip.innerHTML = categories.map((c) => `
    <button type="button" class="cat-pill ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>
  `).join('');

  const renderMenu = () => {
    const q = query.trim().toLowerCase();
    const list = MENU_ITEMS.filter((d) => {
      if (activeCat !== 'All' && d.cat !== activeCat) return false;
      if (jainOnly && !d.jain) return false;
      if (sigOnly && !d.sig) return false;
      if (q && !(d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q))) return false;
      return true;
    });

    if (countEl) countEl.textContent = `Showing ${list.length} of ${MENU_ITEMS.length} pure-veg dishes`;
    if (!list.length) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:52px 20px; background:var(--bg-elevated); border:1px dashed var(--line-strong); border-radius:var(--r-lg);">
          <h3 style="margin-bottom:8px;">No matching dishes found</h3>
          <p style="color:var(--ink-muted); margin:0 0 16px;">Try clearing your search or dietary filters.</p>
          <button type="button" class="btn btn-dark btn-sm" id="resetMenuFiltersBtn">Reset All Filters</button>
        </div>
      `;
      document.getElementById('resetMenuFiltersBtn')?.addEventListener('click', () => {
        activeCat = 'All'; jainOnly = false; sigOnly = false; query = '';
        searchEl.value = '';
        jainBtn?.classList.remove('active');
        sigBtn?.classList.remove('active');
        catStrip.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p.dataset.cat === 'All'));
        renderMenu();
      });
      return;
    }

    grid.innerHTML = list.map((d) => {
      const qty = getBagQty(d.id);
      return `
        <article class="dish-row">
          <div class="dish-info">
            <div class="dish-meta">
              <span class="veg-mark" title="Pure Vegetarian"></span>
              ${d.sig ? '<span class="dish-tag">Signature</span>' : ''}
              ${d.jain ? '<span class="dish-tag jain">Jain</span>' : ''}
            </div>
            <h3>${d.name}</h3>
            <p>${d.desc}</p>
            <span class="dish-cat-label">${d.cat}</span>
          </div>
          <div class="dish-right">
            <span class="dish-price">${fmtINR(d.price)}</span>
            ${qty > 0 ? `
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-m-dec="${d.id}" aria-label="Decrease ${d.name}">−</button>
                <span class="qty-val">${qty}</span>
                <button type="button" class="qty-btn" data-m-inc="${d.id}" aria-label="Increase ${d.name}">+</button>
              </div>
            ` : `
              <button type="button" class="add-btn" data-m-add="${d.id}">+ Add</button>
            `}
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-m-add]').forEach((b) => b.addEventListener('click', () => {
      const item = MENU_ITEMS.find((x) => x.id === b.dataset.mAdd);
      if (item) addToBag(item);
    }));
    grid.querySelectorAll('[data-m-inc]').forEach((b) => b.addEventListener('click', () => changeBagQty(b.dataset.mInc, 1)));
    grid.querySelectorAll('[data-m-dec]').forEach((b) => b.addEventListener('click', () => changeBagQty(b.dataset.mDec, -1)));
  };

  window.__syncMenuSteppers = renderMenu;

  catStrip.querySelectorAll('.cat-pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeCat = p.dataset.cat;
      catStrip.querySelectorAll('.cat-pill').forEach((x) => x.classList.toggle('active', x === p));
      renderMenu();
    });
  });
  searchEl?.addEventListener('input', (e) => { query = e.target.value; renderMenu(); });
  jainBtn?.addEventListener('click', () => { jainOnly = !jainOnly; jainBtn.classList.toggle('active', jainOnly); renderMenu(); });
  sigBtn?.addEventListener('click', () => { sigOnly = !sigOnly; sigBtn.classList.toggle('active', sigOnly); renderMenu(); });

  renderMenu();
}

/* =====================================================================
   PAGE 3: BANQUETS & BUDGET ESTIMATOR
   ===================================================================== */
function initBanquetsPage() {
  const tabsEl = document.getElementById('hallTabs');
  const stageEl = document.getElementById('hallFeatureStage');
  const compEl = document.getElementById('hallCompareGrid');
  if (tabsEl && stageEl) {
    const renderHall = (id) => {
      const h = BANQUET_HALLS.find((x) => x.id === id) || BANQUET_HALLS[0];
      tabsEl.querySelectorAll('.hall-tab').forEach((t) => t.classList.toggle('active', t.dataset.hall === h.id));
      stageEl.innerHTML = `
        <div class="hall-feature-img">
          <img src="${h.img}" alt="${h.name}" />
        </div>
        <div class="hall-feature-body">
          <span class="eyebrow">${h.subtitle}</span>
          <h2>${h.name}</h2>
          <p style="margin:0; color:var(--ink-secondary);">${h.tagline}</p>
          <div class="hall-specs">
            <div class="hall-spec"><small>Seated</small><strong>${h.seating}</strong></div>
            <div class="hall-spec"><small>Floating</small><strong>${h.floating}</strong></div>
            <div class="hall-spec"><small>Area</small><strong>${h.area}</strong></div>
          </div>
          <ul class="check-list">
            ${h.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:6px;">
            <a href="contact.html?tab=banquet&hall=${encodeURIComponent(h.name)}" class="btn btn-gold">Check Dates for ${h.name.split(' ')[0]} →</a>
            <a href="packages.html" class="btn btn-outline">View Plate Packages</a>
          </div>
        </div>
      `;
    };
    tabsEl.innerHTML = BANQUET_HALLS.map((h) => `
      <button type="button" class="hall-tab" data-hall="${h.id}">${h.name}</button>
    `).join('');
    tabsEl.querySelectorAll('.hall-tab').forEach((t) => t.addEventListener('click', () => renderHall(t.dataset.hall)));
    const hashId = location.hash.replace('#', '');
    renderHall(BANQUET_HALLS.some((h) => h.id === hashId) ? hashId : 'crystal');
  }

  if (compEl) {
    compEl.innerHTML = BANQUET_HALLS.map((h) => `
      <article class="compare-card reveal">
        <img src="${h.img}" alt="${h.name}" loading="lazy" />
        <div class="compare-card-body">
          <h3>${h.name}</h3>
          <div class="compare-kv"><span>Seated Capacity</span><strong>${h.seating}</strong></div>
          <div class="compare-kv"><span>Max Floating</span><strong>${h.floating}</strong></div>
          <div class="compare-kv"><span>Floor Space</span><strong>${h.area}</strong></div>
          <div class="compare-kv"><span>Plates From</span><strong>${fmtINR(h.minPlate)} / plate</strong></div>
          <p style="font-size:13px; color:var(--ink-muted); margin:6px 0 8px;"><strong>Best for:</strong> ${h.idealFor}</p>
          <a href="contact.html?tab=banquet&hall=${encodeURIComponent(h.name)}" class="btn btn-dark btn-sm btn-block">Enquire Availability</a>
        </div>
      </article>
    `).join('');
  }

  // Interactive Event Budget Estimator
  const estState = { hall: 'Crystal Grand Hall 1', event: 'Wedding / Reception', guests: 200, rate: 750, tier: 'Signature Feast' };
  const guestRange = document.getElementById('estGuestRange');
  const guestVal = document.getElementById('estGuestVal');
  const totalOut = document.getElementById('estTotalPrice');
  const sumHall = document.getElementById('estSumHall');
  const sumEvent = document.getElementById('estSumEvent');
  const sumGuests = document.getElementById('estSumGuests');
  const sumTier = document.getElementById('estSumTier');
  const estWaBtn = document.getElementById('estWaBtn');
  const estBookBtn = document.getElementById('estBookBtn');

  const updateEstimator = () => {
    const low = estState.guests * estState.rate;
    const high = Math.round(low * 1.12);
    if (guestVal) guestVal.textContent = `${estState.guests} Guests`;
    if (totalOut) totalOut.textContent = `${fmtINR(low)}`;
    if (sumHall) sumHall.textContent = estState.hall;
    if (sumEvent) sumEvent.textContent = estState.event;
    if (sumGuests) sumGuests.textContent = `${estState.guests} pax (est. up to ${fmtINR(high)} w/ decor)`;
    if (sumTier) sumTier.textContent = `${estState.tier} (${fmtINR(estState.rate)}/plate)`;
    const msg = `Hello *Skyz Restaurant & Banquet*!\nI used your Event Budget Estimator:\n• Event: ${estState.event}\n• Venue: ${estState.hall}\n• Guests: ${estState.guests}\n• Package: ${estState.tier} (${fmtINR(estState.rate)}/plate)\n• Est. Catering Total: ${fmtINR(low)}\n\nPlease share available dates & detailed proposal.`;
    if (estWaBtn) estWaBtn.href = `https://wa.me/${SKYZ_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    if (estBookBtn) estBookBtn.href = `contact.html?tab=banquet&hall=${encodeURIComponent(estState.hall)}&guests=${estState.guests}&event=${encodeURIComponent(estState.event)}`;
  };

  document.querySelectorAll('[data-est-hall]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-est-hall]').forEach((b) => b.classList.toggle('active', b === btn));
      estState.hall = btn.dataset.estHall;
      updateEstimator();
    });
  });
  document.querySelectorAll('[data-est-event]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-est-event]').forEach((b) => b.classList.toggle('active', b === btn));
      estState.event = btn.dataset.estEvent;
      updateEstimator();
    });
  });
  document.querySelectorAll('[data-est-rate]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-est-rate]').forEach((b) => b.classList.toggle('active', b === btn));
      estState.rate = Number(btn.dataset.estRate);
      estState.tier = btn.dataset.estTier;
      updateEstimator();
    });
  });
  guestRange?.addEventListener('input', (e) => {
    estState.guests = Number(e.target.value);
    updateEstimator();
  });
  updateEstimator();
  initScrollReveal();
}

/* =====================================================================
   PAGE 4: PACKAGES & LIVE COUNTERS
   ===================================================================== */
function initPackagesPage() {
  const addonGrid = document.getElementById('liveCounterGrid');
  if (addonGrid) {
    const renderAddons = () => {
      addonGrid.innerHTML = LIVE_COUNTERS.map((c) => {
        const selected = getBagQty(c.id) > 0;
        return `
          <article class="addon-card ${selected ? 'selected' : ''}">
            <div class="addon-top">
              <h4>${c.name}</h4>
              <span class="pill pill-gold">${fmtINR(c.price)}/pax</span>
            </div>
            <p>${c.desc}</p>
            <div class="addon-foot">
              <span style="font-size:12px; font-family:var(--font-mono); color:var(--ink-muted);">Live Station</span>
              <button type="button" class="btn ${selected ? 'btn-emerald' : 'btn-outline'} btn-sm" data-addon-id="${c.id}">
                ${selected ? '✓ Shortlisted' : '+ Shortlist'}
              </button>
            </div>
          </article>
        `;
      }).join('');
      addonGrid.querySelectorAll('[data-addon-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = LIVE_COUNTERS.find((x) => x.id === btn.dataset.addonId);
          if (!item) return;
          if (getBagQty(item.id) > 0) {
            changeBagQty(item.id, -getBagQty(item.id));
            showToast(`Removed "${item.name}"`);
          } else {
            addToBag({ id: item.id, name: `${item.name} (Counter)`, price: item.price, unit: 'per guest' });
          }
          renderAddons();
        });
      });
    };
    window.__syncMenuSteppers = renderAddons;
    renderAddons();
  }

  // Accordions
  document.querySelectorAll('.acc-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.acc-item');
      const panel = item.querySelector('.acc-panel');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.acc-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.acc-panel').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
}

/* =====================================================================
   PAGE 5: GALLERY & LIGHTBOX
   ===================================================================== */
function initGalleryPage() {
  const filterRow = document.getElementById('galleryFilterRow');
  const grid = document.getElementById('galleryGrid');
  const revGrid = document.getElementById('galleryReviewsGrid');
  const lb = document.getElementById('skyzLightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCat = document.getElementById('lbCat');
  if (!grid) return;

  const cats = ['All', 'Rooftop Dining', 'Banquet Halls', 'Events', 'Culinary'];
  let active = 'All';
  let visibleItems = GALLERY_ITEMS;
  let lbIndex = 0;

  if (filterRow) {
    filterRow.innerHTML = cats.map((c) => `
      <button type="button" class="cat-pill ${c === 'All' ? 'active' : ''}" data-gcat="${c}">${c}</button>
    `).join('');
    filterRow.querySelectorAll('[data-gcat]').forEach((b) => {
      b.addEventListener('click', () => {
        active = b.dataset.gcat;
        filterRow.querySelectorAll('[data-gcat]').forEach((x) => x.classList.toggle('active', x === b));
        renderGrid();
      });
    });
  }

  const renderGrid = () => {
    visibleItems = active === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((x) => x.cat === active);
    grid.innerHTML = visibleItems.map((item, idx) => `
      <button type="button" class="gal-item ${item.wide && active === 'All' ? 'wide' : ''}" data-lb-idx="${idx}" aria-label="View ${item.title}">
        <img src="${item.src}" alt="${item.title}" loading="lazy" />
        <span class="gal-cap">
          <small>${item.cat}</small>
          <strong>${item.title}</strong>
        </span>
      </button>
    `).join('');
    grid.querySelectorAll('[data-lb-idx]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(Number(el.dataset.lbIdx)));
    });
  };

  const showLbSlide = (i) => {
    lbIndex = (i + visibleItems.length) % visibleItems.length;
    const item = visibleItems[lbIndex];
    if (lbImg) { lbImg.src = item.src; lbImg.alt = item.title; }
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbCat) lbCat.textContent = `${item.cat} • ${lbIndex + 1} / ${visibleItems.length}`;
  };
  const openLightbox = (i) => {
    showLbSlide(i);
    lb?.classList.add('open');
    document.body.classList.add('no-scroll');
  };
  const closeLightbox = () => {
    lb?.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };

  document.getElementById('lbCloseBtn')?.addEventListener('click', closeLightbox);
  document.getElementById('lbPrevBtn')?.addEventListener('click', () => showLbSlide(lbIndex - 1));
  document.getElementById('lbNextBtn')?.addEventListener('click', () => showLbSlide(lbIndex + 1));
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  // Touch swipe inside lightbox
  let touchX = 0;
  lb?.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].screenX; }, { passive: true });
  lb?.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchX;
    if (Math.abs(dx) > 45) showLbSlide(lbIndex + (dx < 0 ? 1 : -1));
  });

  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showLbSlide(lbIndex + 1);
    if (e.key === 'ArrowLeft') showLbSlide(lbIndex - 1);
  });

  if (revGrid) {
    revGrid.innerHTML = REVIEWS.map((r) => `
      <article class="review-card light reveal">
        <div class="review-stars">★★★★★</div>
        <p>“${r.text}”</p>
        <div class="review-author">
          <strong>${r.author}</strong>
          <span>${r.meta}</span>
        </div>
      </article>
    `).join('');
  }
  renderGrid();
  initScrollReveal();
}

/* =====================================================================
   PAGE 6: RESERVE & VISIT
   ===================================================================== */
function initContactPage() {
  const statusEl = document.getElementById('contactLiveStatus');
  if (statusEl) {
    const s = getISTStatus();
    statusEl.innerHTML = `<span class="live-dot ${s.open ? '' : 'closed'}"></span> ${s.text}`;
  }

  const tabs = document.querySelectorAll('[data-form-tab]');
  const tableForm = document.getElementById('tableReserveForm');
  const banquetForm = document.getElementById('banquetEnquiryForm');
  const switchTab = (tab) => {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.formTab === tab));
    if (tableForm) tableForm.style.display = tab === 'table' ? 'block' : 'none';
    if (banquetForm) banquetForm.style.display = tab === 'banquet' ? 'block' : 'none';
  };
  tabs.forEach((t) => t.addEventListener('click', () => switchTab(t.dataset.formTab)));

  // Pre-fill from URL params (from Banquets estimator / halls)
  const params = new URLSearchParams(location.search);
  if (params.get('tab') === 'banquet') switchTab('banquet');
  if (params.get('hall') && document.getElementById('bqHall')) document.getElementById('bqHall').value = params.get('hall');
  if (params.get('guests') && document.getElementById('bqGuests')) document.getElementById('bqGuests').value = params.get('guests');
  if (params.get('event') && document.getElementById('bqEvent')) document.getElementById('bqEvent').value = params.get('event');

  // Set default date to tomorrow
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  if (document.getElementById('tbDate')) document.getElementById('tbDate').value = tomorrow;
  if (document.getElementById('bqDate')) document.getElementById('bqDate').value = tomorrow;

  // Table Reservation Submit
  tableForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('tbName').value.trim();
    const phone = document.getElementById('tbPhone').value.trim();
    const date = document.getElementById('tbDate').value;
    const slot = document.getElementById('tbSlot').value;
    const guests = document.getElementById('tbGuests').value;
    const seating = document.getElementById('tbSeating').value;
    const notes = document.getElementById('tbNotes').value.trim();
    const box = document.getElementById('tableSuccessBox');
    const waText = `Hello *Skyz Restaurant & Banquet*!\nI would like to reserve a table:\n• Name: ${name}\n• Phone: ${phone}\n• Date: ${date}\n• Time: ${slot}\n• Guests: ${guests}\n• Seating: ${seating}${notes ? `\n• Request: ${notes}` : ''}`;
    box.innerHTML = `
      <strong>Reservation request ready for ${name}!</strong>
      <p style="margin:6px 0 12px; font-size:13.5px;">Tap below to send your table request directly to our Prahlad Nagar desk on WhatsApp for instant confirmation.</p>
      <a href="https://wa.me/${SKYZ_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener" class="btn btn-emerald btn-sm">Confirm on WhatsApp →</a>
    `;
    box.classList.add('show');
    showToast('Table request prepared!');
  });

  // Banquet Enquiry Submit
  banquetForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bqName').value.trim();
    const phone = document.getElementById('bqPhone').value.trim();
    const date = document.getElementById('bqDate').value;
    const event = document.getElementById('bqEvent').value;
    const hall = document.getElementById('bqHall').value;
    const guests = document.getElementById('bqGuests').value;
    const pkg = document.getElementById('bqPkg').value;
    const notes = document.getElementById('bqNotes').value.trim();
    const box = document.getElementById('banquetSuccessBox');
    const waText = `Hello *Skyz Restaurant & Banquet*!\nBanquet Event Enquiry:\n• Host Name: ${name}\n• Phone: ${phone}\n• Event Type: ${event}\n• Preferred Venue: ${hall}\n• Event Date: ${date}\n• Guests: ${guests}\n• Buffet Preference: ${pkg}${notes ? `\n• Notes: ${notes}` : ''}`;
    box.innerHTML = `
      <strong>Banquet enquiry ready for ${event}!</strong>
      <p style="margin:6px 0 12px; font-size:13.5px;">Send this straight to our event coordinator on WhatsApp to check hall availability and schedule a walkthrough.</p>
      <a href="https://wa.me/${SKYZ_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener" class="btn btn-emerald btn-sm">Send Enquiry on WhatsApp →</a>
    `;
    box.classList.add('show');
    showToast('Banquet enquiry prepared!');
  });

  // Printable QR Code Image (points to live menu.html)
  const qrImg = document.getElementById('tableQrImg');
  if (qrImg) {
    const menuUrl = `${SKYZ_CONFIG.liveUrl}menu.html`;
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=6&color=0F1622&bgcolor=FFFFFF&data=${encodeURIComponent(menuUrl)}`;
  }
  document.getElementById('printQrBtn')?.addEventListener('click', () => window.print());
}

/* ---------- Bootstrap ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  const page = document.body.dataset.page;
  if (page === 'home') initHomePage();
  if (page === 'menu') initMenuPage();
  if (page === 'banquets') initBanquetsPage();
  if (page === 'packages') initPackagesPage();
  if (page === 'gallery') initGalleryPage();
  if (page === 'contact') initContactPage();
});
