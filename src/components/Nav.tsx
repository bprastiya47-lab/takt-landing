import { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { scrollToTarget } from '../lib/lenis';
import { WEB_APP_URL } from '../lib/releases';
import { IconClose, IconMenu, IconPlay, RefourxWordmark } from './Icons';

interface NavProps {
  onReplayIntro: () => void;
}

export function Nav({ onReplayIntro }: NavProps) {
  const { locale, toggleLocale, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (selector: string) => {
    setMobileOpen(false);
    scrollToTarget(selector);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#F4F7F4]/[0.08] bg-[#0B0F0C]/88 backdrop-blur-xl'
          : 'border-b border-[#F4F7F4]/[0.06] bg-[#0B0F0C]/96'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Official ReFourX Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#overview');
          }}
          aria-label="ReFourX"
          className="inline-flex min-h-[44px] shrink-0 items-center py-2 transition-opacity hover:opacity-85"
        >
          <RefourxWordmark />
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-[13px] font-medium text-[#8E9890] md:flex"
        >
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#overview');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F7F4]"
          >
            {t.nav.overview}
          </a>
          <a
            href="#download"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#download');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F7F4]"
          >
            {t.nav.lineup}
          </a>
          <a
            href="#ecosystem"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#ecosystem');
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F7F4]"
          >
            {t.nav.ecosystem}
          </a>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F7F4]"
          >
            {t.nav.webApp}
          </a>
        </nav>

        {/* Zone 3: Replay Intro, Language Toggle, Acid Lime Download CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onReplayIntro}
            className="btn-tactile hidden min-h-[34px] items-center gap-1.5 rounded-full border border-[#F4F7F4]/[0.1] bg-[#121713] px-3 py-1.5 text-[12px] font-medium whitespace-nowrap text-[#A7B0A9] hover:border-[#F4F7F4]/[0.22] hover:text-[#F4F7F4] sm:inline-flex"
            aria-label={t.nav.replayIntro}
          >
            <IconPlay className="h-2.5 w-2.5 text-[#C4F135]" />
            <span>{t.nav.replayIntro}</span>
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="btn-tactile inline-flex min-h-[34px] items-center rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-wider whitespace-nowrap text-[#8E9890] hover:text-[#F4F7F4]"
            aria-label={locale === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
          >
            <span className={locale === 'id' ? 'text-[#F4F7F4]' : 'text-[#8E9890]'}>ID</span>
            <span className="mx-1 text-[#F4F7F4]/25">/</span>
            <span className={locale === 'en' ? 'text-[#F4F7F4]' : 'text-[#8E9890]'}>EN</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('#download')}
            className="btn-tactile inline-flex min-h-[34px] items-center justify-center rounded-full bg-[#C4F135] px-4 py-1.5 text-[12px] font-bold whitespace-nowrap text-[#0B0F0C] hover:bg-[#d2f755]"
          >
            {t.nav.download}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="btn-tactile inline-flex h-11 w-11 items-center justify-center rounded-full text-[#F4F7F4] md:hidden"
          >
            {mobileOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileOpen && (
        <div className="border-t border-[#F4F7F4]/[0.08] bg-[#121713] px-5 pb-6 pt-3 md:hidden">
          <div className="flex flex-col divide-y divide-[#F4F7F4]/[0.06] text-[15px] font-medium">
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#overview');
              }}
              className="flex min-h-[48px] items-center text-[#F4F7F4]"
            >
              {t.nav.overview}
            </a>
            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#download');
              }}
              className="flex min-h-[48px] items-center text-[#F4F7F4]"
            >
              {t.nav.lineup}
            </a>
            <a
              href="#ecosystem"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#ecosystem');
              }}
              className="flex min-h-[48px] items-center text-[#F4F7F4]"
            >
              {t.nav.ecosystem}
            </a>
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center text-[#F4F7F4]"
            >
              {t.nav.webApp}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="flex min-h-[48px] items-center gap-2 text-left text-[#8E9890]"
            >
              <IconPlay className="h-3 w-3 text-[#C4F135]" />
              <span>{t.nav.replayIntro}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
