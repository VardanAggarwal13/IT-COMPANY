import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// Props kept backwards-compatible with the previous dark design (titleGradient is now simply accent text).
const CTASection = ({
  title,
  titleGradient,
  description,
  buttonText = 'Talk to Our Team',
  href = '/contact',
  secondaryText,
  secondaryHref,
  className = '',
}) => (
  <section aria-label="Call to action" className={cn('container py-section', className)}>
    <div className="flex flex-col items-start gap-6 rounded-2xl border border-primary/15 bg-gradient-to-r from-accent via-tint-blue to-accent px-[var(--gutter)] py-[var(--space-section-sm)] sm:px-[calc(var(--gutter)*1.5)] lg:flex-row lg:items-center lg:justify-between">
      <div className="max-w-xl">
        <h2 className="text-h2 text-primary-dark">
          {title} {titleGradient}
        </h2>
        {description && <p className="mt-2 text-sm leading-relaxed text-body">{description}</p>}
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild size="lg">
          <Link href={href}>
            {buttonText} <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
        {secondaryText && secondaryHref && (
          <Button asChild size="lg" variant="outline">
            <Link href={secondaryHref}>{secondaryText}</Link>
          </Button>
        )}
      </div>
    </div>
  </section>
);

export default CTASection;
