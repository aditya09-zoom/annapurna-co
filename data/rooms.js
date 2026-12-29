/**
 * Central room & tariff data – the hotel owner can edit prices, descriptions and images here.
 * Only these three bookable categories are verified. Showcase cards are extra representative photographs
 * WITHIN those categories (not separate room types or inventory units).
 * Rates are indicative per night and must be confirmed with the hotel.
 */
export const officialBookingUrl = "https://be.aiosell.com/book/9c20d8518e";

export const categories = [
  { id: "sea-facing", name: "AC Double Bed – Sea Facing", label: "Sea Facing", view: "Sea facing", price: 4135,
    description: "An air-conditioned double-bed room in our sea-facing category – the premium choice for guests who want to be on the sea side." },
  { id: "side-sea", name: "Deluxe Double Room AC", label: "AC Double", view: "Standard / Side view", price: 2599,
    description: "An air-conditioned double-bed room at Annapurna Palace, a balanced choice between comfort and budget." },
  { id: "back-side", name: "Deluxe Double Room Non AC", label: "Non AC", view: "Back side", price: 1772,
    description: "A clean Non-AC double-bed room – our most economical category for budget-friendly stays in Puri." },
];

export const officialRoomTariffs = [
  {
    id: "deluxe-double-ac-sea-facing",
    name: "Deluxe Double Bed AC Sea Facing Room",
    label: "Sea Facing · AC",
    price: 4135.25,
    originalPrice: 4865.0,
    guests: "Up to 2 guests",
    bed: "King bed · 35 sq ft",
    plan: "Rooms Only",
    image: "/images/rooms/gmb-property-01.webp",
    alt: "Deluxe Double Bed AC Sea Facing Room at Annapurna Palace, Puri",
    facilities: ["Air Conditioner", "Complimentary WiFi", "Flat-screen TV"],
    description: "Sea-facing air-conditioned double room with crisp bedding, TV, and complimentary WiFi.",
  },
  {
    id: "deluxe-family-triple-bedroom",
    name: "Deluxe Family Triple Bedroom",
    label: "Family · 3 Guests",
    price: 3190.05,
    originalPrice: 3753.0,
    guests: "Up to 3 guests",
    bed: "King bed · 35 sq ft",
    plan: "Rooms Only",
    image: "/images/rooms/extracted/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp",
    alt: "Deluxe Family Triple Bedroom at Annapurna Palace, Puri",
    facilities: ["Air Conditioner", "Complimentary WiFi", "Flat-screen TV"],
    description: "Spacious family-friendly room accommodating up to 3 guests with AC, TV, and WiFi.",
  },
  {
    id: "deluxe-double-room-ac",
    name: "Deluxe Double Room AC",
    label: "Deluxe · AC",
    price: 2599.3,
    originalPrice: 3058.0,
    guests: "Up to 2 guests",
    bed: "King bed · 35 sq ft",
    plan: "Rooms Only",
    image: "/images/rooms/extracted/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp",
    alt: "Deluxe Double Room AC at Annapurna Palace, Puri",
    facilities: ["Air Conditioner", "Complimentary WiFi", "Flat-screen TV"],
    description: "Comfortable air-conditioned double room with King bed, TV, and complimentary WiFi.",
  },
  {
    id: "deluxe-double-room-non-ac",
    name: "Deluxe Double Room Non AC",
    label: "Budget · Non AC",
    price: 1772.25,
    originalPrice: 2085.0,
    guests: "Up to 2 guests",
    bed: "King bed · 35 sq ft",
    plan: "Rooms Only",
    image: "/images/rooms/extracted/93e2f195-12a2-41d8-97a6-a125562cea49.webp",
    alt: "Deluxe Double Room Non AC at Annapurna Palace, Puri",
    facilities: ["Complimentary WiFi", "Flat-screen TV", "Ventilated Room"],
    description: "Economical Non-AC double room ideal for budget travellers visiting Puri.",
  },
  {
    id: "premium-family-four-bed-room",
    name: "Premium Family Four Bed Room",
    label: "Family · 4 Guests",
    price: null,
    originalPrice: null,
    guests: "Up to 4 guests",
    bed: "King bed · 35 sq ft",
    plan: "Rooms Only",
    image: "/images/rooms/extracted/d666de4d-96c0-4802-bf24-bc6a411f942a.webp",
    alt: "Premium Family Four Bed Room at Annapurna Palace, Puri",
    facilities: ["Complimentary WiFi", "Family Capacity (4 Guests)"],
    description: "Designed for larger families and groups of up to 4 guests. Contact us for seasonal tariff and availability.",
  },
];

// Facilities confirmed from the category names only. Add more here once the hotel verifies them.
export const verifiedFacilities = ["Air-conditioned", "Double bed"];

export const getCategory = (id) => categories.find((c) => c.id === id);
export const formatPrice = (n) =>
  `₹${Math.round(n).toLocaleString("en-IN")}`;
export const formatExactPrice = (n) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const enquiryMessage = (name) =>
  `Hello, I am interested in booking ${name} at Annapurna Palace. Please share the latest room availability and tariff.`;

export const priceDisclaimer =
  "Displayed prices are indicative and may vary during peak seasons, holidays and special occasions. Contact us for the latest room tariff.";

export const imageDisclaimer =
  "Room images are representative AI-generated visuals, not photographs of the actual rooms. They will be replaced with property photographs when available.";

const folders = { "sea-facing": "sea-facing-room", "side-sea": "side-sea-room", "back-side": "back-side-room" };
const r = (category, n, title, alt, description, extra = {}) => {
  const num = String(n).padStart(2, "0");
  return {
    slug: `${category}-${num}`,
    category,
    title,
    image: extra.image || `/images/rooms/${folders[category]}-${num}.webp`,
    alt: extra.realPhoto || extra.badge ? alt : `Representative AI-generated image: ${alt}`,
    description,
    realPhoto: !!extra.realPhoto,
    ...(extra.badge ? { badge: extra.badge } : {}),
  };
};

// Showcase cards grouped by verified category (includes Google Maps photo, extracted gallery room photos, and representative visuals)
export const rooms = [
  // Sea Facing
  r("sea-facing", 1, "AC Double Bed – Sea Facing Room", "Actual AC double-bed room at Annapurna Palace, Puri from Google Maps", "Real guest-uploaded room photo from our Google Business Profile showing a double bed, split AC, ceiling fan, and blue accent wall.", { image: "/images/rooms/gmb-property-01.webp", realPhoto: true }),
  r("sea-facing", 2, "Daylight Window Double Bedroom", "double bed facing a large window", "Soft daylight and crisp white linen around a comfortable double bed."),
  r("sea-facing", 3, "Sea-Facing Room with Seating Corner", "bedroom with seating corner", "A double-bed room with a relaxed seating corner."),
  r("sea-facing", 4, "Warm Bedside Lamp Double Room", "bedroom with warm bedside lamps", "Warm bedside lighting for a restful evening."),
  r("sea-facing", 5, "Window View of Puri Sea Beach", "View of Bay of Bengal ocean waves and coconut palms seen through a coastal room window", "Refreshing Bay of Bengal ocean waves and coconut palms seen through a coastal room window.", { image: "/images/rooms/extracted/552e654addfd11eaa59e0242ac110003.webp", badge: "Gallery photo" }),
  r("sea-facing", 6, "Deluxe AC Double Room", "Deluxe AC double room with wall-mounted television, dressing mirror, and blue bed runner", "Spacious AC double room featuring crisp white linens, wall-mounted TV, dressing mirror, and blue bed runner.", { image: "/images/rooms/extracted/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp", badge: "Gallery photo" }),
  r("sea-facing", 7, "Sunlit Coastal Double Bedroom", "Sunlit AC guest room with teal pillows, glass coffee table, and coastal window view", "Natural daylight filtering through coastal windows with teal pillows and a glass-top coffee table.", { image: "/images/rooms/extracted/dfff0a42-be1d-4913-8a6f-bf678dfdf78f.webp", badge: "Gallery photo" }),

  // Side Sea Facing
  r("side-sea", 1, "Light-Wood Double Bedroom", "double-bed room with light wooden furniture", "A calm double-bed room with light wood and white linen."),
  r("side-sea", 2, "Sky-Blue Accent Double Room", "bedroom with sky-blue accent wall", "Sky-blue accents and a neatly made double bed."),
  r("side-sea", 3, "Double Room with Writing Desk", "bedroom with a writing desk", "A simple, tidy room with a desk and a double bed."),
  r("side-sea", 4, "Gold-Cushion Double Bedroom", "bed with gold-trimmed cushions", "Gold-toned cushions add a touch of warmth."),
  r("side-sea", 5, "Breezy AC Guest Room", "Breezy AC bedroom with teal bed runner, open window, dressing mirror, and seating", "Air-conditioned bedroom with teal bed runner, open window ventilation, dressing mirror, and seating.", { image: "/images/rooms/extracted/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp", badge: "Gallery photo" }),
  r("side-sea", 6, "Classic Guest Suite", "Classic guest bedroom with teal bed runner, ottoman bench, and draped window curtains", "Peaceful double bedroom setup with teal bed runner, cushioned ottoman bench, and draped window curtains.", { image: "/images/rooms/extracted/d666de4d-96c0-4802-bf24-bc6a411f942a.webp", badge: "Gallery photo" }),
  r("side-sea", 7, "Family Room with Lounge Sofa", "Family room with double bed, cushioned lounge settee sofa, and dressing mirror", "Spacious double-bed room with a comfortable lounge settee sofa and dressing mirror.", { image: "/images/rooms/extracted/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp", badge: "Gallery photo" }),

  // Back Side
  r("back-side", 1, "Clean Budget Double Bedroom", "simple clean double-bed room", "A simple, clean double-bed room for a budget-friendly stay."),
  r("back-side", 2, "Neutral-Tone AC Double Room", "bedroom with neutral tones", "Neutral tones and soft lighting in an air-conditioned room."),
  r("back-side", 3, "Compact Double Room with Wardrobe", "compact bedroom with wardrobe", "A practical room with storage and a double bed."),
  r("back-side", 5, "AC Room & Vanity Area", "AC double guest room with upholstered headboard and vanity dresser", "Clean, well-lit AC double guest room with dark wood furnishings, upholstered headboard, and vanity dresser.", { image: "/images/rooms/extracted/93e2f195-12a2-41d8-97a6-a125562cea49.webp", badge: "Gallery photo" }),
  r("back-side", 6, "Room Entertainment & AC", "AC guest room interior showing flat-screen TV, curtained window, and double bed", "Comfortable AC double-bed room equipped with flat-screen television and curtained window.", { image: "/images/rooms/extracted/c49e6a9e-1779-462a-810b-9f301762ce6c.webp", badge: "Gallery photo" }),
  r("back-side", 7, "AC Guest Room Interior", "Clean AC guest room interior with double bed and fresh bedding", "Clean, well-kept AC double room with fresh bedding, window ventilation, and everyday essentials.", { image: "/images/rooms/extracted/resort-room-01.webp", badge: "Gallery photo" }),
].map((x) => {
  const c = categories.find((k) => k.id === x.category);
  return { ...x, name: c.name, view: c.view, price: c.price, facilities: verifiedFacilities };
});

export const homeShowcase = ["sea-facing-02", "side-sea-02", "back-side-02"].map((s) => rooms.find((x) => x.slug === s));
export const tariffRooms = ["sea-facing-01", "side-sea-01", "back-side-01"].map((s) => rooms.find((x) => x.slug === s));
export const getRoom = (slug) => rooms.find((x) => x.slug === slug);
