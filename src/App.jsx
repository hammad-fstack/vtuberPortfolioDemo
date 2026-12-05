import { MotionConfig } from 'framer-motion';
import { AboutLore } from './components/AboutLore';
import { AmbientBackground } from './components/AmbientBackground';
import { CategoriesSection } from './components/CategoriesSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactSection } from './components/ContactSection';
import { FanArtGallery } from './components/FanArtGallery';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MerchStore } from './components/MerchStore';
import { ModelShowcase } from './components/ModelShowcase';
import { Navbar } from './components/Navbar';
import { SponsorsSection } from './components/SponsorsSection';
import { StatsStrip } from './components/StatsStrip';
import { StreamSchedule } from './components/StreamSchedule';
import { StreamsSection } from './components/StreamsSection';
import { SupportTiers } from './components/SupportTiers';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-xl focus:bg-[var(--color-accent-purple)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="relative min-h-screen overflow-x-clip">
        <AmbientBackground />
        <Navbar />

        <main id="main-content">
          <Hero />
          <StatsStrip />
          <AboutLore />
          <ModelShowcase />
          <StreamSchedule />
          <StreamsSection />
          <CategoriesSection />
          <FanArtGallery />
          <MerchStore />
          <SupportTiers />
          <CommunitySection />
          <FaqSection />
          <SponsorsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
