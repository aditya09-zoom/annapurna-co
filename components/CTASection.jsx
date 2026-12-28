import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp, FaRegCalendarCheck, FaEnvelope } from "react-icons/fa";
import { site, phoneLink, whatsappLink } from "@/config/site";

export default function CTASection({
  title = "Your Comfortable Stay in Puri Awaits",
  text = "Planning a visit to Puri? Get in touch with our team to check availability and plan a relaxed, well-organised stay.",
  image = "/images/cta/cta-home.webp",
  bgPosition = "center",
}) {
  return (
    <section
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: bgPosition,
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Subtle solid translucent scrim (no gradient) for crisp text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-black/30" aria-hidden />

      <div className="container-x relative z-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.26em] text-white/90 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)]">
          Annapurna Palace &middot; Puri, Odisha
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl !text-white text-3xl font-semibold leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)] md:text-lg">
          {text}
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
          <Link href="/contact#enquiry" className="btn btn-gold shadow-lg">
            <FaRegCalendarCheck aria-hidden />
            <span>Book Your Stay</span>
          </Link>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-[#25D366] text-white shadow-lg hover:brightness-95"
          >
            <FaWhatsapp className="text-lg" aria-hidden />
            <span>WhatsApp</span>
          </a>
         
          <Link
            href="/contact"
            className="btn border border-white/65 bg-navy/60 text-white backdrop-blur-sm hover:bg-white hover:text-navy"
          >
            <FaEnvelope aria-hidden />
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
