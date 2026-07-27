'use client';

import { useRef, useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import Card from '@/components/ui/Card';

const AUTOPLAY_MS = 4000;

export default function TestimonialsCarousel({ testimonials }) {
  const trackRef = useRef(null);
  const timerRef = useRef(null);
  const indexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = testimonials.length;

  // Scroll to a card's exact offset — avoids drifting off the browser's
  // scroll-snap points, which is what caused the forward/backward bounce.
  const goToIndex = useCallback((i) => {
    const track = trackRef.current;
    if (!track || count === 0) return;
    const wrapped = ((i % count) + count) % count;
    indexRef.current = wrapped;
    const card = track.children[wrapped];
    if (card) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  }, [count]);

  const restartAutoplay = useCallback(() => {
    clearInterval(timerRef.current);
    if (count <= 1) return;
    timerRef.current = setInterval(() => goToIndex(indexRef.current + 1), AUTOPLAY_MS);
  }, [goToIndex, count]);

  useEffect(() => {
    restartAutoplay();
    return () => clearInterval(timerRef.current);
  }, [restartAutoplay]);

  // Keep the dots in sync with whatever card is actually centered — covers
  // manual drag/swipe as well as button/autoplay navigation.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        let closest = 0;
        let minDist = Infinity;
        Array.from(track.children).forEach((child, i) => {
          const dist = Math.abs(child.offsetLeft - track.scrollLeft);
          if (dist < minDist) { minDist = dist; closest = i; }
        });
        indexRef.current = closest;
        setActiveIndex(closest);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleManual = (dir) => {
    goToIndex(indexRef.current + dir);
    restartAutoplay();
  };

  const handleDot = (i) => {
    goToIndex(i);
    restartAutoplay();
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => clearInterval(timerRef.current)}
      onMouseLeave={restartAutoplay}
    >
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t, i) => (
          <Card
            key={t._id || i}
            className="snap-start shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] p-5 md:p-7 gradient-border hover:-translate-y-1 transition-all duration-300 flex flex-col"
          >
            <div className="flex gap-0.5 mb-5">
              {Array.from({ length: t.rating || 5 }).map((_, j) => (
                <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-body text-sm leading-relaxed mb-6 italic flex-1">&ldquo;{t.message}&rdquo;</p>
            <div className="flex items-center gap-3 pt-5 border-t border-border">
              <div className="w-10 h-10 bg-gradient-primary rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md shadow-primary/20 flex-shrink-0">
                {t.name?.[0] || '?'}
              </div>
              <div>
                <p className="text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-body">{t.designation}{t.company ? `, ${t.company}` : ''}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          type="button"
          onClick={() => handleManual(-1)}
          aria-label="Previous testimonial"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors flex-shrink-0"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-1.5">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleDot(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? 'w-6 bg-primary' : 'w-1.5 bg-border hover:bg-primary/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleManual(1)}
          aria-label="Next testimonial"
          className="w-10 h-10 flex items-center justify-center rounded-full border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors flex-shrink-0"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
