import { Image as ImageIcon } from 'lucide-react';

/**
 * Reusable styled placeholder box for every visual slot in the template.
 * Guarantees zero external image URLs while clearly communicating the
 * intended asset name, recommended pixel dimensions, and aspect ratio.
 */
export function ImagePlaceholder({
  label,
  size,
  aspectRatio = '16/9',
  className = '',
  compact = false,
  badge,
  children,
}) {
  return (
    <div
      role="img"
      aria-label={`${label}${size ? ` (${size})` : ''}`}
      style={{ aspectRatio }}
      className={`group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[var(--color-accent-purple)]/40 bg-gradient-to-br from-[#16122c] via-[#100d21] to-[#19102d] text-center shadow-inner transition-colors duration-300 hover:border-[var(--color-accent-pink)]/65 ${className}`}
    >
      {/* Subtle inner grid + neon corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(168,85,247,0.35), transparent 45%), radial-gradient(circle at 80% 80%, rgba(34,211,238,0.28), transparent 45%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
        }}
      />

      {badge && (
        <span className="absolute top-3 left-3 z-10 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[var(--color-accent-cyan)] backdrop-blur-md">
          {badge}
        </span>
      )}

      <div className={`relative z-10 flex flex-col items-center justify-center ${compact ? 'gap-1 px-2 py-1' : 'gap-2 px-4 py-3'}`}>
        {!compact && (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--color-accent-purple)] transition-transform duration-300 group-hover:scale-110 group-hover:text-[var(--color-accent-cyan)]">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
        )}
        <span
          className={`font-display font-semibold tracking-tight text-[var(--color-text)] ${
            compact ? 'text-[11px] leading-tight' : 'text-sm sm:text-base'
          }`}
        >
          {label}
        </span>
        {size && (
          <span
            className={`rounded-full border border-white/10 bg-black/40 font-mono text-[var(--color-text-muted)] ${
              compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2.5 py-0.5 text-xs'
            }`}
          >
            {size}
          </span>
        )}
      </div>

      {children}
    </div>
  );
}
