import { useEffect, useRef, useState } from 'react';
import { gsap, isTouchDevice, prefersReducedMotion } from '../lib/gsap';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [active, setActive] = useState(false);
  const [enabled] = useState<boolean>(() => !prefersReducedMotion() && !isTouchDevice());

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;

      if (!visible) {
        visible = true;
        document.body.classList.add('has-custom-cursor');
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
      } else {
        moveDotX(e.clientX);
        moveDotY(e.clientY);
        moveRingX(e.clientX);
        moveRingY(e.clientY);
      }

      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-cursor], a, button',
      );
      if (target) {
        const custom = target.getAttribute('data-cursor') || '';
        setLabel(custom);
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const onLeave = () => {
      visible = false;
      document.body.classList.remove('has-custom-cursor');
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6F432] opacity-0 shadow-[0_0_8px_rgba(198,244,50,0.65)]"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[109] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 opacity-0 ${
          label
            ? 'h-16 w-16 border-[#C6F432] bg-[#C6F432]/15 backdrop-blur-sm'
            : active
              ? 'h-11 w-11 border-[#C6F432]/80 bg-[#C6F432]/8'
              : 'h-8 w-8 border-[#EDEBE3]/45'
        }`}
      >
        {label && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#C6F432]">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
