// Kurzgesagt Procedural Web Audio Synth & Era-Adaptive Soundscape
// Zero external audio files — warm sine/triangle marimba chimes, soft UI feedback,
// meteor whooshes, Easter egg arpeggios, and gentle era-tinted ambient pads.

const SOUND_STORAGE_KEY = 'history_of_life_sound_enabled_v1';

// Era-specific musical & procedural foley worldscape profiles:
// ambient chord, melodic scale, timbre, filter cutoff, step tempo, wind/texture frequency & foley mode
const ERA_PROFILES = {
  'fire-dawn':        { chord: [130.81, 196.00, 261.63], scale: [261.63, 293.66, 329.63, 392.00, 440.00], type: 'sine',     cutoff: 360, stepMs: 780, windFreq: 260, windQ: 1.4, windGain: 0.045, foley: 'fire',      label: 'Primal Hearth & Fire' },
  'neolithic':        { chord: [146.83, 220.00, 293.66], scale: [293.66, 329.63, 392.00, 440.00, 523.25], type: 'triangle', cutoff: 440, stepMs: 720, windFreq: 420, windQ: 2.0, windGain: 0.036, foley: 'pastoral',  label: 'Valley Breeze & Flute' },
  'bronze-age':       { chord: [164.81, 246.94, 329.63], scale: [329.63, 369.99, 440.00, 493.88, 587.33], type: 'triangle', cutoff: 560, stepMs: 660, windFreq: 520, windQ: 2.4, windGain: 0.038, foley: 'lyre',      label: 'Desert Wind & Lyre' },
  'classical':        { chord: [174.61, 220.00, 261.63], scale: [349.23, 392.00, 440.00, 523.25, 587.33], type: 'triangle', cutoff: 640, stepMs: 600, windFreq: 380, windQ: 1.8, windGain: 0.030, foley: 'harp',      label: 'Aegean Sea & Harp' },
  'medieval':         { chord: [146.83, 174.61, 220.00], scale: [293.66, 329.63, 349.23, 440.00, 523.25], type: 'triangle', cutoff: 520, stepMs: 680, windFreq: 310, windQ: 2.2, windGain: 0.028, foley: 'bells',     label: 'Abbey Bells & Stone' },
  'renaissance':      { chord: [196.00, 246.94, 293.66], scale: [392.00, 440.00, 493.88, 587.33, 659.25], type: 'triangle', cutoff: 760, stepMs: 520, windFreq: 480, windQ: 1.6, windGain: 0.022, foley: 'clockwork', label: 'Clockwork Spinet' },
  'industrial':       { chord: [130.81, 164.81, 196.00], scale: [196.00, 261.63, 329.63, 392.00, 493.88], type: 'sawtooth', cutoff: 480, stepMs: 440, windFreq: 210, windQ: 1.2, windGain: 0.052, foley: 'steam',     label: 'Steam Pistons & Gears' },
  'atomic-flight':    { chord: [164.81, 196.00, 246.94], scale: [329.63, 392.00, 493.88, 587.33, 659.25], type: 'sine',     cutoff: 680, stepMs: 520, windFreq: 760, windQ: 2.8, windGain: 0.040, foley: 'radar',     label: 'Jetstream & Radar' },
  'space-digital':    { chord: [174.61, 261.63, 329.63], scale: [349.23, 440.00, 523.25, 659.25, 783.99], type: 'triangle', cutoff: 880, stepMs: 440, windFreq: 980, windQ: 3.4, windGain: 0.024, foley: 'apollo',    label: 'Apollo Telemetry & Synth' },
  'hypermodern':      { chord: [196.00, 293.66, 369.99], scale: [392.00, 493.88, 587.33, 739.99, 880.00], type: 'triangle', cutoff: 960, stepMs: 400, windFreq: 1120, windQ: 3.8, windGain: 0.022, foley: 'apollo',   label: 'Quantum Data Pulse' },
  'unwritten-future': { chord: [220.00, 329.63, 415.30], scale: [440.00, 554.37, 659.25, 830.61, 987.77], type: 'sine',     cutoff: 1080, stepMs: 420, windFreq: 840, windQ: 4.2, windGain: 0.026, foley: 'cosmic',   label: 'Cosmic Horizon Pad' }
};

export function createKurzgesagtAudio() {
  let ctx = null;
  let masterGain = null;
  let padGain = null;
  let padOscs = [];
  let padFilter = null;
  let windNode = null;
  let windFilter = null;
  let windGainNode = null;
  let noiseBuffer = null;
  let foleyTimer = null;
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
    startWorldscapeLayer(c, profile);
    scheduleNextMotif();
    scheduleNextFoley();
  }

  function getNoiseBuffer(c) {
    if (noiseBuffer) return noiseBuffer;
    const len = c.sampleRate * 2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      // Warm pink-ish filtered noise for natural wind/hearth/steam ambience
      lastOut = (lastOut + 0.06 * white) / 1.06;
      data[i] = lastOut * 2.8;
    }
    noiseBuffer = buf;
    return buf;
  }

  function startWorldscapeLayer(c, profile) {
    if (windNode) return;
    windNode = c.createBufferSource();
    windNode.buffer = getNoiseBuffer(c);
    windNode.loop = true;

    windFilter = c.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = profile.windFreq || 360;
    windFilter.Q.value = profile.windQ || 1.6;

    windGainNode = c.createGain();
    windGainNode.gain.value = 0.0001;
    windNode.connect(windFilter);
    windFilter.connect(windGainNode);
    windGainNode.connect(masterGain);
    windNode.start();
    windGainNode.gain.setTargetAtTime(profile.windGain || 0.032, c.currentTime, 0.9);
  }

  function playNoiseBurst({ freq = 1800, q = 3.2, duration = 0.045, gain = 0.07 } = {}) {
    if (!enabled || !ctx || ctx.state !== 'running') return;
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = freq;
    flt.Q.value = q;
    const env = ctx.createGain();
    const now = ctx.currentTime;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(gain, now + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    src.connect(flt);
    flt.connect(env);
    env.connect(masterGain);
    src.start(now, Math.random() * 1.4, duration + 0.02);
  }

  function scheduleNextFoley() {
    if (foleyTimer) clearTimeout(foleyTimer);
    if (!enabled) return;
    const profile = ERA_PROFILES[currentEra] || ERA_PROFILES['fire-dawn'];
    const delayMs = profile.foley === 'fire' ? 180 + Math.random() * 340
      : profile.foley === 'steam' ? 440
      : profile.foley === 'clockwork' ? 500
      : profile.foley === 'apollo' ? 1400 + Math.random() * 1200
      : 900 + Math.random() * 900;

    foleyTimer = setTimeout(() => {
      if (!enabled) return;
      if (!document.hidden && ctx && ctx.state === 'running') {
        const mode = (ERA_PROFILES[currentEra] || profile).foley;
        if (mode === 'fire') {
          // Crisp campfire crackle pops
          playNoiseBurst({ freq: 1700 + Math.random() * 2400, q: 4.5, duration: 0.03 + Math.random() * 0.03, gain: 0.045 + Math.random() * 0.04 });
        } else if (mode === 'steam') {
          // Rhythmic industrial steam piston puff
          playNoiseBurst({ freq: 340 + (motifStep % 2) * 140, q: 1.8, duration: 0.14, gain: 0.055 });
        } else if (mode === 'clockwork') {
          // Delicate Renaissance escapement tick
          playNoiseBurst({ freq: 2900, q: 9, duration: 0.018, gain: 0.03 });
        } else if (mode === 'radar') {
          // Subtle jetstream radar ping
          playTone(1320, { type: 'sine', duration: 0.16, gain: 0.028 });
        } else if (mode === 'apollo') {
          // Iconic Apollo Quindar radio telemetry bleep
          playTone(2525, { type: 'sine', duration: 0.08, gain: 0.022 });
          playTone(2475, { type: 'sine', duration: 0.08, gain: 0.018, delay: 0.18 });
        } else if (mode === 'lyre' || mode === 'harp') {
          // Delicate plucked harmonic shimmer
          const n = profile.scale[Math.floor(Math.random() * profile.scale.length)] * 2;
          playTone(n, { type: 'triangle', duration: 0.36, gain: 0.022 });
        } else if (mode === 'bells') {
          // Distant medieval abbey bell overtone
          playTone(profile.chord[1] * 2, { type: 'sine', duration: 0.65, gain: 0.024 });
        } else if (mode === 'cosmic') {
          // Ethereal cosmic horizon shimmer
          playTone(profile.scale[4] * 2, { type: 'sine', duration: 0.8, gain: 0.02 });
        }
      }
      scheduleNextFoley();
    }, delayMs);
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
    if (foleyTimer) {
      clearTimeout(foleyTimer);
      foleyTimer = null;
    }
    if (!ctx) return;
    if (padGain) padGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    if (windGainNode) windGainNode.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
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
        const profile = ERA_PROFILES[currentEra] || ERA_PROFILES['fire-dawn'];
        if (padGain) padGain.gain.setTargetAtTime(0.08, c.currentTime, 0.6);
        if (windGainNode) windGainNode.gain.setTargetAtTime(profile.windGain || 0.032, c.currentTime, 0.7);
        scheduleNextMotif();
        scheduleNextFoley();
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
      if (windFilter) {
        windFilter.frequency.setTargetAtTime(profile.windFreq || 360, now, 0.75);
        windFilter.Q.setTargetAtTime(profile.windQ || 1.6, now, 0.75);
      }
      if (windGainNode) {
        windGainNode.gain.setTargetAtTime(profile.windGain || 0.032, now, 0.75);
      }
      scheduleNextFoley();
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
    playRulerTick() {
      if (!enabled) return;
      const c = ensureContext();
      if (!c || c.state !== 'running') return;
      // Whisper-quiet 14ms Leica-style mechanical shutter / compass detent click
      playNoiseBurst({ freq: 2650, q: 7.5, duration: 0.015, gain: 0.032 });
      playTone(1480, { type: 'sine', duration: 0.018, gain: 0.018 });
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
