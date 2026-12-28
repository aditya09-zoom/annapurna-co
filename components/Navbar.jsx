"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp, FaTimes } from "react-icons/fa";
import { navLinks } from "@/config/navigation";
import { site, phoneLink, whatsappLink } from "@/config/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`sticky top-0 z-50 border-b border-navy/10 transition-all duration-300 ${scrolled ? "bg-white/95 shadow-[0_6px_24px_-12px_rgba(0,56,112,0.3)] backdrop-blur" : "bg-white"}`}>
      <div className="container-x flex h-16 items-center justify-between gap-3 md:h-20">
        <Link href="/" aria-label={`${site.name} – home`} className="shrink-0">
          <Image src="/images/logo/logo.webp" alt={`${site.name} logo`} width={1312} height={769} priority className="h-11 w-auto md:h-14" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative whitespace-nowrap py-1 text-[0.95rem] font-semibold transition-colors hover:text-ocean after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-gold after:transition-all ${isActive(l.href) ? "text-ocean after:w-full" : "text-navy after:w-0 hover:after:w-full"}`}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href="/contact#enquiry" className="btn btn-primary hidden lg:inline-flex">Book Now</Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((o) => !o)}
            className={`grid h-11 w-11 place-items-center rounded-xl border transition-all duration-300 lg:hidden ${
              open
                ? "border-gold bg-ocean text-white shadow-md"
                : "border-gold/50 bg-navy text-white shadow-sm hover:bg-ocean"
            }`}
          >
            <span className="flex w-5 flex-col items-center justify-center gap-1.5" aria-hidden="true">
              <span className={`block h-0.5 w-5 rounded-full bg-white transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 rounded-full bg-gold transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`block h-0.5 w-5 rounded-full bg-white transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 top-16 z-40 lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-navy/60 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} />
        <aside id="mobile-drawer" className={`absolute right-0 top-0 flex h-[calc(100dvh-4rem)] w-[84%] max-w-sm flex-col bg-bg shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
          {/* Branded Navy & Gold drawer header */}
          <div className="flex items-center justify-between border-b-2 border-gold bg-navy px-5 py-4 text-white">
            <div>
              <p className="font-display text-lg font-semibold text-white">{site.name}</p>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">Stay &middot; Relax &middot; Explore</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              aria-label="Close menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/20 text-white transition hover:border-gold hover:text-gold"
            >
              <FaTimes />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-4">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-lg transition-all ${
                    active
                      ? "border-l-4 border-gold bg-navy text-white shadow-sm"
                      : "bg-white text-navy hover:bg-sky/20 hover:text-ocean"
                  }`}
                >
                  <span>{l.label}</span>
                  <span className={`h-2 w-2 rounded-full ${active ? "bg-gold" : "bg-sky"}`} aria-hidden />
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-navy/10 bg-white p-4">
            <Link href="/contact#enquiry" tabIndex={open ? 0 : -1} className="btn btn-primary w-full">Book Now</Link>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a href={phoneLink} tabIndex={open ? 0 : -1} className="btn btn-outline btn-sm"><FaPhoneAlt aria-hidden /> Call</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="btn btn-sm bg-[#25D366] text-white"><FaWhatsapp aria-hidden /> WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}
