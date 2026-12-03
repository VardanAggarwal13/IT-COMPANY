import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

// Hero for detail pages: breadcrumb trail, headline, lead copy, CTAs and a supporting image.
export default function DetailHero({ crumbs, eyebrow, title, lead, image, imageAlt = '', cta = { href: '/contact', label: 'Start a project' }, secondary, children }) {
  return (
    <section className="hero-bg border-b">
      <div className="container grid items-center gap-[var(--space-stack)] py-[var(--space-section-sm)] lg:grid-cols-[1.1fr_1fr] lg:gap-[calc(var(--gutter)*2)]">
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
          <h1 className="text-display text-foreground">{title}</h1>
          {lead && <p className="mt-4 max-w-measure text-lead text-body">{lead}</p>}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={cta.href}>
                {cta.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            {secondary && (
              <Button asChild size="lg" variant="outline">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            )}
          </div>
          {children}
        </div>
        {image && (
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border bg-muted shadow-card">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}
