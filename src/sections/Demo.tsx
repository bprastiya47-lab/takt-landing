import { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../lib/audioEngine';
import { useI18n } from '../lib/i18n';
import { IconPlay, IconStop } from '../components/Icons';
import { MagneticButton } from '../components/MagneticButton';

const PRESET_VALUES: Record<'flat' | 'warm' | 'vocal' | 'night', number[]> = {
  flat: [0, 0, 0, 0, 0],
  warm: [7, 4, -1, 1, 2],
  vocal: [-2, 1, 6, 4, 2],
  night: [4, 2, -2, -3, -4],
};

export function Demo() {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const [gains, setGains] = useState<number[]>([0, 0, 0, 0, 0]);
  const [preset, setPreset] = useState<'flat' | 'warm' | 'vocal' | 'night' | 'custom'>('flat');

  useEffect(() => {
    return () => {
      if (audioEngine.getMode() === 'demo') {
        audioEngine.stop();
      }
    };
  }, []);

  // Real-time AnalyserNode spectrum visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const bins = new Uint8Array(new ArrayBuffer(128));
    const peaks = new Float32Array(48);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      // Horizontal reference lines
      for (let i = 1; i <= 3; i++) {
        const y = (h / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = 'rgba(237, 235, 227, 0.06)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const hasAudio = active && audioEngine.getFrequencyData(bins);
      const barCount = 48;
      const gap = 4;
      const barW = Math.max(2, (w - gap * (barCount - 1)) / barCount);

      for (let i = 0; i < barCount; i++) {
        // Logarithmic-ish mapping so all 5 EQ bands appear balanced
        const binIndex = Math.min(bins.length - 1, Math.floor(Math.pow(i / barCount, 1.35) * 90));
        const raw = hasAudio ? bins[binIndex] / 255 : 0.04;
        const barH = Math.max(4, raw * (h - 24));

        if (barH > peaks[i]) peaks[i] = barH;
        else peaks[i] = Math.max(barH, peaks[i] - 1.2);

        const x = i * (barW + gap);
        const y = h - barH;

        ctx.fillStyle = hasAudio
          ? `rgba(198, 244, 50, ${0.35 + raw * 0.65})`
          : 'rgba(198, 244, 50, 0.16)';
        ctx.fillRect(x, y, barW, barH);

        if (hasAudio && peaks[i] > 8) {
          ctx.fillStyle = 'rgba(237, 235, 227, 0.78)';
          ctx.fillRect(x, h - peaks[i] - 3, barW, 2);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  const toggleSignal = () => {
    if (active) {
      audioEngine.stop();
      setActive(false);
    } else {
      audioEngine.setAllBands(gains);
      audioEngine.startDemo();
      setActive(true);
    }
  };

  const handleBandChange = (index: number, value: number) => {
    const next = [...gains];
    next[index] = value;
    setGains(next);
    setPreset('custom');
    audioEngine.setBandGain(index, value);
  };

  const applyPreset = (name: 'flat' | 'warm' | 'vocal' | 'night') => {
    const vals = [...PRESET_VALUES[name]];
    setGains(vals);
    setPreset(name);
    audioEngine.setAllBands(vals);
  };

  return (
    <section id="demo" className="relative bg-[#0B0F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
              {t.demo.eyebrow}
            </p>
            <h2 className="section-title mt-3 text-[#EDEBE3]">
              {t.demo.headingLead}{' '}
              <span className="serif-accent text-[#C6F432]">{t.demo.headingAccent}</span> 5-Band.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#EDEBE3]/65 sm:text-base lg:col-span-5">
            {t.demo.subtext}
          </p>
        </div>

        {/* Studio EQ Console */}
        <div className="stage-frame bg-millimeter mt-10 overflow-hidden bg-[#121A14]/90 p-5 sm:p-8 lg:p-10">
          {/* Console header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C6F432]/14 pb-5">
            <div className="flex items-center gap-3">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  active ? 'bg-[#C6F432] animate-pulse' : 'bg-[#EDEBE3]/30'
                }`}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDEBE3]/75">
                {active ? t.demo.statusActive : t.demo.statusIdle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton
                onClick={toggleSignal}
                cursorLabel={active ? t.cursor.stop : t.cursor.play}
                className={`gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border border-[#C6F432] bg-[#1E2B21] text-[#C6F432]'
                    : 'bg-[#C6F432] text-[#0B0F0C] hover:bg-[#d7fb60]'
                }`}
              >
                {active ? <IconStop className="h-3.5 w-3.5" /> : <IconPlay className="h-3.5 w-3.5" />}
                <span>{active ? t.demo.stopBtn : t.demo.startBtn}</span>
              </MagneticButton>

              <button
                type="button"
                onClick={() => applyPreset('flat')}
                className="rounded-full border border-[#EDEBE3]/18 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDEBE3]/75 transition-colors hover:border-[#C6F432]/50 hover:text-[#C6F432]"
              >
                {t.demo.resetBtn}
              </button>
            </div>
          </div>

          {/* Live spectrum canvas */}
          <div className="mt-6 h-44 w-full overflow-hidden rounded-2xl border border-[#C6F432]/15 bg-[#0B0F0C]/90 p-3 sm:h-56">
            <canvas
              ref={canvasRef}
              aria-label="Visualizer spektrum audio 5-band"
              className="h-full w-full"
            />
          </div>

          {/* Presets */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#EDEBE3]/50">
              {t.demo.presetsLabel}
            </span>
            {(['flat', 'warm', 'vocal', 'night'] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                  preset === key
                    ? 'bg-[#C6F432] font-medium text-[#0B0F0C]'
                    : 'border border-[#EDEBE3]/15 text-[#EDEBE3]/70 hover:border-[#C6F432]/45 hover:text-[#EDEBE3]'
                }`}
              >
                {t.demo.presets[key]}
              </button>
            ))}
          </div>

          {/* 5 EQ Faders */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-5 sm:gap-4">
            {t.demo.bands.map((band, idx) => {
              const val = gains[idx];
              const formatted = `${val > 0 ? '+' : ''}${val} dB`;
              return (
                <div
                  key={band.freq}
                  className="flex flex-col justify-between rounded-2xl border border-[#EDEBE3]/10 bg-[#0B0F0C]/75 p-4"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs text-[#C6F432]">{band.freq}</span>
                    <span className="font-mono text-xs text-[#EDEBE3]/80">{formatted}</span>
                  </div>

                  <div className="my-4">
                    <input
                      type="range"
                      min={-12}
                      max={12}
                      step={1}
                      value={val}
                      aria-label={`Equalizer ${band.freq} ${band.label}`}
                      onChange={(e) => handleBandChange(idx, Number(e.target.value))}
                      className="eq-slider w-full"
                    />
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#EDEBE3]/48">
                    <span>-12</span>
                    <span className="text-[#EDEBE3]/75">{band.label}</span>
                    <span>+12</span>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-6 font-mono text-[11px] text-[#EDEBE3]/50">{t.demo.note}</p>
        </div>
      </div>
    </section>
  );
}

export default Demo;
