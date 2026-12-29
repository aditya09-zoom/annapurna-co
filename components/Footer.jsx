import Link from "next/link";
import Image from "next/image";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaEnvelope } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { site, whatsappLink, phoneLink } from "@/config/site";
import { navLinks } from "@/config/navigation";
import GoogleMap from "./GoogleMap";

const featuredRoomLinks = [
  { label: "AC Double Bed – Sea Facing", href: "/rooms/sea-facing-01" },
  { label: "Window View of Puri Sea Beach", href: "/rooms/sea-facing-05" },
  { label: "Deluxe AC Double Room", href: "/rooms/sea-facing-06" },
  { label: "Breezy AC Guest Room", href: "/rooms/side-sea-05" },
  { label: "Family Room with Lounge Sofa", href: "/rooms/side-sea-07" },
  { label: "AC Room & Vanity Area", href: "/rooms/back-side-05" },
];

export default function Footer() {
  return (
    <footer className="bg-navy pb-24 text-white md:pb-0">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
        <div className="text-center md:text-left">
          <Link href="/" aria-label={`${site.name} home`} className="inline-block rounded-xl bg-white p-3">
            <Image src="/images/logo/logo.webp" alt={`${site.name} logo`} width={1312} height={769} className="h-14 w-auto" />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/75">{site.shortIntro}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href={site.social.facebook || "https://www.facebook.com/search/top?q=Annapurna%20Palace%20Puri"} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-[#1877F2] text-lg text-white ring-2 ring-white/20 shadow-md transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110"><FaFacebookF aria-hidden /></a>
            <a href={site.social.instagram || "https://www.instagram.com/explore/tags/annapurnapalacepuri/"} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-lg text-white ring-2 ring-white/20 shadow-md transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110"><FaInstagram aria-hidden /></a>
           
            <a href={phoneLink} aria-label="Call us" className="grid h-11 w-11 place-items-center rounded-full bg-ocean text-lg text-white ring-2 ring-white/20 shadow-md transition duration-300 hover:-translate-y-0.5 hover:scale-110 hover:brightness-110"><FaPhoneAlt aria-hidden /></a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-2 lg:gap-8">
          <nav aria-label="Footer">
            <h2 className="font-display text-lg !text-white">Quick Links</h2>
            <span className="mt-2 block h-0.5 w-10 bg-gold" />
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {navLinks.map((l) => (
                <li key={l.href}><Link href={l.href} className="transition hover:text-gold">{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-lg !text-white">Room Pages</h2>
            <span className="mt-2 block h-0.5 w-10 bg-gold" />
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              {featuredRoomLinks.map((r) => (
                <li key={r.href}><Link href={r.href} className="transition hover:text-gold">{r.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-display text-lg !text-white">Explore Puri</h2>
            <span className="mt-2 block h-0.5 w-10 bg-gold" />
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li><Link href="/blog/best-places-to-visit-in-puri-odisha" className="transition hover:text-gold">Best Places to Visit in Puri</Link></li>
              <li><Link href="/blog/jagannath-temple-travel-guide" className="transition hover:text-gold">Jagannath Temple Guide</Link></li>
              <li><Link href="/blog/things-to-do-near-golden-beach-puri" className="transition hover:text-gold">Things to Do near Golden Beach</Link></li>
              <li><Link href="/blog/best-time-to-visit-puri" className="transition hover:text-gold">Best Time to Visit Puri</Link></li>
            </ul>
          </div>
        </div>

        <address className="not-italic md:col-span-2 lg:col-span-2">
          <h2 className="font-display text-lg !text-white">Contact</h2>
          <span className="mt-2 block h-0.5 w-10 bg-gold" />
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex gap-3">
              <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-gold">{site.address.full}</a>
            </li>
            <li className="flex gap-3"><FaPhoneAlt className="mt-1 shrink-0 text-gold" aria-hidden /><a href={phoneLink} className="transition hover:text-gold">{site.phoneDisplay}</a></li>
            {site.whatsappNumber && (
              <li className="flex gap-3"><FaWhatsapp className="mt-1 text-lg text-[#25D366]" aria-hidden /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#25D366]">Chat on WhatsApp</a></li>
            )}
            {site.email && (
              <li className="flex gap-3"><FaEnvelope className="mt-1 shrink-0 text-gold" aria-hidden /><a href={`mailto:${site.email}`} className="break-all transition hover:text-gold">{site.email}</a></li>
            )}
          </ul>
          <GoogleMap className="mt-5 !rounded-xl !border-white/15" heightClass="h-[220px] md:h-[240px]" />
          <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-gold hover:underline">
            Get Directions &rarr;
          </a>
        </address>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-white/60 md:flex-row">
          <p>&copy; {new Date().getFullYear()} {site.name}, Puri, Odisha. All rights reserved.</p>
          <p>
            Design And Developed By -{" "}
            <a href="https://www.zoomdigital.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-gold transition hover:underline">
              Zoom Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
