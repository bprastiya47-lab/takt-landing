import { useEffect, useMemo, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { scrollState } from '../lib/lenis';
import { useI18n } from '../lib/i18n';

function generateStationPath(seed: number): string {
  const points: string[] = [];
  const width = 280;
  const mid = 54;
  const steps = 42;
  const f1 = 0.22 + (seed % 7) * 0.055;
  const f2 = 0.51 + (seed % 5) * 0.08;
  const amp1 = 16 + (seed % 11) * 1.4;
  const amp2 = 8 + (seed % 6) * 1.7;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.round(t * width * 10) / 10;
    const env = Math.sin(t * Math.PI);
    const y =
      mid +
      (Math.sin(i * f1 + seed) * amp1 + Math.cos(i * f2 - seed * 0.7) * amp2) * env;
    points.push(`${i === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  return points.join(' ');
}

export function World() {
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  const stationPaths = useMemo(
    () => t.world.stations.map((s) => generateStationPath(s.seed)),
    [t.world.stations],
  );

  // Direction-reactive marquee
  useEffect(() => {
    if (prefersReducedMotion() || !marqueeRef.current) return;

    const tween = gsap.to(marqueeRef.current, {
      xPercent: -50,
      repeat: -1,
      duration: 28,
      ease: 'none',
    });
    marqueeTweenRef.current = tween;

    let rafId = 0;
    const syncDirection = () => {
      if (marqueeTweenRef.current && !marqueeRef.current?.matches(':hover')) {
        const targetScale = scrollState.direction >= 0 ? 1 : -1;
        const current = marqueeTweenRef.current.timeScale();
        marqueeTweenRef.current.timeScale(current + (targetScale - current) * 0.12);
      }
      rafId = window.requestAnimationFrame(syncDirection);
    };
    rafId = window.requestAnimationFrame(syncDirection);

    return () => {
      window.cancelAnimationFrame(rafId);
      tween.kill();
      marqueeTweenRef.current = null;
    };
  }, [locale]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        const section = sectionRef.current;
        if (!track || !section) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 112);

        const cards = gsap.utils.toArray<HTMLElement>('.world-card');
        const setSkew = gsap.quickTo(cards, 'skewX', {
          duration: 0.35,
          ease: 'power3.out',
        });

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const v = self.getVelocity();
              const skew = Math.max(-5.5, Math.min(5.5, -v / 420));
              setSkew(skew);
            },
            onScrubComplete: () => {
              setSkew(0);
            },
          },
        });

        // Subtle parallax on inner SVG waves
        gsap.utils.toArray<HTMLElement>('.world-wave-layer').forEach((layer) => {
          gsap.fromTo(
            layer,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: layer,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          );
        });

        return () => {
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale] },
  );

  const handleMarqueeEnter = () => {
    if (!marqueeTweenRef.current) return;
    gsap.to(marqueeTweenRef.current, { timeScale: 0.2, duration: 0.4 });
  };

  const handleMarqueeLeave = () => {
    if (!marqueeTweenRef.current) return;
    gsap.to(marqueeTweenRef.current, {
      timeScale: scrollState.direction >= 0 ? 1 : -1,
      duration: 0.4,
    });
  };

  return (
    <section
      id="world"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121A14] py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:py-16"
    >
      {/* Header */}
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
              {t.world.eyebrow}
            </p>
            <h2 className="section-title mt-3 text-[#EDEBE3]">
              {t.world.headingLead}{' '}
              <span className="serif-accent text-[#C6F432]">{t.world.headingAccent}</span>{' '}
              {t.world.headingEnd}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#EDEBE3]/65 sm:text-base">
            {t.world.subtext}
          </p>
        </div>
      </div>

      {/* Horizontal station rail */}
      <div className="mt-10 w-full overflow-x-auto px-5 pb-4 sm:px-10 lg:overflow-visible lg:px-14 lg:pb-0">
        <div
          ref={trackRef}
          className="flex w-max gap-5 will-change-transform lg:gap-6"
          data-cursor={t.cursor.explore}
        >
          {t.world.stations.map((station, idx) => (
            <article
              key={station.id}
              className="world-card relative flex h-[320px] w-[270px] shrink-0 flex-col justify-between overflow-hidden rounded-[26px] border border-[#C6F432]/16 bg-[#0B0F0C] p-6 sm:h-[350px] sm:w-[310px]"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#C6F432]">{station.region}</span>
                <span className="text-[#EDEBE3]/45">{station.freq}</span>
              </div>

              {/* Generative unique SVG waveform */}
              <div className="world-wave-layer my-auto py-4">
                <svg
                  viewBox="0 0 280 108"
                  className="h-24 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="54"
                    x2="280"
                    y2="54"
                    stroke="#EDEBE3"
                    strokeOpacity="0.08"
                    strokeDasharray="3 4"
                  />
                  <path
                    d={stationPaths[idx]}
                    stroke="#C6F432"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={stationPaths[idx]}
                    stroke="#C6F432"
                    strokeOpacity="0.22"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div>
                <h3 className="text-2xl font-medium tracking-tight text-[#EDEBE3] sm:text-[1.7rem]">
                  {station.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#EDEBE3]/58">{station.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Direction-reactive genre marquee */}
      <div
        onMouseEnter={handleMarqueeEnter}
        onMouseLeave={handleMarqueeLeave}
        className="mt-10 overflow-hidden border-y border-[#C6F432]/14 py-3.5"
        aria-hidden="true"
      >
        <div ref={marqueeRef} className="flex w-max items-center gap-8 whitespace-nowrap">
          {[...t.world.marqueeItems, ...t.world.marqueeItems].map((genre, i) => (
            <span
              key={`${genre}-${i}`}
              className="flex items-center gap-8 font-mono text-xs tracking-[0.24em] text-[#EDEBE3]/55"
            >
              <span>{genre}</span>
              <span className="h-1 w-1 rounded-full bg-[#C6F432]/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
