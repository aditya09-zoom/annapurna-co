"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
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
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${heroSlides.length}`}
      aria-hidden={!active}
      className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
        active ? "z-[1] opacity-100" : "pointer-events-none z-0 opacity-0"
      }`}
    >
      <div className={`absolute inset-0 ${active ? "hero-slide-zoom" : ""}`}>
        <picture className="block h-full w-full">
          <source media="(min-width: 868px)" srcSet={dSet} />
          <source media="(max-width: 867px)" srcSet={m.srcSet} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...rest}
            alt={active ? slide.alt : ""}
            className={`h-full w-full object-cover ${index === 0 ? "object-[50%_22%]" : "object-center"}`}
          />
        </picture>
      </div>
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
    <>
      <section
        aria-roledescription="carousel"
        aria-label="Annapurna Palace photo gallery"
        className="relative flex min-h-[92svh] flex-col items-center justify-center overflow-hidden bg-navy sm:min-h-[95svh] lg:min-h-[100svh] md:pb-16 md:pt-16"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current == null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
          touch.current = null;
        }}
      >
      <div className="absolute inset-0 overflow-hidden">
        {heroSlides.map((s, k) => <Slide key={s.desktop} slide={s} index={k} active={k === i} />)}
      </div>

      {/* Subtle border beam frame */}
      <div className="beam beam-hero pointer-events-none absolute inset-2.5 z-10 rounded-2xl md:inset-4 md:rounded-3xl" aria-hidden="true" />

      {/* Hero text & CTA overlay */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 py-12 text-center sm:px-8 lg:px-12">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-white drop-shadow-[0_2px_8px_rgba(0,56,112,0.9)] sm:text-sm">
          Welcome to Annapurna Palace
        </p>
        <p className="mx-auto max-w-3xl font-display text-3xl font-semibold leading-[1.12] text-white drop-shadow-[0_3px_14px_rgba(0,56,112,0.9)] sm:text-5xl lg:text-6xl">
          A Relaxing Escape &amp;{" "}
          <span className="block font-medium italic text-gold sm:inline">Comfortable Stay</span>
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-[0_2px_10px_rgba(0,56,112,0.95)] sm:text-lg lg:text-xl">
          Experience warm hospitality, clean AC double-bed rooms, and coastal calm on New Marine Drive Road, Puri.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/contact#enquiry" className="btn btn-gold">Book Your Stay</Link>
          <Link href="/rooms" className="btn btn-ghost-white">Explore Rooms</Link>
        </div>
      </div>

      <button
        type="button"
        onClick={() => go(i - 1)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy/55 text-white transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy md:flex lg:left-8 cursor-pointer"
      >
        <FaChevronLeft className="h-4 w-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => go(i + 1)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-navy/55 text-white transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-navy md:flex lg:right-8 cursor-pointer"
      >
        <FaChevronRight className="h-4 w-4" aria-hidden />
      </button>

      <div className="absolute inset-x-0 bottom-10 z-20 flex justify-center gap-2.5 md:bottom-16" role="tablist" aria-label="Choose slide">
        {heroSlides.map((s, k) => (
          <button
            key={s.desktop}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Slide ${k + 1}`}
            onClick={() => go(k)}
            className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 cursor-pointer ${
              k === i ? "w-8 bg-white/40" : "w-2.5 bg-white/45 hover:bg-white/80"
            }`}
          >
            {k === i && <span key={`prog-${i}`} className="hero-dot-progress absolute inset-0 rounded-full bg-gold" />}
          </button>
        ))}
      </div>

        <WaveDivider beam className="absolute inset-x-0 bottom-[-1px] z-20" />
      </section>

      <div className="pointer-events-none relative z-10 -mt-5 w-full overflow-hidden bg-transparent md:-mt-10" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-8 w-full md:h-16" focusable="false">
          <defs>
            <linearGradient id="wave-beam-grad-lower" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#80b8d0" />
              <stop offset="50%" stopColor="#e8a838" />
              <stop offset="100%" stopColor="#80b8d0" />
            </linearGradient>
          </defs>
          <path d="M0,48 C240,84 480,84 720,52 C960,20 1200,16 1440,44" fill="none" stroke="rgba(128, 184, 208, 0.3)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path
            d="M0,48 C240,84 480,84 720,52 C960,20 1200,16 1440,44"
            pathLength="100"
            fill="none"
            stroke="url(#wave-beam-grad-lower)"
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="wave-beam-stroke"
            style={{ animationDelay: "-2.25s" }}
          />
        </svg>
      </div>
    </>
  );
}
