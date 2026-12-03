import { processSteps as steps } from '@/lib/site';
import { cn } from '@/lib/utils';
import SectionHeading from './SectionHeading';

const shades = [
  'bg-primary text-white',
  'bg-violet-500 text-white',
  'bg-violet-400 text-white',
  'bg-sky-300 text-white',
  'bg-blue-200 text-primary',
];

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="container py-section">
      <SectionHeading
        id="process-title"
        eyebrow="Our Process"
        title="From Idea to Impact"
        description="A structured and collaborative process to turn your vision into a successful digital product."
        href="/about"
        linkLabel="Learn More"
      />
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-3">
        {steps.map((s, i) => (
          <li key={s.n} className="relative flex items-start gap-4 lg:flex-col lg:gap-3">
            <div className="flex items-center lg:w-full">
              <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold shadow-sm', shades[i])}>
                {s.n}
              </span>
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="ml-3 hidden h-px flex-1 border-t border-dashed border-primary/30 lg:block" />
              )}
            </div>
            <div className="lg:pr-4">
              <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-body">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
