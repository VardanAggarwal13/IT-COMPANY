import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContentCard from '@/components/sections/ContentCard';
import CTASection from '@/components/ui/CTASection';
import { industries } from '@/lib/content/industries';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Industries — Software for FinTech, Healthcare, Retail & More',
  description:
    'Domain-aware product engineering for FinTech, healthcare, retail and commerce, logistics, SaaS and hospitality businesses.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <section className="hero-bg border-b">
        <div className="container py-[var(--space-section-sm)]">
          <Breadcrumbs items={[{ name: 'Industries', href: '/industries' }]} />
          <p className="eyebrow mb-3">Industries</p>
          <h1 className="text-display max-w-[20ch] text-foreground">Deep expertise across the industries we serve</h1>
          <p className="mt-4 max-w-measure text-lead text-body">
            Every sector has its own rules, risks and users. We bring domain context to the way we design, build and secure software.
          </p>
        </div>
      </section>

      <section aria-label="Industries" className="container py-section">
        <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i, n) => (
            <ContentCard priority={n === 0} key={i.slug} href={`/industries/${i.slug}`} image={i.image} title={i.name} description={i.short} cta="Explore" />
          ))}
        </div>
      </section>

      <CTASection
        title="Don't see your industry?"
        titleGradient="We likely still help."
        description="Our engineers have shipped across many sectors. Tell us about yours and we'll be honest about fit."
        buttonText="Talk to our team"
      />
    </>
  );
}
