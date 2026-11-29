import { useEffect } from 'react';
import { I18nProvider, useI18n } from './lib/i18n';
import { initLenis } from './lib/lenis';
import { Cursor } from './components/Cursor';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';

function AppShell() {
  const { t } = useI18n();

  useEffect(() => {
    return initLenis();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0B0F0C] text-[#EDEBE3]">
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>
      <Preloader />
      <Cursor />
      <div className="film-grain" aria-hidden="true" />
      <div className="studio-vignette" aria-hidden="true" />
      <Nav />
      <main id="main-content" className="relative z-10 pt-24">
        <section id="hero" className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs tracking-[0.2em] text-[#C6F432]">{t.hero.eyebrow}</p>
          <h1 className="hero-title mt-4">
            {t.hero.line1}{' '}
            <span className="serif-accent text-[#C6F432]">{t.hero.line2Accent}</span>{' '}
            {t.hero.line2Rest}
          </h1>
        </section>
      </main>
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
