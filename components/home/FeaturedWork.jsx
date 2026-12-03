import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '@/lib/content/case-studies';
import { Badge } from '@/components/ui/badge';
import SectionHeading from './SectionHeading';

export default function FeaturedWork() {
  const [lead, ...side] = caseStudies;
  return (
    <section aria-labelledby="work-title" className="container py-section">
      <SectionHeading
        id="work-title"
        eyebrow="Featured Work"
        title="Real Projects. Measurable Impact."
        href="/portfolio"
        linkLabel="View All Case Studies"
      />
      <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Lead case study */}
        <article className="group relative isolate overflow-hidden rounded-2xl bg-slate-900 text-white">
          <Image
            src={lead.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="-z-10 object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900 via-slate-900/60 to-transparent" />
          <div className="flex h-full min-h-[21.25rem] flex-col justify-between p-6 sm:p-8">
            <div>
              <Badge variant="dark" className="mb-4">{lead.tag}</Badge>
              <h3 className="max-w-md text-2xl font-bold leading-tight sm:text-[1.75rem]">{lead.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">{lead.short}</p>
            </div>
            <Link
              href={`/portfolio/${lead.slug}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white before:absolute before:inset-0 before:content-[''] hover:gap-3 transition-all"
            >
              Read Case Study <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        <div className="grid gap-5">
          {side.map((w) => (
            <article
              key={w.slug}
              className="group relative flex overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <Badge className="mb-3">{w.tag}</Badge>
                  <h3 className="text-[0.9375rem] font-semibold leading-snug text-foreground">{w.title}</h3>
                </div>
                <Link
                  href={`/portfolio/${w.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary before:absolute before:inset-0 before:content-[''] hover:gap-2.5 transition-all"
                >
                  Read Case Study <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="relative w-2/5 shrink-0">
                <Image src={w.image} alt="" fill sizes="(min-width: 1024px) 18vw, 40vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
