import Image from "next/image";
import { FaBed, FaMapMarkerAlt, FaUsers, FaHandsHelping, FaBroom, FaRegCalendarCheck } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: FaBed,
    image: "/images/why/why-1.webp",
    alt: "Clean hotel double bed with navy runner and sky-blue cushions",
    title: "Comfortable Accommodation",
    text: "Air-conditioned double-bed rooms across Sea Facing, Side Sea Facing, and Back Side categories so you can rest well after a day by the beach or at the temple.",
  },
  {
    icon: FaMapMarkerAlt,
    image: "/images/why/why-2.webp",
    alt: "Coastal palm-lined road beside ocean waves and sandy beach",
    title: "Convenient Location",
    text: "Located on New Marine Drive Road in the Swargadwar–sea beach area of Puri, keeping Puri Sea Beach, Golden Beach, and town routes easily reachable.",
  },
  {
    icon: FaUsers,
    image: "/images/why/why-3.webp",
    alt: "Bright family hotel seating corner overlooking the sea",
    title: "Family-Friendly Stay",
    text: "Ideal for families, couples, and pilgrimage groups visiting Puri. Share your group size when enquiring so our team can suggest the most suitable room arrangement.",
  },
  {
    icon: FaHandsHelping,
    image: "/images/why/why-4.webp",
    alt: "Welcoming hotel reception desk with brass service bell and fresh flowers",
    title: "Guest Hospitality",
    text: "Polite, approachable staff ready to assist with check-in, local travel guidance, and practical tips for visiting Puri's beaches and temples.",
  },
  {
    icon: FaBroom,
    image: "/images/why/why-5.webp",
    alt: "Freshly folded white towels and tea tray on a guest-ready bed",
    title: "Clean Rooms, Always Improving",
    text: "We focus on keeping rooms neat and guest-ready for every arrival, and we actively listen to guest feedback to keep improving your stay.",
  },
  {
    icon: FaRegCalendarCheck,
    image: "/images/why/why-6.webp",
    alt: "Minimalist desk calendar and navy-and-gold hotel keycard for easy booking",
    title: "Easy Booking Assistance",
    text: "No complicated portals—call us, message on WhatsApp, or send your dates through our enquiry form to confirm availability and current tariffs directly.",
  },
];

export default function WhyChoose() {
  return (
    <section className="section-y bg-white" aria-labelledby="why-h">
      <div className="container-x">
        <SectionHeading id="why-h" title="Why Choose Us" intro="Simple, honest hospitality in the heart of Puri." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, image, alt, title, text }) => (
            <article key={title} className="card beam flex h-full flex-col overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
                <Image src={image} alt={alt} fill sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw" className="object-cover transition duration-500 hover:scale-105" />
                <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-lg text-ocean shadow-md" aria-hidden>
                  <Icon />
                </span>
              </div>
              <div className="flex-1 p-6 text-center">
                <h3 className="text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
