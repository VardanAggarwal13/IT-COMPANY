export const revalidate = 1800; // re-generate blog list every 30 minutes

import Link from 'next/link';
import { ArrowRight, Clock, Tag, BookOpen } from 'lucide-react';
import Card from '@/components/ui/Card';
import SectionBadge from '@/components/ui/SectionBadge';
import PageHero from '@/components/ui/PageHero';
import CTASection from '@/components/ui/CTASection';
import { connectDB } from '@/lib/db';
import Post from '@/models/Post';

export const metadata = {
  title: 'Blog | Software Development, IT & Tech Insights',
  description: 'Expert articles on software development, SaaS architecture, cloud computing, AI automation, DevOps & digital transformation — written by Smartvings\' senior engineering team.',
  openGraph: {
    title: 'Smartvings Blog | Software Development & IT Tech Insights',
    description: 'In-depth engineering articles on software development, SaaS, cloud, AI & digital transformation by Smartvings engineers.',
    url: 'https://smartvings.com/blog',
  },
  alternates: { canonical: 'https://smartvings.com/blog' },
};

async function getPosts() {
  try {
    await connectDB();
    const posts = await Post.find({ published: true }).sort('-createdAt').lean();
    return JSON.parse(JSON.stringify(posts));
  } catch {
    return [];
  }
}

const samplePosts = [
  { _id: '1', title: 'How We Built a Multi-tenant SaaS Platform in 3 Months', slug: 'multi-tenant-saas-3-months', excerpt: 'A detailed breakdown of our architecture decisions, tech stack choices, and the lessons we learned building a production SaaS platform at speed.', category: 'Case Study', tags: ['SaaS', 'Architecture', 'Next.js'], readTime: 8, createdAt: new Date('2024-05-15'), author: 'Smartvings Team' },
  { _id: '2', title: 'Why Most Enterprise Software Projects Fail (And How to Fix It)', slug: 'why-enterprise-projects-fail', excerpt: "After delivering 150+ projects, we've identified the patterns that lead to failure. Here's what we've learned and how to avoid the most common traps.", category: 'Engineering', tags: ['Project Management', 'Enterprise', 'Best Practices'], readTime: 6, createdAt: new Date('2024-04-22'), author: 'Smartvings Team' },
  { _id: '3', title: 'Next.js 14 App Router: Production Lessons After 6 Months', slug: 'nextjs-14-app-router-lessons', excerpt: 'We migrated several production apps to Next.js 14 App Router. Here are the real-world lessons, gotchas, and performance wins we discovered.', category: 'Technology', tags: ['Next.js', 'React', 'Performance'], readTime: 10, createdAt: new Date('2024-03-10'), author: 'Smartvings Team' },
  { _id: '4', title: 'The Right Way to Structure MongoDB for Scale', slug: 'mongodb-structure-for-scale', excerpt: 'Schema design decisions that seem fine at 1,000 users can destroy performance at 100,000. Here is what we have learned from scaling MongoDB in production.', category: 'Database', tags: ['MongoDB', 'Database', 'Performance'], readTime: 7, createdAt: new Date('2024-02-28'), author: 'Smartvings Team' },
  { _id: '5', title: 'Building a Design System from Scratch: Our Process', slug: 'building-design-system', excerpt: 'How we create consistent, scalable design systems that developers love to use and clients love to see. Includes our full Figma-to-code workflow.', category: 'Design', tags: ['UI/UX', 'Design System', 'Tailwind'], readTime: 9, createdAt: new Date('2024-01-20'), author: 'Smartvings Team' },
  { _id: '6', title: 'DevOps for Startups: CI/CD That Actually Works', slug: 'devops-for-startups', excerpt: 'A practical guide to setting up CI/CD pipelines with GitHub Actions, Docker, and AWS that will serve you from MVP to scale without a dedicated DevOps team.', category: 'DevOps', tags: ['DevOps', 'Docker', 'GitHub Actions', 'AWS'], readTime: 12, createdAt: new Date('2023-12-15'), author: 'Smartvings Team' },
];

const categoryColors = {
  'Case Study': 'bg-gold/10 text-gold border-gold/20',
  'Engineering': 'bg-primary/10 text-primary border-primary/20',
  'Technology': 'bg-cyan/10 text-cyan border-cyan/20',
  'Database': 'bg-green-500/10 text-green-400 border-green-500/20',
  'Design': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'DevOps': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
};

export default async function Blog() {
  const dbPosts = await getPosts();
  const posts = dbPosts.length > 0 ? dbPosts : samplePosts;

  return (
    <div className="min-h-screen">
      <PageHero
        badge="Engineering Blog"
        align="center"
        title={<>Insights From the <span className="text-gradient">Trenches</span></>}
        subtitle="Real-world lessons on software development, architecture decisions, and building scalable digital products. Written by engineers who build for a living."
      />

      <section className="px-4 sm:px-6 pb-16 md:pb-24">
        <div className="container mx-auto max-w-7xl">
          {/* Featured post */}
          {posts.length > 0 && (
            <Link href={`/blog/${posts[0].slug || posts[0]._id}`} className="group block mb-10">
              <Card className="p-5 sm:p-8 md:p-10 group-hover:border-primary/40 group-hover:-translate-y-1 transition-all duration-300">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[posts[0].category] || 'bg-primary/10 text-primary border-primary/20'}`}>
                        {posts[0].category}
                      </span>
                      <SectionBadge variant="gold">Featured</SectionBadge>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-snug group-hover:text-gradient transition-colors">{posts[0].title}</h2>
                    <p className="text-body leading-relaxed mb-6">{posts[0].excerpt}</p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                      <span className="font-medium text-foreground">{posts[0].author}</span>
                      <span className="flex items-center gap-1.5 text-muted-foreground"><Clock size={13} /> {posts[0].readTime} min read</span>
                      <span className="text-muted-foreground">{new Date(posts[0].createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                  </div>
                  <div className="hidden md:flex items-center justify-center h-48 rounded-2xl bg-gradient-to-br from-primary/10 via-card to-cyan/5 border border-border relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
                    <BookOpen size={64} className="text-primary/30 relative z-10" />
                  </div>
                </div>
              </Card>
            </Link>
          )}

          {/* Grid */}
          {posts.length > 1 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.slice(1).map(post => (
                <Link key={post._id} href={`/blog/${post.slug || post._id}`} className="group block">
                  <Card className="h-full flex flex-col p-6 group-hover:-translate-y-1 group-hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${categoryColors[post.category] || 'bg-primary/10 text-primary border-primary/20'}`}>
                        {post.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock size={12} /> {post.readTime} min
                      </div>
                    </div>
                    <h2 className="text-base font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">{post.title}</h2>
                    <p className="text-sm text-body leading-relaxed mb-5 flex-grow">{post.excerpt}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <p className="text-xs font-semibold text-foreground">{post.author}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                      <ArrowRight size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
                    </div>
                    {post.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {post.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="flex items-center gap-1 text-xs text-muted-foreground px-2 py-0.5 bg-muted border border-border rounded-md">
                            <Tag size={9} /> {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </Card>
                </Link>
              ))}
            </div>
          )}

          {posts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground mb-3">No posts published yet.</p>
              <p className="text-body text-sm">Check back soon — we&apos;re writing our first batch of articles.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Have a Project"
        titleGradient="to Discuss?"
        description="Reading our articles is great — but we'd love to help you apply these insights to your specific situation."
        buttonText="Get in Touch"
      />
    </div>
  );
}
