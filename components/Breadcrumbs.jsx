import Link from "next/link";
import { site } from "@/config/site";

/** items: [{label, href?}] – Home is prepended automatically. Also emits BreadcrumbList JSON-LD. */
export default function Breadcrumbs({ items = [] }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href === "/" ? "" : c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ink-soft">
        {all.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden className="text-gold">/</span>}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className="hover:text-ocean hover:underline">{c.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-navy">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
