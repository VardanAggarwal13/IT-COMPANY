export const revalidate = 3600; // revalidate cache every hour

import PortfolioClient from './PortfolioClient';
import ContentCard from '@/components/sections/ContentCard';
import SectionHeading from '@/components/home/SectionHeading';
import { caseStudies } from '@/lib/content/case-studies';
import { pageMetadata } from '@/lib/seo';
import { connectDB } from '@/lib/db';
import Project from '@/models/Project';

export const metadata = pageMetadata({
  title: 'Our Work — Case Studies & Delivered Projects',
  description:
    'Case studies and delivered projects from Smartvings across FinTech, healthcare, e-commerce, logistics and SaaS. See the problems we solve and the results we achieve.',
  path: '/portfolio',
});

async function getProjects() {
  try {
    await connectDB();
    const projects = await Project.find({}).sort({ order: 1, createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(projects));
  } catch {
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await getProjects();
  const featured = (
    <section aria-labelledby="case-studies-title" className="container pb-section">
      <SectionHeading id="case-studies-title" eyebrow="Case studies" title="Featured work" />
      <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((c, n) => (
          <ContentCard priority={n === 0} key={c.slug} href={`/portfolio/${c.slug}`} image={c.image} tag={c.tag} title={c.title} description={c.short} cta="Read case study" />
        ))}
      </div>
    </section>
  );
  return <PortfolioClient initialProjects={projects} featured={featured} />;
}
