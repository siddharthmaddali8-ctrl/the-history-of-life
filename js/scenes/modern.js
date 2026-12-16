// Rich Layered Kurzgesagt Scenes — Industrial, Atomic, Space Age & 21st Century
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=18';

export function renderModernScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const title = (event.title || '').toLowerCase();

  // #104 Smartphone Era Begins
  if (s === 104 || title.includes('smartphone')) {
    return `
      ${kzGlow(uid, 170, 134, 96, '#00F5D4', 0.3)}
      ${kzSparkles(s, '#00F5D4', '#F15BB5')}
      ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'city', s)}

      <!-- Floating 3-tone interactive app & media orbs -->
      <g class="kz-bob">
        <!-- Play media orb -->
        <circle cx="76" cy="96" r="19" fill="#D6285A"/>
        <circle cx="75" cy="95" r="17" fill="#FF4D79"/>
        <path d="M65 84 A14 14 0 0 1 84 82" fill="none" stroke="#FFB3C6" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>
        <polygon points="71,88 85,96 71,104" fill="#FFFFFF"/>

        <!-- Camera / photo orb -->
        <circle cx="264" cy="90" r="19" fill="#CC8800"/>
        <circle cx="263" cy="89" r="17" fill="#FFB800"/>
        <path d="M253 78 A14 14 0 0 1 272 76" fill="none" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
        <circle cx="264" cy="90" r="8.5" fill="#182C58"/>
        <circle cx="264" cy="90" r="5" fill="#00F5D4"/>
        <circle cx="262.5" cy="88.5" r="1.8" fill="#FFFFFF"/>

        <!-- Verified message orb -->
        <circle cx="64" cy="162" r="16" fill="#009E60"/>
        <circle cx="63" cy="161" r="14.5" fill="#00E07A"/>
        <path d="M57 162 L62 167 L72 157" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

        <!-- Wireless signal orb -->
        <circle cx="276" cy="158" r="17" fill="#6F2DBD"/>
        <circle cx="275" cy="157" r="15.5" fill="#9B5CFF"/>
        <path d="M268 156 A9 9 0 0 1 282 156" fill="none" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M271 160 A5 5 0 0 1 279 160" fill="none" stroke="#00F5D4" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="275" cy="164" r="2.6" fill="#00F5D4"/>
      </g>

      <!-- Glowing data link arcs -->
      <path class="kz-dash" d="M97 98 Q126 84 130 112" stroke="#00F5D4" stroke-width="2.8" stroke-dasharray="6 5" fill="none"/>
      <path class="kz-dash" d="M243 96 Q216 84 210 112" stroke="#FFB800" stroke-width="2.8" stroke-dasharray="6 5" fill="none"/>
      <path class="kz-dash" d="M82 162 Q108 164 124 152" stroke="#00E07A" stroke-width="2.4" stroke-dasharray="5 5" fill="none" opacity="0.8"/>
      <path class="kz-dash" d="M258 158 Q232 160 216 148" stroke="#9B5CFF" stroke-width="2.4" stroke-dasharray="5 5" fill="none" opacity="0.8"/>

      <!-- Collector-grade 3-Tone Smartphone Monolith -->
      <g transform="translate(170, 146)">
        <g class="kz-bob">
          <!-- Side hardware buttons (volume + power) -->
          <rect x="-47" y="-44" width="4" height="14" rx="2" fill="#00B4D8"/>
          <rect x="-47" y="-26" width="4" height="14" rx="2" fill="#00B4D8"/>
          <rect x="43" y="-36" width="4" height="20" rx="2" fill="#00F5D4"/>

          <!-- Outer chamfered titanium chassis with 3-tone shading -->
          <rect x="-44" y="-78" width="88" height="156" rx="18" fill="#00B4D8"/>
          <rect x="-44" y="-78" width="82" height="152" rx="17" fill="#00F5D4"/>
          <rect x="-40" y="-74" width="80" height="148" rx="14" fill="#182C58"/>
          <!-- Top-left metallic rim highlight -->
          <path d="M-36 -75 L24 -75" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>

          <!-- Deep OLED display viewport -->
          <rect x="-35" y="-66" width="70" height="132" rx="10" fill="#0B1730"/>
          <rect x="-35" y="-66" width="70" height="62" rx="10" fill="#12244A" opacity="0.55"/>

          <!-- Dynamic Island pill & front lens glint -->
          <rect x="-15" y="-62" width="30" height="7" rx="3.5" fill="#050B18"/>
          <circle cx="9" cy="-58.5" r="2.2" fill="#3A86FF"/>
          <circle cx="8.4" cy="-59.1" r="0.8" fill="#FFFFFF"/>

          <!-- Interactive 3D-style Globe Widget -->
          <circle cx="0" cy="-24" r="23" fill="#1C5FD4"/>
          <circle cx="-2" cy="-26" r="20" fill="#3A86FF"/>
          <path d="M-12 -36 Q-2 -42 8 -34 Q14 -24 2 -16 Q-10 -12 -14 -24 Z" fill="#00E07A" opacity="0.9"/>
          <path d="M6 -18 Q16 -22 18 -10 Q10 -4 4 -12 Z" fill="#7CFF6B" opacity="0.85"/>
          <ellipse cx="0" cy="-24" rx="11" ry="23" fill="none" stroke="#72EFDD" stroke-width="1.6" opacity="0.75"/>
          <line x1="-22" y1="-24" x2="22" y2="-24" stroke="#72EFDD" stroke-width="1.5" opacity="0.65"/>
          <circle cx="18" cy="-38" r="3.5" fill="#FFB800"/>

          <!-- App grid tiles with crisp mini icons -->
          <rect x="-27" y="8" width="24" height="22" rx="6" fill="#FF4D79"/>
          <rect x="-27" y="8" width="24" height="7" rx="4" fill="#FF8FA3" opacity="0.5"/>
          <polygon points="-18,15 -10,19 -18,23" fill="#FFFFFF"/>

          <rect x="3" y="8" width="24" height="22" rx="6" fill="#00F5D4"/>
          <rect x="3" y="8" width="24" height="7" rx="4" fill="#B8FFF5" opacity="0.55"/>
          <rect x="9" y="15" width="4" height="9" rx="2" fill="#0B1730"/>
          <rect x="15" y="12" width="4" height="12" rx="2" fill="#0B1730"/>
          <rect x="21" y="17" width="4" height="7" rx="2" fill="#0B1730"/>

          <!-- Notification / Audio Waveform bar -->
          <rect x="-27" y="36" width="54" height="15" rx="6" fill="#FFB800"/>
          <rect x="-27" y="36" width="54" height="5" rx="3" fill="#FFF7DC" opacity="0.55"/>
          <circle cx="-18" cy="43.5" r="4" fill="#182C58"/>
          <rect x="-10" y="40.5" width="24" height="3" rx="1.5" fill="#182C58"/>
          <rect x="-10" y="45.5" width="15" height="2.4" rx="1.2" fill="#8C5312"/>

          <!-- Home indicator bar -->
          <rect x="-14" y="59" width="28" height="3.2" rx="1.6" fill="#6BF0FF" opacity="0.75"/>

          <!-- Diagonal glass screen specular reflection -->
          <polygon points="-33,-64 -4,-64 -33,-16" fill="#FFFFFF" opacity="0.1"/>
        </g>
      </g>
      ${kzBird(94, 216, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'phone')}
      ${kzBird(248, 218, 0.82, '#F15BB5', '#9B5CFF', '#FFB800', true, 'phone')}
    `;
  }

  // #105 CRISPR Gene Editing & Higgs Boson
  if (s === 105 || title.includes('crispr')) {
    return `
      ${kzGlow(uid, 108, 134, 78, '#00F5D4', 0.3)}
      ${kzGlow(uid, 234, 134, 78, '#F15BB5', 0.3)}
      ${kzSparkles(s, '#00F5D4', '#FFB800')}
      ${seamlessGround(uid, '#7209B7', '#1D1E4E', 'cosmic', s)}

      <!-- Left Hero: Collector-grade CRISPR-Cas9 Enzyme & Sculpted DNA Helix -->
      <g transform="translate(106, 138)">
        <g class="kz-bob">
          <!-- Bioluminescent Cas9 protein cloud halo -->
          <ellipse cx="-10" cy="0" rx="46" ry="32" fill="#00F5D4" opacity="0.14"/>
          <ellipse cx="-8" cy="-4" rx="34" ry="24" fill="#9B5CFF" opacity="0.16"/>

          <!-- Paired nucleotide base rungs (interlocking 2-color bars) -->
          <line x1="-38" y1="-36" x2="-14" y2="-36" stroke="#FFB800" stroke-width="5" stroke-linecap="round"/>
          <line x1="-10" y1="-36" x2="10" y2="-36" stroke="#FF4D79" stroke-width="5" stroke-linecap="round"/>

          <line x1="-30" y1="-20" x2="-14" y2="-20" stroke="#00F5D4" stroke-width="5" stroke-linecap="round"/>
          <line x1="-10" y1="-20" x2="4" y2="-20" stroke="#9B5CFF" stroke-width="5" stroke-linecap="round"/>

          <line x1="-30" y1="20" x2="-14" y2="20" stroke="#7CFF6B" stroke-width="5" stroke-linecap="round"/>
          <line x1="-10" y1="20" x2="4" y2="20" stroke="#FFB800" stroke-width="5" stroke-linecap="round"/>

          <line x1="-38" y1="36" x2="-14" y2="36" stroke="#FF4D79" stroke-width="5" stroke-linecap="round"/>
          <line x1="-10" y1="36" x2="10" y2="36" stroke="#00F5D4" stroke-width="5" stroke-linecap="round"/>

          <!-- Sculpted sugar-phosphate twin ribbons -->
          <path d="M-46 -48 Q-8 -24 -46 0 T-46 48" stroke="#0096C7" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M-46 -48 Q-8 -24 -46 0 T-46 48" stroke="#00F5D4" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <path d="M18 -48 Q-20 -24 18 0 T18 48" stroke="#2D9E49" stroke-width="8" stroke-linecap="round" fill="none"/>
          <path d="M18 -48 Q-20 -24 18 0 T18 48" stroke="#7CFF6B" stroke-width="4.5" stroke-linecap="round" fill="none"/>

          <!-- Guide-RNA golden ribbon looping into Cas9 -->
          <path d="M-54 -8 Q-36 -18 -18 -4" fill="none" stroke="#FFF7DC" stroke-width="2.5" stroke-dasharray="4 3" stroke-linecap="round" opacity="0.85"/>

          <!-- Sculpted 3-tone Cas9 Molecular Scissor Blades -->
          <g transform="translate(-8, 0)">
            <g class="kz-tilt">
              <!-- Upper & lower tapered shear blades -->
              <path d="M-24 -18 L28 10 L24 16 L-28 -11 Z" fill="#FF4D79"/>
              <path d="M-24 -18 L28 10 L26 12 L-25 -15 Z" fill="#FFB3C6" opacity="0.75"/>
              <path d="M-24 18 L28 -10 L24 -16 L-28 11 Z" fill="#FFB800"/>
              <path d="M-24 18 L28 -10 L26 -12 L-25 15 Z" fill="#FFF7DC" opacity="0.75"/>
              <!-- Finger loops -->
              <circle cx="-26" cy="-14" r="6" fill="none" stroke="#FF4D79" stroke-width="3.5"/>
              <circle cx="-26" cy="14" r="6" fill="none" stroke="#FFB800" stroke-width="3.5"/>
              <!-- Precision pivot rivet & glowing cut spark -->
              <circle cx="0" cy="0" r="7" fill="#182C58"/>
              <circle cx="0" cy="0" r="4.5" fill="#FFF7DC"/>
              <circle cx="14" cy="0" r="3" fill="#00F5D4" opacity="0.9"/>
            </g>
          </g>
        </g>
      </g>

      <!-- Right Hero: Collector-grade LHC Particle Collider & Higgs Decay Shower -->
      <g transform="translate(234, 136)">
        <!-- Outer superconducting toroidal magnet yoke (8 segmented blocks) -->
        <g class="kz-spin-slow">
          ${[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => `
            <g transform="rotate(${deg})">
              <rect x="-11" y="-62" width="22" height="12" rx="4" fill="${idx % 2 === 0 ? '#9B5CFF' : '#3A86FF'}"/>
              <rect x="-9" y="-60" width="18" height="3.5" rx="1.8" fill="#FFF7DC" opacity="0.5"/>
            </g>
          `).join('')}
        </g>

        <!-- Concentric calorimeter detector rings -->
        <circle cx="0" cy="0" r="47" fill="#1E2C5E"/>
        <circle cx="0" cy="0" r="43" fill="#121B3D"/>
        <circle cx="0" cy="0" r="43" fill="none" stroke="#F15BB5" stroke-width="3.2"/>
        <circle cx="0" cy="0" r="32" fill="none" stroke="#00F5D4" stroke-width="2" stroke-dasharray="6 4" opacity="0.75"/>
        <circle cx="0" cy="0" r="20" fill="#0B132B"/>

        <!-- Energetic Higgs Boson collision tracks & curved leptons -->
        <g class="kz-pulse-soft">
          ${[0, 45, 90, 135, 180, 225, 270, 315].map((a, idx) => {
            const rad = (a * Math.PI) / 180;
            const ex = Math.round(Math.cos(rad) * 38);
            const ey = Math.round(Math.sin(rad) * 38);
            const col = idx % 2 === 0 ? '#FFB800' : '#00F5D4';
            return `
              <line x1="0" y1="0" x2="${ex}" y2="${ey}" stroke="${col}" stroke-width="2.6" stroke-linecap="round"/>
              <circle cx="${ex}" cy="${ey}" r="2.6" fill="${col}"/>
            `;
          }).join('')}
          <!-- Curved magnetic particle jet arcs -->
          <path d="M0 0 Q18 -14 34 -4" fill="none" stroke="#FF4D79" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M0 0 Q-18 14 -34 4" fill="none" stroke="#FF4D79" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Radiant Higgs core -->
          <circle cx="0" cy="0" r="13" fill="#F15BB5" opacity="0.45"/>
          <circle cx="0" cy="0" r="9.5" fill="#FFFFFF"/>
          <circle cx="0" cy="0" r="5.5" fill="#FFB800"/>
        </g>
      </g>
      ${kzBird(168, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
    `;
  }

  // #106 Gravitational Waves & Reusable Rockets
  if (s === 106 || title.includes('gravitational')) {
    return `
      ${kzGlow(uid, 114, 118, 86, '#9B5CFF', 0.32)}
      ${kzGlow(uid, 244, 198, 66, '#FF6B2B', 0.36)}
      ${kzSparkles(s, '#6BF0FF', '#FFB800')}

      <!-- Left Hero: Binary Black Hole Inspiral & Spacetime Ripples -->
      <g transform="translate(114, 118)">
        <!-- Concentric quadrupole gravitational wave ripples -->
        <ellipse class="kz-pulse-soft" cx="0" cy="0" rx="70" ry="64" fill="none" stroke="#9B5CFF" stroke-width="2.4" stroke-dasharray="10 6" opacity="0.45"/>
        <ellipse class="kz-pulse-soft" style="animation-delay:0.35s" cx="0" cy="0" rx="52" ry="48" fill="none" stroke="#00F5D4" stroke-width="3" opacity="0.65"/>
        <ellipse class="kz-pulse-soft" style="animation-delay:0.7s" cx="0" cy="0" rx="34" ry="31" fill="none" stroke="#F15BB5" stroke-width="3.5" opacity="0.85"/>
        <!-- Inspiral orbital trails & twin black holes with photon rings -->
        <g class="kz-spin-slow">
          <path d="M-16 0 A16 16 0 0 1 16 0" fill="none" stroke="#FFB800" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
          <path d="M16 0 A16 16 0 0 1 -16 0" fill="none" stroke="#00F5D4" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>
          <!-- Primary black hole -->
          <circle cx="-15" cy="0" r="14" fill="#FFB800" opacity="0.28"/>
          <circle cx="-15" cy="0" r="11" fill="#050814"/>
          <circle cx="-15" cy="0" r="11" fill="none" stroke="#FFF7DC" stroke-width="2.4"/>
          <!-- Secondary black hole -->
          <circle cx="15" cy="0" r="12" fill="#00F5D4" opacity="0.28"/>
          <circle cx="15" cy="0" r="9" fill="#050814"/>
          <circle cx="15" cy="0" r="9" fill="none" stroke="#6BF0FF" stroke-width="2.4"/>
        </g>
      </g>

      <!-- Right Hero: Collector-grade Reusable Orbital Booster Landing -->
      <g transform="translate(244, 138)">
        <g class="kz-bob">
          <!-- Multi-layer Mach-diamond plasma exhaust plume -->
          <path class="kz-flame" d="M-14 66 Q0 116 14 66 Z" fill="#FF6B2B"/>
          <path class="kz-flame" d="M-9 66 Q0 100 9 66 Z" fill="#FFB800"/>
          <path class="kz-flame" d="M-4.5 66 Q0 86 4.5 66 Z" fill="#FFF7DC"/>

          <!-- Articulated carbon-fiber landing legs & hydraulic struts -->
          <line x1="-11" y1="54" x2="-32" y2="78" stroke="#1C3564" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="-11" y1="54" x2="-31" y2="77" stroke="#B8EEFF" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="-11" y1="62" x2="-24" y2="72" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round"/>
          <line x1="11" y1="54" x2="32" y2="78" stroke="#1C3564" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="11" y1="54" x2="31" y2="77" stroke="#B8EEFF" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="11" y1="62" x2="24" y2="72" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round"/>

          <!-- Octaweb engine skirt & 3 nozzle bells -->
          <rect x="-12" y="58" width="24" height="8" rx="3" fill="#1C3564"/>
          <polygon points="-9,65 -11,71 -5,71 -7,65" fill="#5D7299"/>
          <polygon points="-2,65 -4,71 4,71 2,65" fill="#7D96C2"/>
          <polygon points="7,65 5,71 11,71 9,65" fill="#5D7299"/>

          <!-- 3-tone multi-panel booster fuselage -->
          <rect x="-13" y="-56" width="26" height="118" rx="9" fill="#EBF4FF"/>
          <rect x="-13" y="-56" width="9" height="118" rx="4" fill="#FFFFFF"/>
          <rect x="4" y="-56" width="9" height="118" rx="4" fill="#B5CBE8"/>
          <!-- Interstage carbon band & raceway pipe -->
          <rect x="-13" y="-44" width="26" height="14" fill="#1C3564"/>
          <rect x="-13" y="-44" width="8" height="14" fill="#2E4E87"/>
          <rect x="-13" y="26" width="26" height="16" fill="#1C3564"/>
          <rect x="-13" y="26" width="8" height="16" fill="#2E4E87"/>
          <rect x="-2" y="-30" width="3" height="82" rx="1.5" fill="#9BB3DE"/>
          <!-- Panel seam ticks -->
          <line x1="-12" y1="-8" x2="12" y2="-8" stroke="#9BB3DE" stroke-width="1.4" opacity="0.65"/>
          <line x1="-12" y1="12" x2="12" y2="12" stroke="#9BB3DE" stroke-width="1.4" opacity="0.65"/>

          <!-- Waffle-pattern titanium grid fins -->
          <rect x="-23" y="-42" width="10" height="13" rx="2.5" fill="#3A86FF"/>
          <line x1="-21" y1="-38" x2="-15" y2="-38" stroke="#B8EEFF" stroke-width="1.2"/>
          <line x1="-21" y1="-33" x2="-15" y2="-33" stroke="#B8EEFF" stroke-width="1.2"/>
          <rect x="13" y="-42" width="10" height="13" rx="2.5" fill="#265CC2"/>
          <line x1="15" y1="-38" x2="21" y2="-38" stroke="#B8EEFF" stroke-width="1.2"/>
          <line x1="15" y1="-33" x2="21" y2="-33" stroke="#B8EEFF" stroke-width="1.2"/>

          <!-- Nose fairing cap -->
          <path d="M-13 -48 Q0 -76 13 -48 Z" fill="#00F5D4"/>
          <path d="M-13 -48 Q-3 -72 0 -62 L0 -48 Z" fill="#B8FFF5" opacity="0.65"/>
        </g>
      </g>

      <!-- Ocean Autonomous Drone Ship Deck -->
      <g transform="translate(244, 234)">
        <rect x="-52" y="-4" width="104" height="13" rx="4" fill="#2A3B63"/>
        <rect x="-52" y="-4" width="104" height="4.5" rx="2" fill="#4B6396"/>
        <rect x="-32" y="-6" width="64" height="4" rx="2" fill="#FFB800"/>
        <circle cx="-44" cy="-5" r="2.2" fill="#00F5D4"/>
        <circle cx="44" cy="-5" r="2.2" fill="#FF4D79"/>
      </g>
      ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', s)}
      ${kzBird(76, 214, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
    `;
  }

  // #108 AI Revolution & Clean Energy Future
  if (s === 108 || title.includes('ai revolution')) {
    return `
      ${kzGlow(uid, 170, 122, 100, '#00F5D4', 0.32)}
      ${kzSparkles(s, '#00F5D4', '#FFB800')}
      ${kzTree(44, 240, 0.88, '#3A86FF', '#00F5D4', '#00B86B', 'cyber')}
      ${kzTree(296, 240, 0.88, '#9B5CFF', '#F15BB5', '#7209B7', 'cyber')}
      ${seamlessGround(uid, '#00E07A', '#0D4C6B', 'hills', s)}

      <!-- Left & Right Clean-Energy Wind Turbines (3-tone tapered towers & nacelles) -->
      <g transform="translate(82, 174)">
        <polygon points="-4.5,68 4.5,68 2.5,0 -2.5,0" fill="#D4E4FF"/>
        <polygon points="-4.5,68 -0.5,68 -0.5,0 -2.5,0" fill="#FFFFFF"/>
        <rect x="-5" y="-4" width="10" height="7" rx="3.5" fill="#1C3564"/>
        <g class="kz-spin-slow">
          <path d="M-2.5 0 Q-4.5 -14 0 -27 Q3.5 -14 2.5 0 Z" fill="#FFFFFF"/>
          <path d="M-2.5 0 Q-4.5 -14 0 -27 Q3.5 -14 2.5 0 Z" fill="#FFFFFF" transform="rotate(120)"/>
          <path d="M-2.5 0 Q-4.5 -14 0 -27 Q3.5 -14 2.5 0 Z" fill="#FFFFFF" transform="rotate(240)"/>
          <circle cx="0" cy="0" r="5" fill="#00F5D4"/>
          <circle cx="-1" cy="-1" r="2" fill="#FFF7DC"/>
        </g>
      </g>
      <g transform="translate(258, 180)">
        <polygon points="-4,62 4,62 2,0 -2,0" fill="#D4E4FF"/>
        <polygon points="-4,62 -0.5,62 -0.5,0 -2,0" fill="#FFFFFF"/>
        <rect x="-4.5" y="-3.5" width="9" height="6" rx="3" fill="#1C3564"/>
        <g class="kz-spin-slow" style="animation-duration:9s">
          <path d="M-2 0 Q-4 -12 0 -22 Q3 -12 2 0 Z" fill="#FFFFFF"/>
          <path d="M-2 0 Q-4 -12 0 -22 Q3 -12 2 0 Z" fill="#FFFFFF" transform="rotate(120)"/>
          <path d="M-2 0 Q-4 -12 0 -22 Q3 -12 2 0 Z" fill="#FFFFFF" transform="rotate(240)"/>
          <circle cx="0" cy="0" r="4.5" fill="#FFB800"/>
          <circle cx="-1" cy="-1" r="1.8" fill="#FFF7DC"/>
        </g>
      </g>

      <!-- Collector-grade Hexagonal AI Neural Processor Monolith -->
      <g transform="translate(170, 126)">
        <g class="kz-bob">
          <!-- Outer chamfered 3-tone hexagonal wafer -->
          <polygon points="0,-62 54,-31 54,31 0,62 -54,31 -54,-31" fill="#00B4D8"/>
          <polygon points="0,-60 52,-30 52,30 0,60 -52,30 -52,-30" fill="#00F5D4"/>
          <polygon points="0,-54 47,-27 47,27 0,54 -47,27 -47,-27" fill="#122347"/>
          <!-- Top-left faceted sheen & bottom-right shadow -->
          <polygon points="0,-54 -47,-27 0,0 47,-27" fill="#1E386E" opacity="0.6"/>
          <polygon points="0,0 47,-27 47,27 0,54" fill="#081229" opacity="0.45"/>

          <!-- Inner silicon circuit hexagon -->
          <polygon points="0,-36 31,-18 31,18 0,36 -31,18 -31,-18" fill="none" stroke="#6BF0FF" stroke-width="1.8" stroke-dasharray="6 4" opacity="0.7"/>

          <!-- 6 Tensor Bus Lines & Corner Golden Pin Nodes -->
          ${[0, 60, 120, 180, 240, 300].map((a) => {
            const rad = (a * Math.PI) / 180;
            const x = Math.round(Math.cos(rad) * 48);
            const y = Math.round(Math.sin(rad) * 48);
            const mx = Math.round(Math.cos(rad) * 32);
            const my = Math.round(Math.sin(rad) * 32);
            return `
              <line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#6BF0FF" stroke-width="2.4" opacity="0.85"/>
              <circle cx="${mx}" cy="${my}" r="3.2" fill="#00F5D4"/>
              <circle cx="${x}" cy="${y}" r="7.5" fill="#B8761A"/>
              <circle cx="${x - 0.8}" cy="${y - 0.8}" r="6" fill="#FFB800"/>
              <circle cx="${x - 2}" cy="${y - 2}" r="2.2" fill="#FFF7DC"/>
            `;
          }).join('')}

          <!-- Pulsing Multi-Ring Neural Core -->
          <circle class="kz-pulse-soft" cx="0" cy="0" r="24" fill="#F15BB5" opacity="0.4"/>
          <circle cx="0" cy="0" r="18" fill="#F15BB5"/>
          <circle cx="-3" cy="-3" r="13" fill="#FF85C8" opacity="0.75"/>
          <circle cx="0" cy="0" r="10.5" fill="#FFF7DC"/>
          <circle cx="0" cy="0" r="5" fill="#00F5D4"/>
        </g>
      </g>
      ${kzBird(170, 218, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
    `;
  }

  switch (scene) {
    case 'steam':
      return `
        ${kzGlow(uid, 170, 150, 96, c1, 0.3)}
        <g class="kz-float-up" opacity="0.82">
          <circle cx="222" cy="84" r="18" fill="#EBF4FF"/>
          <circle cx="218" cy="80" r="10" fill="#FFFFFF" opacity="0.7"/>
          <circle cx="244" cy="68" r="22" fill="#B8EEFF"/>
          <circle cx="239" cy="64" r="12" fill="#FFFFFF" opacity="0.6"/>
          <circle cx="270" cy="56" r="16" fill="#FFFFFF"/>
        </g>
        ${kzTree(40, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', s)}

        <!-- Steel rails & wooden railway sleepers -->
        <g opacity="0.8">
          ${[56, 82, 108, 134, 160, 186, 212, 238, 264, 290].map((sx) => `
            <rect x="${sx - 5}" y="241" width="10" height="5" rx="1.5" fill="#522214"/>
          `).join('')}
          <line x1="46" y1="241" x2="298" y2="241" stroke="#9BB3DE" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="46" y1="240" x2="298" y2="240" stroke="#FFFFFF" stroke-width="1.2" opacity="0.65"/>
        </g>

        <!-- Collector-grade Industrial Steam Locomotive -->
        <g transform="translate(170, 178)">
          <g class="kz-bob">
            <!-- Fluted smokestack & spark-arrestor crown -->
            <path d="M46 -28 L42 -66 L64 -66 L60 -28 Z" fill="#2A3B63"/>
            <path d="M46 -28 L42 -66 L50 -66 L52 -28 Z" fill="#4B6396"/>
            <rect x="36" y="-72" width="34" height="11" rx="5" fill="${c2}"/>
            <rect x="36" y="-72" width="34" height="4" rx="2" fill="#FFF7DC" opacity="0.65"/>

            <!-- Brass steam dome & safety whistle -->
            <path d="M0 -30 A14 14 0 0 1 28 -30 Z" fill="${c2}"/>
            <path d="M3 -30 A10 10 0 0 1 16 -40" fill="none" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>
            <rect x="-12" y="-44" width="5" height="14" rx="2.5" fill="#FFD166"/>

            <!-- 3-tone riveted cylindrical steam boiler -->
            <rect x="-24" y="-32" width="104" height="56" rx="16" fill="${c1}"/>
            <rect x="-20" y="-28" width="96" height="14" rx="7" fill="#FFFFFF" opacity="0.24"/>
            <rect x="-22" y="8" width="100" height="16" rx="8" fill="#071021" opacity="0.28"/>
            <!-- Brass boiler bands & rivets -->
            <rect x="4" y="-32" width="12" height="56" rx="2" fill="${c2}"/>
            <rect x="4" y="-32" width="5" height="56" rx="1" fill="#FFF7DC" opacity="0.45"/>
            <rect x="36" y="-32" width="12" height="56" rx="2" fill="${c2}"/>
            <rect x="36" y="-32" width="5" height="56" rx="1" fill="#FFF7DC" opacity="0.45"/>
            <circle cx="-8" cy="-12" r="1.8" fill="#FFF7DC" opacity="0.7"/>
            <circle cx="26" cy="-12" r="1.8" fill="#FFF7DC" opacity="0.7"/>
            <circle cx="60" cy="-12" r="1.8" fill="#FFF7DC" opacity="0.7"/>

            <!-- Smokebox front cap & glowing brass headlamp -->
            <rect x="70" y="-30" width="12" height="52" rx="6" fill="#1C3564"/>
            <circle cx="83" cy="-12" r="15" fill="#FFB800" opacity="0.22"/>
            <rect x="76" y="-20" width="9" height="14" rx="3" fill="${c2}"/>
            <ellipse cx="85" cy="-13" rx="3.5" ry="6" fill="#FFF7DC"/>

            <!-- Engineer cab with curved roof, brass handrail & lantern window -->
            <rect x="-80" y="-56" width="60" height="80" rx="10" fill="${c3}"/>
            <rect x="-80" y="-56" width="18" height="80" rx="8" fill="#FFFFFF" opacity="0.18"/>
            <rect x="-32" y="-56" width="12" height="80" rx="4" fill="#071021" opacity="0.24"/>
            <path d="M-86 -56 Q-50 -68 -14 -56 L-14 -48 L-86 -48 Z" fill="#1C3564"/>
            <rect x="-68" y="-42" width="36" height="28" rx="7" fill="#122142"/>
            <rect x="-65" y="-39" width="30" height="22" rx="5" fill="#FFF3B0"/>
            <rect x="-61" y="-35" width="11" height="10" rx="3" fill="#FFFFFF" opacity="0.75"/>
            <!-- Brass pressure gauge on cab side -->
            <circle cx="-28" cy="4" r="6" fill="${c2}"/>
            <circle cx="-28" cy="4" r="4" fill="#FFF7DC"/>
            <line x1="-28" y1="4" x2="-25.5" y2="2" stroke="#FF4D79" stroke-width="1.5" stroke-linecap="round"/>

            <!-- Chassis running board & steam piston cylinder chest -->
            <rect x="-82" y="20" width="166" height="11" rx="4" fill="#1C3564"/>
            <rect x="44" y="24" width="28" height="18" rx="5" fill="#3B4E78"/>
            <rect x="44" y="24" width="28" height="5" rx="2" fill="#7D96C2" opacity="0.55"/>

            <!-- Slatted brass cowcatcher -->
            <path d="M78 22 L106 46 Q92 49 78 46 Z" fill="${c2}"/>
            <line x1="82" y1="30" x2="94" y2="46" stroke="#8C5312" stroke-width="2.2"/>
            <line x1="88" y1="28" x2="100" y2="46" stroke="#8C5312" stroke-width="2.2"/>

            <!-- 3 Spoked Flanged Driving Wheels -->
            ${[-54, -8, 44].map((wx) => `
              <g transform="translate(${wx}, 44)">
                <g class="kz-spin-slow">
                  <circle cx="0" cy="0" r="20" fill="#1C3564" stroke="${c2}" stroke-width="5.5"/>
                  <line x1="-15" y1="0" x2="15" y2="0" stroke="#FFF3B0" stroke-width="3"/>
                  <line x1="0" y1="-15" x2="0" y2="15" stroke="#FFF3B0" stroke-width="3"/>
                  <line x1="-11" y1="-11" x2="11" y2="11" stroke="#FFF3B0" stroke-width="2.2" opacity="0.75"/>
                  <line x1="-11" y1="11" x2="11" y2="-11" stroke="#FFF3B0" stroke-width="2.2" opacity="0.75"/>
                  <circle cx="0" cy="0" r="6.5" fill="${c3}"/>
                  <circle cx="-1.5" cy="-1.5" r="2.2" fill="#FFF7DC"/>
                </g>
              </g>
            `).join('')}

            <!-- Steel Piston Connecting Rod tying driving wheels -->
            <rect x="-56" y="41" width="104" height="6" rx="3" fill="#B8EEFF"/>
            <rect x="-56" y="41" width="104" height="2.2" rx="1" fill="#FFFFFF"/>
            <circle cx="-54" cy="44" r="3" fill="${c2}"/>
            <circle cx="-8" cy="44" r="3" fill="${c2}"/>
            <circle cx="44" cy="44" r="3" fill="${c2}"/>
          </g>
        </g>
        ${kzBird(64, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
      `;

    case 'electricity':
      return `
        ${kzGlow(uid, 170, 124, 102, '#FFB800', 0.38)}
        ${kzSparkles(s, '#FFF3B0', '#00F5D4')}
        ${seamlessGround(uid, '#2A467D', '#122142', 'city', s)}

        <!-- Radial electric aura rays -->
        <g class="kz-pulse-soft" stroke="${c2}" stroke-width="4" stroke-linecap="round" opacity="0.82">
          <line x1="170" y1="22" x2="170" y2="46"/>
          <line x1="92" y1="58" x2="110" y2="74"/>
          <line x1="248" y1="58" x2="230" y2="74"/>
          <line x1="66" y1="126" x2="92" y2="126"/>
          <line x1="274" y1="126" x2="248" y2="126"/>
        </g>

        <!-- Flanking copper Tesla coil terminals with crackling cyan arcs -->
        <g opacity="0.9">
          <rect x="92" y="168" width="16" height="44" rx="4" fill="#B85D38"/>
          <line x1="92" y1="176" x2="108" y2="176" stroke="#FFB800" stroke-width="2.5"/>
          <line x1="92" y1="184" x2="108" y2="184" stroke="#FFB800" stroke-width="2.5"/>
          <line x1="92" y1="192" x2="108" y2="192" stroke="#FFB800" stroke-width="2.5"/>
          <ellipse cx="100" cy="166" rx="12" ry="5.5" fill="#7D96C2"/>
          <path class="kz-pulse-soft" d="M108 164 L122 156 L118 164 L138 158" fill="none" stroke="#00F5D4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>

          <rect x="232" y="168" width="16" height="44" rx="4" fill="#B85D38"/>
          <line x1="232" y1="176" x2="248" y2="176" stroke="#FFB800" stroke-width="2.5"/>
          <line x1="232" y1="184" x2="248" y2="184" stroke="#FFB800" stroke-width="2.5"/>
          <line x1="232" y1="192" x2="248" y2="192" stroke="#FFB800" stroke-width="2.5"/>
          <ellipse cx="240" cy="166" rx="12" ry="5.5" fill="#7D96C2"/>
          <path class="kz-pulse-soft" style="animation-delay:0.4s" d="M232 164 L218 156 L222 164 L202 158" fill="none" stroke="#00F5D4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- Collector-grade Sculpted Edison Incandescent Lightbulb -->
        <g transform="translate(170, 132)">
          <g class="kz-bob">
            <!-- Outer pear-shaped glass envelope (3-tone cel-shaded) -->
            <path d="M-56 -14 A56 56 0 1 1 56 -14 C56 14 34 26 26 42 L-26 42 C-34 26 -56 14 -56 -14 Z" fill="${c2}"/>
            <path d="M-46 -14 A46 46 0 1 1 46 -14 C46 10 26 22 20 38 L-20 38 C-26 22 -46 10 -46 -14 Z" fill="#FFF3B0"/>
            <!-- Cool glass shadow rim on right -->
            <path d="M36 -42 A54 54 0 0 1 24 40 L14 40 A48 48 0 0 0 32 -36 Z" fill="#CC8800" opacity="0.28"/>

            <!-- Glass stem press & molybdenum support wires -->
            <path d="M-8 38 L-5 12 L5 12 L8 38 Z" fill="#B8EEFF" opacity="0.7"/>
            <line x1="-6" y1="16" x2="-16" y2="-18" stroke="#5D7299" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="6" y1="16" x2="16" y2="-18" stroke="#5D7299" stroke-width="2.2" stroke-linecap="round"/>

            <!-- Glowing coiled tungsten filament & electric core bloom -->
            <circle class="kz-pulse-soft" cx="0" cy="-16" r="24" fill="#FFFFFF" opacity="0.55"/>
            <path d="M-16 -18 Q-12 -32 -8 -18 Q-4 -32 0 -18 Q4 -32 8 -18 Q12 -32 16 -18" fill="none" stroke="${c1}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M-16 -18 Q-12 -32 -8 -18 Q-4 -32 0 -18 Q4 -32 8 -18 Q12 -32 16 -18" fill="none" stroke="#FFF7DC" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Glossy glass reflection arcs -->
            <path d="M-40 -26 A44 44 0 0 1 -6 -52" fill="none" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" opacity="0.72"/>
            <path d="M-34 -8 A38 38 0 0 1 -30 -24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.55"/>

            <!-- Threaded brass Edison screw base & ceramic insulator skirt -->
            <rect x="-25" y="40" width="50" height="26" rx="7" fill="#5D7299"/>
            <rect x="-25" y="40" width="16" height="26" rx="6" fill="#9BB3DE" opacity="0.7"/>
            <rect x="6" y="40" width="19" height="26" rx="6" fill="#2A3B63" opacity="0.75"/>
            <line x1="-24" y1="47" x2="24" y2="49" stroke="#D8E6FF" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="-24" y1="56" x2="24" y2="58" stroke="#D8E6FF" stroke-width="3.2" stroke-linecap="round"/>
            <!-- Black ceramic insulator & brass contact tip -->
            <path d="M-18 66 L18 66 L12 75 L-12 75 Z" fill="#182B59"/>
            <ellipse cx="0" cy="76" rx="8" ry="4" fill="${c2}"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'flight':
      return `
        ${kzGlow(uid, 258, 70, 66, '#FFB800', 0.34)}
        <circle cx="258" cy="70" r="24" fill="#FFB800"/>
        <circle cx="253" cy="65" r="15" fill="#FFF3B0" opacity="0.65"/>
        ${kzCloud(86, 86, 1.05, '#FFFFFF', 0.28)}
        ${kzCloud(244, 134, 0.9, '#6BF0FF', 0.26)}
        ${seamlessGround(uid, '#00C875', '#0D5C54', 'hills', s)}

        <!-- Aerodynamic slipstream contrails -->
        <path d="M18 152 Q92 146 152 126" stroke="#E0F7FF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.48"/>
        <path d="M34 162 Q100 155 150 136" stroke="#6BF0FF" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.38"/>

        <!-- Collector-grade Vintage Biplane Aircraft -->
        <g transform="translate(178, 126) rotate(-10)">
          <g class="kz-bob">
            <!-- Fixed landing gear struts & spoked wheels -->
            <line x1="16" y1="18" x2="26" y2="38" stroke="#1C3564" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="40" y1="18" x2="30" y2="38" stroke="#1C3564" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="28" cy="40" r="9" fill="#182C58"/>
            <circle cx="28" cy="40" r="4.5" fill="${c2}"/>
            <circle cx="27" cy="39" r="1.5" fill="#FFF7DC"/>

            <!-- Vertical tail fin & striped rudder -->
            <path d="M-64 6 Q-78 -12 -80 -22 Q-64 -24 -48 -14 L-40 6 Z" fill="${c3}"/>
            <path d="M-76 -18 L-68 -19 L-62 4 L-68 4 Z" fill="#FFF7DC" opacity="0.8"/>

            <!-- Sculpted 3-tone fuselage with riveted nose cowling -->
            <path d="M-70 6 Q-22 -18 58 -10 Q84 -6 90 8 Q84 22 56 22 L-64 18 Z" fill="${c1}"/>
            <path d="M-56 -2 Q-12 -14 58 -8 Q74 -6 82 2 L-56 4 Z" fill="#FFFFFF" opacity="0.22"/>
            <path d="M-64 10 L86 10 Q82 22 56 22 L-64 18 Z" fill="#071021" opacity="0.24"/>

            <!-- Metallic radial engine cowling & exhaust pipes -->
            <path d="M62 -9 Q84 -6 90 8 Q84 21 62 21 Z" fill="#5D7299"/>
            <path d="M62 -9 Q78 -6 86 2 L62 2 Z" fill="#9BB3DE" opacity="0.7"/>
            <circle cx="66" cy="-2" r="1.8" fill="#FFF7DC"/>
            <circle cx="66" cy="6" r="1.8" fill="#FFF7DC"/>
            <circle cx="66" cy="14" r="1.8" fill="#FFF7DC"/>

            <!-- Crossed rigging wires & interplane struts -->
            <line x1="-4" y1="-22" x2="32" y2="14" stroke="#FFF7DC" stroke-width="1.4" opacity="0.55"/>
            <line x1="32" y1="-22" x2="-4" y2="14" stroke="#FFF7DC" stroke-width="1.4" opacity="0.55"/>
            <rect x="-6" y="-24" width="4.5" height="40" rx="2" fill="#FFF3B0"/>
            <rect x="28" y="-24" width="4.5" height="40" rx="2" fill="#FFF3B0"/>

            <!-- Upper & lower cambered airfoil wings with rib lines -->
            <rect x="-22" y="-36" width="74" height="13" rx="6.5" fill="${c2}"/>
            <rect x="-20" y="-36" width="70" height="4.5" rx="2.5" fill="#FFF7DC" opacity="0.6"/>
            <circle cx="38" cy="-29.5" r="4.5" fill="${c3}"/>
            <circle cx="38" cy="-29.5" r="2" fill="#FFFFFF"/>

            <rect x="-14" y="13" width="66" height="11" rx="5.5" fill="${c2}"/>
            <rect x="-12" y="13" width="62" height="3.5" rx="2" fill="#FFF7DC" opacity="0.55"/>

            <!-- Cockpit leather rim & glass windscreen -->
            <path d="M12 -10 Q32 -24 46 -8 Z" fill="#B8EEFF" opacity="0.85"/>
            <path d="M16 -12 Q28 -20 38 -11" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>

            <!-- Brass spinner cone & motion-blurred propeller disc -->
            <ellipse class="kz-pulse-soft" cx="94" cy="8" rx="4.5" ry="28" fill="#FFFFFF" opacity="0.82"/>
            <path d="M88 2 Q98 8 88 14 Z" fill="${c2}"/>

            ${kzBird(18, -16, 0.62, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
          </g>
        </g>
        ${kzTree(54, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(288, 240, 0.88, '#6B3423', '#7CFF6B', '#009E60', 'round')}
      `;

    case 'atom':
      return `
        ${kzGlow(uid, 170, 134, 96, c1, 0.32)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', s)}

        <!-- Collector-grade Quantum Atomic Model -->
        <g transform="translate(170, 134)">
          <g class="kz-spin-slow">
            <!-- Soft orbital glow halos -->
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c1}" stroke-width="9" opacity="0.14"/>
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c2}" stroke-width="9" opacity="0.14" transform="rotate(60)"/>
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c3}" stroke-width="9" opacity="0.14" transform="rotate(120)"/>

            <!-- Crisp 3D-tilted electron orbital tracks -->
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c1}" stroke-width="4.5"/>
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c2}" stroke-width="4.5" transform="rotate(60)"/>
            <ellipse cx="0" cy="0" rx="86" ry="31" fill="none" stroke="${c3}" stroke-width="4.5" transform="rotate(120)"/>

            <!-- Trailing comet wakes & 3-tone glowing electrons -->
            <circle cx="86" cy="0" r="14" fill="#FFFFFF" opacity="0.22"/>
            <circle cx="86" cy="0" r="8.5" fill="#6BF0FF"/>
            <circle cx="84" cy="-2" r="3.5" fill="#FFFFFF"/>

            <circle cx="-43" cy="74" r="14" fill="${c2}" opacity="0.24"/>
            <circle cx="-43" cy="74" r="8.5" fill="${c2}"/>
            <circle cx="-45" cy="72" r="3.5" fill="#FFF7DC"/>

            <circle cx="-43" cy="-74" r="14" fill="${c3}" opacity="0.24"/>
            <circle cx="-43" cy="-74" r="8.5" fill="${c3}"/>
            <circle cx="-45" cy="-76" r="3.5" fill="#FFB3C6"/>
          </g>

          <!-- 3D-packed Proton & Neutron Nucleus Cluster (3-tone cel-shaded) -->
          <g class="kz-pulse-soft">
            <circle cx="0" cy="0" r="32" fill="#FFF7DC" opacity="0.16"/>
            <!-- Back nucleons -->
            <circle cx="-13" cy="10" r="11" fill="#0B5F8A"/>
            <circle cx="14" cy="9" r="11" fill="#B83B5E"/>
            <circle cx="0" cy="-16" r="11" fill="#CC8800"/>
            <!-- Mid nucleons -->
            <circle cx="-11" cy="-8" r="13" fill="${c3}"/>
            <circle cx="-14" cy="-11" r="4.5" fill="#FFB3C6" opacity="0.8"/>
            <circle cx="12" cy="-7" r="13" fill="${c1}"/>
            <circle cx="9" cy="-10" r="4.5" fill="#B8FFF5" opacity="0.8"/>
            <circle cx="0" cy="12" r="13" fill="${c2}"/>
            <circle cx="-3" cy="9" r="4.5" fill="#FFF7DC" opacity="0.8"/>
            <!-- Central sunlit nucleon -->
            <circle cx="0" cy="-1" r="11" fill="#FFF3B0"/>
            <circle cx="-3" cy="-4" r="4" fill="#FFFFFF"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'dna':
      return `
        ${kzGlow(uid, 170, 134, 96, c1, 0.3)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#00B86B', '#0F384A', 'cosmic', s)}

        <!-- Collector-grade Molecular DNA Double Helix -->
        <g transform="translate(170, 134) rotate(-14)">
          <g class="kz-bob">
            <!-- Back sugar-phosphate ribbon -->
            <path d="M-96 0 Q-54 50 -12 0 T72 0 T106 20" stroke="#B8761A" stroke-width="9" stroke-linecap="round" fill="none" opacity="0.7"/>
            <path d="M-96 0 Q-54 50 -12 0 T72 0 T106 20" stroke="${c2}" stroke-width="5" stroke-linecap="round" fill="none"/>

            <!-- 9 Paired Nucleotide Base-Pair Rungs with hydrogen-bond centers -->
            ${[-84, -63, -42, -21, 0, 21, 42, 63, 84].map((x, idx) => {
              const amp = Math.round(Math.sin((idx * Math.PI) / 4) * 36);
              const colA = idx % 2 === 0 ? c1 : c3;
              const colB = idx % 2 === 0 ? c2 : '#6BF0FF';
              return `
                <line x1="${x}" y1="${-amp}" x2="${x}" y2="-2" stroke="${colA}" stroke-width="7.5" stroke-linecap="round"/>
                <line x1="${x}" y1="2" x2="${x}" y2="${amp}" stroke="${colB}" stroke-width="7.5" stroke-linecap="round"/>
                <circle cx="${x}" cy="0" r="2.6" fill="#FFF7DC" opacity="0.9"/>
                <circle cx="${x}" cy="${-amp}" r="8.5" fill="${colA}"/>
                <circle cx="${x - 2}" cy="${-amp - 2}" r="3" fill="#FFFFFF" opacity="0.7"/>
                <circle cx="${x}" cy="${amp}" r="8.5" fill="${colB}"/>
                <circle cx="${x - 2}" cy="${amp - 2}" r="3" fill="#FFFFFF" opacity="0.7"/>
              `;
            }).join('')}

            <!-- Front sunlit sugar-phosphate ribbon -->
            <path d="M-96 0 Q-54 -50 -12 0 T72 0 T106 -20" stroke="#182C58" stroke-width="9.5" stroke-linecap="round" fill="none" opacity="0.45"/>
            <path d="M-96 0 Q-54 -50 -12 0 T72 0 T106 -20" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.92"/>
          </g>
        </g>

        <!-- Holographic genome readout panels -->
        <g opacity="0.88">
          <rect x="38" y="54" width="54" height="34" rx="7" fill="#0F2C4C" opacity="0.75"/>
          <rect x="44" y="61" width="42" height="6" rx="3" fill="${c1}"/>
          <rect x="44" y="72" width="28" height="6" rx="3" fill="${c3}"/>
          <circle cx="80" cy="75" r="3" fill="#FFF7DC"/>

          <rect x="248" y="156" width="54" height="30" rx="7" fill="#0F2C4C" opacity="0.75"/>
          <rect x="254" y="163" width="42" height="6" rx="3" fill="${c2}"/>
          <rect x="254" y="174" width="26" height="5" rx="2.5" fill="#6BF0FF"/>
        </g>
        ${kzBird(74, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'space':
      return `
        ${kzGlow(uid, 250, 74, 72, c1, 0.32)}
        ${kzSparkles(s, '#FFF3B0', '#6BF0FF')}

        <!-- 3-Tone Cel-Shaded Cratered Moon -->
        <g transform="translate(254, 78)">
          <circle cx="0" cy="0" r="36" fill="#EBF4FF"/>
          <path d="M14 -33 A36 36 0 0 1 -16 32 A30 30 0 0 0 14 -33 Z" fill="#8FA8D6" opacity="0.55"/>
          <circle cx="-11" cy="-9" r="9" fill="#B5CBE8"/>
          <circle cx="-10" cy="-8" r="7" fill="#9BB3DE"/>
          <circle cx="13" cy="11" r="6.5" fill="#9BB3DE"/>
          <circle cx="9" cy="-14" r="4.5" fill="#B5CBE8"/>
          <circle cx="-14" cy="14" r="5" fill="#B5CBE8"/>
          <path d="M-24 -20 A32 32 0 0 1 6 -32" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        </g>

        <!-- Collector-grade Multi-Stage Space Rocket -->
        <g transform="translate(148, 134) rotate(24)">
          <g class="kz-bob">
            <!-- Billowing multi-layered plasma exhaust plume with Mach diamonds -->
            <path class="kz-flame" d="M-20 58 Q0 132 20 58 Z" fill="#FF4D79"/>
            <path class="kz-flame" d="M-14 58 Q0 110 14 58 Z" fill="#FFB800"/>
            <path class="kz-flame" d="M-7 58 Q0 90 7 58 Z" fill="#FFF8D6"/>
            <polygon class="kz-pulse-soft" points="0,68 4,76 0,84 -4,76" fill="#FFFFFF" opacity="0.85"/>

            <!-- Swept aerodynamic booster fins with root fairings -->
            <polygon points="-22,22 -48,64 -18,54" fill="${c3}"/>
            <polygon points="-22,22 -36,46 -18,46" fill="#FF9EB5" opacity="0.55"/>
            <polygon points="22,22 48,64 18,54" fill="#B82B54"/>
            <polygon points="22,22 36,46 18,46" fill="${c3}"/>

            <!-- 3 Bell Engine Nozzles -->
            <polygon points="-14,52 -18,62 -8,62 -10,52" fill="#3B4E78"/>
            <polygon points="-4,52 -7,64 7,64 4,52" fill="#5D7299"/>
            <polygon points="10,52 8,62 18,62 14,52" fill="#2A3B63"/>

            <!-- 3-tone multi-panel spacecraft fuselage -->
            <path d="M-23 54 L-23 -24 Q0 -84 23 -24 L23 54 Z" fill="#F4F8FF"/>
            <path d="M-23 54 L-23 -24 Q-10 -60 -5 -68 L-5 54 Z" fill="#FFFFFF"/>
            <path d="M2 -68 Q23 -24 23 54 L2 54 Z" fill="#C4D8F8"/>

            <!-- Escape tower spire & painted command nose cone -->
            <rect x="-2" y="-92" width="4" height="16" rx="2" fill="${c2}"/>
            <circle cx="0" cy="-93" r="3" fill="#FFF7DC"/>
            <path d="M-17 -38 Q0 -80 17 -38 Z" fill="${c3}"/>
            <path d="M-17 -38 Q-6 -68 0 -72 L0 -38 Z" fill="#FF8FA3" opacity="0.6"/>

            <!-- Stage separation bands & roll-pattern checker strip -->
            <rect x="-23" y="26" width="46" height="13" fill="${c1}"/>
            <rect x="-23" y="26" width="16" height="13" fill="#72EFDD" opacity="0.45"/>
            <rect x="-23" y="14" width="15" height="7" fill="#1C3564"/>
            <rect x="8" y="14" width="15" height="7" fill="#1C3564"/>
            <line x1="-22" y1="-22" x2="22" y2="-22" stroke="#9BB3DE" stroke-width="1.6"/>

            <!-- Riveted brass viewport porthole with curved glass glint -->
            <circle cx="0" cy="-4" r="15" fill="#B8761A"/>
            <circle cx="-1" cy="-5" r="13.5" fill="${c2}"/>
            <circle cx="0" cy="-4" r="9.5" fill="#12244A"/>
            <circle cx="0" cy="-4" r="8" fill="#6BF0FF"/>
            <path d="M-5 -7 A6 6 0 0 1 3 -9" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
          </g>
        </g>
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', s)}
        ${kzBird(248, 214, 0.88, '#00F5D4', '#3A86FF', '#FFB800', true, 'astronaut')}
      `;

    case 'computer':
      return `
        ${kzGlow(uid, 170, 136, 94, c1, 0.3)}
        ${kzSparkles(s, '#00F5D4', c2)}
        ${seamlessGround(uid, '#2A467D', '#101E3D', 'city', s)}

        <!-- Collector-grade Workstation Monitor, PCB Logic Buses & Mechanical Keyboard -->
        <g transform="translate(170, 136)">
          <g class="kz-bob">
            <!-- PCB trace buses with gold via pads -->
            <path d="M-92 -20 L-76 -20 L-68 -12 L-62 -12" fill="none" stroke="${c1}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
            <circle cx="-92" cy="-20" r="4.5" fill="${c2}"/>
            <circle cx="-92" cy="-20" r="2" fill="#FFF7DC"/>

            <path d="M-92 12 L-72 12 L-66 4 L-62 4" fill="none" stroke="${c2}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
            <circle cx="-92" cy="12" r="4.5" fill="${c1}"/>

            <path d="M92 -20 L76 -20 L68 -12 L62 -12" fill="none" stroke="${c1}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
            <circle cx="92" cy="-20" r="4.5" fill="${c3}"/>

            <path d="M92 12 L72 12 L66 4 L62 4" fill="none" stroke="${c3}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
            <circle cx="92" cy="12" r="4.5" fill="${c2}"/>

            <!-- Pedestal stand & 3-tone mechanical keyboard deck -->
            <rect x="-18" y="34" width="36" height="18" rx="4" fill="#1C3564"/>
            <rect x="-18" y="34" width="12" height="18" rx="3" fill="#3B5998" opacity="0.6"/>
            <rect x="-54" y="48" width="108" height="18" rx="6" fill="${c1}"/>
            <rect x="-54" y="48" width="108" height="5" rx="3" fill="#FFF7DC" opacity="0.4"/>
            <rect x="-54" y="61" width="108" height="5" rx="3" fill="#0B1633" opacity="0.32"/>
            <!-- Keycap rows -->
            ${[-42, -30, -18, -6, 6, 18, 30].map((kx) => `
              <rect x="${kx}" y="53" width="9" height="4" rx="1.5" fill="#0F1F42"/>
            `).join('')}
            <rect x="-24" y="59" width="48" height="3.5" rx="1.5" fill="#0F1F42"/>

            <!-- Sculpted 3-tone CRT/Workstation Bezel -->
            <rect x="-66" y="-60" width="132" height="98" rx="15" fill="${c1}"/>
            <rect x="-62" y="-56" width="124" height="90" rx="12" fill="#2A467D"/>
            <path d="M-56 -56 L50 -56" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
            <!-- Power LED & cooling vent slits -->
            <circle cx="48" cy="28" r="3" fill="#00E07A"/>
            <rect x="-50" y="26.5" width="14" height="2.8" rx="1.4" fill="#122142"/>
            <rect x="-32" y="26.5" width="10" height="2.8" rx="1.4" fill="#122142"/>

            <!-- Deep phosphor display with syntax-highlighted code & mini chart -->
            <rect x="-54" y="-48" width="108" height="70" rx="8" fill="#0A162E"/>
            <!-- Code lines -->
            <rect x="-44" y="-36" width="16" height="6" rx="3" fill="#FF4D79"/>
            <rect x="-24" y="-36" width="38" height="6" rx="3" fill="#00F5D4"/>
            <rect x="-44" y="-24" width="62" height="6" rx="3" fill="${c2}"/>
            <rect x="-36" y="-12" width="44" height="6" rx="3" fill="${c3}"/>
            <rect class="kz-twinkle" x="14" y="-12" width="8" height="6" rx="2" fill="#FFFFFF"/>
            <rect x="-44" y="0" width="54" height="6" rx="3" fill="#3A86FF"/>
            <!-- Mini telemetry bar chart on right side of screen -->
            <rect x="26" y="-14" width="6" height="22" rx="2" fill="#00F5D4" opacity="0.85"/>
            <rect x="34" y="-24" width="6" height="32" rx="2" fill="#FFB800" opacity="0.85"/>
            <rect x="42" y="-8" width="6" height="16" rx="2" fill="#FF4D79" opacity="0.85"/>
            <!-- Diagonal screen glass sheen -->
            <polygon points="-52,-46 -18,-46 -52,-12" fill="#FFFFFF" opacity="0.09"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(268, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'ai':
      return `
        ${kzGlow(uid, 170, 130, 96, '#F15BB5', 0.32)}
        ${kzSparkles(s, '#00F5D4', '#F15BB5')}
        ${seamlessGround(uid, '#7209B7', '#132649', 'cosmic', s)}

        <!-- Collector-grade Artificial Intelligence Neural Core -->
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <!-- Rotating outer telemetry ring with orbital nodes -->
            <g class="kz-spin-slow">
              <circle cx="0" cy="0" r="70" fill="none" stroke="#00F5D4" stroke-width="3" stroke-dasharray="14 10" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="62" fill="none" stroke="#9B5CFF" stroke-width="1.6" stroke-dasharray="4 8" opacity="0.7"/>
              <circle cx="70" cy="0" r="4.5" fill="#FFB800"/>
              <circle cx="-70" cy="0" r="4.5" fill="#00F5D4"/>
              <circle cx="0" cy="-70" r="4.5" fill="#F15BB5"/>
              <circle cx="0" cy="70" r="4.5" fill="#FFF7DC"/>
            </g>

            <!-- 3-Tone Neural Containment Sphere -->
            <circle cx="0" cy="0" r="50" fill="#F15BB5"/>
            <circle cx="0" cy="0" r="46" fill="#162854"/>
            <path d="M-34 -28 A44 44 0 0 1 28 -34" fill="none" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.45"/>
            <path d="M32 -32 A46 46 0 0 1 -32 32 A42 42 0 0 0 32 -32 Z" fill="#09122B" opacity="0.42"/>

            <!-- Deep Neural Network Weighted Axons -->
            ${[
              [-32, -18, 0, -28], [0, -28, 32, -18],
              [-32, 18, 0, 28], [0, 28, 32, 18],
              [-32, -18, 0, 0], [32, -18, 0, 0],
              [-32, 18, 0, 0], [32, 18, 0, 0],
              [-32, -18, -32, 18], [32, -18, 32, 18]
            ].map(([x1, y1, x2, y2]) => `
              <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6BF0FF" stroke-width="2.6" opacity="0.8"/>
            `).join('')}

            <!-- Radiant Central Consciousness Core -->
            <circle class="kz-pulse-soft" cx="0" cy="0" r="19" fill="#FFB800" opacity="0.35"/>
            <circle cx="0" cy="0" r="13.5" fill="#FFB800"/>
            <circle cx="-3" cy="-3" r="6" fill="#FFF7DC"/>

            <!-- 6 Cel-Shaded Synaptic Nodes -->
            <circle cx="-32" cy="-18" r="8" fill="#00F5D4"/><circle cx="-34" cy="-20" r="2.6" fill="#FFFFFF"/>
            <circle cx="32" cy="-18" r="8" fill="#F15BB5"/><circle cx="30" cy="-20" r="2.6" fill="#FFB3C6"/>
            <circle cx="-32" cy="18" r="8" fill="#9B5CFF"/><circle cx="-34" cy="16" r="2.6" fill="#E6D4FF"/>
            <circle cx="32" cy="18" r="8" fill="#00F5D4"/><circle cx="30" cy="16" r="2.6" fill="#FFFFFF"/>
            <circle cx="0" cy="-28" r="8" fill="#FFFFFF"/><circle cx="0" cy="-28" r="4" fill="#3A86FF"/>
            <circle cx="0" cy="28" r="8" fill="#FFB800"/><circle cx="-2" cy="26" r="2.6" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.85, '#F15BB5', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'internet':
      return `
        ${kzGlow(uid, 170, 132, 96, c1, 0.32)}
        ${kzSparkles(s, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'cosmic', s)}

        <!-- Collector-grade Connected Earth & Global Satellite Network -->
        <g transform="translate(170, 132)">
          <!-- Back orbital data arcs -->
          <ellipse class="kz-dash" cx="0" cy="0" rx="88" ry="30" fill="none" stroke="${c2}" stroke-width="3.6" stroke-dasharray="10 7" transform="rotate(-18)"/>
          <ellipse class="kz-dash" cx="0" cy="0" rx="88" ry="30" fill="none" stroke="${c3}" stroke-width="3.6" stroke-dasharray="10 7" transform="rotate(18)"/>

          <!-- 3-Tone Cel-Shaded Earth Sphere -->
          <circle cx="0" cy="0" r="57" fill="#1860DB"/>
          <circle cx="-4" cy="-4" r="53" fill="#2176FF"/>
          <!-- Sculpted green continents -->
          <path d="M-38 -18 Q-12 -34 8 -14 Q16 2 -8 18 Q-28 24 -40 4 Z" fill="#00E07A"/>
          <path d="M16 -26 Q38 -16 42 12 Q26 28 14 14 Q10 -4 16 -26 Z" fill="#7CFF6B"/>
          <path d="M-20 32 Q0 26 12 42 Q-8 50 -24 40 Z" fill="#00C875"/>
          <!-- Glowing continental fiber-optic arcs & city nodes -->
          <path d="M-22 -8 Q0 -26 24 -6" fill="none" stroke="#FFF7DC" stroke-width="2" stroke-dasharray="4 3"/>
          <path d="M-16 8 Q6 24 28 8" fill="none" stroke="#00F5D4" stroke-width="2" stroke-dasharray="4 3"/>
          <circle cx="-22" cy="-8" r="3.2" fill="#FFF7DC"/>
          <circle cx="24" cy="-6" r="3.2" fill="#FFB800"/>
          <circle cx="-16" cy="8" r="2.8" fill="#00F5D4"/>
          <circle cx="28" cy="8" r="2.8" fill="#FF4D79"/>
          <!-- Terminator shadow & atmospheric rim highlight -->
          <path d="M26 -50 A57 57 0 0 1 -28 50 A48 48 0 0 0 26 -50 Z" fill="#081638" opacity="0.34"/>
          <path d="M-42 -32 A52 52 0 0 1 20 -48" fill="none" stroke="#FFF7DC" stroke-width="3.2" stroke-linecap="round" opacity="0.55"/>

          <!-- 4 Detailed Orbital Micro-Satellites with solar wings -->
          <g transform="translate(-78, -24) rotate(-18)">
            <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#3A86FF"/>
            <circle cx="0" cy="0" r="6" fill="#00F5D4"/>
            <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF"/>
          </g>
          <g transform="translate(78, 24) rotate(-18)">
            <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#9B5CFF"/>
            <circle cx="0" cy="0" r="6" fill="#FF4D79"/>
            <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF"/>
          </g>
          <g transform="translate(76, -26) rotate(18)">
            <rect x="-13" y="-2.8" width="26" height="5.6" rx="2" fill="#00F5D4"/>
            <circle cx="0" cy="0" r="5.5" fill="#FFB800"/>
            <circle cx="-1.5" cy="-1.5" r="1.8" fill="#FFF7DC"/>
          </g>
          <g transform="translate(-76, 26) rotate(18)">
            <rect x="-13" y="-2.8" width="26" height="5.6" rx="2" fill="#FFB800"/>
            <circle cx="0" cy="0" r="5.5" fill="#9B5CFF"/>
            <circle cx="-1.5" cy="-1.5" r="1.8" fill="#FFFFFF"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'phone')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'phone')}
      `;

    case 'medicine':
      return `
        ${kzGlow(uid, 170, 134, 94, '#00F5D4', 0.3)}
        ${kzSparkles(s, '#00F5D4', '#FF4D79')}
        ${seamlessGround(uid, '#00B86B', '#0E3E52', 'hills', s)}

        <!-- Collector-grade Bio-Shield & Medical Science Emblem -->
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <!-- Outer beveled cyan shield rim -->
            <path d="M0 -68 L58 -44 L52 16 C44 50 20 70 0 78 C-20 70 -44 50 -52 16 L-58 -44 Z" fill="#00B4D8"/>
            <path d="M0 -66 L55 -43 L49 15 C42 47 19 67 0 74 C-19 67 -42 47 -49 15 L-55 -43 Z" fill="#00F5D4"/>
            <!-- Inner recessed deep-indigo heraldic plate (3-tone split) -->
            <path d="M0 -57 L47 -37 L42 13 C36 41 16 58 0 65 C-16 58 -36 41 -42 13 L-47 -37 Z" fill="#183668"/>
            <path d="M0 -57 L0 65 C16 58 36 41 42 13 L47 -37 Z" fill="#0F244A" opacity="0.65"/>
            <!-- Sunlit top-left specular bevel -->
            <path d="M-44 -34 L-4 -51" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.65"/>

            <!-- Embossed 3-tone Medical Cross -->
            <rect x="-13" y="-35" width="26" height="70" rx="7" fill="#D6285A"/>
            <rect x="-35" y="-13" width="70" height="26" rx="7" fill="#D6285A"/>
            <rect x="-12" y="-34" width="22" height="66" rx="6" fill="#FF4D79"/>
            <rect x="-34" y="-12" width="66" height="22" rx="6" fill="#FF4D79"/>
            <!-- Top-left cross highlight -->
            <rect x="-10" y="-32" width="6" height="20" rx="3" fill="#FFB3C6" opacity="0.65"/>
            <rect x="-32" y="-10" width="20" height="5" rx="2.5" fill="#FFB3C6" opacity="0.65"/>

            <!-- Glowing ECG Heartbeat Pulse Line across cross -->
            <path d="M-28 0 L-12 0 L-6 -12 L2 14 L8 -6 L14 0 L28 0" fill="none" stroke="#FFF7DC" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

            <!-- Floating capsule, antibody & healing orbs -->
            <g transform="translate(-72, -16) rotate(-25)">
              <g class="kz-float-up">
                <rect x="-12" y="-6" width="24" height="12" rx="6" fill="#00E07A"/>
                <rect x="0" y="-6" width="12" height="12" rx="6" fill="#FFF7DC"/>
              </g>
            </g>
            <g transform="translate(72, -22)">
              <g class="kz-float-up" style="animation-delay:0.7s">
                <circle cx="0" cy="0" r="10" fill="#FFB800"/>
                <circle cx="-3" cy="-3" r="3.5" fill="#FFF7DC"/>
              </g>
            </g>
            <g transform="translate(66, 26)">
              <g class="kz-float-up" style="animation-delay:1.3s">
                <circle cx="0" cy="0" r="8" fill="#6BF0FF"/>
                <circle cx="-2" cy="-2" r="2.8" fill="#FFFFFF"/>
              </g>
            </g>
          </g>
        </g>
        ${kzBird(76, 218, 0.86, '#FFFFFF', '#00F5D4', '#FFB800', false, 'glasses')}
        ${kzBird(264, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'earth-climate':
      return `
        ${kzGlow(uid, 170, 130, 96, '#00E07A', 0.32)}
        ${kzCloud(82, 66, 0.9, '#B8EEFF', 0.24)}
        ${kzCloud(262, 72, 0.85, '#FFFFFF', 0.22)}
        ${kzTree(46, 240, 0.95, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(294, 240, 0.95, '#6B3423', '#7CFF6B', '#00B86B', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', s)}

        <!-- Collector-grade Living Earth & Atmospheric Ozone Shield -->
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <!-- Outer pulsing protective atmosphere rings -->
            <circle class="kz-pulse-soft" cx="0" cy="0" r="74" fill="none" stroke="#00F5D4" stroke-width="2.2" stroke-dasharray="10 8" opacity="0.5"/>
            <circle class="kz-pulse-soft" cx="0" cy="0" r="66" fill="none" stroke="#00F5D4" stroke-width="5" opacity="0.65"/>

            <!-- 3-Tone Ocean Sphere -->
            <circle cx="0" cy="0" r="58" fill="#0077B6"/>
            <circle cx="-4" cy="-4" r="54" fill="#0096C7"/>

            <!-- Multi-tone lush continents with highland highlights -->
            <path d="M-38 -16 Q-8 -40 14 -12 Q24 10 -6 26 Q-32 32 -42 6 Z" fill="#00E07A"/>
            <path d="M-28 -14 Q-10 -28 4 -12 Q-8 4 -26 2 Z" fill="#7CFF6B" opacity="0.7"/>
            <path d="M18 -26 Q42 -14 44 16 Q26 30 16 14 Z" fill="#7CFF6B"/>
            <path d="M-14 34 Q6 28 20 42 Q2 52 -18 44 Z" fill="#00C875"/>

            <!-- Swirling atmospheric cloud bands -->
            <rect x="-46" y="-28" width="32" height="6" rx="3" fill="#FFFFFF" opacity="0.75"/>
            <rect x="6" y="4" width="38" height="6" rx="3" fill="#FFFFFF" opacity="0.7"/>
            <rect x="-32" y="24" width="26" height="5" rx="2.5" fill="#E0F7FF" opacity="0.65"/>

            <!-- Cool night-side terminator shadow & sunlit atmospheric rim -->
            <path d="M26 -51 A58 58 0 0 1 -28 51 A48 48 0 0 0 26 -51 Z" fill="#071B36" opacity="0.32"/>
            <path d="M-44 -32 A54 54 0 0 1 20 -50" fill="none" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>

            <!-- Orbiting solar & leaf stewardship nodes -->
            <circle cx="-68" cy="-24" r="7" fill="#FFB800"/>
            <circle cx="-70" cy="-26" r="2.5" fill="#FFF7DC"/>
            <circle cx="68" cy="22" r="7" fill="#00E07A"/>
            <circle cx="66" cy="20" r="2.5" fill="#B8FFF5"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(260, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'science':
    default:
      return `
        ${kzGlow(uid, 170, 138, 94, c1, 0.3)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'cosmic', s)}

        <!-- Collector-grade Chemistry Erlenmeyer Flask & Reaction Apparatus -->
        <g transform="translate(170, 142)">
          <!-- Brass lab burner / ring-stand base shadow -->
          <ellipse cx="0" cy="70" rx="54" ry="8" fill="#081229" opacity="0.45"/>

          <g class="kz-bob">
            <!-- Rubber stopper & curved glass vapor delivery tube -->
            <path d="M12 -74 Q36 -86 48 -60" fill="none" stroke="#B8EEFF" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
            <rect x="-15" y="-82" width="30" height="13" rx="4" fill="#3B4E78"/>
            <rect x="-15" y="-82" width="11" height="13" rx="3" fill="#6D84B4" opacity="0.7"/>

            <!-- Outer sculpted glass Erlenmeyer flask body -->
            <path d="M-19 -66 L19 -66 L19 -22 L58 46 Q64 62 46 66 L-46 66 Q-64 62 -58 46 L-19 -22 Z" fill="rgba(184,238,255,0.22)"/>
            <path d="M-19 -66 L19 -66 L19 -22 L58 46 Q64 62 46 66 L-46 66 Q-64 62 -58 46 L-19 -22 Z" fill="none" stroke="#B8EEFF" stroke-width="4.5" stroke-linejoin="round"/>

            <!-- 3-Tone Luminescent Swirling Chemical Reagent -->
            <path d="M-36 14 L36 14 L53 46 Q57 58 44 60 L-44 60 Q-57 58 -53 46 Z" fill="${c1}"/>
            <path d="M10 14 L36 14 L53 46 Q57 58 44 60 L10 60 Z" fill="#0B1633" opacity="0.22"/>
            <path d="M-32 16 L-12 16 L-26 56 L-44 56 Q-52 54 -48 46 Z" fill="#FFFFFF" opacity="0.22"/>
            <!-- Glossy liquid meniscus ellipse -->
            <ellipse cx="0" cy="14" rx="36" ry="7.5" fill="${c2}"/>
            <ellipse cx="-10" cy="13" rx="16" ry="3" fill="#FFF7DC" opacity="0.65"/>

            <!-- Volumetric measurement graduation tick marks -->
            <line x1="12" y1="-6" x2="22" y2="-6" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
            <line x1="16" y1="6" x2="28" y2="6" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
            <line x1="22" y1="26" x2="36" y2="26" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
            <line x1="28" y1="40" x2="42" y2="40" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.75"/>

            <!-- Effervescent rising reaction bubbles -->
            <circle class="kz-float-up" cx="-10" cy="4" r="7.5" fill="${c3}"/>
            <circle class="kz-float-up" style="animation-delay:0.55s" cx="12" cy="-16" r="6" fill="#FFF3B0"/>
            <circle class="kz-float-up" style="animation-delay:1.1s" cx="-2" cy="-38" r="6.5" fill="${c1}"/>
            <circle class="kz-float-up" style="animation-delay:0.85s" cx="48" cy="-54" r="4.5" fill="#00F5D4"/>

            <!-- Glass neck lip & curved specular sheen -->
            <rect x="-25" y="-72" width="50" height="10" rx="5" fill="#B8EEFF"/>
            <rect x="-22" y="-70" width="24" height="3.5" rx="1.8" fill="#FFFFFF" opacity="0.8"/>
            <path d="M-12 -52 L-12 -20 L-46 42" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" opacity="0.45"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;
  }
}
