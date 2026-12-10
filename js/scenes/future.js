// Kurzgesagt-Style Speculative Future Era Scenes (2030 – 10,000 CE)
// 100% outlineless flat-vector geometry, volumetric gradients, additive glows, and inner-group animations.

import {
  kzBird,
  kzCloud,
  kzSparkles,
  kzTree,
  seamlessGround,
  seeded,
  setCurrentBirdContext
} from './helpers.js?v=17';
import { kzCelestialBackdrop, kzRichClouds } from './textures.js?v=6';

let futureUidCounter = 0;

function renderFusionScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 111;
  return `
    <defs>
      <radialGradient id="${uid}-plasma-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.95"/>
        <stop offset="35%" stop-color="${c1}" stop-opacity="0.65"/>
        <stop offset="70%" stop-color="${c3}" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="${c3}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-torus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#27407A"/>
        <stop offset="100%" stop-color="#111E42"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, c1, c2)}
    ${seamlessGround(uid, '#123154', '#08182E', 'city', s)}

    <!-- Distant solar supergrid collectors -->
    <g opacity="0.88">
      <g transform="translate(56, 174) skewX(-16)">
        <rect x="-26" y="-10" width="52" height="18" rx="4" fill="#1896A0"/>
        <rect x="-22" y="-7" width="44" height="5" rx="2" fill="#4DC7EB" opacity="0.7"/>
        <rect x="-22" y="1" width="44" height="5" rx="2" fill="#4DC7EB" opacity="0.45"/>
      </g>
      <g transform="translate(284, 174) skewX(16)">
        <rect x="-26" y="-10" width="52" height="18" rx="4" fill="#1896A0"/>
        <rect x="-22" y="-7" width="44" height="5" rx="2" fill="#4DC7EB" opacity="0.7"/>
        <rect x="-22" y="1" width="44" height="5" rx="2" fill="#4DC7EB" opacity="0.45"/>
      </g>
    </g>

    <!-- Tokamak Fusion Core -->
    <g transform="translate(170, 128)">
      <ellipse cx="0" cy="54" rx="74" ry="12" fill="#040B1A" opacity="0.45"/>
      <rect x="-56" y="26" width="112" height="24" rx="12" fill="#172A54"/>
      <rect x="-44" y="32" width="88" height="10" rx="5" fill="#0B1633"/>

      <!-- Outer magnetic containment coils (outlineless pills) -->
      <rect x="-66" y="-38" width="132" height="76" rx="38" fill="url(#${uid}-torus)"/>
      <rect x="-54" y="-28" width="108" height="56" rx="28" fill="#09152E"/>

      <!-- Glowing plasma ring -->
      <circle cx="0" cy="0" r="64" fill="url(#${uid}-plasma-glow)"/>
      <g class="kz-pulse-soft">
        <rect x="-46" y="-18" width="92" height="36" rx="18" fill="${c3}" opacity="0.75"/>
        <rect x="-38" y="-12" width="76" height="24" rx="12" fill="${c1}" opacity="0.9"/>
        <rect x="-26" y="-6" width="52" height="12" rx="6" fill="#FFF7DC"/>
      </g>

      <!-- Magnetic field arcs -->
      <g class="kz-spin-slow" opacity="0.75">
        <ellipse cx="0" cy="0" rx="54" ry="20" fill="none" stroke="${c2}" stroke-width="2.5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="20" ry="54" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="8 10" stroke-linecap="round"/>
      </g>
    </g>

    ${kzBird(88, 208, 0.85, c1, '#1A66B8', c2, false, 'glasses')}
    ${kzBird(252, 208, 0.85, c2, '#FF8F4A', '#FFF7DC', true, 'flask')}
  `;
}

function renderMarsColonyScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 112;
  return `
    <defs>
      <radialGradient id="${uid}-dome-glass" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.45"/>
        <stop offset="45%" stop-color="#4DC7EB" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="#1A66B8" stop-opacity="0.12"/>
      </radialGradient>
      <linearGradient id="${uid}-mars-ground" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E06D44"/>
        <stop offset="100%" stop-color="#8C2F27"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, '#FFF7DC', c2)}
    <!-- Distant Earth & Phobos in Martian sky -->
    <circle cx="66" cy="52" r="10" fill="#4DC7EB" opacity="0.85"/>
    <circle cx="63" cy="49" r="4" fill="#5FC47A" opacity="0.85"/>
    <circle cx="272" cy="46" r="14" fill="#C97B63" opacity="0.65"/>
    <circle cx="268" cy="43" r="4" fill="#8C4A3A" opacity="0.45"/>

    <!-- Martian curved terrain -->
    <path d="M0 184 Q90 166 180 180 T340 176 L340 240 L0 240 Z" fill="url(#${uid}-mars-ground)"/>
    <ellipse cx="78" cy="202" rx="34" ry="8" fill="#6D201B" opacity="0.45"/>
    <ellipse cx="266" cy="208" rx="40" ry="9" fill="#6D201B" opacity="0.4"/>

    <!-- Main Geodesic Biodome -->
    <g transform="translate(154, 182)">
      <ellipse cx="0" cy="4" rx="68" ry="10" fill="#4B1312" opacity="0.4"/>
      <rect x="-62" y="-6" width="124" height="14" rx="7" fill="#2A3B63"/>
      <path d="M-58 -4 A58 58 0 0 1 58 -4 Z" fill="url(#${uid}-dome-glass)"/>
      <!-- Lush interior trees -->
      ${kzTree(-22, -4, 0.56, '#6B3423', '#5FC47A', '#3A9D62', 'round')}
      ${kzTree(16, -4, 0.64, '#6B3423', '#00E07A', '#1896A0', 'round')}
      <!-- Dome highlight arc -->
      <path d="M-44 -20 A46 46 0 0 1 -10 -50" fill="none" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>
    </g>

    <!-- Secondary Habitat Pod + Solar Wing -->
    <g transform="translate(246, 184)">
      <rect x="-26" y="-4" width="52" height="10" rx="5" fill="#24355B"/>
      <path d="M-22 -2 A22 22 0 0 1 22 -2 Z" fill="url(#${uid}-dome-glass)"/>
      <rect x="24" y="-18" width="30" height="12" rx="4" fill="#1896A0"/>
      <rect x="27" y="-15" width="24" height="6" rx="2" fill="#4DC7EB" opacity="0.75"/>
    </g>

    <!-- Reusable Lander lifting off / parked -->
    <g transform="translate(64, 152)">
      <g class="kz-bob">
        <ellipse cx="0" cy="30" rx="14" ry="5" fill="#FFC857" opacity="0.55"/>
        <rect x="-10" y="-24" width="20" height="44" rx="10" fill="#F1F8FF"/>
        <path d="M-10 -12 Q0 -34 10 -12 Z" fill="${c1}"/>
        <circle cx="0" cy="-6" r="5" fill="#102348"/>
        <rect x="-15" y="12" width="6" height="12" rx="3" fill="#FF8F4A"/>
        <rect x="9" y="12" width="6" height="12" rx="3" fill="#FF8F4A"/>
      </g>
    </g>

    ${kzBird(132, 208, 0.82, '#F1F8FF', '#4DC7EB', '#FFC857', false, 'astronaut')}
    ${kzBird(222, 212, 0.8, c2, '#FF8F4A', '#FFF7DC', true, 'astronaut')}
  `;
}

function renderRewildingScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 113;
  return `
    <defs>
      <radialGradient id="${uid}-earth-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#4DC7EB" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#4DC7EB" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-earth-ocean" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4DC7EB"/>
        <stop offset="100%" stop-color="#1A66B8"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, '#5FC47A', '#4DC7EB')}
    ${kzCloud(66, 56, 0.85, '#F1F8FF', 0.28)}
    ${kzCloud(276, 64, 0.78, '#4DC7EB', 0.25)}

    <!-- Luminous Living Earth Biosphere -->
    <g transform="translate(170, 152)">
      <circle cx="0" cy="0" r="88" fill="url(#${uid}-earth-glow)"/>
      <circle cx="0" cy="0" r="64" fill="url(#${uid}-earth-ocean)"/>

      <!-- Lush rewilded continents (rounded outlineless shapes) -->
      <path d="M-44 -22 Q-20 -44 8 -30 Q26 -20 18 4 Q-6 18 -34 4 Z" fill="#5FC47A"/>
      <path d="M16 14 Q42 8 48 28 Q34 48 12 36 Z" fill="#3A9D62"/>
      <path d="M-38 24 Q-16 18 -10 38 Q-24 52 -40 38 Z" fill="#5FC47A"/>

      <!-- Soft atmospheric rim highlight -->
      <path d="M-48 -38 A60 60 0 0 1 36 -48" fill="none" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.5"/>

      <!-- Flourishing canopy trees along top arc -->
      ${kzTree(-24, -56, 0.45, '#6B3423', '#00E07A', '#3A9D62', 'round')}
      ${kzTree(4, -62, 0.52, '#6B3423', '#5FC47A', '#1896A0', 'round')}
      ${kzTree(28, -52, 0.42, '#6B3423', '#00E07A', '#3A9D62', 'pine')}
    </g>

    <!-- Orbital Carbon-Drawdown & Solar Satellites -->
    <g class="kz-bob" transform="translate(74, 96)">
      <rect x="-14" y="-5" width="28" height="10" rx="5" fill="#F1F8FF"/>
      <rect x="-32" y="-3" width="16" height="6" rx="3" fill="#4DC7EB"/>
      <rect x="16" y="-3" width="16" height="6" rx="3" fill="#4DC7EB"/>
      <circle cx="0" cy="0" r="3" fill="#00E07A"/>
    </g>
    <g class="kz-bob" style="animation-delay:0.9s" transform="translate(268, 102)">
      <rect x="-14" y="-5" width="28" height="10" rx="5" fill="#F1F8FF"/>
      <rect x="-30" y="-3" width="14" height="6" rx="3" fill="#5FC47A"/>
      <rect x="16" y="-3" width="14" height="6" rx="3" fill="#5FC47A"/>
      <circle cx="0" cy="0" r="3" fill="#FFC857"/>
    </g>

    ${kzBird(88, 212, 0.85, '#5FC47A', '#1896A0', '#FFC857', false, 'farmer')}
    ${kzBird(252, 212, 0.85, '#4DC7EB', '#1A66B8', '#FFF7DC', true, 'flask')}
  `;
}

function renderDysonSwarmScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 114;
  const collectors = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, idx) => {
    const rad = (deg * Math.PI) / 180;
    const x = Math.round(Math.cos(rad) * 76);
    const y = Math.round(Math.sin(rad) * 28);
    const col = idx % 2 === 0 ? '#4DC7EB' : '#A855F7';
    return `<rect x="${x - 8}" y="${y - 4}" width="16" height="8" rx="3" fill="${col}" transform="rotate(${deg}, ${x}, ${y})"/>`;
  }).join('');

  return `
    <defs>
      <radialGradient id="${uid}-star-corona" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="1"/>
        <stop offset="32%" stop-color="#FFC857" stop-opacity="0.88"/>
        <stop offset="65%" stop-color="#FF8F4A" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#FF8F4A" stop-opacity="0"/>
      </radialGradient>
    </defs>

    ${kzSparkles(s, '#FFC857', '#4DC7EB')}

    <!-- Central Star & Dyson Swarm Rings -->
    <g transform="translate(162, 122)">
      <circle cx="0" cy="0" r="90" fill="url(#${uid}-star-corona)"/>

      <!-- Back ring arc -->
      <ellipse cx="0" cy="0" rx="84" ry="30" fill="none" stroke="#1A66B8" stroke-width="3" opacity="0.45" transform="rotate(-18)"/>

      <!-- Radiant Star -->
      <circle cx="0" cy="0" r="34" fill="#FFC857"/>
      <circle cx="-8" cy="-8" r="18" fill="#FFF7DC" opacity="0.8"/>

      <!-- Orbiting Dyson Collector Swarm -->
      <g transform="rotate(-18)">
        <g class="kz-spin-slow">
          ${collectors}
        </g>
      </g>
      <g transform="rotate(24)">
        <ellipse cx="0" cy="0" rx="64" ry="22" fill="none" stroke="#00F5D4" stroke-width="2" stroke-dasharray="6 8" opacity="0.65"/>
      </g>
    </g>

    <!-- Interstellar Laser-Sail Probe -->
    <g transform="translate(274, 64) rotate(-25)">
      <g class="kz-bob">
        <line x1="-80" y1="22" x2="-6" y2="0" stroke="#00F5D4" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
        <path d="M-8 -16 Q16 0 -8 16 Q-2 0 -8 -16 Z" fill="#F1F8FF"/>
        <circle cx="8" cy="0" r="4" fill="#FFC857"/>
      </g>
    </g>

    ${kzBird(74, 212, 0.82, '#FFC857', '#FF8F4A', '#FFF7DC', false, 'astronaut')}
    ${kzBird(264, 212, 0.82, '#A855F7', '#4DC7EB', '#FFC857', true, 'telescope')}
  `;
}

function renderCosmicSeedshipScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 115;
  return `
    <defs>
      <radialGradient id="${uid}-nebula" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.45"/>
        <stop offset="55%" stop-color="#00F5D4" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-hull" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#27407A"/>
        <stop offset="50%" stop-color="#F1F8FF"/>
        <stop offset="100%" stop-color="#4DC7EB"/>
      </linearGradient>
    </defs>

    <circle cx="170" cy="116" r="118" fill="url(#${uid}-nebula)"/>
    ${kzSparkles(s, '#00F5D4', '#F15BB5')}

    <!-- Neural Constellation Filaments -->
    <g opacity="0.55" stroke-linecap="round">
      <line x1="56" y1="62" x2="118" y2="88" stroke="#00F5D4" stroke-width="2" stroke-dasharray="4 5"/>
      <line x1="286" y1="58" x2="224" y2="92" stroke="#F15BB5" stroke-width="2" stroke-dasharray="4 5"/>
      <circle cx="56" cy="62" r="5" fill="#00F5D4"/>
      <circle cx="286" cy="58" r="5" fill="#F15BB5"/>
    </g>

    <!-- Cosmic Seedship Ark -->
    <g transform="translate(170, 122)">
      <g class="kz-bob">
        <!-- Ion Wake -->
        <path d="M-92 0 Q-58 -12 -46 0 Q-58 12 -92 0 Z" fill="#00F5D4" opacity="0.65"/>
        <!-- Main Sleek Outlineless Hull -->
        <rect x="-54" y="-14" width="114" height="28" rx="14" fill="url(#${uid}-hull)"/>
        <!-- Central Biosphere Sphere -->
        <circle cx="6" cy="0" r="24" fill="#1A66B8"/>
        <path d="M-10 -6 Q6 -18 20 -4 Q10 12 -10 8 Z" fill="#5FC47A"/>
        <circle cx="6" cy="0" r="24" fill="none" stroke="#FFF7DC" stroke-width="2" opacity="0.55"/>
        <!-- Forward Ring -->
        <ellipse cx="44" cy="0" rx="8" ry="26" fill="none" stroke="#FFC857" stroke-width="4"/>
      </g>
    </g>

    ${kzBird(94, 210, 0.85, '#00F5D4', '#A855F7', '#FFF7DC', false, 'astronaut')}
    ${kzBird(248, 210, 0.85, '#F15BB5', '#4DC7EB', '#FFC857', true, 'vr')}
  `;
}

/**
 * Renders one of the 5 speculative Future Era scenes.
 * Supports both `(scene, event, uid, palette)` and `(event, uid, palette)` call signatures.
 */
export function renderFutureScene(sceneOrEvent, eventOrUid, uidMaybe, paletteMaybe) {
  let scene;
  let event;
  let uid;
  let palette;

  if (typeof sceneOrEvent === 'string') {
    scene = sceneOrEvent;
    event = eventOrUid;
    uid = uidMaybe || `kzf${++futureUidCounter}`;
    palette = paletteMaybe || event?.palette || ['#A855F7', '#00F5D4', '#FFC857'];
  } else {
    event = sceneOrEvent;
    scene = event?.scene || '';
    uid = eventOrUid || `kzf${++futureUidCounter}`;
    palette = uidMaybe || event?.palette || ['#A855F7', '#00F5D4', '#FFC857'];
  }

  const id = event?.id;
  const title = (event?.title || '').toLowerCase();

  if (scene === 'fusion' || (event?.era === 'unwritten-future' && id === 111) || title.includes('fusion')) {
    return renderFusionScene(event, uid, palette);
  }
  if (scene === 'mars-colony' || (event?.era === 'unwritten-future' && id === 112) || title.includes('lunar') || title.includes('martian')) {
    return renderMarsColonyScene(event, uid, palette);
  }
  if (scene === 'rewilding' || (event?.era === 'unwritten-future' && id === 113) || title.includes('rewilding') || title.includes('biosphere')) {
    return renderRewildingScene(event, uid, palette);
  }
  if (scene === 'dyson-swarm' || (event?.era === 'unwritten-future' && id === 114) || title.includes('dyson')) {
    return renderDysonSwarmScene(event, uid, palette);
  }
  if (scene === 'cosmic-seedship' || (event?.era === 'unwritten-future' && id === 115) || title.includes('seedship') || title.includes('post-biological')) {
    return renderCosmicSeedshipScene(event, uid, palette);
  }
  return null;
}

/**
 * Renders a complete standalone Kurzgesagt SVG diorama for any Future Era milestone.
 */
export function renderFutureEventSVG(event, variant = 'panorama') {
  const uid = `kzf${++futureUidCounter}`;
  const palette = event?.palette || ['#A855F7', '#00F5D4', '#FFC857'];
  const [c1, c2] = palette;
  const isHero = variant === 'hero';
  setCurrentBirdContext(event);

  const inner = renderFutureScene(event?.scene || 'fusion', event, uid, palette) || '';
  const seed = event?.id || 111;
  const skyTop = isHero ? 'transparent' : '#090D2E';
  const skyBot = isHero ? 'transparent' : '#17124A';

  return `
    <svg viewBox="0 0 340 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${event?.title || 'Future Milestone'}">
      <defs>
        <linearGradient id="${uid}-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${skyTop}"/>
          <stop offset="100%" stop-color="${skyBot}"/>
        </linearGradient>
      </defs>
      ${isHero ? '' : `<rect width="340" height="240" rx="18" fill="url(#${uid}-sky)"/>`}
      ${kzCelestialBackdrop('unwritten-future', uid, seed, palette)}
      ${kzRichClouds(seed, c2, c1)}
      <g>${inner}</g>
    </svg>
  `;
}
