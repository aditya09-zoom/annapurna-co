import Image from "next/image";
import Link from "next/link";
import {
  FaBed,
  FaBroom,
  FaClock,
  FaCompass,
  FaFileInvoiceDollar,
  FaHandshake,
  FaMapMarkerAlt,
  FaStar,
} from "react-icons/fa";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import WhyChoose from "@/components/WhyChoose";
import Gallery from "@/components/Gallery";
import Attractions from "@/components/Attractions";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import { aboutFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";
import { site } from "@/config/site";

export const metadata = pageMeta({
  title: "About Us – Family Hotel & Accommodation in Puri, Odisha",
  description:
    "Discover Annapurna Palace, a welcoming family hotel in Puri, Odisha on New Marine Drive Road. Comfortable accommodation in Puri near Swargadwar and Puri Sea Beach.",
  path: "/about",
  image: "/images/about/about-banner.webp",
  keywords: [
    "Accommodation in Puri",
    "Family Hotel in Puri",
    "Hotels in Puri Odisha",
    "Hotel for Family Stay in Puri",
    "Hotel Near Swargadwar",
  ],
});

const keyStats = [
  { icon: FaClock, label: "Check-in / Check-out", value: `${site.checkIn} / ${site.checkOut}` },
  { icon: FaBed, label: "Room Categories", value: "3 Verified AC Types" },
  { icon: FaStar, label: "Google Rating", value: `${site.googleRating.value} / 5 (${site.googleRating.count})` },
  { icon: FaMapMarkerAlt, label: "Location", value: "New Marine Drive Rd" },
];

const guestPillars = [
  {
    image: "/images/why/why-3.webp",
    alt: "Bright family seating corner overlooking the sea at Annapurna Palace, Puri",
    title: "Families & Group Stays",
  },
  {
    image: "/images/attractions/jagannath-temple.webp",
    alt: "Shree Jagannath Temple in Puri for pilgrims",
    title: "Temple Pilgrims",
  },
  {
    image: "/images/attractions/puri-golden-beach.webp",
    alt: "Puri Golden Beach shoreline for coastal travellers",
    title: "Beach & Coastal Travellers",
  },
  {
    image: "/images/why/why-4.webp",
    alt: "Welcoming hotel reception desk at Annapurna Palace, Puri",
    title: "Attentive Local Support",
  },
];

const philosophyPoints = [
  {
    icon: FaHandshake,
    title: "Genuine Welcome",
    text: "Every guest is greeted politely and helped with smooth check-in, local directions, and travel questions from arrival.",
  },
  {
    icon: FaBroom,
    title: "Cleanliness & Care",
    text: "We focus on keeping every AC double-bed room tidy, comfortable, and guest-ready ahead of your stay.",
  },
  {
    icon: FaFileInvoiceDollar,
    title: "Transparent Information",
    text: "We share clear indicative tariffs, verified room categories, and availability upfront before you confirm your booking.",
  },
  {
    icon: FaCompass,
    title: "Practical Local Guidance",
    text: "From sunrise timings at Golden Beach to Jagannath Temple etiquette and Konark routes, we help you plan with ease.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageBanner
        image="/images/about/about-banner.webp"
        mobileImage="/images/about/about-banner-mobile.webp"
        alt="Coastal hotel facade at dusk (representative AI-generated image)"
        title="About Annapurna Palace"
        intro="A welcoming family hotel on New Marine Drive Road in Puri, Odisha – built around coastal comfort, clean rooms, and warm hospitality."
        crumbs={[{ label: "About" }]}
      />

      {/* Our Story & Overview */}
      <section id="story" className="scroll-mt-24 section-y">
        <div className="container-x">
          <ScrollReveal>
            <SectionHeading
              title="Our Story &amp; Coastal Location"
              intro="Accommodation in Puri designed for families, pilgrims, and coastal travellers."
            />
          </ScrollReveal>

          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal className="lg:col-span-5">
              <div className="group beam relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src="/images/hero/Home_Page_Front_View_Hero_Section.png"
                  alt="Front-facing view of Annapurna Palace hotel exterior and signage on New Marine Drive Road, Puri"
                  fill
                  sizes="(min-width:1024px) 38vw, 94vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-3.5 py-1.5 text-xs font-semibold text-gold shadow-md backdrop-blur-sm">
                  New Marine Drive Road, Puri
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} className="lg:col-span-7">
              <div className="space-y-4 text-ink-soft">
                <p className="leading-relaxed">
                  Annapurna Palace is located on <strong className="text-navy">{site.address.full}</strong>, in the
                  Swargadwar–sea beach area of Puri, Odisha. Among hotels in Puri Odisha, our focus is straightforward:
                  a calm, family-friendly hotel where guests can rest comfortably between visits to Puri Sea Beach,
                  Golden Beach, Puri Lighthouse, and the Shree Jagannath Temple.
                </p>
                <p className="leading-relaxed">
                  Whether you are travelling with elderly family members for darshan, planning a weekend coastal
                  getaway, or exploring Odisha&apos;s heritage circuit toward Konark and Chilika Lake, our team helps make
                  arrival, check-in ({site.checkIn}), and local planning smooth and stress-free.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {keyStats.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="card group flex items-center gap-3.5 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-ocean/30"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sky/30 text-lg text-ocean transition-all duration-300 group-hover:scale-110 group-hover:bg-navy group-hover:text-gold">
                      <Icon aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-ink-soft">{label}</p>
                      <p className="text-sm font-semibold text-navy">{value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/rooms" className="btn btn-primary btn-sm">Explore AC Rooms</Link>
                <Link href="/contact#enquiry" className="btn btn-gold btn-sm">Enquire Now</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Who We Welcome */}
      <section id="highlights" className="scroll-mt-24 section-y bg-white">
        <div className="container-x">
          <ScrollReveal>
            <SectionHeading
              title="Who We Welcome"
              intro="Thoughtful coastal hospitality tailored for every kind of Puri visit."
            />
          </ScrollReveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {guestPillars.map(({ image, alt, title }, idx) => (
              <ScrollReveal key={title} delay={idx * 80}>
                <article className="card beam group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-ocean/30">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(min-width:1024px) 23vw, (min-width:640px) 46vw, 94vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="p-4 text-center text-lg font-semibold text-navy transition-colors duration-300 group-hover:text-ocean">
                    {title}
                  </h3>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Our Hospitality Philosophy */}
      <section id="philosophy" className="scroll-mt-24 section-y">
        <div className="container-x">
          <ScrollReveal>
            <SectionHeading title="Our Hospitality Philosophy" intro="Warm, simple, and respectful service." />
          </ScrollReveal>
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal className="lg:col-span-5">
              <div className="group beam relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                <Image
                  src="/images/about/philosophy.webp"
                  alt="Guest-ready room details: towels, tea tray and fresh flowers (representative AI-generated image)"
                  fill
                  sizes="(min-width:1024px) 38vw, 94vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
            </ScrollReveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {philosophyPoints.map(({ icon: Icon, title, text }, idx) => (
                <ScrollReveal key={title} delay={idx * 80}>
                  <div className="card group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-ocean/30">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/20 text-base text-amber-700 transition-all duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy">
                        <Icon aria-hidden />
                      </span>
                      <h3 className="text-base font-semibold text-navy transition-colors group-hover:text-ocean">{title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">{text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="why-choose" className="scroll-mt-24">
        <WhyChoose />
      </div>
      <div id="gallery" className="scroll-mt-24">
        <Gallery showAll={false} />
      </div>
      <div id="attractions" className="scroll-mt-24">
        <Attractions />
      </div>
      <RelatedPages currentPath="/about" />
      <FAQAccordion faqs={aboutFaqs} schema />
      <CTASection image="/images/cta/cta-about.webp" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/about",
              title: "About Annapurna Palace",
              description: metadata.description,
              image: "/images/about/about-banner.webp",
            })
          ),
        }}
      />
    </>
  );
}
