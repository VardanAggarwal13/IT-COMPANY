import SectionHeading from '@/components/home/SectionHeading';

export default function ProcessList({ id = 'process-title', steps, title = 'How we work', eyebrow = 'Our process' }) {
  return (
    <section aria-labelledby={id} className="container py-section">
      <SectionHeading id={id} eyebrow={eyebrow} title={title} />
      <ol className="grid gap-[calc(var(--gutter)*0.75)] sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="relative rounded-2xl border bg-card p-[calc(var(--gutter)*0.9)] shadow-card">
            <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
            <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-body">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
