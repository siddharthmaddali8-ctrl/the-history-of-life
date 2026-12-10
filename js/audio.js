// Kurzgesagt Procedural Web Audio Synth & Era-Adaptive Soundscape
// Zero external audio files — warm sine/triangle marimba chimes, soft UI feedback,
// meteor whooshes, Easter egg arpeggios, and gentle era-tinted ambient pads.

const SOUND_STORAGE_KEY = 'history_of_life_sound_enabled_v1';

// Era-specific musical root & harmonic triad frequencies (Hz) for subtle ambient pads
const ERA_CHORDS = {
  'fire-dawn':     [130.81, 196.00, 261.63], // C3, G3, C4 (primal warm fifth)
  'neolithic':     [146.83, 220.00, 293.66], // D3, A3, D4 (earthy open)
  'bronze-age':    [164.81, 246.94, 329.63], // E3, B3, E4 (golden resonance)
  'classical':     [174.61, 220.00, 261.63], // F3, A3, C4 (warm Lydian major)
  'medieval':      [146.83, 174.61, 220.00], // D3, F3, A3 (mystical minor)
  'renaissance':   [196.00, 246.94, 293.66], // G3, B3, D4 (bright discovery)
  'industrial':    [130.81, 164.81, 196.00], // C3, E3, G3 (steady mechanical)
  'atomic-flight': [164.81, 196.00, 246.94], // E3, G3, B3 (ethereal tension)
  'space-digital': [174.61, 261.63, 329.63], // F3, C4, E4 (cosmic maj7)
  'hypermodern':   [196.00, 293.66, 369.99]  // G3, D4, F#4 (luminous synth)
};

export function createKurzgesagtAudio() {
  let ctx = null;
  let masterGain = null;
  let padGain = null;
  let padOscs = [];
  let padFilter = null;
  let enabled = false;
  let currentEra = 'fire-dawn';
  let lastHoverMs = 0;

  try {
    enabled = localStorage.getItem(SOUND_STORAGE_KEY) === 'true';
  } catch {
    enabled = false;
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = enabled ? 0.32 : 0.0001;
    masterGain.connect(ctx.destination);
    return ctx;
  }

  function startAmbientPad() {
    const c = ensureContext();
    if (!c || padOscs.length > 0) return;

    padFilter = c.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 460;
    padFilter.Q.value = 1.2;

    padGain = c.createGain();
    padGain.gain.value = 0.0001;
    padFilter.connect(padGain);
    padGain.connect(masterGain);

    const freqs = ERA_CHORDS[currentEra] || ERA_CHORDS['fire-dawn'];
    padOscs = freqs.map((f, idx) => {
      const osc = c.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1) * 4;
      osc.connect(padFilter);
      osc.start();
      return osc;
    });

    padGain.gain.setTargetAtTime(0.085, c.currentTime, 0.9);
  }

  function stopAmbientPad() {
    if (!ctx || !padGain) return;
    padGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
  }

  function playTone(freq, {
    type = 'sine',
    duration = 0.22,
    gain = 0.14,
    delay = 0,
    slideTo = null
  } = {}) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = c.currentTime + delay;

    const osc = c.createOscillator();
    const env = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gain, now + 0.016);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage errors
    }

    if (enabled) {
      const c = ensureContext();
      if (c && masterGain) {
        masterGain.gain.setTargetAtTime(0.32, c.currentTime, 0.08);
        startAmbientPad();
        if (padGain) padGain.gain.setTargetAtTime(0.085, c.currentTime, 0.6);
        playTone(523.25, { type: 'triangle', duration: 0.18, gain: 0.14 });
        playTone(659.25, { type: 'sine', duration: 0.24, gain: 0.12, delay: 0.07 });
      }
    } else if (ctx && masterGain) {
      stopAmbientPad();
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
    }
    return enabled;
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      return setEnabled(!enabled);
    },
    setEnabled,
    unlockIfEnabled() {
      if (enabled) {
        ensureContext();
        startAmbientPad();
      }
    },
    setEra(eraId) {
      if (!eraId || eraId === currentEra) return;
      currentEra = eraId;
      if (!ctx || !padOscs.length || !enabled) return;
      const freqs = ERA_CHORDS[eraId] || ERA_CHORDS['fire-dawn'];
      const now = ctx.currentTime;
      padOscs.forEach((osc, i) => {
        if (freqs[i]) osc.frequency.setTargetAtTime(freqs[i], now, 0.65);
      });
    },
    playHover() {
      if (!enabled) return;
      const now = performance.now();
      if (now - lastHoverMs < 90) return;
      lastHoverMs = now;
      playTone(440 + Math.random() * 110, { type: 'sine', duration: 0.08, gain: 0.045 });
    },
    playClick() {
      playTone(523.25, { type: 'triangle', duration: 0.14, gain: 0.11, slideTo: 659.25 });
    },
    playModalOpen() {
      playTone(392.0, { type: 'sine', duration: 0.18, gain: 0.10 });
      playTone(523.25, { type: 'triangle', duration: 0.24, gain: 0.11, delay: 0.055 });
      playTone(783.99, { type: 'sine', duration: 0.30, gain: 0.08, delay: 0.11 });
    },
    playModalClose() {
      playTone(440.0, { type: 'sine', duration: 0.15, gain: 0.09, slideTo: 293.66 });
    },
    playEggFound() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playTone(n, { type: 'triangle', duration: 0.26, gain: 0.12, delay: i * 0.065 });
      });
    },
    playMeteor() {
      playTone(720, { type: 'sine', duration: 0.34, gain: 0.08, slideTo: 180 });
      playTone(520, { type: 'triangle', duration: 0.28, gain: 0.06, delay: 0.08, slideTo: 140 });
    },
    playQuizCorrect() {
      playTone(587.33, { type: 'triangle', duration: 0.16, gain: 0.13 });
      playTone(880.0, { type: 'sine', duration: 0.28, gain: 0.14, delay: 0.08 });
    },
    playQuizWrong() {
      playTone(261.63, { type: 'triangle', duration: 0.22, gain: 0.11, slideTo: 196.0 });
    }
  };
}
