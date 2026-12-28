import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/format";

export default function BlogCard({ post, priority = false }) {
  return (
    <article className="card beam flex h-full flex-col overflow-hidden">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden rounded-t-[1.25rem]">
        <Image src={post.image} alt={post.imageAlt} fill priority={priority} sizes="(min-width:1024px) 31vw, (min-width:640px) 48vw, 94vw" className="object-cover transition duration-500 hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <time dateTime={post.date} className="text-xs font-semibold uppercase tracking-wider text-gold">{formatDate(post.date)}</time>
        <h3 className="mt-2 text-xl font-semibold leading-snug"><Link href={`/blog/${post.slug}`} className="hover:text-ocean">{post.title}</Link></h3>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="btn btn-outline btn-sm mt-auto self-start" aria-label={`Read more: ${post.title}`}>Read More</Link>
      </div>
    </article>
  );
}
