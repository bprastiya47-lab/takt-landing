import { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget } from '../lib/lenis';
import { WEB_APP_URL } from '../lib/releases';
import type { HeroSlideId } from '../i18n/types';
import { Hardware3DStage } from '../components/Hardware3DStage';
import {
  IconArrowUpRight,
  IconCamera,
  IconChevronRight,
  IconGlobe,
  IconLaptop,
  IconPause,
  IconPhone,
  IconPlay,
  IconSliders,
  IconVoiceWave,
} from '../components/Icons';

interface HeroProps {
  onOpenMigration: () => void;
  onSelectEcosystem: (index: number) => void;
}

const STRIP_ICONS = [
  IconPhone,
  IconLaptop,
  IconVoiceWave,
  IconCamera,
  IconSliders,
  IconGlobe,
];

function getInitialSlideIndex(): number {
  if (typeof window === 'undefined') return 0;
  // Auto-select 3D Phone on mobile (< 1024px) and 3D Laptop on desktop (>= 1024px)
  return window.innerWidth >= 1024 ? 1 : 0;
}

export function Hero({ onOpenMigration, onSelectEcosystem }: HeroProps) {
  const { locale, t } = useI18n();
  const [activeIndex, setActiveIndex] = useState<number>(getInitialSlideIndex);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => !prefersReducedMotion());

  const slides = t.hero.slides;
  const activeSlide = slides[activeIndex] ?? slides[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length]);

  const selectSlideById = (slideId: HeroSlideId) => {
    const idx = slides.findIndex((s) => s.id === slideId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  return (
    <section id="overview" className="relative bg-[#0B0F0C]">
      {/* Official Rebrand Migration Ribbon (TAKT & KLYX -> ReFourX v12.1) */}
      <div className="border-b border-[#F4F7F4]/[0.08] bg-[#121713]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2.5 text-center text-[12px] leading-snug text-[#D6DDD7] sm:text-[13px]">
          <span>{t.rebrandRibbon.text}</span>
          <button
            type="button"
            onClick={onOpenMigration}
            className="inline-flex items-center gap-0.5 font-semibold whitespace-nowrap text-[#C4F135] underline-offset-4 hover:underline"
          >
            <span>{t.rebrandRibbon.cta}</span>
            <IconChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Chapter Header + Platform Strip */}
      <div className="mx-auto max-w-[1200px] px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h1 className="text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[#F4F7F4] [text-wrap:balance]">
            {t.hero.brandTitle}
          </h1>
          <p className="max-w-sm text-[17px] font-medium leading-[1.35] tracking-[-0.015em] text-[#8E9890] sm:text-right sm:text-[21px]">
            {t.hero.tagline}
          </p>
        </div>

        {/* Clean Horizontal Platform & Capability Strip */}
        <div className="no-scrollbar -mx-5 mt-8 flex items-start gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-6 sm:gap-3 sm:overflow-visible sm:px-0">
          {t.hero.strip.map((item, idx) => {
            const Icon = STRIP_ICONS[idx] ?? IconPhone;
            const isCurrent = item.targetSlide ? activeSlide.id === item.targetSlide : false;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (item.targetSlide) {
                    selectSlideById(item.targetSlide);
                  } else if (typeof item.targetEcosystemIndex === 'number') {
                    onSelectEcosystem(item.targetEcosystemIndex);
                  } else if (item.targetSection) {
                    scrollToTarget(item.targetSection);
                  }
                }}
                className={`btn-tactile group flex min-h-[78px] min-w-[118px] shrink-0 flex-col items-center justify-start gap-2 rounded-2xl border px-3 py-3 text-center transition-colors sm:min-w-0 ${
                  isCurrent
                    ? 'border-[#C4F135]/30 bg-[#141815] text-[#F4F7F4]'
                    : 'border-transparent bg-transparent text-[#8E9890] hover:border-[#F4F7F4]/[0.07] hover:bg-[#121713] hover:text-[#F4F7F4]'
                }`}
              >
                <Icon className={`h-6 w-6 stroke-[1.5] ${isCurrent ? 'text-[#C4F135]' : ''}`} />
                <div className="flex flex-col items-center leading-tight">
                  <span className="whitespace-nowrap text-[12px] font-medium tracking-[-0.01em]">
                    {item.label}
                  </span>
                  {item.isNew && (
                    <span className="mt-0.5 text-[10px] font-medium text-[#C4F135]">
                      {locale === 'id' ? 'Baru' : 'New'}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Giant Rounded 3D Hero Showcase Card */}
        <div className="relative mt-6 overflow-hidden rounded-[32px] border border-[#F4F7F4]/[0.08] bg-[#0F1410]">
          {/* Subtle top studio sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#C4F135]/[0.035] to-transparent"
          />

          {/* Top Bar Inside Hero Card: Title Left + Actions Right */}
          <div className="relative z-20 flex flex-col justify-between gap-5 px-6 pt-6 sm:flex-row sm:items-start sm:px-10 sm:pt-9">
            <div className="max-w-lg">
              <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F4F7F4] [text-wrap:balance]">
                {activeSlide.title}
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#A7B0A9] sm:text-[15px]">
                {activeSlide.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
              <button
                type="button"
                onClick={() => scrollToTarget('#download')}
                className="btn-tactile inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#C4F135] px-6 py-2.5 text-[13px] font-bold whitespace-nowrap text-[#0B0F0C] hover:bg-[#d2f755]"
              >
                {activeSlide.primaryCta}
              </button>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#F4F7F4]/[0.14] bg-[#F4F7F4]/[0.04] px-5 py-2.5 text-[13px] font-medium whitespace-nowrap text-[#F4F7F4] hover:border-[#F4F7F4]/[0.28] hover:bg-[#F4F7F4]/[0.08]"
              >
                <span>{activeSlide.secondaryCta}</span>
                <IconArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* 3D Hardware Viewport with Sculpted Metallic Backdrop Typography */}
          <div className="relative h-[430px] w-full sm:h-[520px] lg:h-[570px]">
            {/* Metallic architectural word behind the 3D hardware */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
            >
              <span className="hero-metallic-word text-[clamp(6.5rem,20vw,16.5rem)] font-extrabold leading-none">
                {activeSlide.backdropWord}
              </span>
            </div>

            {/* Real Three.js PBR 3D Titanium Phone & Aluminum Laptop */}
            <div className="relative z-10 h-full w-full">
              <Hardware3DStage
                device={activeSlide.device}
                screenVariant={activeSlide.screenVariant}
                fallbackNote={t.hero.webglFallbackNote}
              />
            </div>

            {/* Quiet drag hint */}
            <p className="pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium text-[#8E9890]/85">
              {t.hero.dragHint}
            </p>
          </div>
        </div>

        {/* Showcase Pagination + Play/Pause Control */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <div
            role="tablist"
            aria-label="ReFourX Showcase Slides"
            className="flex items-center gap-2 rounded-full border border-[#F4F7F4]/[0.08] bg-[#121713] px-4 py-2.5"
          >
            {slides.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`${t.hero.slideAria} ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="btn-tactile flex h-5 items-center justify-center px-0.5"
                >
                  <span
                    className={`block h-[6px] rounded-full transition-all duration-300 ${
                      active ? 'w-8 bg-[#C4F135]' : 'w-[6px] bg-[#F4F7F4]/30 hover:bg-[#F4F7F4]/55'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? t.hero.pauseLabel : t.hero.playLabel}
            className="btn-tactile flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F7F4]/[0.08] bg-[#121713] text-[#F4F7F4] hover:border-[#F4F7F4]/[0.2]"
          >
            {isPlaying ? <IconPause className="h-3.5 w-3.5" /> : <IconPlay className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </section>
  );
}
