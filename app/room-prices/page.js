import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import RoomPricesBookingGrid from "@/components/RoomPricesBookingGrid";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import {
  officialRoomTariffs,
  officialBookingUrl,
  formatExactPrice,
  priceDisclaimer,
  imageDisclaimer,
  enquiryMessage,
} from "@/data/rooms";
import { priceFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd, roomTariffJsonLd } from "@/lib/seo/schema";
import { site, phoneLink, whatsappLink } from "@/config/site";

export const metadata = pageMeta({
  title: "Room Prices & Tariff – Affordable Hotel in Puri",
  description:
    "Check Annapurna Palace room prices for budget and affordable hotel booking in Puri, Odisha: Deluxe Non AC, Deluxe AC, Family Triple, and Sea Facing rooms starting from ₹1,772.25 per night (excl. taxes).",
  path: "/room-prices",
  image: "/images/rooms/room-prices-banner.webp",
  keywords: [
    "Affordable Hotel in Puri",
    "Budget Hotel in Puri",
    "Hotel Booking in Puri Odisha",
    "Annapurna Palace Puri room price",
    "hotel room price in Puri",
    "sea facing room price in Puri",
  ],
});

const conditions = [
  "Displayed rates reflect our official booking engine (Rooms Only plan, excluding taxes; 5% GST applies at checkout).",
  "Peak-season, holiday, and special-occasion rates may vary.",
  "Availability and final tariff are subject to confirmation at the time of booking.",
  "Check-in is 2:00 PM and check-out is 12:00 PM.",
];

export default function RoomPricesPage() {
  return (
    <>
      <PageBanner
        image="/images/rooms/room-prices-banner.webp"
        mobileImage="/images/rooms/room-prices-banner-mobile.webp"
        alt="Daylight double and family hotel room with crisp white linens and navy accents (representative AI-generated image)"
        title="Room Prices & Tariff"
        intro="Compare official room categories and per-night rates at Annapurna Palace, Puri — from budget Non-AC rooms to AC Sea Facing and Family rooms."
        crumbs={[{ label: "Room Prices" }]}
      />

      <section className="section-y" aria-labelledby="cards-h">
        <div className="container-x">
          <SectionHeading
            id="cards-h"
            title="Official Room Categories &amp; Rates"
            intro="Rates below are sourced from our official direct booking desk (Rooms Only, per night for 1 room, excluding taxes)."
          />
          <RoomPricesBookingGrid />
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ink-soft">
            {priceDisclaimer} {imageDisclaimer}
          </p>
        </div>
      </section>

      <section className="section-y bg-white" aria-labelledby="compare-h">
        <div className="container-x max-w-5xl">
          <SectionHeading title="Room Comparison" intro="A quick side-by-side look at all five official room categories." />
          {/* Table (tablet/desktop) */}
          <div className="beam hidden overflow-hidden rounded-2xl border border-navy/10 shadow-card md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Comparison of Annapurna Palace room categories and rates</caption>
              <thead className="bg-navy text-white">
                <tr>
                  <th scope="col" className="px-5 py-4">Room category</th>
                  <th scope="col" className="px-5 py-4">Occupancy</th>
                  <th scope="col" className="px-5 py-4">Rate (excl. taxes)</th>
                  <th scope="col" className="px-5 py-4 text-center">Booking enquiry</th>
                </tr>
              </thead>
              <tbody>
                {officialRoomTariffs.map((room) => (
                  <tr key={room.id} className="border-t border-navy/10 odd:bg-bg">
                    <th scope="row" className="px-5 py-4 font-semibold text-navy">{room.name}</th>
                    <td className="px-5 py-4 text-ink-soft">{room.guests}</td>
                    <td className="px-5 py-4 font-semibold text-ocean">
                      {room.price !== null ? (
                        <>
                          {formatExactPrice(room.price)}{" "}
                          <span className="font-normal text-ink-soft">/ night</span>
                        </>
                      ) : (
                        "Enquire for Price"
                      )}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <a
                        href={whatsappLink(enquiryMessage(room.name))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        Enquire
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Stacked cards (mobile) */}
          <div className="grid gap-4 md:hidden">
            {officialRoomTariffs.map((room) => (
              <div key={room.id} className="card beam p-5">
                <h3 className="text-lg font-semibold text-navy">{room.name}</h3>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-ink-soft">Occupancy</dt>
                    <dd className="font-semibold">{room.guests}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-ink-soft">Rate (excl. taxes)</dt>
                    <dd className="font-semibold text-ocean">
                      {room.price !== null ? `${formatExactPrice(room.price)} / night` : "Enquire for Price"}
                    </dd>
                  </div>
                </dl>
                <a
                  href={whatsappLink(enquiryMessage(room.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm mt-4 w-full"
                >
                  Booking Enquiry
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y" aria-labelledby="info-h">
        <div className="container-x max-w-3xl">
          <SectionHeading title="Booking Information" intro="Please read before you book." />
          <div className="card beam p-6 md:p-8">
            <ul className="space-y-3 text-ink-soft">
              {conditions.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">
              Check-in {site.checkIn} &middot; Check-out {site.checkOut}. Browse our{" "}
              <Link href="/rooms" className="font-semibold text-ocean underline">room photographs</Link>, book directly on our{" "}
              <a href={officialBookingUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ocean underline">
                official booking portal
              </a>
              , or <a href={phoneLink} className="font-semibold text-ocean underline">call {site.phoneDisplay}</a>.
            </p>
          </div>
          <div className="mt-8 text-center">
            <Link href="/contact#enquiry" className="btn btn-primary">Check Availability</Link>
          </div>
        </div>
      </section>

      <RelatedPages currentPath="/room-prices" />
      <FAQAccordion faqs={priceFaqs} schema />
      <CTASection image="/images/cta/cta-room-prices.webp" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/room-prices",
              title: "Room Prices & Tariff in Puri",
              description: metadata.description,
              image: "/images/rooms/room-prices-banner.webp",
            })
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roomTariffJsonLd()) }} />
    </>
  );
}
