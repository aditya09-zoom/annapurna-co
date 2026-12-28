import { site } from "@/config/site";
import { seo } from "@/config/seo";
import { categories } from "@/data/rooms";

export function hotelJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#hotel` },
      },
      {
        "@type": "Hotel",
        "@id": `${site.url}/#hotel`,
        name: site.name,
        url: site.url,
        image: `${site.url}${seo.ogImage}`,
        logo: { "@type": "ImageObject", url: `${site.url}/images/logo/logo.webp` },
        telephone: site.phoneE164,
        description: site.description,
        checkinTime: "14:00",
        checkoutTime: "12:00",
        hasMap: site.mapsUrl,
        priceRange: "₹2,000 - ₹4,000 (indicative)",
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: site.phoneE164,
          contactType: "reservations",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi", "Odia"],
        },
      },
    ],
  };
}

export function webPageJsonLd({ path = "/", title, description, image = seo.ogImage }) {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#hotel` },
    primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${image}` },
  };
}

export function roomTariffJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Annapurna Palace Room Tariff",
    itemListElement: categories.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "HotelRoom",
        name: c.name,
        description: c.description,
        offers: {
          "@type": "Offer",
          price: c.price,
          priceCurrency: "INR",
          url: `${site.url}/room-prices#${c.id}`,
        },
      },
    })),
  };
}

export function blogPostingJsonLd(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: `${site.url}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-IN",
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    author: { "@id": `${site.url}/#hotel` },
    publisher: { "@id": `${site.url}/#hotel` },
  };
}
