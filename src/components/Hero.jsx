import { motion } from 'framer-motion';
import { ChevronDown, Play, Sparkles, UserPlus } from 'lucide-react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SocialIcon } from './ui/SocialIcon';

export function Hero() {
  const { hero, socials } = siteContent;

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Hero Background Placeholder Layer */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl border border-white/10 bg-[#0c0a1a]/75 p-6 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-14">
          {/* Background Placeholder Banner Strip */}
          <div className="mb-8">
            <ImagePlaceholder
              label={hero.background.label}
              size={hero.background.size}
              aspectRatio="21/5"
              className="min-h-[96px] opacity-85"
              badge="Background Slot"
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="flex flex-col items-start gap-6 lg:col-span-7"
            >
              {/* Animated LIVE NOW / OFFLINE Badge */}
              <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  {hero.isLive && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-pink)] opacity-80" />
                  )}
                  <span
                    className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                      hero.isLive ? 'bg-[var(--color-accent-pink)]' : 'bg-slate-400'
                    }`}
                  />
                </span>
                <span
                  className={`font-display text-xs font-bold tracking-widest uppercase ${
                    hero.isLive ? 'text-[var(--color-accent-pink)]' : 'text-slate-300'
                  }`}
                >
                  {hero.isLive ? hero.liveLabel : hero.offlineLabel}
                </span>
                <span className="hidden h-3 w-px bg-white/15 sm:inline-block" aria-hidden="true" />
                <span className="text-xs text-[var(--color-text-muted)]">
                  {hero.streamStatusNote}
                </span>
              </div>

              <div className="space-y-4">
                <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[var(--color-accent-cyan)] uppercase">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {hero.tagline}
                </p>
                <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                  <span className="text-neon-gradient">{hero.name}</span>
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
                  {hero.description}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Button href={hero.primaryCta.href} size="lg">
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  {hero.primaryCta.label}
                </Button>
                <Button href={hero.secondaryCta.href} variant="secondary" size="lg">
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  {hero.secondaryCta.label}
                </Button>
              </div>

              {/* Social Icon Row */}
              <div className="pt-2">
                <ul className="flex flex-wrap items-center gap-2.5" aria-label="Social links">
                  {socials.map((social) => (
                    <li key={social.id}>
                      <a
                        href={social.url}
                        aria-label={`${social.name}: ${social.handle}`}
                        title={`${social.name} — ${social.handle}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--color-text-muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-accent-cyan)]/60 hover:bg-[var(--color-accent-purple)]/20 hover:text-white"
                      >
                        <SocialIcon id={social.id} className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right Avatar / Model Placeholder Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
              className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-neon-gradient opacity-25 blur-2xl"
              />
              <div className="relative rounded-3xl border border-[var(--color-border-strong)] bg-[#110e24]/90 p-3 shadow-2xl">
                <ImagePlaceholder
                  label={hero.avatar.label}
                  size={hero.avatar.size}
                  aspectRatio={hero.avatar.aspectRatio}
                  badge="Main Model"
                />
              </div>
            </motion.div>
          </div>

          {/* Scroll-Down Indicator */}
          <div className="mt-10 flex justify-center">
            <a
              href="#stats"
              className="group inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-widest text-[var(--color-text-subtle)] uppercase transition hover:text-[var(--color-accent-cyan)]"
            >
              <span>{hero.scrollIndicator}</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
