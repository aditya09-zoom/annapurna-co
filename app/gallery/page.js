import PageBanner from "@/components/PageBanner";
import GalleryGrid from "@/components/GalleryGrid";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";

export const metadata = pageMeta({
  title: "Photo Gallery – Rooms & Hotel Exterior",
  description:
    "Explore the photo gallery of Annapurna Palace in Puri, Odisha – view our AC rooms, hotel exterior, lobby, terrace, and coastal surroundings.",
  path: "/gallery",
  image: "/images/gallery/gallery-banner.webp",
  keywords: [
    "Annapurna Palace Puri photos",
    "Annapurna Palace gallery",
    "hotel in Puri photos",
    "sea facing rooms Puri photos",
  ],
});

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        image="/images/gallery/gallery-banner.webp"
        mobileImage="/images/gallery/gallery-banner.webp"
        alt="AC guest room interior showing flat-screen TV, curtained window, and double bed at Annapurna Palace, Puri"
        title="Photo Gallery"
        intro="A visual tour of Annapurna Palace, Puri – our rooms, hotel spaces, and coastal surroundings."
        crumbs={[{ label: "Gallery" }]}
        objectPosition="object-[50%_55%]"
      />
      <GalleryGrid />
      <RelatedPages currentPath="/gallery" />
      <CTASection image="/images/cta/cta-about.webp" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageJsonLd({
              path: "/gallery",
              title: "Photo Gallery – Annapurna Palace, Puri",
              description: metadata.description,
              image: "/images/gallery/gallery-banner.webp",
            })
          ),
        }}
      />
    </>
  );
}
