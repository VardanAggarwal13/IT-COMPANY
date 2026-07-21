const Card = ({ children, className = '', glow = false }) => (
  <div className={`bg-card border border-border rounded-2xl transition-all duration-300 ${glow ? 'card-glow' : ''} ${className}`}>
    {children}
  </div>
);

export default Card;
