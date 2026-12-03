import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import DetailHero from '@/components/sections/DetailHero';
import FeatureGrid from '@/components/sections/FeatureGrid';
import ProcessList from '@/components/sections/ProcessList';
import FaqList from '@/components/sections/FaqList';
import ContentCard from '@/components/sections/ContentCard';
import SectionHeading from '@/components/home/SectionHeading';
import JsonLd from '@/components/seo/JsonLd';
import CTASection from '@/components/ui/CTASection';
import { Badge } from '@/components/ui/badge';
import { services, getService, serviceGroups } from '@/lib/content/services';
import { pageMetadata, serviceJsonLd, faqJsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const service = getService(params.slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.title} Services`,
    description: `${service.tagline} ${service.short}`,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default function ServicePage({ params }) {
  const service = getService(params.slug);
  if (!service) notFound();

  const group = serviceGroups.find((g) => g.id === service.group);
  const related = service.related.map(getService).filter(Boolean);
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({ name: service.title, description: service.short, path, image: service.image }),
          faqJsonLd(service.faqs),
        ]}
      />
      <DetailHero
        crumbs={[{ name: 'Services', href: '/services' }, { name: service.title, href: path }]}
        eyebrow={group?.title}
        title={service.title}
        lead={service.tagline}
        image={service.image}
        imageAlt={`${service.title} at Smartvings`}
        secondary={{ href: '/portfolio', label: 'See our work' }}
      />

      <section aria-labelledby="overview-title" className="container grid gap-[var(--space-stack)] py-section lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 id="overview-title" className="text-h2 mb-3 text-foreground">Overview</h2>
          <div className="space-y-3">
            {service.overview.map((p) => (
              <p key={p.slice(0, 24)} className="text-base leading-relaxed text-body">{p}</p>
            ))}
          </div>
        </div>
        <aside className="rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
          <h3 className="text-base font-semibold text-foreground">What you can expect</h3>
          <ul className="mt-3 space-y-2.5">
            {service.outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-sm text-body">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> {o}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <FeatureGrid id="offerings-title" eyebrow="What we deliver" title={`${service.title}, in detail`} items={service.offerings} className="pt-0" />

      <section aria-labelledby="stack-title" className="container pb-section">
        <h2 id="stack-title" className="eyebrow mb-3">Technology we use</h2>
        <ul className="flex flex-wrap gap-2">
          {service.stack.map((t) => (
            <li key={t}><Badge variant="outline" className="px-3 py-1 text-[0.8125rem]">{t}</Badge></li>
          ))}
        </ul>
      </section>

      <ProcessList steps={service.process} />

      <section aria-labelledby="faq-title" className="container grid gap-[var(--space-stack)] py-section lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions we often hear" className="lg:mb-0" />
        <FaqList faqs={service.faqs} />
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="container pb-section">
          <SectionHeading id="related-title" eyebrow="Related" title="Explore related services" href="/services" linkLabel="All services" />
          <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <ContentCard key={s.slug} href={`/services/${s.slug}`} image={s.image} title={s.title} description={s.short} />
            ))}
          </div>
        </section>
      )}

      <CTASection
        title={`Ready to talk about ${service.title.toLowerCase()}?`}
        description="Tell us about your goals. We'll reply within one business day with questions and a practical next step."
        buttonText="Start a project"
      />
    </>
  );
}
