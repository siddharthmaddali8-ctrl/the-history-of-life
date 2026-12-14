// Kurzgesagt Procedural Web Audio Synth & Era-Adaptive Soundscape
// Zero external audio files — warm sine/triangle marimba chimes, soft UI feedback,
// meteor whooshes, Easter egg arpeggios, and gentle era-tinted ambient pads.

const SOUND_STORAGE_KEY = 'history_of_life_sound_enabled_v1';

// Era-specific musical profiles: ambient chord, melodic scale, timbre, filter cutoff & step tempo
const ERA_PROFILES = {
  'fire-dawn':        { chord: [130.81, 196.00, 261.63], scale: [261.63, 293.66, 329.63, 392.00, 440.00], type: 'sine',     cutoff: 360, stepMs: 780, label: 'Primal Hearth' },
  'neolithic':        { chord: [146.83, 220.00, 293.66], scale: [293.66, 329.63, 392.00, 440.00, 523.25], type: 'triangle', cutoff: 440, stepMs: 720, label: 'Pastoral Flute' },
  'bronze-age':       { chord: [164.81, 246.94, 329.63], scale: [329.63, 369.99, 440.00, 493.88, 587.33], type: 'triangle', cutoff: 560, stepMs: 660, label: 'Golden Lyre' },
  'classical':        { chord: [174.61, 220.00, 261.63], scale: [349.23, 392.00, 440.00, 523.25, 587.33], type: 'triangle', cutoff: 640, stepMs: 600, label: 'Aegean Harp' },
  'medieval':         { chord: [146.83, 174.61, 220.00], scale: [293.66, 329.63, 349.23, 440.00, 523.25], type: 'triangle', cutoff: 520, stepMs: 680, label: 'Abbey Bells' },
  'renaissance':      { chord: [196.00, 246.94, 293.66], scale: [392.00, 440.00, 493.88, 587.33, 659.25], type: 'triangle', cutoff: 760, stepMs: 520, label: 'Clockwork Spinet' },
  'industrial':       { chord: [130.81, 164.81, 196.00], scale: [196.00, 261.63, 329.63, 392.00, 493.88], type: 'sawtooth', cutoff: 480, stepMs: 480, label: 'Steam Pulse' },
  'atomic-flight':    { chord: [164.81, 196.00, 246.94], scale: [329.63, 392.00, 493.88, 587.33, 659.25], type: 'sine',     cutoff: 680, stepMs: 540, label: 'Jetstream' },
  'space-digital':    { chord: [174.61, 261.63, 329.63], scale: [349.23, 440.00, 523.25, 659.25, 783.99], type: 'triangle', cutoff: 880, stepMs: 440, label: 'Orbital Synth' },
  'hypermodern':      { chord: [196.00, 293.66, 369.99], scale: [392.00, 493.88, 587.33, 739.99, 880.00], type: 'triangle', cutoff: 960, stepMs: 400, label: 'Luminous Arp' },
  'unwritten-future': { chord: [220.00, 329.63, 415.30], scale: [440.00, 554.37, 659.25, 830.61, 987.77], type: 'sine',     cutoff: 1080, stepMs: 420, label: 'Cosmic Horizon' }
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
  let motifTimer = null;
  let motifStep = 0;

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

    const profile = ERA_PROFILES[currentEra] || ERA_PROFILES['fire-dawn'];
    padFilter.frequency.value = profile.cutoff;
    padOscs = profile.chord.map((f, idx) => {
      const osc = c.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1) * 4;
      osc.connect(padFilter);
      osc.start();
      return osc;
    });

    padGain.gain.setTargetAtTime(0.08, c.currentTime, 0.9);
    scheduleNextMotif();
  }

  function scheduleNextMotif() {
    if (motifTimer) clearTimeout(motifTimer);
    if (!enabled) return;
    const profile = ERA_PROFILES[currentEra] || ERA_PROFILES['fire-dawn'];
    motifTimer = setTimeout(() => {
      if (!enabled) return;
      if (!document.hidden && ctx && ctx.state === 'running') {
        const pattern = [0, 2, 4, 2, 1, 3, 4, 1];
        const noteIdx = pattern[motifStep % pattern.length];
        const freq = profile.scale[noteIdx % profile.scale.length];
        // Industrial gets a gentle rhythmic pulse; space/future gets an airy octave shimmer
        const octave = (currentEra === 'space-digital' || currentEra === 'hypermodern' || currentEra === 'unwritten-future') && motifStep % 4 === 2 ? 2 : 1;
        playTone(freq * octave, {
          type: profile.type === 'sawtooth' ? 'triangle' : profile.type,
          duration: profile.stepMs / 1000 * 0.85,
          gain: currentEra === 'industrial' ? 0.042 : 0.036
        });
        motifStep++;
      }
      scheduleNextMotif();
    }, profile.stepMs);
  }

  function stopAmbientPad() {
    if (motifTimer) {
      clearTimeout(motifTimer);
      motifTimer = null;
    }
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
        if (padGain) padGain.gain.setTargetAtTime(0.08, c.currentTime, 0.6);
        scheduleNextMotif();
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
      const profile = ERA_PROFILES[eraId] || ERA_PROFILES['fire-dawn'];
      const now = ctx.currentTime;
      padOscs.forEach((osc, i) => {
        if (profile.chord[i]) osc.frequency.setTargetAtTime(profile.chord[i], now, 0.65);
      });
      if (padFilter) {
        padFilter.frequency.setTargetAtTime(profile.cutoff, now, 0.55);
      }
      // Subtle 2-note era transition chime
      playTone(profile.scale[0], { type: 'sine', duration: 0.24, gain: 0.05 });
      playTone(profile.scale[2], { type: 'triangle', duration: 0.3, gain: 0.045, delay: 0.08 });
    },
    getEraMoodLabel(eraId = currentEra) {
      return (ERA_PROFILES[eraId] || ERA_PROFILES['fire-dawn']).label;
    },
    playTimelineGlitch() {
      playTone(620, { type: 'sawtooth', duration: 0.22, gain: 0.06, slideTo: 180 });
      playTone(340, { type: 'triangle', duration: 0.26, gain: 0.07, delay: 0.09, slideTo: 110 });
    },
    playPassportStamp() {
      playTone(190, { type: 'triangle', duration: 0.11, gain: 0.16, slideTo: 95 });
      playTone(587.33, { type: 'sine', duration: 0.24, gain: 0.11, delay: 0.07 });
      playTone(880.0, { type: 'triangle', duration: 0.3, gain: 0.10, delay: 0.14 });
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
