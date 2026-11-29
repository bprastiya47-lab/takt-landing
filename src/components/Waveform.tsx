import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/gsap';
import { scrollState } from '../lib/lenis';

interface WaveformProps {
  boosted?: boolean;
}

export function Waveform({ boosted = false }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boostedRef = useRef(boosted);

  useEffect(() => {
    boostedRef.current = boosted;
  }, [boosted]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let inView = true;
    let width = 0;
    let height = 0;

    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointer.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    let phase = 0;
    let smoothVelocity = 0;

    const draw = () => {
      if (!inView && !reduced) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const targetVel = Math.min(2.6, Math.abs(scrollState.velocity) * 0.045);
      smoothVelocity += (targetVel - smoothVelocity) * 0.08;

      const energy = 1 + smoothVelocity + (boostedRef.current ? 0.85 : 0);
      phase += reduced ? 0 : 0.011 * energy;

      ctx.clearRect(0, 0, width, height);

      // Subtle concentric frequency rings anchored asymmetrically on right
      const cx = width * (0.68 + (pointer.x - 0.5) * 0.06);
      const cy = height * (0.48 + (pointer.y - 0.5) * 0.06);
      const maxR = Math.min(width, height) * 0.52;
      const ringCount = width < 640 ? 4 : 6;

      for (let r = 1; r <= ringCount; r++) {
        const radius = (maxR / ringCount) * r + Math.sin(phase * 0.7 + r) * 4 * energy;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(8, radius), 0, Math.PI * 2);
        ctx.strokeStyle =
          r === ringCount - 1
            ? 'rgba(198, 244, 50, 0.14)'
            : 'rgba(198, 244, 50, 0.055)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Horizontal studio baseline
      const midY = height * 0.54;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.strokeStyle = 'rgba(237, 235, 227, 0.06)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Multi-harmonic oscilloscope waves
      const waves =
        width < 640
          ? [
              { amp: 24, freq: 0.008, speed: 1.0, alpha: 0.58, width: 1.6, color: '198, 244, 50' },
              { amp: 14, freq: 0.014, speed: -0.7, alpha: 0.24, width: 1.1, color: '237, 235, 227' },
            ]
          : [
              { amp: 34, freq: 0.0065, speed: 1.0, alpha: 0.68, width: 1.7, color: '198, 244, 50' },
              { amp: 22, freq: 0.0105, speed: -0.72, alpha: 0.28, width: 1.15, color: '198, 244, 50' },
              { amp: 16, freq: 0.016, speed: 1.35, alpha: 0.18, width: 1.0, color: '237, 235, 227' },
            ];

      const step = width < 640 ? 8 : 6;
      waves.forEach((w, idx) => {
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const normX = x / Math.max(1, width);
          // Envelope tapers smoothly at edges
          const envelope = Math.sin(normX * Math.PI);
          const cursorDist = Math.abs(normX - pointer.x);
          const cursorBoost = Math.exp(-cursorDist * cursorDist * 9) * (0.45 + (1 - pointer.y) * 0.65);

          const y =
            midY +
            Math.sin(x * w.freq + phase * w.speed + idx * 1.4) *
              w.amp *
              envelope *
              (0.75 + cursorBoost) *
              energy +
            Math.cos(x * w.freq * 2.1 - phase * 0.6) * (w.amp * 0.26) * envelope;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${w.color}, ${w.alpha})`;
        ctx.lineWidth = w.width;
        ctx.stroke();
      });

      if (!reduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
