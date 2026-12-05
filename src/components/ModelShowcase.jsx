import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { siteContent } from '../content';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function ModelShowcase() {
  const { modelShowcase } = siteContent;
  const [activeTab, setActiveTab] = useState(modelShowcase.tabs[0].id);

  return (
    <section id="model" tabIndex={-1} aria-labelledby="model-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="model-heading"
          eyebrow={modelShowcase.eyebrow}
          title={modelShowcase.heading}
          subtitle={modelShowcase.subtitle}
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Model showcase views"
          className="mx-auto mb-10 flex w-fit flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
        >
          {modelShowcase.tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-xl px-4 py-2 font-display text-sm font-semibold transition-all cursor-pointer ${
                  selected
                    ? 'bg-neon-gradient text-white shadow-[0_4px_18px_rgba(168,85,247,0.45)]'
                    : 'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panels */}
        <AnimatePresence mode="wait">
          {activeTab === 'fullbody' && (
            <motion.div
              key="fullbody"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <Card hover={false} className="p-6 sm:p-8 lg:p-10">
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className="mx-auto w-full max-w-sm lg:col-span-5">
                    <ImagePlaceholder
                      label={modelShowcase.fullBody.image.label}
                      size={modelShowcase.fullBody.image.size}
                      aspectRatio={modelShowcase.fullBody.image.aspectRatio}
                      badge="Live2D Rig"
                    />
                  </div>
                  <div className="space-y-6 lg:col-span-7">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                        {modelShowcase.fullBody.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                        {modelShowcase.fullBody.description}
                      </p>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {modelShowcase.fullBody.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-[var(--color-text)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-cyan)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'expressions' && (
            <motion.div
              key="expressions"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6"
            >
              {modelShowcase.expressions.map((exp) => (
                <Card key={exp.id} className="p-3 sm:p-4">
                  <ImagePlaceholder
                    label={exp.label}
                    size={exp.size}
                    aspectRatio="1/1"
                    badge={exp.mood}
                  />
                </Card>
              ))}
            </motion.div>
          )}

          {activeTab === 'outfits' && (
            <motion.div
              key="outfits"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-6 md:grid-cols-3"
            >
              {modelShowcase.outfits.map((outfit) => (
                <Card key={outfit.id} className="flex flex-col p-4 sm:p-5">
                  <ImagePlaceholder
                    label={outfit.image.label}
                    size={outfit.image.size}
                    aspectRatio={outfit.image.aspectRatio}
                    badge={outfit.tag}
                  />
                  <div className="mt-4 space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-white">
                      {outfit.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)]">
                      {outfit.description}
                    </p>
                  </div>
                </Card>
              ))}
            </motion.div>
          )}

          {activeTab === 'emotes' && (
            <motion.div
              key="emotes"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8"
            >
              {modelShowcase.emotes.map((emote) => (
                <Card key={emote.id} className="p-3">
                  <ImagePlaceholder
                    label={emote.label}
                    size={emote.size}
                    aspectRatio="1/1"
                    compact
                  />
                </Card>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Credit Line */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-purple)]/30 bg-[var(--color-accent-purple)]/10 px-5 py-2 text-sm font-medium text-[var(--color-text-muted)]">
            <Sparkles className="h-4 w-4 text-[var(--color-accent-pink)]" aria-hidden="true" />
            <span>{modelShowcase.creditLine}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
