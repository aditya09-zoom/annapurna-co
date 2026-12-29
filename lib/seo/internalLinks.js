const pages = {
  "/": { href: "/", title: "Home", summary: "Overview of Annapurna Palace in Puri, rooms, tariff, attractions, and FAQs.", image: "/images/hero/Home_Page_Front_View_Hero_Section.png" },
  "/about": { href: "/about", title: "About Annapurna Palace", summary: "Our location on New Marine Drive Road, hospitality philosophy, and gallery.", image: "/images/about/philosophy.webp" },
  "/rooms": { href: "/rooms", title: "Our Rooms", summary: "Explore AC Double Bed Sea Facing, Side Sea Facing, and Back Side categories.", image: "/images/rooms/rooms-banner.webp" },
  "/room-prices": { href: "/room-prices", title: "Room Prices & Tariff", summary: "Compare indicative per-night rates and booking conditions.", image: "/images/rooms/room-prices-banner.webp" },
  "/gallery": { href: "/gallery", title: "Photo Gallery", summary: "Browse unique photos of our rooms, hotel exterior, lobby, and coastal surroundings.", image: "/images/gallery/gallery-banner.webp" },
  "/blog": { href: "/blog", title: "Puri Travel Blog", summary: "Travel guides for Puri Golden Beach, Jagannath Temple, and family stays.", image: "/images/blog/blog-banner.webp" },
  "/contact": { href: "/contact", title: "Contact & Booking Enquiry", summary: "Call, WhatsApp, send a stay enquiry, or get Google Maps directions.", image: "/images/cta/contact-banner.webp" },
};

const map = {
  "/about": ["/rooms", "/gallery", "/contact"],
  "/rooms": ["/room-prices", "/gallery", "/contact"],
  "/room-prices": ["/rooms", "/gallery", "/contact"],
  "/gallery": ["/rooms", "/room-prices", "/contact"],
  "/blog": ["/rooms", "/room-prices", "/contact"],
  "/contact": ["/room-prices", "/rooms", "/gallery"],
};

export function getRelatedPages(currentPath) {
  return (map[currentPath] || []).map((p) => pages[p]).filter(Boolean);
}
