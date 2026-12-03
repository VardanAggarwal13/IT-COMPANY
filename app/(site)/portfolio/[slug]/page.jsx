import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import DetailHero from '@/components/sections/DetailHero';
import ContentCard from '@/components/sections/ContentCard';
import SectionHeading from '@/components/home/SectionHeading';
import CTASection from '@/components/ui/CTASection';
import { Badge } from '@/components/ui/badge';
import { caseStudies, getCaseStudy } from '@/lib/content/case-studies';
import { getService } from '@/lib/content/services';
import { getIndustry } from '@/lib/content/industries';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const study = getCaseStudy(params.slug);
  if (!study) return {};
  return pageMetadata({
    title: `${study.title} — Case Study`,
    description: study.short,
    path: `/portfolio/${study.slug}`,
    image: study.image,
    type: 'article',
  });
}

export default function CaseStudyPage({ params }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  const path = `/portfolio/${study.slug}`;
  const industry = getIndustry(study.industry);
  const services = study.services.map(getService).filter(Boolean);
  const more = caseStudies.filter((c) => c.slug !== study.slug);

  return (
    <>
      <DetailHero
        crumbs={[{ name: 'Our work', href: '/portfolio' }, { name: study.tag, href: path }]}
        eyebrow={`Case study · ${study.tag}`}
        title={study.title}
        lead={study.short}
        image={study.image}
        imageAlt={study.title}
        secondary={{ href: '/portfolio', label: 'All case studies' }}
      />

      <section aria-label="Key results" className="container py-[var(--space-section-sm)]">
        <dl className="grid grid-cols-1 gap-[calc(var(--gutter)*0.75)] rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card sm:grid-cols-3">
          {study.metrics.map((m) => (
            <div key={m.label}>
              <dd className="text-h2 font-bold text-primary">{m.value}</dd>
              <dt className="mt-0.5 text-sm text-body">{m.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label="Case study details" className="container grid gap-[var(--space-stack)] pb-section lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-[var(--space-stack)]">
          <div>
            <h2 className="text-h2 mb-2 text-foreground">The challenge</h2>
            <p className="text-base leading-relaxed text-body">{study.challenge}</p>
          </div>
          <div>
            <h2 className="text-h2 mb-2 text-foreground">Our solution</h2>
            <p className="text-base leading-relaxed text-body">{study.solution}</p>
          </div>
          <div>
            <h2 className="text-h2 mb-3 text-foreground">Results</h2>
            <ul className="space-y-2.5">
              {study.results.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-base text-body">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> {r}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit space-y-[var(--space-stack)] rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
          {industry && (
            <div>
              <h3 className="eyebrow mb-1.5">Industry</h3>
              <Link href={`/industries/${industry.slug}`} className="text-sm font-semibold text-foreground hover:text-primary">{industry.name}</Link>
            </div>
          )}
          <div>
            <h3 className="eyebrow mb-2">Services</h3>
            <ul className="space-y-1.5">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-sm text-body hover:text-primary">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="eyebrow mb-2">Technology</h3>
            <ul className="flex flex-wrap gap-1.5">
              {study.stack.map((t) => (<li key={t}><Badge variant="outline">{t}</Badge></li>))}
            </ul>
          </div>
        </aside>
      </section>

      <section aria-labelledby="more-title" className="container pb-section">
        <SectionHeading id="more-title" eyebrow="More work" title="Other case studies" href="/portfolio" linkLabel="All work" />
        <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2">
          {more.map((c) => (
            <ContentCard key={c.slug} href={`/portfolio/${c.slug}`} image={c.image} tag={c.tag} title={c.title} description={c.short} cta="Read case study" />
          ))}
        </div>
      </section>

      <CTASection title="Want results like these?" description="Tell us about your project and we'll propose a practical plan." buttonText="Start a project" />
    </>
  );
}
