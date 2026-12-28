/**
 * Central site / contact configuration. Update details here only.
 * Source: Google Maps listing "Annapurna Palace" (place id 0x3a19c50560606747:0x35ac5f93ad17c5f, /g/11j36x7kkb).
 * - Address, coordinates, check-in/out: read from the listing.
 * - Phone / WhatsApp: the listing shows no phone; number below was confirmed by the owner.
 */
const PHONE_E164 = "919937159373"; // WhatsApp-style number: country code + number, no plus

export const site = {
  name: "Annapurna Palace",
  legalLabel: "Annapurna Palace, Puri",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://annapurnapalace.co.in",
  tagline: "Stay · Relax · Explore",
  shortIntro:
    "A welcoming hotel on New Marine Drive Road in Puri, Odisha, close to the sea and the city's best-known sights. Stay, relax and explore.",
  description:
    "Annapurna Palace is a hotel on New Marine Drive Road, Puri, Odisha – a comfortable base for visiting Puri's beaches and the Jagannath Temple.",
  phoneE164: `+${PHONE_E164}`,
  phoneDisplay: "+91 99371 59373",
  whatsappNumber: PHONE_E164,
  whatsappMessage: "Hello Annapurna Palace, I would like to enquire about a stay in Puri.",
  email: "", // not publicly listed – leave blank until verified
  address: {
    street: "New Marine Drive Road",
    locality: "Puri",
    region: "Odisha",
    postalCode: "752001",
    country: "IN",
    full: "New Marine Drive Road, Puri, Odisha 752001",
  },
  plusCode: "QRV8+3H Puri, Odisha",
  geo: { lat: 19.7927495, lng: 85.816406 },
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  mapsUrl: "https://www.google.com/maps/place/Annapurna+Palace/@19.7927495,85.816406,819m/data=!4m6!3m5!1s0x3a19c50560606747:0x35ac5f93ad17c5f!8m2!3d19.7927495!4d85.816406!16s%2Fg%2F11j36x7kkb",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=19.7927495,85.816406",
  mapsEmbed: "https://maps.google.com/maps?q=Annapurna+Palace,+New+Marine+Drive+Rd,+Puri,+Odisha+752001&ll=19.7927495,85.816406&z=17&output=embed",
  // Google listing summary (read from the profile; shown as text only, never as review markup)
  googleRating: { value: 3.8, count: 254 },
  social: { facebook: "", instagram: "" }, // none publicly listed
};

export const phoneLink = `tel:${site.phoneE164}`;
export const whatsappLink = (msg = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
export const directionsTo = (lat, lng) =>
  `https://www.google.com/maps/dir/?api=1&origin=${site.geo.lat},${site.geo.lng}&destination=${lat},${lng}`;
