"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaPhoneAlt, FaWhatsapp, FaTimes, FaRegCalendarAlt } from "react-icons/fa";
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
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-navy/10 bg-white/95 shadow-[0_6px_24px_-12px_rgba(0,56,112,0.25)] backdrop-blur-md"
          : "border-white/25 bg-navy/40 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:h-20 lg:px-8">
        <Link
          href="/"
          aria-label={`${site.name} – home`}
          className={`shrink-0 rounded-xl px-2.5 py-1 transition ${
            scrolled ? "bg-transparent" : "bg-white/95 shadow-sm hover:bg-white"
          }`}
        >
          <Image src="/images/logo/logo.webp" alt={`${site.name} logo`} width={1312} height={769} priority className="h-9 w-auto md:h-11" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center justify-center gap-2 lg:flex xl:gap-3">
          {navLinks.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-all duration-200 xl:text-xs xl:tracking-[0.14em] ${
                  active
                    ? scrolled
                      ? "beam border-b-2 border-gold bg-[#fbf7e8] font-semibold text-navy shadow-sm"
                      : "beam border-b-2 border-gold bg-white/18 font-semibold text-white backdrop-blur-sm"
                    : scrolled
                      ? "text-navy hover:bg-bg hover:text-ocean"
                      : "text-white hover:bg-white/10 hover:text-gold"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/contact#enquiry"
            className={`btn beam hidden !min-h-0 !px-5 !py-3 text-xs uppercase tracking-[0.14em] whitespace-nowrap lg:inline-flex ${
              scrolled ? "btn-primary" : "btn-gold"
            }`}
          >
            <FaRegCalendarAlt className="h-3.5 w-3.5" aria-hidden />
            <span>Book Now</span>
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((o) => !o)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200 active:scale-95 lg:hidden cursor-pointer ${
              open
                ? "border-gold bg-ocean text-white shadow-md"
                : scrolled
                  ? "border-gold/50 bg-navy text-white hover:bg-ocean"
                  : "border-white/35 bg-navy/50 text-white hover:bg-navy/75"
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
