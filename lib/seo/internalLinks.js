const pages = {
  "/": { href: "/", title: "Home", summary: "Overview of Annapurna Palace in Puri, rooms, tariff, attractions, and FAQs." },
  "/about": { href: "/about", title: "About Annapurna Palace", summary: "Our location on New Marine Drive Road, hospitality philosophy, and gallery." },
  "/rooms": { href: "/rooms", title: "Our Rooms", summary: "Explore AC Double Bed Sea Facing, Side Sea Facing, and Back Side categories." },
  "/room-prices": { href: "/room-prices", title: "Room Prices & Tariff", summary: "Compare indicative per-night rates and booking conditions." },
  "/blog": { href: "/blog", title: "Puri Travel Blog", summary: "Travel guides for Puri Golden Beach, Jagannath Temple, and family stays." },
  "/contact": { href: "/contact", title: "Contact & Booking Enquiry", summary: "Call, WhatsApp, send a stay enquiry, or get Google Maps directions." },
};

const map = {
  "/about": ["/rooms", "/room-prices", "/contact"],
  "/rooms": ["/room-prices", "/contact", "/about"],
  "/room-prices": ["/rooms", "/contact", "/blog"],
  "/blog": ["/rooms", "/room-prices", "/contact"],
  "/contact": ["/room-prices", "/rooms", "/about"],
};

export function getRelatedPages(currentPath) {
  return (map[currentPath] || []).map((p) => pages[p]).filter(Boolean);
}
