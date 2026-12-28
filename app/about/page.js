import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import SectionHeading from "@/components/SectionHeading";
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
  description: "Discover Annapurna Palace, a welcoming family hotel in Puri, Odisha on New Marine Drive Road. Comfortable accommodation in Puri near Swargadwar and Puri Sea Beach.",
  path: "/about",
  image: "/images/about/about-banner.webp",
  keywords: ["Accommodation in Puri", "Family Hotel in Puri", "Hotels in Puri Odisha", "Hotel for Family Stay in Puri", "Hotel Near Swargadwar"],
});

export default function AboutPage() {
  return (
    <>
      <PageBanner image="/images/about/about-banner.webp" mobileImage="/images/about/about-banner-mobile.webp" alt="Coastal hotel facade at dusk (representative AI-generated image)" title="About Annapurna Palace" intro="A welcoming hotel for travellers in Puri, Odisha." crumbs={[{ label: "About" }]} />

      <section className="section-y">
        <div className="container-x max-w-4xl">
          <SectionHeading title="Accommodation in Puri for Families & Pilgrims" />
          <p className="text-center leading-relaxed text-ink-soft">Annapurna Palace is located on {site.address.full}, in the Swargadwar–sea beach area of Puri, Odisha. Among hotels in Puri Odisha, our focus is straightforward: a calm, family-friendly hotel in Puri where guests can rest comfortably between visits to Puri Sea Beach, Golden Beach, Puri Lighthouse, and the Shree Jagannath Temple.</p>
          <p className="mt-4 text-center leading-relaxed text-ink-soft">Whether you are travelling with elderly family members for darshan, planning a weekend coastal getaway, or exploring Odisha's heritage circuit toward Konark and Chilika Lake, our team helps make arrival, check-in (2:00 PM), and local planning smooth and stress-free.</p>
          <p className="mt-4 text-center leading-relaxed text-ink-soft">Explore our <Link href="/rooms" className="font-semibold text-ocean underline underline-offset-2">AC double-bed rooms in Puri</Link>, review our <Link href="/room-prices" className="font-semibold text-ocean underline underline-offset-2">room tariff</Link>, or <Link href="/contact#enquiry" className="font-semibold text-ocean underline underline-offset-2">contact us</Link> for your travel dates.</p>
        </div>
      </section>

      <section className="section-y bg-white">
        <div className="container-x">
          <SectionHeading title="Our Hospitality Philosophy" intro="Warm, simple and respectful." />
          <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
            <div className="beam relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <Image src="/images/about/philosophy.webp" alt="Guest-ready room details: towels, tea tray and fresh flowers (representative AI-generated image)" fill sizes="(min-width:768px) 45vw, 94vw" className="object-cover" />
            </div>
            <ul className="space-y-4 text-ink-soft">
              <li><strong className="text-navy">Genuine welcome.</strong> Every guest is greeted politely and helped with check-in, local directions, and travel questions from the moment they arrive.</li>
              <li><strong className="text-navy">Cleanliness and care.</strong> We aim to keep every AC double-bed room tidy, comfortable, and properly prepared ahead of your stay.</li>
              <li><strong className="text-navy">Honest information.</strong> We share transparent indicative tariffs, room categories, and availability clearly before you confirm your booking.</li>
              <li><strong className="text-navy">Local guidance.</strong> From sunrise timings at Golden Beach to Jagannath Temple etiquette and Konark day trips, we are happy to help you plan.</li>
            </ul>
          </div>
        </div>
      </section>

      <WhyChoose />
      <div id="gallery" className="scroll-mt-24"><Gallery showAll={false} /></div>
      <Attractions />
      <RelatedPages currentPath="/about" />
      <FAQAccordion faqs={aboutFaqs} schema />
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/about", title: "About Annapurna Palace", description: metadata.description, image: "/images/about/about-banner.webp" })) }} />
    </>
  );
}
