import PageBanner from "@/components/PageBanner";
import RoomsSection from "@/components/RoomsSection";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import Link from "next/link";
import { rooms } from "@/data/rooms";
import { roomsFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";

export const metadata = pageMeta({
  title: "AC Rooms in Puri – Double Bed & Sea Facing Rooms",
  description: "Explore AC rooms in Puri at Annapurna Palace: Double Bed Sea Facing, Side Sea Facing, and Back Side rooms near Puri Beach. Check availability and enquire online.",
  path: "/rooms",
  image: "/images/rooms/rooms-banner.webp",
  keywords: ["Rooms in Puri", "AC Rooms in Puri", "Double Bed Room in Puri", "Sea Facing Hotel in Puri", "Sea View Rooms in Puri", "Affordable Rooms Near Puri Beach"],
});

export default function RoomsPage() {
  return (
    <>
      <PageBanner image="/images/rooms/rooms-banner.webp" mobileImage="/images/rooms/rooms-banner-mobile.webp" alt="Bright, clean AC double bedroom with navy and sky-blue accents (representative AI-generated image)" title="AC Rooms in Puri at Annapurna Palace" intro="Choose from three verified AC double-bed room categories in Puri: Sea Facing, Side Sea Facing, and Back Side. Photos below include a real Google Maps room photo and representative visuals." crumbs={[{ label: "Rooms" }]} />
      <RoomsSection items={rooms} heading="Rooms in Puri – Showcase" intro="Representative looks across our double bed room in Puri categories. Compare tariffs on our Room Prices page or enquire directly." showViewAll={false} priorityFirst />
      <div className="container-x -mt-8 pb-10 text-center">
        <Link href="/room-prices" className="btn btn-primary">View Room Prices</Link>
      </div>
      <RelatedPages currentPath="/rooms" />
      <FAQAccordion faqs={roomsFaqs} schema />
      <CTASection image="/images/cta/cta-rooms.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/rooms", title: "Rooms at Annapurna Palace", description: metadata.description, image: "/images/rooms/rooms-banner.webp" })) }} />
    </>
  );
}
