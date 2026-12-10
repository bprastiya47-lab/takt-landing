/**
 * ReFourX v12.1 Analog Synth Chime (F#m11)
 * Phase 1 (0ms): Sub-bass thump 82Hz -> 46Hz
 * Phase 2 (480ms): Warm F#m11 chord (F#3, C#4, E4, G#4, B4) through lowpass sweep 1800Hz -> 420Hz
 */

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx || sharedCtx.state === 'closed') {
    sharedCtx = new AudioCtx();
  }
  return sharedCtx;
}

export async function playKlyxChime(): Promise<boolean> {
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
  } catch {
    return false;
  }

  if (ctx.state !== 'running') return false;

  const now = ctx.currentTime + 0.02;

  // Master gentle compressor / gain to prevent clipping
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.85, now);
  master.connect(ctx.destination);

  // ------------------------------------------------------------------
  // Phase 1 (0ms): Sub-bass analog thump (82Hz -> 46Hz)
  // ------------------------------------------------------------------
  const subOsc = ctx.createOscillator();
  const subGain = ctx.createGain();
  subOsc.type = 'sine';
  subOsc.frequency.setValueAtTime(82, now);
  subOsc.frequency.exponentialRampToValueAtTime(46, now + 0.36);

  subGain.gain.setValueAtTime(0.0001, now);
  subGain.gain.linearRampToValueAtTime(0.34, now + 0.018);
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

  subOsc.connect(subGain);
  subGain.connect(master);
  subOsc.start(now);
  subOsc.stop(now + 0.48);

  // Subtle tactile click transient on X landing
  const transientOsc = ctx.createOscillator();
  const transientGain = ctx.createGain();
  transientOsc.type = 'triangle';
  transientOsc.frequency.setValueAtTime(220, now);
  transientOsc.frequency.exponentialRampToValueAtTime(74, now + 0.06);
  transientGain.gain.setValueAtTime(0.0001, now);
  transientGain.gain.linearRampToValueAtTime(0.09, now + 0.006);
  transientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
  transientOsc.connect(transientGain);
  transientGain.connect(master);
  transientOsc.start(now);
  transientOsc.stop(now + 0.09);

  // ------------------------------------------------------------------
  // Phase 2 (520ms): F#m11 Chord through resonant lowpass sweep (1800Hz -> 420Hz)
  // Notes: F#3 (185.00), C#4 (277.18), E4 (329.63), G#4 (415.30), B4 (493.88)
  // ------------------------------------------------------------------
  const chordStart = now + 0.52;
  const chordEnd = chordStart + 1.55;
  const chordFreqs = [185.0, 277.18, 329.63, 415.3, 493.88];

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.Q.setValueAtTime(1.4, chordStart);
  filter.frequency.setValueAtTime(1800, chordStart);
  filter.frequency.exponentialRampToValueAtTime(420, chordStart + 1.32);

  const chordGain = ctx.createGain();
  chordGain.gain.setValueAtTime(0.0001, chordStart);
  chordGain.gain.linearRampToValueAtTime(0.2, chordStart + 0.12);
  chordGain.gain.setValueAtTime(0.18, chordStart + 0.58);
  chordGain.gain.exponentialRampToValueAtTime(0.0001, chordEnd);

  filter.connect(chordGain);
  chordGain.connect(master);

  chordFreqs.forEach((freq, idx) => {
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const voiceGain = ctx.createGain();

    oscA.type = idx === 0 ? 'triangle' : 'sawtooth';
    oscB.type = 'triangle';

    // Subtle analog chorus detune
    oscA.frequency.setValueAtTime(freq, chordStart);
    oscB.frequency.setValueAtTime(freq * 1.003, chordStart);

    // Slight stagger left->right matching the 4 K-equalizer bars
    const onset = chordStart + idx * 0.028;
    const level = idx === 0 ? 0.24 : 0.14;
    voiceGain.gain.setValueAtTime(0.0001, onset);
    voiceGain.gain.linearRampToValueAtTime(level, onset + 0.09);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, chordEnd);

    oscA.connect(voiceGain);
    oscB.connect(voiceGain);
    voiceGain.connect(filter);

    oscA.start(onset);
    oscB.start(onset);
    oscA.stop(chordEnd + 0.04);
    oscB.stop(chordEnd + 0.04);
  });

  return true;
}
