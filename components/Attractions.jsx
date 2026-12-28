import Image from "next/image";
import Link from "next/link";
import SectionHeading from "./SectionHeading";
import { attractions } from "@/data/attractions";
import { site } from "@/config/site";

export default function Attractions() {
  return (
    <section className="section-y" aria-labelledby="attr-h">
      <div className="container-x">
        <SectionHeading id="attr-h" title="Nearby Attractions" intro="Puri's best-known places, around the hotel. Use the live directions for current distance and travel time." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {attractions.map((a) => (
            <article key={a.name} className="card beam flex flex-col overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.25rem]">
                <Image src={a.image} alt={a.alt} fill sizes="(min-width:1024px) 23vw, (min-width:640px) 48vw, 94vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.text}</p>
                <a href={a.directions} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-ocean hover:underline">Get directions &rarr;</a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Directions to Annapurna Palace</a>
        </div>
      </div>
    </section>
  );
}
