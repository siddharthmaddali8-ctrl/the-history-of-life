// Rich Layered Kurzgesagt Scenes — Medieval, Navigation, Printing & Scientific Spark
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=18';

export function renderMedievalScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;

  switch (scene) {
    case 'compass':
      return `
        ${kzGlow(uid, 170, 134, 98, c2, 0.32)}
        ${kzSparkles(s, c2, c1)}
        ${kzCloud(68, 62, 0.85, '#6BF0FF', 0.22)}
        <g transform="translate(170, 140)">
          <!-- Top brass suspension crown & swivel loop -->
          <rect x="-10" y="-88" width="20" height="16" rx="5" fill="#B8761A"/>
          <rect x="-10" y="-88" width="10" height="16" rx="4" fill="#FFD166"/>
          <circle cx="0" cy="-98" r="11" fill="none" stroke="${c2}" stroke-width="5.5"/>
          <path d="M-7 -104 A9 9 0 0 1 6 -104" fill="none" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.8"/>

          <!-- Outer rotating brass astrolabe gimbal ring with degree ticks & medallions -->
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="83" fill="none" stroke="${c1}" stroke-width="2.2" stroke-dasharray="3 7" opacity="0.6"/>
            <circle cx="0" cy="0" r="78" fill="none" stroke="${c2}" stroke-width="1.5" opacity="0.35"/>
            ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const isCard = deg % 90 === 0;
              const r1 = isCard ? 75 : 77;
              const r2 = 84;
              return `<line x1="${Math.round(Math.cos(rad) * r1)}" y1="${Math.round(Math.sin(rad) * r1)}" x2="${Math.round(Math.cos(rad) * r2)}" y2="${Math.round(Math.sin(rad) * r2)}" stroke="${isCard ? '#FFF7DC' : c2}" stroke-width="${isCard ? 2.6 : 1.6}" stroke-linecap="round" opacity="${isCard ? 0.9 : 0.65}"/>`;
            }).join('')}
            <circle cx="0" cy="-83" r="4.5" fill="${c2}"/>
            <circle cx="-1" cy="-84" r="1.8" fill="#FFF7DC"/>
            <circle cx="0" cy="83" r="4.5" fill="${c3}"/>
            <circle cx="83" cy="0" r="3.8" fill="${c1}"/>
            <circle cx="-83" cy="0" r="3.8" fill="${c1}"/>
          </g>

          <!-- 3-tone cel-shaded brass housing & riveted bezel -->
          <circle cx="0" cy="0" r="73" fill="#B8761A"/>
          <path d="M-54 -49 A73 73 0 1 1 52 51 A70 70 0 1 0 -54 -49 Z" fill="#6E410C" opacity="0.55"/>
          <circle cx="0" cy="0" r="70" fill="${c2}"/>
          <path d="M-52 -46 A68 68 0 0 1 44 -52" fill="none" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" opacity="0.72"/>
          <!-- Brass bezel rivets -->
          ${[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const rx = Math.round(Math.cos(rad) * 66);
            const ry = Math.round(Math.sin(rad) * 66);
            return `<circle cx="${rx}" cy="${ry}" r="2.8" fill="#6E410C"/><circle cx="${rx - 0.7}" cy="${ry - 0.7}" r="1.3" fill="#FFF7DC" opacity="0.85"/>`;
          }).join('')}

          <!-- Deep sapphire compass bowl with terminator shadow & degree chapter ring -->
          <circle cx="0" cy="0" r="61" fill="#13254D"/>
          <path d="M-44 42 A61 61 0 0 0 44 -42 A58 58 0 0 1 -44 42 Z" fill="#08122B" opacity="0.5"/>
          <circle cx="0" cy="0" r="54" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="2 5" opacity="0.75"/>
          <circle cx="0" cy="0" r="46" fill="#0C1B3D"/>
          <circle cx="0" cy="0" r="32" fill="#142959" opacity="0.65"/>

          <!-- Intercardinal faceted rose points (NE, SE, SW, NW) -->
          ${[45, 135, 225, 315].map((deg) => `
            <g transform="rotate(${deg})">
              <polygon points="0,-42 7,-8 0,0" fill="${c1}"/>
              <polygon points="0,-42 -7,-8 0,0" fill="#0B5F8A"/>
            </g>
          `).join('')}

          <!-- Primary 4-point faceted compass rose petals (3-tone) -->
          <g>
            <!-- North petal -->
            <polygon points="0,-57 11,-11 0,0" fill="${c3}"/>
            <polygon points="0,-57 -11,-11 0,0" fill="#FF8FA3"/>
            <!-- South petal -->
            <polygon points="0,57 11,11 0,0" fill="#0D4F8B"/>
            <polygon points="0,57 -11,11 0,0" fill="${c1}"/>
            <!-- East petal -->
            <polygon points="57,0 11,11 0,0" fill="#B8761A"/>
            <polygon points="57,0 11,-11 0,0" fill="${c2}"/>
            <!-- West petal -->
            <polygon points="-57,0 -11,11 0,0" fill="#B8761A"/>
            <polygon points="-57,0 -11,-11 0,0" fill="#FFF3B0"/>
          </g>

          <!-- Cardinal diamond pips -->
          <circle cx="0" cy="-58" r="3" fill="#FFF7DC"/>
          <circle cx="0" cy="58" r="2.4" fill="${c1}"/>
          <circle cx="58" cy="0" r="2.4" fill="${c2}"/>
          <circle cx="-58" cy="0" r="2.4" fill="${c2}"/>

          <!-- Oscillating jeweled magnetic needle -->
          <g class="kz-tilt">
            <!-- Shadow under needle -->
            <path d="M2 -43 L11 2 L2 45 L-7 2 Z" fill="#050C1F" opacity="0.4"/>
            <!-- North half (faceted ruby/coral) -->
            <polygon points="0,-46 9,0 0,0" fill="${c3}"/>
            <polygon points="0,-46 -9,0 0,0" fill="#FF9EB5"/>
            <!-- South half (faceted luminous cyan-silver) -->
            <polygon points="0,46 9,0 0,0" fill="#5CA4D6"/>
            <polygon points="0,46 -9,0 0,0" fill="#E0F7FF"/>
            <!-- Jeweled brass pivot cap -->
            <circle cx="0" cy="0" r="10.5" fill="#B8761A"/>
            <circle cx="-1" cy="-1" r="8.5" fill="${c2}"/>
            <circle cx="-2.5" cy="-2.5" r="3.6" fill="#FFF7DC" opacity="0.9"/>
          </g>

          <!-- Curved glass dome specular reflection -->
          <path d="M-44 -28 A52 52 0 0 1 12 -50" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" opacity="0.28"/>
          <path d="M-38 -16 A46 46 0 0 1 -16 -38" fill="none" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
        </g>
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', s)}
        ${kzBird(68, 214, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(274, 216, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'printing':
      return `
        ${kzGlow(uid, 170, 136, 96, c1, 0.3)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(42, 240, 0.86, '#6B3423', '#9B5CFF', '#5A189A', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00D4E6', '#0077B6', 'round')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', s)}

        <!-- Collector-grade Gutenberg Timber Printing Press -->
        <g transform="translate(170, 168)">
          <!-- Floor shadow -->
          <ellipse cx="0" cy="74" rx="94" ry="9" fill="#0B0B24" opacity="0.4"/>

          <!-- Heavy oak base sleds / feet -->
          <rect x="-86" y="60" width="44" height="14" rx="5" fill="#6B301B"/>
          <rect x="-86" y="60" width="28" height="6" rx="3" fill="#9E4D2D"/>
          <rect x="42" y="60" width="44" height="14" rx="5" fill="#6B301B"/>
          <rect x="42" y="60" width="28" height="6" rx="3" fill="#9E4D2D"/>

          <!-- Left & right vertical oak cheeks with 3-tone shading & wood grain -->
          <rect x="-76" y="-76" width="22" height="142" rx="5" fill="#8C4227"/>
          <rect x="-76" y="-76" width="7" height="142" rx="3" fill="#BD6640"/>
          <rect x="-62" y="-76" width="8" height="142" rx="3" fill="#522214"/>
          <line x1="-68" y1="-58" x2="-68" y2="48" stroke="#6B301B" stroke-width="1.4" opacity="0.55"/>

          <rect x="54" y="-76" width="22" height="142" rx="5" fill="#8C4227"/>
          <rect x="54" y="-76" width="7" height="142" rx="3" fill="#BD6640"/>
          <rect x="68" y="-76" width="8" height="142" rx="3" fill="#522214"/>
          <line x1="62" y1="-58" x2="62" y2="48" stroke="#6B301B" stroke-width="1.4" opacity="0.55"/>

          <!-- Heavy mortised crown beam & cornice cap -->
          <rect x="-90" y="-86" width="180" height="26" rx="7" fill="#A65332"/>
          <rect x="-90" y="-86" width="180" height="8" rx="4" fill="#D98352"/>
          <rect x="-90" y="-67" width="180" height="7" rx="3" fill="#5E2918"/>
          <line x1="-82" y1="-82" x2="82" y2="-82" stroke="#FFF7DC" stroke-width="2.2" stroke-linecap="round" opacity="0.5"/>

          <!-- Iron corner reinforcement brackets & brass bolts -->
          <rect x="-78" y="-64" width="26" height="12" rx="3" fill="#2A3B63"/>
          <circle cx="-71" cy="-58" r="2.2" fill="${c2}"/>
          <circle cx="-59" cy="-58" r="2.2" fill="${c2}"/>
          <rect x="52" y="-64" width="26" height="12" rx="3" fill="#2A3B63"/>
          <circle cx="59" cy="-58" r="2.2" fill="${c2}"/>
          <circle cx="71" cy="-58" r="2.2" fill="${c2}"/>

          <!-- Lower crossbeam & oak press bed (coffin) -->
          <rect x="-66" y="16" width="132" height="22" rx="6" fill="#9E4D2D"/>
          <rect x="-66" y="16" width="132" height="6" rx="3" fill="#C97349"/>
          <rect x="-66" y="31" width="132" height="7" rx="3" fill="#522214"/>

          <!-- Brass type-chase frame & movable lead type rows -->
          <rect x="-52" y="8" width="104" height="10" rx="3" fill="#2A3B63"/>
          <rect x="-46" y="5" width="92" height="6" rx="2" fill="#FFF7DC"/>
          <rect x="-40" y="6.5" width="32" height="2.4" rx="1" fill="#3B4E78"/>
          <rect x="-4" y="6.5" width="42" height="2.4" rx="1" fill="${c3}"/>

          <!-- Leather ink-ball dabber resting on side bench -->
          <g transform="translate(88, 22)">
            <ellipse cx="0" cy="4" rx="11" ry="8" fill="#1A2647"/>
            <ellipse cx="-2" cy="2" rx="8" ry="5" fill="#3B4E78"/>
            <rect x="-3" y="-12" width="6" height="14" rx="3" fill="#A65332"/>
            <circle cx="0" cy="-12" r="4" fill="#D98352"/>
          </g>

          <!-- Animated threaded brass lead screw, bar lever & iron platen -->
          <g class="kz-bob">
            <!-- Brass screw housing collar -->
            <rect x="-20" y="-60" width="40" height="12" rx="4" fill="#B8761A"/>
            <rect x="-20" y="-60" width="22" height="5" rx="2" fill="#FFD166"/>

            <!-- Threaded lead screw shaft -->
            <rect x="-10" y="-50" width="20" height="44" rx="5" fill="${c2}"/>
            <rect x="-10" y="-50" width="7" height="44" rx="3" fill="#FFF3B0" opacity="0.65"/>
            <rect x="4" y="-50" width="6" height="44" rx="2" fill="#8C5312" opacity="0.55"/>
            <line x1="-10" y1="-42" x2="10" y2="-38" stroke="#6E410C" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="-10" y1="-32" x2="10" y2="-28" stroke="#6E410C" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="-10" y1="-22" x2="10" y2="-18" stroke="#6E410C" stroke-width="2.4" stroke-linecap="round"/>

            <!-- Pull-bar lever & turned wooden handle -->
            <rect x="6" y="-36" width="54" height="7" rx="3.5" fill="#2A3B63"/>
            <rect x="6" y="-36" width="54" height="2.5" rx="1.2" fill="#6BF0FF" opacity="0.45"/>
            <rect x="52" y="-39" width="22" height="13" rx="6" fill="#B85D38"/>
            <rect x="54" y="-37" width="16" height="4" rx="2" fill="#E39E64"/>

            <!-- Guide rods -->
            <rect x="-34" y="-60" width="4.5" height="48" rx="2" fill="#7D96C2"/>
            <rect x="29.5" y="-60" width="4.5" height="48" rx="2" fill="#7D96C2"/>

            <!-- Heavy 3-tone iron platen press plate -->
            <rect x="-48" y="-14" width="96" height="18" rx="5" fill="${c1}"/>
            <rect x="-48" y="-14" width="96" height="5" rx="2.5" fill="#FFF7DC" opacity="0.45"/>
            <rect x="-48" y="-1" width="96" height="5" rx="2.5" fill="#0B1633" opacity="0.3"/>
            <circle cx="-36" cy="-5" r="2.5" fill="${c2}"/>
            <circle cx="36" cy="-5" r="2.5" fill="${c2}"/>
          </g>
        </g>

        <!-- Illuminated printed sheets floating skyward -->
        <g transform="translate(82, 66) rotate(-14)">
          <g class="kz-float-up">
            <rect x="2" y="3" width="42" height="52" rx="6" fill="#0B1633" opacity="0.25"/>
            <rect x="0" y="0" width="42" height="52" rx="6" fill="#FFF8E7"/>
            <rect x="0" y="0" width="14" height="52" rx="5" fill="#FFFFFF" opacity="0.5"/>
            <!-- Illuminated drop-cap & rubricated lines -->
            <rect x="6" y="8" width="11" height="11" rx="2.5" fill="${c3}"/>
            <circle cx="11.5" cy="13.5" r="2.5" fill="#FFF7DC"/>
            <rect x="21" y="9" width="15" height="3.2" rx="1.5" fill="${c1}"/>
            <rect x="21" y="15" width="13" height="3.2" rx="1.5" fill="#3B4E78"/>
            <rect x="6" y="24" width="30" height="3" rx="1.5" fill="#3B4E78"/>
            <rect x="6" y="31" width="26" height="3" rx="1.5" fill="#3B4E78"/>
            <circle cx="30" cy="42" r="4.5" fill="${c2}"/>
            <circle cx="29" cy="41" r="1.8" fill="#FFF7DC"/>
          </g>
        </g>
        <g transform="translate(222, 56) rotate(16)">
          <g class="kz-float-up" style="animation-delay:0.9s">
            <rect x="2" y="3" width="42" height="52" rx="6" fill="#0B1633" opacity="0.25"/>
            <rect x="0" y="0" width="42" height="52" rx="6" fill="#FFF8E7"/>
            <rect x="6" y="8" width="11" height="11" rx="2.5" fill="${c1}"/>
            <rect x="21" y="9" width="15" height="3.2" rx="1.5" fill="${c3}"/>
            <rect x="21" y="15" width="12" height="3.2" rx="1.5" fill="#3B4E78"/>
            <rect x="6" y="24" width="30" height="3" rx="1.5" fill="#3B4E78"/>
            <rect x="6" y="31" width="22" height="3" rx="1.5" fill="#3B4E78"/>
            <rect x="6" y="39" width="18" height="3" rx="1.5" fill="${c2}"/>
          </g>
        </g>
        ${kzBird(170, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'telescope':
      return `
        ${kzGlow(uid, 254, 72, 74, c1, 0.34)}
        ${kzSparkles(s, '#FFE066', '#6BF0FF')}

        <!-- Ringed Gas Giant & Galilean Moons (3-tone cel-shaded) -->
        <g transform="translate(256, 76)">
          <g class="kz-bob">
            <!-- Back ring arc -->
            <path d="M-46 15 A50 14 -18 0 1 46 -15" fill="none" stroke="#B8761A" stroke-width="6.5" stroke-linecap="round" opacity="0.7"/>
            <!-- Planet sphere with 3-tone atmospheric bands -->
            <circle cx="0" cy="0" r="25" fill="${c3}"/>
            <path d="M-23 -6 Q0 4 23 -6" stroke="${c2}" stroke-width="5" fill="none" opacity="0.8"/>
            <path d="M-21 6 Q0 14 21 6" stroke="#FFF7DC" stroke-width="3" fill="none" opacity="0.55"/>
            <!-- Sunlit top-left crescent & cool right shadow -->
            <path d="M-16 -16 A22 22 0 0 1 8 -22" fill="none" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
            <path d="M12 -21 A25 25 0 0 1 -10 23 A22 22 0 0 0 12 -21 Z" fill="#0B1633" opacity="0.38"/>
            <!-- Front ring arc -->
            <path d="M46 -15 A50 14 -18 0 1 -46 15" fill="none" stroke="${c2}" stroke-width="6.5" stroke-linecap="round"/>
            <path d="M42 -13 A45 11 -18 0 1 -42 13" fill="none" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
            <!-- Orbiting Galilean moons -->
            <circle cx="-38" cy="-20" r="5.5" fill="#6BF0FF"/>
            <circle cx="-39.5" cy="-21.5" r="2" fill="#FFFFFF"/>
            <circle cx="44" cy="14" r="4.5" fill="#FFF3B0"/>
            <circle cx="34" cy="-24" r="3" fill="#FF8FA3"/>
          </g>
        </g>

        <!-- Starlight optical beam cone -->
        <polygon class="kz-pulse-soft" points="184,126 226,50 286,104" fill="${c1}" opacity="0.16"/>
        <polygon class="kz-pulse-soft" points="186,125 244,68 268,94" fill="#FFF7DC" opacity="0.12"/>

        ${seamlessGround(uid, '#1B4965', '#0D2647', 'hills', s)}

        <!-- Collector-grade Mahogany & Brass Tripod -->
        <g>
          <line x1="132" y1="180" x2="94" y2="246" stroke="#6B301B" stroke-width="10" stroke-linecap="round"/>
          <line x1="130" y1="180" x2="92" y2="245" stroke="#A65332" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="132" y1="180" x2="168" y2="246" stroke="#6B301B" stroke-width="10" stroke-linecap="round"/>
          <line x1="130" y1="180" x2="165" y2="245" stroke="#A65332" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="132" y1="180" x2="132" y2="248" stroke="#522214" stroke-width="8" stroke-linecap="round"/>
          <!-- Brass spreader & tripod foot caps -->
          <rect x="110" y="216" width="44" height="5" rx="2.5" fill="${c2}"/>
          <circle cx="132" cy="218.5" r="4" fill="#FFF7DC"/>
          <!-- Azimuth brass cradle & altitude arc -->
          <rect x="121" y="170" width="22" height="14" rx="5" fill="#B8761A"/>
          <rect x="121" y="170" width="12" height="14" rx="4" fill="${c2}"/>
          <path d="M116 174 A18 18 0 0 0 148 174" fill="none" stroke="${c2}" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="132" cy="168" r="6" fill="#B8761A"/>
          <circle cx="131" cy="167" r="3" fill="#FFF7DC"/>
        </g>

        <!-- Multi-Stage Brass Refractor Telescope -->
        <g transform="translate(136, 162) rotate(-32)">
          <g class="kz-tilt">
            <!-- Mounted brass finder scope on top brackets -->
            <rect x="-12" y="-27" width="44" height="9" rx="4" fill="#B8761A"/>
            <rect x="-12" y="-27" width="44" height="3.5" rx="2" fill="#FFF3B0" opacity="0.75"/>
            <rect x="-2" y="-18" width="4.5" height="8" fill="${c2}"/>
            <rect x="18" y="-18" width="4.5" height="8" fill="${c2}"/>

            <!-- Eyepiece cup & focus drawtube -->
            <rect x="-66" y="-9" width="24" height="18" rx="4" fill="${c3}"/>
            <rect x="-66" y="-9" width="24" height="5.5" rx="2" fill="#FF9EB5" opacity="0.65"/>
            <rect x="-69" y="-11" width="7" height="22" rx="3" fill="#1C3564"/>
            <!-- Focus rack-and-pinion brass wheel -->
            <circle cx="-46" cy="12" r="6.5" fill="#B8761A"/>
            <circle cx="-46.5" cy="11.5" r="4.2" fill="${c2}"/>
            <circle cx="-47.5" cy="10.5" r="1.6" fill="#FFF7DC"/>

            <!-- Main tapered brass optical tube (3-tone) -->
            <path d="M-44 -12 L48 -16 L48 16 L-44 12 Z" fill="${c2}"/>
            <path d="M-44 -12 L48 -16 L48 -6 L-44 -4 Z" fill="#FFF7DC" opacity="0.55"/>
            <path d="M-44 5 L48 7 L48 16 L-44 12 Z" fill="#8C5312" opacity="0.45"/>

            <!-- Riveted brass reinforcement collars -->
            <rect x="-24" y="-14" width="9" height="28" rx="2.5" fill="#B8761A"/>
            <rect x="-24" y="-14" width="9" height="8" rx="2" fill="#FFF3B0" opacity="0.6"/>
            <rect x="14" y="-16" width="10" height="32" rx="2.5" fill="#B8761A"/>
            <rect x="14" y="-16" width="10" height="9" rx="2" fill="#FFF3B0" opacity="0.6"/>
            <circle cx="19" cy="-8" r="1.6" fill="#FFF7DC"/>
            <circle cx="19" cy="8" r="1.6" fill="#522214"/>

            <!-- Flared objective dew-shield hood & sapphire lens -->
            <rect x="44" y="-20" width="32" height="40" rx="6" fill="${c1}"/>
            <rect x="44" y="-20" width="32" height="10" rx="4" fill="#9BF6FF" opacity="0.5"/>
            <rect x="44" y="10" width="32" height="10" rx="4" fill="#0B1633" opacity="0.32"/>
            <ellipse cx="76" cy="0" rx="6.5" ry="18.5" fill="#1C3564"/>
            <ellipse cx="76" cy="0" rx="4.8" ry="15.5" fill="#6BF0FF"/>
            <path d="M74 -11 A4 12 0 0 1 78 -3" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
          </g>
        </g>
        ${kzBird(72, 214, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'microscope':
    default:
      return `
        ${kzGlow(uid, 170, 128, 92, '#00F5D4', 0.3)}
        ${kzSparkles(s, '#00F5D4', c2)}
        ${seamlessGround(uid, '#00B4D8', '#14315C', 'cosmic', s)}

        <!-- Ornate Brass Compound Microscope Stand, Stage & Focus Knobs -->
        <g transform="translate(170, 128)">
          <!-- Curved brass C-arm behind ocular -->
          <path d="M54 22 C86 32 88 86 38 100" fill="none" stroke="#B8761A" stroke-width="14" stroke-linecap="round"/>
          <path d="M54 20 C84 30 85 82 38 98" fill="none" stroke="${c2}" stroke-width="7" stroke-linecap="round"/>
          <!-- Coarse & fine knurled brass focus wheels -->
          <circle cx="76" cy="54" r="12" fill="#8C5312"/>
          <circle cx="75" cy="53" r="9.5" fill="${c2}"/>
          <circle cx="73" cy="51" r="4" fill="#FFF7DC" opacity="0.75"/>
          <circle cx="74" cy="74" r="7" fill="#B8761A"/>
          <circle cx="73.5" cy="73.5" r="4.5" fill="#FFF3B0"/>

          <!-- Revolving nosepiece & objective turret below ocular -->
          <rect x="-20" y="72" width="40" height="14" rx="5" fill="#1C3564"/>
          <rect x="-16" y="84" width="10" height="12" rx="3" fill="${c2}"/>
          <rect x="6" y="84" width="10" height="12" rx="3" fill="${c1}"/>
          <!-- Mechanical stage plate & glowing glass specimen slide -->
          <rect x="-46" y="96" width="92" height="8" rx="4" fill="#1C3564"/>
          <rect x="-32" y="92" width="64" height="4.5" rx="2" fill="#B8EEFF" opacity="0.85"/>
          <rect x="-26" y="91" width="10" height="3" rx="1.5" fill="${c2}"/>
          <rect x="16" y="91" width="10" height="3" rx="1.5" fill="${c2}"/>

          <!-- Pillar & 3-tone horseshoe base -->
          <rect x="-12" y="102" width="24" height="10" rx="4" fill="#B8761A"/>
          <rect x="-56" y="106" width="112" height="16" rx="8" fill="${c1}"/>
          <rect x="-56" y="106" width="112" height="5" rx="3" fill="#9BF6FF" opacity="0.45"/>
          <rect x="-56" y="116" width="112" height="6" rx="3" fill="#0B1633" opacity="0.32"/>

          <!-- Giant Luminous Ocular Specimen Viewport (3-tone beveled brass housing) -->
          <circle cx="0" cy="0" r="78" fill="#112A4D"/>
          <circle cx="0" cy="0" r="75" fill="${c1}"/>
          <path d="M-56 -50 A75 75 0 0 1 54 -52" fill="none" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" opacity="0.65"/>
          <path d="M52 -54 A75 75 0 0 1 -54 52 A71 71 0 0 0 52 -54 Z" fill="#08142C" opacity="0.4"/>
          <!-- Brass ocular rivets -->
          ${[30, 150, 210, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const rx = Math.round(Math.cos(rad) * 70);
            const ry = Math.round(Math.sin(rad) * 70);
            return `<circle cx="${rx}" cy="${ry}" r="2.6" fill="${c2}"/><circle cx="${rx - 0.6}" cy="${ry - 0.6}" r="1.1" fill="#FFF7DC"/>`;
          }).join('')}

          <!-- Illuminated aquatic slide interior + micrometer reticle -->
          <circle cx="0" cy="0" r="64" fill="#0D3154"/>
          <circle cx="-6" cy="-6" r="56" fill="#144973" opacity="0.75"/>
          <circle cx="0" cy="0" r="58" fill="none" stroke="#6BF0FF" stroke-width="1.2" stroke-dasharray="2 8" opacity="0.4"/>
          <line x1="-58" y1="0" x2="-46" y2="0" stroke="#6BF0FF" stroke-width="1.5" opacity="0.45"/>
          <line x1="46" y1="0" x2="58" y2="0" stroke="#6BF0FF" stroke-width="1.5" opacity="0.45"/>
          <line x1="0" y1="-58" x2="0" y2="-46" stroke="#6BF0FF" stroke-width="1.5" opacity="0.45"/>
          <line x1="0" y1="46" x2="0" y2="58" stroke="#6BF0FF" stroke-width="1.5" opacity="0.45"/>

          <!-- Animated living microbes with organelles -->
          <g class="kz-bob">
            <!-- Paramecium with nucleus & contractile vacuole -->
            <g transform="translate(-24, -18) rotate(-20)">
              <ellipse cx="0" cy="0" rx="23" ry="13.5" fill="${c3}"/>
              <path d="M-16 -7 A18 9 0 0 1 12 -8" fill="none" stroke="#FFB3C6" stroke-width="2.8" stroke-linecap="round" opacity="0.75"/>
              <ellipse cx="-3" cy="1" rx="7" ry="5" fill="#FFF3B0"/>
              <circle cx="10" cy="-2" r="3.5" fill="#6BF0FF"/>
              <circle cx="-13" cy="3" r="2.2" fill="#FFF7DC" opacity="0.8"/>
            </g>

            <!-- Eukaryotic cell with 3-tone membrane, nucleus & mitochondria -->
            <g transform="translate(24, 15)">
              <circle cx="0" cy="0" r="21" fill="${c2}"/>
              <path d="M-14 -12 A17 17 0 0 1 10 -15" fill="none" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
              <circle cx="0" cy="0" r="10.5" fill="#FF4D79"/>
              <circle cx="-2.5" cy="-2.5" r="4" fill="#FFB3C6"/>
              <ellipse cx="-11" cy="8" rx="4" ry="2.2" fill="#00F5D4" transform="rotate(-30 -11 8)"/>
              <ellipse cx="12" cy="-7" rx="3.5" ry="2" fill="#7CFF6B" transform="rotate(35 12 -7)"/>
            </g>

            <!-- Rod bacillus with flagellum -->
            <g transform="translate(-18, 28) rotate(16)">
              <path d="M-18 0 Q-28 -6 -34 2" fill="none" stroke="#7CFF6B" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
              <rect x="-18" y="-6.5" width="34" height="13" rx="6.5" fill="#7CFF6B"/>
              <rect x="-14" y="-4" width="24" height="3.5" rx="1.8" fill="#E8FFDF" opacity="0.7"/>
              <circle cx="-8" cy="1" r="2.2" fill="#0D5C54"/>
              <circle cx="6" cy="1" r="2.2" fill="#0D5C54"/>
            </g>

            <!-- Luminous diatom / volvox colony -->
            <g transform="translate(18, -30)">
              <circle cx="0" cy="0" r="11" fill="#6BF0FF"/>
              <circle cx="-3" cy="-3" r="4.5" fill="#FFFFFF" opacity="0.85"/>
              <circle cx="4" cy="3" r="2.5" fill="#00B4D8"/>
              <circle cx="-4" cy="4" r="2" fill="#00F5D4"/>
            </g>
          </g>

          <!-- Glass lens curved specular reflections -->
          <path d="M-48 -34 A58 58 0 0 1 14 -56" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.34"/>
          <path d="M-42 -20 A48 48 0 0 1 -18 -42" stroke="#FFF7DC" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
        </g>
        ${kzBird(74, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;
  }
}
