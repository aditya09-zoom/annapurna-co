import { Suspense } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaWhatsapp, FaClock } from "react-icons/fa";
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
    { icon: FaMapMarkerAlt, title: "Address", body: <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ocean hover:underline">{site.address.full}</a> },
    { icon: FaPhoneAlt, title: "Call Us", body: <a href={phoneLink} className="hover:text-ocean hover:underline">{site.phoneDisplay}</a> },
    { icon: FaWhatsapp, title: "WhatsApp", body: <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ocean hover:underline">Chat with us</a> },
    { icon: FaClock, title: "Check-in / Check-out", body: <>{site.checkIn} / {site.checkOut}</> },
  ];
  return (
    <>
      <PageBanner image="/images/cta/contact-banner.webp" mobileImage="/images/cta/contact-banner-mobile.webp" alt="Hotel reception desk with white flowers, brass bell, and navy-and-gold accents" title="Contact Annapurna Palace" intro="Ask about availability, rooms and directions – we are happy to help." crumbs={[{ label: "Contact" }]} />

      <section className="section-y">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card beam p-6 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sky/40 text-xl text-ocean"><Icon aria-hidden /></span>
              <h2 className="mt-3 text-lg font-semibold">{title}</h2>
              <p className="mt-1.5 text-sm text-ink-soft">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 bg-white section-y">
        <div className="container-x">
          <SectionHeading
            title="Send an Enquiry & Find Us"
            intro="Share your dates and group size via WhatsApp, or use the pinned Google Map to get directions to Annapurna Palace on New Marine Drive Road, Puri."
          />
          <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="card beam flex flex-col justify-between p-5 md:p-8 lg:col-span-7">
              <div>
                <h2 className="text-2xl font-semibold text-navy">Booking Enquiry Form</h2>
                <p className="mt-1 mb-5 text-sm text-ink-soft">Fill in your stay details and send directly to our WhatsApp desk.</p>
                <Suspense fallback={<p className="text-center text-ink-soft">Loading form…</p>}><ContactForm /></Suspense>
              </div>
            </div>

            <div className="card beam flex flex-col justify-between p-5 md:p-7 lg:col-span-5">
              <div>
                <h2 className="text-2xl font-semibold text-navy">Hotel Location</h2>
                <p className="mt-1 mb-4 text-sm text-ink-soft">
                  <FaMapMarkerAlt className="mr-1.5 inline text-gold" aria-hidden />
                  <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-navy hover:text-ocean hover:underline">
                    {site.address.full}
                  </a>
                  <span className="ml-2 text-xs text-ink-soft">({site.plusCode})</span>
                </p>
                <GoogleMap heightClass="h-[300px] lg:h-[360px]" />
                <p className="mt-4 text-xs leading-relaxed text-ink-soft">
                  Located on New Marine Drive Road near Puri Sea Beach, Swargadwar Beach, Golden Beach, and Puri Lighthouse.
                </p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">Get Directions</a>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Open Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Attractions />
      <RelatedPages currentPath="/contact" />
      <FAQAccordion faqs={contactFaqs} schema />
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/contact", title: "Contact & Room Booking Enquiry in Puri", description: metadata.description, image: "/images/cta/contact-banner.webp" })) }} />
    </>
  );
}
