import { useI18n } from '../lib/i18n';
import { IconChevronDown, RefourxLogoMark, RefourxXGlyph } from '../components/Icons';

interface EcosystemProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

const DSP_BANDS = [
  { hz: '32', pct: 64 },
  { hz: '64', pct: 80, accent: true },
  { hz: '125', pct: 60 },
  { hz: '250', pct: 48 },
  { hz: '500', pct: 54 },
  { hz: '1K', pct: 64 },
  { hz: '2K', pct: 74 },
  { hz: '4K', pct: 84, accent: true },
  { hz: '8K', pct: 72 },
  { hz: '16K', pct: 66 },
];

const VOICE_WAVE_BARS = [24, 46, 72, 38, 88, 64, 96, 54, 78, 42, 66, 30];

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
  const { locale, t } = useI18n();
  const isId = locale === 'id';

  if (activeIndex === 0) {
    // Visual 0: Asisten Suara "X" (Hands-Free & Layar Mati)
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col justify-center gap-5 py-2">
          <div className="rounded-2xl border border-[#F4F7F4]/[0.1] bg-[#141815] p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C4F135]/30 bg-[#0B0F0C]">
                  <RefourxXGlyph className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-[#F4F7F4]">
                    {isId ? '"Hai X" / "Hello X"' : '"Hello X" / "Hai X"'}
                  </p>
                  <p className="font-mono text-[11px] text-[#8E9890]">
                    {isId ? 'SIAGA LAYAR MATI · 100% ON-DEVICE' : 'SCREEN-OFF STANDBY · 100% ON-DEVICE'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-[#C4F135]">v12.1</span>
            </div>

            {/* Voice waveform bars */}
            <div className="mt-6 flex h-16 items-center justify-between gap-1.5 rounded-xl bg-[#0B0F0C] px-4">
              {VOICE_WAVE_BARS.map((height, idx) => (
                <span
                  key={idx}
                  className={`block w-full rounded-full ${
                    idx === 4 || idx === 6 ? 'bg-[#C4F135]' : 'bg-[#F4F7F4]/30'
                  }`}
                  style={{ height: `${Math.round(height * 0.56)}%` }}
                />
              ))}
            </div>

            {/* Example voice intents */}
            <div className="mt-5 space-y-2.5 border-t border-[#F4F7F4]/[0.08] pt-4 text-[13px]">
              <div className="flex items-center justify-between gap-3 text-[#D6DDD7]">
                <span>{isId ? '"Hai X, putar playlist malam"' : '"Hello X, play late night mix"'}</span>
                <span className="font-mono text-[11px] text-[#C4F135]">
                  {isId ? 'Putar' : 'Play'}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[#D6DDD7]">
                <span>{isId ? '"Aktifkan Slowed + Reverb"' : '"Enable Slowed + Reverb"'}</span>
                <span className="font-mono text-[11px] text-[#F4F7F4]">Vibe Lab</span>
              </div>
              <div className="flex items-center justify-between gap-3 text-[#A7B0A9]">
                <span>{isId ? 'Teman ngobrol & curhat lokal' : 'On-device conversational companion'}</span>
                <span className="font-mono text-[11px] text-[#8E9890]">Private</span>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-6 border-t border-[#F4F7F4]/[0.08] pt-4 text-center font-mono text-[11px] text-[#8E9890]">
          {t.ecosystem.stageCaptions.voice}
        </p>
      </div>
    );
  }

  if (activeIndex === 1) {
    // Visual 1: Audio Vibe Lab, A-B Loop & 10-Band DSP
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col justify-center gap-5">
          <div className="flex items-end justify-between border-b border-[#F4F7F4]/[0.08] pb-4">
            <div>
              <p className="font-mono text-[11px] text-[#8E9890]">VOLUME BOOSTER</p>
              <p className="mt-1 text-5xl font-bold tracking-[-0.04em] tabular-nums text-[#F4F7F4]">
                400%
              </p>
            </div>
            <div className="text-right font-mono text-[11px] tabular-nums text-[#8E9890]">
              <p>A-B LOOP · SPEED 0.88x</p>
              <p className="mt-1 text-[#C4F135]">SLOWED + REVERB · 8D</p>
            </div>
          </div>

          {/* Preset & Loop Readout Strip */}
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
            <div className="rounded-xl border border-[#C4F135]/40 bg-[#141815] py-2 text-[#C4F135]">
              Slowed+Reverb
            </div>
            <div className="rounded-xl border border-[#F4F7F4]/[0.08] bg-[#121713] py-2 text-[#A7B0A9]">
              Nightcore
            </div>
            <div className="rounded-xl border border-[#F4F7F4]/[0.08] bg-[#121713] py-2 text-[#A7B0A9]">
              8D Spatial
            </div>
          </div>

          {/* 10-Band Precision EQ Bars */}
          <div className="grid grid-cols-10 items-end gap-2 pt-1 sm:gap-3">
            {DSP_BANDS.map((band) => (
              <div key={band.hz} className="flex flex-col items-center gap-2">
                <div className="relative flex h-32 w-full items-end justify-center rounded-full bg-[#F4F7F4]/[0.06] p-[3px]">
                  <div
                    className={`w-full rounded-full transition-all duration-300 ${
                      band.accent ? 'bg-[#C4F135]' : 'bg-[#F4F7F4]'
                    }`}
                    style={{ height: `${band.pct}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] tabular-nums text-[#8E9890]">
                  {band.hz}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-6 border-t border-[#F4F7F4]/[0.08] pt-4 text-center font-mono text-[11px] text-[#8E9890]">
          {t.ecosystem.stageCaptions.dsp}
        </p>
      </div>
    );
  }

  if (activeIndex === 2) {
    // Visual 2: ReFourX Cam, Studio & Lyric Quote Card
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col justify-center gap-4">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {CAM_FILTERS.map((f, idx) => {
              const selected = idx === 1;
              return (
                <div
                  key={f.code}
                  className={`flex aspect-[4/3] flex-col justify-between rounded-xl border p-2.5 ${
                    selected
                      ? 'border-[#C4F135]/50 bg-[#18201A]'
                      : 'border-[#F4F7F4]/[0.07] bg-[#121713]'
                  }`}
                >
                  <span className="font-mono text-[10px] tabular-nums text-[#8E9890]">
                    {f.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-medium ${
                      selected ? 'text-[#C4F135]' : 'text-[#A7B0A9]'
                    }`}
                  >
                    {f.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Lyric Quote Card Poster Preview */}
          <div className="rounded-xl border border-[#F4F7F4]/[0.1] bg-[#141815] px-4 py-3.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#8E9890]">
              <span className="text-[#C4F135]">LYRIC QUOTE CARD</span>
              <span>REFOURX STUDIO</span>
            </div>
            <p className="mt-1.5 text-[14px] font-semibold tracking-tight text-[#F4F7F4]">
              {isId
                ? '"Nada terbaik selalu hidup tanpa batas perangkat."'
                : '"The best frequencies stay alive across every screen."'}
            </p>
          </div>
        </div>
        <p className="mt-6 border-t border-[#F4F7F4]/[0.08] pt-4 text-center font-mono text-[11px] text-[#8E9890]">
          {t.ecosystem.stageCaptions.cam}
        </p>
      </div>
    );
  }

  if (activeIndex === 3) {
    // Visual 3: Tema Perayaan Hidup & Mode Tamu
    const themes = isId
      ? ['Natal', 'Tahun Baru', 'Ramadan', 'Imlek']
      : ['Christmas', 'New Year', 'Ramadan', 'Lunar'];

    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-1 flex-col items-center justify-center gap-4 py-2">
          <div className="w-full max-w-sm rounded-2xl border border-[#F4F7F4]/[0.1] bg-[#141815] p-5 text-left">
            <p className="font-mono text-[11px] text-[#C4F135]">
              {isId ? 'TEMA PERAYAAN HIDUP' : 'LIVE FESTIVE THEMES'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
              {themes.map((label, idx) => (
                <div
                  key={label}
                  className={`rounded-lg border px-3 py-2 ${
                    idx === 0
                      ? 'border-[#C4F135]/40 bg-[#0B0F0C] text-[#F4F7F4]'
                      : 'border-[#F4F7F4]/[0.07] bg-[#0B0F0C]/70 text-[#A7B0A9]'
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2.5 border-t border-[#F4F7F4]/[0.08] pt-4 text-[13px]">
              <div className="flex items-center justify-between text-[#D6DDD7]">
                <span>{isId ? 'Mode Tamu Penuh' : 'Full Guest Mode'}</span>
                <span className="font-mono text-[11px] text-[#C4F135]">
                  {isId ? 'Aktif' : 'Unlocked'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#D6DDD7]">
                <span>{isId ? 'Pustaka & DSP Lokal' : 'Local Library & DSP'}</span>
                <span className="font-mono text-[11px] text-[#F4F7F4]">On-Device</span>
              </div>
              <div className="flex items-center justify-between text-[#8E9890]">
                <span>{isId ? 'Wajib Login' : 'Mandatory Account'}</span>
                <span className="font-mono text-[11px]">{isId ? 'Opsional' : 'Optional'}</span>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-6 border-t border-[#F4F7F4]/[0.08] pt-4 text-center font-mono text-[11px] text-[#8E9890]">
          {t.ecosystem.stageCaptions.guest}
        </p>
      </div>
    );
  }

  // Visual 4: TAKT / KLYX -> ReFourX v12.1 Seamless In-Place Migration
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4">
        <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-[#F4F7F4]/[0.1] bg-[#141815] p-5">
          <div className="flex flex-col items-start">
            <span className="font-mono text-[10px] text-[#8E9890]">LEGACY</span>
            <span className="mt-1 text-[17px] font-bold tracking-tight text-[#A7B0A9]">
              TAKT / KLYX
            </span>
          </div>

          <div className="h-[1px] flex-1 bg-[#F4F7F4]/[0.18]" />

          <div className="flex items-center gap-3">
            <RefourxLogoMark className="h-11 w-11 shrink-0" />
            <div className="flex flex-col items-start">
              <span className="font-mono text-[10px] text-[#C4F135]">v12.1</span>
              <span className="text-[18px] font-bold tracking-tight text-[#F4F7F4]">ReFourX</span>
            </div>
          </div>
        </div>

        <div className="w-full max-w-md rounded-xl border border-[#F4F7F4]/[0.08] bg-[#121713] px-4 py-3 text-center">
          <p className="font-mono text-[10px] text-[#8E9890]">PACKAGE ID</p>
          <p className="mt-1 font-mono text-[12px] text-[#C4F135]">
            id.my.ohternyatapedia.takt
          </p>
        </div>

        <div className="grid w-full max-w-md grid-cols-3 gap-2.5 text-center">
          {[
            { label: 'Package ID', val: isId ? 'Identik' : 'Identical' },
            { label: 'Playlists', val: isId ? 'Aman' : 'Preserved' },
            { label: 'Offline Data', val: 'Zero Loss' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#F4F7F4]/[0.08] bg-[#121713] px-3 py-3"
            >
              <p className="font-mono text-[10px] text-[#8E9890]">{stat.label}</p>
              <p className="mt-1 text-[13px] font-semibold text-[#F4F7F4]">{stat.val}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 border-t border-[#F4F7F4]/[0.08] pt-4 text-center font-mono text-[11px] text-[#8E9890]">
        {t.ecosystem.stageCaptions.migration}
      </p>
    </div>
  );
}

export function Ecosystem({ activeIndex, onChangeIndex }: EcosystemProps) {
  const { t } = useI18n();

  return (
    <section id="ecosystem" className="bg-[#0B0F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F4F7F4] [text-wrap:balance]">
            {t.ecosystem.title}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#8E9890] sm:text-[18px]">
            {t.ecosystem.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 rounded-[32px] border border-[#F4F7F4]/[0.08] bg-[#121713] p-6 sm:p-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column: Interactive Accordion */}
          <div className="flex flex-col justify-center divide-y divide-[#F4F7F4]/[0.08] lg:col-span-6">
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
                      className={`text-[17px] font-semibold tracking-[-0.02em] transition-colors sm:text-[20px] ${
                        isOpen ? 'text-[#F4F7F4]' : 'text-[#8E9890] hover:text-[#D6DDD7]'
                      }`}
                    >
                      {item.title}
                    </span>
                    <IconChevronDown
                      className={`h-5 w-5 shrink-0 text-[#8E9890] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#C4F135]' : ''
                      }`}
                    />
                  </button>

                  <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                    <div>
                      <p className="pt-3 text-[14px] leading-relaxed text-[#A7B0A9] sm:text-[15px]">
                        {item.detail}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#8E9890]">
                        {item.specs.map((spec, sIdx) => (
                          <span key={spec} className="inline-flex items-center gap-3">
                            <span className={sIdx === 0 ? 'text-[#C4F135]' : ''}>{spec}</span>
                            {sIdx < item.specs.length - 1 && (
                              <span aria-hidden="true" className="text-[#F4F7F4]/20">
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

          {/* Right Column: Synchronized Dark Obsidian Visual Stage */}
          <div className="min-h-[380px] rounded-[24px] border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] p-6 sm:p-8 lg:col-span-6">
            <EcosystemVisual activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}
