import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Eye, Play } from 'lucide-react';
import { useState } from 'react';
import { siteContent } from '../content';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function StreamsSection() {
  const { streams } = siteContent;
  const [activeTab, setActiveTab] = useState(streams.tabs[0].id);

  const items = streams.items[activeTab] || [];
  const isShorts = activeTab === 'shorts';

  return (
    <section id="streams" tabIndex={-1} aria-labelledby="streams-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="streams-heading"
          eyebrow={streams.eyebrow}
          title={streams.heading}
          subtitle={streams.subtitle}
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Stream content categories"
          className="mx-auto mb-10 flex w-fit flex-wrap justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md"
        >
          {streams.tabs.map((tab) => {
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
                    ? 'bg-neon-gradient text-white shadow-[0_4px_18px_rgba(236,72,153,0.45)]'
                    : 'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Media Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={`grid gap-6 ${
              isShorts ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {items.map((item) => (
              <Card key={item.id} className="group flex flex-col overflow-hidden p-3.5 sm:p-4">
                <div className="relative">
                  <ImagePlaceholder
                    label={item.thumbnail.label}
                    size={item.thumbnail.size}
                    aspectRatio={item.thumbnail.aspectRatio}
                  >
                    {/* Play Icon Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neon-gradient text-white shadow-xl">
                        <Play className="h-6 w-6 translate-x-0.5 fill-current" />
                      </span>
                    </div>
                    <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {item.duration}
                    </span>
                  </ImagePlaceholder>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                  <h3 className="font-display text-sm font-bold leading-snug text-white sm:text-base line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5 text-[var(--color-accent-cyan)]" aria-hidden="true" />
                      {item.views}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[var(--color-accent-pink)]" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
