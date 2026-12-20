// Living Per-Era Kurzgesagt Biome Canvas Engine
// Dedicated full-viewport atmospheric 2D canvas strictly capped at DPR <= 2.
// Renders unique flat-vector multi-stop sky palettes, stylized celestial bodies,
// 3 layered distant horizon silhouettes, and biome-specific geometric particles
// for all 15 eras, with silky crossfades triggered strictly on era crossings.
// Automatically pauses on document.hidden and renders a crisp static poster
// composition under prefers-reduced-motion: reduce.

const BIOME_CONFIGS = {
  'fire-dawn': {
    sky: ['#160922', '#3D1736', '#7A2D2F'],
    horizonGlow: '#FF6B2B',
    celestial: { type: 'eclipse', x: 0.78, y: 0.22, r: 46, c1: '#FFB800', c2: '#FF6B2B' },
    silhouettes: [
      { color: '#26102F', amp: 58, freq: 0.0042, base: 0.80, style: 'volcanic' },
      { color: '#3E1A37', amp: 42, freq: 0.0068, base: 0.86, style: 'volcanic' },
      { color: '#54233B', amp: 26, freq: 0.0105, base: 0.92, style: 'ridges' }
    ],
    particles: { kind: 'embers', color: '#FF8F4A', alt: '#FFE066', count: 38, speed: 24 }
  },
  'neolithic': {
    // Luminous Turquoise-Emerald Kurzgesagt Dawn Sky (dramatic temperature shift from volcanic night!)
    sky: ['#092F42', '#105A63', '#1E8A72'],
    horizonGlow: '#7CFF6B',
    celestial: { type: 'sun', x: 0.74, y: 0.21, r: 48, c1: '#FFF2A6', c2: '#7CFF6B' },
    silhouettes: [
      { color: '#0E434F', amp: 44, freq: 0.0036, base: 0.81, style: 'hills' },
      { color: '#155C5B', amp: 32, freq: 0.0058, base: 0.87, style: 'hills' },
      { color: '#1F7564', amp: 18, freq: 0.009, base: 0.93, style: 'meadow' }
    ],
    particles: { kind: 'spores', color: '#B7FF9E', alt: '#00F5D4', count: 36, speed: 16 }
  },
  'bronze-age': {
    // Radiant Desert Golden-Hour Sunset Sky (warm terracotta & molten gold!)
    sky: ['#221236', '#692C42', '#C76D34'],
    horizonGlow: '#FFB800',
    celestial: { type: 'sun', x: 0.76, y: 0.20, r: 52, c1: '#FFF3B0', c2: '#FFB800' },
    silhouettes: [
      { color: '#3D1E38', amp: 46, freq: 0.0038, base: 0.81, style: 'mesas' },
      { color: '#633036', amp: 30, freq: 0.0062, base: 0.87, style: 'dunes' },
      { color: '#8C482E', amp: 20, freq: 0.0095, base: 0.93, style: 'dunes' }
    ],
    particles: { kind: 'dust', color: '#FFE066', alt: '#FFB800', count: 34, speed: 18 }
  },
  'classical': {
    // Aegean Cobalt & Rose Twilight
    sky: ['#101842', '#262C6E', '#6B3463'],
    horizonGlow: '#FF4D79',
    celestial: { type: 'crescent', x: 0.78, y: 0.21, r: 40, c1: '#FFF5D6', c2: '#FF85A1' },
    silhouettes: [
      { color: '#1D2052', amp: 40, freq: 0.0044, base: 0.81, style: 'hills' },
      { color: '#36275E', amp: 28, freq: 0.0072, base: 0.87, style: 'ridges' },
      { color: '#542D5C', amp: 18, freq: 0.011, base: 0.93, style: 'waves' }
    ],
    particles: { kind: 'stars', color: '#FF99B4', alt: '#FFF7DC', count: 36, speed: 12 }
  },
  'medieval': {
    sky: ['#0E0B2C', '#221857', '#422B7D'],
    horizonGlow: '#9B5CFF',
    celestial: { type: 'crescent', x: 0.75, y: 0.19, r: 42, c1: '#E6DCFF', c2: '#9B5CFF' },
    silhouettes: [
      { color: '#181142', amp: 52, freq: 0.0046, base: 0.80, style: 'spires' },
      { color: '#291D61', amp: 34, freq: 0.0074, base: 0.87, style: 'ridges' },
      { color: '#3C2A7D', amp: 20, freq: 0.011, base: 0.93, style: 'hills' }
    ],
    particles: { kind: 'spores', color: '#C49BFF', alt: '#FFF7DC', count: 34, speed: 14 }
  },
  'renaissance': {
    // Crisp Cerulean Maritime Daylight
    sky: ['#09254D', '#104D7A', '#1E80A3'],
    horizonGlow: '#6BF0FF',
    celestial: { type: 'sun', x: 0.76, y: 0.22, r: 44, c1: '#D8FAFF', c2: '#00D4E6' },
    silhouettes: [
      { color: '#0C345E', amp: 38, freq: 0.0042, base: 0.81, style: 'hills' },
      { color: '#124D78', amp: 26, freq: 0.0068, base: 0.87, style: 'waves' },
      { color: '#1B688F', amp: 16, freq: 0.0105, base: 0.93, style: 'waves' }
    ],
    particles: { kind: 'bubbles', color: '#8CF4FF', alt: '#FFF7DC', count: 34, speed: 18 }
  },
  'industrial': {
    // Copper Forge Dusk
    sky: ['#191024', '#402133', '#7A3E32'],
    horizonGlow: '#FF8C42',
    celestial: { type: 'eclipse', x: 0.78, y: 0.22, r: 44, c1: '#FFD166', c2: '#FF8C42' },
    silhouettes: [
      { color: '#29172E', amp: 46, freq: 0.0052, base: 0.81, style: 'mesas' },
      { color: '#452634', amp: 32, freq: 0.0085, base: 0.87, style: 'spires' },
      { color: '#633536', amp: 20, freq: 0.012, base: 0.93, style: 'ridges' }
    ],
    particles: { kind: 'embers', color: '#FFD166', alt: '#FF8C42', count: 38, speed: 22 }
  },
  'atomic-flight': {
    // Crimson Stratosphere Horizon
    sky: ['#170B2B', '#40143E', '#78214D'],
    horizonGlow: '#FF3D68',
    celestial: { type: 'nebula', x: 0.76, y: 0.22, r: 48, c1: '#FF7B9C', c2: '#FF3D68' },
    silhouettes: [
      { color: '#261036', amp: 44, freq: 0.0045, base: 0.81, style: 'ridges' },
      { color: '#421947', amp: 30, freq: 0.0074, base: 0.87, style: 'hills' },
      { color: '#612252', amp: 18, freq: 0.011, base: 0.93, style: 'waves' }
    ],
    particles: { kind: 'crystals', color: '#FF9BB3', alt: '#FFE066', count: 34, speed: 20 }
  },
  'space-digital': {
    // Deep Orbital Midnight
    sky: ['#040A21', '#0B1E4F', '#183E80'],
    horizonGlow: '#3A86FF',
    celestial: { type: 'ringed', x: 0.77, y: 0.21, r: 42, c1: '#72EFDD', c2: '#3A86FF' },
    silhouettes: [
      { color: '#09183B', amp: 40, freq: 0.0042, base: 0.82, style: 'craters' },
      { color: '#102859', amp: 28, freq: 0.0068, base: 0.88, style: 'craters' },
      { color: '#193B78', amp: 16, freq: 0.010, base: 0.94, style: 'ridges' }
    ],
    particles: { kind: 'stars', color: '#72EFDD', alt: '#FFFFFF', count: 44, speed: 14 }
  },
  'hypermodern': {
    // Bioluminescent Cyber Aurora
    sky: ['#04182B', '#0A384F', '#126675'],
    horizonGlow: '#00F5D4',
    celestial: { type: 'ringed', x: 0.76, y: 0.20, r: 44, c1: '#00F5D4', c2: '#F15BB5' },
    silhouettes: [
      { color: '#07243B', amp: 46, freq: 0.0055, base: 0.81, style: 'skyline' },
      { color: '#0D3C57', amp: 32, freq: 0.0085, base: 0.87, style: 'skyline' },
      { color: '#145570', amp: 18, freq: 0.012, base: 0.93, style: 'waves' }
    ],
    particles: { kind: 'crystals', color: '#00F5D4', alt: '#F15BB5', count: 40, speed: 22 }
  },
  // Cosmic & Life + Future Scales
  'cosmic-origin': {
    sky: ['#06051A', '#120C38', '#251559'],
    horizonGlow: '#B388FF',
    celestial: { type: 'nebula', x: 0.75, y: 0.23, r: 58, c1: '#FF70A6', c2: '#B388FF' },
    silhouettes: [
      { color: '#140E38', amp: 52, freq: 0.0038, base: 0.82, style: 'hills' },
      { color: '#211552', amp: 34, freq: 0.0064, base: 0.88, style: 'waves' },
      { color: '#2E1E6B', amp: 18, freq: 0.0095, base: 0.94, style: 'waves' }
    ],
    particles: { kind: 'stars', color: '#FFE066', alt: '#B388FF', count: 48, speed: 15 }
  },
  'primordial-life': {
    sky: ['#041A29', '#083247', '#0D5263'],
    horizonGlow: '#00E5FF',
    celestial: { type: 'sun', x: 0.72, y: 0.18, r: 40, c1: '#7CF7FF', c2: '#00E5FF' },
    silhouettes: [
      { color: '#07283B', amp: 48, freq: 0.0044, base: 0.81, style: 'volcanic' },
      { color: '#0B3E52', amp: 34, freq: 0.0072, base: 0.87, style: 'ridges' },
      { color: '#115569', amp: 20, freq: 0.0105, base: 0.93, style: 'waves' }
    ],
    particles: { kind: 'bubbles', color: '#7CF7FF', alt: '#7CFF6B', count: 42, speed: 24 }
  },
  'age-of-giants': {
    sky: ['#092126', '#133D3B', '#1F5C48'],
    horizonGlow: '#7CFF6B',
    celestial: { type: 'sun', x: 0.77, y: 0.21, r: 46, c1: '#FFE066', c2: '#7CFF6B' },
    silhouettes: [
      { color: '#0F3030', amp: 54, freq: 0.0042, base: 0.80, style: 'volcanic' },
      { color: '#184A40', amp: 36, freq: 0.0068, base: 0.87, style: 'hills' },
      { color: '#22634D', amp: 22, freq: 0.010, base: 0.93, style: 'meadow' }
    ],
    particles: { kind: 'spores', color: '#7CFF6B', alt: '#FFE066', count: 40, speed: 18 }
  },
  'unwritten-future': {
    sky: ['#060B29', '#12184F', '#23206E'],
    horizonGlow: '#00F5D4',
    celestial: { type: 'ringed', x: 0.76, y: 0.21, r: 50, c1: '#00F5D4', c2: '#9B5CFF' },
    silhouettes: [
      { color: '#0E1442', amp: 48, freq: 0.0052, base: 0.81, style: 'skyline' },
      { color: '#191E5E', amp: 32, freq: 0.0082, base: 0.87, style: 'spires' },
      { color: '#26287A', amp: 18, freq: 0.0115, base: 0.93, style: 'ridges' }
    ],
    particles: { kind: 'crystals', color: '#00F5D4', alt: '#C49BFF', count: 44, speed: 20 }
  },
  'deep-future': {
    sky: ['#050414', '#100A2E', '#21134A'],
    horizonGlow: '#F15BB5',
    celestial: { type: 'nebula', x: 0.75, y: 0.22, r: 56, c1: '#F15BB5', c2: '#00F5D4' },
    silhouettes: [
      { color: '#0D0826', amp: 42, freq: 0.0040, base: 0.82, style: 'craters' },
      { color: '#18103D', amp: 28, freq: 0.0068, base: 0.88, style: 'ridges' },
      { color: '#261857', amp: 16, freq: 0.010, base: 0.94, style: 'waves' }
    ],
    particles: { kind: 'stars', color: '#F15BB5', alt: '#00F5D4', count: 46, speed: 14 }
  }
};

function seededRand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function createBiomeAtmosphere(canvas) {
  if (!canvas) {
    return { setEra() {}, onScroll() {}, getDpr: () => 1, destroy() {} };
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    return { setEra() {}, onScroll() {}, getDpr: () => 1, destroy() {} };
  }

  const reducedMotionQuery = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  let width = 1;
  let height = 1;
  let dpr = 1;
  let rafId = null;
  let running = false;
  let lastTime = 0;
  let elapsed = 0;
  let scrollX = 0;

  let currentEraId = 'fire-dawn';
  let prevEraId = null;
  let crossfade = 1; // 0 -> 1 over ~0.85s strictly on era crossing

  // Pre-allocated particle pool (zero GC churn per frame)
  const MAX_PARTICLES = 48;
  const particles = Array.from({ length: MAX_PARTICLES }, (_, i) => ({
    x: seededRand(i * 13.7 + 1),
    y: seededRand(i * 29.3 + 7),
    r: 1.6 + seededRand(i * 41.1 + 3) * 3.4,
    phase: seededRand(i * 19.9 + 11) * Math.PI * 2,
    speedScale: 0.55 + seededRand(i * 53.3 + 5) * 0.9,
    drift: (seededRand(i * 71.7 + 9) - 0.5) * 18
  }));

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(window.innerWidth || 1280, 1);
    height = Math.max(window.innerHeight || 720, 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.dataset.dpr = String(dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (isReducedMotion) {
      drawFrame(0);
    }
  }

  function drawSkyAndCelestial(cfg, alpha, t) {
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Multi-stop flat-vector Kurzgesagt sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    skyGrad.addColorStop(0, cfg.sky[0]);
    skyGrad.addColorStop(0.56, cfg.sky[1]);
    skyGrad.addColorStop(1, cfg.sky[2]);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // Horizon atmospheric bloom
    const glowY = height * 0.76;
    const hGlow = ctx.createRadialGradient(width * 0.5, glowY, 10, width * 0.5, glowY, width * 0.65);
    hGlow.addColorStop(0, cfg.horizonGlow + '28');
    hGlow.addColorStop(0.6, cfg.horizonGlow + '0C');
    hGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hGlow;
    ctx.fillRect(0, height * 0.25, width, height * 0.75);

    // Stylized Kurzgesagt celestial body with concentric glow halos + subtle scroll-driven time-of-day arc (#4)
    const cel = cfg.celestial;
    const arcPhase = (scrollX * 0.00045) % (Math.PI * 2);
    const cx = width * cel.x - ((scrollX * 0.012) % (width * 0.14));
    const cy = height * cel.y + Math.sin(t * 0.35) * 4 + Math.sin(arcPhase) * 18;
    const r = cel.r;

    // Outer concentric flat-vector rings
    ctx.beginPath();
    ctx.arc(cx, cy, r * 2.25, 0, Math.PI * 2);
    ctx.fillStyle = cel.c2 + '12';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.55, 0, Math.PI * 2);
    ctx.fillStyle = cel.c2 + '20';
    ctx.fill();

    if (cel.type === 'sun') {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = cel.c1;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx - r * 0.18, cy - r * 0.18, r * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fill();
    } else if (cel.type === 'eclipse') {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.12, 0, Math.PI * 2);
      ctx.fillStyle = cel.c1;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
      ctx.fillStyle = cfg.sky[0];
      ctx.fill();
    } else if (cel.type === 'crescent') {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = cel.c1;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + r * 0.36, cy - r * 0.14, r * 0.88, 0, Math.PI * 2);
      ctx.fillStyle = cfg.sky[1];
      ctx.fill();
    } else if (cel.type === 'ringed') {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.95, r * 0.42, 0, 0, Math.PI * 2);
      ctx.strokeStyle = cel.c1 + '99';
      ctx.lineWidth = 4.5;
      ctx.stroke();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
      ctx.fillStyle = cel.c2;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx - r * 0.22, cy - r * 0.2, r * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = cel.c1 + '66';
      ctx.fill();
    } else {
      // Nebula concentric vector swirl
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2);
      ctx.fillStyle = cel.c1 + '38';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx + r * 0.28, cy - r * 0.15, r * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = cel.c2 + '55';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#FFF9E8';
      ctx.fill();
    }

    // Subtle caustic light shafts for oceanic/primordial biomes & sunlit god-rays for dawn/golden-hour/daylight eras (#2)
    const isSunlit = currentEraId === 'neolithic' || currentEraId === 'bronze-age' || currentEraId === 'renaissance';
    if (cfg.particles.kind === 'bubbles' || isSunlit) {
      ctx.save();
      ctx.globalAlpha = alpha * (isSunlit ? 0.065 : 0.08);
      const rayGrad = ctx.createLinearGradient(cx, 0, cx - 180, height * 0.85);
      rayGrad.addColorStop(0, cel.c1);
      rayGrad.addColorStop(0.65, cfg.horizonGlow);
      rayGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rayGrad;
      for (let s = 0; s < 3; s++) {
        const bx = (isSunlit ? cx - 60 + s * 64 : width * (0.22 + s * 0.28)) + Math.sin(t * 0.35 + s) * 14;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + (isSunlit ? 52 : 70), 0);
        ctx.lineTo(bx - (isSunlit ? 110 : 60), height);
        ctx.lineTo(bx - (isSunlit ? 195 : 140), height);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function silhouetteY(style, x, basePx, amp, freq) {
    const v1 = Math.sin(x * freq);
    const v2 = Math.sin(x * freq * 2.13 + 1.4) * 0.45;
    if (style === 'volcanic') {
      return basePx - Math.abs(v1) * amp - Math.max(0, v2) * amp * 0.55;
    }
    if (style === 'mesas') {
      const stepped = Math.max(-0.6, Math.min(0.6, Math.sin(x * freq * 1.2) * 1.4));
      return basePx - (stepped * 0.5 + 0.5) * amp;
    }
    if (style === 'skyline') {
      const block = Math.floor(x / 52);
      const h = seededRand(block * 17.3 + 5) * amp;
      return basePx - h;
    }
    if (style === 'spires') {
      return basePx - Math.pow(Math.abs(v1), 1.6) * amp - Math.abs(v2) * amp * 0.35;
    }
    if (style === 'craters') {
      return basePx - (0.5 - Math.abs(v1) * 0.5) * amp - v2 * amp * 0.25;
    }
    if (style === 'dunes' || style === 'waves') {
      return basePx - (v1 * 0.5 + 0.5) * amp * 0.72 - v2 * amp * 0.22;
    }
    // hills / ridges / meadow
    return basePx - (v1 * 0.5 + 0.5) * amp - v2 * amp * 0.35;
  }

  function drawSilhouettes(cfg, alpha) {
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = alpha * 0.52;

    cfg.silhouettes.forEach((layer, idx) => {
      const parallax = (idx + 1) * 0.035;
      const offset = scrollX * parallax;
      const basePx = height * layer.base;
      const step = layer.style === 'skyline' ? 26 : 36;

      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width + step; x += step) {
        const y = silhouetteY(layer.style, x + offset, basePx, layer.amp, layer.freq);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width + step, height);
      ctx.closePath();
      ctx.fillStyle = layer.color;
      ctx.fill();
    });

    ctx.restore();
  }

  function drawParticles(cfg, alpha, t) {
    if (alpha <= 0.005) return;
    const pCfg = cfg.particles;
    const count = Math.min(pCfg.count, MAX_PARTICLES);
    ctx.save();

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      const sp = pCfg.speed * p.speedScale;
      let px;
      let py;

      if (pCfg.kind === 'embers' || pCfg.kind === 'bubbles' || pCfg.kind === 'spores') {
        px = ((p.x * width + Math.sin(t * 0.7 + p.phase) * 24 - scrollX * 0.04) % width + width) % width;
        py = ((p.y * height - t * sp) % height + height) % height;
      } else if (pCfg.kind === 'dust' || pCfg.kind === 'crystals') {
        px = ((p.x * width + t * sp * 0.7 - scrollX * 0.05) % width + width) % width;
        py = ((p.y * height + Math.sin(t * 0.9 + p.phase) * 18) % height + height) % height;
      } else {
        // Twinkling 4-point Kurzgesagt stars
        px = ((p.x * width - scrollX * 0.025) % width + width) % width;
        py = p.y * height * 0.72;
      }

      const twinkle = 0.45 + 0.55 * Math.sin(t * 2.1 + p.phase);
      const col = i % 2 === 0 ? pCfg.color : pCfg.alt;
      ctx.globalAlpha = alpha * (pCfg.kind === 'stars' ? 0.35 + twinkle * 0.55 : 0.42 + twinkle * 0.35);

      if (pCfg.kind === 'stars' || pCfg.kind === 'crystals') {
        const s = p.r * (1.2 + twinkle * 0.55);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(px, py - s);
        ctx.quadraticCurveTo(px, py, px + s, py);
        ctx.quadraticCurveTo(px, py, px, py + s);
        ctx.quadraticCurveTo(px, py, px - s, py);
        ctx.quadraticCurveTo(px, py, px, py - s);
        ctx.closePath();
        ctx.fill();
      } else if (pCfg.kind === 'bubbles') {
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(px, py, p.r * 1.45, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawTopographicContours(cfg, alpha, t) {
    // Lando Norris 2025 SOTY signature: whisper-fine continuous 1px topographic/orbital
    // contour arcs weaving horizontally across every era to unify the 35,000px canvas.
    if (alpha <= 0.005) return;
    ctx.save();
    ctx.globalAlpha = alpha * 0.14;
    ctx.strokeStyle = cfg.horizonGlow;
    ctx.lineWidth = 1;

    for (let band = 0; band < 4; band++) {
      const yBase = height * (0.24 + band * 0.155);
      const amp = 18 + band * 9;
      const freq = 0.0024 + band * 0.00055;
      const phase = scrollX * (0.018 + band * 0.006) + t * 0.06;

      ctx.beginPath();
      for (let x = 0; x <= width + 40; x += 40) {
        const y = yBase + Math.sin(x * freq + phase + band * 1.3) * amp + Math.cos(x * freq * 0.52 - phase * 0.4) * (amp * 0.42);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFrame(dt) {
    elapsed += dt;
    if (crossfade < 1) {
      crossfade = Math.min(1, crossfade + dt / 0.85);
    }

    ctx.clearRect(0, 0, width, height);

    const curCfg = BIOME_CONFIGS[currentEraId] || BIOME_CONFIGS['fire-dawn'];
    const prevCfg = prevEraId ? (BIOME_CONFIGS[prevEraId] || curCfg) : null;

    if (prevCfg && crossfade < 1) {
      drawSkyAndCelestial(prevCfg, 1 - crossfade, elapsed);
      drawSkyAndCelestial(curCfg, crossfade, elapsed);
      drawTopographicContours(prevCfg, 1 - crossfade, elapsed);
      drawTopographicContours(curCfg, crossfade, elapsed);
      drawSilhouettes(prevCfg, 1 - crossfade);
      drawSilhouettes(curCfg, crossfade);
      drawParticles(prevCfg, 1 - crossfade, elapsed);
      drawParticles(curCfg, crossfade, elapsed);
    } else {
      drawSkyAndCelestial(curCfg, 1, elapsed);
      drawTopographicContours(curCfg, 1, elapsed);
      drawSilhouettes(curCfg, 1);
      drawParticles(curCfg, 1, elapsed);
    }
  }

  function tick(now) {
    if (!running || document.hidden || isReducedMotion) {
      rafId = null;
      return;
    }
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;
    drawFrame(dt);
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (isReducedMotion) {
      drawFrame(0);
      return;
    }
    if (running) return;
    running = true;
    lastTime = 0;
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stop();
    } else if (!isReducedMotion) {
      start();
    }
  }

  function onReducedMotionChange(e) {
    isReducedMotion = Boolean(e.matches);
    if (isReducedMotion) {
      stop();
      drawFrame(0);
    } else if (!document.hidden) {
      start();
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);
  reducedMotionQuery?.addEventListener?.('change', onReducedMotionChange);

  resize();
  canvas.dataset.biomeEra = currentEraId;
  start();

  return {
    setEra(eraId) {
      if (!eraId || eraId === currentEraId || !BIOME_CONFIGS[eraId]) return;
      prevEraId = currentEraId;
      currentEraId = eraId;
      crossfade = isReducedMotion ? 1 : 0;
      canvas.dataset.biomeEra = currentEraId;
      if (isReducedMotion) {
        drawFrame(0);
      }
    },
    onScroll(x) {
      scrollX = x || 0;
    },
    getDpr() {
      return dpr;
    },
    getEraCount() {
      return Object.keys(BIOME_CONFIGS).length;
    },
    destroy() {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotionQuery?.removeEventListener?.('change', onReducedMotionChange);
    }
  };
}
