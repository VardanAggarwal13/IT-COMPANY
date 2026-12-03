import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Eyebrow + H2 on the left, optional description / "view all" link on the right.
export default function SectionHeading({ eyebrow, title, description, href, linkLabel, id, className }) {
  return (
    <div className={cn('mb-[var(--space-stack)] flex flex-col gap-3 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-xl">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 id={id} className="text-h2 text-foreground">{title}</h2>
      </div>
      {(description || href) && (
        <div className="flex max-w-md flex-col gap-3 md:items-end md:text-right">
          {description && <p className="text-sm leading-relaxed text-body">{description}</p>}
          {href && (
            <Link href={href} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
              {linkLabel} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
