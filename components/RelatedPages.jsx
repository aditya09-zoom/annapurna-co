import Link from "next/link";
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
            <Link key={p.href} href={p.href} className="card beam block p-6 text-center md:text-left">
              <h3 className="text-lg font-semibold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.summary}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-ocean">Visit page &rarr;</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
