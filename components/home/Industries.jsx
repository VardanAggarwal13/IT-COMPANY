import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { industries } from '@/lib/content/industries';
import { industryIcons } from './icons';
import SectionHeading from './SectionHeading';

export default function Industries() {
  return (
    <section aria-labelledby="industries-title" className="container py-section">
      <SectionHeading
        id="industries-title"
        eyebrow="Industries"
        title="Deep Expertise Across Industries"
        href="/industries"
        linkLabel="Explore All Industries"
      />
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {industries.map((ind) => {
          const Icon = industryIcons[ind.icon];
          return (
            <li key={ind.name}>
              <Link
                href={`/industries/${ind.slug}`}
                className="group block overflow-hidden rounded-xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={ind.image}
                    alt={`${ind.name} software projects`}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                  <span className="flex min-w-0 items-center gap-2 text-[0.8125rem] font-semibold text-foreground">
                    <Icon className="h-4 w-4 shrink-0 text-primary" />
                    <span className="truncate">{ind.name}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
