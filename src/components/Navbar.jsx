import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Radio, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { ImagePlaceholder } from './ui/ImagePlaceholder';

export function Navbar() {
  const { navbar, meta } = siteContent;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy with IntersectionObserver fallback + aria-current sync
  useEffect(() => {
    const sectionIds = navbar.links.map((link) => link.href.replace('#', ''));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [navbar.links]);

  // Close mobile menu on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#07060e]/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-[#07060e]/50 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo Placeholder */}
        <a
          href="#home"
          aria-label={`${meta.vtuberName} home`}
          className="w-32 shrink-0 sm:w-36 focus-visible:rounded-xl"
        >
          <ImagePlaceholder
            label={navbar.logo.label}
            size={navbar.logo.size}
            aspectRatio={navbar.logo.aspectRatio}
            compact
            className="rounded-xl py-1"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="nav-scrollspy hidden items-center gap-1 lg:flex">
          {navbar.links.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'target-current border-[var(--color-accent-cyan)]/45 bg-[var(--color-accent-purple)]/15 text-white'
                    : 'border-transparent text-[var(--color-text-muted)] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Watch Live CTA & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Button
            href={navbar.watchLiveHref}
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Radio className="h-4 w-4 animate-pulse" aria-hidden="true" />
            {navbar.watchLiveLabel}
          </Button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[var(--color-accent-purple)]/60 lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#0b0917]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navbar.links.map((link) => {
                const isActive = activeHash === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[var(--color-accent-purple)]/20 text-white border border-[var(--color-accent-purple)]/40'
                        : 'text-[var(--color-text-muted)] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="mt-2 pt-2 border-t border-white/10">
                <Button
                  href={navbar.watchLiveHref}
                  onClick={() => setMobileOpen(false)}
                  className="w-full"
                >
                  <Radio className="h-4 w-4" aria-hidden="true" />
                  {navbar.watchLiveLabel}
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
