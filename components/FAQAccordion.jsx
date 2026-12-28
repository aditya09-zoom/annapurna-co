"use client";
import { useId, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

export default function FAQAccordion({ faqs, title = "Frequently Asked Questions", intro, schema = false }) {
  const [openIdx, setOpenIdx] = useState(0);
  const uid = useId();
  const jsonLd = schema
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <section className="section-y bg-white" aria-labelledby={`${uid}-h`}>
      <div className="container-x max-w-3xl">
        <SectionHeading id={`${uid}-h`} title={title} intro={intro} />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div key={f.q} className="beam rounded-2xl border border-navy/10 bg-bg shadow-card">
                <h3 className="!font-sans">
                  <button type="button" aria-expanded={open} aria-controls={`${uid}-p${i}`} id={`${uid}-b${i}`}
                    onClick={() => setOpenIdx(open ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold text-navy md:text-lg">
                    <span>{f.q}</span>
                    <FaChevronDown className={`shrink-0 text-ocean transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                </h3>
                <div id={`${uid}-p${i}`} role="region" aria-labelledby={`${uid}-b${i}`} className="faq-body" data-open={open}>
                  <div><p className="px-5 pb-5 leading-relaxed text-ink-soft">{f.a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
    </section>
  );
}
