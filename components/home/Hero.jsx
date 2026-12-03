import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { hero, stats } from '@/lib/site';
import { Button } from '@/components/ui/button';
import DashboardMock from './DashboardMock';

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-bg relative overflow-hidden">
      <div className="container grid items-center gap-[var(--space-stack)] pb-[var(--space-section-sm)] pt-[var(--space-section)] lg:grid-cols-[1.05fr_1fr] lg:gap-[var(--gutter)]">
        <div>
          <p className="eyebrow mb-4">{hero.eyebrow}</p>
          <h1 id="hero-title" className="text-display text-foreground">
            {hero.title} <span className="text-primary">{hero.titleAccent}</span>
          </h1>
          <p className="mt-4 max-w-[32rem] text-lead text-body">{hero.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/contact">
                Start a Project <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/portfolio">Explore Our Work</Link>
            </Button>
          </div>
        </div>

        {/* Device composition */}
        <div className="relative mx-auto w-full max-w-[35rem] pb-4 lg:pb-0" aria-hidden="true">
          <div className="absolute -inset-6 -z-10 rounded-full bg-primary/10 blur-3xl" />

          <div className="absolute -top-4 right-4 z-20 hidden items-center gap-2 rounded-xl border bg-card/95 px-3 py-2 shadow-card backdrop-blur sm:flex animate-float">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <p className="text-[0.625rem] font-semibold leading-tight text-foreground">
              Scalable<br />Secure<br />AI-Ready
            </p>
          </div>

          {/* Laptop */}
          <div className="relative mr-10 sm:mr-14">
            <div className="overflow-hidden rounded-t-xl border-[0.3125rem] border-slate-800 bg-slate-800 shadow-2xl">
              <div className="aspect-[16/10]">
                <DashboardMock />
              </div>
            </div>
            <div className="mx-auto h-2 w-[108%] -translate-x-[4%] rounded-b-xl bg-gradient-to-b from-slate-300 to-slate-400" />
          </div>

          {/* Phone */}
          <div className="absolute -bottom-2 right-0 w-[26%] min-w-[6rem] animate-float-slow">
            <div className="overflow-hidden rounded-[1.125rem] border-[0.25rem] border-slate-800 bg-slate-800 shadow-2xl">
              <div className="aspect-[9/19] bg-white p-2">
                <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-slate-200" />
                <p className="text-[0.4375rem] text-slate-400">Balance</p>
                <p className="mb-2 text-[0.6875rem] font-bold text-slate-800">$48,201</p>
                <DashboardMock variant="compact" className="!h-[38%]" />
                <div className="mt-2 space-y-1.5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="h-3 w-3 rounded-full bg-primary/20" />
                      <span className="h-1.5 flex-1 rounded bg-slate-100" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="container pb-[var(--space-section)]">
        <dl className="grid grid-cols-2 gap-y-6 rounded-2xl border bg-card/80 px-4 py-6 shadow-card backdrop-blur sm:grid-cols-4 sm:py-7">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-4 text-center sm:text-left ${i > 0 ? 'sm:border-l' : ''} ${i === 2 ? 'border-l sm:border-l' : ''}`}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-3xl font-bold text-primary">{s.value}</span>
                <span className="mt-0.5 block text-xs text-body">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
