const SectionBadge = ({ children, variant = 'primary', className = '' }) => {
  const styles = {
    primary: 'bg-primary/10 border-primary/20 text-primary',
    cyan: 'bg-cyan/10 border-cyan/20 text-cyan',
    gold: 'bg-gold/10 border-gold/20 text-gold',
    muted: 'bg-muted border-border text-muted-foreground',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 border rounded-full text-xs font-semibold uppercase tracking-wider ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default SectionBadge;
