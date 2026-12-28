import { site } from "@/config/site";

export default function GoogleMap({ className = "", heightClass = "h-[320px] md:h-[400px]" }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-navy/10 shadow-card ${className}`}>
      <iframe
        title={`Pinned map location of ${site.name}, ${site.address.full}`}
        src={site.mapsEmbed}
        className={`w-full ${heightClass}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
