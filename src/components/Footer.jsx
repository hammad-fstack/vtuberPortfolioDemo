import { siteContent } from '../content';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SocialIcon } from './ui/SocialIcon';

export function Footer() {
  const { footer, navbar, socials, meta } = siteContent;

  return (
    <footer className="border-t border-white/10 bg-[#05040b]/90 pt-14 pb-8 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Logo & Tagline */}
          <div className="space-y-4 md:col-span-5">
            <div className="w-36">
              <ImagePlaceholder
                label={footer.logo.label}
                size={footer.logo.size}
                aspectRatio={footer.logo.aspectRatio}
                compact
                className="rounded-xl py-1"
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
              {footer.tagline}
            </p>
            <p className="text-xs text-[var(--color-text-subtle)]">
              {footer.credits}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              {footer.quickLinksHeading}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {navbar.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[var(--color-text-muted)] transition hover:text-[var(--color-accent-cyan)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* All 7 Social Icons */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              {footer.socialsHeading}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Footer social links">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    aria-label={`${social.name} (${meta.vtuberName})`}
                    title={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--color-text-muted)] transition hover:-translate-y-0.5 hover:border-[var(--color-accent-pink)]/60 hover:bg-[var(--color-accent-purple)]/20 hover:text-white"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Template Credit */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[var(--color-text-subtle)] sm:flex-row">
          <p>{footer.copyright}</p>
          <p className="font-medium text-[var(--color-text-muted)]">
            {footer.templateCredit}
          </p>
        </div>
      </div>
    </footer>
  );
}
