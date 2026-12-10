import { useCallback, useEffect, useState } from 'react';
import { I18nProvider, useI18n } from './lib/i18n';
import { initLenis, scrollToTarget } from './lib/lenis';
import { ScrollTrigger } from './lib/gsap';
import { Preloader } from './components/Preloader';
import { Nav } from './components/Nav';
import { IphoneGuideModal } from './components/IphoneGuideModal';
import { Hero } from './sections/Hero';
import { Download } from './sections/Download';
import { Ecosystem } from './sections/Ecosystem';
import { Footer } from './sections/Footer';

function AppShell() {
  const { t, locale } = useI18n();
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [ecosystemIndex, setEcosystemIndex] = useState(0);

  useEffect(() => {
    return initLenis();
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
    return () => window.clearTimeout(timer);
  }, [locale]);

  const handleSelectEcosystem = useCallback((index: number) => {
    setEcosystemIndex(index);
    scrollToTarget('#ecosystem');
  }, []);

  const handleOpenMigration = useCallback(() => {
    setEcosystemIndex(4); // Index 4 = Peralihan TAKT / KLYX -> ReFourX
    scrollToTarget('#ecosystem');
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0B0F0C] text-[#F4F7F4]">
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>

      <Preloader replayTrigger={replayTrigger} />

      <Nav onReplayIntro={() => setReplayTrigger((n) => n + 1)} />

      <main id="main-content">
        <Hero
          onOpenMigration={handleOpenMigration}
          onSelectEcosystem={handleSelectEcosystem}
        />
        <Download onOpenIosGuide={() => setIosModalOpen(true)} />
        <Ecosystem
          activeIndex={ecosystemIndex}
          onChangeIndex={setEcosystemIndex}
        />
      </main>

      <Footer
        onOpenIosGuide={() => setIosModalOpen(true)}
        onOpenMigration={handleOpenMigration}
        onSelectEcosystem={handleSelectEcosystem}
      />

      <IphoneGuideModal
        open={iosModalOpen}
        onClose={() => setIosModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}
