import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogCard from "@/components/BlogCard";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import RichText from "@/components/RichText";
import WaveDivider from "@/components/WaveDivider";
import { posts, getPost } from "@/data/blogs";
import { pageMeta } from "@/config/seo";
import { blogPostingJsonLd } from "@/lib/seo/schema";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format";

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.description, path: `/blog/${p.slug}`, image: p.image, type: "article", extra: { publishedTime: p.date } });
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = post.related.map(getPost).filter(Boolean);

  const ld = blogPostingJsonLd(post);

  const mobileHero = post.image.replace(/\.webp$/, "-mobile.webp");
  const common = { alt: post.imageAlt, sizes: "100vw", quality: 80, priority: true };
  const { props: d } = getImageProps({ ...common, src: post.image, width: 1920, height: 1080 });
  const { props: m } = getImageProps({ ...common, src: mobileHero, width: 960, height: 1280 });
  const { srcSet: dSet, ...heroRest } = d;

  return (
    <>
      <article>
        <div className="relative aspect-[3/4] max-h-[80svh] w-full overflow-hidden bg-navy sm:aspect-[4/3] md:aspect-[16/9] md:max-h-[86vh]">
          <div className="absolute inset-0">
            <picture className="block h-full w-full">
              <source media="(min-width: 768px)" srcSet={dSet} />
              <source media="(max-width: 767px)" srcSet={m.srcSet} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...heroRest} alt={post.imageAlt} className="h-full w-full object-cover object-center" />
            </picture>
          </div>
          <div className="beam beam-hero pointer-events-none absolute inset-2.5 z-10 rounded-2xl md:inset-4 md:rounded-3xl" aria-hidden />
          <WaveDivider beam className="absolute inset-x-0 bottom-[-1px] z-20" />
        </div>
        <header className="container-x pt-6 text-center">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-ink-soft">Published <time dateTime={post.date}>{formatDate(post.date)}</time> &middot; by {site.name}</p>
        </header>

        <div className="container-x max-w-3xl py-10 prose-blog">
          <p className="!text-lg !text-navy">{post.excerpt}</p>
          {post.sections.map((s, i) => (
            <section key={s.h2}>
              <h2>{s.h2}</h2>
              {s.p?.map((t) => <p key={t}><RichText text={t} /></p>)}
              {s.h3s?.map((h) => (
                <div key={h.h3}><h3>{h.h3}</h3><p><RichText text={h.p} /></p></div>
              ))}
              {i === 0 && (
                <figure className="my-6 overflow-hidden rounded-2xl shadow-card">
                  <Image src={post.inline.src} alt={post.inline.alt} width={1200} height={900} sizes="(min-width:768px) 720px, 94vw" className="h-auto w-full" />
                </figure>
              )}
            </section>
          ))}
          <div className="mt-10 rounded-2xl bg-white p-6 text-center shadow-card not-prose">
            <p className="font-display text-xl text-navy">Planning a stay in Puri?</p>
            <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/rooms" className="btn btn-outline">View Rooms</Link>
              <Link href="/contact#enquiry" className="btn btn-primary">Enquire to Book</Link>
            </div>
          </div>
        </div>
      </article>

      <section className="section-y" aria-labelledby="related-h">
        <div className="container-x">
          <h2 id="related-h" className="mb-10 text-center text-3xl font-semibold md:text-4xl">Related Articles</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <BlogCard key={r.slug} post={r} />)}</div>
        </div>
      </section>

      <FAQAccordion faqs={post.faqs} schema />
      <CTASection image="/images/cta/cta-blog.webp" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
