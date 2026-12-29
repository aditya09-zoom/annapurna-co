import { Suspense } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaClock, FaDirections, FaExternalLinkAlt, FaStar, FaCheckCircle, FaArrowRight } from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";
import Attractions from "@/components/Attractions";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import { contactFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";
import { site, phoneLink, whatsappLink } from "@/config/site";

export const metadata = pageMeta({
  title: "Contact – Hotel in New Marine Drive Puri",
  description: "Contact Annapurna Palace on New Marine Drive Road, Puri, Odisha — near Puri Sea Beach and Golden Beach. Call +91 99371 59373, WhatsApp, or get Google Maps directions.",
  path: "/contact",
  image: "/images/cta/contact-banner.webp",
  keywords: ["Hotel in New Marine Drive Puri", "Hotel Near Puri Sea Beach", "Hotel Near Golden Beach Puri", "Hotel Near Swargadwar Beach", "Hotel Booking in Puri Odisha"],
});

export default function ContactPage() {
  const cards = [
    {
      icon: FaMapMarkerAlt,
      title: "Address",
      text: site.address.full,
      action: "View on Map",
      href: site.mapsUrl,
      external: true,
      iconCls: "bg-[#EA4335]/12 text-[#EA4335] group-hover:bg-[#EA4335] group-hover:text-white",
    },
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      text: site.phoneDisplay,
      action: "Call Now",
      href: phoneLink,
      iconCls: "bg-ocean/12 text-ocean group-hover:bg-ocean group-hover:text-white",
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      text: "Quick booking & enquiries",
      action: "Chat with us",
      href: whatsappLink(),
      external: true,
      iconCls: "bg-[#25D366]/15 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white",
    },
    {
      icon: FaClock,
      title: "Check-in / Check-out",
      text: `${site.checkIn} / ${site.checkOut}`,
      action: "Standard hotel timings",
      iconCls: "bg-gold/20 text-amber-600 group-hover:bg-gold group-hover:text-navy",
    },
  ];
  return (
    <>
      <PageBanner image="/images/cta/contact-banner.webp" mobileImage="/images/cta/contact-banner-mobile.webp" alt="Hotel reception desk with white flowers, brass bell, and navy-and-gold accents" title="Contact Annapurna Palace" intro="Ask about availability, rooms and directions – we are happy to help." crumbs={[{ label: "Contact" }]} />

      <section className="section-y" aria-label="Quick contact details">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, text, action, href, external, iconCls }) => {
            const inner = (
              <>
                <span className={`mx-auto grid h-14 w-14 place-items-center rounded-2xl text-2xl transition-all duration-300 group-hover:scale-110 group-hover:shadow-md ${iconCls}`}>
                  <Icon aria-hidden />
                </span>
                <h2 className="mt-4 text-lg font-semibold text-navy transition-colors duration-300 group-hover:text-ocean">
                  {title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ocean transition-colors duration-300 group-hover:text-navy">
                  <span>{action}</span>
                  {href && <FaArrowRight className="text-[0.65rem] transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
                </span>
              </>
            );

            const cls =
              "card beam group flex flex-col items-center justify-between p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-ocean/30";

            return href ? (
              <a
                key={title}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={cls}
              >
                {inner}
              </a>
            ) : (
              <div key={title} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-white section-y">
        <div className="container-x">
          <SectionHeading
            title="Send an Enquiry & Find Us"
            intro="Share your stay dates and group size with our front desk, or explore our exact location on New Marine Drive Road, Puri."
          />

          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Booking Enquiry Form Card */}
            <div className="card beam flex flex-col justify-between p-6 md:p-8 lg:col-span-8">
              <div>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-navy/10 pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#15803d]">
                      <FaWhatsapp className="text-sm text-[#25D366]" aria-hidden /> Direct WhatsApp Desk
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold text-navy md:text-[1.65rem]">Booking Enquiry Form</h2>
                    <p className="mt-1 text-sm text-ink-soft">
                      Fill in your stay details and send your enquiry directly to our WhatsApp reception desk.
                    </p>
                  </div>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#25D366] text-2xl text-white shadow-md transition duration-300 hover:scale-110 hover:bg-[#1ebe5d]"
                  >
                    <FaWhatsapp aria-hidden />
                  </a>
                </div>
                <Suspense fallback={<p className="py-8 text-center text-ink-soft">Loading form…</p>}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>

            {/* Front Desk & Stay Details Card */}
            <aside className="card beam flex flex-col justify-between !bg-navy p-6 text-white md:p-8 lg:col-span-4">
              <div>
                <span className="inline-block rounded-full border border-gold/40 bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
                  Quick Assistance
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold !text-white">Reservations &amp; Front Desk</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Prefer speaking directly? Call or message our team for room availability, family arrangements, and seasonal tariffs.
                </p>

                <ul className="mt-6 space-y-4 border-t border-white/15 pt-5 text-sm">
                  <li className="flex items-start gap-3">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                    <div>
                      <p className="font-semibold text-white">Hotel Address</p>
                      <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-white/80 transition hover:text-gold hover:underline">
                        {site.address.full}
                      </a>
                      <p className="mt-0.5 text-xs text-sky">Plus Code: {site.plusCode}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaClock className="mt-1 shrink-0 text-gold" aria-hidden />
                    <div>
                      <p className="font-semibold text-white">Check-in &amp; Check-out</p>
                      <p className="text-white/80">Check-in: {site.checkIn} &middot; Check-out: {site.checkOut}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <FaStar className="mt-1 shrink-0 text-gold" aria-hidden />
                    <div>
                      <p className="font-semibold text-white">Google Listing</p>
                      <p className="text-white/80">{site.googleRating.value} / 5 ({site.googleRating.count} Google reviews)</p>
                    </div>
                  </li>
                </ul>

                <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-xs text-white/80">
                  <li className="flex items-center gap-2"><FaCheckCircle className="shrink-0 text-gold" aria-hidden /> Near Puri Sea Beach &amp; Golden Beach</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="shrink-0 text-gold" aria-hidden /> Swargadwar–Sea Beach Coastal Area</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="shrink-0 text-gold" aria-hidden /> AC Double-Bed Rooms for Families &amp; Pilgrims</li>
                </ul>
              </div>

              <div className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <a href={phoneLink} className="btn btn-gold btn-sm w-full">
                  <FaPhoneAlt aria-hidden /> Call {site.phoneDisplay}
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-sm w-full bg-[#25D366] text-white hover:bg-[#1ebe5d]">
                  <FaWhatsapp aria-hidden /> Chat on WhatsApp
                </a>
              </div>
            </aside>
          </div>

          {/* Full-width Expanded Google Map Card */}
          <div className="card beam mt-8 overflow-hidden p-5 md:p-7">
            <div className="mb-5 flex flex-col justify-between gap-4 border-b border-navy/10 pb-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-semibold text-navy">Find Annapurna Palace on Google Maps</h2>
                <p className="mt-1 text-sm text-ink-soft">
                  <FaMapMarkerAlt className="mr-1.5 inline text-gold" aria-hidden />
                  {site.address.full} <span className="ml-1 text-xs">({site.plusCode})</span>
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                  <FaDirections aria-hidden /> Get Directions
                </a>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                  <FaExternalLinkAlt aria-hidden /> Open in Google Maps
                </a>
              </div>
            </div>
            <GoogleMap heightClass="h-[380px] sm:h-[440px] lg:h-[520px]" />
          </div>
        </div>
      </section>

      <Attractions />
      <RelatedPages currentPath="/contact" />
      <FAQAccordion faqs={contactFaqs} schema />
      <CTASection image="/images/cta/cta-contact.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/contact", title: "Contact & Room Booking Enquiry in Puri", description: metadata.description, image: "/images/cta/contact-banner.webp" })) }} />
    </>
  );
}
