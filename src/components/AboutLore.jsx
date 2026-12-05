import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { siteContent } from '../content';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function AboutLore() {
  const { about } = siteContent;

  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="about-heading"
          eyebrow={about.eyebrow}
          title={about.heading}
          subtitle={about.subtitle}
        />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Character Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <Card className="p-3 sm:p-4">
              <ImagePlaceholder
                label={about.image.label}
                size={about.image.size}
                aspectRatio={about.image.aspectRatio}
                badge="Character Art"
              />
            </Card>
          </motion.div>

          {/* Profile Card + Lore */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            {/* Structured Profile Grid */}
            <Card hover={false} className="p-6 sm:p-8">
              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {about.profileFields.map((field) => (
                  <div
                    key={field.label}
                    className="rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3"
                  >
                    <dt className="text-[11px] font-semibold tracking-wider text-[var(--color-accent-cyan)] uppercase">
                      {field.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-white">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>

            {/* Short Lore Paragraph */}
            <Card hover={false} className="p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-purple)]/20 text-[var(--color-accent-pink)]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {about.loreHeading}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                {about.loreParagraph}
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
