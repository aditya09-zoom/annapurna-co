/**
 * Central room & tariff data – the hotel owner can edit prices, descriptions and images here.
 * Only these three bookable categories are verified. Showcase cards are extra representative photographs
 * WITHIN those categories (not separate room types or inventory units).
 * Rates are indicative per night and must be confirmed with the hotel.
 */
export const categories = [
  { id: "sea-facing", name: "AC Double Bed – Sea Facing", label: "Sea Facing", view: "Sea facing", price: 4000,
    description: "An air-conditioned double-bed room in our sea-facing category – the premium choice for guests who want to be on the sea side." },
  { id: "side-sea", name: "AC Double Bed – Side Sea Facing", label: "Side Sea Facing", view: "Side sea facing", price: 3000,
    description: "An air-conditioned double-bed room on the side-sea-facing side of the hotel, a balanced choice between view and budget." },
  { id: "back-side", name: "AC Double Bed – Back Side", label: "Back Side", view: "Back side", price: 2000,
    description: "An air-conditioned double-bed room on the back side of the hotel – our most economical category." },
];

// Facilities confirmed from the category names only. Add more here once the hotel verifies them.
export const verifiedFacilities = ["Air-conditioned", "Double bed"];

export const getCategory = (id) => categories.find((c) => c.id === id);
export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;
export const enquiryMessage = (name) =>
  `Hello, I am interested in booking ${name} at Annapurna Palace. Please share the latest room availability and tariff.`;

export const priceDisclaimer =
  "Displayed prices are indicative and may vary during peak seasons, holidays and special occasions. Contact us for the latest room tariff.";

export const imageDisclaimer =
  "Room images are representative AI-generated visuals, not photographs of the actual rooms. They will be replaced with property photographs when available.";

const folders = { "sea-facing": "sea-facing-room", "side-sea": "side-sea-room", "back-side": "back-side-room" };
const r = (category, n, alt, description, extra = {}) => {
  const num = String(n).padStart(2, "0");
  return { slug: `${category}-${num}`, category, image: extra.image || `/images/rooms/${folders[category]}-${num}.webp`, alt: extra.realPhoto ? alt : `Representative AI-generated image: ${alt}`, description, realPhoto: !!extra.realPhoto };
};

// 12 showcase cards: 4 looks for each verified category (first card uses the real Google Maps room photo)
export const rooms = [
  r("sea-facing", 1, "Actual AC double-bed room at Annapurna Palace, Puri from Google Maps", "Real guest-uploaded room photo from our Google Business Profile showing a double bed, split AC, ceiling fan, and blue accent wall.", { image: "/images/rooms/gmb-property-01.webp", realPhoto: true }),
  r("sea-facing", 2, "double bed facing a large window", "Soft daylight and crisp white linen around a comfortable double bed."),
  r("sea-facing", 3, "bedroom with seating corner", "A double-bed room with a relaxed seating corner."),
  r("sea-facing", 4, "bedroom with warm bedside lamps", "Warm bedside lighting for a restful evening."),
  r("side-sea", 1, "double-bed room with light wooden furniture", "A calm double-bed room with light wood and white linen."),
  r("side-sea", 2, "bedroom with sky-blue accent wall", "Sky-blue accents and a neatly made double bed."),
  r("side-sea", 3, "bedroom with a writing desk", "A simple, tidy room with a desk and a double bed."),
  r("side-sea", 4, "bed with gold-trimmed cushions", "Gold-toned cushions add a touch of warmth."),
  r("back-side", 1, "simple clean double-bed room", "A simple, clean double-bed room for a budget-friendly stay."),
  r("back-side", 2, "bedroom with neutral tones", "Neutral tones and soft lighting in an air-conditioned room."),
  r("back-side", 3, "compact bedroom with wardrobe", "A practical room with storage and a double bed."),
  r("back-side", 4, "bedroom with morning light", "Gentle morning light over a freshly made bed."),
].map((x) => {
  const c = categories.find((k) => k.id === x.category);
  return { ...x, name: c.name, view: c.view, price: c.price, facilities: verifiedFacilities };
});

export const homeShowcase = [2, 6, 10].map((i) => rooms[i - 1]); // homepage "Our Rooms"
export const tariffRooms = [1, 5, 9].map((i) => rooms[i - 1]);   // one pricing card per category
export const getRoom = (slug) => rooms.find((x) => x.slug === slug);
