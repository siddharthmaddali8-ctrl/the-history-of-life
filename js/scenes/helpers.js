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

export function kzCloud(x, y, scale = 1, color = '#6BF0FF', opacity = 0.22) {
  return `
    <g transform="translate(${x}, ${y}) scale(${scale})" opacity="${opacity}">
      <g class="kz-sway">
        <rect x="-34" y="-8" width="68" height="18" rx="9" fill="${color}"/>
        <circle cx="-16" cy="-10" r="13" fill="${color}"/>
        <circle cx="4" cy="-15" r="17" fill="${color}"/>
        <circle cx="22" cy="-7" r="11" fill="${color}"/>
        <!-- Subtle shaded underside & crisp top rim -->
        <rect x="-31" y="2" width="62" height="8" rx="4" fill="#071021" opacity="0.22"/>
        <path d="M-20 -18 Q4 -30 22 -14" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.35"/>
      </g>
    </g>
  `;
}

export function kzTree(x, y, scale = 1, trunk = '#6B3423', leaf1 = '#00E07A', leaf2 = '#00A878', type = 'round') {
  let inner = '';
  if (type === 'pine') {
    inner = `
      <ellipse cx="0" cy="4" rx="16" ry="3.8" fill="#071021" opacity="0.3"/>
      <rect x="-3.5" y="-14" width="7" height="18" rx="3" fill="${trunk}"/>
      <rect x="0" y="-14" width="3.5" height="18" rx="1.5" fill="#071021" opacity="0.28"/>
      <polygon points="0,-62 -22,-22 22,-22" fill="${leaf2}"/>
      <polygon points="0,-62 0,-22 22,-22" fill="#071021" opacity="0.24"/>
      <polygon points="0,-78 -16,-42 16,-42" fill="${leaf1}"/>
      <polygon points="0,-78 0,-42 16,-42" fill="#071021" opacity="0.2"/>
      <polygon points="0,-90 -10,-62 10,-62" fill="#7CFF6B" opacity="0.9"/>
      <polygon points="0,-90 0,-62 10,-62" fill="#00A878" opacity="0.28"/>
    `;
  } else if (type === 'palm') {
    inner = `
      <ellipse cx="2" cy="4" rx="14" ry="3.5" fill="#071021" opacity="0.28"/>
      <path d="M-3 4 Q-8 -24 2 -52 L8 -50 Q0 -22 4 4 Z" fill="${trunk}"/>
      <path d="M2 4 Q-2 -22 5 -50 L8 -50 Q0 -22 4 4 Z" fill="#071021" opacity="0.28"/>
      <path d="M4 -50 Q-18 -64 -34 -46 Q-14 -50 4 -46 Z" fill="${leaf2}"/>
      <path d="M4 -50 Q-14 -76 2 -74 Q4 -60 6 -48 Z" fill="${leaf1}"/>
      <path d="M6 -50 Q26 -68 38 -48 Q20 -50 6 -46 Z" fill="${leaf1}"/>
      <path d="M6 -48 Q22 -50 28 -30 Q14 -38 4 -44 Z" fill="${leaf2}"/>
      <circle cx="4" cy="-47" r="3" fill="#5C2D1E"/>
    `;
  } else if (type === 'cyber') {
    inner = `
      <ellipse cx="0" cy="4" rx="14" ry="3.5" fill="#071021" opacity="0.32"/>
      <rect x="-3" y="-34" width="6" height="36" rx="3" fill="${trunk}"/>
      <circle cx="0" cy="-46" r="18" fill="${leaf2}" opacity="0.88"/>
      <circle cx="-11" cy="-38" r="12" fill="${leaf1}" opacity="0.92"/>
      <circle cx="12" cy="-40" r="11" fill="${leaf1}"/>
      <path d="M-12 -52 A16 16 0 0 1 10 -56" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.45"/>
      <circle class="kz-twinkle" cx="-6" cy="-46" r="3" fill="#FFF"/>
      <circle class="kz-twinkle" style="animation-delay:0.6s" cx="7" cy="-38" r="2.5" fill="#FFF"/>
    `;
  } else {
    inner = `
      <ellipse cx="0" cy="4" rx="16" ry="4" fill="#071021" opacity="0.3"/>
      <rect x="-4" y="-26" width="8" height="30" rx="4" fill="${trunk}"/>
      <rect x="0" y="-26" width="4" height="30" rx="2" fill="#071021" opacity="0.28"/>
      <circle cx="-14" cy="-34" r="15" fill="${leaf2}"/>
      <circle cx="14" cy="-32" r="14" fill="${leaf2}"/>
      <circle cx="0" cy="-46" r="20" fill="${leaf1}"/>
      <!-- Shaded underside & sunlit rim highlight -->
      <path d="M-16 -38 C-8 -26 10 -26 18 -36 C12 -22 -10 -22 -16 -38 Z" fill="#071021" opacity="0.2"/>
      <circle cx="-7" cy="-52" r="8.5" fill="#B7FF9E" opacity="0.42"/>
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

  let birdMode = 'ground';
  if (motion === 'fly' || FLYING_SPECIES.has(chosenSpecies) || y < 145) {
    birdMode = 'fly';
  } else if (motion === 'perch' || y < 192) {
    birdMode = 'perch';
  }

  return `
    <g transform="translate(${x}, ${y}) scale(${scale})">
      <ellipse class="kz-bird-shadow" cx="0" cy="24" rx="13" ry="3.2" fill="#050B18" opacity="${birdMode === 'fly' ? '0.14' : '0.32'}"/>
      <g class="kz-bird-actor" data-bird-mode="${birdMode}" data-bird-dir="${dir}" data-bird-seed="${idx}" transform="scale(${dir}, 1)">
        ${inner}
      </g>
    </g>
  `;
}

// Low-profile localized ground accent that blends invisibly into the continuous full-era landscape backdrop!
export function seamlessGround(uid, c1, c2, style = 'hills', seed = 1) {
  const s = seeded(seed, 30);
  const maskId = `${uid}-edge-fade`;
  const fadeDefs = `
    <defs>
      <linearGradient id="${maskId}-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000"/>
        <stop offset="22%" stop-color="#FFFFFF"/>
        <stop offset="78%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#000000"/>
      </linearGradient>
      <mask id="${maskId}">
        <rect x="0" y="190" width="340" height="75" fill="url(#${maskId}-grad)"/>
      </mask>
    </defs>
  `;

  let shapes = '';
  if (style === 'ocean') {
    shapes = `
      <path d="M12 260 C68 238 128 242 178 248 C228 254 276 238 328 260 Z" fill="${c1}" opacity="0.58"/>
      <path d="M68 250 Q94 244 120 250" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.4"/>
      <path d="M214 250 Q242 244 270 250" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.36"/>
    `;
  } else if (style === 'desert') {
    const peak = 232 + (s % 10);
    shapes = `
      <path d="M16 260 C82 ${peak} 152 238 214 244 C264 248 296 244 324 260 Z" fill="${c1}" opacity="0.52"/>
      <path d="M76 254 Q168 242 260 254" stroke="#FFF3B0" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.28"/>
    `;
  } else if (style === 'volcanic') {
    shapes = `
      <path d="M20 260 L72 242 L136 234 L204 242 L268 236 L320 260 Z" fill="${c2}" opacity="0.55"/>
      <path d="M84 254 Q156 246 232 255" stroke="${c1}" stroke-width="2.8" stroke-linecap="round" fill="none" opacity="0.65"/>
    `;
  } else if (style === 'city') {
    shapes = `
      <g opacity="0.45" fill="#182F5E">
        <rect x="44" y="216" width="22" height="44" rx="2"/>
        <rect x="70" y="204" width="24" height="56" rx="2"/>
        <rect x="248" y="208" width="24" height="52" rx="2"/>
        <rect x="276" y="220" width="20" height="40" rx="2"/>
      </g>
      <path d="M20 260 Q170 242 320 260 Z" fill="${c2}" opacity="0.5"/>
    `;
  } else if (style === 'cosmic') {
    shapes = `
      <ellipse cx="170" cy="256" rx="124" ry="9" fill="${c1}" opacity="0.26"/>
      <path d="M24 260 C96 242 244 242 316 260 Z" fill="${c2}" opacity="0.45"/>
    `;
  } else {
    const h1 = 234 + (s % 10);
    shapes = `
      <path d="M18 260 C84 ${h1} 158 238 220 244 C268 248 298 246 322 260 Z" fill="${c1}" opacity="0.48"/>
      <circle cx="84" cy="252" r="7" fill="${c2}" opacity="0.55"/>
      <circle cx="94" cy="255" r="5" fill="${c1}" opacity="0.7"/>
      <circle cx="252" cy="252" r="8" fill="${c2}" opacity="0.55"/>
      <circle cx="263" cy="255" r="5" fill="${c1}" opacity="0.7"/>
    `;
  }

  return `${fadeDefs}<g mask="url(#${maskId})">${shapes}</g>`;
}

export function kzMountainRange(x, y, cBack = '#1C3564', cFront = '#274885', snow = '#B8EEFF') {
  return `
    <g transform="translate(${x}, ${y})">
      <!-- Back peak: sunlit left face + deep shaded right face -->
      <polygon points="0,78 52,0 104,78" fill="${cBack}"/>
      <polygon points="52,0 104,78 52,78" fill="#071021" opacity="0.28"/>
      <polygon points="52,0 64,18 52,14 40,18" fill="${snow}" opacity="0.88"/>
      <polygon points="52,0 64,18 52,14" fill="#071021" opacity="0.18"/>
      <!-- Front peak: sunlit left face + deep shaded right face -->
      <polygon points="58,78 118,12 178,78" fill="${cFront}"/>
      <polygon points="118,12 178,78 118,78" fill="#071021" opacity="0.32"/>
      <polygon points="118,12 132,30 118,24 104,30" fill="${snow}" opacity="0.92"/>
      <polygon points="118,12 132,30 118,24" fill="#071021" opacity="0.2"/>
    </g>
  `;
}
