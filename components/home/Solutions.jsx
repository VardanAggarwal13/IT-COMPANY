import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { solutions } from '@/lib/site';
import { cn } from '@/lib/utils';
import { solutionIcons } from './icons';
import SectionHeading from './SectionHeading';

const tintClass = {
  blue: 'bg-tint-blue border-primary/10',
  indigo: 'bg-tint-indigo border-violet-500/10',
  orange: 'bg-tint-orange border-orange-500/10',
};
const iconClass = {
  blue: 'bg-primary/10 text-primary',
  indigo: 'bg-violet-500/10 text-violet-600',
  orange: 'bg-orange-500/10 text-orange-600',
};

export default function Solutions() {
  return (
    <section aria-labelledby="solutions-title" className="container py-section">
      <SectionHeading
        id="solutions-title"
        eyebrow="What We Do"
        title={<>Technology Solutions<br className="hidden sm:block" /> for What&apos;s Next</>}
        description="We combine product thinking, domain expertise and cutting-edge technology to build solutions that solve real business problems."
        href="/services"
        linkLabel="View All Services"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {solutions.map((s) => {
          const Icon = solutionIcons[s.icon];
          return (
            <article
              key={s.id}
              className={cn('group relative flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover', tintClass[s.tint])}
            >
              <div className="mb-5 flex items-start justify-between">
                <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl', iconClass[s.tint])}>
                  <Icon className="h-5 w-5" />
                </span>
                <Link
                  href={s.href}
                  aria-label={`Learn more about ${s.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-primary shadow-sm transition-colors hover:bg-primary hover:text-white before:absolute before:inset-0 before:content-['']"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">{s.desc}</p>
              <ul className="mt-5 space-y-2.5 border-t border-black/5 pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-foreground/90">
                    <Check className="h-4 w-4 shrink-0 text-primary" strokeWidth={2.5} /> {p}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
