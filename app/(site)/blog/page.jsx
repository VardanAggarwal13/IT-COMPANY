import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContentCard from '@/components/sections/ContentCard';
import CTASection from '@/components/ui/CTASection';
import { Badge } from '@/components/ui/badge';
import { getAllPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { cld } from '@/lib/cloudinary';

export const revalidate = 1800; // regenerate the list every 30 minutes

export const metadata = pageMetadata({
  title: 'Insights — Software, Cloud, AI & Product Articles',
  description:
    'Practical articles on software development, SaaS architecture, cloud, AI and product strategy from the Smartvings engineering team.',
  path: '/blog',
});

const fmt = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const cover = (p) => p.coverImage || cld('blog-web');

export default async function BlogPage() {
  const posts = await getAllPosts();
  const [lead, ...rest] = posts;

  return (
    <>
      <section className="hero-bg border-b">
        <div className="container py-[var(--space-section-sm)]">
          <Breadcrumbs items={[{ name: 'Insights', href: '/blog' }]} />
          <p className="eyebrow mb-3">Insights</p>
          <h1 className="text-display max-w-[20ch] text-foreground">Practical lessons from the people who build</h1>
          <p className="mt-4 max-w-measure text-lead text-body">
            Real-world notes on software, cloud, AI and product — written by engineers who ship for a living.
          </p>
        </div>
      </section>

      <section aria-label="Articles" className="container py-section">
        {lead && (
          <article className="group relative mb-[var(--space-stack)] grid overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:shadow-card-hover md:grid-cols-2">
            <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[18rem]">
              <Image src={cover(lead)} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-[var(--gutter)]">
              <div className="mb-3 flex items-center gap-2">
                <Badge>{lead.category}</Badge>
                <span className="text-xs font-semibold text-primary">Latest</span>
              </div>
              <h2 className="text-h2 text-foreground">{lead.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-body">{lead.excerpt}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{lead.author}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {lead.readTime} min read</span>
                <time dateTime={new Date(lead.createdAt).toISOString()}>{fmt(lead.createdAt)}</time>
              </div>
              <Link href={`/blog/${lead.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary before:absolute before:inset-0 before:content-['']">
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <ContentCard key={p.slug} href={`/blog/${p.slug}`} image={cover(p)} tag={p.category} title={p.title} description={p.excerpt} cta="Read article" />
            ))}
          </div>
        )}

        {posts.length === 0 && (
          <p className="py-10 text-center text-body">No articles published yet — check back soon.</p>
        )}
      </section>

      <CTASection
        title="Have a project to discuss?"
        description="Reading is great, but we'd love to help you apply these ideas to your situation."
        buttonText="Get in touch"
      />
    </>
  );
}
