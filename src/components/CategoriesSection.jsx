import { motion } from 'framer-motion';
import { Gamepad2, Ghost, MessageCircleHeart, Mic2, Palette, Users } from 'lucide-react';
import { siteContent } from '../content';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORY_ICONS = {
  gamepad: Gamepad2,
  mic: Mic2,
  message: MessageCircleHeart,
  palette: Palette,
  ghost: Ghost,
  users: Users,
};

export function CategoriesSection() {
  const { categories } = siteContent;

  return (
    <section id="categories" tabIndex={-1} aria-labelledby="categories-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="categories-heading"
          eyebrow={categories.eyebrow}
          title={categories.heading}
          subtitle={categories.subtitle}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.items.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.icon] || Gamepad2;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Card className="h-full p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-neon-gradient text-white shadow-[0_8px_22px_-6px_rgba(168,85,247,0.7)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {cat.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
