import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';
import { playKlyxChime } from '../lib/klyxChime';
import { KlyxXGlyph } from './Icons';

interface PreloaderProps {
  /** Increment to replay the intro on demand (e.g. from Navbar Intro button) */
  replayTrigger: number;
}

type IntroPhase = 'idle' | 'phase1' | 'phase2' | 'phase3' | 'exiting' | 'done';

const K_COLUMNS = [
  { delay: 0, rects: [{ x: 0, y: 0, h: 36 }] },
  { delay: 75, rects: [{ x: 0, y: 12.5, h: 11 }] },
  {
    delay: 150,
    rects: [
      { x: 0, y: 6, h: 9 },
      { x: 0, y: 21, h: 9 },
    ],
  },
  {
    delay: 225,
    rects: [
      { x: 0, y: 0, h: 8.5 },
      { x: 0, y: 27.5, h: 8.5 },
    ],
  },
];

export function Preloader({ replayTrigger }: PreloaderProps) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (prefersReducedMotion()) return 'done';
    return 'phase1';
  });
  const timersRef = useRef<number[]>([]);
  const lastReplayRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    setPhase('exiting');
    const id = window.setTimeout(() => setPhase('done'), 260);
    timersRef.current.push(id);
  }, [clearTimers]);

  const runSequence = useCallback(
    (withAudio: boolean) => {
      clearTimers();
      setPhase('phase1');

      if (withAudio) {
        void playKlyxChime();
      }

      // Phase 1: 0 - 520ms (X snaps center)
      // Phase 2: 520 - 1100ms (X glides right, 4 K-equalizer columns stagger, K L Y slide in)
      timersRef.current.push(
        window.setTimeout(() => setPhase('phase2'), 520),
      );
      // Phase 3: 1100 - 1850ms (Clean lockup hold + TAKT -> KLYX)
      timersRef.current.push(
        window.setTimeout(() => setPhase('phase3'), 1100),
      );
      // Crossfade out at 1850ms
      timersRef.current.push(
        window.setTimeout(() => setPhase('exiting'), 1850),
      );
      timersRef.current.push(
        window.setTimeout(() => setPhase('done'), 2240),
      );
    },
    [clearTimers],
  );

  // Initial mount run
  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase('done');
      return;
    }
    runSequence(false);
    return clearTimers;
  }, [runSequence, clearTimers]);

  // Explicit user replay via Navbar "Intro" button (plays audio chime!)
  useEffect(() => {
    if (replayTrigger > lastReplayRef.current) {
      lastReplayRef.current = replayTrigger;
      runSequence(true);
    }
  }, [replayTrigger, runSequence]);

  // Allow Escape key to skip
  useEffect(() => {
    if (phase === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, dismiss]);

  if (phase === 'done') return null;

  const isExpanded = phase === 'phase2' || phase === 'phase3' || phase === 'exiting';
  const isHold = phase === 'phase3' || phase === 'exiting';
  const isExiting = phase === 'exiting';

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={t.preloader.skipHint}
      onClick={dismiss}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') dismiss();
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#060606] select-none"
      style={{
        opacity: isExiting ? 0 : 1,
        transition: 'opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'opacity',
      }}
    >
      {/* Center Lockup Stage (GPU transform & opacity only) */}
      <div className="relative flex h-24 w-[280px] items-center justify-center sm:w-[340px]">
        {/* Left: 4 K-equalizer #B8F21D columns staggered left->right */}
        <div
          className="flex items-center gap-[5px] sm:gap-[6px]"
          style={{
            transform: isExpanded ? 'translate3d(0, 0, 0)' : 'translate3d(-14px, 0, 0)',
            opacity: isExpanded ? 1 : 0,
            transition:
              'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform, opacity',
          }}
        >
          {K_COLUMNS.map((col, idx) => (
            <svg
              key={idx}
              viewBox="0 0 6 36"
              className="h-9 w-[6px] sm:h-11 sm:w-[7px]"
              fill="none"
              aria-hidden="true"
              style={{
                opacity: isExpanded ? 1 : 0,
                transform: isExpanded
                  ? 'translate3d(0, 0, 0) scaleY(1)'
                  : 'translate3d(0, 8px, 0) scaleY(0.35)',
                transition: `transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${col.delay}ms, opacity 320ms ease ${col.delay}ms`,
                willChange: 'transform, opacity',
              }}
            >
              {col.rects.map((r, rIdx) => (
                <rect
                  key={rIdx}
                  x={r.x}
                  y={r.y}
                  width="6"
                  height={r.h}
                  rx="1"
                  fill="#B8F21D"
                />
              ))}
            </svg>
          ))}
        </div>

        {/* Center: Crisp white K L Y sliding into alignment */}
        <div
          className="ml-4 flex items-center gap-2.5 text-[2rem] font-extrabold tracking-[-0.04em] text-[#F5F5F7] sm:ml-5 sm:gap-3 sm:text-[2.65rem]"
          style={{
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? 'translate3d(0, 0, 0)' : 'translate3d(-18px, 0, 0)',
            transition:
              'transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 120ms, opacity 380ms ease 120ms',
            willChange: 'transform, opacity',
          }}
        >
          <span>K</span>
          <span>L</span>
          <span>Y</span>
        </div>

        {/* Right: Two-tone X glyph — lands dead center in Phase 1, slides right in Phase 2 */}
        <div
          className="ml-2 flex items-center justify-center sm:ml-2.5"
          style={{
            transform: isExpanded
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(-96px, 0, 0) scale(1)',
            transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
        >
          <div className="klyx-intro-snap">
            <KlyxXGlyph className="h-9 w-9 sm:h-11 sm:w-11" />
          </div>
        </div>
      </div>

      {/* Phase 3 subtle rebrand transition note */}
      <p
        className="mt-5 font-mono text-[11px] tracking-[0.26em] text-[#86868B]"
        style={{
          opacity: isHold ? 1 : 0,
          transform: isHold ? 'translate3d(0, 0, 0)' : 'translate3d(0, 6px, 0)',
          transition: 'opacity 360ms ease, transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform, opacity',
        }}
      >
        {t.preloader.caption}
      </p>

      <span className="sr-only">{t.preloader.skipHint}</span>
    </div>
  );
}
