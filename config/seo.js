import { site } from "./site";

export const seo = {
  titleTemplate: `%s | ${site.name}, Puri`,
  defaultTitle: "Hotel in Puri, Odisha near the Sea | Annapurna Palace",
  defaultDescription:
    "Annapurna Palace is a comfortable hotel on New Marine Drive Road, Puri, Odisha – a convenient base for Golden Beach, Swargadwar and the Jagannath Temple. Enquire to book your stay.",
  keywords: ["hotel in Puri", "hotels in Puri Odisha", "hotel near Golden Beach Puri", "family hotel in Puri", "hotel near Jagannath Temple Puri", "Annapurna Palace Puri"],
  ogImage: "/images/hero/hero-1-desktop.webp",
};

export function pageMeta({ title, description, path = "/", image = seo.ogImage, type = "website", keywords, extra = {} }) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, locale: "en_IN", type, images: [{ url: image, width: 1200, height: 630, alt: title }], ...extra },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export { hotelJsonLd } from "@/lib/seo/schema";
