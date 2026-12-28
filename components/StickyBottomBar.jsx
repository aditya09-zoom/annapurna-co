import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp, FaRegCalendarCheck } from "react-icons/fa";
import { phoneLink, whatsappLink } from "@/config/site";

export default function StickyBottomBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-navy/15 bg-white/95 p-1.5 shadow-[0_10px_30px_-8px_rgba(0,56,112,0.35)] backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-3 gap-1.5">
        <a
          href={phoneLink}
          className="btn !min-h-11 !rounded-xl bg-navy !px-2 !py-2 !text-xs font-semibold text-white shadow-none"
        >
          <FaPhoneAlt aria-hidden />
          <span>Call</span>
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn !min-h-11 !rounded-xl bg-[#25D366] !px-2 !py-2 !text-xs font-semibold text-white shadow-none"
        >
          <FaWhatsapp className="text-sm" aria-hidden />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact#enquiry"
          className="btn btn-primary !min-h-11 !rounded-xl !px-2 !py-2 !text-xs font-semibold shadow-none"
        >
          <FaRegCalendarCheck aria-hidden />
          <span>Book Now</span>
        </Link>
      </div>
    </nav>
  );
}
