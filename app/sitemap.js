import { getAllPosts } from '@/lib/blog';
import { absoluteUrl } from '@/lib/site';
import { services } from '@/lib/content/services';
import { industries } from '@/lib/content/industries';
import { products } from '@/lib/content/products';
import { caseStudies } from '@/lib/content/case-studies';

export const revalidate = 3600;

// Static pages have no real modification date, so lastModified is omitted rather than faked.
const entry = (path, changeFrequency, priority) => ({ url: absoluteUrl(path), changeFrequency, priority });

export default async function sitemap() {
  const pages = [
    entry('/', 'weekly', 1.0),
    entry('/services', 'monthly', 0.9),
    ...services.map((s) => entry(`/services/${s.slug}`, 'monthly', 0.8)),
    entry('/industries', 'monthly', 0.8),
    ...industries.map((i) => entry(`/industries/${i.slug}`, 'monthly', 0.7)),
    entry('/products', 'monthly', 0.8),
    ...products.map((p) => entry(`/products/${p.slug}`, 'monthly', 0.7)),
    entry('/portfolio', 'weekly', 0.8),
    ...caseStudies.map((c) => entry(`/portfolio/${c.slug}`, 'monthly', 0.7)),
    entry('/about', 'monthly', 0.6),
    entry('/blog', 'weekly', 0.7),
    entry('/contact', 'yearly', 0.6),
    entry('/privacy-policy', 'yearly', 0.2),
    entry('/terms-of-service', 'yearly', 0.2),
  ];

  const posts = (await getAllPosts()).map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: p.updatedAt || p.createdAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
