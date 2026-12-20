// Kurzgesagt Visual Engine — Deterministic Scroll-Reactive Cosmic Canvas
// Separates ambientTime (continuous drift, twinkle, orbital glow) from storyTime (scroll/era),
// exposes pure renderFrame(t) & seek(t), and renders directional radial lighting + additive bloom.

const ERA_THEMES = {
  'fire-dawn': {
    nebula1: 'rgba(255, 143, 74, 0.20)',
    nebula2: 'rgba(255, 200, 87, 0.14)',
    meteorColors: ['#ffc857', '#ff8f4a', '#ff5e7e'],
    particleColor: '#ff8f4a',
    particleMode: 'embers'
  },
  neolithic: {
    nebula1: 'rgba(95, 196, 122, 0.18)',
    nebula2: 'rgba(58, 157, 98, 0.13)',
    meteorColors: ['#5fc47a', '#f5c75f', '#ffc857'],
    particleColor: '#5fc47a',
    particleMode: 'fireflies'
  },
  'bronze-age': {
    nebula1: 'rgba(255, 200, 87, 0.19)',
    nebula2: 'rgba(255, 143, 74, 0.14)',
    meteorColors: ['#fff7dc', '#ffc857', '#ff8f4a'],
    particleColor: '#f5c75f',
    particleMode: 'dust'
  },
  classical: {
    nebula1: 'rgba(255, 94, 126, 0.18)',
    nebula2: 'rgba(155, 92, 255, 0.14)',
    meteorColors: ['#ff5e7e', '#ffc857', '#4dc7eb'],
    particleColor: '#ff5e7e',
    particleMode: 'fireflies'
  },
  medieval: {
    nebula1: 'rgba(155, 92, 255, 0.18)',
    nebula2: 'rgba(26, 102, 184, 0.16)',
    meteorColors: ['#C49BFF', '#4dc7eb', '#ffc857'],
    particleColor: '#C49BFF',
    particleMode: 'aurora'
  },
  renaissance: {
    nebula1: 'rgba(77, 199, 235, 0.19)',
    nebula2: 'rgba(24, 150, 160, 0.15)',
    meteorColors: ['#4dc7eb', '#fff7dc', '#ffc857'],
    particleColor: '#4dc7eb',
    particleMode: 'sparkles'
  },
  industrial: {
    nebula1: 'rgba(255, 143, 74, 0.18)',
    nebula2: 'rgba(245, 199, 95, 0.13)',
    meteorColors: ['#ffc857', '#ff8f4a', '#4dc7eb'],
    particleColor: '#ffc857',
    particleMode: 'embers'
  },
  'atomic-flight': {
    nebula1: 'rgba(255, 94, 126, 0.19)',
    nebula2: 'rgba(77, 199, 235, 0.15)',
    meteorColors: ['#ff5e7e', '#4dc7eb', '#fff7dc'],
    particleColor: '#ff5e7e',
    particleMode: 'warp'
  },
  'space-digital': {
    nebula1: 'rgba(26, 102, 184, 0.22)',
    nebula2: 'rgba(77, 199, 235, 0.15)',
    meteorColors: ['#4dc7eb', '#f1f8ff', '#ff5e7e'],
    particleColor: '#4dc7eb',
    particleMode: 'satellites'
  },
  hypermodern: {
    nebula1: 'rgba(77, 199, 235, 0.20)',
    nebula2: 'rgba(255, 94, 126, 0.16)',
    meteorColors: ['#4dc7eb', '#ff5e7e', '#ffc857'],
    particleColor: '#4dc7eb',
    particleMode: 'satellites'
  },
  'cosmic-origin': {
    nebula1: 'rgba(168, 85, 247, 0.24)',
    nebula2: 'rgba(255, 94, 126, 0.16)',
    meteorColors: ['#FFE066', '#A855F7', '#00F5D4'],
    particleColor: '#FFE066',
    particleMode: 'aurora'
  },
  'primordial-life': {
    nebula1: 'rgba(0, 245, 212, 0.20)',
    nebula2: 'rgba(58, 134, 255, 0.16)',
    meteorColors: ['#00F5D4', '#7CFF6B', '#4DC7EB'],
    particleColor: '#00F5D4',
    particleMode: 'bubbles'
  },
  'age-of-giants': {
    nebula1: 'rgba(255, 143, 74, 0.22)',
    nebula2: 'rgba(95, 196, 122, 0.15)',
    meteorColors: ['#FF8F4A', '#FFE066', '#00E07A'],
    particleColor: '#FF8F4A',
    particleMode: 'embers'
  },
  'unwritten-future': {
    nebula1: 'rgba(168, 85, 247, 0.22)',
    nebula2: 'rgba(0, 245, 212, 0.16)',
    meteorColors: ['#00F5D4', '#A855F7', '#FFC857'],
    particleColor: '#00F5D4',
    particleMode: 'satellites'
  },
  'deep-future': {
    nebula1: 'rgba(241, 91, 181, 0.20)',
    nebula2: 'rgba(77, 199, 235, 0.16)',
    meteorColors: ['#F15BB5', '#A855F7', '#FFF7DC'],
    particleColor: '#F15BB5',
    particleMode: 'aurora'
  }
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function wrapMod(val, max) {
  return ((val % max) + max) % max;
}

export function createCosmicEffects(canvas) {
  if (!canvas) {
    return {
      onScroll: () => {},
      setEra: () => {},
      spawnBurst: () => {},
      setEnabled: () => {},
      setLightAngle: () => {},
      setBloom: () => {},
      renderFrame: () => {},
      seek: () => {},
      resume: () => {},
      getState: () => ({ ambientTime: 0, storyTime: 0, paused: false, lightAngle: 325, bloom: 1 }),
      destroy: () => {}
    };
  }

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let enabled = true;
  let paused = false;
  let rafId = null;
  let lastWallMs = 0;

  // Separated deterministic time channels
  let ambientTime = 0; // continuous background drift, twinkle & glow (seconds)
  let storyTime = 0;   // scroll / timeline progress (px)
  let scrollX = 0;
  let scrollVelocity = 0;
  let lastAmbientMeteorT = 0;

  // Smooth damped 3D pointer parallax & fluid interaction state
  let pointerTargetX = 0;
  let pointerTargetY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let pointerPxX = -999;
  let pointerPxY = -999;
  let pointerVx = 0;
  let pointerVy = 0;
  let vortexActive = false;
  let vortexX = 0;
  let vortexY = 0;
  const shockwaves = [];
  const fluidParticles = [];

  // Scene lighting & bloom parameters
  let currentEra = 'fire-dawn';
  let lightAngleDeg = 325; // upper-left warm solar key light
  let bloomIntensity = 1.0;
  let scaleWarpPulse = 0;

  const stars = [];
  const constellations = [];
  const celestialBodies = [];
  const meteors = [];
  const sparks = [];
  const ambientParticles = [];
  const foregroundBokeh = [];

  function initEntities() {
    const rng = mulberry32(20261209);

    stars.length = 0;
    const starColors = ['#f1f8ff', '#4dc7eb', '#fff7dc', '#ff5e7e', '#5fc47a'];
    for (let i = 0; i < 165; i++) {
      const layer = i < 72 ? 0 : i < 128 ? 1 : 2;
      stars.push({
        x: rng() * 2400,
        y: rng() * 0.78,
        r: layer === 0 ? 0.9 + rng() * 0.9 : layer === 1 ? 1.4 + rng() * 1.1 : 2.1 + rng() * 1.3,
        parallax: layer === 0 ? 0.04 : layer === 1 ? 0.11 : 0.22,
        phase: rng() * Math.PI * 2,
        freq: 1.1 + rng() * 1.8,
        color: starColors[i % starColors.length],
        glow: layer === 2 && i % 3 === 0
      });
    }

    // Pre-compute delicate Kurzgesagt constellation links between nearby deep-sky stars (zero per-frame O(N^2) cost!)
    constellations.length = 0;
    for (let i = 0; i < 72; i++) {
      for (let j = i + 1; j < 72; j++) {
        const dx = stars[i].x - stars[j].x;
        const dy = (stars[i].y - stars[j].y) * 900;
        const dist = Math.hypot(dx, dy);
        if (dist > 45 && dist < 135 && constellations.length < 38) {
          constellations.push([i, j]);
        }
      }
    }

    celestialBodies.length = 0;
    const bodySpecs = [
      { x: 320, y: 0.22, r: 34, cHi: '#fff7dc', cMid: '#ff8f4a', cLo: '#8c2434', halo: 'rgba(255, 143, 74, 0.28)', ring: false, p: 0.06 },
      { x: 960, y: 0.18, r: 44, cHi: '#f1f8ff', cMid: '#4dc7eb', cLo: '#1a66b8', halo: 'rgba(77, 199, 235, 0.30)', ring: true, ringColor: '#4dc7eb', p: 0.08 },
      { x: 1620, y: 0.25, r: 28, cHi: '#fff7dc', cMid: '#ff5e7e', cLo: '#611d5c', halo: 'rgba(255, 94, 126, 0.26)', ring: false, p: 0.05 },
      { x: 2280, y: 0.16, r: 52, cHi: '#fff7dc', cMid: '#ffc857', cLo: '#b34b28', halo: 'rgba(255, 200, 87, 0.30)', ring: true, ringColor: '#ffc857', p: 0.07 },
      { x: 2950, y: 0.24, r: 32, cHi: '#f1f8ff', cMid: '#5fc47a', cLo: '#1896a0', halo: 'rgba(95, 196, 122, 0.26)', ring: false, p: 0.09 }
    ];
    bodySpecs.forEach((b) => celestialBodies.push(b));

    ambientParticles.length = 0;
    for (let i = 0; i < 44; i++) {
      ambientParticles.push({
        x0: rng(),
        y0: rng(),
        vx: (rng() - 0.5) * 0.018,
        vy: -0.014 - rng() * 0.026,
        r: 1.5 + rng() * 2.8,
        alpha: 0.28 + rng() * 0.52,
        phase: rng() * Math.PI * 2,
        freq: 1.6 + rng() * 1.8
      });
    }

    // Foreground depth-of-field bokeh particles drifting faster than the camera along bottom 11%
    foregroundBokeh.length = 0;
    for (let i = 0; i < 16; i++) {
      foregroundBokeh.push({
        x0: rng() * 2200,
        yFrac: 0.89 + rng() * 0.105,
        r: 16 + rng() * 34,
        alpha: 0.055 + rng() * 0.075,
        phase: rng() * Math.PI * 2,
        speed: 1.32 + rng() * 0.36
      });
    }

    // Interactive fluid sky particles (swirl around cursor & form constellation webs on click-hold vortex)
    fluidParticles.length = 0;
    for (let i = 0; i < 76; i++) {
      fluidParticles.push({
        x: rng() * Math.max(1200, width),
        y: rng() * Math.max(600, height * 0.78),
        vx: (rng() - 0.5) * 0.35,
        vy: (rng() - 0.5) * 0.25,
        r: 1.3 + rng() * 2.1,
        alpha: 0.35 + rng() * 0.5,
        phase: rng() * Math.PI * 2
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (paused) renderFrame(ambientTime, storyTime);
  }

  function spawnMeteor(boost = 0, dirBias = 0) {
    // Awwwards restraint: keep meteors rare, delicate, and confined to the upper sky
    // so they never slash noisily across the editorial spotlight headline.
    if (!enabled || paused || meteors.length >= 3) return;
    const theme = ERA_THEMES[currentEra] || ERA_THEMES['fire-dawn'];
    const color = theme.meteorColors[Math.floor(Math.random() * theme.meteorColors.length)];

    const goingLeft = dirBias === 0 ? Math.random() > 0.35 : dirBias > 0;
    const startX = goingLeft
      ? width * (0.62 + Math.random() * 0.42)
      : width * (-0.06 + Math.random() * 0.34);
    const startY = -12 + Math.random() * (height * 0.16);

    const speed = 6.5 + Math.random() * 4.5 + Math.min(boost * 0.08, 6);
    const angle = goingLeft
      ? (Math.PI * 0.64) + (Math.random() - 0.5) * 0.16
      : (Math.PI * 0.36) + (Math.random() - 0.5) * 0.16;

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: 52 + Math.random() * 44,
      size: 1.25 + Math.random() * 0.65,
      color,
      life: 0.85,
      decay: 0.018 + Math.random() * 0.012,
      isBig: false
    });
  }

  function spawnSpark(x, y, color, count = 4) {
    for (let i = 0; i < count; i++) {
      if (sparks.length > 140) break;
      const a = Math.random() * Math.PI * 2;
      const sp = 0.8 + Math.random() * 2.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 1.2 + Math.random() * 2.2,
        color,
        life: 1.0,
        decay: 0.025 + Math.random() * 0.03
      });
    }
  }

  // Layer 1: Soft multi-stop additive nebulae with slow ambient drift + subtle 3D pointer depth
  function drawNebulae(theme, tAmb, tStory) {
    const span1 = Math.max(width * 1.4, 900);
    const span2 = Math.max(width * 1.6, 1050);
    const drift1 = Math.sin(tAmb * 0.14) * 24;
    const drift2 = Math.cos(tAmb * 0.11) * 28;
    const cx1 = wrapMod(-tStory * 0.05 + width * 0.3 + drift1, span1) - width * 0.2 - pointerX * 18;
    const cx2 = wrapMod(-tStory * 0.09 + width * 0.85 + drift2, span2) - width * 0.2 - pointerX * 26;

    const drawBlob = (cx, cy, radius, color) => {
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.04, cx, cy, radius);
      grad.addColorStop(0, color);
      grad.addColorStop(0.55, color.replace(/[\d.]+\)$/, (m) => `${(parseFloat(m) * 0.38).toFixed(3)})`));
      grad.addColorStop(1, 'rgba(8, 29, 44, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    ctx.save();
    if (bloomIntensity > 0.02) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, 0.72 * bloomIntensity);
    }
    drawBlob(cx1, height * 0.24 - pointerY * 12, Math.max(width * 0.36, 300), theme.nebula1);
    drawBlob(cx2, height * 0.36 - pointerY * 16, Math.max(width * 0.32, 260), theme.nebula2);
    ctx.restore();
  }

  // Layer 1.5: Outlineless flowing Kurzgesagt cosmic aurora wave (deterministic on ambientTime)
  function drawAuroraRibbon(theme, tAmb, tStory) {
    if (bloomIntensity <= 0.05) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.42, 0.26 * bloomIntensity);

    const baseY = height * 0.2 - pointerY * 10;
    const phaseShift = tStory * 0.00055;
    const steps = 12;
    const dx = width / steps;

    const grad = ctx.createLinearGradient(0, baseY - 50, width, baseY + 60);
    grad.addColorStop(0, 'rgba(8, 29, 44, 0)');
    grad.addColorStop(0.22, theme.nebula1);
    grad.addColorStop(0.55, theme.nebula2);
    grad.addColorStop(0.82, theme.nebula1);
    grad.addColorStop(1, 'rgba(8, 29, 44, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let i = 0; i <= steps; i++) {
      const x = i * dx;
      const y = baseY
        + Math.sin(i * 0.55 + tAmb * 0.42 - phaseShift) * 24
        + Math.cos(i * 0.9 - tAmb * 0.28) * 10;
      ctx.lineTo(x, y);
    }
    for (let i = steps; i >= 0; i--) {
      const x = i * dx;
      const thickness = 46 + Math.sin(i * 0.7 + tAmb * 0.35) * 16;
      const y = baseY + thickness
        + Math.sin(i * 0.55 + tAmb * 0.42 - phaseShift + 0.4) * 22;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Layer 2: Outlineless celestial bodies with directional offset radial lighting & additive halo
  function drawCelestialBodies(tAmb, tStory) {
    const wrapW = 3400;
    const rad = (lightAngleDeg * Math.PI) / 180;
    const lx = Math.cos(rad);
    const ly = Math.sin(rad);

    for (const b of celestialBodies) {
      const sx = wrapMod(b.x - tStory * b.p, wrapW) - 120 - pointerX * (b.p * 260);
      if (sx < -140 || sx > width + 140) continue;
      const sy = b.y * height + Math.sin(tAmb * 0.45 + b.x * 0.01) * 4 - pointerY * (b.p * 180);

      // Soft multi-stop additive radial halo behind planet
      if (bloomIntensity > 0.02) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(1, 0.55 * bloomIntensity);
        const haloR = b.r * 2.35;
        const haloGrad = ctx.createRadialGradient(
          sx + lx * b.r * 0.22,
          sy + ly * b.r * 0.22,
          b.r * 0.25,
          sx,
          sy,
          haloR
        );
        haloGrad.addColorStop(0, b.halo);
        haloGrad.addColorStop(0.5, b.halo.replace(/[\d.]+\)$/, '0.09)'));
        haloGrad.addColorStop(1, 'rgba(8, 29, 44, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.globalAlpha = 0.34;

      if (b.ring) {
        ctx.strokeStyle = b.ringColor;
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.ellipse(sx, sy, b.r * 1.88, b.r * 0.44, -0.24, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Directional offset radial gradient for consistent light-source shading
      const g = ctx.createRadialGradient(
        sx + lx * b.r * 0.42,
        sy + ly * b.r * 0.42,
        b.r * 0.08,
        sx,
        sy,
        b.r * 1.05
      );
      g.addColorStop(0, b.cHi);
      g.addColorStop(0.38, b.cMid);
      g.addColorStop(1, b.cLo);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, b.r, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  // Layer 2.5: Subtle Kurzgesagt geometric star constellations + drifting ringed comet + orbiting space-era satellite
  function drawConstellationsAndSkyActors(tAmb, tStory) {
    const wrapW = 2400;

    // 1. Ultra-thin geometric constellation lines
    ctx.save();
    ctx.strokeStyle = 'rgba(184, 238, 255, 0.11)';
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    for (let k = 0; k < constellations.length; k++) {
      const [i, j] = constellations[k];
      const a = stars[i];
      const b = stars[j];
      const ax = wrapMod(a.x - tStory * a.parallax, wrapW) - pointerX * (a.parallax * 75);
      const bx = wrapMod(b.x - tStory * b.parallax, wrapW) - pointerX * (b.parallax * 75);
      if (Math.abs(ax - bx) > 220 || (ax > width + 40 && bx > width + 40)) continue;
      const ay = a.y * height - pointerY * (a.parallax * 55);
      const by = b.y * height - pointerY * (b.parallax * 55);
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
    }
    ctx.stroke();
    ctx.restore();

    // 2. Deterministic drifting Kurzgesagt glowing comet (cycles smoothly every 22s)
    const cometCycle = (tAmb % 22) / 22;
    if (cometCycle < 0.42) {
      const p = cometCycle / 0.42;
      const cx = width * (1.08 - p * 1.18);
      const cy = height * (0.08 + p * 0.22 + Math.sin(p * Math.PI) * 0.03);
      const alpha = Math.sin(p * Math.PI) * 0.72;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha;
      const tailGrad = ctx.createLinearGradient(cx, cy, cx + 115, cy - 34);
      tailGrad.addColorStop(0, '#FFF7DC');
      tailGrad.addColorStop(0.3, '#4DC7EB');
      tailGrad.addColorStop(1, 'rgba(8, 29, 44, 0)');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + 55, cy - 10, cx + 115, cy - 34);
      ctx.stroke();

      const headGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 12);
      headGlow.addColorStop(0, '#FFF7DC');
      headGlow.addColorStop(0.45, '#4DC7EB');
      headGlow.addColorStop(1, 'rgba(8, 29, 44, 0)');
      ctx.fillStyle = headGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 3. Space-era tiny flat-vector Kurzgesagt satellite gliding silently across upper sky
    if (currentEra === 'space-digital' || currentEra === 'hypermodern') {
      const satP = (tAmb * 0.038) % 1;
      const sx = width * (satP * 1.16 - 0.08);
      const sy = height * (0.14 + Math.sin(satP * Math.PI * 2) * 0.03);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(-0.18);
      ctx.globalAlpha = 0.48;
      // Solar wings (cyan outlineless rounded rects)
      ctx.fillStyle = '#4DC7EB';
      ctx.fillRect(-16, -2.5, 10, 5);
      ctx.fillRect(6, -2.5, 10, 5);
      // Central satellite capsule
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
      ctx.fill();
      // Blinking coral beacon
      if (Math.sin(tAmb * 6) > 0.2) {
        ctx.fillStyle = '#FF5E7E';
        ctx.beginPath();
        ctx.arc(0, -5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Layer 3: Deterministic 3-depth parallax stars with soft additive twinkle halos
  function drawStars(tAmb, tStory) {
    const wrapW = 2400;
    const warpStretch = Math.min(Math.abs(scrollVelocity) * 0.45, 28);

    for (const s of stars) {
      const sx = wrapMod(s.x - tStory * s.parallax, wrapW) - pointerX * (s.parallax * 75);
      if (sx > width + 30) continue;
      const sy = s.y * height - pointerY * (s.parallax * 55);
      const twinkle = 0.42 + 0.58 * Math.sin(tAmb * s.freq + s.phase);

      ctx.save();
      ctx.globalAlpha = twinkle * 0.88;
      ctx.fillStyle = s.color;

      if (scaleWarpPulse > 0.02) {
        const cx = width * 0.5;
        const cy = height * 0.48;
        const dx = sx - cx;
        const dy = sy - cy;
        const len = Math.max(1, Math.hypot(dx, dy));
        const streak = scaleWarpPulse * (22 + s.parallax * 140);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.r * 1.05;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (dx / len) * streak, sy + (dy / len) * streak);
        ctx.stroke();
      } else if (warpStretch > 14 && s.parallax > 0.14) {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.r * 0.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (scrollVelocity > 0 ? warpStretch : -warpStretch), sy);
        ctx.stroke();
      } else {
        if (s.glow && bloomIntensity > 0.05) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = twinkle * 0.28 * bloomIntensity;
          const hg = ctx.createRadialGradient(sx, sy, 0, sx, sy, s.r * 4.2);
          hg.addColorStop(0, s.color);
          hg.addColorStop(1, 'rgba(8, 29, 44, 0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r * 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Layer 4: Living Era-Weather on Cosmic Canvas (embers, desert dust, aurora ribbons, O2 bubbles, passing satellites)
  function drawAmbientParticles(theme, tAmb, tStory) {
    const mode = theme.particleMode;

    // Subtle undulating northern-lights aurora ribbons for Medieval / Cosmic Dawn / Deep Future
    if (mode === 'aurora') {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let band = 0; band < 2; band++) {
        const yBase = height * (0.16 + band * 0.09);
        const grad = ctx.createLinearGradient(0, yBase - 30, width, yBase + 45);
        grad.addColorStop(0, 'rgba(0, 245, 212, 0)');
        grad.addColorStop(0.35, band === 0 ? 'rgba(0, 245, 212, 0.12)' : 'rgba(168, 85, 247, 0.11)');
        grad.addColorStop(0.7, band === 0 ? 'rgba(168, 85, 247, 0.10)' : 'rgba(77, 199, 235, 0.10)');
        grad.addColorStop(1, 'rgba(0, 245, 212, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 28 - band * 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let x = 0; x <= width; x += 64) {
          const y = yBase + Math.sin(x * 0.006 + tAmb * 0.55 + band * 1.9) * 24;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    const windShift = Math.max(-0.045, Math.min(0.045, -scrollVelocity * 0.00055));
    for (let idx = 0; idx < ambientParticles.length; idx++) {
      const p = ambientParticles[idx];
      let nx = wrapMod(p.x0 + tAmb * p.vx - tStory * 0.00014 + windShift, 1);
      let ny = wrapMod(p.y0 + tAmb * p.vy, 1);

      if (mode === 'embers') {
        // Rising fire embers with warm horizontal flicker
        ny = wrapMod(p.y0 - tAmb * (0.045 + (idx % 3) * 0.014), 1);
        nx = wrapMod(p.x0 + Math.sin(tAmb * 1.8 + p.phase) * 0.015 - tStory * 0.00014, 1);
      } else if (mode === 'dust') {
        // Sweeping golden desert breeze motes
        nx = wrapMod(p.x0 + tAmb * (0.042 + (idx % 3) * 0.012) - tStory * 0.00016, 1);
        ny = wrapMod(p.y0 + Math.sin(tAmb * 0.9 + p.phase) * 0.02, 1);
      } else if (mode === 'bubbles') {
        // Buoyant primordial ocean O2 bubbles
        ny = wrapMod(p.y0 - tAmb * (0.028 + (idx % 3) * 0.009), 1);
        nx = wrapMod(p.x0 + Math.sin(tAmb * 1.4 + p.phase) * 0.012 - tStory * 0.0001, 1);
      } else if (mode === 'satellites' && idx < 4) {
        // Crisp drifting orbital satellites with blinking beacon & trail
        const sx = wrapMod(p.x0 + tAmb * (0.032 + idx * 0.008), 1) * width;
        const sy = (0.12 + idx * 0.14) * height + Math.sin(tAmb * 0.4 + idx) * 14;
        ctx.save();
        ctx.strokeStyle = 'rgba(124, 247, 255, 0.22)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sx - 28, sy);
        ctx.lineTo(sx, sy);
        ctx.stroke();
        ctx.fillStyle = Math.sin(tAmb * 5 + idx * 2) > 0.2 ? '#00F5D4' : '#FFC857';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        continue;
      }

      const px = nx * width;
      const py = ny * height;
      const pulse = 0.52 + 0.48 * Math.sin(tAmb * p.freq + p.phase);

      ctx.save();
      ctx.globalAlpha = p.alpha * pulse;
      if (mode === 'bubbles') {
        ctx.strokeStyle = '#B8F6FF';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 1.8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px - p.r * 0.5, py - p.r * 0.5, p.r * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else if (bloomIntensity > 0.05 && (mode === 'embers' || mode === 'fireflies' || mode === 'sparkles' || mode === 'aurora')) {
        ctx.globalCompositeOperation = 'lighter';
        const gr = p.r * (2.6 + bloomIntensity * 1.4);
        const halo = ctx.createRadialGradient(px, py, 0, px, py, gr);
        halo.addColorStop(0, '#fff7dc');
        halo.addColorStop(0.35, theme.particleColor);
        halo.addColorStop(1, 'rgba(8, 29, 44, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, gr, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = theme.particleColor;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function updateAndDrawMeteors(stepPhysics) {
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      if (stepPhysics) {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;

        if (m.isBig && Math.random() < 0.45) {
          spawnSpark(m.x, m.y, m.color, 1);
        }

        if (m.life <= 0 || m.y > height + 100 || m.x < -200 || m.x > width + 200) {
          if (m.isBig && m.y < height * 0.88) {
            spawnSpark(m.x, m.y, m.color, 6);
          }
          meteors.splice(i, 1);
          continue;
        }
      }

      const speed = Math.hypot(m.vx, m.vy) || 1;
      const tx = m.x - (m.vx / speed) * m.length;
      const ty = m.y - (m.vy / speed) * m.length;

      ctx.save();
      ctx.globalCompositeOperation = bloomIntensity > 0.05 ? 'lighter' : 'source-over';
      ctx.globalAlpha = Math.max(0, m.life * 0.44);

      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, '#fff7dc');
      grad.addColorStop(0.28, m.color);
      grad.addColorStop(1, 'rgba(8, 29, 44, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = m.size * 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      // Subtle delicate star head
      const headR = m.size * 2.1 * Math.max(0.35, bloomIntensity);
      const headHalo = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, headR);
      headHalo.addColorStop(0, '#fff7dc');
      headHalo.addColorStop(0.4, m.color);
      headHalo.addColorStop(1, 'rgba(8, 29, 44, 0)');
      ctx.fillStyle = headHalo;
      ctx.beginPath();
      ctx.arc(m.x, m.y, headR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function updateAndDrawSparks(stepPhysics) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      if (stepPhysics) {
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.03;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
      }
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Layer 3.5: Continuous Painted Horizon Silhouette spanning 100% of the 100dvh viewport (zero DOM overhead!)
  function drawPaintedHorizon(theme, tAmb, tStory) {
    const baseFar = height * 0.78;
    const baseNear = height * 0.85;
    const era = currentEra;

    // Far silhouette ridge (8% parallax)
    ctx.save();
    const farGrad = ctx.createLinearGradient(0, baseFar - 70, 0, height);
    farGrad.addColorStop(0, theme.nebula1.replace(/[\d.]+\)$/, '0.16)'));
    farGrad.addColorStop(0.55, 'rgba(8, 13, 34, 0.42)');
    farGrad.addColorStop(1, 'rgba(5, 9, 24, 0.72)');
    ctx.fillStyle = farGrad;
    ctx.beginPath();
    ctx.moveTo(0, height);

    if (era === 'space-digital' || era === 'hypermodern' || era === 'cosmic-origin' || era === 'unwritten-future' || era === 'deep-future') {
      // Gentle planetary horizon curvature
      ctx.quadraticCurveTo(width * 0.5, baseFar - 38, width, height);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = theme.particleColor;
      ctx.globalAlpha = 0.16;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.quadraticCurveTo(width * 0.5, baseFar - 38, width, height);
      ctx.stroke();
    } else if (era === 'industrial' || era === 'atomic-flight') {
      // Soft distant factory/city skyline silhouette
      const step = 42;
      const off = wrapMod(tStory * 0.08, step * 8);
      for (let x = -step; x <= width + step; x += step) {
        const idx = Math.floor((x + off) / step);
        const h = 18 + Math.abs(Math.sin(idx * 1.9) * 44) + (idx % 3 === 0 ? 18 : 0);
        ctx.lineTo(x, baseFar - h);
        ctx.lineTo(x + step * 0.72, baseFar - h);
        ctx.lineTo(x + step * 0.72, baseFar - 8);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
    } else {
      // Sweeping layered organic mountain ridges / desert mesas / coastal hills
      const step = 48;
      const pShift = tStory * 0.08;
      for (let x = 0; x <= width + step; x += step) {
        const wx = (x + pShift) * 0.0045;
        let ridge = Math.sin(wx) * 34 + Math.cos(wx * 2.1 + 1.2) * 18 + Math.sin(wx * 0.6) * 20;
        if (era === 'bronze-age') ridge = Math.round(ridge / 14) * 14; // subtle stepped mesas
        ctx.lineTo(x, baseFar - Math.max(-12, ridge));
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Closer second silhouette ridge (14% parallax)
      ctx.fillStyle = 'rgba(6, 10, 26, 0.44)';
      ctx.beginPath();
      ctx.moveTo(0, height);
      const pShift2 = tStory * 0.14;
      for (let x = 0; x <= width + step; x += step) {
        const wx = (x + pShift2) * 0.0062;
        const ridge = Math.sin(wx + 2.4) * 24 + Math.cos(wx * 1.8) * 12;
        ctx.lineTo(x, baseNear - ridge);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
    }
    // Soft atmospheric horizon mist band where painted ridges meet diorama ground plane
    const mistGrad = ctx.createLinearGradient(0, height * 0.70, 0, height * 0.96);
    mistGrad.addColorStop(0, 'rgba(8, 13, 34, 0)');
    mistGrad.addColorStop(0.52, theme.nebula1.replace(/[\d.]+\)$/, '0.13)'));
    mistGrad.addColorStop(0.82, theme.nebula2.replace(/[\d.]+\)$/, '0.10)'));
    mistGrad.addColorStop(1, 'rgba(4, 8, 22, 0.22)');
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, height * 0.70, width, height * 0.26);

    ctx.restore();
  }

  // Layer 2.2: Slowly Arcing Era-Adaptive Celestial Orb + Soft Atmospheric Backlight
  function drawEraCelestialArc(theme, tAmb, tStory) {
    const arcPhase = wrapMod(tStory * 0.00008 + 0.24, 1);
    const orbX = width * (0.14 + arcPhase * 0.72) - pointerX * 18;
    const orbY = height * (0.34 - Math.sin(arcPhase * Math.PI) * 0.16) - pointerY * 12;
    const isNightEra = currentEra === 'medieval' || currentEra === 'space-digital' || currentEra === 'hypermodern' || currentEra === 'cosmic-origin' || currentEra === 'deep-future';
    const orbR = isNightEra ? 22 : 28;

    ctx.save();
    if (bloomIntensity > 0.05) {
      ctx.globalCompositeOperation = 'lighter';
      const glowR = orbR * (5.2 + Math.sin(tAmb * 0.7) * 0.35) * Math.min(1.4, Math.max(0.5, bloomIntensity));
      const halo = ctx.createRadialGradient(orbX, orbY, orbR * 0.2, orbX, orbY, glowR);
      halo.addColorStop(0, theme.nebula1.replace(/[\d.]+\)$/, '0.24)'));
      halo.addColorStop(0.45, theme.nebula2.replace(/[\d.]+\)$/, '0.09)'));
      halo.addColorStop(1, 'rgba(8, 13, 34, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(orbX, orbY, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.78;
    const disc = ctx.createRadialGradient(orbX - orbR * 0.28, orbY - orbR * 0.28, 2, orbX, orbY, orbR);
    disc.addColorStop(0, '#fffaf0');
    disc.addColorStop(0.62, theme.particleColor || '#ffc857');
    disc.addColorStop(1, 'rgba(255, 248, 231, 0.15)');
    ctx.fillStyle = disc;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crescent shadow for nocturnal/medieval eras
    if (currentEra === 'medieval') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(orbX + orbR * 0.42, orbY - orbR * 0.12, orbR * 0.88, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Layer 6: Foreground Cinema Depth-of-Field Bokeh (drifts faster than camera along bottom 11%)
  function drawForegroundBokeh(theme, tAmb, tStory) {
    const wrapW = 2200;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of foregroundBokeh) {
      const bx = wrapMod(b.x0 - tStory * b.speed + tAmb * 8, wrapW) - 60 - pointerX * 36;
      if (bx > width + 80) continue;
      const by = b.yFrac * height + Math.sin(tAmb * 0.65 + b.phase) * 6 - pointerY * 14;
      const g = ctx.createRadialGradient(bx, by, 0, bx, by, b.r);
      g.addColorStop(0, theme.particleColor || '#ffc857');
      g.addColorStop(0.55, theme.nebula1.replace(/[\d.]+\)$/, '0.18)'));
      g.addColorStop(1, 'rgba(8, 13, 34, 0)');
      ctx.globalAlpha = b.alpha * Math.min(1.25, Math.max(0.4, bloomIntensity));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Layer 2.6: Dramatic Era Biome Spectacles (Golden Sun-Shafts, Industrial Clockwork Gears, Space Orbital Grid)
  function drawEraBiomeSpectacle(theme, tAmb) {
    ctx.save();
    if (currentEra === 'bronze-age' || currentEra === 'classical' || currentEra === 'renaissance') {
      // Sweeping diagonal volumetric golden sun-shafts cutting across the full screen
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const bx = width * (0.14 + i * 0.24) + Math.sin(tAmb * 0.25 + i * 1.3) * 40;
        const g = ctx.createLinearGradient(bx, 0, bx - 160, height * 0.86);
        g.addColorStop(0, theme.nebula1.replace(/[\d.]+\)$/, '0.16)'));
        g.addColorStop(0.6, theme.nebula2.replace(/[\d.]+\)$/, '0.07)'));
        g.addColorStop(1, 'rgba(255, 220, 140, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(bx - 36, 0);
        ctx.lineTo(bx + 54, 0);
        ctx.lineTo(bx - 120, height * 0.88);
        ctx.lineTo(bx - 240, height * 0.88);
        ctx.closePath();
        ctx.fill();
      }
    } else if (currentEra === 'industrial') {
      // Colossal slow-rotating silhouetted clockwork gears in the distant background
      const drawGear = (gx, gy, r, teeth, speed) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(tAmb * speed);
        ctx.strokeStyle = 'rgba(255, 196, 110, 0.11)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let k = 0; k < teeth; k++) {
          const a0 = (k / teeth) * Math.PI * 2;
          const a1 = ((k + 0.45) / teeth) * Math.PI * 2;
          ctx.lineTo(Math.cos(a0) * r, Math.sin(a0) * r);
          ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
          ctx.lineTo(Math.cos(a1) * (r * 0.86), Math.sin(a1) * (r * 0.86));
        }
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
      };
      drawGear(width * 0.18 - pointerX * 14, height * 0.56, 118, 16, 0.08);
      drawGear(width * 0.82 - pointerX * 16, height * 0.50, 148, 20, -0.06);
    } else if (currentEra === 'neolithic' || currentEra === 'primordial-life') {
      // Rising translucent emerald/teal caustic light ribbons & meadow spore glints
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const rx = width * (0.2 + i * 0.3) + Math.sin(tAmb * 0.4 + i * 2) * 34;
        const g = ctx.createLinearGradient(rx, height * 0.25, rx + 40, height * 0.85);
        g.addColorStop(0, 'rgba(0, 245, 212, 0)');
        g.addColorStop(0.5, theme.nebula1.replace(/[\d.]+\)$/, '0.13)'));
        g.addColorStop(1, 'rgba(95, 196, 122, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(rx - 26, height * 0.25);
        ctx.lineTo(rx + 26, height * 0.25);
        ctx.lineTo(rx + 64, height * 0.85);
        ctx.lineTo(rx - 12, height * 0.85);
        ctx.closePath();
        ctx.fill();
      }
    } else if (currentEra === 'medieval') {
      // Drifting crystalline twilight frost motes & violet diamond starlight
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = 'rgba(196, 155, 255, 0.22)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 6; i++) {
        const cx = wrapMod((i * 260) + tAmb * (14 + i * 3), width + 60) - 30;
        const cy = height * (0.18 + (i % 3) * 0.16) + Math.sin(tAmb * 0.9 + i) * 16;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 6); ctx.lineTo(cx + 4, cy); ctx.lineTo(cx, cy + 6); ctx.lineTo(cx - 4, cy); ctx.closePath();
        ctx.stroke();
      }
    } else if (currentEra === 'atomic-flight') {
      // High-altitude stratospheric contrail arcs sweeping gracefully across the sky
      ctx.strokeStyle = 'rgba(241, 248, 255, 0.14)';
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (let i = 0; i < 2; i++) {
        const y0 = height * (0.16 + i * 0.14);
        const off = wrapMod(tAmb * (48 + i * 18), width + 420) - 210;
        ctx.beginPath();
        ctx.moveTo(off - 180, y0 + 18);
        ctx.quadraticCurveTo(off - 60, y0 - 8, off + 60, y0 - 16);
        ctx.stroke();
      }
    } else if (currentEra === 'space-digital' || currentEra === 'hypermodern' || currentEra === 'unwritten-future' || currentEra === 'deep-future') {
      // Luminous orbital perspective grid arcs in the lower horizon
      ctx.strokeStyle = theme.particleColor;
      ctx.globalAlpha = 0.09;
      ctx.lineWidth = 1;
      for (let i = 1; i <= 4; i++) {
        const ry = height * (0.76 + i * 0.055);
        ctx.beginPath();
        ctx.moveTo(0, ry + 18);
        ctx.quadraticCurveTo(width * 0.5, ry - 22, width, ry + 18);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // Layer 5.5: Interactive Fluid Particles + Click-Hold Gravity Vortex & Shockwave Bursts
  function drawInteractiveFluidField(theme, tAmb, stepPhysics) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const captured = [];

    for (let i = 0; i < fluidParticles.length; i++) {
      const p = fluidParticles[i];
      if (stepPhysics) {
        // Cursor fluid swirl & gentle repulsion wake
        const dx = p.x - pointerPxX;
        const dy = p.y - pointerPxY;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 150) {
          const force = (1 - dist / 150) * 0.35;
          p.vx += pointerVx * force * 0.18 + (dx / dist) * force * 0.25;
          p.vy += pointerVy * force * 0.18 + (dy / dist) * force * 0.25;
        }
        // Gravity vortex spiral pull on click-and-hold
        if (vortexActive) {
          const vx = vortexX - p.x;
          const vy = vortexY - p.y;
          const vDist = Math.hypot(vx, vy);
          if (vDist > 6 && vDist < 340) {
            const pull = (1 - vDist / 340) * 0.85;
            p.vx += (vx / vDist) * pull - (vy / vDist) * pull * 0.62;
            p.vy += (vy / vDist) * pull + (vx / vDist) * pull * 0.62;
            if (vDist < 220) captured.push(p);
          }
        }
        p.vx *= 0.965;
        p.vy *= 0.965;
        p.x = wrapMod(p.x + p.vx + Math.sin(tAmb * 0.7 + p.phase) * 0.18, Math.max(1, width));
        p.y = wrapMod(p.y + p.vy + Math.cos(tAmb * 0.55 + p.phase) * 0.12, Math.max(1, height * 0.86));
      }

      const twinkle = 0.55 + 0.45 * Math.sin(tAmb * 2.4 + p.phase);
      ctx.globalAlpha = p.alpha * twinkle;
      ctx.fillStyle = theme.particleColor || '#fff7dc';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing geometric constellation web inside active gravity vortex
    if (vortexActive && captured.length > 1) {
      ctx.strokeStyle = theme.particleColor || '#ffe066';
      ctx.lineWidth = 1;
      for (let i = 0; i < Math.min(captured.length, 24); i++) {
        for (let j = i + 1; j < Math.min(captured.length, 24); j++) {
          const d = Math.hypot(captured[i].x - captured[j].x, captured[i].y - captured[j].y);
          if (d < 110) {
            ctx.globalAlpha = (1 - d / 110) * 0.42;
            ctx.beginPath();
            ctx.moveTo(captured[i].x, captured[i].y);
            ctx.lineTo(captured[j].x, captured[j].y);
            ctx.stroke();
          }
        }
      }
    }

    // Expanding golden shockwave rings on vortex release
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      if (stepPhysics) {
        sw.r += 9.5;
        sw.alpha -= 0.028;
        if (sw.alpha <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
      }
      ctx.globalAlpha = sw.alpha;
      ctx.strokeStyle = sw.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Layer 5.2: Feature D — Delicate Butterfly-Effect Constellation Threads arching from center active diorama
  function drawButterflyThreads(theme, tAmb) {
    const cx = width * 0.5;
    const cy = height * 0.64;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.55 + 0.45 * Math.sin(tAmb * 1.4);

    // Past lineage arc (left) & Future spark arc (right)
    const arcs = [
      { ex: width * 0.14, ey: height * 0.56, ctrlX: width * 0.32, ctrlY: height * 0.36, col: theme.particleColor || '#ffc857' },
      { ex: width * 0.86, ey: height * 0.56, ctrlX: width * 0.68, ctrlY: height * 0.36, col: '#4dc7eb' }
    ];

    for (const a of arcs) {
      const grad = ctx.createLinearGradient(cx, cy, a.ex, a.ey);
      grad.addColorStop(0, 'rgba(255, 250, 238, 0.24)');
      grad.addColorStop(0.55, a.col);
      grad.addColorStop(1, 'rgba(8, 14, 34, 0)');
      ctx.strokeStyle = grad;
      ctx.globalAlpha = 0.18 * pulse;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([4, 6]);
      ctx.lineDashOffset = -tAmb * 14;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(a.ctrlX, a.ctrlY, a.ex, a.ey);
      ctx.stroke();

      // Traveling spark bead along the causal arc
      const u = wrapMod(tAmb * 0.22, 1);
      const inv = 1 - u;
      const bx = inv * inv * cx + 2 * inv * u * a.ctrlX + u * u * a.ex;
      const by = inv * inv * cy + 2 * inv * u * a.ctrlY + u * u * a.ey;
      ctx.setLineDash([]);
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.65;
      ctx.fillStyle = a.col;
      ctx.beginPath();
      ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Pure deterministic frame renderer for any (ambientT, storyT) timestamp
  // Unified Kurzgesagt Flat-Vector Sky: airbrushed 3D orbs, duplicate celestial arcs,
  // and fuzzy bokeh circles are intentionally omitted so biome-atmosphere-canvas
  // owns crisp flat-vector celestial bodies & silhouettes with zero style clash.
  function renderFrame(tAmb = ambientTime, tStory = storyTime, stepPhysics = false) {
    ctx.clearRect(0, 0, width, height);
    if (!enabled) return;

    const theme = ERA_THEMES[currentEra] || ERA_THEMES['fire-dawn'];
    drawNebulae(theme, tAmb, tStory);
    drawEraBiomeSpectacle(theme, tAmb);
    drawAuroraRibbon(theme, tAmb, tStory);
    drawStars(tAmb, tStory);
    drawButterflyThreads(theme, tAmb);
    drawAmbientParticles(theme, tAmb, tStory);
    drawInteractiveFluidField(theme, tAmb, stepPhysics);
    updateAndDrawMeteors(stepPhysics);
    updateAndDrawSparks(stepPhysics);
  }

  function tick(nowMs) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden) {
      lastWallMs = nowMs;
      return;
    }
    if (!lastWallMs) lastWallMs = nowMs;
    const dt = Math.min((nowMs - lastWallMs) / 1000, 0.05);
    lastWallMs = nowMs;

    // Smoothly damp 3D pointer parallax
    pointerX += (pointerTargetX - pointerX) * 0.06;
    pointerY += (pointerTargetY - pointerY) * 0.06;

    if (!enabled) {
      ctx.clearRect(0, 0, width, height);
      return;
    }

    if (!paused) {
      ambientTime += dt;
      storyTime = scrollX;
      renderFrame(ambientTime, storyTime, true);

      if (ambientTime - lastAmbientMeteorT > 2.4 + Math.random() * 1.4) {
        lastAmbientMeteorT = ambientTime;
        spawnMeteor(2, 0);
      }

      scrollVelocity *= 0.9;
      if (Math.abs(scrollVelocity) < 0.05) scrollVelocity = 0;
      if (scaleWarpPulse > 0) {
        scaleWarpPulse = Math.max(0, scaleWarpPulse - dt * 2.4);
      }
    }
  }

  const onPointerMove = (e) => {
    if (!enabled || paused) return;
    if (pointerPxX > -500) {
      pointerVx = Math.max(-28, Math.min(28, e.clientX - pointerPxX));
      pointerVy = Math.max(-28, Math.min(28, e.clientY - pointerPxY));
    }
    pointerPxX = e.clientX;
    pointerPxY = e.clientY;
    pointerTargetX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
    pointerTargetY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
  };

  resize();
  initEntities();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  rafId = requestAnimationFrame(tick);

  setTimeout(() => {
    spawnMeteor(8, 1);
    setTimeout(() => spawnMeteor(5, 1), 350);
  }, 400);

  return {
    onScroll(newScrollX, deltaX) {
      scrollX = newScrollX;
      storyTime = newScrollX;
      scrollVelocity = deltaX;
      if (paused) {
        renderFrame(ambientTime, storyTime, false);
        return;
      }
      const speed = Math.abs(deltaX);
      if (enabled && speed > 4 && Math.random() < Math.min(0.18 + speed * 0.015, 0.75)) {
        spawnMeteor(speed, deltaX);
      }
    },
    setEra(eraId) {
      if (eraId && eraId !== currentEra) {
        currentEra = eraId;
        if (paused) {
          renderFrame(ambientTime, storyTime, false);
        } else if (enabled) {
          spawnMeteor(14, 1);
          setTimeout(() => spawnMeteor(10, 1), 160);
        }
      }
    },
    spawnBurst(count = 4) {
      if (!enabled || paused) return;
      for (let i = 0; i < count; i++) {
        setTimeout(() => spawnMeteor(16, 1), i * 110);
      }
    },
    triggerScaleWarp() {
      if (!enabled) return;
      scaleWarpPulse = 1.0;
      if (!paused) {
        for (let i = 0; i < 4; i++) {
          setTimeout(() => spawnMeteor(20, 1), i * 65);
        }
      }
    },
    setVortex(active, clientX = width * 0.5, clientY = height * 0.35) {
      if (active) {
        vortexActive = true;
        vortexX = clientX;
        vortexY = clientY;
      } else if (vortexActive) {
        vortexActive = false;
        const theme = ERA_THEMES[currentEra] || ERA_THEMES['fire-dawn'];
        shockwaves.push({ x: vortexX, y: vortexY, r: 16, alpha: 0.78, color: theme.particleColor || '#ffe066' });
        for (const p of fluidParticles) {
          const dx = p.x - vortexX;
          const dy = p.y - vortexY;
          const d = Math.hypot(dx, dy);
          if (d > 1 && d < 260) {
            const kick = (1 - d / 260) * 11;
            p.vx += (dx / d) * kick;
            p.vy += (dy / d) * kick;
          }
        }
      }
    },
    setEnabled(val) {
      enabled = Boolean(val);
      if (!enabled) {
        meteors.length = 0;
        sparks.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    },
    setLightAngle(deg) {
      lightAngleDeg = Number(deg) || 0;
      if (paused) renderFrame(ambientTime, storyTime, false);
    },
    setBloom(scale) {
      bloomIntensity = Math.max(0, Math.min(2, Number(scale)));
      if (paused) renderFrame(ambientTime, storyTime, false);
    },
    renderFrame(tAmb, tStory = storyTime) {
      renderFrame(tAmb, tStory, false);
    },
    seek(tSeconds) {
      paused = true;
      ambientTime = Math.max(0, Number(tSeconds) || 0);
      renderFrame(ambientTime, storyTime, false);
    },
    resume() {
      paused = false;
      lastWallMs = 0;
    },
    getState() {
      return {
        ambientTime,
        storyTime,
        paused,
        lightAngle: lightAngleDeg,
        bloom: bloomIntensity
      };
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    }
  };
}
