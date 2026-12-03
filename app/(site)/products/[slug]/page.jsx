import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import DetailHero from '@/components/sections/DetailHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ContentCard from '@/components/sections/ContentCard';
import SectionHeading from '@/components/home/SectionHeading';
import JsonLd from '@/components/seo/JsonLd';
import CTASection from '@/components/ui/CTASection';
import { products, getProduct } from '@/lib/content/products';
import { pageMetadata } from '@/lib/seo';
import { SITE_URL, absoluteUrl } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProduct(params.slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} — ${product.kind}`,
    description: `${product.headline} ${product.short}`,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default function ProductPage({ params }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const path = `/products/${product.slug}`;
  const others = products.filter((p) => p.slug !== product.slug);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: 'BusinessApplication',
    description: product.overview,
    url: absoluteUrl(path),
    image: product.image,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <>
      <JsonLd data={schema} />
      <DetailHero
        crumbs={[{ name: 'Products', href: '/products' }, { name: product.name, href: path }]}
        eyebrow={product.kind}
        title={product.name}
        lead={product.headline}
        image={product.image}
        imageAlt={`${product.name} product illustration`}
        cta={{ href: '/contact', label: 'Request a demo' }}
        secondary={{ href: '/products', label: 'All products' }}
      />

      <section aria-labelledby="overview-title" className="container grid gap-[var(--space-stack)] py-section lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="overview-title" className="text-h2 mb-3 text-foreground">What is {product.name}?</h2>
          <p className="text-base leading-relaxed text-body">{product.overview}</p>
        </div>
        <aside className="rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
          <h3 className="text-base font-semibold text-foreground">Popular use cases</h3>
          <ul className="mt-3 space-y-2.5">
            {product.useCases.map((u) => (
              <li key={u} className="flex items-start gap-2.5 text-sm text-body">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> {u}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <FeatureGrid id="features-title" eyebrow="Features" title="Everything you need" items={product.features} columns={4} className="pt-0" />

      <section aria-labelledby="more-title" className="container pb-section">
        <SectionHeading id="more-title" eyebrow="More products" title="Explore the rest of the suite" href="/products" linkLabel="All products" />
        <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2">
          {others.map((p) => (
            <ContentCard key={p.slug} href={`/products/${p.slug}`} image={p.image} tag={p.kind} title={p.name} description={p.short} cta="View product" />
          ))}
        </div>
      </section>

      <CTASection title={`See ${product.name} in action`} description="Book a walkthrough and we'll show you how it fits your workflow." buttonText="Request a demo" />
    </>
  );
}
