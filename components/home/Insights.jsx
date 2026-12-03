import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { cld } from '@/lib/site';
import SectionHeading from './SectionHeading';

// Fallback covers rotate through local images when a post has no coverImage.
const fallbackCovers = [cld('blog-ai', 800), cld('blog-web', 800), cld('blog-cloud', 800)];

function formatDate(value) {
  try {
    return new Date(value).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  } catch {
    return '';
  }
}

export default function Insights({ posts }) {
  if (!posts?.length) return null;
  return (
    <section aria-labelledby="insights-title" className="container py-section">
      <SectionHeading
        id="insights-title"
        eyebrow="Insights"
        title="Latest from Our Blog"
        href="/blog"
        linkLabel="View All Insights"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {posts.map((post, i) => (
          <article
            key={post._id || post.slug}
            className="group relative flex overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="relative w-[38%] shrink-0">
              <Image
                src={post.coverImage || fallbackCovers[i % fallbackCovers.length]}
                alt=""
                fill
                sizes="(min-width: 768px) 13vw, 38vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <time dateTime={new Date(post.createdAt).toISOString()} className="text-[0.6875rem] text-muted-foreground">
                {formatDate(post.createdAt)}
              </time>
              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-foreground line-clamp-3">{post.title}</h3>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-primary before:absolute before:inset-0 before:content-['']"
              >
                Read Article <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
