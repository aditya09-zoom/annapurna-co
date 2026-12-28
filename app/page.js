import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import SectionHeading from "@/components/SectionHeading";
import WhyChoose from "@/components/WhyChoose";
import RoomsSection from "@/components/RoomsSection";
import TariffSection from "@/components/TariffSection";
import { homeShowcase } from "@/data/rooms";
import Gallery from "@/components/Gallery";
import Attractions from "@/components/Attractions";
import ReviewSlider from "@/components/ReviewSlider";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import { homeFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";

export const metadata = {
  ...pageMeta({
    title: "Hotel in Puri, Odisha | Annapurna Palace Near Golden Beach",
    description: "Annapurna Palace is an affordable hotel in Puri on New Marine Drive Road, near Puri Sea Beach, Golden Beach, Swargadwar, and Jagannath Temple. Enquire for AC rooms.",
    path: "/",
    keywords: ["Hotel in Puri", "Best Hotel in Puri", "Affordable Hotel in Puri", "Hotel Near Golden Beach Puri", "Hotel on New Marine Drive Puri", "Hotels in Puri Odisha"],
  }),
  title: { absolute: "Hotel in Puri, Odisha | Annapurna Palace Near Golden Beach" },
};

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="section-y" aria-labelledby="welcome-h">
        <div className="container-x">
          <SectionHeading id="welcome-h" as="h1" title="Welcome to Annapurna Palace – Hotel in Puri" intro="An affordable hotel on New Marine Drive Road, Puri, Odisha – a convenient stay near Puri Sea Beach, Golden Beach, Swargadwar, and the Shree Jagannath Temple." />
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="beam relative aspect-square overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/hero/Home_Page_Front_View_Hero_Section.png" alt="Front-facing view of Annapurna Palace hotel exterior and signage on New Marine Drive Road, Puri" fill sizes="(min-width:768px) 45vw, 94vw" className="object-cover object-center" />
            </div>
            <div className="text-center md:text-left">
              <p className="leading-relaxed text-ink-soft">Whether you are searching for a comfortable hotel near Golden Beach Puri for a family holiday, a spiritual pilgrimage to the Shree Jagannath Temple, or a peaceful coastal break by the Bay of Bengal, Annapurna Palace offers clean <Link href="/rooms" className="font-semibold text-ocean underline underline-offset-2">AC rooms in Puri</Link> with transparent <Link href="/room-prices" className="font-semibold text-ocean underline underline-offset-2">room tariffs</Link>.</p>
              <p className="mt-4 leading-relaxed text-ink-soft">Situated on New Marine Drive Road in the Swargadwar–sea beach area, the hotel makes it easy to enjoy early-morning walks along Puri Sea Beach, explore local markets, and plan daytime visits to Konark or Chilika Lake.</p>
              <p className="mt-4 leading-relaxed text-ink-soft">Check-in begins at 2:00 PM and check-out is at 12:00 PM. Our team is happy to assist with your <Link href="/contact#enquiry" className="font-semibold text-ocean underline underline-offset-2">hotel booking in Puri</Link> via call or WhatsApp and share practical local tips from our <Link href="/blog" className="font-semibold text-ocean underline underline-offset-2">Puri travel guides</Link>.</p>
            </div>
          </div>
          <div className="mt-10 text-center"><Link href="/about" className="btn btn-primary">Discover Annapurna Palace</Link></div>
        </div>
      </section>

      <WhyChoose />
      <RoomsSection items={homeShowcase} />
      <TariffSection />
      <Gallery showAll={false} />
      <Attractions />
      <ReviewSlider />
      <FAQAccordion faqs={homeFaqs} schema />
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/", title: "Hotel in Puri, Odisha | Annapurna Palace Near Golden Beach", description: metadata.description })) }} />
    </>
  );
}
