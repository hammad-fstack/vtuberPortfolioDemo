import { motion } from 'framer-motion';

/**
 * Consistent section header with neon eyebrow pill, display title, and subtitle.
 */
export function SectionHeading({ eyebrow, title, subtitle, align = 'center', id }) {
  const alignClasses = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`mb-12 flex max-w-2xl flex-col gap-3 ${alignClasses}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-purple)]/35 bg-[var(--color-accent-purple)]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent-cyan)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-pink)]" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
        <span className="text-neon-gradient">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
