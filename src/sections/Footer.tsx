import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';
import { ISSUES_URL, RELEASES_PAGE_URL, REPO_URL, WEB_APP_URL } from '../lib/releases';
import { scrollToTarget } from '../lib/lenis';
import { IconArrowUpRight, TaktMark } from '../components/Icons';

export function Footer() {
  const { t } = useI18n();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !wordmarkRef.current) return;
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 22 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        },
      );
    },
    { scope: footerRef },
  );

  const links = [
    { label: t.footer.links.github, href: REPO_URL },
    { label: t.footer.links.webapp, href: WEB_APP_URL },
    { label: t.footer.links.releases, href: RELEASES_PAGE_URL },
    { label: t.footer.links.issues, href: ISSUES_URL },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-[#C6F432]/15 bg-[#0B0F0C] pt-16 sm:pt-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <TaktMark className="h-6 w-6 text-[#C6F432]" />
              <span className="font-mono text-sm tracking-[0.22em] text-[#EDEBE3]">TAKT</span>
            </div>
            <p className="mt-3 text-base text-[#EDEBE3]/70">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-start gap-x-8 gap-y-3 md:col-span-7 md:justify-end">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#EDEBE3]/75 transition-colors hover:text-[#C6F432]"
              >
                <span>{l.label}</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#EDEBE3]/10 pt-6 md:flex-row md:items-center">
          <p className="max-w-3xl text-xs leading-relaxed text-[#EDEBE3]/50">{t.footer.legal}</p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="shrink-0 self-start font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6F432]/85 transition-colors hover:text-[#C6F432] md:self-auto"
          >
            ↑ {t.footer.backToTop}
          </button>
        </div>
      </div>

      {/* Giant cropped decorative TAKT serif wordmark with parallax */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="pointer-events-none mt-8 select-none overflow-hidden text-center leading-none"
      >
        <span className="font-serif block translate-y-[22%] text-[28vw] font-normal italic tracking-[-0.04em] text-[#C6F432]/[0.075]">
          TAKT
        </span>
      </div>
    </footer>
  );
}
