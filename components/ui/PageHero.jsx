import { cn } from '@/lib/utils';

const PageHero = ({ badge, title, subtitle, align = 'left', children, className = '' }) => {
  const centered = align === 'center';
  return (
    <section className={cn('hero-bg relative overflow-hidden border-b', className)}>
      <div className="container py-section">
        <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          {badge && <p className="eyebrow mb-4">{badge}</p>}
          <h1 className="text-display text-foreground">{title}</h1>
          {subtitle && (
            <p className={cn('mt-5 text-lead text-body', centered ? 'mx-auto max-w-2xl' : 'max-w-xl')}>{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
