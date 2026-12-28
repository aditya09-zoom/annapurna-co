"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaCheckCircle, FaChevronDown } from "react-icons/fa";

export default function RoomCard({ room, priority = false }) {
  const [open, setOpen] = useState(false);
  const panelId = `details-${room.slug}`;
  return (
    <article className="card beam flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
        <Image src={room.image} alt={room.alt} fill priority={priority} sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw" className="object-cover transition duration-500 hover:scale-105" />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[0.7rem] font-semibold ${room.realPhoto ? "bg-gold text-navy" : "bg-white/90 text-navy"}`}>
          {room.realPhoto ? "Google Maps photo" : "Representative image"}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold leading-snug md:text-xl">{room.name}</h3>
        <p className="mt-1 text-sm font-semibold text-ocean">View: {room.view}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{room.description}</p>
        <ul className="mt-4 space-y-1.5 text-sm text-navy">
          {room.facilities.map((f) => <li key={f} className="flex items-center gap-2"><FaCheckCircle className="text-ocean" aria-hidden />{f}</li>)}
        </ul>

        <div id={panelId} className="faq-body" data-open={open}>
          <div>
            <p className="mt-4 rounded-xl bg-bg p-3 text-xs leading-relaxed text-ink-soft">
              Category: {room.name}. Other facilities, room size, capacity and taxes are confirmed directly by the hotel &mdash; please enquire. {room.realPhoto ? "Photograph from the Annapurna Palace Google Business Profile." : "Photo is a representative AI-generated image."}
            </p>
          </div>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
          <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)} className="btn btn-outline btn-sm">
            {open ? "Hide Details" : "View Details"} <FaChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
          </button>
          <Link href={`/contact?room=${room.slug}#enquiry`} className="btn btn-primary btn-sm">Enquire Now</Link>
        </div>
      </div>
    </article>
  );
}
