import { directionsTo } from "@/config/site";

// Distances are deliberately not hard-coded: Google Maps calculates the live route from the hotel.
export const attractions = [
  { name: "Puri Golden Beach", image: "/images/attractions/puri-golden-beach.webp", alt: "Golden sand beach in Puri (representative AI-generated image)", lat: 19.7967, lng: 85.8225, text: "A wide, Blue Flag certified sandy beach in Puri known for peaceful sunrise walks, cool sea breeze, and designated lifeguard-monitored swimming zones." },
  { name: "Shree Jagannath Temple", image: "/images/attractions/jagannath-temple.webp", alt: "Kalinga-style temple spire (representative AI-generated image)", lat: 19.8048, lng: 85.8180, text: "The iconic 12th-century temple and one of India's four Char Dham pilgrimage sites, famed for its Kalinga architecture and Mahaprasad. Entry to the main temple is open to Hindus." },
  { name: "Swargadwar Beach", image: "/images/attractions/swargadwar-beach.webp", alt: "Swargadwar beach at dusk (representative AI-generated image)", lat: 19.7935, lng: 85.8225, text: "The lively central shoreline along Sea Beach Road, popular in the evenings for coastal strolls, local snacks, and beachside markets near the hotel." },
  { name: "Konark Sun Temple", image: "/images/attractions/konark-sun-temple.webp", alt: "Konark-style stone temple ruins (representative AI-generated image)", lat: 19.8876, lng: 86.0945, text: "A 13th-century UNESCO World Heritage Site sculpted as a monumental stone chariot. Easily planned as a half-day coastal drive from Puri along the Marine Drive." },
].map((a) => ({ ...a, directions: directionsTo(a.lat, a.lng) }));
