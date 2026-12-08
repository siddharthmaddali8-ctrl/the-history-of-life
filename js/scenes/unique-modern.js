// 18 Bespoke Kurzgesagt Dioramas — Industrial, Atomic, Space Age & 21st Century (#079–#103)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzSparkles, kzTree, seamlessGround } from './helpers.js';

export function renderUniqueModernScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #079 First Computer Algorithm — Ada Lovelace’s Brass Analytical Engine Gears & Punch Cards
    case 79:
      return `
        ${kzGlow(uid, 170, 140, 94, '#9B5CFF', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Interlocking Brass Analytical Engine Columns -->
        <g transform="translate(124, 152)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#FFB800" stroke-width="10" stroke-dasharray="10 6"/>
            <circle cx="0" cy="0" r="16" fill="#FFE066"/>
          </g>
        </g>
        <g transform="translate(216, 176)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="28" fill="none" stroke="#00D4E6" stroke-width="9" stroke-dasharray="9 6"/>
            <circle cx="0" cy="0" r="12" fill="#6BF0FF"/>
          </g>
        </g>
        <!-- Flowing Ribbon of Jacquard Punch Cards -->
        <g transform="translate(170, 130)">
          <g class="kz-bob">
            <rect x="-36" y="-44" width="72" height="92" rx="10" fill="#FFF3D1" stroke="#9B5CFF" stroke-width="4"/>
            <circle cx="-16" cy="-22" r="4.5" fill="#182C54"/>
            <circle cx="4" cy="-22" r="4.5" fill="#FF4D79"/>
            <circle cx="18" cy="-4" r="4.5" fill="#182C54"/>
            <circle cx="-12" cy="14" r="4.5" fill="#00D4E6"/>
            <circle cx="10" cy="28" r="4.5" fill="#182C54"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#9B5CFF', '#FF4D79', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #080 Surgical Anesthesia — Glowing Ether Glass Inhaler Dome & Dreamy Star Cloud
    case 80:
      return `
        ${kzGlow(uid, 170, 136, 94, '#6BF0FF', 0.32)}
        ${kzCloud(112, 76, 0.9, '#FFFFFF', 0.3)}
        ${kzCloud(236, 86, 0.85, '#B8EEFF', 0.28)}
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'hills', id)}
        <!-- Iconic Glass Ether Dome Inhaler & Gentle Vapor Swirls -->
        <g transform="translate(170, 162)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="48" fill="rgba(184,238,255,0.28)" stroke="#6BF0FF" stroke-width="6"/>
            <path d="M-36 16 Q0 42 36 16 C28 38 -28 38 -36 16 Z" fill="#00F5D4" opacity="0.72"/>
            <rect x="-14" y="-62" width="28" height="18" rx="6" fill="#FFB800"/>
            <path d="M-28 -18 A30 30 0 0 1 6 -36" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.7"/>
          </g>
        </g>
        ${kzBird(76, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(264, 218, 0.82, '#7CFF6B', '#00A878', '#FFB800', true, 'none')}
      `;

    // #081 Darwin’s Theory of Evolution — Glowing Branching Tree of Life & Diverse Finches
    case 81:
      return `
        ${kzGlow(uid, 170, 134, 96, '#00E07A', 0.3)}
        ${kzSparkles(id, '#7CFF6B', '#FFE066')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Iconic Branching Golden-Emerald Tree of Life -->
        <path d="M170 242 L170 162" stroke="#8C4227" stroke-width="12"/>
        <path d="M170 182 Q132 152 104 120" stroke="#8C4227" stroke-width="7" fill="none"/>
        <path d="M170 182 Q208 152 236 120" stroke="#8C4227" stroke-width="7" fill="none"/>
        <path d="M170 162 Q154 126 144 96" stroke="#A65332" stroke-width="6" fill="none"/>
        <path d="M170 162 Q186 126 196 96" stroke="#A65332" stroke-width="6" fill="none"/>
        <!-- Glowing Species Leaf Nodes -->
        <circle cx="104" cy="116" r="20" fill="#00E07A"/>
        <circle cx="144" cy="92" r="22" fill="#7CFF6B"/>
        <circle cx="196" cy="92" r="22" fill="#00D4E6"/>
        <circle cx="236" cy="116" r="20" fill="#FFB800"/>
        <circle cx="170" cy="76" r="18" fill="#FF4D79"/>
        ${kzBird(88, 218, 0.84, '#00E07A', '#009E60', '#FFB800', false, 'none', 'parrot')}
        ${kzBird(252, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'hoopoe')}
      `;

    // #082 Germ Theory of Disease — Pasteur’s Iconic Curved Swan-Neck Flask & Trapped Microbes
    case 82:
      return `
        ${kzGlow(uid, 170, 148, 92, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#7CFF6B', '#00F5D4')}
        ${seamlessGround(uid, '#0D5C54', '#082E38', 'cosmic', id)}
        <!-- Iconic Curved Swan-Neck Glass Flask -->
        <path d="M168 124 C168 92 210 92 224 124 C236 150 264 150 270 120" fill="none" stroke="#B8EEFF" stroke-width="10"/>
        <circle cx="152" cy="186" r="46" fill="rgba(184,238,255,0.25)" stroke="#6BF0FF" stroke-width="6"/>
        <path d="M112 196 Q152 208 192 196 C184 224 120 224 112 196 Z" fill="#FFB800"/>
        <!-- Trapped microbes safely stuck in the curve! -->
        <circle class="kz-bob" cx="242" cy="144" r="7" fill="#FF4D79"/>
        <circle class="kz-bob" style="animation-delay:0.5s" cx="258" cy="136" r="5" fill="#7CFF6B"/>
        ${kzBird(76, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #085 X-Rays, Radio & Cinema — Glowing Cinema Film Reel, Radio Tower & Cyan X-Ray Glow
    case 85:
      return `
        ${kzGlow(uid, 170, 134, 96, '#6BF0FF', 0.32)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#1C3564', '#0D1B36', 'city', id)}
        <!-- Radio waves radiating from twin cinema reels -->
        <path class="kz-pulse-soft" d="M116 66 Q170 42 224 66" stroke="#00F5D4" stroke-width="4" fill="none"/>
        <path class="kz-pulse-soft" style="animation-delay:0.4s" d="M94 50 Q170 20 246 50" stroke="#6BF0FF" stroke-width="3" fill="none"/>
        <!-- Vintage Dual-Reel Movie Projector -->
        <g transform="translate(142, 114)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="28" fill="#182C54" stroke="#FFB800" stroke-width="5"/>
            <circle cx="0" cy="-14" r="5" fill="#6BF0FF"/>
            <circle cx="0" cy="14" r="5" fill="#6BF0FF"/>
            <circle cx="-14" cy="0" r="5" fill="#6BF0FF"/>
            <circle cx="14" cy="0" r="5" fill="#6BF0FF"/>
          </g>
        </g>
        <g transform="translate(198, 114)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="28" fill="#182C54" stroke="#FF4D79" stroke-width="5"/>
            <circle cx="0" cy="-14" r="5" fill="#FFE066"/>
            <circle cx="0" cy="14" r="5" fill="#FFE066"/>
            <circle cx="-14" cy="0" r="5" fill="#FFE066"/>
            <circle cx="14" cy="0" r="5" fill="#FFE066"/>
          </g>
        </g>
        <rect x="122" y="142" width="96" height="58" rx="12" fill="#3B4E78"/>
        <path d="M218 158 L296 128 L296 206 L218 184 Z" fill="#FFE066" opacity="0.22"/>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #088 Haber-Bosch Fertilizer Synthesis — High-Pressure Steel Reactor Tower & N₂ Molecules
    case 88:
      return `
        ${kzGlow(uid, 170, 140, 92, '#00F5D4', 0.28)}
        ${kzSparkles(id, '#00F5D4', '#7CFF6B')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- High-pressure synthesis cylinder & glowing pipes -->
        <rect x="134" y="96" width="72" height="142" rx="22" fill="#3B4E78"/>
        <rect x="170" y="96" width="36" height="142" rx="16" fill="#25365C"/>
        <rect x="126" y="128" width="88" height="14" rx="7" fill="#00D4E6"/>
        <rect x="126" y="182" width="88" height="14" rx="7" fill="#00E07A"/>
        <circle cx="170" cy="158" r="14" fill="#FFE066"/>
        <!-- Atmospheric N₂ molecules feeding into the tower -->
        <g class="kz-bob">
          <circle cx="88" cy="116" r="11" fill="#00F5D4"/>
          <circle cx="104" cy="116" r="11" fill="#3A86FF"/>
          <circle cx="236" cy="116" r="11" fill="#7CFF6B"/>
          <circle cx="252" cy="116" r="11" fill="#00E07A"/>
        </g>
        ${kzBird(80, 218, 0.84, '#00E07A', '#00A878', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #089 World War I & The Modern Era — Crimson Poppies Blooming Over a Soft Dawn Horizon
    case 89:
      return `
        ${kzGlow(uid, 170, 134, 96, '#FF4D79', 0.3)}
        <circle cx="170" cy="140" r="42" fill="#FFB800" opacity="0.28"/>
        ${seamlessGround(uid, '#3B4E78', '#1C2541', 'hills', id)}
        <!-- Symbolic Memorial Poppy Field & Peace Dove Horizon -->
        ${[102, 146, 194, 238].map((px, i) => `
          <g transform="translate(${px}, 238)">
            <g class="kz-sway" style="animation-delay:${(i * 0.35).toFixed(2)}s">
              <path d="M0 0 Q-4 -36 2 -68" stroke="#00A878" stroke-width="5" fill="none"/>
              <circle cx="2" cy="-72" r="16" fill="#FF3D5A"/>
              <circle cx="2" cy="-72" r="7" fill="#182C54"/>
            </g>
          </g>
        `).join('')}
        ${kzBird(170, 114, 0.86, '#FFFFFF', '#B8EEFF', '#FFB800', false, 'laurel', 'flapping')}
      `;

    // #090 Discovery of Penicillin — Glowing Emerald Petri Dish with Antibiotic Halo
    case 90:
      return `
        ${kzGlow(uid, 170, 142, 96, '#7CFF6B', 0.34)}
        ${kzSparkles(id, '#7CFF6B', '#00F5D4')}
        ${seamlessGround(uid, '#0D5C54', '#082E38', 'cosmic', id)}
        <!-- Giant Tilted Glass Petri Dish showing the famous clear inhibition zone! -->
        <g transform="translate(170, 148)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="72" fill="#102C4A" stroke="#6BF0FF" stroke-width="7"/>
            <circle cx="0" cy="0" r="60" fill="#163F66"/>
            <!-- Clear glowing zone around Penicillium mold -->
            <circle class="kz-pulse-soft" cx="-14" cy="-10" r="34" fill="#00F5D4" opacity="0.22"/>
            <circle cx="-14" cy="-10" r="18" fill="#7CFF6B"/>
            <circle cx="-18" cy="-14" r="9" fill="#FFF8E7" opacity="0.8"/>
            <!-- Retreating bacteria dots at the far edge -->
            <circle cx="38" cy="24" r="6" fill="#FF4D79"/>
            <circle cx="26" cy="40" r="5" fill="#FF8C42"/>
            <circle cx="44" cy="4" r="5.5" fill="#FF4D79"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#7CFF6B', '#00A878', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #091 Hubble’s Expanding Universe — Swirling Spiral Galaxies Drifting Apart on Cosmic Grid
    case 91:
      return `
        ${kzGlow(uid, 170, 134, 98, '#9B5CFF', 0.34)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#3A0CA3', '#12082E', 'cosmic', id)}
        <!-- Expanding spacetime arrows -->
        <path class="kz-dash" d="M170 138 L94 94 M170 138 L246 94 M170 138 L94 182 M170 138 L246 182" stroke="#00F5D4" stroke-width="3" stroke-dasharray="8 6" opacity="0.65"/>
        <!-- Central & outward spiral galaxies -->
        ${[[170, 138, 1], [94, 94, 0.65], [246, 94, 0.65], [246, 182, 0.6]].map(([gx, gy, sc]) => `
          <g transform="translate(${gx}, ${gy}) scale(${sc})">
            <g class="kz-spin-slow">
              <ellipse cx="0" cy="0" rx="34" ry="14" fill="none" stroke="#F15BB5" stroke-width="5" transform="rotate(-24)"/>
              <ellipse cx="0" cy="0" rx="22" ry="9" fill="none" stroke="#6BF0FF" stroke-width="4" transform="rotate(-24)"/>
              <circle cx="0" cy="0" r="9" fill="#FFF3B0"/>
            </g>
          </g>
        `).join('')}
        ${kzBird(80, 218, 0.85, '#9B5CFF', '#3A86FF', '#FFB800', false, 'astronaut')}
      `;

    // #092 Alan Turing & Birth of Computing — Infinite Binary Tape Machine & Read/Write Head
    case 92:
      return `
        ${kzGlow(uid, 170, 140, 94, '#00D4E6', 0.3)}
        ${kzSparkles(id, '#00F5D4', '#FFE066')}
        ${seamlessGround(uid, '#1C3564', '#0B1730', 'city', id)}
        <!-- Infinite segmented binary tape -->
        <rect x="34" y="138" width="272" height="44" rx="14" fill="#182C54" stroke="#00D4E6" stroke-width="4"/>
        ${[68, 118, 170, 222, 272].map((tx, i) => `
          <rect x="${tx - 20}" y="144" width="40" height="32" rx="8" fill="${i === 2 ? '#00F5D4' : '#0D1B36'}"/>
          <text x="${tx}" y="167" text-anchor="middle" fill="${i === 2 ? '#071021' : '#6BF0FF'}" font-size="20" font-weight="800" font-family="Fredoka,sans-serif">${i % 2 === 0 ? '1' : '0'}</text>
        `).join('')}
        <!-- Glowing Read/Write Scanner Head -->
        <g class="kz-bob">
          <rect x="148" y="84" width="44" height="36" rx="10" fill="#FFB800"/>
          <path d="M160 120 L180 120 L170 136 Z" fill="#FF4D79"/>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #094 Invention of the Transistor — Giant Glowing 3-Leg Semiconductor Switch & Electron Flow
    case 94:
      return `
        ${kzGlow(uid, 170, 134, 94, '#00F5D4', 0.32)}
        ${kzSparkles(id, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#182C54', '#0A152C', 'cosmic', id)}
        <!-- Three metallic transistor pins (Emitter, Base, Collector) -->
        <rect x="132" y="166" width="10" height="76" rx="5" fill="#9BB3DE"/>
        <rect x="165" y="166" width="10" height="76" rx="5" fill="#FFE066"/>
        <rect x="198" y="166" width="10" height="76" rx="5" fill="#9BB3DE"/>
        <!-- Iconic domed transistor cap with glowing silicon window -->
        <path d="M116 172 L116 120 C116 84 224 84 224 120 L224 172 Z" fill="#1C3564" stroke="#00F5D4" stroke-width="5"/>
        <circle class="kz-pulse-soft" cx="170" cy="134" r="24" fill="#00F5D4" opacity="0.85"/>
        <circle cx="170" cy="134" r="11" fill="#FFFFFF"/>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #096 Sputnik Opens the Space Age — Iconic Silver Orbital Sphere with 4 Swept Radio Antennas
    case 96:
      return `
        ${kzGlow(uid, 170, 126, 96, '#6BF0FF', 0.34)}
        ${kzSparkles(id, '#FFFFFF', '#6BF0FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- Earth horizon curve -->
        <path d="M24 246 Q170 198 316 246 Z" fill="#2176FF" opacity="0.65"/>
        <path d="M24 246 Q170 198 316 246" fill="none" stroke="#6BF0FF" stroke-width="4" opacity="0.85"/>
        <!-- Iconic Sputnik 1 Satellite -->
        <g transform="translate(170, 124) rotate(-22)">
          <g class="kz-bob">
            <line x1="20" y1="-16" x2="96" y2="-46" stroke="#D8E6FF" stroke-width="4"/>
            <line x1="22" y1="-4" x2="104" y2="-12" stroke="#D8E6FF" stroke-width="4"/>
            <line x1="22" y1="8" x2="102" y2="20" stroke="#D8E6FF" stroke-width="4"/>
            <line x1="18" y1="18" x2="92" y2="52" stroke="#D8E6FF" stroke-width="4"/>
            <circle cx="0" cy="0" r="34" fill="#D8E6FF"/>
            <path d="M0 -34 A34 34 0 0 1 0 34 A22 34 0 0 0 0 -34 Z" fill="#9BB3DE"/>
            <circle cx="-12" cy="-12" r="9" fill="#FFFFFF" opacity="0.7"/>
          </g>
        </g>
        ${kzBird(80, 214, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
      `;

    // #097 Invention of the Laser — Ruby Crystal Emitter Firing a Razor-Bright Neon Beam
    case 97:
      return `
        ${kzGlow(uid, 170, 140, 96, '#FF3D68', 0.34)}
        ${kzSparkles(id, '#FF85A1', '#00F5D4')}
        ${seamlessGround(uid, '#2D1633', '#120A1E', 'cosmic', id)}
        <!-- Laser Emitter Housing & Mirror Bounce -->
        <rect x="44" y="138" width="66" height="36" rx="12" fill="#3B4E78" stroke="#6BF0FF" stroke-width="4"/>
        <rect x="60" y="148" width="34" height="16" rx="6" fill="#FF3D68"/>
        <!-- Intense Neon Laser Beam bouncing off prism mirror -->
        <line x1="110" y1="156" x2="232" y2="156" stroke="#FF3D68" stroke-width="10" opacity="0.45"/>
        <line x1="110" y1="156" x2="232" y2="156" stroke="#FFFFFF" stroke-width="3.5"/>
        <line x1="232" y1="156" x2="292" y2="82" stroke="#00F5D4" stroke-width="10" opacity="0.45"/>
        <line x1="232" y1="156" x2="292" y2="82" stroke="#FFFFFF" stroke-width="3.5"/>
        <rect x="224" y="134" width="14" height="46" rx="6" fill="#B8EEFF" transform="rotate(34 231 157)"/>
        ${kzBird(156, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;

    // #098 The Green Revolution — Abundant Golden Harvest Silos, Tractor & Lush Sunrise
    case 98:
      return `
        ${kzGlow(uid, 252, 74, 66, '#FFB800', 0.34)}
        <circle cx="252" cy="74" r="26" fill="#FFB800"/>
        ${seamlessGround(uid, '#7CFF6B', '#0B6E4F', 'hills', id)}
        <!-- Modern Grain Silo & Green Tractor -->
        <rect x="74" y="138" width="52" height="104" rx="12" fill="#D8E6FF"/>
        <path d="M74 146 Q100 110 126 146 Z" fill="#00E07A"/>
        <g transform="translate(196, 206)">
          <rect x="-36" y="-26" width="54" height="32" rx="10" fill="#00E07A"/>
          <rect x="-30" y="-48" width="32" height="24" rx="8" fill="#B8EEFF" stroke="#00A878" stroke-width="4"/>
          <circle cx="-18" cy="14" r="18" fill="#182C54" stroke="#FFE066" stroke-width="5"/>
          <circle cx="20" cy="20" r="12" fill="#182C54" stroke="#FFE066" stroke-width="4"/>
        </g>
        ${kzBird(276, 218, 0.84, '#00E07A', '#00A878', '#FFB800', true, 'none')}
      `;

    // #100 ARPANET & Birth of the Internet — 4 Glowing University Computer Nodes & Packet Streams
    case 100:
      return `
        ${kzGlow(uid, 170, 140, 96, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#00F5D4', '#3A86FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- 4 Iconic ARPANET Nodes (UCLA, Stanford, UCSB, Utah) -->
        <g stroke="#00F5D4" stroke-width="4" stroke-dasharray="10 6" class="kz-dash">
          <line x1="88" y1="126" x2="170" y2="88"/>
          <line x1="170" y1="88" x2="252" y2="126"/>
          <line x1="88" y1="126" x2="170" y2="178"/>
          <line x1="252" y1="126" x2="170" y2="178"/>
          <line x1="88" y1="126" x2="252" y2="126"/>
        </g>
        ${[[88, 126, '#FF4D79'], [170, 88, '#FFB800'], [252, 126, '#00F5D4'], [170, 178, '#9B5CFF']].map(([nx, ny, col]) => `
          <rect x="${nx - 18}" y="${ny - 16}" width="36" height="32" rx="9" fill="#182C54" stroke="${col}" stroke-width="4"/>
          <circle cx="${nx}" cy="${ny}" r="6" fill="${col}"/>
        `).join('')}
        ${kzBird(80, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #101 Personal Computers & Voyager Probes — Iconic Voyager Dish Spacecraft & Golden Record
    case 101:
      return `
        ${kzGlow(uid, 170, 134, 96, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#1B3A75', '#0B1730', 'cosmic', id)}
        <!-- Iconic Voyager Deep-Space Probe -->
        <g transform="translate(170, 136) rotate(-14)">
          <g class="kz-bob">
            <!-- Long RTG & Magnetometer Booms -->
            <line x1="-18" y1="10" x2="-96" y2="38" stroke="#9BB3DE" stroke-width="5"/>
            <line x1="18" y1="10" x2="94" y2="42" stroke="#9BB3DE" stroke-width="4"/>
            <!-- Giant Parabolic High-Gain Dish -->
            <ellipse cx="0" cy="-16" rx="58" ry="22" fill="#F4F8FF"/>
            <ellipse cx="0" cy="-12" rx="44" ry="15" fill="#D8E6FF"/>
            <circle cx="0" cy="-22" r="8" fill="#3A86FF"/>
            <!-- Spacecraft Bus & Golden Record -->
            <rect x="-24" y="6" width="48" height="32" rx="10" fill="#3B4E78"/>
            <circle cx="0" cy="22" r="11" fill="#FFB800"/>
            <circle cx="0" cy="22" r="4" fill="#071021"/>
          </g>
        </g>
        ${kzBird(82, 216, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'astronaut')}
      `;

    // #102 Invention of the World Wide Web — Glowing Browser Window, Hyperlinks & Connected Earth
    case 102:
      return `
        ${kzGlow(uid, 170, 140, 96, '#3A86FF', 0.32)}
        ${kzSparkles(id, '#00F5D4', '#FFE066')}
        ${seamlessGround(uid, '#1B3A75', '#0A152C', 'city', id)}
        <!-- Retro-Futuristic Floating WWW Browser Window -->
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <rect x="-78" y="-54" width="156" height="108" rx="16" fill="#182C54" stroke="#00F5D4" stroke-width="4"/>
            <rect x="-78" y="-54" width="156" height="24" rx="12" fill="#2A467D"/>
            <circle cx="-60" cy="-42" r="4.5" fill="#FF4D79"/>
            <circle cx="-46" cy="-42" r="4.5" fill="#FFB800"/>
            <circle cx="-32" cy="-42" r="4.5" fill="#00E07A"/>
            <text x="0" y="6" text-anchor="middle" fill="#00F5D4" font-size="28" font-weight="800" font-family="Fredoka,sans-serif">WWW</text>
            <rect x="-46" y="20" width="92" height="10" rx="5" fill="#3A86FF"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'phone')}
      `;

    // #103 Human Genome Sequenced — Vibrant Illuminated A-T-C-G Genetic Barcode Ring
    case 103:
      return `
        ${kzGlow(uid, 170, 140, 96, '#00F5D4', 0.32)}
        ${kzSparkles(id, '#00F5D4', '#F15BB5')}
        ${seamlessGround(uid, '#0F4C5C', '#0A1D36', 'cosmic', id)}
        <!-- Glowing Circular Genome Sequencing Ring -->
        <g transform="translate(170, 140)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="64" fill="none" stroke="#00F5D4" stroke-width="12" stroke-dasharray="28 14"/>
            <circle cx="0" cy="0" r="46" fill="none" stroke="#F15BB5" stroke-width="10" stroke-dasharray="20 12"/>
            <circle cx="0" cy="0" r="30" fill="none" stroke="#FFB800" stroke-width="8" stroke-dasharray="14 10"/>
          </g>
          <text x="0" y="7" text-anchor="middle" fill="#FFFFFF" font-size="16" font-weight="800" font-family="Fredoka,sans-serif">ATCG</text>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#F15BB5', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    default:
      return null;
  }
}
