import Breadcrumbs from '@/components/layout/Breadcrumbs';
import JsonLd from '@/components/seo/JsonLd';
import ContentCard from '@/components/sections/ContentCard';
import ProcessList from '@/components/sections/ProcessList';
import SectionHeading from '@/components/home/SectionHeading';
import CTASection from '@/components/ui/CTASection';
import { serviceGroups, services, getServicesByGroup } from '@/lib/content/services';
import { pageMetadata } from '@/lib/seo';
import { absoluteUrl } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Services — Software, Cloud, AI, Design & Growth',
  description:
    'Smartvings offers product engineering, UI/UX design, cloud and DevOps, AI automation, digital transformation, marketing and video — delivered by one senior team.',
  path: '/services',
});

const engagementSteps = [
  { title: 'Discover', desc: 'Workshops to align on users, goals, constraints and success measures.' },
  { title: 'Plan', desc: 'A scoped roadmap, architecture decisions and a fixed price before work starts.' },
  { title: 'Build', desc: 'Weekly demos, code review on every change and automated testing.' },
  { title: 'Launch & support', desc: 'Production release, monitoring, documentation and 12 months of bug-fix support.' },
];

export default function ServicesPage() {
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Smartvings services',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: absoluteUrl(`/services/${s.slug}`) })),
  };

  return (
    <>
      <JsonLd data={itemList} />
      <section className="hero-bg border-b">
        <div className="container py-[var(--space-section-sm)]">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }]} />
          <p className="eyebrow mb-3">What we do</p>
          <h1 className="text-display max-w-[20ch] text-foreground">End-to-end services to build, scale and grow your product</h1>
          <p className="mt-4 max-w-measure text-lead text-body">
            Strategy, design, engineering, cloud, AI and growth under one roof — so ideas move from workshop to production without hand-offs.
          </p>
        </div>
      </section>

      {serviceGroups.map((group, gi) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="container scroll-mt-24 py-section">
          <SectionHeading id={`${group.id}-title`} eyebrow="Capability" title={group.title} description={group.desc} />
          <div className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-3">
            {getServicesByGroup(group.id).map((s, n) => (
              <ContentCard priority={gi === 0 && n === 0} key={s.slug} href={`/services/${s.slug}`} image={s.image} title={s.title} description={s.short} />
            ))}
          </div>
        </section>
      ))}

      <ProcessList steps={engagementSteps} title="One process, whatever we build" />
      <CTASection
        title="Not sure which service you need?"
        titleGradient="Let's talk it through."
        description="Book a free 30-minute consultation. We'll listen, ask the right questions and recommend a practical next step."
        buttonText="Book a consultation"
        secondaryText="See our work"
        secondaryHref="/portfolio"
      />
    </>
  );
}
