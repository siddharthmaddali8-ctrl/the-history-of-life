// Bespoke Kurzgesagt Flat-Vector Dioramas for Cosmic & Life (13.8B YA -> 2M YA)
// and Deep Future Far-Horizon (100,000 CE -> 10^100 YA).
// 100% outlineless 3-tone cel-shaded geometry, inner-group animations & seamlessGround integration.

import { kzBird, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=19';

export function renderCosmicScene(event, uid, [c1, c2, c3]) {
  const s = event.id || 201;
  const scene = event.scene;

  switch (scene) {
    case 'big-bang':
      return `
        ${kzSparkles(s, '#FFE066', '#FF5E7E')}
        ${seamlessGround(uid, '#3B1868', '#0D0624', 'cosmic', s)}
        <g transform="translate(170, 134)">
          <g class="kz-spin-slow" opacity="0.72">
            <circle cx="0" cy="0" r="82" fill="none" stroke="${c3}" stroke-width="2" stroke-dasharray="10 12"/>
            <ellipse cx="0" cy="0" rx="94" ry="34" fill="none" stroke="${c2}" stroke-width="2.5" stroke-dasharray="16 10" transform="rotate(-24)"/>
            <ellipse cx="0" cy="0" rx="94" ry="34" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="12 10" transform="rotate(28)"/>
          </g>
          <g class="kz-pulse-soft">
            <circle cx="0" cy="0" r="64" fill="${c3}" opacity="0.28"/>
            <circle cx="0" cy="0" r="46" fill="${c2}" opacity="0.52"/>
            <circle cx="0" cy="0" r="30" fill="${c1}" opacity="0.88"/>
            <circle cx="0" cy="0" r="16" fill="#FFFFFF"/>
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
              const rad = (a * Math.PI) / 180;
              const len = i % 2 === 0 ? 74 : 52;
              return `<line x1="0" y1="0" x2="${Math.round(Math.cos(rad) * len)}" y2="${Math.round(Math.sin(rad) * len)}" stroke="${i % 2 === 0 ? '#FFF7DC' : c2}" stroke-width="${i % 2 === 0 ? 3.5 : 2.2}" stroke-linecap="round" opacity="0.85"/>`;
            }).join('')}
          </g>
        </g>
      `;

    case 'first-stars':
      return `
        ${kzSparkles(s, '#4DC7EB', '#FFF7DC')}
        ${seamlessGround(uid, '#1E2A68', '#080C26', 'cosmic', s)}
        <!-- Primordial hydrogen nebula wisps -->
        <ellipse cx="110" cy="146" rx="76" ry="34" fill="#9B5CFF" opacity="0.22" transform="rotate(-14 110 146)"/>
        <ellipse cx="226" cy="130" rx="68" ry="30" fill="#00D4E6" opacity="0.22" transform="rotate(18 226 130)"/>
        <!-- Colossal Population III Blue Supergiant -->
        <g transform="translate(170, 128)">
          <g class="kz-pulse-soft">
            <circle cx="0" cy="0" r="62" fill="#4DC7EB" opacity="0.22"/>
            <circle cx="0" cy="0" r="40" fill="#3A86FF"/>
            <path d="M-8 -38 A40 40 0 0 1 36 16 A32 32 0 0 1 -8 -38 Z" fill="#182C6E" opacity="0.35"/>
            <circle cx="0" cy="0" r="24" fill="#B8F6FF"/>
            <circle cx="-8" cy="-8" r="10" fill="#FFFFFF" opacity="0.9"/>
            <path d="M0 -72 Q4 -12 72 0 Q4 12 0 72 Q-4 12 -72 0 Q-4 -12 0 -72 Z" fill="#FFF7DC" opacity="0.45"/>
          </g>
        </g>
        <circle class="kz-twinkle" cx="84" cy="112" r="9" fill="#FFF7DC"/>
        <circle class="kz-twinkle" style="animation-delay:0.5s" cx="258" cy="154" r="7" fill="#FFE066"/>
      `;

    case 'milky-way':
      return `
        ${kzSparkles(s, '#00F5D4', '#FFC857')}
        ${seamlessGround(uid, '#2A1658', '#080A24', 'cosmic', s)}
        <g transform="translate(170, 134) rotate(-18)">
          <g class="kz-spin-slow">
            <ellipse cx="0" cy="0" rx="108" ry="44" fill="#9B5CFF" opacity="0.24"/>
            <path d="M-92 8 C-62 -36 18 -40 74 -12 C94 -2 98 18 70 26 C26 38 -48 32 -86 12" fill="none" stroke="#4DC7EB" stroke-width="11" stroke-linecap="round" opacity="0.65"/>
            <path d="M92 -8 C62 36 -18 40 -74 12 C-94 2 -98 -18 -70 -26 C-26 -38 48 -32 86 -12" fill="none" stroke="#F15BB5" stroke-width="9" stroke-linecap="round" opacity="0.58"/>
            <ellipse cx="0" cy="0" rx="34" ry="18" fill="#FFE066" opacity="0.88"/>
            <ellipse cx="0" cy="0" rx="18" ry="10" fill="#FFFFFF"/>
            <circle cx="-54" cy="-14" r="3.5" fill="#FFF7DC"/>
            <circle cx="58" cy="16" r="4" fill="#00F5D4"/>
            <circle cx="28" cy="-24" r="3" fill="#FFC857"/>
            <circle cx="-32" cy="22" r="3.2" fill="#FF99C8"/>
          </g>
        </g>
      `;

    case 'earth-birth':
      return `
        ${kzSparkles(s, '#FFC857', '#FF6B2B')}
        ${seamlessGround(uid, '#5C1E28', '#14081E', 'volcanic', s)}
        <!-- Molten Proto-Earth + Theia Impact Debris Ring & Baby Moon -->
        <g transform="translate(154, 140)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="56" fill="#3B1A2E"/>
            <path d="M0 -56 A56 56 0 0 1 0 56 A42 56 0 0 1 0 -56 Z" fill="#180A20" opacity="0.45"/>
            <!-- Glowing lava fissures -->
            <path d="M-42 -18 Q-12 -6 16 -24 Q34 -10 44 12" fill="none" stroke="#FF6B2B" stroke-width="7" stroke-linecap="round"/>
            <path d="M-36 16 Q-4 4 28 24" fill="none" stroke="#FFC857" stroke-width="5.5" stroke-linecap="round"/>
            <path d="M-24 -34 Q2 -20 12 6" fill="none" stroke="#FFE066" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M-36 -38 A48 48 0 0 1 24 -44" fill="none" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
          </g>
        </g>
        <!-- Orbiting Moon & debris ring -->
        <ellipse cx="164" cy="142" rx="104" ry="26" fill="none" stroke="#FF8F4A" stroke-width="3" stroke-dasharray="8 8" opacity="0.6" transform="rotate(-16 164 142)"/>
        <g transform="translate(262, 108)">
          <g class="kz-bob" style="animation-delay:0.8s">
            <circle cx="0" cy="0" r="20" fill="#E6D5B8"/>
            <path d="M4 -19 A20 20 0 0 1 4 19 A14 20 0 0 1 4 -19 Z" fill="#9E8B70" opacity="0.5"/>
            <circle cx="-6" cy="-5" r="4.5" fill="#BFA98A"/>
            <circle cx="5" cy="6" r="3.5" fill="#9E8B70"/>
          </g>
        </g>
      `;

    case 'first-life':
      return `
        ${kzSparkles(s, '#00F5D4', '#7CFF6B')}
        ${seamlessGround(uid, '#0D4A5C', '#041A2E', 'ocean', s)}
        <!-- Deep-sea hydrothermal mineral chimney -->
        <path d="M126 244 L144 146 L196 146 L214 244 Z" fill="#1F345C"/>
        <path d="M170 146 L196 146 L214 244 L170 244 Z" fill="#0F1B38" opacity="0.55"/>
        <ellipse cx="170" cy="146" rx="26" ry="7" fill="#00F5D4" opacity="0.75"/>
        <!-- Glowing mineral plume & LUCA microbial cells -->
        <g class="kz-float-up">
          <circle cx="156" cy="112" r="15" fill="#00F5D4" opacity="0.88"/>
          <circle cx="156" cy="112" r="7" fill="#7CFF6B"/>
          <circle cx="152" cy="108" r="2.8" fill="#FFFFFF" opacity="0.85"/>
        </g>
        <g class="kz-float-up" style="animation-delay:0.6s">
          <circle cx="192" cy="88" r="12" fill="#7CFF6B" opacity="0.9"/>
          <circle cx="192" cy="88" r="5" fill="#FFE066"/>
          <circle cx="189" cy="85" r="2.2" fill="#FFFFFF" opacity="0.85"/>
        </g>
        <g class="kz-float-up" style="animation-delay:1.1s">
          <ellipse cx="130" cy="82" rx="14" ry="8" fill="#4DC7EB" transform="rotate(-24 130 82)"/>
          <circle cx="130" cy="82" r="3.5" fill="#FFF7DC"/>
        </g>
      `;

    case 'great-oxidation':
      return `
        ${kzSparkles(s, '#4DC7EB', '#00F5D4')}
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', s)}
        <!-- Ancient Stromatolite mounds releasing shimmering O2 bubbles -->
        <ellipse cx="108" cy="236" rx="34" ry="20" fill="#1E6B52"/>
        <ellipse cx="170" cy="232" rx="44" ry="26" fill="#00A878"/>
        <ellipse cx="234" cy="238" rx="32" ry="18" fill="#1E6B52"/>
        <path d="M138 226 Q170 212 202 226" stroke="#7CFF6B" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Rising luminous O2 bubbles forming a blue ozone halo -->
        ${[[116, 162, 13], [156, 118, 18], [198, 146, 15], [174, 78, 11], [232, 110, 12]].map(([bx, by, br], i) => `
          <g class="kz-float-up" style="animation-delay:${(i * 0.45).toFixed(2)}s">
            <circle cx="${bx}" cy="${by}" r="${br}" fill="#4DC7EB" opacity="0.42"/>
            <circle cx="${bx}" cy="${by}" r="${(br * 0.85).toFixed(1)}" fill="none" stroke="#B8F6FF" stroke-width="2" opacity="0.85"/>
            <circle cx="${bx - br * 0.3}" cy="${by - br * 0.3}" r="${(br * 0.24).toFixed(1)}" fill="#FFFFFF" opacity="0.9"/>
          </g>
        `).join('')}
      `;

    case 'cambrian':
      return `
        ${kzSparkles(s, '#FF5E7E', '#00F5D4')}
        ${seamlessGround(uid, '#0077B6', '#03045E', 'ocean', s)}
        <!-- Stylized Kurzgesagt Armored Trilobite & Swimming Anomalocaris -->
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <!-- Trilobite cephalon & segmented thorax -->
            <path d="M-56 10 C-56 -32 56 -32 56 10 Z" fill="#FF8F4A"/>
            <path d="M0 -22 C36 -22 56 -6 56 10 L0 10 Z" fill="#C94A38" opacity="0.4"/>
            <rect x="-46" y="8" width="92" height="14" rx="7" fill="#FFC857"/>
            <rect x="-40" y="20" width="80" height="13" rx="6.5" fill="#FF8F4A"/>
            <rect x="-30" y="31" width="60" height="12" rx="6" fill="#FF5E7E"/>
            <!-- Iconic compound eyes -->
            <ellipse cx="-24" cy="-6" rx="9" ry="6" fill="#0B1333"/>
            <circle cx="-26" cy="-7" r="2.6" fill="#00F5D4"/>
            <ellipse cx="24" cy="-6" rx="9" ry="6" fill="#0B1333"/>
            <circle cx="22" cy="-7" r="2.6" fill="#00F5D4"/>
            <!-- Antennae -->
            <path d="M-30 -20 Q-48 -42 -66 -34" stroke="#FFE066" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M30 -20 Q48 -42 66 -34" stroke="#FFE066" stroke-width="3" stroke-linecap="round" fill="none"/>
          </g>
        </g>
      `;

    case 'land-walk':
      return `
        ${kzSparkles(s, '#7CFF6B', '#00D4E6')}
        ${kzTree(58, 238, 0.92, '#5C2D1E', '#00E07A', '#009E60', 'palm')}
        ${kzTree(282, 238, 0.88, '#5C2D1E', '#7CFF6B', '#00A878', 'pine')}
        ${seamlessGround(uid, '#00B86B', '#0D5C54', 'hills', s)}
        <!-- Shimmering Devonian tidal pool on left -->
        <ellipse cx="76" cy="236" rx="56" ry="12" fill="#00D4E6" opacity="0.72"/>
        <!-- Tiktaalik lobe-finned fish stepping onto land -->
        <g transform="translate(178, 206)">
          <g class="kz-bob">
            <!-- Muscular fin-legs -->
            <path d="M-16 14 L-26 32 L-14 34" stroke="#00A878" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <path d="M22 14 L32 32 L44 34" stroke="#00A878" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <!-- Sculpted 3-tone Tiktaalik body & tail fin -->
            <path d="M-76 6 L-44 -8 L-44 22 Z" fill="#00D4E6"/>
            <ellipse cx="4" cy="6" rx="52" ry="18" fill="#5FC47A"/>
            <path d="M-46 6 Q4 -12 56 4 Q4 10 -46 6 Z" fill="#B7FF9E" opacity="0.45"/>
            <ellipse cx="42" cy="4" rx="22" ry="13" fill="#00E07A"/>
            <!-- Curious Kurzgesagt eye -->
            <circle cx="48" cy="-2" r="5.5" fill="#FFFFFF"/>
            <circle cx="49.5" cy="-2" r="3" fill="#0B1333"/>
            <circle cx="48.5" cy="-3.2" r="1.1" fill="#FFFFFF"/>
          </g>
        </g>
      `;

    case 'dinosaurs':
      return `
        ${kzSparkles(s, '#FFC857', '#FF6B2B')}
        ${kzTree(52, 238, 0.92, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(292, 238, 0.88, '#6B3423', '#7CFF6B', '#00A878', 'pine')}
        ${seamlessGround(uid, '#5FC47A', '#1B5E42', 'hills', s)}
        <!-- Stylized 3-tone Kurzgesagt T-Rex Dinosaur -->
        <g transform="translate(172, 168)">
          <g class="kz-bob">
            <!-- Tail & legs -->
            <path d="M-18 16 Q-64 12 -86 -8 Q-60 34 -12 36 Z" fill="#00B86B"/>
            <rect x="-12" y="28" width="16" height="44" rx="8" fill="#0D6E52"/>
            <rect x="10" y="26" width="18" height="46" rx="9" fill="#00B86B"/>
            <!-- Round body & warm belly -->
            <ellipse cx="4" cy="14" rx="38" ry="30" fill="#00E07A"/>
            <ellipse cx="16" cy="20" rx="22" ry="20" fill="#FFE066" opacity="0.85"/>
            <!-- Tiny T-Rex arms -->
            <path d="M32 14 L46 20" stroke="#00B86B" stroke-width="6" stroke-linecap="round"/>
            <!-- Bold dinosaur head & crest -->
            <rect x="6" y="-44" width="58" height="34" rx="14" fill="#00E07A"/>
            <path d="M14 -44 L22 -54 L30 -44 L38 -52 L46 -44 Z" fill="#FF8F4A"/>
            <rect x="18" y="-14" width="44" height="10" rx="5" fill="#00B86B"/>
            <!-- Teeth -->
            <polygon points="36,-14 40,-8 44,-14" fill="#FFFFFF"/>
            <polygon points="46,-14 50,-8 54,-14" fill="#FFFFFF"/>
            <!-- Expressive Kurzgesagt eye -->
            <circle cx="30" cy="-30" r="6.5" fill="#FFFFFF"/>
            <circle cx="32" cy="-30" r="3.5" fill="#0B1333"/>
            <circle cx="30.5" cy="-31.5" r="1.4" fill="#FFFFFF"/>
          </g>
        </g>
      `;

    case 'first-birds':
      return `
        ${kzSparkles(s, '#FFE066', '#FF4D79')}
        ${kzTree(58, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(286, 240, 0.9, '#6B3423', '#7CFF6B', '#00B86B', 'round')}
        ${seamlessGround(uid, '#5FC47A', '#176152', 'hills', s)}
        <!-- Blooming first Cretaceous flowers -->
        <circle cx="110" cy="232" r="9" fill="#FF4D79"/>
        <circle cx="110" cy="232" r="4" fill="#FFE066"/>
        <circle cx="232" cy="234" r="10" fill="#B388FF"/>
        <circle cx="232" cy="234" r="4.5" fill="#FFF7DC"/>
        <!-- Radiant soaring Archaeopteryx / Ancestor Bird -->
        ${kzBird(170, 126, 1.35, '#00D4E6', '#FF4D79', '#FFC857', false, 'crown', 'flapping', 'fly')}
        ${kzBird(94, 214, 0.78, '#FFC857', '#FF6B2B', '#FF4D79', false, 'none')}
        ${kzBird(248, 214, 0.78, '#9B5CFF', '#00F5D4', '#FFC857', true, 'none')}
      `;

    case 'asteroid':
      return `
        ${kzSparkles(s, '#FFE066', '#FF4D6D')}
        ${seamlessGround(uid, '#B8336A', '#2A1238', 'volcanic', s)}
        <!-- Impact crater glow on horizon -->
        <ellipse cx="144" cy="236" rx="84" ry="18" fill="#FF6B2B" opacity="0.65"/>
        <ellipse cx="144" cy="236" rx="48" ry="10" fill="#FFE066" opacity="0.88"/>
        <!-- Blazing Chicxulub Asteroid streaking diagonally from upper-right -->
        <g transform="translate(186, 128) rotate(-36)">
          <g class="kz-bob">
            <path d="M-12 -32 L130 -44 L110 0 L130 44 L-12 32 Z" fill="#FF4D6D" opacity="0.55"/>
            <path d="M-8 -22 L96 -26 L78 0 L96 26 L-8 22 Z" fill="#FF8F4A" opacity="0.82"/>
            <path d="M-4 -12 L62 -12 L48 0 L62 12 L-4 12 Z" fill="#FFE066"/>
            <!-- Faceted dark asteroid core -->
            <polygon points="-36,0 -20,-26 14,-22 28,0 12,24 -22,22" fill="#3D2448"/>
            <polygon points="-36,0 -20,-26 14,-22 0,0" fill="#633D73"/>
            <circle cx="-10" cy="-6" r="5" fill="#22102C"/>
            <circle cx="8" cy="8" r="4" fill="#22102C"/>
          </g>
        </g>
      `;

    case 'mammals':
      return `
        ${kzSparkles(s, '#FFC857', '#5FC47A')}
        ${kzTree(54, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(288, 240, 0.9, '#6B3423', '#FFC857', '#FF8F4A', 'round')}
        ${seamlessGround(uid, '#E9B44C', '#7D3B24', 'desert', s)}
        <!-- Rising Golden Dawn Sun & Evolutionary Savannah Arch -->
        <circle cx="170" cy="148" r="52" fill="#FFC857" opacity="0.28"/>
        <circle cx="170" cy="148" r="34" fill="#FFE066" opacity="0.82"/>
        <!-- Stylized silhouette progression toward bipedal dawn -->
        <path d="M84 226 Q170 176 256 226" fill="none" stroke="#00F5D4" stroke-width="3.5" stroke-dasharray="8 6" opacity="0.78"/>
        <circle cx="170" cy="148" r="14" fill="#FFF7DC"/>
        ${kzBird(108, 214, 0.86, '#00D4E6', '#3A86FF', '#FFC857', false, 'torch')}
        ${kzBird(232, 214, 0.86, '#FF8F4A', '#FF4D79', '#FFE066', true, 'none')}
      `;

    case 'ringworld':
      return `
        ${kzSparkles(s, '#00F5D4', '#FFC857')}
        ${seamlessGround(uid, '#1B3A75', '#070E28', 'cosmic', s)}
        <!-- Colossal Galactic Ringworld encircling a blazing golden star -->
        <g transform="translate(170, 134)">
          <circle cx="0" cy="0" r="24" fill="#FFE066"/>
          <circle cx="0" cy="0" r="14" fill="#FFFFFF"/>
          <g transform="rotate(-18)">
            <ellipse cx="0" cy="0" rx="108" ry="34" fill="none" stroke="#1E3A70" stroke-width="16"/>
            <ellipse cx="0" cy="0" rx="108" ry="34" fill="none" stroke="#00F5D4" stroke-width="7" stroke-dasharray="22 8"/>
            <ellipse cx="0" cy="0" rx="108" ry="34" fill="none" stroke="#5FC47A" stroke-width="3.5" stroke-dasharray="12 18"/>
            <ellipse cx="0" cy="0" rx="108" ry="34" fill="none" stroke="#FFF7DC" stroke-width="1.5" opacity="0.7"/>
          </g>
        </g>
        ${kzBird(88, 214, 0.82, '#00F5D4', '#A855F7', '#FFC857', false, 'astronaut')}
        ${kzBird(252, 214, 0.82, '#F15BB5', '#4DC7EB', '#FFC857', true, 'astronaut')}
      `;

    case 'black-hole-era':
      return `
        ${kzSparkles(s, '#FF8F4A', '#A855F7')}
        ${seamlessGround(uid, '#2A1248', '#050412', 'cosmic', s)}
        <!-- Gargantua Supermassive Black Hole with gravitational-lensed accretion halo -->
        <g transform="translate(170, 132)">
          <g class="kz-pulse-soft">
            <circle cx="0" cy="0" r="56" fill="none" stroke="#FF8F4A" stroke-width="8" opacity="0.45"/>
            <circle cx="0" cy="0" r="46" fill="none" stroke="#FFE066" stroke-width="4" opacity="0.88"/>
          </g>
          <ellipse cx="0" cy="0" rx="106" ry="22" fill="none" stroke="#FF6B2B" stroke-width="12" opacity="0.72" transform="rotate(-10)"/>
          <ellipse cx="0" cy="0" rx="106" ry="22" fill="none" stroke="#FFF7DC" stroke-width="3.5" opacity="0.92" transform="rotate(-10)"/>
          <!-- Event Horizon void -->
          <circle cx="0" cy="0" r="36" fill="#03030A"/>
          <circle cx="0" cy="0" r="38" fill="none" stroke="#A855F7" stroke-width="2" opacity="0.8"/>
        </g>
      `;

    case 'heat-death':
    default:
      return `
        ${kzSparkles(s, '#4DC7EB', '#FFF7DC')}
        ${seamlessGround(uid, '#12183A', '#040510', 'cosmic', s)}
        <!-- Serene Cosmic Twilight & Quantum Vacuum Ripples -->
        <g transform="translate(170, 132)">
          <g class="kz-pulse-soft">
            <circle cx="0" cy="0" r="78" fill="none" stroke="#4DC7EB" stroke-width="1.5" stroke-dasharray="4 10" opacity="0.45"/>
            <circle cx="0" cy="0" r="52" fill="none" stroke="#A855F7" stroke-width="1.8" stroke-dasharray="6 8" opacity="0.58"/>
            <circle cx="0" cy="0" r="24" fill="#4DC7EB" opacity="0.22"/>
            <path d="M0 -22 Q2 -2 22 0 Q2 2 0 22 Q-2 2 -22 0 Q-2 -2 0 -22 Z" fill="#FFF7DC"/>
          </g>
        </g>
      `;
  }
}
