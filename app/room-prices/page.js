import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import PriceCard from "@/components/PriceCard";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import { categories, tariffRooms, formatPrice, priceDisclaimer, imageDisclaimer, enquiryMessage } from "@/data/rooms";
import { priceFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd, roomTariffJsonLd } from "@/lib/seo/schema";
import { site, phoneLink, whatsappLink } from "@/config/site";

export const metadata = pageMeta({
  title: "Room Prices & Tariff – Affordable Hotel in Puri",
  description: "Check Annapurna Palace room prices for budget and affordable hotel booking in Puri, Odisha: AC double-bed rooms starting at ₹2,000, ₹3,000, and ₹4,000 per night (indicative).",
  path: "/room-prices",
  image: "/images/rooms/room-prices-banner.webp",
  keywords: ["Affordable Hotel in Puri", "Budget Hotel in Puri", "Hotel Booking in Puri Odisha", "Annapurna Palace Puri room price", "hotel room price in Puri", "sea facing room price in Puri"],
});

const conditions = [
  "Prices are indicative.",
  "Peak-season, holiday and special-occasion rates may differ.",
  "Final tariff must be confirmed directly with the hotel.",
  "Availability is subject to confirmation.",
  "Taxes and additional charges must be confirmed before booking.",
];

export default function RoomPricesPage() {
  return (
    <>
      <PageBanner image="/images/rooms/room-prices-banner.webp" mobileImage="/images/rooms/room-prices-banner-mobile.webp" alt="Daylight double and family hotel room with crisp white linens and navy accents (representative AI-generated image)" title="Room Prices & Tariff" intro="Looking for an affordable or budget hotel in Puri without compromising comfort? Compare our three AC double-bed room categories and enquire for hotel booking in Puri, Odisha." crumbs={[{ label: "Room Prices" }]} />

      <section className="section-y" aria-labelledby="cards-h">
        <div className="container-x">
          <h2 id="cards-h" className="sr-only">Room Tariff Categories</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tariffRooms.map((r) => <div key={r.slug} id={r.category} className="scroll-mt-28"><PriceCard room={r} /></div>)}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-ink-soft">{priceDisclaimer} {imageDisclaimer}</p>
        </div>
      </section>

      <section className="section-y bg-white" aria-labelledby="compare-h">
        <div className="container-x max-w-4xl">
          <SectionHeading title="Room Comparison" intro="A quick side-by-side look at our three room categories." />
          {/* Table (tablet/desktop) */}
          <div className="beam hidden overflow-hidden rounded-2xl border border-navy/10 shadow-card md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Comparison of Annapurna Palace room categories</caption>
              <thead className="bg-navy text-white">
                <tr><th scope="col" className="px-5 py-4">Room category</th><th scope="col" className="px-5 py-4">Room view</th><th scope="col" className="px-5 py-4">Starting price</th><th scope="col" className="px-5 py-4 text-center">Booking enquiry</th></tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id} className="border-t border-navy/10 odd:bg-bg">
                    <th scope="row" className="px-5 py-4 font-semibold text-navy">{c.name}</th>
                    <td className="px-5 py-4 text-ink-soft">{c.view}</td>
                    <td className="px-5 py-4 font-semibold text-ocean">{formatPrice(c.price)} <span className="font-normal text-ink-soft">/ night</span></td>
                    <td className="px-5 py-4 text-center"><a href={whatsappLink(enquiryMessage(c.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Enquire</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Stacked cards (mobile) */}
          <div className="grid gap-4 md:hidden">
            {categories.map((c) => (
              <div key={c.id} className="card beam p-5">
                <h3 className="text-lg font-semibold">{c.name}</h3>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between"><dt className="text-ink-soft">Room view</dt><dd className="font-semibold">{c.view}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink-soft">Starting price</dt><dd className="font-semibold text-ocean">{formatPrice(c.price)} / night</dd></div>
                </dl>
                <a href={whatsappLink(enquiryMessage(c.name))} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-4 w-full">Booking Enquiry</a>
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
              {conditions.map((c) => <li key={c} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold" aria-hidden />{c}</li>)}
            </ul>
            <p className="mt-5 text-sm text-ink-soft">Check-in {site.checkIn} &middot; Check-out {site.checkOut}. Browse our <Link href="/rooms" className="font-semibold text-ocean underline">room photographs</Link>, or <Link href="/contact#enquiry" className="font-semibold text-ocean underline">send an enquiry</Link> or <a href={phoneLink} className="font-semibold text-ocean underline">call {site.phoneDisplay}</a>.</p>
          </div>
          <div className="mt-8 text-center"><Link href="/contact#enquiry" className="btn btn-primary">Check Availability</Link></div>
        </div>
      </section>

      <RelatedPages currentPath="/room-prices" />
      <FAQAccordion faqs={priceFaqs} schema />
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/room-prices", title: "Room Prices & Tariff in Puri", description: metadata.description, image: "/images/rooms/room-prices-banner.webp" })) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roomTariffJsonLd()) }} />
    </>
  );
}
