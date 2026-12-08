// Shared Kurzgesagt Flat-Vector Panoramic Primitives (v2.2)
// CRITICAL: Every CSS animation class (kz-bob, kz-sway, kz-tilt, kz-spin-slow)
// is placed on an INNER <g> so it NEVER overrides the outer SVG transform="translate(x, y)"!
import { BIRD_SPECIES, renderBirdSpecies } from './birds.js';

let birdIndexCounter = 0;

export function seeded(seed, mod = 100) {
  return Math.abs((seed * 2654435761) >>> 0) % mod;
}

// Soft radial-gradient glow halo (replaces hard-edged flat circles!)
export function kzGlow(uid, cx, cy, r, color, opacity = 0.28) {
  const gid = `${uid}-g-${Math.round(cx)}-${Math.round(cy)}-${Math.round(r)}`;
  return `
    <defs>
      <radialGradient id="${gid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${color}" stop-opacity="${opacity}"/>
        <stop offset="55%" stop-color="${color}" stop-opacity="${(opacity * 0.4).toFixed(2)}"/>
        <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle class="kz-pulse-soft" cx="${cx}" cy="${cy}" r="${r}" fill="url(#${gid})"/>
  `;
}

export function kzSparkles(seed, c1, c2) {
  const pts = [
    [46, 56, 3.0], [96, 36, 2.2], [174, 28, 3.2], [244, 42, 2.4],
    [296, 64, 2.8], [128, 72, 1.9], [218, 66, 2.1]
  ];
  return pts.map(([x, y, r], i) => {
    const ox = x + ((seeded(seed + i * 7, 24)) - 12);
    const oy = y + ((seeded(seed + i * 13, 18)) - 9);
    const col = i % 2 === 0 ? c1 : c2;
    const delay = ((i * 0.37) % 2.4).toFixed(2);
    if (i % 3 === 0) {
      return `<path class="kz-twinkle" style="animation-delay:${delay}s" d="M${ox} ${oy - r * 1.8} Q${ox} ${oy} ${ox + r * 1.8} ${oy} Q${ox} ${oy} ${ox} ${oy + r * 1.8} Q${ox} ${oy} ${ox - r * 1.8} ${oy} Q${ox} ${oy} ${ox} ${oy - r * 1.8} Z" fill="${col}" opacity="0.9"/>`;
    }
    return `<circle class="kz-twinkle" style="animation-delay:${delay}s" cx="${ox}" cy="${oy}" r="${r}" fill="${col}" opacity="0.8"/>`;
  }).join('');
}

export function kzCloud(x, y, scale = 1, color = '#6BF0FF', opacity = 0.2) {
  return `
    <g transform="translate(${x}, ${y}) scale(${scale})" opacity="${opacity}">
      <g class="kz-sway">
        <rect x="-34" y="-8" width="68" height="18" rx="9" fill="${color}"/>
        <circle cx="-16" cy="-10" r="13" fill="${color}"/>
        <circle cx="4" cy="-15" r="17" fill="${color}"/>
        <circle cx="22" cy="-7" r="11" fill="${color}"/>
      </g>
    </g>
  `;
}

export function kzTree(x, y, scale = 1, trunk = '#6B3423', leaf1 = '#00E07A', leaf2 = '#00A878', type = 'round') {
  let inner = '';
  if (type === 'pine') {
    inner = `
      <rect x="-3.5" y="-14" width="7" height="18" rx="3" fill="${trunk}"/>
      <polygon points="0,-62 -22,-22 22,-22" fill="${leaf2}"/>
      <polygon points="0,-62 0,-22 22,-22" fill="${leaf1}" opacity="0.65"/>
      <polygon points="0,-78 -16,-42 16,-42" fill="${leaf1}"/>
      <polygon points="0,-90 -10,-62 10,-62" fill="#7CFF6B" opacity="0.85"/>
    `;
  } else if (type === 'palm') {
    inner = `
      <path d="M-3 4 Q-8 -24 2 -52 L8 -50 Q0 -22 4 4 Z" fill="${trunk}"/>
      <path d="M4 -50 Q-18 -64 -34 -46 Q-14 -50 4 -46 Z" fill="${leaf2}"/>
      <path d="M4 -50 Q-14 -76 2 -74 Q4 -60 6 -48 Z" fill="${leaf1}"/>
      <path d="M6 -50 Q26 -68 38 -48 Q20 -50 6 -46 Z" fill="${leaf1}"/>
      <path d="M6 -48 Q22 -50 28 -30 Q14 -38 4 -44 Z" fill="${leaf2}"/>
    `;
  } else if (type === 'cyber') {
    inner = `
      <rect x="-3" y="-34" width="6" height="36" rx="3" fill="${trunk}"/>
      <circle cx="0" cy="-46" r="18" fill="${leaf2}" opacity="0.85"/>
      <circle cx="-11" cy="-38" r="12" fill="${leaf1}" opacity="0.9"/>
      <circle cx="12" cy="-40" r="11" fill="${leaf1}"/>
      <circle class="kz-twinkle" cx="-6" cy="-46" r="3" fill="#FFF"/>
      <circle class="kz-twinkle" style="animation-delay:0.6s" cx="7" cy="-38" r="2.5" fill="#FFF"/>
    `;
  } else {
    inner = `
      <rect x="-4" y="-26" width="8" height="30" rx="4" fill="${trunk}"/>
      <circle cx="-14" cy="-34" r="15" fill="${leaf2}"/>
      <circle cx="14" cy="-32" r="14" fill="${leaf2}"/>
      <circle cx="0" cy="-46" r="20" fill="${leaf1}"/>
      <circle cx="-6" cy="-50" r="9" fill="#B7FF9E" opacity="0.35"/>
    `;
  }
  return `
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <g class="kz-sway">${inner}</g>
    </g>
  `;
}

const FLYING_SPECIES = new Set(['flapping', 'owl']);

export function kzBird(x, y, scale = 0.85, bodyColor = '#00D4E6', wingColor = '#3A86FF', beakColor = '#FFB800', flip = false, prop = 'none', species = null, motion = 'auto') {
  const dir = flip ? -1 : 1;
  const idx = birdIndexCounter++;
  const chosenSpecies = species || BIRD_SPECIES[idx % BIRD_SPECIES.length];
  const inner = renderBirdSpecies(chosenSpecies, bodyColor, wingColor, beakColor, prop);

  let motionClass = 'kz-bird-walk-a';
  if (motion !== 'auto') {
    motionClass = motion;
  } else if (FLYING_SPECIES.has(chosenSpecies) || y < 145) {
    const flyModes = ['kz-bird-fly-a', 'kz-bird-fly-b', 'kz-bird-swoop'];
    motionClass = flyModes[idx % flyModes.length];
  } else if (y < 192) {
    // Perched on rooftops / elevated ledges: tighter playful pacing & hopping so they stay on the ledge
    const perchModes = ['kz-bird-perch-a', 'kz-bird-perch-b'];
    motionClass = perchModes[idx % perchModes.length];
  } else {
    // Ground roaming: lively walking & hopping back and forth across their diorama
    const walkModes = ['kz-bird-walk-a', 'kz-bird-hop-a', 'kz-bird-walk-b', 'kz-bird-hop-b'];
    motionClass = walkModes[idx % walkModes.length];
  }

  const delay = -((idx * 1.43) % 8.4).toFixed(2);

  return `
    <g transform="translate(${x}, ${y}) scale(${(scale * dir).toFixed(2)}, ${scale})">
      <g class="kz-bird-actor ${motionClass}" style="animation-delay:${delay}s">
        ${inner}
      </g>
    </g>
  `;
}

export function seamlessGround(uid, c1, c2, style = 'hills', seed = 1) {
  const s = seeded(seed, 30);
  const maskId = `${uid}-edge-fade`;
  const fadeDefs = `
    <defs>
      <linearGradient id="${maskId}-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000"/>
        <stop offset="15%" stop-color="#FFFFFF"/>
        <stop offset="85%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#000000"/>
      </linearGradient>
      <mask id="${maskId}">
        <rect x="0" y="170" width="340" height="95" fill="url(#${maskId}-grad)"/>
      </mask>
    </defs>
  `;

  let shapes = '';
  if (style === 'ocean') {
    shapes = `
      <path d="M0 260 C38 232 76 232 114 242 C156 252 198 228 242 238 C282 248 312 244 340 260 Z" fill="${c2}" opacity="0.65"/>
      <path d="M0 260 C46 242 92 238 140 248 C188 256 238 238 286 246 C312 250 326 254 340 260 Z" fill="${c1}" opacity="0.92"/>
      <path d="M52 248 Q78 242 104 248" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M214 248 Q244 242 274 248" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.4"/>
    `;
  } else if (style === 'desert') {
    const peak = 218 + (s % 12);
    shapes = `
      <path d="M0 260 C48 ${peak} 112 224 172 236 C232 248 286 ${peak + 4} 340 260 Z" fill="${c2}" opacity="0.62"/>
      <path d="M0 260 C64 236 132 234 196 244 C252 252 298 242 340 260 Z" fill="${c1}" opacity="0.92"/>
    `;
  } else if (style === 'volcanic') {
    shapes = `
      <path d="M0 260 L42 236 L86 242 L144 222 L204 238 L264 226 L306 242 L340 260 Z" fill="#2A1636" opacity="0.9"/>
      <path d="M0 260 C68 238 142 238 212 246 C268 252 308 246 340 260 Z" fill="${c2}" opacity="0.85"/>
      <path d="M74 252 Q146 244 218 254" stroke="${c1}" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.8"/>
    `;
  } else if (style === 'city') {
    shapes = `
      <g opacity="0.52" fill="#182F5E">
        <rect x="34" y="214" width="22" height="46" rx="2"/>
        <rect x="62" y="200" width="26" height="60" rx="2"/>
        <rect x="252" y="204" width="24" height="56" rx="2"/>
        <rect x="282" y="218" width="20" height="42" rx="2"/>
      </g>
      <path d="M0 260 C66 238 136 238 198 244 C256 250 300 244 340 260 Z" fill="${c2}" opacity="0.85"/>
      <path d="M18 260 Q170 244 322 260 Z" fill="${c1}" opacity="0.45"/>
    `;
  } else if (style === 'cosmic') {
    shapes = `
      <path d="M0 260 C66 226 134 232 192 240 C252 248 296 236 340 260 Z" fill="#172A54" opacity="0.82"/>
      <path d="M0 260 C82 240 168 240 248 248 C294 252 320 254 340 260 Z" fill="${c2}" opacity="0.65"/>
      <ellipse cx="170" cy="256" rx="126" ry="8" fill="${c1}" opacity="0.28"/>
    `;
  } else {
    const h1 = 220 + (s % 12);
    const h2 = 224 + ((s * 3) % 10);
    shapes = `
      <path d="M0 260 C54 ${h1} 118 228 176 238 C236 248 286 ${h2} 340 260 Z" fill="${c2}" opacity="0.58"/>
      <path d="M0 260 C72 234 146 236 210 244 C264 250 304 244 340 260 Z" fill="${c1}" opacity="0.9"/>
      <circle cx="62" cy="250" r="8" fill="${c2}" opacity="0.7"/>
      <circle cx="74" cy="253" r="6" fill="${c1}"/>
      <circle cx="272" cy="250" r="9" fill="${c2}" opacity="0.7"/>
      <circle cx="284" cy="253" r="6" fill="${c1}"/>
    `;
  }

  return `${fadeDefs}<g mask="url(#${maskId})">${shapes}</g>`;
}

export function kzMountainRange(x, y, cBack = '#1C3564', cFront = '#274885', snow = '#B8EEFF') {
  return `
    <g transform="translate(${x}, ${y})">
      <polygon points="0,70 52,0 104,70" fill="${cBack}"/>
      <polygon points="52,0 64,18 52,14 40,18" fill="${snow}" opacity="0.8"/>
      <polygon points="58,70 118,12 178,70" fill="${cFront}"/>
      <polygon points="118,12 132,30 118,24 104,30" fill="${snow}" opacity="0.85"/>
    </g>
  `;
}
