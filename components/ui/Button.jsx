const Button = ({ children, variant = 'primary', size = 'default', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

  const variants = {
    primary:   'bg-gradient-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/55 hover:scale-[1.03] active:scale-[0.97]',
    secondary: 'bg-card border border-border text-foreground hover:border-primary/50 hover:bg-muted hover:text-foreground',
    outline:   'border border-border/80 bg-transparent text-foreground hover:border-primary/60 hover:text-primary hover:bg-primary/5',
    ghost:     'hover:bg-white/5 text-body hover:text-foreground',
    cyan:      'bg-gradient-cyan text-white shadow-lg shadow-cyan/25 hover:shadow-cyan/45 hover:scale-[1.03] active:scale-[0.97]',
    danger:    'bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20',
  };

  const sizes = {
    xs:      'h-8 px-3 text-xs',
    sm:      'h-9 px-4 text-sm',
    default: 'h-10 px-5 text-sm',
    lg:      'h-12 px-7 text-[15px]',
    xl:      'h-14 px-9 text-base',
  };

  return (
    <button className={`${base} ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.default} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
