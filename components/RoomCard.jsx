import Link from "next/link";
import Image from "next/image";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function RoomCard({ room, priority = false }) {
  return (
    <article className="card beam flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
        <Image
          src={room.image}
          alt={room.alt}
          fill
          priority={priority}
          sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold ${
            room.realPhoto ? "bg-gold text-navy" : "bg-white/90 text-navy"
          }`}
        >
          {room.badge || (room.realPhoto ? "Google Maps photo" : "Representative image")}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold leading-snug md:text-xl">{room.title || room.name}</h3>
        <p className="mt-1 text-sm font-semibold text-ocean">View: {room.view}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{room.description}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-navy">
          {room.facilities.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <FaCheckCircle className="text-ocean" aria-hidden />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <Link href={`/rooms/${room.slug}`} className="btn btn-outline btn-sm">
            View Details <FaArrowRight className="text-xs" aria-hidden />
          </Link>
          <Link href={`/contact?room=${room.slug}#enquiry`} className="btn btn-primary btn-sm">
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}
