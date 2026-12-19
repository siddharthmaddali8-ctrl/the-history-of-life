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
    [44, 54, 3.2], [96, 34, 2.3], [174, 26, 3.4], [244, 40, 2.5],
    [296, 62, 3.0], [126, 70, 2.0], [218, 64, 2.2], [68, 92, 1.8], [274, 94, 1.8]
  ];
  return pts.map(([x, y, r], i) => {
    const ox = x + ((seeded(seed + i * 7, 24)) - 12);
    const oy = y + ((seeded(seed + i * 13, 18)) - 9);
    const col = i % 2 === 0 ? c1 : c2;
    const delay = ((i * 0.37) % 2.4).toFixed(2);
    if (i % 2 === 0) {
      return `<g class="kz-twinkle" style="animation-delay:${delay}s">
        <circle cx="${ox}" cy="${oy}" r="${(r * 2.2).toFixed(1)}" fill="${col}" opacity="0.16"/>
        <path d="M${ox} ${oy - r * 2.1} Q${ox} ${oy} ${ox + r * 2.1} ${oy} Q${ox} ${oy} ${ox} ${oy + r * 2.1} Q${ox} ${oy} ${ox - r * 2.1} ${oy} Q${ox} ${oy} ${ox} ${oy - r * 2.1} Z" fill="${col}" opacity="0.94"/>
        <circle cx="${ox}" cy="${oy}" r="${(r * 0.48).toFixed(2)}" fill="#FFFFFF" opacity="0.95"/>
      </g>`;
    }
    return `<circle class="kz-twinkle" style="animation-delay:${delay}s" cx="${ox}" cy="${oy}" r="${r}" fill="${col}" opacity="0.78"/>`;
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
      <ellipse cx="0" cy="4" rx="20" ry="4.4" fill="#050B18" opacity="0.38"/>
      <path d="M-9 4 Q-6 0 -3 4 M3 4 Q6 0 9 4" stroke="${leaf1}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.52"/>
      <!-- Sculpted flared trunk with warm left rim & dark right terminator -->
      <path d="M-5.5 4 L-3.8 -18 L3.8 -18 L5.5 4 Z" fill="${trunk}"/>
      <path d="M0 -18 L3.8 -18 L5.5 4 L0.5 4 Z" fill="#071021" opacity="0.36"/>
      <line x1="-2.2" y1="-16" x2="-3.4" y2="2" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" opacity="0.32"/>
      <!-- 3-tier sculpted Kurzgesagt pine boughs with sunlit top-left rims, underside shadows & warm berry accents -->
      <path d="M-24 -19 C-22 -34 -10 -56 -1 -60 C9 -56 21 -33 24 -18 C13 -13 -12 -14 -24 -19 Z" fill="${leaf2}"/>
      <path d="M-1 -60 C9 -56 21 -33 24 -18 C13 -14 4 -14 0 -15 Z" fill="#071021" opacity="0.3"/>
      <path d="M-21 -22 C-17 -35 -9 -50 -2 -57" stroke="#FFF7DC" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M-19 -39 C-16 -54 -7 -74 0 -78 C9 -74 17 -53 19 -38 C9 -33 -9 -34 -19 -39 Z" fill="${leaf1}"/>
      <path d="M0 -78 C9 -74 17 -53 19 -38 C10 -34 4 -34 0 -35 Z" fill="#071021" opacity="0.24"/>
      <path d="M-16 -42 C-13 -54 -7 -68 -1 -75" stroke="#FFF7DC" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.52"/>
      <path d="M-13 -58 C-10 -72 -4 -91 1 -95 C7 -90 12 -71 13 -57 C6 -53 -6 -54 -13 -58 Z" fill="#7CFF6B"/>
      <path d="M1 -95 C7 -90 12 -71 13 -57 C7 -54 3 -54 1 -55 Z" fill="#00A878" opacity="0.34"/>
      <path d="M-10 -61 C-7 -73 -3 -86 0 -92" stroke="#FFF7DC" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.62"/>
      <!-- Glowing pinecone/berry details -->
      <circle cx="-8" cy="-27" r="2.2" fill="#FFE066" opacity="0.88"/>
      <circle cx="9" cy="-46" r="2.0" fill="#FF6B9D" opacity="0.85"/>
      <circle cx="-5" cy="-64" r="1.8" fill="#FFF7DC" opacity="0.9"/>
    `;
  } else if (type === 'palm') {
    inner = `
      <ellipse cx="2" cy="4" rx="18" ry="4" fill="#050B18" opacity="0.36"/>
      <path d="M-4.5 4 Q-10 -24 2 -55 L9 -52 Q0 -22 5.5 4 Z" fill="${trunk}"/>
      <path d="M2 4 Q-2 -22 5.5 -52 L9 -52 Q0 -22 5.5 4 Z" fill="#071021" opacity="0.34"/>
      <path d="M-2.5 2 Q-7 -24 2.5 -52" stroke="#FFF7DC" stroke-width="1.3" stroke-linecap="round" fill="none" opacity="0.3"/>
      <!-- Sculpted bark segments -->
      <path d="M-3 -10 Q1 -12 4 -9" stroke="#3B180E" stroke-width="1.7" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M-2.5 -21 Q1.5 -23 4.5 -20" stroke="#3B180E" stroke-width="1.7" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M-1 -32 Q2.5 -34 5.5 -31" stroke="#3B180E" stroke-width="1.7" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M0.5 -43 Q3.5 -45 6.5 -42" stroke="#3B180E" stroke-width="1.7" stroke-linecap="round" fill="none" opacity="0.55"/>
      <!-- Back shaded fronds -->
      <path d="M4 -51 Q-18 -56 -34 -34 Q-15 -42 4 -46 Z" fill="#084C41" opacity="0.85"/>
      <path d="M6 -49 Q26 -50 32 -26 Q15 -37 4 -45 Z" fill="${leaf2}"/>
      <!-- Front sunlit fronds with central midribs -->
      <path d="M4 -51 Q-22 -68 -38 -45 Q-16 -51 4 -47 Z" fill="${leaf2}"/>
      <path d="M4 -51 Q-16 -80 4 -78 Q6 -62 6 -49 Z" fill="${leaf1}"/>
      <path d="M6 -51 Q30 -72 42 -48 Q21 -52 6 -47 Z" fill="${leaf1}"/>
      <path d="M-30 -49 Q-14 -60 4 -51" stroke="#FFF7DC" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M4 -51 Q18 -64 34 -52" stroke="#B7FF9E" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.65"/>
      <!-- Cel-shaded coconuts with specular highlight -->
      <circle cx="1.5" cy="-46" r="3.6" fill="#5C2D1E"/>
      <circle cx="0.6" cy="-47.2" r="1.1" fill="#FFF7DC" opacity="0.55"/>
      <circle cx="7.5" cy="-45" r="3.2" fill="#8C4227"/>
      <circle cx="6.6" cy="-46.1" r="1" fill="#FFF7DC" opacity="0.6"/>
      <circle cx="4.5" cy="-42.5" r="3" fill="#4A2116"/>
    `;
  } else if (type === 'cyber') {
    inner = `
      <ellipse cx="0" cy="4" rx="18" ry="4" fill="#050B18" opacity="0.38"/>
      <rect x="-4" y="-36" width="8" height="38" rx="3.5" fill="${trunk}"/>
      <rect x="0" y="-36" width="4" height="38" rx="2" fill="#071021" opacity="0.36"/>
      <line x1="-1.5" y1="-32" x2="-1.5" y2="-4" stroke="#00F5D4" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>
      <!-- Orbiting holo-ring -->
      <ellipse cx="0" cy="-44" rx="26" ry="7" fill="none" stroke="#00F5D4" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.65" transform="rotate(-14 0 -44)"/>
      <circle cx="-14" cy="-36" r="14" fill="#0B3B49"/>
      <circle cx="14" cy="-38" r="13" fill="#0B3B49"/>
      <circle cx="0" cy="-49" r="20" fill="${leaf2}" opacity="0.94"/>
      <circle cx="-12" cy="-39" r="12.5" fill="${leaf1}" opacity="0.95"/>
      <circle cx="12" cy="-41" r="11.5" fill="${leaf1}"/>
      <path d="M-14 -56 A17 17 0 0 1 12 -60" stroke="#FFF7DC" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.62"/>
      <circle class="kz-twinkle" cx="-6" cy="-49" r="3" fill="#FFFFFF"/>
      <circle class="kz-twinkle" style="animation-delay:0.6s" cx="8" cy="-40" r="2.5" fill="#FFE066"/>
    `;
  } else {
    inner = `
      <ellipse cx="0" cy="4" rx="21" ry="4.5" fill="#050B18" opacity="0.38"/>
      <!-- Sculpted flared trunk with warm rim, cool shadow & dual branches -->
      <path d="M-7.5 4 Q-4.5 -10 -4.5 -32 L4.5 -32 Q4.5 -10 8 4 Z" fill="${trunk}"/>
      <path d="M0 -32 L4.5 -32 Q4.5 -10 8 4 L1 4 Z" fill="#071021" opacity="0.36"/>
      <path d="M-4 2 Q-2.8 -12 -2.8 -28" stroke="#FFF7DC" stroke-width="1.3" stroke-linecap="round" fill="none" opacity="0.3"/>
      <path d="M-2 -18 L-13 -29" stroke="${trunk}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M2 -22 L12 -31" stroke="${trunk}" stroke-width="3" stroke-linecap="round"/>
      <!-- Deep shadow back-canopy clusters -->
      <circle cx="-17" cy="-32" r="15.5" fill="#073D36"/>
      <circle cx="17" cy="-31" r="14.5" fill="#073D36"/>
      <!-- Midtone foliage puffs -->
      <circle cx="-13" cy="-38" r="14.5" fill="${leaf2}"/>
      <circle cx="13" cy="-36" r="13.5" fill="${leaf2}"/>
      <!-- Sunlit upper crown with crisp 3-tone shading -->
      <circle cx="0" cy="-49" r="21" fill="${leaf1}"/>
      <path d="M-17 -41 C-8 -28 10 -28 19 -39 C13 -22 -11 -22 -17 -41 Z" fill="#071021" opacity="0.26"/>
      <path d="M-14 -58 A18 18 0 0 1 11 -62" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.58"/>
      <circle cx="-8" cy="-55" r="9.5" fill="#B7FF9E" opacity="0.44"/>
      <!-- Glowing Kurzgesagt blossoms/fruit with specular dots -->
      <circle cx="-12" cy="-38" r="2.6" fill="#FFE066" opacity="0.92"/>
      <circle cx="-12.7" cy="-38.8" r="0.9" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="10" cy="-42" r="2.4" fill="#FF6B9D" opacity="0.92"/>
      <circle cx="9.3" cy="-42.8" r="0.8" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="1" cy="-56" r="2.1" fill="#FFF7DC" opacity="0.85"/>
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

  // Sculpted cel-shaded pebbles, tufts & central focal bounce-light sheen
  const pebbles = `
    <ellipse cx="170" cy="247" rx="58" ry="5.5" fill="#FFF7DC" opacity="0.16"/>
    <ellipse cx="${92 + (s % 14)}" cy="252" rx="8.5" ry="2.8" fill="#070B1E" opacity="0.38"/>
    <ellipse cx="${91 + (s % 14)}" cy="250.4" rx="7.2" ry="2.1" fill="#FFF7DC" opacity="0.32"/>
    <ellipse cx="${238 - (s % 12)}" cy="254" rx="9.5" ry="3" fill="#070B1E" opacity="0.38"/>
    <ellipse cx="${237 - (s % 12)}" cy="252.4" rx="7.8" ry="2.2" fill="#FFF7DC" opacity="0.3"/>
    <ellipse cx="${164 + (s % 10)}" cy="256" rx="6.8" ry="2.1" fill="#FFF7DC" opacity="0.26"/>
    <circle cx="${128 + (s % 16)}" cy="253" r="1.8" fill="#FFF7DC" opacity="0.36"/>
    <circle cx="${210 - (s % 14)}" cy="251" r="1.6" fill="#FFF7DC" opacity="0.34"/>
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
