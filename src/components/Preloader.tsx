import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const SEEN_KEY = 'takt_preloader_seen';

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return false;
    } catch {
      return false;
    }
    return true;
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    try {
      window.sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // ignore
    }

    const path = pathRef.current;
    const overlay = overlayRef.current;
    const label = labelRef.current;
    if (!path || !overlay) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onComplete?.();
      },
    });

    tl.to(path, {
      strokeDashoffset: 0,
      duration: 0.48,
      ease: 'power3.inOut',
    })
      .to(
        label,
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power3.out',
        },
        0.16,
      )
      .to(overlay, {
        yPercent: -100,
        duration: 0.36,
        ease: 'expo.inOut',
      });

    return () => {
      tl.kill();
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0B0F0C]"
    >
      <svg
        viewBox="0 0 320 72"
        className="w-64 max-w-[78vw] text-[#C6F432]"
        fill="none"
      >
        <path
          ref={pathRef}
          d="M4 36H76L92 14L112 60L132 10L154 58L174 20L192 48L206 36H316"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div
        ref={labelRef}
        className="mt-4 translate-y-2 font-mono text-[11px] uppercase tracking-[0.26em] text-[#EDEBE3]/65 opacity-0"
      >
        TAKT · SIGNAL READY
      </div>
    </div>
  );
}
