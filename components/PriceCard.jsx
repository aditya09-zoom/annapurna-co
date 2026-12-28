import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { formatPrice, getCategory, enquiryMessage } from "@/data/rooms";
import { phoneLink, whatsappLink } from "@/config/site";

/** Pricing card. compact = homepage version (View Details + Enquire Now); full = /room-prices version. */
export default function PriceCard({ room, compact = false }) {
  const cat = getCategory(room.category);
  return (
    <article className="card beam flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
        <Image src={room.image} alt={room.alt} fill sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw" className="object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.7rem] font-bold text-navy">{cat.label}</span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold leading-snug md:text-xl">{cat.name}</h3>
        <p className="mt-3 font-display text-4xl font-semibold text-ocean">{formatPrice(cat.price)}<span className="font-sans text-sm font-normal text-ink-soft"> / night</span></p>
        <p className="text-xs text-ink-soft">Indicative price &middot; confirm with hotel</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{cat.description}</p>
        {!compact && (
          <ul className="mt-4 space-y-1.5 text-sm text-navy">
            <li className="flex items-center gap-2"><FaCheckCircle className="text-ocean" aria-hidden />View: {cat.view}</li>
            {room.facilities.map((f) => <li key={f} className="flex items-center gap-2"><FaCheckCircle className="text-ocean" aria-hidden />{f}</li>)}
          </ul>
        )}
        {compact ? (
          <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
            <Link href={`/room-prices#${cat.id}`} className="btn btn-outline btn-sm">View Details</Link>
            <Link href={`/contact?room=${room.slug}#enquiry`} className="btn btn-primary btn-sm">Enquire Now</Link>
          </div>
        ) : (
          <div className="mt-auto space-y-3 pt-6">
            <Link href={`/rooms#${room.slug}`} className="btn btn-outline btn-sm w-full">View Room Details</Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={phoneLink} className="btn btn-primary btn-sm"><FaPhoneAlt aria-hidden /> Call Now</a>
              <a href={whatsappLink(enquiryMessage(cat.name))} target="_blank" rel="noopener noreferrer" className="btn btn-sm bg-[#25D366] text-white hover:brightness-95"><FaWhatsapp aria-hidden /> WhatsApp</a>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
