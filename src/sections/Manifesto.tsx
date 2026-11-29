import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';

export function Manifesto() {
  const { t, locale } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const words = t.manifesto.statement.split(' ');

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Word-by-word illumination scrubbed to scroll
      const wordEls = gsap.utils.toArray<HTMLElement>('.manifesto-word');
      gsap.fromTo(
        wordEls,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-text-wrap',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: true,
          },
        },
      );

      // SVG divider line draws itself
      const linePath = sectionRef.current?.querySelector<SVGPathElement>('.manifesto-draw-line');
      if (linePath) {
        const len = linePath.getTotalLength();
        gsap.fromTo(
          linePath,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: linePath,
              start: 'top 85%',
              once: true,
            },
          },
        );
      }

      // Count-up mono metrics
      const counters = gsap.utils.toArray<HTMLElement>('.metric-counter');
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.val));
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [locale] },
  );

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative bg-[#121A14] py-24 transition-colors duration-700 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
            {t.manifesto.eyebrow}
          </p>
          <svg
            viewBox="0 0 360 2"
            className="hidden h-1 w-72 text-[#C6F432]/40 sm:block"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="manifesto-draw-line"
              d="M0 1H360"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Asymmetrical 7-col manifesto statement */}
          <div className="manifesto-text-wrap lg:col-span-7">
            <p className="text-2xl leading-[1.34] tracking-[-0.02em] text-[#EDEBE3] sm:text-3xl lg:text-[2.15rem]">
              {words.map((word, idx) => (
                <span key={`${locale}-${idx}`} className="manifesto-word inline-block">
                  {word}
                  {idx < words.length - 1 ? '\u00A0' : ''}
                </span>
              ))}
            </p>
          </div>

          {/* 5-col verifiable mono metrics */}
          <div className="flex flex-col justify-between gap-6 border-t border-[#C6F432]/15 pt-8 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {t.manifesto.metrics.map((m) => (
              <div
                key={m.label}
                className="border-b border-[#EDEBE3]/10 pb-6 last:border-b-0 last:pb-0"
              >
                <div className="flex items-baseline gap-1 font-mono text-4xl font-medium tracking-tight text-[#C6F432] sm:text-5xl">
                  <span className="metric-counter" data-target={m.value}>
                    {m.value}
                  </span>
                  <span className="text-xl text-[#EDEBE3]/80">{m.suffix}</span>
                </div>
                <p className="mt-2 text-base font-medium text-[#EDEBE3]">{m.label}</p>
                <p className="mt-1 font-mono text-xs text-[#EDEBE3]/50">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
