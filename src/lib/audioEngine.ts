export const EQ_FREQUENCIES = [60, 230, 910, 3600, 14000] as const;

class TaktAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private filters: BiquadFilterNode[] = [];
  private activeNodes: AudioNode[] = [];
  private timerIds: number[] = [];
  private mode: 'idle' | 'preview' | 'demo' = 'idle';
  private eqGains: number[] = [0, 0, 0, 0, 0];
  private stepInterval: number | null = null;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.82;

      this.filters = EQ_FREQUENCIES.map((freq, idx) => {
        const filter = this.ctx!.createBiquadFilter();
        filter.frequency.value = freq;
        if (idx === 0) filter.type = 'lowshelf';
        else if (idx === EQ_FREQUENCIES.length - 1) filter.type = 'highshelf';
        else {
          filter.type = 'peaking';
          filter.Q.value = 1.15;
        }
        filter.gain.value = this.eqGains[idx];
        return filter;
      });

      for (let i = 0; i < this.filters.length - 1; i++) {
        this.filters[i].connect(this.filters[i + 1]);
      }
      this.filters[this.filters.length - 1].connect(this.analyser);
      this.analyser.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getMode() {
    return this.mode;
  }

  public setBandGain(index: number, gainDb: number) {
    const clamped = Math.max(-12, Math.min(12, gainDb));
    this.eqGains[index] = clamped;
    if (this.filters[index] && this.ctx) {
      this.filters[index].gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.03);
    }
  }

  public setAllBands(gains: number[]) {
    gains.forEach((g, i) => this.setBandGain(i, g));
  }

  public getFrequencyData(target: Uint8Array<ArrayBuffer>): boolean {
    if (!this.analyser || this.mode === 'idle') return false;
    this.analyser.getByteFrequencyData(target);
    return true;
  }

  public stop() {
    this.timerIds.forEach((id) => window.clearTimeout(id));
    this.timerIds = [];
    if (this.stepInterval !== null) {
      window.clearInterval(this.stepInterval);
      this.stepInterval = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.06);
    }

    const nodesToStop = [...this.activeNodes];
    this.activeNodes = [];
    window.setTimeout(() => {
      nodesToStop.forEach((n) => {
        try {
          if ('stop' in n && typeof (n as OscillatorNode).stop === 'function') {
            (n as OscillatorNode).stop();
          }
          n.disconnect();
        } catch {
          // already stopped
        }
      });
    }, 180);

    this.mode = 'idle';
  }

  private scheduleChordPulse(freqs: number[], durationSec: number, gainLevel: number) {
    if (!this.ctx || !this.filters[0]) return;
    const now = this.ctx.currentTime;
    const input = this.filters[0];

    freqs.forEach((f, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : idx % 2 === 0 ? 'sine' : 'sawtooth';
      osc.frequency.setValueAtTime(f, now);

      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(idx === 0 ? 420 : 2800, now);

      const perVoice = gainLevel / freqs.length;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(perVoice, now + 0.14);
      env.gain.exponentialRampToValueAtTime(perVoice * 0.55, now + durationSec * 0.72);
      env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(lp);
      lp.connect(env);
      env.connect(input);

      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }

  public startPreview10s(onProgress: (ratio: number) => void, onEnd: () => void) {
    this.stop();
    const ctx = this.ensureContext();
    this.mode = 'preview';

    // Reset EQ flat for clean hero preview
    this.setAllBands([0, 0, 0, 0, 0]);

    const now = ctx.currentTime;
    this.masterGain!.gain.cancelScheduledValues(now);
    this.masterGain!.gain.setValueAtTime(0.0001, now);
    this.masterGain!.gain.linearRampToValueAtTime(0.32, now + 0.25);

    // 4-chord warm ambient progression over 10 seconds
    const chords = [
      [110.0, 220.0, 261.63, 329.63, 392.0], // Am9
      [87.31, 174.61, 220.0, 261.63, 329.63], // Fmaj7
      [98.0, 196.0, 246.94, 293.66, 392.0], // G6
      [110.0, 220.0, 261.63, 329.63, 440.0], // Am add9
    ];

    chords.forEach((chord, idx) => {
      const id = window.setTimeout(() => {
        if (this.mode !== 'preview') return;
        this.scheduleChordPulse(chord, 2.55, 0.52);
      }, idx * 2450);
      this.timerIds.push(id);
    });

    const startTime = performance.now();
    const durationMs = 10000;

    this.stepInterval = window.setInterval(() => {
      if (this.mode !== 'preview') return;
      const elapsed = performance.now() - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      onProgress(ratio);
      if (ratio >= 1) {
        this.stop();
        onEnd();
      }
    }, 60);
  }

  public startDemo() {
    this.stop();
    const ctx = this.ensureContext();
    this.mode = 'demo';

    const now = ctx.currentTime;
    this.masterGain!.gain.cancelScheduledValues(now);
    this.masterGain!.gain.setValueAtTime(0.0001, now);
    this.masterGain!.gain.linearRampToValueAtTime(0.34, now + 0.3);

    // Rich harmonic bed spanning low (65Hz), mid (220-880Hz), and upper harmonics (3-12kHz)
    // so every one of the 5 EQ bands produces an unmistakable audible & visual change.
    const chords = [
      [65.41, 130.81, 196.0, 246.94, 329.63, 523.25], // Cmaj7
      [73.42, 146.83, 220.0, 261.63, 349.23, 587.33], // Dm7
      [82.41, 164.81, 246.94, 293.66, 392.0, 659.25], // Em7
      [87.31, 174.61, 220.0, 261.63, 329.63, 523.25], // Fmaj7
    ];

    let step = 0;
    const playBar = () => {
      if (this.mode !== 'demo') return;
      const chord = chords[step % chords.length];
      this.scheduleChordPulse(chord, 2.35, 0.56);

      // Gentle upper sparkle note for 3.6kHz and 14kHz bands
      const hiId = window.setTimeout(() => {
        if (this.mode !== 'demo') return;
        this.scheduleChordPulse([chord[4] * 2, chord[5] * 2], 1.0, 0.16);
      }, 950);
      this.timerIds.push(hiId);

      step += 1;
    };

    playBar();
    this.stepInterval = window.setInterval(playBar, 2200);
  }
}

export const audioEngine = new TaktAudioEngine();
