import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Clock, Tag, Calendar } from 'lucide-react';
import Card from '@/components/ui/Card';
import CTASection from '@/components/ui/CTASection';
import { connectDB } from '@/lib/db';
import Post from '@/models/Post';
import { notFound } from 'next/navigation';

async function getPost(slug) {
  try {
    await connectDB();
    const post = await Post.findOne({ slug, published: true }).lean();
    return post ? JSON.parse(JSON.stringify(post)) : null;
  } catch {
    return null;
  }
}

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
      url: `https://smartvings.com/blog/${post.slug}`,
      images: post.coverImage ? [{ url: post.coverImage, width: 1200, height: 630 }] : [{ url: '/og-image.png', width: 1200, height: 630 }],
      publishedTime: post.createdAt,
      authors: [post.author],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt },
    alternates: { canonical: `https://smartvings.com/blog/${post.slug}` },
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
    publisher: { '@type': 'Organization', name: 'Smartvings', url: 'https://smartvings.com', logo: { '@type': 'ImageObject', url: 'https://smartvings.com/images/logo.webp' } },
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    url: `https://smartvings.com/blog/${post.slug}`,
    image: post.coverImage || 'https://smartvings.com/og-image.png',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://smartvings.com/blog/${post.slug}` },
  };

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <div className="container mx-auto max-w-3xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-body hover:text-primary transition-colors mb-10">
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
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-border mb-10">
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
        <Card className="flex items-center gap-4 p-5 mb-10 hover:border-primary/30 transition-colors">
          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary/25">
            {post.author?.charAt(0) || 'D'}
          </div>
          <div>
            <p className="font-semibold text-foreground">{post.author}</p>
            <p className="text-sm text-muted-foreground">Smartvings Engineering Team</p>
          </div>
        </Card>

        {/* Content */}
        <article className="prose prose-invert prose-base sm:prose-lg max-w-none text-body leading-relaxed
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
          <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-border">
            {post.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1.5 text-sm text-muted-foreground px-3 py-1.5 bg-muted border border-border rounded-lg">
                <Tag size={12} /> {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="container mx-auto max-w-7xl px-6 mt-16">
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
