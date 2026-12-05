import { motion } from 'framer-motion';
import { Check, Crown, Heart } from 'lucide-react';
import { useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';

export function SupportTiers() {
  const { support } = siteContent;
  const [notice, setNotice] = useState(null);

  return (
    <section id="support" tabIndex={-1} aria-labelledby="support-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="support-heading"
          eyebrow={support.eyebrow}
          title={support.heading}
          subtitle={support.subtitle}
        />

        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mb-8 max-w-2xl rounded-xl border border-[var(--color-accent-purple)]/45 bg-[var(--color-accent-purple)]/15 px-4 py-3 text-center text-sm text-white"
          >
            <strong className="text-[var(--color-accent-cyan)]">{notice}:</strong>{' '}
            {support.demoToastMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {support.tiers.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex"
            >
              <Card
                className={`relative flex w-full flex-col justify-between p-6 sm:p-8 ${
                  tier.featured
                    ? 'border-[var(--color-accent-pink)]/70 bg-gradient-to-b from-[#1d1439]/90 to-[#110d24]/90 shadow-[0_0_45px_-12px_rgba(236,72,153,0.45)]'
                    : ''
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-neon-gradient px-4 py-1 font-display text-xs font-bold tracking-wider text-white uppercase shadow-lg">
                    {tier.badge}
                  </span>
                )}

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {tier.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-black text-white">
                      {tier.price}
                    </span>
                    <span className="text-sm text-[var(--color-text-muted)]">
                      {tier.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[var(--color-text-muted)]">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-sm text-[var(--color-text)]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                          aria-hidden="true"
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    variant={tier.featured ? 'primary' : 'secondary'}
                    onClick={() => setNotice(tier.name)}
                    className="w-full"
                  >
                    <Crown className="h-4 w-4" aria-hidden="true" />
                    {support.joinButtonLabel}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Donate / Tip CTA */}
        <div className="mt-10 flex justify-center">
          <Button
            size="lg"
            variant="primary"
            onClick={() => setNotice(support.donateButtonLabel)}
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            {support.donateButtonLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}
