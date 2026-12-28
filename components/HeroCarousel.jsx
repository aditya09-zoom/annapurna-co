"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { heroSlides } from "@/data/hero";
import WaveDivider from "./WaveDivider";

function Slide({ slide, index, active }) {
  const common = { alt: slide.alt, sizes: "100vw", quality: 80 };
  const eager = index === 0;
  const { props: d } = getImageProps({ ...common, src: slide.desktop, width: 1920, height: 1290, priority: eager });
  const { props: m } = getImageProps({ ...common, src: slide.mobile, width: 960, height: 1290, priority: eager });
  const { srcSet: dSet, ...rest } = d;
  return (
    <div className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${active ? "opacity-100" : "opacity-0"}`} aria-hidden={!active}>
      <picture className="block h-full w-full">
        <source media="(min-width: 868px)" srcSet={dSet} />
        <source media="(max-width: 867px)" srcSet={m.srcSet} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...rest} alt={active ? slide.alt : ""} className={`h-full w-full  ${index === 0 ? "object-[50%_22%]" : "object-center"} ${active ? "hero-fade" : ""}`} />
      </picture>
    </div>
  );
}

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touch = useRef(null);
  const n = heroSlides.length;
  const go = useCallback((k) => setI((k + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5500);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section aria-roledescription="carousel" aria-label="Annapurna Palace photo gallery" className="relative bg-navy"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        touch.current = null;
      }}>
      <div className="relative aspect-[3/4] max-h-[80svh] w-full overflow-hidden sm:aspect-[4/3] md:aspect-[16/9] md:max-h-[86vh]">
        {heroSlides.map((s, k) => <Slide key={s.desktop} slide={s} index={k} active={k === i} />)}

        {/* subtle border beam frame */}
        <div className="beam beam-hero pointer-events-none absolute inset-2.5 z-10 rounded-2xl md:inset-4 md:rounded-3xl" aria-hidden />

        <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide"
          className="absolute left-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy shadow-md transition hover:bg-white md:left-7 md:h-12 md:w-12">
          <FaChevronLeft aria-hidden />
        </button>
        <button type="button" onClick={() => go(i + 1)} aria-label="Next slide"
          className="absolute right-3 top-1/2 z-20 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-navy shadow-md transition hover:bg-white md:right-7 md:h-12 md:w-12">
          <FaChevronRight aria-hidden />
        </button>

        <div className="absolute inset-x-0 bottom-10 z-20 flex justify-center gap-2 md:bottom-16" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, k) => (
            <button key={s.desktop} type="button" role="tab" aria-selected={k === i} aria-label={`Slide ${k + 1}`} onClick={() => go(k)}
              className={`h-2 rounded-full transition-all duration-300 ${k === i ? "w-7 bg-white" : "w-2 bg-white/55 hover:bg-white/80"}`} />
          ))}
        </div>
        <WaveDivider className="absolute inset-x-0 bottom-[-1px] z-10" />
      </div>
    </section>
  );
}
