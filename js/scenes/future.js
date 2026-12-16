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
} from './helpers.js?v=19';
import { kzCelestialBackdrop, kzRichClouds } from './textures.js?v=8';

let futureUidCounter = 0;

function renderFusionScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 111;
  return `
    <defs>
      <radialGradient id="${uid}-plasma-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.98"/>
        <stop offset="35%" stop-color="${c1}" stop-opacity="0.72"/>
        <stop offset="70%" stop-color="${c3}" stop-opacity="0.26"/>
        <stop offset="100%" stop-color="${c3}" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-torus" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#35569E"/>
        <stop offset="55%" stop-color="#1E3469"/>
        <stop offset="100%" stop-color="#0D1938"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, c1, c2)}
    ${seamlessGround(uid, '#123154', '#08182E', 'city', s)}

    <!-- Upgraded Tilted Solar Supergrid Arrays with Pylons & Grid Cells -->
    <g opacity="0.92">
      <rect x="52" y="182" width="7" height="18" rx="3" fill="#1C3564"/>
      <g transform="translate(56, 174) skewX(-16)">
        <rect x="-28" y="-12" width="56" height="20" rx="4" fill="#136F7A"/>
        <rect x="-28" y="-12" width="56" height="17" rx="4" fill="#1896A0"/>
        <rect x="-24" y="-9" width="21" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.85"/>
        <rect x="1" y="-9" width="23" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.75"/>
        <rect x="-24" y="-1" width="21" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.55"/>
        <rect x="1" y="-1" width="23" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.45"/>
        <line x1="-25" y1="-10" x2="25" y2="-10" stroke="#FFF7DC" stroke-width="1.2" opacity="0.5"/>
      </g>
      <rect x="281" y="182" width="7" height="18" rx="3" fill="#1C3564"/>
      <g transform="translate(284, 174) skewX(16)">
        <rect x="-28" y="-12" width="56" height="20" rx="4" fill="#136F7A"/>
        <rect x="-28" y="-12" width="56" height="17" rx="4" fill="#1896A0"/>
        <rect x="-24" y="-9" width="21" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.85"/>
        <rect x="1" y="-9" width="23" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.75"/>
        <rect x="-24" y="-1" width="21" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.55"/>
        <rect x="1" y="-1" width="23" height="5.5" rx="1.8" fill="#4DC7EB" opacity="0.45"/>
        <line x1="-25" y1="-10" x2="25" y2="-10" stroke="#FFF7DC" stroke-width="1.2" opacity="0.5"/>
      </g>
    </g>

    <!-- Collector-grade Tokamak Fusion Core with D-Shaped Superconducting Coils & Cryostat Struts -->
    <g transform="translate(170, 126)">
      <!-- Ground shadow & heavy 3-tone cryostat pedestal -->
      <ellipse cx="0" cy="58" rx="78" ry="12" fill="#040B1A" opacity="0.5"/>
      <rect x="-64" y="32" width="128" height="24" rx="10" fill="#172A54"/>
      <rect x="-64" y="32" width="128" height="7" rx="4" fill="#32508F" opacity="0.7"/>
      <rect x="-52" y="40" width="104" height="9" rx="4.5" fill="#0A142E"/>
      <!-- Cryogenic coolant conduits & status LEDs -->
      <rect x="-42" y="42.5" width="22" height="4" rx="2" fill="${c1}" opacity="0.85"/>
      <rect x="20" y="42.5" width="22" height="4" rx="2" fill="${c2}" opacity="0.85"/>
      <circle cx="0" cy="44.5" r="3" fill="#FFF7DC"/>

      <!-- Diagonal cryostat support struts -->
      <rect x="-56" y="18" width="12" height="22" rx="4" fill="#2A467D" transform="rotate(-14 -50 28)"/>
      <rect x="44" y="18" width="12" height="22" rx="4" fill="#132649" transform="rotate(14 50 28)"/>

      <!-- Outer vacuum vessel torus (3-tone cel-shaded) -->
      <rect x="-70" y="-42" width="140" height="84" rx="42" fill="url(#${uid}-torus)"/>
      <path d="M-50 -39 L50 -39" stroke="#72EFDD" stroke-width="2.6" stroke-linecap="round" opacity="0.45"/>
      <rect x="-56" y="-30" width="112" height="60" rx="30" fill="#08132B"/>

      <!-- Glowing deuterium-tritium plasma torus -->
      <circle cx="0" cy="0" r="68" fill="url(#${uid}-plasma-glow)"/>
      <g class="kz-pulse-soft">
        <rect x="-48" y="-20" width="96" height="40" rx="20" fill="${c3}" opacity="0.8"/>
        <rect x="-40" y="-13" width="80" height="26" rx="13" fill="${c1}" opacity="0.92"/>
        <rect x="-28" y="-6.5" width="56" height="13" rx="6.5" fill="#FFF7DC"/>
      </g>

      <!-- 4 Sculpted D-Shaped Superconducting Toroidal Field Coils wrapping vessel -->
      ${[-44, -16, 16, 44].map((cx) => `
        <g transform="translate(${cx}, 0)">
          <rect x="-6.5" y="-45" width="13" height="90" rx="6.5" fill="#1C3564"/>
          <rect x="-6.5" y="-45" width="5" height="90" rx="3" fill="#4B72B8" opacity="0.75"/>
          <rect x="2.5" y="-45" width="4" height="90" rx="2" fill="#0A142E" opacity="0.6"/>
          <!-- Window slot showing plasma through coil -->
          <rect x="-3.5" y="-13" width="7" height="26" rx="3.5" fill="${c1}" opacity="0.85"/>
          <rect x="-1.8" y="-8" width="3.6" height="16" rx="1.8" fill="#FFF7DC"/>
          <!-- Coil top & bottom clamp bolts -->
          <circle cx="0" cy="-36" r="2.2" fill="${c2}"/>
          <circle cx="0" cy="36" r="2.2" fill="${c2}"/>
        </g>
      `).join('')}

      <!-- Helical magnetic confinement field lines -->
      <g class="kz-spin-slow" opacity="0.82">
        <ellipse cx="0" cy="0" rx="58" ry="22" fill="none" stroke="${c2}" stroke-width="2.6" stroke-dasharray="10 8" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="22" ry="58" fill="none" stroke="${c1}" stroke-width="2.2" stroke-dasharray="8 10" stroke-linecap="round"/>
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
      <radialGradient id="${uid}-dome-glass" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.5"/>
        <stop offset="45%" stop-color="#4DC7EB" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#1A66B8" stop-opacity="0.14"/>
      </radialGradient>
      <linearGradient id="${uid}-mars-ground" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#E06D44"/>
        <stop offset="100%" stop-color="#8C2F27"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, '#FFF7DC', c2)}
    <!-- Distant Earth & Phobos in Martian sky (3-tone) -->
    <circle cx="66" cy="52" r="10.5" fill="#4DC7EB" opacity="0.9"/>
    <circle cx="63" cy="49" r="4.2" fill="#5FC47A" opacity="0.9"/>
    <circle cx="62" cy="48" r="1.8" fill="#FFFFFF" opacity="0.7"/>
    <circle cx="272" cy="46" r="14.5" fill="#C97B63" opacity="0.72"/>
    <circle cx="268" cy="43" r="4.2" fill="#8C4A3A" opacity="0.55"/>
    <circle cx="277" cy="50" r="3" fill="#8C4A3A" opacity="0.45"/>

    <!-- Martian curved terrain & crater basins -->
    <path d="M0 184 Q90 166 180 180 T340 176 L340 240 L0 240 Z" fill="url(#${uid}-mars-ground)"/>
    <ellipse cx="78" cy="202" rx="34" ry="8" fill="#6D201B" opacity="0.45"/>
    <ellipse cx="266" cy="208" rx="40" ry="9" fill="#6D201B" opacity="0.4"/>

    <!-- Pressurized connecting airlock tunnel to secondary habitat -->
    <rect x="206" y="176" width="32" height="12" rx="4" fill="#3B5487"/>
    <rect x="206" y="176" width="32" height="4" rx="2" fill="#7D96C2" opacity="0.65"/>

    <!-- Collector-grade Geodesic Mars Biodome -->
    <g transform="translate(154, 182)">
      <ellipse cx="0" cy="6" rx="72" ry="11" fill="#4B1312" opacity="0.45"/>

      <!-- Lush interior habitat: terraced green floor, pond & multi-species trees -->
      <ellipse cx="0" cy="-4" rx="54" ry="7" fill="#3A9D62"/>
      <ellipse cx="4" cy="-3" rx="18" ry="3.5" fill="#4DC7EB" opacity="0.85"/>
      ${kzTree(-24, -4, 0.56, '#6B3423', '#5FC47A', '#3A9D62', 'round')}
      ${kzTree(18, -4, 0.66, '#6B3423', '#00E07A', '#1896A0', 'round')}
      ${kzTree(-2, -5, 0.44, '#6B3423', '#7CFF6B', '#009E60', 'pine')}

      <!-- Transparent dome glass envelope -->
      <path d="M-60 -4 A60 60 0 0 1 60 -4 Z" fill="url(#${uid}-dome-glass)"/>

      <!-- Intricate geodesic dome structural ribs (arcs & latitude ring) -->
      <path d="M-60 -4 A60 60 0 0 1 60 -4" fill="none" stroke="#B8EEFF" stroke-width="2.5" opacity="0.72"/>
      <path d="M-26 -4 A28 60 0 0 1 0 -64 A28 60 0 0 1 26 -4" fill="none" stroke="#B8EEFF" stroke-width="1.6" opacity="0.5"/>
      <line x1="0" y1="-64" x2="0" y2="-4" stroke="#B8EEFF" stroke-width="1.5" opacity="0.45"/>
      <path d="M-50 -32 Q0 -20 50 -32" fill="none" stroke="#B8EEFF" stroke-width="1.5" opacity="0.5"/>
      <path d="M-32 -52 Q0 -44 32 -52" fill="none" stroke="#B8EEFF" stroke-width="1.4" opacity="0.45"/>

      <!-- 3-Tone pressurized titanium foundation ring & front airlock hatch -->
      <rect x="-64" y="-7" width="128" height="16" rx="7" fill="#2A3B63"/>
      <rect x="-64" y="-7" width="128" height="5" rx="3" fill="#5D78B0" opacity="0.65"/>
      <rect x="-64" y="4" width="128" height="5" rx="2.5" fill="#111C38" opacity="0.6"/>
      <!-- Glowing airlock bay door -->
      <rect x="-12" y="-12" width="24" height="16" rx="5" fill="#182C58"/>
      <rect x="-8" y="-8" width="16" height="9" rx="3" fill="#FFC857"/>
      <circle cx="0" cy="-14" r="2.5" fill="#00F5D4"/>

      <!-- Curved sunlit glass specular highlight -->
      <path d="M-46 -20 A48 48 0 0 1 -10 -52" fill="none" stroke="#FFF7DC" stroke-width="3.8" stroke-linecap="round" opacity="0.68"/>
    </g>

    <!-- Secondary Habitat Pod + Ribbed Solar Wing -->
    <g transform="translate(248, 184)">
      <ellipse cx="0" cy="4" rx="28" ry="6" fill="#4B1312" opacity="0.38"/>
      <path d="M-24 -2 A24 24 0 0 1 24 -2 Z" fill="url(#${uid}-dome-glass)"/>
      <path d="M-24 -2 A24 24 0 0 1 24 -2" fill="none" stroke="#B8EEFF" stroke-width="1.8" opacity="0.65"/>
      <line x1="0" y1="-26" x2="0" y2="-2" stroke="#B8EEFF" stroke-width="1.3" opacity="0.45"/>
      <rect x="-27" y="-5" width="54" height="11" rx="5" fill="#24355B"/>
      <rect x="-27" y="-5" width="54" height="3.5" rx="2" fill="#4F6B9E" opacity="0.65"/>
      <!-- Solar array wing -->
      <rect x="24" y="-19" width="34" height="14" rx="4" fill="#136F7A"/>
      <rect x="27" y="-16" width="12" height="8" rx="1.8" fill="#4DC7EB" opacity="0.85"/>
      <rect x="42" y="-16" width="13" height="8" rx="1.8" fill="#4DC7EB" opacity="0.7"/>
    </g>

    <!-- Collector-grade Reusable Mars Lander -->
    <g transform="translate(64, 150)">
      <g class="kz-bob">
        <!-- Thruster exhaust glow & dust ring -->
        <ellipse class="kz-pulse-soft" cx="0" cy="31" rx="16" ry="5.5" fill="#FFC857" opacity="0.6"/>
        <ellipse cx="0" cy="31" rx="9" ry="3" fill="#FFF7DC" opacity="0.8"/>

        <!-- Articulated landing struts & footpads -->
        <line x1="-10" y1="16" x2="-20" y2="30" stroke="#B8EEFF" stroke-width="3" stroke-linecap="round"/>
        <line x1="10" y1="16" x2="20" y2="30" stroke="#B8EEFF" stroke-width="3" stroke-linecap="round"/>
        <rect x="-24" y="29" width="8" height="3" rx="1.5" fill="#FF8F4A"/>
        <rect x="16" y="29" width="8" height="3" rx="1.5" fill="#FF8F4A"/>

        <!-- 3-Tone Lander Fuselage -->
        <rect x="-11" y="-24" width="22" height="46" rx="10" fill="#EBF4FF"/>
        <rect x="-11" y="-24" width="8" height="46" rx="4" fill="#FFFFFF"/>
        <rect x="4" y="-24" width="7" height="46" rx="4" fill="#B5CBE8"/>
        <path d="M-11 -12 Q0 -36 11 -12 Z" fill="${c1}"/>
        <path d="M-11 -12 Q-3 -32 0 -28 L0 -12 Z" fill="#FFF7DC" opacity="0.45"/>

        <!-- Porthole & side RCS thruster pods -->
        <circle cx="0" cy="-4" r="6" fill="#102348"/>
        <circle cx="0" cy="-4" r="4.2" fill="#4DC7EB"/>
        <circle cx="-1.5" cy="-5.5" r="1.5" fill="#FFFFFF"/>
        <rect x="-16" y="10" width="6" height="13" rx="3" fill="#FF8F4A"/>
        <rect x="10" y="10" width="6" height="13" rx="3" fill="#D96B2B"/>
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
        <stop offset="0%" stop-color="#4DC7EB" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#4DC7EB" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-earth-ocean" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#4DC7EB"/>
        <stop offset="55%" stop-color="#2176FF"/>
        <stop offset="100%" stop-color="#113A7A"/>
      </linearGradient>
    </defs>

    ${kzSparkles(s, '#5FC47A', '#4DC7EB')}
    ${kzCloud(66, 56, 0.85, '#F1F8FF', 0.28)}
    ${kzCloud(276, 64, 0.78, '#4DC7EB', 0.25)}

    <!-- Luminous Living Earth Biosphere (3-Tone Cel-Shaded) -->
    <g transform="translate(170, 152)">
      <circle cx="0" cy="0" r="92" fill="url(#${uid}-earth-glow)"/>
      <circle class="kz-pulse-soft" cx="0" cy="0" r="72" fill="none" stroke="#00F5D4" stroke-width="2" stroke-dasharray="10 8" opacity="0.45"/>

      <!-- Planet ocean sphere -->
      <circle cx="0" cy="0" r="64" fill="url(#${uid}-earth-ocean)"/>

      <!-- Lush multi-tone rewilded continents with sunlit highlands -->
      <path d="M-46 -22 Q-20 -46 10 -30 Q28 -20 18 4 Q-6 20 -36 4 Z" fill="#5FC47A"/>
      <path d="M-36 -20 Q-16 -36 4 -24 Q10 -12 -14 -4 Q-32 -6 -36 -20 Z" fill="#8CE99A" opacity="0.65"/>
      <path d="M16 14 Q42 8 48 28 Q34 50 12 36 Z" fill="#3A9D62"/>
      <path d="M-38 24 Q-16 18 -10 38 Q-24 54 -40 38 Z" fill="#5FC47A"/>

      <!-- Atmospheric cloud swirls -->
      <rect x="-48" y="-8" width="28" height="5.5" rx="2.8" fill="#FFFFFF" opacity="0.72"/>
      <rect x="8" y="-18" width="32" height="5.5" rx="2.8" fill="#FFFFFF" opacity="0.68"/>
      <rect x="-12" y="28" width="26" height="5" rx="2.5" fill="#E0F7FF" opacity="0.62"/>

      <!-- Cool right/bottom terminator shadow & sunlit rim arc -->
      <path d="M30 -56 A64 64 0 0 1 -32 56 A54 54 0 0 0 30 -56 Z" fill="#071836" opacity="0.34"/>
      <path d="M-48 -38 A60 60 0 0 1 36 -48" fill="none" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>

      <!-- Flourishing canopy trees along top biosphere horizon arc -->
      ${kzTree(-26, -55, 0.48, '#6B3423', '#00E07A', '#3A9D62', 'round')}
      ${kzTree(4, -62, 0.56, '#6B3423', '#5FC47A', '#1896A0', 'round')}
      ${kzTree(28, -52, 0.46, '#6B3423', '#00E07A', '#3A9D62', 'pine')}
    </g>

    <!-- Orbital Carbon-Drawdown & Solar Satellites (proper inner-group animation nesting) -->
    <g transform="translate(74, 96)">
      <g class="kz-bob">
        <!-- Gentle green carbon-drawdown beam -->
        <polygon points="10,6 46,32 34,42 4,10" fill="#00E07A" opacity="0.16"/>
        <!-- Multi-cell solar wings -->
        <rect x="-36" y="-5" width="20" height="10" rx="3" fill="#1896A0"/>
        <rect x="-34" y="-3" width="16" height="6" rx="1.5" fill="#4DC7EB"/>
        <rect x="16" y="-5" width="20" height="10" rx="3" fill="#1896A0"/>
        <rect x="18" y="-3" width="16" height="6" rx="1.5" fill="#4DC7EB"/>
        <!-- 3-Tone satellite bus & parabolic collector -->
        <rect x="-15" y="-6.5" width="30" height="13" rx="6" fill="#EBF4FF"/>
        <rect x="-15" y="-6.5" width="30" height="4.5" rx="2.5" fill="#FFFFFF"/>
        <circle cx="0" cy="0" r="4" fill="#00E07A"/>
        <circle cx="-1" cy="-1" r="1.5" fill="#FFF7DC"/>
      </g>
    </g>
    <g transform="translate(268, 102)">
      <g class="kz-bob" style="animation-delay:0.9s">
        <polygon points="-10,6 -46,32 -34,42 -4,10" fill="#4DC7EB" opacity="0.16"/>
        <rect x="-34" y="-5" width="18" height="10" rx="3" fill="#3A9D62"/>
        <rect x="-32" y="-3" width="14" height="6" rx="1.5" fill="#5FC47A"/>
        <rect x="16" y="-5" width="18" height="10" rx="3" fill="#3A9D62"/>
        <rect x="18" y="-3" width="14" height="6" rx="1.5" fill="#5FC47A"/>
        <rect x="-15" y="-6.5" width="30" height="13" rx="6" fill="#EBF4FF"/>
        <rect x="-15" y="-6.5" width="30" height="4.5" rx="2.5" fill="#FFFFFF"/>
        <circle cx="0" cy="0" r="4" fill="#FFC857"/>
        <circle cx="-1" cy="-1" r="1.5" fill="#FFF7DC"/>
      </g>
    </g>

    ${kzBird(88, 212, 0.85, '#5FC47A', '#1896A0', '#FFC857', false, 'farmer')}
    ${kzBird(252, 212, 0.85, '#4DC7EB', '#1A66B8', '#FFF7DC', true, 'flask')}
  `;
}

function renderDysonSwarmScene(event, uid, [c1, c2, c3]) {
  const s = event?.id || 114;
  const collectors = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
    const rad = (deg * Math.PI) / 180;
    const x = Math.round(Math.cos(rad) * 78);
    const y = Math.round(Math.sin(rad) * 29);
    const col = idx % 2 === 0 ? '#4DC7EB' : '#A855F7';
    const hi = idx % 2 === 0 ? '#B8FFF5' : '#E6D4FF';
    return `
      <g transform="translate(${x}, ${y}) rotate(${deg})">
        <polygon points="-10,-3 0,-6 10,-3 10,3 0,6 -10,3" fill="${col}"/>
        <polygon points="-8,-2 0,-4.5 8,-2 0,0" fill="${hi}" opacity="0.75"/>
        <circle cx="0" cy="0" r="2" fill="#FFF7DC"/>
      </g>
    `;
  }).join('');

  return `
    <defs>
      <radialGradient id="${uid}-star-corona" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF7DC" stop-opacity="1"/>
        <stop offset="32%" stop-color="#FFC857" stop-opacity="0.9"/>
        <stop offset="65%" stop-color="#FF8F4A" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#FF8F4A" stop-opacity="0"/>
      </radialGradient>
    </defs>

    ${kzSparkles(s, '#FFC857', '#4DC7EB')}

    <!-- Central Star & Collector-grade Dyson Swarm Megastructure -->
    <g transform="translate(162, 122)">
      <circle cx="0" cy="0" r="94" fill="url(#${uid}-star-corona)"/>

      <!-- Nested orbital megastructure guide rings -->
      <ellipse cx="0" cy="0" rx="86" ry="32" fill="none" stroke="#1A66B8" stroke-width="3.2" opacity="0.5" transform="rotate(-18)"/>
      <ellipse cx="0" cy="0" rx="70" ry="25" fill="none" stroke="#FFC857" stroke-width="1.6" stroke-dasharray="5 6" opacity="0.55" transform="rotate(-18)"/>

      <!-- Solar prominence loops -->
      <path d="M-28 -18 Q-44 -28 -34 -6" fill="none" stroke="#FF8F4A" stroke-width="3" stroke-linecap="round" opacity="0.75"/>
      <path d="M26 20 Q42 30 34 8" fill="none" stroke="#FFC857" stroke-width="2.6" stroke-linecap="round" opacity="0.75"/>

      <!-- Multi-layered Radiant Star with granulation spots -->
      <circle cx="0" cy="0" r="35" fill="#FF8F4A"/>
      <circle cx="-2" cy="-2" r="33" fill="#FFC857"/>
      <circle cx="-9" cy="-9" r="19" fill="#FFF7DC" opacity="0.88"/>
      <circle cx="14" cy="10" r="6" fill="#FF8F4A" opacity="0.45"/>
      <circle cx="-12" cy="14" r="4.5" fill="#FF8F4A" opacity="0.38"/>

      <!-- Orbiting 12-Petal Faceted Dyson Collector Swarm -->
      <g transform="rotate(-18)">
        <g class="kz-spin-slow">
          ${collectors}
        </g>
      </g>

      <!-- Secondary perpendicular energy-beaming swarm ring -->
      <g transform="rotate(24)">
        <ellipse cx="0" cy="0" rx="64" ry="22" fill="none" stroke="#00F5D4" stroke-width="2.2" stroke-dasharray="6 8" opacity="0.72"/>
        <circle cx="-64" cy="0" r="4.5" fill="#00F5D4"/>
        <circle cx="64" cy="0" r="4.5" fill="#FFC857"/>
      </g>
    </g>

    <!-- Collector-grade Interstellar Photonic Laser-Sail Probe -->
    <g transform="translate(274, 62) rotate(-25)">
      <g class="kz-bob">
        <!-- Focused cyan propulsion laser beam -->
        <line x1="-88" y1="24" x2="-6" y2="0" stroke="#00F5D4" stroke-width="5" stroke-linecap="round" opacity="0.28"/>
        <line x1="-88" y1="24" x2="-6" y2="0" stroke="#B8FFF5" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
        <!-- Faceted reflective solar sail wings -->
        <path d="M-10 -20 Q18 0 -10 20 Q-2 0 -10 -20 Z" fill="#D8E6FF"/>
        <path d="M-10 -20 Q18 0 2 0 Q-4 -8 -10 -20 Z" fill="#FFFFFF"/>
        <line x1="-10" y1="0" x2="10" y2="0" stroke="#4DC7EB" stroke-width="1.6"/>
        <!-- Golden payload bus & sensor mast -->
        <rect x="2" y="-3.5" width="12" height="7" rx="3.5" fill="#FFC857"/>
        <circle cx="14" cy="0" r="2.5" fill="#FFF7DC"/>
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
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.48"/>
        <stop offset="55%" stop-color="#00F5D4" stop-opacity="0.2"/>
        <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-hull" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#FFFFFF"/>
        <stop offset="48%" stop-color="#D8E6FF"/>
        <stop offset="100%" stop-color="#27407A"/>
      </linearGradient>
    </defs>

    <circle cx="170" cy="116" r="122" fill="url(#${uid}-nebula)"/>
    ${kzSparkles(s, '#00F5D4', '#F15BB5')}

    <!-- Neural Constellation Filaments & Glowing Star Nodes -->
    <g opacity="0.68" stroke-linecap="round">
      <line x1="56" y1="62" x2="118" y2="88" stroke="#00F5D4" stroke-width="2" stroke-dasharray="4 5"/>
      <line x1="286" y1="58" x2="224" y2="92" stroke="#F15BB5" stroke-width="2" stroke-dasharray="4 5"/>
      <circle cx="56" cy="62" r="6" fill="#00F5D4"/>
      <circle cx="54.5" cy="60.5" r="2.2" fill="#FFFFFF"/>
      <circle cx="286" cy="58" r="6" fill="#F15BB5"/>
      <circle cx="284.5" cy="56.5" r="2.2" fill="#FFF7DC"/>
    </g>

    <!-- Collector-grade Interstellar Cosmic Seedship Ark -->
    <g transform="translate(170, 122)">
      <g class="kz-bob">
        <!-- Layered Magnetoplasmadynamic Ion Wake -->
        <path class="kz-pulse-soft" d="M-108 0 Q-66 -17 -48 0 Q-66 17 -108 0 Z" fill="#00F5D4" opacity="0.42"/>
        <path d="M-92 0 Q-62 -10 -48 0 Q-62 10 -92 0 Z" fill="#4DC7EB" opacity="0.78"/>
        <path d="M-74 0 Q-56 -5 -48 0 Q-56 5 -74 0 Z" fill="#FFF7DC" opacity="0.92"/>

        <!-- Twin swept heat-radiator fins (top & bottom) -->
        <polygon points="-44,-14 -26,-38 2,-32 -12,-14" fill="#A855F7"/>
        <polygon points="-40,-14 -25,-34 -6,-30 -16,-14" fill="#D8B4FE" opacity="0.45"/>
        <polygon points="-44,14 -26,38 2,32 -12,14" fill="#6F2DBD"/>
        <polygon points="-40,14 -25,34 -6,30 -16,14" fill="#A855F7" opacity="0.65"/>

        <!-- Rear magnetic nozzle bell -->
        <polygon points="-58,-11 -48,-15 -48,15 -58,11" fill="#1C3564"/>
        <rect x="-56" y="-8" width="4" height="16" rx="2" fill="#00F5D4"/>

        <!-- Main Sleek 3-Tone Armored Hull Spine -->
        <rect x="-52" y="-15" width="118" height="30" rx="15" fill="url(#${uid}-hull)"/>
        <line x1="-44" y1="-9" x2="54" y2="-9" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.75"/>
        <!-- Hull armor seams & illuminated cabin portholes -->
        <circle cx="-32" cy="0" r="2.6" fill="#00F5D4"/>
        <circle cx="-22" cy="0" r="2.6" fill="#FFC857"/>
        <circle cx="36" cy="0" r="2.6" fill="#00F5D4"/>

        <!-- Central Geodesic O'Neill Biosphere Sphere (3-tone cel-shaded) -->
        <circle cx="6" cy="0" r="27" fill="#113A7A"/>
        <circle cx="4" cy="-2" r="25" fill="#1A66B8"/>
        <path d="M-12 -6 Q6 -20 22 -4 Q12 14 -12 10 Z" fill="#5FC47A"/>
        <path d="M-8 -6 Q4 -15 14 -5 Q6 4 -8 2 Z" fill="#8CE99A" opacity="0.7"/>
        <rect x="-14" y="6" width="18" height="4" rx="2" fill="#FFFFFF" opacity="0.65"/>
        <path d="M-14 -14 A22 22 0 0 1 16 -18" fill="none" stroke="#FFF7DC" stroke-width="2.6" stroke-linecap="round" opacity="0.7"/>
        <circle cx="6" cy="0" r="27" fill="none" stroke="#B8EEFF" stroke-width="2.2" opacity="0.65"/>

        <!-- Forward Golden Electromagnetic Bussard Ramscoop Ring -->
        <ellipse cx="48" cy="0" rx="9" ry="30" fill="none" stroke="#B8761A" stroke-width="6.5"/>
        <ellipse cx="47" cy="0" rx="9" ry="30" fill="none" stroke="#FFC857" stroke-width="4"/>
        <path d="M44 -26 A9 28 0 0 1 44 26" fill="none" stroke="#FFF7DC" stroke-width="1.6" opacity="0.75"/>
        <!-- Forward sensor spire -->
        <rect x="58" y="-3" width="18" height="6" rx="3" fill="#00F5D4"/>
        <circle cx="76" cy="0" r="3.5" fill="#FFF7DC"/>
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
