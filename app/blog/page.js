import PageBanner from "@/components/PageBanner";
import BlogCard from "@/components/BlogCard";
import FAQAccordion from "@/components/FAQAccordion";
import RelatedPages from "@/components/RelatedPages";
import CTASection from "@/components/CTASection";
import { posts } from "@/data/blogs";
import { blogFaqs } from "@/data/faqs";
import { pageMeta } from "@/config/seo";
import { webPageJsonLd } from "@/lib/seo/schema";

export const metadata = pageMeta({
  title: "Puri Travel Blog – Guides, Tips & Places to Visit",
  description: "Travel guides for Puri, Odisha: places to visit, the best time to travel, Jagannath Temple tips and family stay planning from Annapurna Palace.",
  path: "/blog",
  image: "/images/blog/blog-banner.webp",
});

export default function BlogPage() {
  const list = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageBanner image="/images/blog/blog-banner.webp" mobileImage="/images/blog/blog-banner-mobile.webp" alt="Quiet Puri beach at dawn (representative AI-generated image)" title="Puri Travel Blog" intro="Practical guides to help you plan a smooth, comfortable visit to Puri, Odisha." crumbs={[{ label: "Blog" }]} />
      <section className="section-y">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <BlogCard key={p.slug} post={p} priority={i < 3} />)}
        </div>
      </section>
      <RelatedPages currentPath="/blog" />
      <FAQAccordion faqs={blogFaqs} schema />
      <CTASection image="/images/cta/cta-blog.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd({ path: "/blog", title: "Puri Travel Blog", description: metadata.description, image: "/images/blog/blog-banner.webp" })) }} />
    </>
  );
}
