import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';
import { audioEngine } from '../lib/audioEngine';
import { scrollToTarget } from '../lib/lenis';
import { IconArrowDown, IconDownload, IconPlay, IconStop } from '../components/Icons';
import { MagneticButton } from '../components/MagneticButton';
import { Waveform } from '../components/Waveform';

export function Hero() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      if (audioEngine.getMode() === 'preview') {
        audioEngine.stop();
      }
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const lines = gsap.utils.toArray<HTMLElement>('.hero-reveal-line');
      gsap.from(lines, {
        yPercent: 115,
        opacity: 0,
        duration: 0.95,
        stagger: 0.06,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-fade-up', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scrub stage frame subtly on scroll
      if (stageRef.current) {
        gsap.to(stageRef.current, {
          y: 28,
          scale: 0.985,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: sectionRef },
  );

  const togglePreview = () => {
    if (playing) {
      audioEngine.stop();
      setPlaying(false);
      setProgress(0);
    } else {
      setPlaying(true);
      setProgress(0);
      audioEngine.startPreview10s(
        (ratio) => setProgress(ratio),
        () => {
          setPlaying(false);
          setProgress(0);
        },
      );
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-center px-3 pb-8 pt-22 sm:px-6 md:px-8"
    >
      {/* Oscilloscope Stage Frame */}
      <div
        ref={stageRef}
        className="stage-frame bg-millimeter relative mx-auto flex min-h-[calc(100dvh-7.5rem)] w-full max-w-[1440px] flex-col justify-between overflow-hidden bg-[#0E1410]/90 px-5 py-6 sm:px-10 sm:py-9 lg:px-14 lg:py-11"
      >
        <Waveform boosted={playing} />

        {/* Stage top telemetry strip */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#C6F432]/12 pb-4">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2 w-2 rounded-full ${
                playing ? 'bg-[#C6F432] animate-pulse' : 'bg-[#C6F432]/80'
              }`}
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDEBE3]/70">
              {t.hero.eyebrow}
            </span>
          </div>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDEBE3]/45 sm:inline">
            CH 01–06 · 48.0 kHz · OSCILLOSCOPE STAGE
          </span>
        </div>

        {/* Center-left asymmetrical headline & actions */}
        <div className="relative z-10 my-auto py-10 lg:max-w-[78%] lg:py-14">
          <h1 className="hero-title text-[#EDEBE3]">
            <span className="reveal-mask">
              <span className="reveal-line hero-reveal-line">{t.hero.line1}</span>
            </span>
            <span className="reveal-mask mt-1">
              <span className="reveal-line hero-reveal-line">
                <em className="serif-accent pr-[0.12em] text-[#C6F432] not-italic italic">
                  {t.hero.line2Accent}
                </em>{' '}
                {t.hero.line2Rest}
              </span>
            </span>
          </h1>

          <p className="hero-fade-up mt-7 max-w-xl text-base leading-relaxed text-[#EDEBE3]/70 sm:text-lg">
            {t.hero.subtext}
          </p>

          <div className="hero-fade-up mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              href="#download"
              cursorLabel={t.cursor.download}
              onClick={() => scrollToTarget('#download')}
              className="gap-2.5 rounded-full bg-[#C6F432] px-6 py-3.5 text-sm font-semibold text-[#0B0F0C] transition-colors hover:bg-[#d7fb60]"
            >
              <IconDownload className="h-4 w-4" />
              <span>{t.hero.primaryCta}</span>
            </MagneticButton>

            <MagneticButton
              href="#tracks"
              cursorLabel={t.cursor.open}
              onClick={() => scrollToTarget('#tracks')}
              className="gap-2 rounded-full border border-[#C6F432]/28 bg-[#0B0F0C]/55 px-5 py-3.5 text-sm font-medium text-[#EDEBE3] transition-colors hover:border-[#C6F432]/65 hover:text-[#C6F432]"
            >
              <span>{t.hero.secondaryCta}</span>
              <IconArrowDown className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom row: Scroll drip marker (left) + Signal Card (right) */}
        <div className="relative z-10 flex flex-col gap-5 pt-4 md:flex-row md:items-end md:justify-between">
          {/* Scroll indicator */}
          <button
            type="button"
            onClick={() => scrollToTarget('#manifesto')}
            aria-label={t.hero.scrollLabel}
            className="hero-fade-up hidden items-center gap-3 text-left text-[#EDEBE3]/55 transition-colors hover:text-[#C6F432] md:flex"
          >
            <span className="relative h-10 w-px overflow-hidden bg-[#EDEBE3]/20">
              <span className="animate-drip absolute inset-x-0 top-0 h-5 bg-[#C6F432]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
              {t.hero.scrollLabel}
            </span>
          </button>

          {/* Signal Card */}
          <div className="hero-fade-up glass-surface w-full max-w-sm rounded-2xl p-4 sm:p-5 md:ml-auto">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6F432]">
                  {playing ? t.hero.signalPlaying : t.hero.signalLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#EDEBE3]">{t.hero.signalTitle}</p>
              </div>

              <button
                type="button"
                onClick={togglePreview}
                data-cursor={playing ? t.cursor.stop : t.cursor.play}
                aria-label={playing ? t.hero.signalStop : t.hero.signalPlay}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  playing
                    ? 'border-[#C6F432] bg-[#C6F432] text-[#0B0F0C]'
                    : 'border-[#C6F432]/40 bg-[#1E2B21]/80 text-[#C6F432] hover:bg-[#C6F432] hover:text-[#0B0F0C]'
                }`}
              >
                {playing ? <IconStop className="h-4 w-4" /> : <IconPlay className="h-4 w-4 translate-x-0.5" />}
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-[#EDEBE3]/10">
              <div
                className="h-full bg-[#C6F432] transition-[width] duration-75"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            <div className="mt-3.5 flex items-center gap-2 border-t border-[#EDEBE3]/10 pt-3">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6F432]" />
              <p className="font-mono text-[11px] text-[#EDEBE3]/65">{t.hero.platforms}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
