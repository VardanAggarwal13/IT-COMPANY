import { cn } from '@/lib/utils';
import SectionHeading from '@/components/home/SectionHeading';

// Titled grid of {title, desc} items — used for offerings, challenges, product features, etc.
export default function FeatureGrid({ id, eyebrow, title, description, items, columns = 3, className }) {
  const cols = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[columns];
  return (
    <section aria-labelledby={id} className={cn('container py-section', className)}>
      <SectionHeading id={id} eyebrow={eyebrow} title={title} description={description} />
      <ul className={cn('grid gap-[calc(var(--gutter)*0.75)]', cols)}>
        {items.map((item, i) => (
          <li key={item.title} className="rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
            <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-sm font-bold text-primary" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-body">{item.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
