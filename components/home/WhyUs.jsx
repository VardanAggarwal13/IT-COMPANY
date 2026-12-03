import { whyUs, techStack } from '@/lib/site';
import { whyIcons, techIcons } from './icons';
import SectionHeading from './SectionHeading';

export default function WhyUs() {
  return (
    <>
      <section aria-labelledby="why-title" className="container py-section">
        <SectionHeading
          id="why-title"
          eyebrow="Why Smartvings"
          title="A Partner for Long-Term Success"
          href="/about"
          linkLabel="About Us"
        />
        <ul className="grid gap-4 rounded-2xl border bg-card p-5 shadow-card sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {whyUs.map((w) => {
            const Icon = whyIcons[w.icon];
            return (
              <li key={w.title} className="flex items-start gap-4 p-1.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{w.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-body">{w.desc}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="tech-title" className="container py-section-sm">
        <h2 id="tech-title" className="eyebrow mb-6">Technology Ecosystem</h2>
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-slate-500">
          {techStack.map((t) => {
            const Icon = techIcons[t.icon];
            return (
              <li key={t.name} className="flex items-center gap-2.5 text-lg font-semibold transition-colors hover:text-foreground">
                <Icon className="h-7 w-7" aria-hidden="true" />
                <span>{t.name}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
