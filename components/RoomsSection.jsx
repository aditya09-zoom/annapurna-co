import Link from "next/link";
import RoomCard from "./RoomCard";
import SectionHeading from "./SectionHeading";
import { imageDisclaimer } from "@/data/rooms";

export default function RoomsSection({ items, heading = "Our Rooms", intro = "Air-conditioned double-bed rooms. Contact us for current availability.", showViewAll = true, priorityFirst = false }) {
  return (
    <section className="section-y" aria-labelledby="rooms-h">
      <div className="container-x">
        <SectionHeading id="rooms-h" title={heading} intro={intro} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => <div key={r.slug} id={r.slug} className="scroll-mt-28"><RoomCard room={r} priority={priorityFirst && i < 3} /></div>)}
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ink-soft">{imageDisclaimer}</p>
        {showViewAll && <div className="mt-8 text-center"><Link href="/rooms" className="btn btn-primary">View All Rooms</Link></div>}
      </div>
    </section>
  );
}
