import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Users } from 'lucide-react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';
import { SocialIcon } from './ui/SocialIcon';

export function CommunitySection() {
  const { community } = siteContent;

  return (
    <section id="community" tabIndex={-1} aria-labelledby="community-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="community-heading"
          eyebrow={community.eyebrow}
          title={community.heading}
          subtitle={community.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Discord Invite Card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <Card className="flex h-full flex-col justify-between p-6 sm:p-8 border-[#5865F2]/40 bg-gradient-to-br from-[#17173a]/90 via-[#120e28]/90 to-[#191130]/90">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5865F2] text-white shadow-[0_8px_24px_rgba(88,101,242,0.5)]">
                      <SocialIcon id="discord" className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {community.discordCard.serverName}
                      </h3>
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-cyan)]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        {community.discordCard.fanNameLabel} {community.discordCard.fanName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Member & Online Badges */}
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3.5 py-1.5 text-xs font-semibold text-white">
                    <Users className="h-3.5 w-3.5 text-[var(--color-accent-purple)]" aria-hidden="true" />
                    {community.discordCard.memberCount}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    {community.discordCard.onlineCount}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[var(--color-text-muted)] sm:text-base">
                  {community.discordCard.description}
                </p>
              </div>

              <div className="mt-8">
                <Button href={community.discordCard.inviteHref} size="lg" className="w-full sm:w-auto">
                  <SocialIcon id="discord" className="h-5 w-5" />
                  {community.discordCard.inviteLabel}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Community Rules List */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <Card hover={false} className="h-full p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-accent-cyan)]/15 text-[var(--color-accent-cyan)]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  {community.rulesHeading}
                </h3>
              </div>

              <ol className="space-y-3">
                {community.rules.map((rule, index) => (
                  <li
                    key={rule}
                    className="flex items-start gap-3.5 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-[var(--color-text-muted)]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-neon-gradient font-display text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{rule}</span>
                  </li>
                ))}
              </ol>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
