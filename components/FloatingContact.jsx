import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { phoneLink, whatsappLink, site } from "@/config/site";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 md:flex">
      {site.whatsappNumber && (
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
          className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:scale-110 md:h-14 md:w-14 md:text-3xl">
          <FaWhatsapp />
        </a>
      )}
      <a href={phoneLink} aria-label="Call Annapurna Palace"
        className="grid h-12 w-12 place-items-center rounded-full bg-ocean text-xl text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:scale-110 md:h-14 md:w-14 md:text-2xl">
        <FaPhoneAlt />
      </a>
    </div>
  );
}
