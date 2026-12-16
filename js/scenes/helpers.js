// Shared Kurzgesagt Flat-Vector Panoramic Primitives (v2.2)
// CRITICAL: Every CSS animation class (kz-bob, kz-sway, kz-tilt, kz-spin-slow)
// is placed on an INNER <g> so it NEVER overrides the outer SVG transform="translate(x, y)"!
import { BIRD_SPECIES, renderBirdSpecies } from './birds.js?v=22';

let birdIndexCounter = 0;
let currentBirdEvent = null;
let localBirdInEvent = 0;

export function setCurrentBirdContext(event) {
  currentBirdEvent = event || null;
  localBirdInEvent = 0;
  if (typeof globalThis !== 'undefined') {
    globalThis.__kzBirdCtx = { event: currentBirdEvent, slot: 0 };
  }
}

const SCENE_PROP_PAIRS = {
  fire: ['torch', 'spear'],
  tools: ['axe', 'spear'],
  'cave-art': ['paintbrush', 'torch'],
  migration: ['backpack', 'spear'],
  farming: ['farmer', 'pottery'],
  pottery: ['pottery', 'paintbrush'],
  wheel: ['builder', 'wrench'],
  writing: ['tablet', 'scroll'],
  temple: ['builder', 'torch'],
  pyramid: ['pharaoh', 'builder'],
  city: ['builder', 'scroll'],
  scroll: ['scroll', 'glasses'],
  ship: ['captain', 'compass'],
  'war-empire': ['sword', 'helmet'],
  culture: ['lyre', 'paintbrush'],
  compass: ['compass', 'captain'],
  printing: ['book', 'glasses'],
  telescope: ['telescope', 'glasses'],
  microscope: ['flask', 'glasses'],
  steam: ['wrench', 'builder'],
  electricity: ['bulb', 'wrench'],
  flight: ['pilot', 'flag'],
  medicine: ['doctor', 'flask'],
  science: ['flask', 'telescope'],
  atom: ['atom-orb', 'flask'],
  computer: ['laptop', 'glasses'],
  dna: ['dna-wand', 'flask'],
  space: ['astronaut', 'flag'],
  internet: ['laptop', 'phone'],
  ai: ['vr', 'laptop'],
  'earth-climate': ['farmer', 'flask']
};

function resolveContextualProp(prop, event, slot) {
  if (prop && prop !== 'none') return prop;
  if (!event) return 'none';
  const id = event.id;
  const title = (event.title || '').toLowerCase();

  // Bespoke high-charisma event overrides
  if (id === 16 || title.includes('brewing')) return slot % 2 === 0 ? 'mug' : 'farmer';
  if (id === 19 || title.includes('horse')) return slot % 2 === 0 ? 'cowboy' : 'farmer';
  if (id === 18 || id === 23 || id === 32 || title.includes('bronze') || title.includes('iron') || title.includes('copper')) {
    return slot % 2 === 0 ? 'hammer' : 'axe';
  }
  if (id === 30 || title.includes('hammurabi') || title.includes('magna carta') || title.includes('democracy') || title.includes('rights')) {
    return slot % 2 === 0 ? 'scales' : 'scroll';
  }
  if (id === 89) return 'soldier';
  if (id === 109) return 'pilot';
  if (id === 110 || title.includes('berlin wall')) return slot % 2 === 0 ? 'flag' : 'hammer';
  if (title.includes('pyramid') || title.includes('egypt') || title.includes('rosetta')) {
    return slot % 2 === 0 ? 'pharaoh' : 'builder';
  }
  if (title.includes('silk road') || title.includes('marco polo') || title.includes('americas')) {
    return slot % 2 === 0 ? 'backpack' : 'compass';
  }
  if (title.includes('olympic') || title.includes('music') || title.includes('renaissance') || title.includes('shang')) {
    return slot % 2 === 0 ? 'lyre' : 'paintbrush';
  }
  if (title.includes('moon') || title.includes('apollo') || title.includes('sputnik') || title.includes('voyager') || title.includes('webb')) {
    return slot % 2 === 0 ? 'astronaut' : 'flag';
  }
  if (title.includes('vaccine') || title.includes('penicillin') || title.includes('germ') || title.includes('anesthesia') || title.includes('mrna')) {
    return slot % 2 === 0 ? 'doctor' : 'flask';
  }

  const pair = SCENE_PROP_PAIRS[event.scene] || ['scroll', 'glasses'];
  return pair[slot % pair.length];
}

export function seeded(seed, mod = 100) {
  return Math.abs((seed * 2654435761) >>> 0) % mod;
}

// Deterministic signed float in [-amp, +amp] for subtle hand-crafted organic imperfections
export function signedJitter(seed, amp = 1) {
  const n = seeded(seed * 7919 + 104729, 1000) / 500 - 1; // [-1, 1)
  return +(n * amp).toFixed(3);
}

// Disabled circular diorama aura glow per user preference (keeps clean crisp sky behind dioramas)
export function kzGlow() {
  return '';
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
  const s = Math.round(x * 13 + y * 29);
  const flip = seeded(s, 2) === 0 ? 1 : -1;
  const sx = +(scale * (1 + signedJitter(s + 3, 0.08)) * flip).toFixed(3);
  const sy = +(scale * (1 + signedJitter(s + 7, 0.07))).toFixed(3);
  const rot = signedJitter(s + 11, 3.2);
  return `
    <g transform="translate(${x}, ${y}) rotate(${rot}) scale(${sx}, ${sy})" opacity="${opacity}">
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
      <ellipse cx="0" cy="4" rx="18" ry="4" fill="#050B18" opacity="0.34"/>
      <rect x="-4" y="-16" width="8" height="20" rx="4" fill="${trunk}"/>
      <rect x="0" y="-16" width="4" height="20" rx="2" fill="#071021" opacity="0.32"/>
      <!-- Softly curved, organically asymmetric Kurzgesagt pine boughs (zero sharp points!) -->
      <path d="M-23 -20 C-21 -34 -9 -56 -1 -60 C8 -56 20 -33 23 -19 C12 -15 -11 -16 -23 -20 Z" fill="${leaf2}"/>
      <path d="M-1 -60 C8 -56 20 -33 23 -19 C13 -16 4 -16 0 -17 Z" fill="#071021" opacity="0.26"/>
      <path d="M-18 -40 C-15 -54 -7 -73 0 -77 C8 -73 16 -53 18 -39 C8 -35 -8 -36 -18 -40 Z" fill="${leaf1}"/>
      <path d="M0 -77 C8 -73 16 -53 18 -39 C10 -36 4 -36 0 -37 Z" fill="#071021" opacity="0.22"/>
      <path d="M-12 -59 C-9 -72 -4 -90 1 -93 C6 -89 11 -71 12 -58 C5 -55 -5 -56 -12 -59 Z" fill="#7CFF6B"/>
      <path d="M1 -93 C6 -89 11 -71 12 -58 C7 -56 3 -56 1 -57 Z" fill="#00A878" opacity="0.32"/>
      <path d="M-13 -41 Q0 -45 11 -40" stroke="#B7FF9E" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.5"/>
    `;
  } else if (type === 'palm') {
    inner = `
      <ellipse cx="2" cy="4" rx="16" ry="3.8" fill="#050B18" opacity="0.32"/>
      <path d="M-3.5 4 Q-9 -24 2 -54 L8.5 -52 Q0 -22 4.5 4 Z" fill="${trunk}"/>
      <path d="M2 4 Q-2 -22 5.5 -52 L8.5 -52 Q0 -22 4.5 4 Z" fill="#071021" opacity="0.3"/>
      <!-- Bark notch rings -->
      <line x1="-2" y1="-12" x2="3" y2="-11" stroke="#3B180E" stroke-width="1.6" opacity="0.55"/>
      <line x1="-2" y1="-24" x2="4" y2="-23" stroke="#3B180E" stroke-width="1.6" opacity="0.55"/>
      <line x1="0" y1="-36" x2="5" y2="-35" stroke="#3B180E" stroke-width="1.6" opacity="0.55"/>
      <!-- Layered lush palm fronds with sunlit rims -->
      <path d="M4 -51 Q-20 -66 -36 -45 Q-15 -50 4 -47 Z" fill="${leaf2}"/>
      <path d="M4 -51 Q-16 -78 3 -76 Q5 -61 6 -49 Z" fill="${leaf1}"/>
      <path d="M6 -51 Q28 -70 40 -48 Q20 -51 6 -47 Z" fill="${leaf1}"/>
      <path d="M6 -49 Q24 -51 30 -29 Q14 -38 4 -45 Z" fill="${leaf2}"/>
      <path d="M-12 -58 Q0 -70 16 -60" stroke="#B7FF9E" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.55"/>
      <circle cx="2" cy="-46" r="3.2" fill="#5C2D1E"/>
      <circle cx="7" cy="-45" r="2.8" fill="#8C4227"/>
    `;
  } else if (type === 'cyber') {
    inner = `
      <ellipse cx="0" cy="4" rx="16" ry="3.8" fill="#050B18" opacity="0.34"/>
      <rect x="-3.5" y="-36" width="7" height="38" rx="3" fill="${trunk}"/>
      <circle cx="-13" cy="-36" r="13" fill="#0B3B49"/>
      <circle cx="13" cy="-38" r="12" fill="#0B3B49"/>
      <circle cx="0" cy="-48" r="19" fill="${leaf2}" opacity="0.92"/>
      <circle cx="-11" cy="-39" r="12" fill="${leaf1}" opacity="0.94"/>
      <circle cx="12" cy="-41" r="11" fill="${leaf1}"/>
      <path d="M-12 -54 A16 16 0 0 1 11 -58" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.55"/>
      <circle class="kz-twinkle" cx="-6" cy="-48" r="3" fill="#FFF"/>
      <circle class="kz-twinkle" style="animation-delay:0.6s" cx="7" cy="-39" r="2.5" fill="#FFE066"/>
    `;
  } else {
    inner = `
      <ellipse cx="0" cy="4" rx="19" ry="4.2" fill="#050B18" opacity="0.34"/>
      <!-- Rooted trunk with cel-shaded right side & side branch -->
      <path d="M-6 4 Q-4 -10 -4 -30 L4 -30 Q4 -10 7 4 Z" fill="${trunk}"/>
      <path d="M0 -30 L4 -30 Q4 -10 7 4 L1 4 Z" fill="#071021" opacity="0.32"/>
      <path d="M-2 -18 L-12 -28" stroke="${trunk}" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Deep shadow back-canopy clusters -->
      <circle cx="-16" cy="-32" r="15" fill="#084C41"/>
      <circle cx="16" cy="-31" r="14" fill="#084C41"/>
      <!-- Midtone foliage clusters -->
      <circle cx="-13" cy="-37" r="14" fill="${leaf2}"/>
      <circle cx="13" cy="-35" r="13" fill="${leaf2}"/>
      <!-- Sunlit upper crown -->
      <circle cx="0" cy="-48" r="20" fill="${leaf1}"/>
      <path d="M-16 -40 C-8 -28 10 -28 18 -38 C12 -23 -10 -23 -16 -40 Z" fill="#071021" opacity="0.22"/>
      <circle cx="-7" cy="-54" r="9" fill="#B7FF9E" opacity="0.46"/>
      <!-- Tiny glowing Kurzgesagt fruit/blossom accents -->
      <circle cx="-12" cy="-38" r="2.3" fill="#FFE066" opacity="0.85"/>
      <circle cx="10" cy="-42" r="2.1" fill="#FF6B9D" opacity="0.85"/>
    `;
  }
  const s = Math.round(x * 17 + y * 31);
  const flip = seeded(s, 2) === 0 ? 1 : -1;
  const sx = +(scale * (1 + signedJitter(s + 5, 0.07)) * flip).toFixed(3);
  const sy = +(scale * (1 + signedJitter(s + 11, 0.07))).toFixed(3);
  const lean = signedJitter(s + 19, 3.6);
  return `
    <g transform="translate(${x}, ${y}) rotate(${lean}) scale(${sx}, ${sy})">
      <g class="kz-sway">${inner}</g>
    </g>
  `;
}

const FLYING_SPECIES = new Set(['flapping', 'owl']);

export function kzBird(x, y, scale = 0.85, bodyColor = '#00D4E6', wingColor = '#3A86FF', beakColor = '#FFB800', flip = false, prop = 'none', species = null, motion = 'auto') {
  const dir = flip ? -1 : 1;
  const idx = birdIndexCounter++;
  const ctx = (typeof globalThis !== 'undefined' && globalThis.__kzBirdCtx) ? globalThis.__kzBirdCtx : null;
  const activeEvent = ctx ? ctx.event : currentBirdEvent;
  const slot = ctx ? ctx.slot++ : localBirdInEvent++;
  const chosenSpecies = species || BIRD_SPECIES[idx % BIRD_SPECIES.length];
  const resolvedProp = resolveContextualProp(prop, activeEvent, slot);
  const inner = renderBirdSpecies(chosenSpecies, bodyColor, wingColor, beakColor, resolvedProp);

  let birdMode = 'ground';
  if (motion === 'fly' || FLYING_SPECIES.has(chosenSpecies) || y < 145) {
    birdMode = 'fly';
  } else if (motion === 'perch' || y < 192) {
    birdMode = 'perch';
  }

  // Subtle individual bird proportions & posture so no two birds are identical clones
  const bScale = +(scale * (1 + signedJitter(idx + 3, 0.065))).toFixed(3);
  const bodySx = +(1 + signedJitter(idx + 17, 0.055)).toFixed(3);
  const bodySy = +(1 + signedJitter(idx + 29, 0.05)).toFixed(3);
  const baseTilt = signedJitter(idx + 41, 2.2);
  const oy = +(y + signedJitter(idx + 53, 1.8)).toFixed(1);

  return `
    <g transform="translate(${x}, ${oy}) scale(${bScale})">
      <ellipse class="kz-bird-shadow" cx="0" cy="24" rx="13" ry="3.2" fill="#050B18" opacity="${birdMode === 'fly' ? '0.14' : '0.32'}"/>
      <g class="kz-bird-actor" data-bird-mode="${birdMode}" data-bird-dir="${dir}" data-bird-seed="${idx}" data-bird-sx="${bodySx}" data-bird-sy="${bodySy}" data-bird-tilt="${baseTilt}" transform="scale(${dir}, 1)">
        ${inner}
      </g>
    </g>
  `;
}

// Studio-Grade Multi-Strata Kurzgesagt Ground Stage (gradient-lit slope, sunlit top crust, cast shadow & sculpted pebbles/tufts!)
export function seamlessGround(uid, c1, c2, style = 'hills', seed = 1) {
  const s = seeded(seed, 30);
  const maskId = `${uid}-edge-fade`;
  const grId = `${uid}-gr-grad`;
  const fadeDefs = `
    <defs>
      <linearGradient id="${maskId}-grad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000"/>
        <stop offset="16%" stop-color="#FFFFFF"/>
        <stop offset="84%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#000000"/>
      </linearGradient>
      <linearGradient id="${grId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="68%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="#09071A"/>
      </linearGradient>
      <mask id="${maskId}">
        <rect x="0" y="190" width="340" height="75" fill="url(#${maskId}-grad)"/>
      </mask>
    </defs>
  `;

  // Sculpted cel-shaded pebbles / surface details
  const pebbles = `
    <ellipse cx="${92 + (s % 14)}" cy="252" rx="8" ry="2.6" fill="#070B1E" opacity="0.34"/>
    <ellipse cx="${91 + (s % 14)}" cy="250.5" rx="7" ry="2.1" fill="#FFF7DC" opacity="0.28"/>
    <ellipse cx="${238 - (s % 12)}" cy="254" rx="9" ry="2.8" fill="#070B1E" opacity="0.34"/>
    <ellipse cx="${237 - (s % 12)}" cy="252.5" rx="7.6" ry="2.2" fill="#FFF7DC" opacity="0.26"/>
    <ellipse cx="${164 + (s % 10)}" cy="256" rx="6.5" ry="2" fill="#FFF7DC" opacity="0.22"/>
  `;

  let shapes = '';
  if (style === 'ocean') {
    shapes = `
      <path d="M10 260 C68 234 128 240 178 246 C228 252 276 234 330 260 Z" fill="url(#${grId})" opacity="0.82"/>
      <path d="M18 258 C72 238 130 242 178 248 C226 254 274 238 322 258" stroke="#B8F6FF" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M68 250 Q94 243 120 250" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.52"/>
      <path d="M214 250 Q242 243 270 250" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.46"/>
    `;
  } else if (style === 'desert') {
    const peak = 230 + (s % 10);
    shapes = `
      <path d="M14 260 C82 ${peak} 152 236 214 242 C264 246 296 242 326 260 Z" fill="url(#${grId})" opacity="0.85"/>
      <path d="M26 256 C86 ${peak + 3} 152 238 214 244 C264 248 292 245 318 256" stroke="#FFF1AD" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M74 254 Q168 242 262 254" stroke="#FFF3B0" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.34"/>
      ${pebbles}
    `;
  } else if (style === 'volcanic') {
    shapes = `
      <path d="M16 260 C50 238 84 236 128 232 C168 226 202 242 248 234 C282 230 302 242 324 260 Z" fill="url(#${grId})" opacity="0.88"/>
      <path d="M28 256 C56 240 88 238 128 234 C168 228 202 244 248 236 C278 232 298 242 316 256" stroke="#FF8F4A" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.58"/>
      <path d="M84 254 Q156 246 232 255" stroke="${c1}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72"/>
      ${pebbles}
    `;
  } else if (style === 'city') {
    shapes = `
      <g opacity="0.58">
        <rect x="44" y="216" width="22" height="44" rx="3" fill="#1E376E"/>
        <rect x="56" y="216" width="10" height="44" rx="2" fill="#101E42"/>
        <rect x="70" y="204" width="24" height="56" rx="3" fill="#254482"/>
        <rect x="84" y="204" width="10" height="56" rx="2" fill="#101E42"/>
        <rect x="248" y="208" width="24" height="52" rx="3" fill="#254482"/>
        <rect x="262" y="208" width="10" height="52" rx="2" fill="#101E42"/>
        <rect x="276" y="220" width="20" height="40" rx="3" fill="#1E376E"/>
      </g>
      <path d="M16 260 Q170 238 324 260 Z" fill="url(#${grId})" opacity="0.85"/>
      <path d="M30 256 Q170 240 310 256" stroke="#FFF7DC" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.38"/>
      ${pebbles}
    `;
  } else if (style === 'cosmic') {
    shapes = `
      <ellipse cx="170" cy="256" rx="128" ry="10" fill="${c1}" opacity="0.32"/>
      <path d="M20 260 C96 238 244 238 320 260 Z" fill="url(#${grId})" opacity="0.82"/>
      <path d="M36 256 C104 240 236 240 304 256" stroke="#7CF7FF" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.65"/>
      <rect x="118" y="251" width="26" height="3" rx="1.5" fill="#00F5D4" opacity="0.5"/>
      <rect x="196" y="251" width="26" height="3" rx="1.5" fill="#00F5D4" opacity="0.5"/>
    `;
  } else {
    const h1 = 232 + (s % 10);
    shapes = `
      <path d="M14 260 C84 ${h1} 158 236 220 242 C268 246 298 244 326 260 Z" fill="url(#${grId})" opacity="0.84"/>
      <path d="M26 256 C86 ${h1 + 3} 158 238 220 244 C268 248 294 246 318 256" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.42"/>
      <circle cx="84" cy="250" r="8" fill="${c2}" opacity="0.72"/>
      <circle cx="94" cy="253" r="5.5" fill="${c1}" opacity="0.85"/>
      <circle cx="252" cy="250" r="9" fill="${c2}" opacity="0.72"/>
      <circle cx="263" cy="253" r="5.5" fill="${c1}" opacity="0.85"/>
      ${pebbles}
    `;
  }

  return `${fadeDefs}<g mask="url(#${maskId})">${shapes}</g>`;
}

export function kzMountainRange(x, y, cBack = '#1C3564', cFront = '#274885', snow = '#B8EEFF') {
  const s = Math.round(x * 19 + y * 37);
  const sx = +(1 + signedJitter(s + 3, 0.08)).toFixed(3);
  const sy = +(1 + signedJitter(s + 7, 0.07)).toFixed(3);
  const sk = signedJitter(s + 13, 3.2);
  return `
    <g transform="translate(${x}, ${y}) skewX(${sk}) scale(${sx}, ${sy})">
      <!-- Back peak: dual-facet cel-shaded organic ridge + sunlit rim -->
      <path d="M0 78 C16 46 36 8 51 2 C64 4 86 44 104 78 Z" fill="${cBack}"/>
      <path d="M51 2 C64 4 86 44 104 78 L52 78 C54 48 52 22 51 2 Z" fill="#071021" opacity="0.36"/>
      <path d="M12 64 C24 38 38 12 51 2" stroke="#FFF7DC" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.32"/>
      <path d="M40 19 C45 9 48 3 51 2 C56 3 60 11 64 19 Q57 14 52 17 Q46 13 40 19 Z" fill="${snow}" opacity="0.92"/>
      <!-- Front peak: organic rolling summit with dual-tone snow cap & sunlit rim -->
      <path d="M56 78 C74 52 98 18 117 13 C134 15 158 48 178 78 Z" fill="${cFront}"/>
      <path d="M117 13 C134 15 158 48 178 78 L118 78 C120 52 119 30 117 13 Z" fill="#071021" opacity="0.38"/>
      <path d="M68 64 C84 42 102 18 117 13" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.38"/>
      <path d="M104 31 C109 21 113 14 117 13 C122 14 127 22 132 31 Q124 25 118 28 Q111 24 104 31 Z" fill="${snow}" opacity="0.95"/>
    </g>
  `;
}
