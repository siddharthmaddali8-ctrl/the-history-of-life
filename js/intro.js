// Kurzgesagt-style opening sequence → 3D hyper-warp dive → atmospheric cloud-parting handoff.
//
// Continuous deterministic-feel choreography (zero pause, zero hard cut):
//   0.0s  deep space canvas starfield + interactive 3D pointer parallax wake up
//   0.25s concentric atmospheric rings spring out + flat-vector spinning Earth + orbiting bird & moon
//   1.15s masked kinetic wordmark + tagline + 10-era spectrum bar illuminate
//   3.25s wordmark lifts out; hyper-warp tunnel + expanding portal rings + camera dive into Earth
//   3.70s atmospheric entry bloom + layered puffy Kurzgesagt cloud banks rush in + swooping bird
//   4.30s space backdrop dissolves behind the clouds as curtains zoom-part over the live timeline
//   5.65s clouds clear viewport edges; intro cleans up cleanly
//
// Skippable anytime via click, Skip button, or Esc / Enter / Space.

import { createWebGLGlobe } from './webgl-globe.js?v=1';

const W = 300;

const CONTINENTS = [
  [10, 128, 70, 16], [30, 146, 96, 18], [0, 166, 60, 16], [70, 186, 54, 16],
  [140, 140, 58, 16], [120, 160, 110, 18], [150, 182, 80, 16], [170, 204, 44, 15],
  [20, 214, 82, 18], [40, 234, 58, 16], [60, 252, 34, 13],
  [210, 226, 70, 17], [230, 246, 50, 15], [244, 262, 24, 12],
  [250, 150, 46, 15], [236, 168, 64, 16]
];

const CLOUDS = [
  [30, 120, 46, 9], [150, 132, 60, 10], [90, 200, 52, 9], [220, 194, 46, 9],
  [20, 262, 40, 8], [180, 270, 56, 9], [260, 120, 34, 8], [120, 240, 30, 7]
];

const ERA_SPECTRUM = [
  '#FF8F4A', '#5FC47A', '#FFC857', '#FF5E7E', '#9B5CFF',
  '#4DC7EB', '#FF9F43', '#FF4D79', '#2E86FF', '#00F5D4'
];

function pills(list, offset, fill, extra = '') {
  return list
    .map(([x, y, w, h]) => `<rect x="${x + offset}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${extra}/>`)
    .join('');
}

function globeSVG() {
  const land = pills(CONTINENTS, 0, '#5FC47A') + pills(CONTINENTS, W, '#5FC47A');
  const hiList = CONTINENTS.map(([x, y, w, h]) => [x + 5, y + 3, Math.max(8, w * 0.45), Math.max(3, h * 0.3)]);
  const landHi = pills(hiList, 0, '#A7F3C0', 'opacity="0.55"') + pills(hiList, W, '#A7F3C0', 'opacity="0.55"');
  const cloud = pills(CLOUDS, 0, '#F1F8FF', 'opacity="0.92"') + pills(CLOUDS, W, '#F1F8FF', 'opacity="0.92"');

  const birdPath = `
    <g class="intro-bird-body">
      <path d="M-9 1 C-9 -7 3 -9 8 -3 C11 0 9 6 3 7 C-3 8 -9 6 -9 1 Z" fill="#FF5E7E"/>
      <path d="M8 -3 L14 -1 L8 1 Z" fill="#FFC857"/>
      <circle cx="4" cy="-2.6" r="1.7" fill="#FFFFFF"/><circle cx="4.5" cy="-2.6" r="0.85" fill="#081D2C"/>
      <path d="M-9 0 L-15 -3 L-14 3 Z" fill="#9B5CFF"/>
      <g class="intro-bird-wing"><path d="M-4 -1 C-6 -12 2 -14 4 -2 Z" fill="#FFF7DC"/></g>
    </g>`;

  const moonPath = `
    <g class="intro-moon-body">
      <circle cx="0" cy="0" r="13" fill="url(#intro-moon-grad)"/>
      <circle cx="-4" cy="-3" r="3.2" fill="#B5C7E8" opacity="0.72"/>
      <circle cx="4.5" cy="3.5" r="2.2" fill="#B5C7E8" opacity="0.65"/>
      <circle cx="2" cy="-5.5" r="1.5" fill="#B5C7E8" opacity="0.55"/>
    </g>`;

  return `
  <svg class="intro-svg" viewBox="0 0 400 400" aria-hidden="true">
    <defs>
      <clipPath id="intro-globe-clip"><circle cx="200" cy="200" r="100"/></clipPath>
      <radialGradient id="intro-ocean-grad" cx="34%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#38B6FF"/>
        <stop offset="55%" stop-color="#1A66B8"/>
        <stop offset="100%" stop-color="#0C2D6B"/>
      </radialGradient>
      <radialGradient id="intro-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#4DC7EB" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#1A66B8" stop-opacity="0.26"/>
        <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="intro-moon-grad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFF7DC"/>
        <stop offset="65%" stop-color="#DCE8FF"/>
        <stop offset="100%" stop-color="#9EB4DC"/>
      </radialGradient>
    </defs>
    <g class="intro-rings">
      <circle class="intro-ring" style="--i:3" cx="200" cy="200" r="196" fill="#071333"/>
      <circle class="intro-ring" style="--i:2" cx="200" cy="200" r="166" fill="#0B1D4A"/>
      <circle class="intro-ring" style="--i:1" cx="200" cy="200" r="138" fill="#102C68"/>
      <circle class="intro-ring" style="--i:0" cx="200" cy="200" r="116" fill="#18428F"/>
    </g>
    <!-- Expressive Kurzgesagt Vector Orbital Telemetry Rings, Crosshairs & Epoch Beacon Nodes -->
    <g class="intro-telemetry" aria-hidden="true">
      <circle cx="200" cy="200" r="148" fill="none" stroke="#4DC7EB" stroke-width="1" stroke-dasharray="3 7" opacity="0.46"/>
      <circle cx="200" cy="200" r="178" fill="none" stroke="#FFF7DC" stroke-width="0.9" stroke-dasharray="1 10" opacity="0.32"/>
      <ellipse cx="200" cy="200" rx="188" ry="64" transform="rotate(-18 200 200)" fill="none" stroke="#FFC857" stroke-width="1.25" stroke-dasharray="6 8" opacity="0.38"/>
      <ellipse cx="200" cy="200" rx="172" ry="52" transform="rotate(24 200 200)" fill="none" stroke="#00F5D4" stroke-width="1" stroke-dasharray="2 9" opacity="0.28"/>
      <!-- Crisp cardinal Kurzgesagt observatory ticks -->
      <line x1="200" y1="8" x2="200" y2="20" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" opacity="0.36"/>
      <line x1="200" y1="380" x2="200" y2="392" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" opacity="0.36"/>
      <line x1="8" y1="200" x2="20" y2="200" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" opacity="0.36"/>
      <line x1="380" y1="200" x2="392" y2="200" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" opacity="0.36"/>
      <circle class="intro-beacon" cx="348" cy="200" r="3.8" fill="#FFC857"/>
      <circle class="intro-beacon" cx="72" cy="142" r="3.4" fill="#FF5E7E"/>
      <circle class="intro-beacon" cx="258" cy="336" r="3.6" fill="#00F5D4"/>
      <!-- Kurzgesagt DNA / Cellular / Cosmic 4-Point Diamond Starfield Accents -->
      <path d="M56 82 Q60 92 70 96 Q60 100 56 110 Q52 100 42 96 Q52 92 56 82 Z" fill="#FFE066" opacity="0.86"/>
      <path d="M342 78 Q345 86 353 89 Q345 92 342 100 Q339 92 331 89 Q339 86 342 78 Z" fill="#00F5D4" opacity="0.84"/>
      <path d="M332 308 Q335 314 341 317 Q335 320 332 326 Q329 320 323 317 Q329 314 332 308 Z" fill="#FF5E7E" opacity="0.82"/>
      <!-- Stylized Cellular & DNA Double-Helix Micro-Motifs Orbiting the Outer Ring -->
      <g transform="translate(88, 304) rotate(-26)" opacity="0.72">
        <path d="M-16 -6 C-8 -12, 8 12, 16 6" fill="none" stroke="#00F5D4" stroke-width="2" stroke-linecap="round"/>
        <path d="M-16 6 C-8 12, 8 -12, 16 -6" fill="none" stroke="#FF5E7E" stroke-width="2" stroke-linecap="round"/>
        <line x1="-8" y1="-4" x2="-8" y2="4" stroke="#FFF7DC" stroke-width="1.3"/>
        <line x1="0" y1="-2" x2="0" y2="2" stroke="#FFC857" stroke-width="1.3"/>
        <line x1="8" y1="-4" x2="8" y2="4" stroke="#FFF7DC" stroke-width="1.3"/>
      </g>
      <g transform="translate(314, 134)" opacity="0.74">
        <circle cx="0" cy="0" r="10" fill="#102C68" stroke="#4DC7EB" stroke-width="1.6"/>
        <circle cx="-2" cy="-1" r="4" fill="#00F5D4" opacity="0.85"/>
        <circle cx="4" cy="3" r="2" fill="#FFE066"/>
      </g>
    </g>
    <circle cx="200" cy="200" r="158" fill="url(#intro-glow)" class="intro-glow"/>
    <g class="intro-globe">
      <g clip-path="url(#intro-globe-clip)">
        <circle cx="200" cy="200" r="100" fill="url(#intro-ocean-grad)"/>
        <g class="intro-land">${land}${landHi}</g>
        <g class="intro-clouds">${cloud}</g>
        <!-- Crisp Kurzgesagt night-side terminator -->
        <rect x="202" y="96" width="106" height="208" fill="#061436" opacity="0.40"/>
        <!-- Soft sunlit atmospheric rim highlight -->
        <path d="M116 154 A100 100 0 0 1 200 100" stroke="#A8ECFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.42"/>
      </g>
    </g>
    <!-- Orbiting Kurzgesagt Bird -->
    <g transform="translate(200, 200)">
      <g class="intro-orbit">
        <g transform="translate(0, -130)">
          <g class="intro-bird">${birdPath}</g>
        </g>
      </g>
    </g>
    <!-- Counter-orbiting Kurzgesagt Moon -->
    <g transform="translate(200, 200)">
      <g class="intro-moon-orbit">
        <g transform="translate(0, 152)">
          ${moonPath}
        </g>
      </g>
    </g>
  </svg>`;
}

// Puffy flat-vector Kurzgesagt cloud bank (aqua/mint/teal/indigo + sunlit gold rim)
function cloudBankSVG(side) {
  const isLeft = side === 'left';
  return `
  <svg class="intro-cloud-svg" viewBox="0 0 800 900" preserveAspectRatio="none" aria-hidden="true">
    <g transform="${isLeft ? '' : 'translate(800, 0) scale(-1, 1)'}">
      <!-- Deep navy-indigo outer atmospheric layer -->
      <circle cx="140" cy="140" r="245" fill="#102348"/>
      <circle cx="380" cy="90" r="215" fill="#183264"/>
      <circle cx="220" cy="430" r="265" fill="#132952"/>
      <circle cx="420" cy="520" r="235" fill="#1C3970"/>
      <circle cx="180" cy="760" r="255" fill="#0E2042"/>
      <circle cx="440" cy="820" r="225" fill="#183264"/>
      <!-- Mid bioluminescent teal-cyan Kurzgesagt cloud puffs -->
      <circle cx="90" cy="220" r="210" fill="#1896A0"/>
      <circle cx="330" cy="260" r="198" fill="#28AFC9"/>
      <circle cx="490" cy="360" r="178" fill="#1E9FB8"/>
      <circle cx="160" cy="560" r="222" fill="#28AFC9"/>
      <circle cx="390" cy="660" r="198" fill="#1896A0"/>
      <circle cx="540" cy="610" r="158" fill="#3BC7DE"/>
      <!-- Bright sunlit aqua/mint inner leading edge -->
      <circle cx="260" cy="170" r="146" fill="#4DC7EB"/>
      <circle cx="455" cy="255" r="136" fill="#8BF3FA"/>
      <circle cx="565" cy="430" r="146" fill="#4DC7EB"/>
      <circle cx="515" cy="510" r="122" fill="#8BF3FA"/>
      <circle cx="320" cy="740" r="150" fill="#4DC7EB"/>
      <circle cx="490" cy="770" r="126" fill="#8BF3FA"/>
      <!-- Warm Kurzgesagt solar-gold rim cloudlets -->
      <circle cx="622" cy="318" r="38" fill="#FFF7DC" opacity="0.82"/>
      <circle cx="656" cy="542" r="30" fill="#FFC857" opacity="0.72"/>
      <circle cx="598" cy="692" r="24" fill="#C4FFFF" opacity="0.78"/>
    </g>
  </svg>`;
}

// Vibrant swooping Kurzgesagt bird + colorful energy trail that sweeps across during the cloud-parting bridge
function swoopBirdSVG() {
  return `
  <svg class="intro-swoop-svg" viewBox="0 0 280 96" aria-hidden="true">
    <!-- Multi-era energy ribbon trail -->
    <path d="M4 54 Q88 34 170 46" stroke="#4DC7EB" stroke-width="6.5" stroke-linecap="round" fill="none" opacity="0.9"/>
    <path d="M18 65 Q98 48 174 56" stroke="#FFC857" stroke-width="4.8" stroke-linecap="round" fill="none" opacity="0.9"/>
    <path d="M36 42 Q108 26 172 38" stroke="#FF5E7E" stroke-width="4.2" stroke-linecap="round" fill="none" opacity="0.85"/>
    <circle cx="102" cy="34" r="3.8" fill="#FFF7DC"/>
    <circle cx="66" cy="58" r="3.0" fill="#8BF3FA"/>
    <circle cx="138" cy="63" r="2.8" fill="#FF85A1"/>
    <circle cx="48" cy="46" r="2.4" fill="#5FC47A"/>
    <!-- Expressive flat-vector flying Kurzgesagt bird -->
    <g transform="translate(198, 46) scale(1.5)">
      <path d="M-16 2 L-28 -5 L-23 3 L-27 10 L-14 7 Z" fill="#9B5CFF"/>
      <path d="M-15 0 C-14 -12 6 -14 14 -5 C18 0 15 9 6 11 C-4 13 -15 9 -15 0 Z" fill="#4DC7EB"/>
      <path d="M-11 6 C-4 12 9 11 13 3 C7 8 -4 9 -11 6 Z" fill="#1896A0" opacity="0.55"/>
      <polygon points="14,-4 25,-1 14,3" fill="#FFC857"/>
      <circle cx="7" cy="-4" r="3.5" fill="#FFFFFF"/>
      <circle cx="8" cy="-4" r="1.7" fill="#081D2C"/>
      <g class="intro-swoop-wing">
        <path d="M-4 -2 C-8 -18 5 -22 10 -4 Z" fill="#FFF7DC"/>
      </g>
    </g>
  </svg>`;
}

// High-FPS 3D radial warp starfield & expanding Kurzgesagt portal shockwaves on HTML5 Canvas
function createIntroWarpCanvas(canvas) {
  if (!canvas) return { setDive: () => {}, destroy: () => {} };
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let lastMs = 0;
  let elapsed = 0;
  let diveStart = null;
  let diveFast = false;
  let destroyed = false;

  const palette = ['#F1F8FF', '#4DC7EB', '#FFC857', '#FF5E7E', '#9B5CFF', '#5FC47A'];
  const stars = Array.from({ length: 150 }, (_, i) => ({
    x: (Math.random() - 0.5) * 1800,
    y: (Math.random() - 0.5) * 1800,
    z: 80 + Math.random() * 1400,
    color: palette[i % palette.length],
    size: 1.2 + Math.random() * 2.2,
    phase: Math.random() * Math.PI * 2
  }));

  const shockwaves = [
    { delay: 0.0, color: '#4DC7EB', width: 5 },
    { delay: 0.14, color: '#FFC857', width: 4 },
    { delay: 0.28, color: '#FF5E7E', width: 3.5 }
  ];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(nowMs) {
    if (destroyed) return;
    rafId = requestAnimationFrame(frame);
    if (document.hidden) {
      lastMs = nowMs;
      return;
    }
    if (!lastMs) lastMs = nowMs;
    const dt = Math.min((nowMs - lastMs) / 1000, 0.05);
    lastMs = nowMs;
    elapsed += dt;

    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.46;
    const fov = Math.min(w, h) * 0.72;

    let warpT = 0;
    if (diveStart !== null) {
      const diveElapsed = elapsed - diveStart;
      const dur = diveFast ? 0.52 : 1.05;
      warpT = Math.min(1, Math.max(0, diveElapsed / dur));
    }

    // Smooth quintic ramp into hyper-warp speed
    const speed = 38 + Math.pow(warpT, 2.2) * (diveFast ? 2800 : 2100);
    const streakScale = 0.012 + warpT * (diveFast ? 0.14 : 0.11);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const prevZ = s.z;
      s.z -= speed * dt;
      if (s.z <= 12) {
        s.x = (Math.random() - 0.5) * 1800;
        s.y = (Math.random() - 0.5) * 1800;
        s.z = 1350 + Math.random() * 250;
        continue;
      }

      const sx = cx + (s.x / s.z) * fov;
      const sy = cy + (s.y / s.z) * fov;
      if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) continue;

      const depthAlpha = Math.min(1, (1450 - s.z) / 520);
      const twinkle = 0.65 + 0.35 * Math.sin(elapsed * 2.6 + s.phase);
      const radius = Math.max(0.7, (1 - s.z / 1500) * s.size * (1 + warpT * 0.7));

      if (warpT > 0.04) {
        const tailZ = Math.min(1550, prevZ + speed * streakScale);
        const tx = cx + (s.x / tailZ) * fov;
        const ty = cy + (s.y / tailZ) * fov;
        const grad = ctx.createLinearGradient(sx, sy, tx, ty);
        grad.addColorStop(0, '#FFF7DC');
        grad.addColorStop(0.35, s.color);
        grad.addColorStop(1, 'rgba(8, 29, 44, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = radius * 1.35;
        ctx.lineCap = 'round';
        ctx.globalAlpha = depthAlpha * (0.45 + warpT * 0.55);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      } else {
        ctx.globalAlpha = depthAlpha * twinkle * Math.min(1, elapsed * 1.4);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Expanding Kurzgesagt portal shockwave rings during dive
    if (diveStart !== null) {
      const diveElapsed = elapsed - diveStart;
      const maxR = Math.hypot(w, h) * 0.72;
      for (let i = 0; i < shockwaves.length; i++) {
        const sw = shockwaves[i];
        const t = (diveElapsed - sw.delay * (diveFast ? 0.5 : 1)) / (diveFast ? 0.55 : 0.95);
        if (t <= 0 || t >= 1) continue;
        const eased = 1 - Math.pow(1 - t, 3);
        const r = 60 + eased * maxR;
        ctx.globalAlpha = (1 - t) * 0.55;
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = sw.width * (1 - t * 0.65);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  resize();
  window.addEventListener('resize', resize);
  rafId = requestAnimationFrame(frame);

  return {
    setDive(fast = false) {
      if (diveStart === null) {
        diveStart = elapsed;
        diveFast = fast;
      }
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}

export function playIntro({ onReveal, onDone } = {}) {
  const root = document.getElementById('intro');
  const body = document.body;

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!root || reduced) {
    body.classList.remove('intro-active', 'intro-reveal');
    if (root) root.remove();
    if (onReveal) onReveal();
    if (onDone) onDone();
    return;
  }

  const spectrumHTML = ERA_SPECTRUM
    .map((c, idx) => `<span class="intro-spectrum-seg" style="--si:${idx};background:${c}"></span>`)
    .join('');

  root.innerHTML = `
    <div class="intro-bg"></div>
    <canvas class="intro-warp-canvas" aria-hidden="true"></canvas>
    <div class="intro-flash" aria-hidden="true"></div>
    <div class="intro-stage">
      <div class="intro-globe-wrap">
        ${globeSVG()}
        <canvas class="intro-webgl-globe" aria-hidden="true"></canvas>
      </div>
      <div class="intro-wordmark">
        <div class="intro-deep-counter" id="intro-deep-counter" aria-hidden="true">13,800,000,000 BCE</div>
        <div class="intro-mask"><div class="intro-title">the history of <em>life</em></div></div>
        <div class="intro-mask"><div class="intro-tagline">13.8 billion years of curiosity</div></div>
        <div class="intro-spectrum" aria-hidden="true">${spectrumHTML}</div>
        <div class="intro-hint" aria-hidden="true">Move cursor to orbit &middot; Click anywhere to enter</div>
      </div>
    </div>
    <!-- Kurzgesagt Expanding Portal Iris Ring bridging orbital plunge into cinema title-lock -->
    <div class="intro-portal-ring" aria-hidden="true"></div>
    <!-- GTA 6 x IMAX Cinema Aperture & Anamorphic Title-Lock Reveal (Zero cartoon clouds/birds!) -->
    <div class="intro-gta-aperture" aria-hidden="true">
      <div class="gta-shutter gta-shutter-top"></div>
      <div class="gta-shutter gta-shutter-bot"></div>
      <div class="gta-anamorphic-flare"></div>
      <div class="gta-title-lock">
        <span class="gta-kicker">CHAPTER I &middot; 1,500,000 BCE</span>
        <strong class="gta-headline">THE HISTORY OF <em>LIFE</em></strong>
        <span class="gta-sub">DAWN OF FIRE &amp; STONE</span>
      </div>
    </div>
    <button class="intro-skip" type="button" aria-label="Enter the Panorama"><span>ENTER</span></button>
  `;

  const warpCanvas = createIntroWarpCanvas(root.querySelector('.intro-warp-canvas'));
  const webglCanvas = root.querySelector('.intro-webgl-globe');
  const webglGlobe = createWebGLGlobe(webglCanvas);
  if (webglCanvas && webglCanvas.width > 0) {
    const svgGlobe = root.querySelector('.intro-globe');
    if (svgGlobe) svgGlobe.style.opacity = '0';
  }
  const stageEl = root.querySelector('.intro-stage');
  const deepCounterEl = root.querySelector('#intro-deep-counter');
  const introStartMs = performance.now();
  const DEEP_MILESTONES = [
    '13,800,000,000 BCE · BIG BANG',
    '4,540,000,000 BCE · EARTH FORMS',
    '3,800,000,000 BCE · FIRST LIFE',
    '540,000,000 BCE · CAMBRIAN BLOOM',
    '66,000,000 BCE · ASTEROID IMPACT',
    '1,500,000 BCE · CONTROL OF FIRE'
  ];

  // Subtle damped 3D pointer parallax on the Kurzgesagt globe before dive
  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;
  let tiltRaf = null;
  let diving = false;

  const onPointerMove = (e) => {
    if (diving) return;
    targetX = ((e.clientX / window.innerWidth) - 0.5) * 2;
    targetY = ((e.clientY / window.innerHeight) - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function updateTilt() {
    if (diving) return;
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    if (stageEl) {
      stageEl.style.setProperty('--ix', `${(curX * 14).toFixed(2)}px`);
      stageEl.style.setProperty('--iy', `${(curY * 10).toFixed(2)}px`);
      stageEl.style.setProperty('--irx', `${(-curY * 5).toFixed(2)}deg`);
      stageEl.style.setProperty('--iry', `${(curX * 6).toFixed(2)}deg`);
    }
    webglGlobe.setTilt(curX, curY);
    if (deepCounterEl) {
      const p = Math.min(1, (performance.now() - introStartMs) / 5100);
      const stepIdx = Math.min(DEEP_MILESTONES.length - 1, Math.floor(p * DEEP_MILESTONES.length));
      deepCounterEl.textContent = DEEP_MILESTONES[stepIdx];
    }
    tiltRaf = requestAnimationFrame(updateTilt);
  }
  tiltRaf = requestAnimationFrame(updateTilt);

  const timers = [];
  const at = (sec, fn) => timers.push(setTimeout(fn, sec * 1000));

  const finish = () => {
    timers.forEach(clearTimeout);
    if (tiltRaf) cancelAnimationFrame(tiltRaf);
    window.removeEventListener('pointermove', onPointerMove);
    warpCanvas.destroy();
    webglGlobe.destroy();
    body.classList.remove('intro-active', 'intro-reveal');
    if (root) root.remove();
    if (onDone) onDone();
  };

  requestAnimationFrame(() => {
    root.classList.add('is-in');
  });

  function dive(fast = false) {
    if (diving) return;
    diving = true;
    timers.forEach(clearTimeout);
    if (tiltRaf) cancelAnimationFrame(tiltRaf);
    window.removeEventListener('pointermove', onPointerMove);

    warpCanvas.setDive(fast);
    webglGlobe.setDive();
    root.classList.add('is-out', 'is-dive');
    if (fast) root.classList.add('is-fast');

    // GTA 6 x IMAX 3-beat orbital plunge -> extended anamorphic title lock -> slow aperture reveal:
    const titleLockMs = fast ? 180 : 520;
    const partMs = fast ? 1350 : 3150;
    const fadeOutMs = fast ? 1900 : 3900;
    const endMs = fast ? 2400 : 4600;

    timers.push(setTimeout(() => {
      root.classList.add('is-gta-lock');
    }, titleLockMs));

    timers.push(setTimeout(() => {
      root.classList.add('is-parting');
      body.classList.add('intro-reveal');
      if (onReveal) onReveal();
    }, partMs));

    timers.push(setTimeout(() => {
      root.classList.add('is-fadeout');
    }, fadeOutMs));

    timers.push(setTimeout(finish, endMs));
  }

  at(0.95, () => root.classList.add('is-text'));
  at(5.45, () => root.classList.add('is-out'));
  at(5.80, () => dive(false));

  const skip = () => dive(true);
  root.addEventListener('click', skip);
  window.addEventListener('keydown', function onKey(e) {
    if (!document.getElementById('intro')) {
      window.removeEventListener('keydown', onKey);
      return;
    }
    if (['Escape', 'Enter', ' ', 'Spacebar'].includes(e.key)) {
      e.preventDefault();
      skip();
    }
  });
}
