export const revalidate = 3600; // revalidate cache every hour

import PortfolioClient from './PortfolioClient';
import { connectDB } from '@/lib/db';
import Project from '@/models/Project';

export const metadata = {
  title: 'Portfolio | 50+ Enterprise Software Projects & Case Studies',
  description: 'Explore Smartvings\' portfolio of 50+ enterprise software projects — FinTech trading platforms, healthcare dashboards, SaaS products, e-commerce systems & EdTech solutions. Real results, real clients.',
  openGraph: {
    title: 'Smartvings Portfolio | Enterprise Software Projects & Case Studies',
    description: '50+ delivered projects across FinTech, Healthcare, SaaS, E-Commerce, EdTech & Logistics. See what we build.',
    url: 'https://smartvings.com/portfolio',
  },
  alternates: { canonical: 'https://smartvings.com/portfolio' },
};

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
  return <PortfolioClient initialProjects={projects} />;
}
