import { posts } from "@/data/blogs";
import { site } from "@/config/site";

export default function sitemap() {
  const now = new Date();
  const pages = ["", "/about", "/rooms", "/room-prices", "/blog", "/contact"].map((p) => ({
    url: `${site.url}${p}`, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : 0.8,
  }));
  const blog = posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: "yearly", priority: 0.6 }));
  return [...pages, ...blog];
}
