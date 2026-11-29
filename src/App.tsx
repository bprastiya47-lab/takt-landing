import { Suspense, lazy, useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { I18nProvider, useI18n } from './lib/i18n';
import { initLenis } from './lib/lenis';
import { gsap, ScrollTrigger, prefersReducedMotion } from './lib/gsap';
import { Cursor } from './components/Cursor';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { Tracks } from './sections/Tracks';
import { World } from './sections/World';

const Demo = lazy(() => import('./sections/Demo'));
const Download = lazy(() =>
  import('./sections/Download').then((m) => ({ default: m.Download })),
);
const Faq = lazy(() => import('./sections/Faq').then((m) => ({ default: m.Faq })));
const Footer = lazy(() =>
  import('./sections/Footer').then((m) => ({ default: m.Footer })),
);

function AppShell() {
  const { t, locale } = useI18n();
  const grainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return initLenis();
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
    return () => window.clearTimeout(timer);
  }, [locale]);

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
          <Download />
          <Faq />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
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
