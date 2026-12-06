import { useI18n } from '../lib/i18n';
import { IconChevronDown, KlyxLogoMark } from '../components/Icons';

interface EcosystemProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

const DSP_BANDS = [
  { hz: '32', pct: 64 },
  { hz: '64', pct: 78 },
  { hz: '125', pct: 60 },
  { hz: '250', pct: 46 },
  { hz: '500', pct: 52 },
  { hz: '1K', pct: 62 },
  { hz: '2K', pct: 74 },
  { hz: '4K', pct: 82 },
  { hz: '8K', pct: 72 },
  { hz: '16K', pct: 66 },
];

const CAM_FILTERS = [
  { code: 'F01', name: 'RAW' },
  { code: 'F02', name: 'OBSIDIAN' },
  { code: 'F03', name: 'TITANIUM' },
  { code: 'F04', name: 'MONO 400' },
  { code: 'F05', name: 'VELVET' },
  { code: 'F06', name: 'NOCTURNE' },
  { code: 'F07', name: 'SILVER' },
  { code: 'F08', name: 'CARBON' },
  { code: 'F09', name: 'CHROME' },
  { code: 'F10', name: 'STUDIO' },
  { code: 'F11', name: 'DUSK' },
  { code: 'F12', name: 'ANALOG' },
];

function EcosystemVisual({ activeIndex }: { activeIndex: number }) {
  const { t } = useI18n();

  if (activeIndex === 0) {
    // Visual 0: Mobile & Desktop unified hardware composition
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="relative flex flex-1 items-center justify-center py-6">
          {/* Desktop Frame */}
          <div className="w-[82%] rounded-2xl border border-white/[0.12] bg-[#141416] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
              <span className="font-mono text-[11px] text-[#86868B]">KLYX Desktop v7.0</span>
              <span className="font-mono text-[11px] tabular-nums text-[#86868B]">Windows 10/11</span>
            </div>
            <div className="mt-4 grid grid-cols-12 gap-3">
              <div className="col-span-4 space-y-2 rounded-xl bg-[#0B0B0D] p-3">
                <div className="h-2 w-2/3 rounded bg-white/70" />
                <div className="h-1.5 w-1/2 rounded bg-white/20" />
                <div className="h-1.5 w-3/4 rounded bg-white/15" />
                <div className="h-1.5 w-2/5 rounded bg-white/15" />
              </div>
              <div className="col-span-8 flex flex-col justify-between rounded-xl bg-[#0B0B0D] p-4">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 shrink-0 rounded-lg border border-white/[0.1] bg-[#1B1B20]" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="h-2.5 w-3/4 rounded bg-white/85" />
                    <div className="h-2 w-1/2 rounded bg-white/30" />
                  </div>
                </div>
                <div className="mt-5 h-1 w-full rounded-full bg-white/10">
                  <div className="h-1 w-3/5 rounded-full bg-[#F5F5F7]" />
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Titanium Phone Card */}
          <div className="absolute -bottom-1 right-2 w-[36%] min-w-[132px] max-w-[172px] rounded-[24px] border border-white/[0.16] bg-[#09090B] p-3.5 shadow-2xl sm:right-4">
            <div className="mx-auto h-1.5 w-10 rounded-full bg-white/15" />
            <div className="mt-3 aspect-square w-full rounded-xl border border-white/[0.08] bg-[#18181D]" />
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-4/5 rounded bg-white/85" />
              <div className="h-1.5 w-3/5 rounded bg-white/30" />
            </div>
            <div className="mt-3 flex items-center justify-center">
              <div className="h-6 w-6 rounded-full bg-[#F5F5F7]" />
            </div>
          </div>
        </div>
        <p className="mt-6 border-t border-white/[0.08] pt-4 text-center font-mono text-[11px] text-[#86868B]">
          {t.ecosystem.stageCaptions.sync}
        </p>
      </div>
    );
  }

  if (activeIndex === 1) {
    // Visual 1: Volume Booster 400% & 10-Band DSP
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col justify-center gap-6">
          <div className="flex items-end justify-between border-b border-white/[0.08] pb-5">
            <div>
              <p className="font-mono text-[11px] text-[#86868B]">VOLUME BOOSTER</p>
              <p className="mt-1 text-5xl font-bold tracking-[-0.04em] tabular-nums text-[#F5F5F7]">
                400%
              </p>
            </div>
            <div className="text-right font-mono text-[11px] tabular-nums text-[#86868B]">
              <p>LIMITER · SOFT CLIP</p>
              <p className="mt-1 text-[#F5F5F7]">0.0 dBFS CEILING</p>
            </div>
          </div>

          {/* 10-Band Precision EQ Bars */}
          <div className="grid grid-cols-10 items-end gap-2 pt-2 sm:gap-3">
            {DSP_BANDS.map((band) => (
              <div key={band.hz} className="flex flex-col items-center gap-2.5">
                <div className="relative flex h-40 w-full items-end justify-center rounded-full bg-white/[0.06] p-[3px]">
                  <div
                    className="w-full rounded-full bg-[#F5F5F7] transition-all duration-300"
                    style={{ height: `${band.pct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] tabular-nums text-[#86868B]">
                  {band.hz}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 border-t border-white/[0.08] pt-4 text-center font-mono text-[11px] text-[#86868B]">
          {t.ecosystem.stageCaptions.dsp}
        </p>
      </div>
    );
  }

  if (activeIndex === 2) {
    // Visual 2: KLYX Cam 12 Filters & KLYX Studio
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col justify-center">
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
            {CAM_FILTERS.map((f, idx) => {
              const selected = idx === 3;
              return (
                <div
                  key={f.code}
                  className={`flex aspect-[4/3] flex-col justify-between rounded-xl border p-3 ${
                    selected
                      ? 'border-white/35 bg-[#1B1B20]'
                      : 'border-white/[0.07] bg-[#111114]'
                  }`}
                >
                  <span className="font-mono text-[10px] tabular-nums text-[#86868B]">
                    {f.code}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-medium ${
                      selected ? 'text-[#F5F5F7]' : 'text-[#A1A1A6]'
                    }`}
                  >
                    {f.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <p className="mt-6 border-t border-white/[0.08] pt-4 text-center font-mono text-[11px] text-[#86868B]">
          {t.ecosystem.stageCaptions.cam}
        </p>
      </div>
    );
  }

  if (activeIndex === 3) {
    // Visual 3: Full Guest Mode
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col items-center justify-center py-4 text-center">
          <div className="w-full max-w-sm rounded-2xl border border-white/[0.1] bg-[#141416] p-6 text-left">
            <p className="font-mono text-[11px] text-[#86868B]">SESSION · LOCAL DEVICE</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F7]">
              Guest Mode
            </p>
            <div className="mt-5 space-y-3 border-t border-white/[0.08] pt-4 text-[13px]">
              <div className="flex items-center justify-between text-[#D2D2D7]">
                <span>Multi-Source Search</span>
                <span className="font-mono text-[11px] text-[#F5F5F7]">Unlocked</span>
              </div>
              <div className="flex items-center justify-between text-[#D2D2D7]">
                <span>10-Band DSP &amp; 400% Boost</span>
                <span className="font-mono text-[11px] text-[#F5F5F7]">Unlocked</span>
              </div>
              <div className="flex items-center justify-between text-[#D2D2D7]">
                <span>Offline Deck &amp; Playlists</span>
                <span className="font-mono text-[11px] text-[#F5F5F7]">Local Storage</span>
              </div>
              <div className="flex items-center justify-between text-[#86868B]">
                <span>Account Required</span>
                <span className="font-mono text-[11px]">Optional</span>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-6 border-t border-white/[0.08] pt-4 text-center font-mono text-[11px] text-[#86868B]">
          {t.ecosystem.stageCaptions.guest}
        </p>
      </div>
    );
  }

  // Visual 4: TAKT -> KLYX Seamless In-Place Migration
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4">
        <div className="flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border border-white/[0.1] bg-[#141416] p-5">
          <div className="flex flex-col items-start">
            <span className="font-mono text-[11px] text-[#86868B]">v6.x</span>
            <span className="mt-1 text-xl font-bold tracking-tight text-[#A1A1A6]">TAKT</span>
          </div>

          <div className="h-[1px] flex-1 bg-white/[0.16]" />

          <div className="flex items-center gap-3">
            <KlyxLogoMark className="h-11 w-11" />
            <div className="flex flex-col items-start">
              <span className="font-mono text-[11px] text-[#86868B]">v7.0</span>
              <span className="text-xl font-bold tracking-tight text-[#F5F5F7]">KLYX</span>
            </div>
          </div>
        </div>

        <div className="grid w-full max-w-md grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'Package ID', val: 'Identical' },
            { label: 'Playlists', val: 'Preserved' },
            { label: 'Offline Deck', val: 'Intact' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-[#111114] px-3 py-3.5"
            >
              <p className="font-mono text-[10px] text-[#86868B]">{stat.label}</p>
              <p className="mt-1 text-[13px] font-semibold text-[#F5F5F7]">{stat.val}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 border-t border-white/[0.08] pt-4 text-center font-mono text-[11px] text-[#86868B]">
        {t.ecosystem.stageCaptions.migration}
      </p>
    </div>
  );
}

export function Ecosystem({ activeIndex, onChangeIndex }: EcosystemProps) {
  const { t } = useI18n();

  return (
    <section id="ecosystem" className="bg-[#000000] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F5F5F7]">
            {t.ecosystem.title}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#86868B] sm:text-[18px]">
            {t.ecosystem.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 rounded-[32px] border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Apple-Style Interactive Accordion */}
          <div className="flex flex-col justify-center divide-y divide-white/[0.08] lg:col-span-6">
            {t.ecosystem.items.map((item, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <div key={item.id} className="py-5 first:pt-1 last:pb-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => onChangeIndex(idx)}
                    className="btn-tactile flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                  >
                    <span
                      className={`text-[18px] font-semibold tracking-[-0.02em] transition-colors sm:text-[21px] ${
                        isOpen ? 'text-[#F5F5F7]' : 'text-[#86868B] hover:text-[#D2D2D7]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <IconChevronDown
                      className={`h-5 w-5 shrink-0 text-[#86868B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#F5F5F7]' : ''
                      }`}
                    />
                  </button>

                  <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                    <div>
                      <p className="pt-3 text-[14px] leading-relaxed text-[#A1A1A6] sm:text-[15px]">
                        {item.detail}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#86868B]">
                        {item.specs.map((spec, sIdx) => (
                          <span key={spec} className="inline-flex items-center gap-3">
                            <span>{spec}</span>
                            {sIdx < item.specs.length - 1 && (
                              <span aria-hidden="true" className="text-white/20">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Synchronized Dark Luxury Visual Stage */}
          <div className="min-h-[360px] rounded-[24px] border border-white/[0.08] bg-[#060608] p-6 sm:p-8 lg:col-span-6">
            <EcosystemVisual activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}
