import { motion } from 'framer-motion';
import { Briefcase, Mail, Sparkles } from 'lucide-react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function SponsorsSection() {
  const { sponsors } = siteContent;

  return (
    <section id="sponsors" tabIndex={-1} aria-labelledby="sponsors-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="sponsors-heading"
          eyebrow={sponsors.eyebrow}
          title={sponsors.heading}
          subtitle={sponsors.subtitle}
        />

        {/* Sponsor Logo Placeholder Row */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {sponsors.logos.map((logo, idx) => (
            <motion.div
              key={logo.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <Card className="p-3">
                <ImagePlaceholder
                  label={logo.label}
                  size={logo.size}
                  aspectRatio={logo.aspectRatio}
                  compact
                />
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Past Collaborations + Business Inquiries CTA */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Card hover={false} className="p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-[var(--color-accent-cyan)]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-white">
                {sponsors.pastCollabsHeading}
              </h3>
            </div>
            <div className="space-y-3">
              {sponsors.pastCollabs.map((collab) => (
                <div
                  key={collab.title}
                  className="flex flex-col justify-between gap-1 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center"
                >
                  <span className="font-display text-sm font-semibold text-white sm:text-base">
                    {collab.title}
                  </span>
                  <span className="text-xs font-medium text-[var(--color-accent-pink)]">
                    {collab.role}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between border-[var(--color-accent-purple)]/45 bg-gradient-to-br from-[#191238]/90 to-[#110d24]/90 p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-neon-gradient text-white">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {sponsors.businessCta.heading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {sponsors.businessCta.description}
              </p>
              <p className="mt-3 font-mono text-xs text-[var(--color-accent-cyan)] sm:text-sm">
                {sponsors.businessCta.email}
              </p>
            </div>

            <div className="mt-6">
              <Button href={`mailto:${sponsors.businessCta.email}`} className="w-full">
                <Mail className="h-4 w-4" aria-hidden="true" />
                {sponsors.businessCta.buttonLabel}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
