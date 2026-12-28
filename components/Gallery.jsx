import Link from "next/link";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

export const galleryImages = [
  { src: "/images/gallery/gallery-1.webp", alt: "Hotel exterior in daylight (representative AI-generated image)" },
  { src: "/images/gallery/gallery-2.webp", alt: "Hotel lounge seating area (representative AI-generated image)" },
  { src: "/images/gallery/gallery-3.webp", alt: "Reception counter (representative AI-generated image)" },
  { src: "/images/gallery/gallery-4.webp", alt: "Open-air terrace with cane chairs and sea breeze (representative AI-generated image)" },
  { src: "/images/gallery/gallery-5.webp", alt: "Fishing boats on a quiet Puri beach at dawn (representative AI-generated image)" },
  { src: "/images/gallery/gallery-6.webp", alt: "Dining area with neatly set tables (representative AI-generated image)" },
];

export default function Gallery({ showAll = true, heading = "Hotel Gallery" }) {
  return (
    <section className="section-y bg-white" aria-labelledby="gallery-h">
      <div className="container-x">
        <SectionHeading id="gallery-h" title={heading} intro="A look at the stay, the surroundings and the sea. Images are AI-generated representations and not photographs of the actual property." />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {galleryImages.map((g) => (
            <div key={g.src} className="beam relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
        {showAll && (
          <div className="mt-10 text-center"><Link href="/about#gallery" className="btn btn-outline">View All</Link></div>
        )}
      </div>
    </section>
  );
}
