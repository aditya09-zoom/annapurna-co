import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaBed, FaCheckCircle, FaClock, FaCompass, FaInfoCircle, FaMapMarkerAlt, FaTag, FaUmbrellaBeach } from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import RoomCard from "@/components/RoomCard";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { rooms, getRoom, formatPrice, priceDisclaimer } from "@/data/rooms";
import { roomsFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";
import { site } from "@/config/site";

export const dynamicParams = false;
export const generateStaticParams = () => rooms.map((r) => ({ slug: r.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  const title = room.title || room.name;
  return pageMeta({
    title: `${title} – Rooms at Annapurna Palace, Puri`,
    description: `${room.description} Book ${room.name} (${room.view}) at Annapurna Palace on New Marine Drive Road, Puri.`,
    path: `/rooms/${room.slug}`,
    image: room.image,
  });
}

export default async function RoomDetailPage({ params }) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const title = room.title || room.name;

  // Recommend 3 rooms: prioritize other categories first, then same category
  const others = rooms.filter((r) => r.slug !== room.slug);
  const diffCat = others.filter((r) => r.category !== room.category);
  const sameCat = others.filter((r) => r.category === room.category);
  const recommended = [...diffCat.slice(0, 2), ...sameCat.slice(0, 1), ...diffCat.slice(2)].slice(0, 3);

  return (
    <>
      <PageBanner
        image={room.image}
        mobileImage={room.image}
        alt={room.alt}
        title={title}
        intro={`${room.name} · View: ${room.view}`}
        crumbs={[
          { label: "Rooms", href: "/rooms" },
          { label: title },
        ]}
      />

      {/* Room Details (Left 8 cols) + Sticky Contact Form (Right 4 cols) */}
      <section className="section-y" aria-labelledby="room-overview-h">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Side: Multi-section Room Content */}
          <div className="space-y-8 lg:col-span-8">
            {/* Section 1: Room Overview & Specs */}
            <section className="card beam rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy/10 pb-5">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-ocean">
                    Room Overview &amp; Concept
                  </span>
                  <h2 id="room-overview-h" className="mt-1 text-2xl font-semibold text-navy sm:text-3xl">
                    {title}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-display text-3xl font-semibold text-ocean">
                    {formatPrice(room.price)}
                    <span className="font-sans text-sm font-normal text-ink-soft"> / night</span>
                  </p>
                  <p className="text-xs text-ink-soft">Indicative rate &middot; confirm with hotel</p>
                </div>
              </div>

              <p className="mt-5 leading-relaxed text-ink-soft">{room.description}</p>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Located at <strong className="text-navy">{site.address.full}</strong> in the Swargadwar–sea beach area
                of Puri, this room offers a peaceful base for families, couples, and pilgrims visiting Puri Sea Beach,
                Golden Beach, and the Shree Jagannath Temple.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-navy/10 pt-6 sm:grid-cols-3">
                <div>
                  <span className="block text-xs text-ink-soft">Category</span>
                  <span className="mt-0.5 block text-sm font-bold text-navy">{room.name}</span>
                </div>
                <div>
                  <span className="block text-xs text-ink-soft">Room View</span>
                  <span className="mt-0.5 block text-sm font-bold text-navy">{room.view}</span>
                </div>
                <div>
                  <span className="block text-xs text-ink-soft">Check-in</span>
                  <span className="mt-0.5 block text-sm font-bold text-navy">{site.checkIn}</span>
                </div>
                <div>
                  <span className="block text-xs text-ink-soft">Check-out</span>
                  <span className="mt-0.5 block text-sm font-bold text-navy">{site.checkOut}</span>
                </div>
                <div>
                  <span className="block text-xs text-ink-soft">Location</span>
                  <span className="mt-0.5 block text-sm font-bold text-navy">New Marine Drive Rd</span>
                </div>
                <div>
                  <span className="block text-xs text-ink-soft">Booking Status</span>
                  <span className="mt-0.5 block text-sm font-bold text-emerald-700">Direct Desk Open</span>
                </div>
              </div>
            </section>

            {/* Section 2: Comfort & Facilities */}
            <section className="card beam rounded-3xl p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-ocean">
                Comfort &amp; Facilities
              </span>
              <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-navy sm:text-3xl">
                <FaUmbrellaBeach className="text-xl text-ocean" aria-hidden /> Stay Experience &amp; Amenities
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                Designed for a calm and convenient stay in Puri, this {room.name} gives you a comfortable
                air-conditioned space to unwind after early-morning beach walks or temple darshan. Our front-desk team
                assists guests with arrival coordination, local travel guidance, and family room arrangements.
              </p>
              <ul className="mt-5 grid gap-3 border-t border-navy/10 pt-5 sm:grid-cols-2">
                {room.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm font-medium text-navy">
                    <FaCheckCircle className="shrink-0 text-ocean" aria-hidden />
                    {f}
                  </li>
                ))}
                <li className="flex items-center gap-2.5 text-sm font-medium text-navy">
                  <FaCheckCircle className="shrink-0 text-gold" aria-hidden />
                  Ideal for families, couples &amp; pilgrims
                </li>
                <li className="flex items-center gap-2.5 text-sm font-medium text-navy">
                  <FaCheckCircle className="shrink-0 text-gold" aria-hidden />
                  Extra bed available on prior request
                </li>
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-ink-soft">{priceDisclaimer}</p>
            </section>

            {/* Section 3: Nearby Puri Landmarks */}
            <section className="card beam rounded-3xl p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-ocean">
                Location &amp; Surroundings
              </span>
              <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-navy sm:text-3xl">
                <FaCompass className="text-xl text-ocean" aria-hidden /> Nearby Puri Landmarks
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
                <li className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                  <span><strong className="text-navy">Puri Sea Beach &amp; Golden Beach:</strong> Easy walking/short-drive access along New Marine Drive Road for sunrise and evening walks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                  <span><strong className="text-navy">Swargadwar Market &amp; Beach:</strong> Close to local dining, coastal markets, and transport points.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                  <span><strong className="text-navy">Shree Jagannath Temple:</strong> Convenient central base for morning and evening darshan visits.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                  <span><strong className="text-navy">Day Excursions:</strong> Well connected for trips toward Konark Sun Temple and Chilika Lake.</span>
                </li>
              </ul>
            </section>

            {/* Section 4: Stay Policies & Guidelines */}
            <section className="card beam rounded-3xl p-6 sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-ocean">
                Stay Policies
              </span>
              <h2 className="mt-1 flex items-center gap-2 text-2xl font-semibold text-navy sm:text-3xl">
                <FaInfoCircle className="text-xl text-ocean" aria-hidden /> Check-in &amp; Booking Guidelines
              </h2>
              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                <li className="flex items-center gap-2"><FaClock className="shrink-0 text-ocean" aria-hidden /> Standard check-in starts at <strong className="text-navy">{site.checkIn}</strong> and check-out is <strong className="text-navy">{site.checkOut}</strong>.</li>
                <li className="flex items-center gap-2"><FaBed className="shrink-0 text-ocean" aria-hidden /> Early check-in or late check-out is subject to room availability on arrival.</li>
                <li className="flex items-center gap-2"><FaTag className="shrink-0 text-ocean" aria-hidden /> Peak-season, Rath Yatra, and holiday tariffs may differ from indicative base rates.</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3 border-t border-navy/10 pt-5">
                <Link href="/room-prices" className="btn btn-outline btn-sm">
                  Compare All Room Prices
                </Link>
                <Link href="/gallery" className="btn btn-outline btn-sm">
                  View Photo Gallery
                </Link>
              </div>
            </section>
          </div>

          {/* Right Side: Sticky Contact Form */}
          <aside className="lg:col-span-4">
            <div id="enquire" className="sticky top-28 space-y-6">
              <div className="rounded-3xl border-2 border-ocean/20 bg-white p-6 shadow-xl sm:p-7">
                <span className="inline-block rounded-full bg-sky/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ocean">
                  Enquiry Form
                </span>
                <h2 className="mt-3 text-xl font-semibold text-navy sm:text-2xl">Enquire About {title}</h2>
                <p className="mt-1 mb-5 text-xs leading-relaxed text-ink-soft">
                  Connect directly with our hotel desk for <strong>{room.name}</strong> availability, seasonal tariff, and family room arrangements.
                </p>
                <Suspense fallback={<p className="py-6 text-center text-sm text-ink-soft">Loading form…</p>}>
                  <ContactForm defaultRoom={room.slug} />
                </Suspense>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Recommended Rooms Section */}
      <section className="section-y bg-white" aria-labelledby="recommended-rooms-h">
        <div className="container-x">
          <SectionHeading
            id="recommended-rooms-h"
            title="Recommended Rooms"
            intro="Explore other AC double-bed room options at Annapurna Palace, Puri."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map((item) => (
              <RoomCard key={item.slug} room={item} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/rooms" className="btn btn-outline">View All Rooms</Link>
          </div>
        </div>
      </section>

      <FAQAccordion faqs={roomsFaqs} schema />
      <CTASection image="/images/cta/cta-rooms.webp" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: `/rooms/${room.slug}`,
              title: `${title} – Annapurna Palace, Puri`,
              description: room.description,
              image: room.image,
            })
          ),
        }}
      />
    </>
  );
}
