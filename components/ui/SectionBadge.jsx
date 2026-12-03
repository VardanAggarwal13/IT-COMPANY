import { cn } from '@/lib/utils';

const styles = {
  primary: 'bg-accent text-accent-foreground border-primary/15',
  cyan: 'bg-sky-50 text-sky-700 border-sky-200',
  gold: 'bg-amber-50 text-amber-700 border-amber-200',
  muted: 'bg-muted text-muted-foreground border-border',
};

const SectionBadge = ({ children, variant = 'primary', className = '' }) => (
  <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-wider', styles[variant] ?? styles.primary, className)}>
    {children}
  </span>
);

export default SectionBadge;
