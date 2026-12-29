const rawImages = [
  // Hotel exterior & spaces
  { src: "/images/hero/Home_Page_Front_View_Hero_Section.png", alt: "Front view of Annapurna Palace hotel exterior on New Marine Drive Road, Puri" },
  { src: "/images/hero/hero-3-desktop.webp", alt: "Hotel reception and lobby with warm lighting" },
  { src: "/images/gallery/gallery-2.webp", alt: "Hotel lounge seating area" },
  { src: "/images/hero/hero-4-desktop.webp", alt: "Coastal hotel veranda with arched balcony and palm trees" },
  { src: "/images/gallery/gallery-4.webp", alt: "Open-air terrace with cane chairs and sea breeze" },
  { src: "/images/gallery/gallery-6.webp", alt: "Hotel dining area with neatly set tables" },
  { src: "/images/gallery/gallery-5.webp", alt: "Puri beach at dawn near the hotel" },
  { src: "/images/about/welcome.webp", alt: "Welcoming hotel interior" },
  { src: "/images/about/philosophy.webp", alt: "Guest-ready room towels, tea tray, and fresh flowers" },

  // Rooms (real & extracted gallery photos + room showcase)
  { src: "/images/rooms/gmb-property-01.webp", alt: "AC double-bed room at Annapurna Palace, Puri" },
  { src: "/images/rooms/extracted/552e654addfd11eaa59e0242ac110003.webp", alt: "Window view of Puri Sea Beach and coconut palms" },
  { src: "/images/rooms/extracted/030e08d6-c106-468e-9ef0-8f99b4c0daf0.webp", alt: "Deluxe AC double room with TV and dressing mirror" },
  { src: "/images/rooms/extracted/dfff0a42-be1d-4913-8a6f-bf678dfdf78f.webp", alt: "Sunlit double bedroom with teal pillows" },
  { src: "/images/rooms/extracted/a0af7af9-9880-481d-acbd-aeaa43dc7df7.webp", alt: "Breezy AC guest room with window ventilation" },
  { src: "/images/rooms/extracted/d666de4d-96c0-4802-bf24-bc6a411f942a.webp", alt: "Classic guest bedroom with ottoman bench" },
  { src: "/images/rooms/extracted/202008141231082860-b86c03f4-3dc0-440c-85f6-f9dad5b05213.webp", alt: "Family room with double bed and lounge sofa" },
  { src: "/images/rooms/extracted/93e2f195-12a2-41d8-97a6-a125562cea49.webp", alt: "AC double guest room with vanity dresser" },
  { src: "/images/rooms/extracted/c49e6a9e-1779-462a-810b-9f301762ce6c.webp", alt: "AC guest room with flat-screen TV" },
  { src: "/images/rooms/extracted/resort-room-01.webp", alt: "Clean AC guest room interior with double bed" },
  { src: "/images/rooms/rooms-banner.webp", alt: "Bright AC double bedroom with navy and sky-blue accents" },
  { src: "/images/rooms/room-prices-banner.webp", alt: "Daylight double and family room with white linens" },
  { src: "/images/hero/hero-2-desktop.webp", alt: "Hotel bedroom with navy and sky-blue accents" },
  { src: "/images/rooms/sea-facing-room-02.webp", alt: "Double bed facing a large window" },
  { src: "/images/rooms/sea-facing-room-03.webp", alt: "Double-bed room with relaxed seating corner" },
  { src: "/images/rooms/sea-facing-room-04.webp", alt: "Bedroom with warm bedside lamps" },
  { src: "/images/rooms/side-sea-room-01.webp", alt: "Double-bed room with light wooden furniture" },
  { src: "/images/rooms/side-sea-room-02.webp", alt: "Bedroom with sky-blue accent wall" },
  { src: "/images/rooms/side-sea-room-03.webp", alt: "Tidy double bedroom with writing desk" },
  { src: "/images/rooms/side-sea-room-04.webp", alt: "Double bed with gold-trimmed cushions" },
  { src: "/images/rooms/back-side-room-01.webp", alt: "Clean budget double-bed room" },
  { src: "/images/rooms/back-side-room-02.webp", alt: "Neutral-tone air-conditioned bedroom" },
  { src: "/images/rooms/back-side-room-03.webp", alt: "Compact bedroom with wardrobe" },

  // Hospitality & coastal highlights
  { src: "/images/why/why-1.webp", alt: "Hotel double bed with navy runner" },
  { src: "/images/why/why-2.webp", alt: "Coastal palm-lined road beside ocean waves" },
  { src: "/images/why/why-3.webp", alt: "Bright family seating corner overlooking the sea" },
  { src: "/images/why/why-4.webp", alt: "Welcoming hotel reception desk" },
  { src: "/images/why/why-5.webp", alt: "Freshly folded white towels and tea tray" },
  { src: "/images/why/why-6.webp", alt: "Coastal hospitality detail" },
];

// Guarantee zero duplicate image paths
const seen = new Set();
export const uniqueGalleryImages = rawImages.filter((item) => {
  if (seen.has(item.src)) return false;
  seen.add(item.src);
  return true;
});
