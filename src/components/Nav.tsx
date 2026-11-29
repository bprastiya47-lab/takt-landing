import { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { pauseLenis, resumeLenis, scrollToTarget } from '../lib/lenis';
import { IconClose, IconDownload, IconMenu, TaktMark } from './Icons';
import { MagneticButton } from './MagneticButton';

export function Nav() {
  const { locale, t, toggleLocale } = useI18n();
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y > 140 && y > lastY + 4) {
          setCompact(true);
        } else if (y < lastY - 4 || y <= 80) {
          setCompact(false);
        }
        lastY = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      pauseLenis();
      document.body.style.overflow = 'hidden';
    } else {
      resumeLenis();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const navItems = [
    { href: '#manifesto', label: t.nav.about },
    { href: '#tracks', label: t.nav.features },
    { href: '#download', label: t.nav.download },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav
          aria-label="Navigasi utama"
          className={`glass-surface pointer-events-auto flex items-center gap-2 rounded-full px-2.5 py-2 transition-all duration-300 ${
            compact ? 'gap-1.5 px-2 py-1.5' : 'md:gap-5 md:px-3.5'
          }`}
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#hero');
            }}
            aria-label="TAKT — Beranda"
            className="flex items-center gap-2 rounded-full px-2 py-1 text-[#EDEBE3] transition-colors hover:text-[#C6F432]"
          >
            <TaktMark className="h-5 w-5 text-[#C6F432]" />
            <span className="font-mono text-xs font-medium tracking-[0.22em]">TAKT</span>
          </a>

          <div
            className={`hidden items-center overflow-hidden transition-all duration-300 md:flex ${
              compact ? 'max-w-0 opacity-0' : 'max-w-[360px] gap-1 opacity-100'
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium tracking-wide text-[#EDEBE3]/75 transition-colors hover:bg-[#1E2B21]/70 hover:text-[#EDEBE3]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={t.nav.switchLang}
              className="rounded-full border border-[#C6F432]/20 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDEBE3]/80 transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
            >
              {locale === 'id' ? 'ID / EN' : 'EN / ID'}
            </button>

            <MagneticButton
              href="#download"
              cursorLabel={t.cursor.download}
              onClick={() => handleNavClick('#download')}
              className="gap-1.5 rounded-full bg-[#C6F432] px-3.5 py-1.5 text-xs font-semibold text-[#0B0F0C] transition-colors hover:bg-[#d5fa58]"
            >
              <IconDownload className="h-3.5 w-3.5" />
              <span>{t.nav.cta}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={menuOpen}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EDEBE3]/15 text-[#EDEBE3] md:hidden"
            >
              {menuOpen ? <IconClose className="h-4 w-4" /> : <IconMenu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B0F0C]/98 px-6 pb-10 pt-28 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex items-baseline justify-between border-b border-[#C6F432]/15 py-4 text-3xl font-medium tracking-tight text-[#EDEBE3] transition-colors hover:text-[#C6F432]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#C6F432]/70">0{idx + 1}</span>
              </a>
            ))}
          </div>

          <div className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#EDEBE3]/50">
              {t.hero.platforms}
            </p>
            <button
              type="button"
              onClick={() => handleNavClick('#download')}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C6F432] py-3.5 text-sm font-semibold text-[#0B0F0C]"
            >
              <IconDownload className="h-4 w-4" />
              {t.hero.primaryCta}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
