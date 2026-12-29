import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { getRelatedPages } from "@/lib/seo/internalLinks";

export default function RelatedPages({ currentPath }) {
  const items = getRelatedPages(currentPath);
  if (!items.length) return null;
  return (
    <section className="section-y" aria-labelledby="explore-more-h">
      <div className="container-x max-w-5xl">
        <SectionHeading id="explore-more-h" title="Explore More" intro="Continue planning your stay at Annapurna Palace, Puri." />
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((p) => (
            <Link key={p.href} href={p.href} className="card beam group flex flex-col overflow-hidden text-center md:text-left">
              {p.image && (
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:768px) 31vw, 94vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-navy transition-colors group-hover:text-ocean">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.summary}</p>
                <span className="mt-auto pt-4 inline-block text-sm font-semibold text-ocean">Visit page &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
