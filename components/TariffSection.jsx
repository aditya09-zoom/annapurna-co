import Link from "next/link";
import SectionHeading from "./SectionHeading";
import PriceCard from "./PriceCard";
import { tariffRooms, priceDisclaimer } from "@/data/rooms";

export default function TariffSection() {
  return (
    <section className="section-y bg-white" aria-labelledby="tariff-h">
      <div className="container-x">
        <SectionHeading id="tariff-h" title="Our Room Tariff" intro="Affordable AC rooms in Puri starting from ₹2,000 per night (indicative). Choose the right category for your stay." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tariffRooms.map((r) => <div key={r.slug} className="scroll-mt-28"><PriceCard room={r} compact /></div>)}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ink-soft">{priceDisclaimer}</p>
        <div className="mt-8 text-center"><Link href="/room-prices" className="btn btn-primary">View All Room Prices</Link></div>
      </div>
    </section>
  );
}
