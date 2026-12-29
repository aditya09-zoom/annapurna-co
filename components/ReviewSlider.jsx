"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight, FaStar } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { reviews } from "@/data/reviews";
import { site } from "@/config/site";
import SectionHeading from "./SectionHeading";

const Stars = ({ n }) => (
  <div className="flex gap-0.5 text-gold" role="img" aria-label={`${n} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => <FaStar key={i} className={i < n ? "" : "opacity-25"} />)}
  </div>
);

export default function ReviewSlider() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { value, count } = site.googleRating;

  const scroll = (dir) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };

  const scrollTo = (idx) => {
    const el = ref.current;
    if (!el || !el.children[idx]) return;
    el.children[idx].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el || !reviews.length) return;
    const onScroll = () => {
      const card = el.firstElementChild;
      if (!card) return;
      const step = card.clientWidth + 16;
      setActive(Math.min(reviews.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="section-y" aria-labelledby="reviews-heading">
      <div className="container-x">
        <SectionHeading id="reviews-heading" title="Guest Reviews" intro="What guests share on Google about their stay at Annapurna Palace." />

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2 font-semibold text-navy shadow-card">
            <FcGoogle className="text-lg" aria-hidden />
            <span>{value} / 5</span>
            <Stars n={Math.round(value)} />
            <span className="font-normal text-ink-soft">({count} Google reviews)</span>
          </span>
        </div>

        {reviews.length > 0 ? (
          <div className="relative md:px-6">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous reviews"
              className="absolute left-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-ocean hover:text-white md:grid">
              <FaChevronLeft aria-hidden />
            </button>
            <div ref={ref} tabIndex={0} aria-label="Guest reviews slider" className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 py-3 md:mx-0 md:px-0">
              {reviews.map((r, i) => (
                <figure key={`${r.name}-${i}`} className="card beam flex w-[85%] shrink-0 snap-center flex-col justify-between p-6 sm:w-[47%] lg:w-[32%]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Stars n={r.rating} />
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                        {r.source === "Tripadvisor" ? (
                          <FaStar className="text-emerald-600" aria-hidden />
                        ) : (
                          <FcGoogle className="text-sm" aria-hidden />
                        )}
                        {r.source || "Google"}
                      </span>
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-ink-soft">&ldquo;{r.text}&rdquo;</blockquote>
                  </div>
                  <figcaption className="mt-5 border-t border-navy/10 pt-3 text-sm font-semibold text-navy">
                    {r.name}
                    {r.date && <span className="block text-xs font-normal text-ink-soft">{r.date}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            <button type="button" onClick={() => scroll(1)} aria-label="Next reviews"
              className="absolute right-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-card transition hover:bg-ocean hover:text-white md:grid">
              <FaChevronRight aria-hidden />
            </button>
            <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Review slides">
              {reviews.map((r, i) => (
                <button key={`${r.name}-dot-${i}`} type="button" role="tab" aria-selected={active === i} aria-label={`Review ${i + 1}`}
                  onClick={() => scrollTo(i)} className={`h-2 rounded-full transition-all ${active === i ? "w-6 bg-ocean" : "w-2 bg-navy/25 hover:bg-navy/50"}`} />
              ))}
            </div>
          </div>
        ) : (
          <div className="card beam mx-auto max-w-xl p-8 text-center">
            <p className="font-display text-5xl font-semibold text-navy">{value}<span className="text-xl text-ink-soft"> / 5</span></p>
            <div className="mt-2 flex justify-center"><Stars n={Math.round(value)} /></div>
            <p className="mt-3 text-ink-soft">Based on {count} Google reviews. Guests mention the sea-facing location, food and polite staff, as well as areas where we keep improving.</p>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">Read Reviews on Google</a>
          </div>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View All on Google</a>
          <Link href="/contact#enquiry" className="btn btn-primary">Plan Your Stay</Link>
        </div>
      </div>
    </section>
  );
}
