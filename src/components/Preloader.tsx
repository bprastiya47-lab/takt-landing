import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';
import { playKlyxChime } from '../lib/klyxChime';
import { RefourxXGlyph } from './Icons';

interface PreloaderProps {
  /** Increment to replay the intro on demand (e.g. from Navbar Intro button) */
  replayTrigger: number;
}

type IntroPhase = 'phase1' | 'phase2' | 'phase3' | 'exiting' | 'done';

const HARD_FAILSAFE_MS = 2200;

export function Preloader({ replayTrigger }: PreloaderProps) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<IntroPhase>(() => {
    if (typeof window === 'undefined') return 'done';
    if (prefersReducedMotion()) return 'done';
    return 'phase1';
  });
  const [seqKey, setSeqKey] = useState(0);
  const timersRef = useRef<number[]>([]);
  const lastReplayRef = useRef(0);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const dismiss = useCallback(() => {
    clearTimers();
    setPhase('exiting');
    const id = window.setTimeout(() => setPhase('done'), 220);
    timersRef.current.push(id);
  }, [clearTimers]);

  const runSequence = useCallback(
    (withAudio: boolean) => {
      clearTimers();
      setSeqKey((k) => k + 1);
      setPhase('phase1');

      if (withAudio) {
        void playKlyxChime();
      }

      // Phase 1: 0 - 440ms (Sharp two-tone X snaps dead center)
      // Phase 2: 440 - 1040ms (X glides right, revealing "ReFour" into "ReFourX")
      timersRef.current.push(window.setTimeout(() => setPhase('phase2'), 440));
      // Phase 3: 1040 - 1720ms (Clean lockup hold + "TAKT / KLYX -> ReFourX")
      timersRef.current.push(window.setTimeout(() => setPhase('phase3'), 1040));
      // Smooth fade exit starting at 1720ms
      timersRef.current.push(window.setTimeout(() => setPhase('exiting'), 1720));
      // Done at 2080ms
      timersRef.current.push(window.setTimeout(() => setPhase('done'), 2080));
      // Hard failsafe guarantee: never exceed 2.2s under any circumstance
      timersRef.current.push(window.setTimeout(() => setPhase('done'), HARD_FAILSAFE_MS));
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

  // Explicit user replay via Navbar "Intro" button (plays audio chime)
  useEffect(() => {
    if (replayTrigger > lastReplayRef.current) {
      lastReplayRef.current = replayTrigger;
      runSequence(true);
    }
  }, [replayTrigger, runSequence]);

  // Keyboard skip (Escape / Enter / Space)
  useEffect(() => {
    if (phase === 'done') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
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
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dismiss();
        }
      }}
      className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-[#0B0F0C] select-none"
      style={{
        opacity: isExiting ? 0 : 1,
        transition: 'opacity 340ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'opacity',
      }}
    >
      {/* Center Kinetic X -> ReFourX Lockup Stage */}
      <div
        key={seqKey}
        className="relative flex h-24 items-center justify-center px-4"
      >
        {/* Masked reveal for "ReFour" emerging as X glides right */}
        <div className="overflow-hidden pr-1">
          <div
            className="flex items-baseline text-[2.35rem] font-extrabold leading-none tracking-[-0.045em] text-[#F4F7F4] sm:text-[3.25rem]"
            style={{
              opacity: isExpanded ? 1 : 0,
              transform: isExpanded
                ? 'translate3d(0, 0, 0)'
                : 'translate3d(42%, 0, 0)',
              transition:
                'transform 560ms cubic-bezier(0.22, 1, 0.36, 1) 40ms, opacity 360ms ease 40ms',
              willChange: 'transform, opacity',
            }}
          >
            <span>ReFour</span>
          </div>
        </div>

        {/* Two-tone geometric X: snaps center in Phase 1, glides smoothly right in Phase 2 */}
        <div
          className="flex shrink-0 items-center justify-center"
          style={{
            transform: isExpanded
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(-74px, 0, 0) scale(1.12)',
            transition: 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
        >
          <div className="refourx-intro-snap">
            <RefourxXGlyph className="h-9 w-9 sm:h-12 sm:w-12" />
          </div>
        </div>
      </div>

      {/* Phase 3 subtle transition caption */}
      <p
        className="mt-4 font-mono text-[11px] tracking-[0.22em] text-[#8E9890]"
        style={{
          opacity: isHold ? 1 : 0,
          transform: isHold ? 'translate3d(0, 0, 0)' : 'translate3d(0, 6px, 0)',
          transition: 'opacity 320ms ease, transform 380ms cubic-bezier(0.22, 1, 0.36, 1)',
          willChange: 'transform, opacity',
        }}
      >
        {t.preloader.caption}
      </p>

      <span className="sr-only">{t.preloader.skipHint}</span>
    </div>
  );
}
