import SectionBadge from './SectionBadge';

const PageHero = ({ badge, badgeVariant = 'primary', title, subtitle, align = 'left', children, className = '' }) => {
  const centered = align === 'center';
  return (
    <section className={`relative pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 overflow-hidden ${className}`}>
      {/* Ambient glows */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-cyan/8 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl relative">
        <div className={centered ? 'text-center max-w-4xl mx-auto' : 'max-w-3xl'}>
          {badge && <SectionBadge variant={badgeVariant} className="mb-6">{badge}</SectionBadge>}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-[1.1]">{title}</h1>
          {subtitle && (
            <p className={`text-base sm:text-lg text-body leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>{subtitle}</p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};

export default PageHero;
