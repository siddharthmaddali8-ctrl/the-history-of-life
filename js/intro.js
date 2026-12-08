// Kurzgesagt-style opening sequence → dives into the timeline.
//
// Beats (seconds):
//   0.0  deep-space navy, stars twinkle in
//   0.3  concentric atmosphere halos pop out from the centre
//   0.5  flat-vector globe springs in; pill continents & clouds scroll inside a circular
//        clip while the lit/shade split stays fixed (the classic flat "rotating" globe)
//   1.2  a little bird starts orbiting the planet
//   1.5  lowercase wordmark + tagline rise in
//   4.0  wordmark fades, 4.3 camera dives into the globe (stars streak outward)
//   5.1  globe dissolves into the timeline, which zooms/settles into place
// Skippable with the button, a click, or Esc / Enter / Space.

const W = 300; // continent tile width (two tiles side by side for a seamless loop)

const CONTINENTS = [
  // x, y, w, h  (globe centred at 200,200, radius 100)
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
        <!-- fixed terminator: lit left hemisphere, shaded right -->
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

function starsHTML(n = 70) {
  const palette = ['#334D8C', '#5B7CFA', '#CBD5E1', '#FFFFFF', '#8EA6FF'];
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const s = 1.5 + Math.random() * 3.5;
    const c = palette[i % palette.length];
    const d = (Math.random() * 1.2).toFixed(2);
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
    <div class="intro-stars">${starsHTML()}</div>
    <div class="intro-stage">
      ${globeSVG()}
      <div class="intro-wordmark">
        <div class="intro-title">the history of life</div>
        <div class="intro-tagline">1.5 million years in a nutshell</div>
      </div>
    </div>
    <button class="intro-skip" type="button" aria-label="Skip intro">Skip intro &#9193;</button>
  `;

  const timers = [];
  const at = (sec, fn) => timers.push(setTimeout(fn, sec * 1000));
  let diving = false;

  // Force a frame so the initial (hidden) styles apply before animating in.
  requestAnimationFrame(() => {
    root.classList.add('is-in');
  });

  function dive(fast = false) {
    if (diving) return;
    diving = true;
    timers.forEach(clearTimeout);
    root.classList.add('is-out', 'is-dive');
    if (fast) root.classList.add('is-fast');
    const t = fast ? 0.45 : 0.85;
    setTimeout(() => {
      root.classList.add('is-reveal');
      body.classList.add('intro-reveal');
      if (onReveal) onReveal();
    }, t * 1000);
    setTimeout(finish, (t + 0.9) * 1000);
  }

  at(1.5, () => root.classList.add('is-text'));
  at(4.0, () => root.classList.add('is-out'));
  at(4.3, () => dive(false));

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
