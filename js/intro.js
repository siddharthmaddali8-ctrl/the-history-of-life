// Kurzgesagt-style opening sequence → atmospheric cloud-dive → seamless reveal into the timeline.
//
// Continuous choreography (zero pause, zero hard cut):
//   0.0s  deep space starfield twinkles in
//   0.3s  concentric atmospheric rings pop out + flat-vector spinning Earth + orbiting bird
//   1.3s  lowercase wordmark + tagline rise in
//   3.3s  wordmark lifts out; camera dives smoothly toward Earth (stars streak outward)
//   3.8s  FILLER BRIDGE: puffy Kurzgesagt aqua/indigo cloud banks rush in + glowing era-ribbon
//         sweeps across + a vibrant Kurzgesagt bird swoops across the viewport
//   4.4s  SEAMLESS HANDOFF: the space backdrop dissolves *behind* the clouds as the left & right
//         cloud curtains part wide open, directly revealing the live timeline settling into place
//   5.8s  clouds finish clearing the screen edges; intro cleans up seamlessly
//
// Skippable anytime via click, Skip button, or Esc / Enter / Space.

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

function pills(list, offset, fill, extra = '') {
  return list
    .map(([x, y, w, h]) => `<rect x="${x + offset}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${extra}/>`)
    .join('');
}

function globeSVG() {
  const land = pills(CONTINENTS, 0, '#4ADE80') + pills(CONTINENTS, W, '#4ADE80');
  const hiList = CONTINENTS.map(([x, y, w, h]) => [x + 5, y + 3, Math.max(8, w * 0.45), Math.max(3, h * 0.3)]);
  const landHi = pills(hiList, 0, '#A7F3C0', 'opacity="0.5"') + pills(hiList, W, '#A7F3C0', 'opacity="0.5"');
  const cloud = pills(CLOUDS, 0, '#E0F7FF') + pills(CLOUDS, W, '#E0F7FF');
  const birdPath = `
    <g class="intro-bird-body">
      <path d="M-9 1 C-9 -7 3 -9 8 -3 C11 0 9 6 3 7 C-3 8 -9 6 -9 1 Z" fill="#FF4D79"/>
      <path d="M8 -3 L14 -1 L8 1 Z" fill="#FFB800"/>
      <circle cx="4" cy="-2.6" r="1.6" fill="#FFFFFF"/><circle cx="4.5" cy="-2.6" r="0.8" fill="#071021"/>
      <path d="M-9 0 L-15 -3 L-14 3 Z" fill="#9B5CFF"/>
      <g class="intro-bird-wing"><path d="M-4 -1 C-6 -12 2 -14 4 -2 Z" fill="#FFE066"/></g>
    </g>`;

  return `
  <svg class="intro-svg" viewBox="0 0 400 400" aria-hidden="true">
    <defs>
      <clipPath id="intro-globe-clip"><circle cx="200" cy="200" r="100"/></clipPath>
      <radialGradient id="intro-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#2B5BD7" stop-opacity="0.55"/>
        <stop offset="100%" stop-color="#2B5BD7" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g class="intro-rings">
      <circle class="intro-ring" style="--i:3" cx="200" cy="200" r="196" fill="#060E2A"/>
      <circle class="intro-ring" style="--i:2" cx="200" cy="200" r="166" fill="#09153B"/>
      <circle class="intro-ring" style="--i:1" cx="200" cy="200" r="138" fill="#0D2054"/>
      <circle class="intro-ring" style="--i:0" cx="200" cy="200" r="116" fill="#15327A"/>
    </g>
    <circle cx="200" cy="200" r="150" fill="url(#intro-glow)" class="intro-glow"/>
    <g class="intro-globe">
      <g clip-path="url(#intro-globe-clip)">
        <circle cx="200" cy="200" r="100" fill="#1A73E8"/>
        <g class="intro-land">${land}${landHi}</g>
        <g class="intro-clouds">${cloud}</g>
        <rect x="200" y="96" width="106" height="208" fill="#061A4F" opacity="0.42"/>
        <path d="M118 150 A100 100 0 0 1 200 100" stroke="#9CC6FF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.35"/>
      </g>
      <circle cx="200" cy="200" r="100" fill="none" stroke="#5B8CFF" stroke-width="2" opacity="0.4"/>
    </g>
    <g transform="translate(200, 200)">
      <g class="intro-orbit">
        <g transform="translate(0, -128)">
          <g class="intro-bird">${birdPath}</g>
        </g>
      </g>
    </g>
  </svg>`;
}

// Puffy flat-vector Kurzgesagt cloud bank (aqua/mint/teal/indigo) that rushes in and parts
// wide open to reveal the live timeline underneath with zero cut!
function cloudBankSVG(side) {
  const isLeft = side === 'left';
  return `
  <svg class="intro-cloud-svg" viewBox="0 0 800 900" preserveAspectRatio="none" aria-hidden="true">
    <g transform="${isLeft ? '' : 'translate(800, 0) scale(-1, 1)'}">
      <!-- Deep indigo outer storm layer -->
      <circle cx="140" cy="140" r="240" fill="#1B2852"/>
      <circle cx="380" cy="90" r="210" fill="#233366"/>
      <circle cx="220" cy="430" r="260" fill="#1E2C59"/>
      <circle cx="420" cy="520" r="230" fill="#263870"/>
      <circle cx="180" cy="760" r="250" fill="#1A264D"/>
      <circle cx="440" cy="820" r="220" fill="#233366"/>
      <!-- Mid cyan-teal Kurzgesagt cloud puffs -->
      <circle cx="90" cy="220" r="210" fill="#269CB8"/>
      <circle cx="330" cy="260" r="195" fill="#2FAAC6"/>
      <circle cx="490" cy="360" r="175" fill="#269CB8"/>
      <circle cx="160" cy="560" r="220" fill="#2FAAC6"/>
      <circle cx="390" cy="660" r="195" fill="#269CB8"/>
      <circle cx="540" cy="610" r="155" fill="#3BC2D6"/>
      <!-- Bright sunlit aqua/mint inner leading edge -->
      <circle cx="260" cy="170" r="145" fill="#45D1D9"/>
      <circle cx="455" cy="255" r="135" fill="#7EF2F2"/>
      <circle cx="565" cy="430" r="145" fill="#45D1D9"/>
      <circle cx="515" cy="510" r="120" fill="#7EF2F2"/>
      <circle cx="320" cy="740" r="150" fill="#45D1D9"/>
      <circle cx="490" cy="770" r="125" fill="#7EF2F2"/>
      <!-- Subtle pastel cloudlet highlights -->
      <circle cx="620" cy="320" r="36" fill="#C4FFFF" opacity="0.75"/>
      <circle cx="655" cy="545" r="28" fill="#C4FFFF" opacity="0.7"/>
    </g>
  </svg>`;
}

// Vibrant swooping Kurzgesagt bird + colorful energy trail that sweeps across during the cloud-parting bridge
function swoopBirdSVG() {
  return `
  <svg class="intro-swoop-svg" viewBox="0 0 260 90" aria-hidden="true">
    <!-- Rainbow timeline energy ribbon trail -->
    <path d="M6 52 Q82 34 156 46" stroke="#00F5D4" stroke-width="6" stroke-linecap="round" fill="none" opacity="0.85"/>
    <path d="M22 62 Q94 46 160 54" stroke="#FFB800" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.85"/>
    <path d="M40 42 Q104 28 158 38" stroke="#FF4D79" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.8"/>
    <circle cx="96" cy="34" r="3.5" fill="#FFE066"/>
    <circle cx="66" cy="56" r="2.8" fill="#7EF2F2"/>
    <circle cx="132" cy="60" r="2.6" fill="#FF85A1"/>
    <!-- Expressive flat-vector flying Kurzgesagt bird -->
    <g transform="translate(184, 44) scale(1.45)">
      <path d="M-16 2 L-28 -5 L-23 3 L-27 10 L-14 7 Z" fill="#9B5CFF"/>
      <path d="M-15 0 C-14 -12 6 -14 14 -5 C18 0 15 9 6 11 C-4 13 -15 9 -15 0 Z" fill="#00E5B8"/>
      <path d="M-11 6 C-4 12 9 11 13 3 C7 8 -4 9 -11 6 Z" fill="#009E7E" opacity="0.5"/>
      <polygon points="14,-4 25,-1 14,3" fill="#FFB800"/>
      <circle cx="7" cy="-4" r="3.5" fill="#FFFFFF"/>
      <circle cx="8" cy="-4" r="1.7" fill="#071021"/>
      <g class="intro-swoop-wing">
        <path d="M-4 -2 C-8 -18 5 -22 10 -4 Z" fill="#FFE066"/>
      </g>
    </g>
  </svg>`;
}

function starsHTML(n = 75) {
  const palette = ['#334D8C', '#5B7CFA', '#CBD5E1', '#FFFFFF', '#8EA6FF'];
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const s = 1.5 + Math.random() * 3.5;
    const c = palette[i % palette.length];
    const d = (Math.random() * 1.1).toFixed(2);
    const tw = (2 + Math.random() * 3).toFixed(2);
    out += `<span class="intro-star" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;background:${c};--d:${d}s;--tw:${tw}s;--sx:${(x - 50).toFixed(1)};--sy:${(y - 50).toFixed(1)}"></span>`;
  }
  return out;
}

export function playIntro({ onReveal, onDone } = {}) {
  const root = document.getElementById('intro');
  const body = document.body;
  const finish = () => {
    body.classList.remove('intro-active', 'intro-reveal');
    if (root) root.remove();
    if (onDone) onDone();
  };

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!root || reduced) {
    if (onReveal) onReveal();
    finish();
    return;
  }

  root.innerHTML = `
    <div class="intro-bg"></div>
    <div class="intro-stars">${starsHTML()}</div>
    <div class="intro-stage">
      ${globeSVG()}
      <div class="intro-wordmark">
        <div class="intro-title">the history of life</div>
        <div class="intro-tagline">1.5 million years in a nutshell</div>
      </div>
    </div>
    <!-- Atmospheric cloud-dive filler layer: rushes in from space, then parts wide open over the live timeline -->
    <div class="intro-clouds-layer" aria-hidden="true">
      <div class="intro-cloud-bank intro-cloud-left">${cloudBankSVG('left')}</div>
      <div class="intro-cloud-bank intro-cloud-right">${cloudBankSVG('right')}</div>
      <div class="intro-swoop-actor">${swoopBirdSVG()}</div>
    </div>
    <button class="intro-skip" type="button" aria-label="Skip intro">Skip intro &#9193;</button>
  `;

  const timers = [];
  const at = (sec, fn) => timers.push(setTimeout(fn, sec * 1000));
  let diving = false;

  requestAnimationFrame(() => {
    root.classList.add('is-in');
  });

  function dive(fast = false) {
    if (diving) return;
    diving = true;
    timers.forEach(clearTimeout);
    root.classList.add('is-out', 'is-dive');
    if (fast) root.classList.add('is-fast');

    // Continuous 3-beat atmospheric fly-through with ZERO pause:
    // 1) Clouds rush in while camera dives into Earth
    const cloudInMs = fast ? 140 : 420;
    const partMs = fast ? 460 : 1020;
    const endMs = fast ? 1150 : 2250;

    setTimeout(() => {
      root.classList.add('is-clouds-in');
    }, cloudInMs);

    // 2) Space backdrop dissolves *behind* the clouds as the cloud banks part open over the live timeline!
    setTimeout(() => {
      root.classList.add('is-parting');
      body.classList.add('intro-reveal');
      if (onReveal) onReveal();
    }, partMs);

    // 3) Clean up once cloud curtains have swept completely off-screen
    setTimeout(finish, endMs);
  }

  at(1.3, () => root.classList.add('is-text'));
  at(3.3, () => root.classList.add('is-out'));
  at(3.55, () => dive(false));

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
