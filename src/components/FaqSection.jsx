import { ChevronDown } from 'lucide-react';
import { siteContent } from '../content';
import { SectionHeading } from './ui/SectionHeading';

export function FaqSection() {
  const { faq } = siteContent;

  return (
    <section id="faq" tabIndex={-1} aria-labelledby="faq-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="faq-heading"
          eyebrow={faq.eyebrow}
          title={faq.heading}
          subtitle={faq.subtitle}
        />

        {/* Native adjacent <details> accordion — no headings inside <summary> */}
        <div className="vt-accordion space-y-3.5">
          {faq.items.map((item) => (
            <details
              key={item.id}
              className="group glass-card rounded-2xl border border-[var(--color-border)] transition-colors open:border-[var(--color-accent-pink)]/50"
            >
              <summary className="flex cursor-pointer items-center gap-3 px-5 py-4 font-display text-base font-semibold text-white transition-colors hover:text-[var(--color-accent-cyan)] sm:px-6 sm:py-5 sm:text-lg">
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-[var(--color-accent-purple)] transition-transform duration-200 -rotate-90 group-open:rotate-0 group-open:text-[var(--color-accent-pink)]"
                  aria-hidden="true"
                />
                <span>{item.question}</span>
              </summary>
              <div className="border-t border-white/10 px-5 pt-3.5 pb-5 pl-13 text-sm leading-relaxed text-[var(--color-text-muted)] sm:px-6 sm:pl-14 sm:text-base">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
