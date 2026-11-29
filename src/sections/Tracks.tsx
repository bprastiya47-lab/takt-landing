import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';
import { useI18n } from '../lib/i18n';
import { DeviceMock } from '../components/DeviceMock';

export function Tracks() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const screenWrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const items = t.tracks.items;
  const activeTrack = items[activeIndex] ?? items[0];

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${items.length * 68}%`,
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(items.length - 1, Math.floor(self.progress * items.length));
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        });
        triggerRef.current = st;

        return () => {
          st.kill();
          triggerRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [items.length] },
  );

  // Clip-path wipe transition when active track changes
  useEffect(() => {
    if (prefersReducedMotion() || !screenWrapRef.current) return;
    gsap.fromTo(
      screenWrapRef.current,
      { clipPath: 'inset(14% 0% 0% 0% round 28px)', opacity: 0.35, y: 12 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 28px)',
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
      },
    );
  }, [activeIndex]);

  const selectTrack = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (st && window.innerWidth >= 1024 && !prefersReducedMotion()) {
      const targetProgress = (idx + 0.12) / items.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="tracks"
      ref={sectionRef}
      className="relative bg-[#0B0F0C] py-20 lg:flex lg:min-h-screen lg:items-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#C6F432]/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
              {t.tracks.eyebrow}
            </p>
            <h2 className="section-title mt-3 text-[#EDEBE3]">
              {t.tracks.headingLead}{' '}
              <span className="serif-accent text-[#C6F432]">{t.tracks.headingAccent}</span>{' '}
              {t.tracks.headingEnd}
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EDEBE3]/50">
            {activeTrack.number} / 06
          </p>
        </div>

        {/* Main 12-col split: vertical timeline left, device mock + details right */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Vertical Track Timeline */}
          <div
            role="tablist"
            aria-label="Daftar fitur TAKT"
            className="flex flex-col divide-y divide-[#EDEBE3]/8 lg:col-span-5"
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTrack(idx)}
                  className={`group flex items-center justify-between py-4 text-left transition-colors ${
                    isActive ? 'text-[#EDEBE3]' : 'text-[#EDEBE3]/42 hover:text-[#EDEBE3]/78'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                        isActive ? 'text-[#C6F432]' : 'text-[#EDEBE3]/35'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="text-xl font-medium tracking-tight sm:text-2xl">
                      {item.title}{' '}
                      <span className={isActive ? 'serif-accent text-[#C6F432]' : 'serif-accent'}>
                        {item.accentWord}
                      </span>
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 rounded-full transition-all ${
                      isActive
                        ? 'scale-100 bg-[#C6F432]'
                        : 'scale-75 bg-[#EDEBE3]/15 group-hover:bg-[#EDEBE3]/40'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Track Copy + Clip-Path Device Mockup */}
          <div className="grid grid-cols-1 items-center gap-8 lg:col-span-7 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <span className="inline-block rounded-full border border-[#C6F432]/25 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6F432]">
                {activeTrack.code}
              </span>

              <h3 className="mt-4 text-3xl font-medium tracking-tight text-[#EDEBE3] sm:text-4xl">
                {activeTrack.title}{' '}
                <span className="serif-accent text-[#C6F432]">{activeTrack.accentWord}</span>
              </h3>

              <p className="mt-4 text-base leading-relaxed text-[#EDEBE3]/72">
                {activeTrack.description}
              </p>

              <div className="mt-6 border-t border-[#C6F432]/15 pt-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#C6F432]/90">
                  {activeTrack.proof}
                </p>
              </div>
            </div>

            <div ref={screenWrapRef} className="order-1 lg:order-2 lg:col-span-6">
              <DeviceMock
                trackIndex={activeIndex}
                title={`${activeTrack.title} ${activeTrack.accentWord}`}
                code={activeTrack.code}
                shotPath={activeTrack.shotPath}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
