/**
 * Shared accessible Button primitive supporting primary neon gradient,
 * glass secondary, and subtle ghost variants, rendered as <a> or <button>.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-cyan)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const sizes = {
    sm: 'px-3.5 py-2 text-xs sm:text-sm',
    md: 'px-5 py-2.5 text-sm sm:text-base',
    lg: 'px-6 py-3.5 text-base',
  };

  const variants = {
    primary:
      'bg-neon-gradient text-white shadow-[0_6px_24px_-6px_rgba(236,72,153,0.6)] hover:-translate-y-0.5 hover:shadow-[0_10px_32px_-4px_rgba(168,85,247,0.75)] active:translate-y-0',
    secondary:
      'border border-[var(--color-border-strong)] bg-white/5 text-[var(--color-text)] backdrop-blur-md hover:-translate-y-0.5 hover:border-[var(--color-accent-cyan)]/70 hover:bg-white/10',
    ghost:
      'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-white',
  };

  const classes = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
