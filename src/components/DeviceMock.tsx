import { IconMic, IconSliders, TaktMark } from './Icons';

interface DeviceMockProps {
  trackIndex: number;
  title: string;
  code: string;
  shotPath?: string;
}

/**
 * Set to true for any track index (0..5) once you place the matching
 * PNG screenshot inside `public/shots/track-0X.png`.
 * Kept false by default to avoid 404 console errors when slots are empty.
 */
const ENABLED_SHOTS: Record<number, boolean> = {};

function ScreenCatalog() {
  const rows = [
    { name: 'Senja di Pelabuhan (Live Acoustic)', tag: 'LIVE', dur: '4:18' },
    { name: 'Kota Lama — Kamar Kos Cover', tag: 'COVER', dur: '3:42' },
    { name: 'Midnight Frequency (Slowed Edit)', tag: 'REMIX', dur: '3:56' },
    { name: 'Rilisan Studio · Original Mix', tag: 'STUDIO', dur: '4:05' },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center justify-between rounded-full border border-[#C6F432]/25 bg-[#0B0F0C]/80 px-3.5 py-2">
          <span className="font-mono text-[11px] text-[#EDEBE3]/80">senja akustik live...</span>
          <span className="font-mono text-[10px] text-[#C6F432]">MULTI-SRC</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {['All', 'Official', 'Cover', 'Remix', 'Live'].map((pill, i) => (
            <span
              key={pill}
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] ${
                i === 0
                  ? 'bg-[#C6F432] font-medium text-[#0B0F0C]'
                  : 'border border-[#EDEBE3]/12 text-[#EDEBE3]/60'
              }`}
            >
              {pill}
            </span>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          {rows.map((r, i) => (
            <div
              key={r.name}
              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 ${
                i === 0
                  ? 'border-[#C6F432]/35 bg-[#1E2B21]/65'
                  : 'border-[#EDEBE3]/8 bg-[#121A14]/70'
              }`}
            >
              <div className="min-w-0 pr-2">
                <p className="truncate text-xs font-medium text-[#EDEBE3]">{r.name}</p>
                <span className="font-mono text-[10px] text-[#C6F432]/80">{r.tag}</span>
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#EDEBE3]/50">{r.dur}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-full border border-[#C6F432]/20 bg-[#141B16] px-3.5 py-2">
        <span className="font-mono text-[10px] text-[#EDEBE3]/70">4 SOURCES INDEXED</span>
        <span className="h-2 w-2 rounded-full bg-[#C6F432]" />
      </div>
    </div>
  );
}

function ScreenInstant() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-[#C6F432]/30 bg-[#C6F432]/10 px-2.5 py-1 font-mono text-[10px] text-[#C6F432]">
          PRELOADED · NEXT 2
        </span>
        <span className="font-mono text-[10px] text-[#EDEBE3]/55">DATA SAVER ON</span>
      </div>

      {/* Abstract vinyl/frequency artwork */}
      <div className="relative my-3 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-[#C6F432]/20 bg-[#0B0F0C]">
        <svg viewBox="0 0 260 120" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="130" cy="60" r="44" stroke="#C6F432" strokeOpacity="0.22" strokeWidth="1" />
          <circle cx="130" cy="60" r="28" stroke="#C6F432" strokeOpacity="0.45" strokeWidth="1.2" />
          <path
            d="M16 60H64L78 36L96 84L116 24L136 92L156 38L174 74L188 60H244"
            stroke="#C6F432"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div>
        <p className="text-sm font-medium text-[#EDEBE3]">Langit Tengah Malam</p>
        <p className="mt-0.5 font-mono text-[11px] text-[#EDEBE3]/55">Arsip Sesi · 01:42 / 03:54</p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EDEBE3]/12">
          <div className="h-full w-[46%] rounded-full bg-[#C6F432]" />
        </div>
        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#EDEBE3]/60">
          <span>SLEEP TIMER · 30m</span>
          <span className="text-[#C6F432]">QUEUE READY</span>
        </div>
      </div>
    </div>
  );
}

function ScreenListen() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#C6F432]">
        <span>TAKT LISTEN · MIC ACTIVE</span>
        <span>SYNC LYRICS</span>
      </div>

      <div className="relative mx-auto my-2 flex h-32 w-32 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-[#C6F432]/18" />
        <span className="absolute inset-3 rounded-full border border-[#C6F432]/32" />
        <span className="absolute inset-6 rounded-full border border-[#C6F432]/55 bg-[#1E2B21]/60" />
        <IconMic className="relative h-7 w-7 text-[#C6F432]" />
      </div>

      <div className="space-y-2 rounded-2xl border border-[#C6F432]/20 bg-[#0B0F0C]/85 p-3.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EDEBE3]/45">
          MATCHED · 00:48
        </p>
        <p className="text-xs text-[#EDEBE3]/40">Di bawah lampu jalan yang redup</p>
        <p className="text-sm font-medium text-[#C6F432]">
          nada pelan menuntun langkah pulang
        </p>
        <p className="text-xs text-[#EDEBE3]/40">hingga pagi membuka jendela lagi</p>
      </div>
    </div>
  );
}

function ScreenEqualizer() {
  const bars = [
    { label: '60', pct: 74, db: '+5' },
    { label: '230', pct: 58, db: '+2' },
    { label: '910', pct: 48, db: '0' },
    { label: '3.6k', pct: 68, db: '+4' },
    { label: '14k', pct: 62, db: '+3' },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconSliders className="h-4 w-4 text-[#C6F432]" />
          <span className="font-mono text-[11px] text-[#EDEBE3]">5-BAND DSP</span>
        </div>
        <span className="rounded-full bg-[#C6F432]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#C6F432]">
          STUDIO WARM
        </span>
      </div>

      {/* Response curve */}
      <svg viewBox="0 0 260 64" className="my-2 w-full" fill="none" aria-hidden="true">
        <path
          d="M8 22 C 45 18, 72 34, 118 36 C 165 38, 195 16, 252 24"
          stroke="#C6F432"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="8" y1="36" x2="252" y2="36" stroke="#EDEBE3" strokeOpacity="0.14" strokeDasharray="3 4" />
      </svg>

      <div className="grid grid-cols-5 gap-2.5">
        {bars.map((b) => (
          <div key={b.label} className="flex flex-col items-center gap-2">
            <span className="font-mono text-[10px] text-[#C6F432]">{b.db}dB</span>
            <div className="relative h-24 w-2 rounded-full bg-[#EDEBE3]/12">
              <div
                className="absolute inset-x-0 bottom-0 rounded-full bg-[#C6F432]"
                style={{ height: `${b.pct}%` }}
              />
              <span
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-[#0B0F0C] bg-[#C6F432]"
                style={{ bottom: `${b.pct}%` }}
              />
            </div>
            <span className="font-mono text-[10px] text-[#EDEBE3]/55">{b.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenOffline() {
  const saved = [
    { title: 'Hujan di Utara (Acoustic)', size: '4.1 MB' },
    { title: 'Kereta Malam · Live Tape', size: '5.8 MB' },
    { title: 'Lo-Fi Ruang Kerja 04', size: '3.6 MB' },
  ];

  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between rounded-xl border border-[#C6F432]/25 bg-[#1E2B21]/65 px-3.5 py-2.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6F432]">
            OFFLINE DECK
          </p>
          <p className="mt-0.5 text-xs text-[#EDEBE3]/75">0 KB data seluler terpakai</p>
        </div>
        <div className="flex h-5 w-9 items-center justify-end rounded-full bg-[#C6F432] p-0.5">
          <span className="h-4 w-4 rounded-full bg-[#0B0F0C]" />
        </div>
      </div>

      <div className="my-3 space-y-2">
        {saved.map((item) => (
          <div
            key={item.title}
            className="flex items-center justify-between rounded-xl border border-[#EDEBE3]/10 bg-[#121A14] px-3 py-2.5"
          >
            <div className="min-w-0 pr-2">
              <p className="truncate text-xs font-medium text-[#EDEBE3]">{item.title}</p>
              <p className="font-mono text-[10px] text-[#C6F432]/75">LOCAL STORAGE</p>
            </div>
            <span className="font-mono text-[10px] text-[#EDEBE3]/50">{item.size}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#EDEBE3]/55">
        <span>3 TRACKS CACHED</span>
        <span>AIRPLANE READY</span>
      </div>
    </div>
  );
}

function ScreenMood() {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-[#C6F432]">MUSIC PSYCHOLOGY</span>
        <span className="text-[#EDEBE3]/55">23:15 · NIGHT</span>
      </div>

      <div className="my-3 rounded-2xl border border-[#C6F432]/20 bg-[#0B0F0C]/85 p-3.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#EDEBE3]/50">
          DAILY RHYTHM CURVE
        </p>
        <svg viewBox="0 0 240 80" className="mt-2 w-full" fill="none" aria-hidden="true">
          <path
            d="M8 62 C 42 58, 60 18, 96 22 C 132 26, 152 46, 184 42 C 206 39, 222 56, 234 60"
            stroke="#C6F432"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="196" cy="46" r="5" fill="#C6F432" />
          <circle cx="196" cy="46" r="10" stroke="#C6F432" strokeOpacity="0.35" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-[#EDEBE3]/45">
          <span>07:00 FOCUS</span>
          <span>14:00 DRIFT</span>
          <span className="text-[#C6F432]">23:00 CALM</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-[#C6F432]/28 bg-[#1E2B21]/60 p-2.5">
          <p className="font-mono text-[10px] text-[#C6F432]">TEMPO</p>
          <p className="mt-1 text-sm font-medium text-[#EDEBE3]">78–92 BPM</p>
        </div>
        <div className="rounded-xl border border-[#EDEBE3]/10 bg-[#121A14] p-2.5">
          <p className="font-mono text-[10px] text-[#EDEBE3]/55">MOOD</p>
          <p className="mt-1 text-sm font-medium text-[#EDEBE3]">Tenang / Fokus</p>
        </div>
      </div>
    </div>
  );
}

const SCREENS = [
  ScreenCatalog,
  ScreenInstant,
  ScreenListen,
  ScreenEqualizer,
  ScreenOffline,
  ScreenMood,
];

export function DeviceMock({ trackIndex, title, code, shotPath }: DeviceMockProps) {
  const Screen = SCREENS[trackIndex] ?? ScreenCatalog;
  const useShot = Boolean(shotPath && ENABLED_SHOTS[trackIndex]);

  return (
    <div className="relative mx-auto w-full max-w-[360px] rounded-[34px] border border-[#C6F432]/25 bg-[#0E1410] p-3 shadow-[0_36px_90px_-24px_rgba(0,0,0,0.85)]">
      {/* Device bezel header */}
      <div className="mb-2.5 flex items-center justify-between px-3 pt-1">
        <div className="flex items-center gap-1.5">
          <TaktMark className="h-3.5 w-3.5 text-[#C6F432]" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#EDEBE3]/70">TAKT</span>
        </div>
        <span className="h-1.5 w-12 rounded-full bg-[#EDEBE3]/12" />
        <span className="font-mono text-[10px] text-[#EDEBE3]/45">{code}</span>
      </div>

      {/* Screen viewport */}
      <div className="relative h-[340px] overflow-hidden rounded-[24px] border border-[#EDEBE3]/10 bg-[#141B16] p-4 sm:h-[370px]">
        {useShot && shotPath ? (
          <img
            src={shotPath}
            alt={`Tampilan aplikasi TAKT — ${title}`}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <Screen />
        )}
      </div>
    </div>
  );
}
