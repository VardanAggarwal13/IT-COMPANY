import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const CTASection = ({ title, titleGradient, description, buttonText = 'Get in Touch', href = '/contact', secondaryText, secondaryHref, className = '' }) => (
  <section className={`py-16 sm:py-24 px-4 sm:px-6 ${className}`}>
    <div className="container mx-auto max-w-5xl">
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 via-card to-accent/10 border border-primary/20 px-5 py-10 sm:px-10 sm:py-14 md:p-16 text-center">
        {/* Glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(82,102,255,0.08),transparent_70%)]" />

        <div className="relative z-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            {title}{' '}
            {titleGradient && <span className="text-gradient">{titleGradient}</span>}
          </h2>
          <p className="text-base sm:text-lg text-body mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">{description}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href={href}>
              <Button size="lg">{buttonText} <ArrowRight className="ml-2" size={18} /></Button>
            </Link>
            {secondaryText && secondaryHref && (
              <Link href={secondaryHref}>
                <Button variant="outline" size="lg">{secondaryText}</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
