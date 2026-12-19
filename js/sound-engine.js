// Zero-Dependency Web Audio Kurzgesagt Soundscape & Micro-SFX Engine
// Muted by default. Pure Web Audio API synthesis (zero external MP3/WAV files):
//   - Pentatonic marimba/kalimba plucks on diorama hover
//   - Warm harmonic chord bloom on #event-modal open
//   - Soft atmospheric chime swell on era crossings
// Automatically silences when document.hidden is true.

import { createKurzgesagtAudio } from './audio.js?v=4';

const PENTATONIC_HZ = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

export function createSoundEngine() {
  const base = createKurzgesagtAudio();
  // Enforce muted-by-default unless user explicitly toggles sound on during session
  let muted = true;
  if (base.isEnabled()) {
    base.setEnabled(false);
  }

  let sfxCtx = null;
  let lastPluckAt = 0;
  let noteIndex = 0;

  function ensureSfxCtx() {
    if (muted || document.hidden) return null;
    if (sfxCtx) {
      if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
      return sfxCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    sfxCtx = new Ctx();
    return sfxCtx;
  }

  function playMarimbaPluck(freq, gainPeak = 0.055, duration = 0.16, delay = 0) {
    const c = ensureSfxCtx();
    if (!c || c.state !== 'running') return;
    const t0 = c.currentTime + delay;
    const osc = c.createOscillator();
    const overtone = c.createOscillator();
    const env = c.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t0);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, t0);

    const overGain = c.createGain();
    overGain.gain.setValueAtTime(0.18, t0);

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(env);
    overtone.connect(overGain);
    overGain.connect(env);
    env.connect(c.destination);

    osc.start(t0);
    overtone.start(t0);
    osc.stop(t0 + duration + 0.03);
    overtone.stop(t0 + duration + 0.03);
  }

  // Automatically silence audio when tab is hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (sfxCtx && sfxCtx.state === 'running') {
        sfxCtx.suspend().catch(() => {});
      }
      if (!muted) {
        base.setEnabled(false);
      }
    } else if (!muted) {
      if (sfxCtx && sfxCtx.state === 'suspended') {
        sfxCtx.resume().catch(() => {});
      }
      base.setEnabled(true);
    }
  });

  return {
    ...base,
    isEnabled() {
      return !muted;
    },
    setEnabled(next) {
      muted = !next;
      base.setEnabled(Boolean(next));
      if (!muted) {
        ensureSfxCtx();
        playMarimbaPluck(392.0, 0.06, 0.22, 0);
        playMarimbaPluck(523.25, 0.05, 0.26, 0.06);
      } else if (sfxCtx && sfxCtx.state === 'running') {
        sfxCtx.suspend().catch(() => {});
      }
      return !muted;
    },
    toggle() {
      return this.setEnabled(muted);
    },
    playHover() {
      if (muted || document.hidden) return;
      const now = performance.now();
      if (now - lastPluckAt < 110) return;
      lastPluckAt = now;
      const hz = PENTATONIC_HZ[noteIndex % PENTATONIC_HZ.length];
      noteIndex++;
      playMarimbaPluck(hz, 0.045, 0.14, 0);
    },
    playModalOpen() {
      if (muted || document.hidden) return;
      // Warm Kurzgesagt harmonic chord bloom
      playMarimbaPluck(329.63, 0.055, 0.34, 0);
      playMarimbaPluck(440.0, 0.050, 0.38, 0.055);
      playMarimbaPluck(659.25, 0.045, 0.44, 0.11);
    },
    setEra(eraId) {
      base.setEra(eraId);
      if (muted || document.hidden) return;
      // Soft atmospheric chime swell on era crossing
      playMarimbaPluck(293.66, 0.04, 0.42, 0);
      playMarimbaPluck(440.0, 0.038, 0.48, 0.09);
    }
  };
}
