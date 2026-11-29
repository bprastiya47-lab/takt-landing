import { Suspense, lazy, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { I18nProvider, useI18n } from './lib/i18n';
import { initLenis } from './lib/lenis';
import { gsap, prefersReducedMotion } from './lib/gsap';
import { Cursor } from './components/Cursor';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { Tracks } from './sections/Tracks';
import { World } from './sections/World';
import { Download } from './sections/Download';
import { Faq } from './sections/Faq';
import { Footer } from './sections/Footer';

const Demo = lazy(() => import('./sections/Demo'));

function AppShell() {
  const { t } = useI18n();
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return initLenis();
  }, []);

  useGSAP(() => {
    if (prefersReducedMotion() || !grainRef.current) return;
    gsap.to(grainRef.current, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });
  });

  return (
    <div className="relative min-h-screen bg-[#0B0F0C] text-[#EDEBE3]">
      <a href="#main-content" className="skip-link">
        {t.skipLink}
      </a>
      <Preloader />
      <Cursor />
      <div ref={grainRef} className="film-grain" aria-hidden="true" />
      <div className="studio-vignette" aria-hidden="true" />
      <Nav />
      <main id="main-content" className="relative z-10">
        <Hero />
        <Manifesto />
        <Tracks />
        <World />
        <Suspense fallback={<div className="min-h-[420px] bg-[#0B0F0C]" />}>
          <Demo />
        </Suspense>
        <Download />
        <Faq />
      </main>
      <Footer />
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
