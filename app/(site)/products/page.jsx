import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContentCard from '@/components/sections/ContentCard';
import CTASection from '@/components/ui/CTASection';
import { products } from '@/lib/content/products';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Products — FlowOps, PulseDesk & InsightHub',
  description: 'SaaS products from Smartvings: FlowOps for operations, PulseDesk for customer support and InsightHub for data and analytics.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <section className="hero-bg border-b">
        <div className="container py-[var(--space-section-sm)]">
          <Breadcrumbs items={[{ name: 'Products', href: '/products' }]} />
          <p className="eyebrow mb-3">Our products</p>
          <h1 className="text-display max-w-[20ch] text-foreground">SaaS products built for real-world problems</h1>
          <p className="mt-4 max-w-measure text-lead text-body">
            Operations, support and analytics platforms designed by the same team that builds software for our clients.
          </p>
        </div>
      </section>

      <section aria-label="Products" className="container py-section">
        <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, n) => (
            <ContentCard priority={n === 0} key={p.slug} href={`/products/${p.slug}`} image={p.image} tag={p.kind} title={p.name} description={p.short} cta="View product" />
          ))}
        </div>
      </section>

      <CTASection
        title="Need something tailored?"
        titleGradient="We build custom software too."
        description="If none of these fit exactly, we can customise a product or build your own platform from scratch."
        buttonText="Talk to our team"
        secondaryText="Our services"
        secondaryHref="/services"
      />
    </>
  );
}
