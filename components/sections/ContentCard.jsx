import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Image card linking to a detail page. The whole card is clickable via the stretched link.
export default function ContentCard({ href, image, title, description, tag, cta = 'Learn more', className, imageAlt = '', priority = false }) {
  return (
    <article className={cn('group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover', className)}>
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-[calc(var(--gutter)*0.9)]">
        {tag && <p className="eyebrow mb-1.5">{tag}</p>}
        <h3 className="text-h3 text-foreground">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-body">{description}</p>
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary transition-all before:absolute before:inset-0 before:content-[''] group-hover:gap-2.5"
        >
          {cta} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
