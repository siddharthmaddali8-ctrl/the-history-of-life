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

export function kzBird(x, y, scale = 0.85, bodyColor = '#00D4E6', wingColor = '#3A86FF', beakColor = '#FFB800', flip = false, prop = 'none', species = null) {
  const dir = flip ? -1 : 1;
  const chosenSpecies = species || BIRD_SPECIES[(birdIndexCounter++) % BIRD_SPECIES.length];
  const inner = renderBirdSpecies(chosenSpecies, bodyColor, wingColor, beakColor, prop);

  return `
    <g transform="translate(${x}, ${y}) scale(${(scale * dir).toFixed(2)}, ${scale})">
      <g class="kz-bob">
        ${inner}
      </g>
    </g>
  `;
}

export function seamlessGround(uid, c1, c2, style = 'hills', seed = 1) {
  const s = seeded(seed, 30);
  if (style === 'ocean') {
    return `
      <path d="M0 242 Q42 224 88 238 T176 234 T264 240 T340 238 L340 260 L0 260 Z" fill="${c2}" opacity="0.65"/>
      <path d="M0 248 Q56 234 114 246 T228 242 T340 248 L340 260 L0 260 Z" fill="${c1}"/>
      <path d="M30 246 Q56 240 82 246" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M210 248 Q242 242 274 248" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.4"/>
    `;
  }
  if (style === 'desert') {
    return `
      <path d="M0 246 Q70 ${216 + (s % 12)} 150 234 T300 226 L340 246 L340 260 L0 260 Z" fill="${c2}" opacity="0.62"/>
      <path d="M0 250 Q95 228 190 242 T340 248 L340 260 L0 260 Z" fill="${c1}"/>
    `;
  }
  if (style === 'volcanic') {
    return `
      <path d="M0 248 L38 228 L82 238 L140 218 L204 236 L266 222 L310 238 L340 248 L340 260 L0 260 Z" fill="#2A1636"/>
      <path d="M0 250 Q84 234 170 242 T340 250 L340 260 L0 260 Z" fill="${c2}" opacity="0.85"/>
      <path d="M60 252 Q140 244 210 254" stroke="${c1}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.8"/>
    `;
  }
  if (style === 'city') {
    return `
      <g opacity="0.55" fill="#182F5E">
        <rect x="18" y="210" width="22" height="50" rx="2"/>
        <rect x="46" y="196" width="26" height="64" rx="2"/>
        <rect x="268" y="200" width="24" height="60" rx="2"/>
        <rect x="298" y="216" width="20" height="44" rx="2"/>
      </g>
      <path d="M0 248 Q88 232 170 240 T340 248 L340 260 L0 260 Z" fill="${c2}" opacity="0.85"/>
      <rect x="0" y="250" width="340" height="10" fill="${c1}" opacity="0.5"/>
    `;
  }
  if (style === 'cosmic') {
    return `
      <path d="M0 248 Q86 222 170 236 T340 248 L340 260 L0 260 Z" fill="#172A54" opacity="0.85"/>
      <path d="M0 252 Q110 236 220 246 T340 252 L340 260 L0 260 Z" fill="${c2}" opacity="0.65"/>
      <ellipse cx="170" cy="256" rx="130" ry="9" fill="${c1}" opacity="0.28"/>
    `;
  }
  const h1 = 216 + (s % 14);
  const h2 = 222 + ((s * 3) % 12);
  return `
    <path d="M0 248 Q64 ${h1} 138 234 T276 ${h2} L340 248 L340 260 L0 260 Z" fill="${c2}" opacity="0.58"/>
    <path d="M0 250 Q92 230 184 242 T340 248 L340 260 L0 260 Z" fill="${c1}" opacity="0.9"/>
    <circle cx="42" cy="248" r="9" fill="${c2}" opacity="0.75"/>
    <circle cx="54" cy="251" r="7" fill="${c1}"/>
    <circle cx="292" cy="249" r="10" fill="${c2}" opacity="0.75"/>
    <circle cx="304" cy="252" r="7" fill="${c1}"/>
  `;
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
