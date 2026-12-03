import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { products } from '@/lib/content/products';
import { cn } from '@/lib/utils';
import DashboardMock from './DashboardMock';
import SectionHeading from './SectionHeading';

const tone = {
  blue: { chip: 'bg-primary text-white', mock: 'primary', link: 'text-primary' },
  violet: { chip: 'bg-violet-500 text-white', mock: 'violet', link: 'text-violet-600' },
  emerald: { chip: 'bg-emerald-500 text-white', mock: 'emerald', link: 'text-emerald-600' },
};

export default function Products() {
  return (
    <section aria-labelledby="products-title" className="container py-section">
      <SectionHeading
        id="products-title"
        eyebrow="Our Products"
        title="SaaS Projects Built for Real-World Problems"
        href="/products"
        linkLabel="View All Products"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {products.map((p) => {
          const t = tone[p.tone];
          return (
            <article key={p.name} className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover">
              <div className="mb-4 flex items-center gap-3">
                <span className={cn('flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold', t.chip)} aria-hidden="true">
                  {p.name[0]}
                </span>
                <div>
                  <h3 className="text-base font-semibold leading-tight text-foreground">{p.name}</h3>
                  <p className="text-xs text-muted-foreground">{p.kind}</p>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-[1fr_0.9fr] gap-3">
                <div className="flex flex-col">
                  <p className="text-sm leading-relaxed text-body">{p.short}</p>
                  <ul className="mt-4 space-y-1.5">
                    {p.features.slice(0, 3).map((f) => f.title).map((pt) => (
                      <li key={pt} className="flex items-center gap-2 text-xs text-foreground/90">
                        <Check className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2.5} /> {pt}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/products/${p.slug}`} className={cn('mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold before:absolute before:inset-0 before:content-[""]', t.link)}>
                    View Product <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
                <div className="min-h-[9.375rem] self-end">
                  <DashboardMock variant="compact" accent={t.mock} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
