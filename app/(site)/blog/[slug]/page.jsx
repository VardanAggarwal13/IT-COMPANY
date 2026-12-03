import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Clock, Tag, Calendar } from 'lucide-react';
import Card from '@/components/ui/card';
import CTASection from '@/components/ui/CTASection';
import { connectDB } from '@/lib/db';
import { SITE_URL } from '@/lib/site';
import { getPostBySlug } from '@/lib/blog';
import Post from '@/models/Post';
import { notFound } from 'next/navigation';

const getPost = getPostBySlug;

export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Post Not Found | Smartvings' };
  return {
    title: `${post.title} | Smartvings Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      url: `${SITE_URL}/blog/${post.slug}`,
      images: post.coverImage ? [{ url: post.coverImage, width: 1200, height: 630 }] : [{ url: '/opengraph-image', width: 1200, height: 630 }],
      publishedTime: post.createdAt,
      authors: [post.author],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt },
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
  };
}

export default async function BlogPost({ params }) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'Smartvings', url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.webp` } },
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    url: `${SITE_URL}/blog/${post.slug}`,
    image: post.coverImage || `${SITE_URL}/opengraph-image`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-10 sm:pb-12 px-4 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="container mx-auto max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-body hover:text-primary transition-colors mb-6">
          <ArrowLeft size={16} /> Back to Blog
        </Link>

        {/* Meta */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-semibold">{post.category}</span>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock size={12} /> {post.readTime} min read</div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar size={12} />
              {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-5 leading-tight">{post.title}</h1>
          <p className="text-lg text-body leading-relaxed">{post.excerpt}</p>
        </div>

        {/* Cover image */}
        {post.coverImage && (
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-border mb-6">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        {/* Author */}
        <Card className="flex items-center gap-4 p-5 mb-6 hover:border-primary/30 transition-colors">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/25">
            {post.author?.charAt(0) || 'D'}
          </div>
          <div>
            <p className="font-semibold text-foreground">{post.author}</p>
            <p className="text-sm text-muted-foreground">Smartvings Engineering Team</p>
          </div>
        </Card>

        {/* Content */}
        <article className="prose prose-slate prose-base sm:prose-lg max-w-none text-body leading-relaxed
          prose-headings:text-foreground prose-headings:font-bold
          prose-h2:text-2xl prose-h3:text-xl
          prose-a:text-primary prose-a:no-underline hover:prose-a:underline
          prose-code:text-cyan prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono
          prose-pre:bg-card prose-pre:border prose-pre:border-border prose-pre:rounded-xl
          prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground
          prose-strong:text-foreground
          prose-hr:border-border">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6 pt-8 border-t border-border">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1.5 text-sm text-muted-foreground px-3 py-1.5 bg-muted border border-border rounded-lg">
                <Tag size={12} /> {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="container mx-auto max-w-7xl px-6 mt-10">
        <CTASection
          title="Found This"
          titleGradient="Helpful?"
          description="We'd love to help apply these ideas to your project. Reach out for a free consultation."
          buttonText="Get in Touch"
        />
      </div>
    </div>
  );
}
