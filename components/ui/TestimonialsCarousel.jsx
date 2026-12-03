'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

function initials(name = '') {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
}

export default function TestimonialsCarousel({ testimonials = [], heading }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: testimonials.length > 3, slidesToScroll: 1 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    sync();
    emblaApi.on('select', sync).on('reInit', sync);
    return () => { emblaApi.off('select', sync).off('reInit', sync); };
  }, [emblaApi, sync]);

  if (!testimonials.length) return null;

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-4 sm:mb-6">
        {heading}
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={() => emblaApi?.scrollPrev()} disabled={!canPrev && testimonials.length <= 3} aria-label="Previous testimonials">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-full" onClick={() => emblaApi?.scrollNext()} disabled={!canNext && testimonials.length <= 3} aria-label="Next testimonials">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-5 flex">
          {testimonials.map((t, i) => (
            <figure key={t._id || i} className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2 lg:basis-1/3">
              <div className={cn('flex h-full flex-col rounded-2xl border bg-card p-6 shadow-card', i === 0 && 'bg-tint-blue')}>
                <Quote className="mb-3 h-7 w-7 fill-primary/15 text-primary/40" aria-hidden="true" />
                <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">“{t.message}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  {t.avatar ? (
                    <Image src={t.avatar} alt="" width={40} height={40} unoptimized className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">{initials(t.name)}</span>
                  )}
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">
                      {t.designation}{t.company ? `, ${t.company}` : ''}
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
