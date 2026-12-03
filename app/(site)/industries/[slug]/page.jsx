import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import DetailHero from '@/components/sections/DetailHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ContentCard from '@/components/sections/ContentCard';
import SectionHeading from '@/components/home/SectionHeading';
import CTASection from '@/components/ui/CTASection';
import { industries, getIndustry } from '@/lib/content/industries';
import { getService } from '@/lib/content/services';
import { caseStudies } from '@/lib/content/case-studies';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export function generateMetadata({ params }) {
  const industry = getIndustry(params.slug);
  if (!industry) return {};
  return pageMetadata({
    title: `${industry.name} Software Development`,
    description: `${industry.headline} ${industry.short}`,
    path: `/industries/${industry.slug}`,
    image: industry.image,
  });
}

export default function IndustryPage({ params }) {
  const industry = getIndustry(params.slug);
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;
  const services = industry.services.map(getService).filter(Boolean);
  const work = caseStudies.filter((c) => c.industry === industry.slug);

  return (
    <>
      <DetailHero
        crumbs={[{ name: 'Industries', href: '/industries' }, { name: industry.name, href: path }]}
        eyebrow="Industry"
        title={industry.name}
        lead={industry.headline}
        image={industry.image}
        imageAlt={`${industry.name} software projects`}
        secondary={{ href: '/portfolio', label: 'See our work' }}
      />

      <section aria-labelledby="overview-title" className="container grid gap-[var(--space-stack)] py-section lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="overview-title" className="text-h2 mb-3 text-foreground">How we help</h2>
          <p className="text-base leading-relaxed text-body">{industry.overview}</p>
        </div>
        <aside className="rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
          <h3 className="text-base font-semibold text-foreground">What we build</h3>
          <ul className="mt-3 space-y-2.5">
            {industry.solutions.map((s) => (
              <li key={s} className="flex items-start gap-2.5 text-sm text-body">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> {s}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <FeatureGrid id="challenges-title" eyebrow="Challenges" title={`What matters most in ${industry.name}`} items={industry.challenges} className="pt-0" />

      {services.length > 0 && (
        <section aria-labelledby="services-title" className="container pb-section">
          <SectionHeading id="services-title" eyebrow="Services" title="How we deliver" href="/services" linkLabel="All services" />
          <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ContentCard key={s.slug} href={`/services/${s.slug}`} image={s.image} title={s.title} description={s.short} />
            ))}
          </div>
        </section>
      )}

      {work.length > 0 && (
        <section aria-labelledby="work-title" className="container pb-section">
          <SectionHeading id="work-title" eyebrow="Case studies" title={`${industry.name} work`} href="/portfolio" linkLabel="All work" />
          <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
            {work.map((c) => (
              <ContentCard key={c.slug} href={`/portfolio/${c.slug}`} image={c.image} tag={c.tag} title={c.title} description={c.short} cta="Read case study" />
            ))}
          </div>
        </section>
      )}

      <CTASection
        title={`Building in ${industry.name}?`}
        titleGradient="Let's talk."
        description="Share your goals and constraints. We'll respond within one business day."
        buttonText="Start a project"
      />
    </>
  );
}
