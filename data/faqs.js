import { site } from "@/config/site";

const check = `Check-in is ${site.checkIn} and check-out is ${site.checkOut}, as listed on our Google Business Profile.`;

export const homeFaqs = [
  { q: "Where is Annapurna Palace located in Puri?", a: `Annapurna Palace is on ${site.address.full}, in the Swargadwar–sea beach area of Puri. Use the Get Directions button on our Contact page for live navigation.` },
  { q: "What are the check-in and check-out times?", a: `${check} If you expect to arrive early or late, let us know in advance.` },
  { q: "How can I book a room?", a: "Send an enquiry through our contact form, call us or message us on WhatsApp with your dates and number of guests. Our team will confirm availability." },
  { q: "Is Annapurna Palace close to the beach and Jagannath Temple?", a: "Yes, it is in the central coastal part of Puri. Exact travel times depend on traffic and festival crowds, so check Google Maps directions for your travel day." },
  { q: "Is the hotel suitable for families?", a: "Many guests visit Puri with family. Please tell us your group size when you enquire so we can suggest a suitable room arrangement." },
  { q: "Do you share room rates online?", a: "Rates vary by season and room type, so we confirm them directly when you enquire. Contact us for the latest price for your dates." },
];

export const aboutFaqs = [
  { q: "What is Annapurna Palace?", a: "Annapurna Palace is a hotel on New Marine Drive Road in Puri, Odisha, offering accommodation to pilgrims, families and leisure travellers." },
  { q: "Who is the hotel best suited for?", a: "Travellers who want a convenient stay in central Puri – near the sea and a short trip from the Jagannath Temple – including families and groups." },
  { q: "How can I check the hotel's location?", a: "Our exact Google Maps location is on the Contact page together with a Get Directions button." },
  { q: "Can I ask about facilities before booking?", a: "Of course. Call or message us on WhatsApp and we will confirm the facilities available for your dates." },
  { q: "Where can I read guest reviews?", a: "Guest reviews are published on our Google Business Profile. Please read them to see recent experiences before you book." },
];

export const roomsFaqs = [
  { q: "What types of rooms are available?", a: "We currently list three AC double-bed categories: Sea Facing, Side Sea Facing and Back Side. Availability depends on your dates, so please enquire." },
  { q: "Are the 12 room cards 12 different room types?", a: "No. The cards show different representative photographs within the same three categories. They are not separate room types or room counts." },
  { q: "Are the room photos on this page real?", a: "The photographs here are AI-generated representations and are not images of actual rooms. Ask us on WhatsApp for current room photos." },
  { q: "Can I request an extra bed?", a: "Please ask when you enquire – availability depends on the room and date." },
  { q: "What are the check-in and check-out times?", a: check },
];

export const blogFaqs = [
  { q: "What will I find on the Annapurna Palace blog?", a: "Practical Puri travel guides: places to visit, the best time to travel, temple etiquette and tips for planning a comfortable family stay." },
  { q: "Are the travel tips up to date?", a: "We update guides when we can, but timings, entry rules and festival dates change. Always confirm current details with official sources before you travel." },
  { q: "Can I ask for help planning my trip?", a: "Yes. Message us on WhatsApp or use the contact form and we will share what we know about the area." },
  { q: "Does the blog recommend where to stay?", a: "Our articles are written for travellers, and where relevant link to our rooms page so you can enquire about a stay." },
];

export const contactFaqs = [
  { q: "What is the fastest way to reach Annapurna Palace?", a: `Call ${site.phoneDisplay} or message us on WhatsApp using the floating buttons. The enquiry form is best when you want to share dates and guest numbers.` },
  { q: "What details should I include in my enquiry?", a: "Your name, phone number, check-in and check-out dates, number of guests and any special requests." },
  { q: "How do I get to the hotel?", a: `Use the Get Directions button on this page – it opens Google Maps with the hotel at ${site.address.full}.` },
  { q: "Is the enquiry form a confirmed booking?", a: "No. The form opens WhatsApp with your enquiry pre-filled for us. A booking is only confirmed after our team replies to you." },
  { q: "What are the check-in and check-out times?", a: check },
];

export const priceFaqs = [
  { q: 'What is the room tariff at Annapurna Palace?', a: 'Indicative rates are Rs 4,000 per night for AC Double Bed Sea Facing, Rs 3,000 for Side Sea Facing and Rs 2,000 for Back Side. Please confirm the latest tariff with the hotel.' },
  { q: 'Do prices change during peak season?', a: 'They may. Rates can vary during peak seasons, holidays and special occasions, so contact us for the latest tariff for your dates.' },
  { q: 'Are taxes included in the price?', a: 'Please confirm taxes and any additional charges with the hotel before booking.' },
  { q: 'How can I confirm availability?', a: 'Call us, message us on WhatsApp or send an enquiry. Availability is subject to confirmation by the hotel.' },
  { q: 'Which room category should I choose?', a: 'Sea Facing is our premium category, Side Sea Facing is a mid-range option and Back Side is the most economical. All three are AC double-bed rooms.' },
];
