/**
 * Central SEO keyword mapping (proposed targets — no search volumes or rankings invented).
 * Each indexable page owns one distinct primary topic/intent to prevent cannibalization.
 */
export const keywordMap = {
  "/": {
    primary: "Hotel in Puri",
    secondary: ["Best Hotel in Puri", "Affordable Hotel in Puri", "Hotel Near Golden Beach Puri", "Hotel on New Marine Drive Puri", "Hotels in Puri Odisha"],
    intent: "Local / Commercial",
    audience: "Families, pilgrims, and leisure travellers looking for a stay in Puri",
    entities: ["Annapurna Palace", "Puri", "Odisha", "New Marine Drive Road", "Golden Beach", "Jagannath Temple"],
    linksTo: ["/rooms", "/room-prices", "/about", "/contact", "/blog"],
  },
  "/about": {
    primary: "Accommodation in Puri",
    secondary: ["Family Hotel in Puri", "Hotels in Puri Odisha", "Hotel for Family Stay in Puri", "Hotel Near Swargadwar", "Hotel Near Puri Lighthouse"],
    intent: "Navigational / Informational",
    audience: "Travellers evaluating the hotel's location, approach, and surroundings",
    entities: ["Annapurna Palace", "Swargadwar", "New Marine Drive Road", "Puri Lighthouse", "Puri Odisha"],
    linksTo: ["/rooms", "/room-prices", "/contact", "/blog/complete-travel-guide-to-puri"],
  },
  "/rooms": {
    primary: "Rooms in Puri",
    secondary: ["AC Rooms in Puri", "Double Bed Room in Puri", "Sea Facing Hotel in Puri", "Sea View Rooms in Puri", "Affordable Rooms Near Puri Beach"],
    intent: "Commercial investigation",
    audience: "Guests comparing AC double-bed room categories and views before enquiring",
    entities: ["AC Double Bed Sea Facing", "AC Double Bed Side Sea Facing", "AC Double Bed Back Side"],
    linksTo: ["/room-prices", "/contact", "/about"],
  },
  "/room-prices": {
    primary: "Affordable Hotel in Puri",
    secondary: ["Budget Hotel in Puri", "Hotel Booking in Puri Odisha", "Annapurna Palace Puri room price", "hotel room price in Puri", "sea facing room price in Puri"],
    intent: "Transactional / Commercial",
    audience: "Guests checking indicative per-night room tariffs before booking",
    entities: ["Room Tariff", "INR", "Sea Facing ₹4,000", "Side Sea Facing ₹3,000", "Back Side ₹2,000"],
    linksTo: ["/rooms", "/contact", "/blog/how-to-choose-affordable-accommodation-in-puri"],
  },
  "/blog": {
    primary: "Puri travel guide",
    secondary: ["places to visit in Puri", "where to stay in Puri", "Puri beach accommodation", "best place to stay in Puri"],
    intent: "Informational",
    audience: "Travellers planning a trip to Puri, Odisha",
    entities: ["Puri", "Golden Beach", "Shree Jagannath Temple", "Konark Sun Temple", "Chilika Lake"],
    linksTo: ["/rooms", "/room-prices", "/contact", "/blog/where-to-stay-in-puri-hotel-guide"],
  },
  "/contact": {
    primary: "Hotel in New Marine Drive Puri",
    secondary: ["Hotel Near Puri Sea Beach", "Hotel Near Golden Beach Puri", "Hotel Near Swargadwar Beach", "Hotel in Baliapanda Puri"],
    intent: "Transactional / Navigational",
    audience: "Guests ready to check availability, call, WhatsApp, or get directions",
    entities: ["New Marine Drive Road Puri 752001", "+91 99371 59373", "Google Maps"],
    linksTo: ["/room-prices", "/rooms", "/about"],
  },
};
