// Kurzgesagt-Style Procedural Animated SVG Scene Engine
// Bold geometric flat vectors, vibrant layered palettes, zero black outlines,
// cute Kurzgesagt birds, glowing particles, and smooth CSS-driven SVG animations.

let uidCounter = 0;

function bird(x, y, scale, bodyColor, wingColor, beakColor = '#FFB800', flip = false) {
  const dir = flip ? -1 : 1;
  return `
    <g class="kz-bob" transform="translate(${x}, ${y}) scale(${scale * dir}, ${scale})">
      <!-- Legs -->
      <line x1="-4" y1="14" x2="-6" y2="23" stroke="${beakColor}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="4" y1="14" x2="6" y2="23" stroke="${beakColor}" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Tail -->
      <path d="M -14 2 L -24 -6 L -20 6 Z" fill="${wingColor}"/>
      <!-- Body -->
      <ellipse cx="0" cy="4" rx="14" ry="13" fill="${bodyColor}"/>
      <!-- Crest -->
      <path d="M -2 -10 Q 2 -19 7 -11 Q 10 -17 11 -8 Z" fill="${wingColor}"/>
      <!-- Wing -->
      <path d="M -9 3 Q -1 14 8 6 Q 3 -1 -9 3 Z" fill="${wingColor}"/>
      <!-- Eye -->
      <circle cx="6" cy="-1" r="4.3" fill="#FFFFFF"/>
      <circle cx="7.4" cy="-1" r="1.9" fill="#0B1528"/>
      <!-- Beak -->
      <polygon points="12,-2 22,1 12,5" fill="${beakColor}"/>
    </g>
  `;
}

function stars(seed = 1) {
  const pts = [
    [22, 20, 2.2], [58, 14, 1.5], [108, 22, 2.5], [156, 16, 1.8],
    [182, 34, 2.0], [34, 42, 1.4], [134, 38, 1.6], [84, 30, 1.3]
  ];
  return pts.map(([x, y, r], i) => {
    const ox = ((x + seed * 17) % 184) + 8;
    const oy = ((y + seed * 11) % 58) + 8;
    const delay = ((i * 0.45) % 2.4).toFixed(2);
    return `<circle class="kz-twinkle" style="animation-delay:${delay}s" cx="${ox}" cy="${oy}" r="${r}" fill="#FFFFFF" opacity="0.85"/>`;
  }).join('');
}

export function renderEventSVG(event, variant = 'card') {
  const uid = `kz${++uidCounter}`;
  const [c1, c2, c3] = event.palette || ['#00D4E6', '#FFB800', '#FF4D79'];
  const s = event.id;
  const isHero = variant === 'hero';
  const scene = event.scene || 'science';

  const skyTop = '#0D1B36';
  const skyMid = '#162C56';

  let content = '';

  switch (scene) {
    case 'fire':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Warm radial glow -->
        <circle class="kz-pulse" cx="100" cy="82" r="54" fill="${c1}" opacity="0.22"/>
        <circle class="kz-pulse" cx="100" cy="84" r="34" fill="${c2}" opacity="0.26"/>
        <!-- Distant hills -->
        <path d="M0 105 Q50 80 110 98 T200 94 L200 130 L0 130 Z" fill="#13254A"/>
        <path d="M0 112 Q100 96 200 110 L200 130 L0 130 Z" fill="#1C3461"/>
        <!-- Campfire logs -->
        <rect x="68" y="99" width="64" height="10" rx="5" fill="#5C2D1E" transform="rotate(-8 100 104)"/>
        <rect x="68" y="99" width="64" height="10" rx="5" fill="#7D3B24" transform="rotate(9 100 104)"/>
        <!-- Layered Kurzgesagt Flame -->
        <g class="kz-flame">
          <path d="M100 30 C124 56 130 82 118 98 C108 108 92 108 82 98 C70 82 76 56 100 30 Z" fill="${c3}"/>
          <path d="M100 44 C118 64 122 84 112 96 C105 103 95 103 88 96 C78 84 82 64 100 44 Z" fill="${c1}"/>
          <path d="M100 60 C110 74 112 87 106 95 C102 99 98 99 94 95 C88 87 90 74 100 60 Z" fill="${c2}"/>
        </g>
        <!-- Floating sparks -->
        <circle class="kz-float-up" cx="86" cy="54" r="2.8" fill="${c2}"/>
        <circle class="kz-float-up" style="animation-delay:0.8s" cx="114" cy="48" r="2.2" fill="${c1}"/>
        <circle class="kz-float-up" style="animation-delay:1.5s" cx="102" cy="36" r="2.5" fill="#FFF3B0"/>
        ${bird(42, 94, 0.72, '#00D4E6', '#3A86FF', '#FFB800', false)}
        ${bird(158, 94, 0.68, '#FF4D79', '#9B5CFF', '#FFB800', true)}
      `;
      break;

    case 'tools':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="65" r="46" fill="${c2}" opacity="0.16"/>
        <path d="M0 106 Q90 88 200 104 L200 130 L0 130 Z" fill="#172D56"/>
        <!-- Spear / Axe -->
        <g class="kz-tilt" transform="translate(100, 68)">
          <rect x="-54" y="-4" width="84" height="9" rx="4.5" fill="#9E5632" transform="rotate(-24)"/>
          <polygon points="18,-26 52,-34 36,-4 16,-12" fill="${c1}"/>
          <polygon points="24,-24 52,-34 38,-14" fill="${c3}"/>
          <!-- Binding -->
          <rect x="8" y="-17" width="10" height="16" rx="3" fill="${c2}" transform="rotate(-24 13 -9)"/>
        </g>
        <!-- Glowing geometric sparks -->
        <circle class="kz-twinkle" cx="144" cy="32" r="4" fill="${c3}"/>
        <circle class="kz-twinkle" style="animation-delay:0.7s" cx="156" cy="48" r="2.8" fill="${c2}"/>
        ${bird(42, 92, 0.7, c1, c2, '#FFB800', false)}
      `;
      break;

    case 'cave-art':
      content = `
        <rect width="200" height="130" fill="#2A172B"/>
        <!-- Cave wall arches -->
        <ellipse cx="100" cy="70" rx="88" ry="56" fill="#462238"/>
        <ellipse cx="100" cy="72" rx="72" ry="44" fill="#632E41"/>
        <!-- Flickering torchlight glow -->
        <circle class="kz-pulse" cx="100" cy="68" r="52" fill="${c2}" opacity="0.22"/>
        <!-- Stylized cave bison / animal silhouette -->
        <g transform="translate(56, 44)">
          <path d="M12 36 Q10 12 34 10 Q52 8 64 18 Q76 16 82 26 Q78 36 68 38 L68 54 L60 54 L58 40 L32 42 L28 54 L20 54 L22 40 Z" fill="${c1}"/>
          <path d="M22 18 Q36 12 52 18" stroke="${c2}" stroke-width="4" stroke-linecap="round" fill="none"/>
          <circle cx="72" cy="24" r="2.5" fill="#FFF"/>
        </g>
        <!-- Handprint dots -->
        <circle cx="34" cy="46" r="6" fill="${c3}" opacity="0.85"/>
        <circle cx="164" cy="48" r="5" fill="${c2}" opacity="0.8"/>
        <circle class="kz-float-up" cx="160" cy="86" r="3" fill="${c2}"/>
        <!-- Torch flame bottom left -->
        <g class="kz-flame" transform="translate(26, 98)">
          <path d="M0 -18 C8 -6 10 4 0 10 C-10 4 -8 -6 0 -18 Z" fill="${c2}"/>
        </g>
      `;
      break;

    case 'migration':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Glowing Sun/Moon -->
        <circle class="kz-pulse" cx="154" cy="34" r="18" fill="${c3}"/>
        <circle cx="154" cy="34" r="26" fill="${c3}" opacity="0.2"/>
        <!-- Mountain silhouettes -->
        <polygon points="0,104 42,50 86,104" fill="#1C3463"/>
        <polygon points="56,104 114,40 168,104" fill="#25447E"/>
        <polygon points="104,52 114,40 124,52" fill="#FFFFFF" opacity="0.85"/>
        <!-- Winding migration path -->
        <path d="M0 108 Q50 96 100 106 T200 100 L200 130 L0 130 Z" fill="${c2}" opacity="0.9"/>
        <path class="kz-dash" d="M12 114 Q70 100 128 112 T190 104" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="6 6" fill="none" stroke-linecap="round"/>
        ${bird(56, 86, 0.65, c1, '#9B5CFF', '#FFB800', false)}
        ${bird(98, 88, 0.56, '#FF4D79', c3, '#FFB800', false)}
      `;
      break;

    case 'farming':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <!-- Radiant sun -->
        <circle class="kz-pulse" cx="160" cy="30" r="16" fill="${c2}"/>
        <circle cx="160" cy="30" r="24" fill="${c2}" opacity="0.22"/>
        <!-- Rolling green hills -->
        <path d="M0 86 Q60 66 130 84 T200 78 L200 130 L0 130 Z" fill="#0E6B4E"/>
        <path d="M0 98 Q80 82 200 96 L200 130 L0 130 Z" fill="${c1}"/>
        <!-- Furrows -->
        <path d="M12 112 Q100 102 188 114" stroke="#084C38" stroke-width="3.5" fill="none" opacity="0.45"/>
        <path d="M22 122 Q100 114 178 124" stroke="#084C38" stroke-width="3.5" fill="none" opacity="0.45"/>
        <!-- Swaying golden wheat stalks -->
        ${[36, 56, 76, 128, 148, 168].map((x, idx) => `
          <g class="kz-sway" style="animation-delay:${(idx * 0.2).toFixed(1)}s" transform="translate(${x}, 96)">
            <line x1="0" y1="0" x2="0" y2="-32" stroke="#7CFF6B" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="-4" cy="-24" rx="4" ry="7" fill="${c2}" transform="rotate(-22 -4 -24)"/>
            <ellipse cx="4" cy="-24" rx="4" ry="7" fill="${c2}" transform="rotate(22 4 -24)"/>
            <ellipse cx="0" cy="-34" rx="4" ry="7" fill="#FFE066"/>
          </g>
        `).join('')}
        ${bird(102, 86, 0.72, '#FF4D79', '#9B5CFF', '#FFB800', false)}
      `;
      break;

    case 'temple':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="46" r="32" fill="${c1}" opacity="0.22"/>
        <path d="M0 108 Q100 98 200 108 L200 130 L0 130 Z" fill="#18325E"/>
        <!-- Megalith / Classical Temple Columns -->
        <rect x="38" y="98" width="124" height="12" rx="4" fill="${c2}"/>
        <rect x="48" y="54" width="14" height="46" rx="3" fill="${c1}"/>
        <rect x="78" y="54" width="14" height="46" rx="3" fill="${c1}"/>
        <rect x="108" y="54" width="14" height="46" rx="3" fill="${c1}"/>
        <rect x="138" y="54" width="14" height="46" rx="3" fill="${c1}"/>
        <!-- Pediment roof -->
        <polygon points="34,54 100,24 166,54" fill="${c3}"/>
        <polygon points="52,50 100,32 148,50" fill="${c2}"/>
        <!-- Glowing cosmic orb above -->
        <circle class="kz-bob" cx="100" cy="18" r="6" fill="#FFFFFF"/>
      `;
      break;

    case 'pottery':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <circle class="kz-pulse" cx="100" cy="68" r="46" fill="${c1}" opacity="0.18"/>
        <rect x="0" y="106" width="200" height="24" fill="#1A315B"/>
        <!-- Amphora / Ceramic Vessel -->
        <g class="kz-bob">
          <path d="M78 36 L122 36 L114 48 C134 62 132 94 114 106 L86 106 C68 94 66 62 86 48 Z" fill="${c1}"/>
          <rect x="74" y="30" width="52" height="9" rx="4.5" fill="${c3}"/>
          <!-- Decorative Kurzgesagt band -->
          <path d="M74 72 Q100 82 126 72" stroke="${c2}" stroke-width="6" fill="none"/>
          <circle cx="88" cy="62" r="3.5" fill="${c3}"/>
          <circle cx="100" cy="64" r="3.5" fill="${c3}"/>
          <circle cx="112" cy="62" r="3.5" fill="${c3}"/>
          <!-- Steam / Fermentation bubbles -->
          <circle class="kz-float-up" cx="92" cy="20" r="3.5" fill="${c2}"/>
          <circle class="kz-float-up" style="animation-delay:0.6s" cx="106" cy="16" r="4.5" fill="${c3}"/>
        </g>
      `;
      break;

    case 'wheel':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <path d="M0 106 L200 106 L200 130 L0 130 Z" fill="#18325E"/>
        <!-- Spinning Kurzgesagt Wheel / Gear -->
        <g class="kz-spin-slow" style="transform-origin: 100px 66px">
          <circle cx="100" cy="66" r="38" fill="none" stroke="${c1}" stroke-width="11"/>
          <circle cx="100" cy="66" r="38" fill="none" stroke="${c2}" stroke-width="4" stroke-dasharray="10 10"/>
          <line x1="100" y1="28" x2="100" y2="104" stroke="${c3}" stroke-width="6" stroke-linecap="round"/>
          <line x1="62" y1="66" x2="138" y2="66" stroke="${c3}" stroke-width="6" stroke-linecap="round"/>
          <line x1="73" y1="39" x2="127" y2="93" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
          <line x1="127" y1="39" x2="73" y2="93" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        </g>
        <circle cx="100" cy="66" r="12" fill="#0D1B36"/>
        <circle cx="100" cy="66" r="6" fill="${c2}"/>
        ${bird(42, 86, 0.65, c2, c3, '#FFB800', false)}
      `;
      break;

    case 'writing':
    case 'scroll':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="66" r="48" fill="${c1}" opacity="0.16"/>
        <!-- Glowing Scroll / Tablet -->
        <g class="kz-bob">
          <rect x="52" y="24" width="96" height="82" rx="10" fill="#FFF3D6"/>
          <rect x="44" y="20" width="112" height="14" rx="7" fill="${c2}"/>
          <rect x="44" y="96" width="112" height="14" rx="7" fill="${c2}"/>
          <!-- Stylized script lines -->
          <rect x="66" y="44" width="68" height="6" rx="3" fill="${c1}"/>
          <rect x="66" y="56" width="54" height="6" rx="3" fill="${c3}"/>
          <rect x="66" y="68" width="62" height="6" rx="3" fill="${c1}"/>
          <rect x="66" y="80" width="42" height="6" rx="3" fill="#9B5CFF"/>
        </g>
        <!-- Floating glowing letters/sparks -->
        <circle class="kz-float-up" cx="34" cy="58" r="4" fill="${c1}"/>
        <circle class="kz-float-up" style="animation-delay:0.7s" cx="168" cy="50" r="4.5" fill="${c3}"/>
      `;
      break;

    case 'pyramid':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Glowing sun -->
        <circle class="kz-pulse" cx="156" cy="34" r="18" fill="${c1}"/>
        <circle cx="156" cy="34" r="28" fill="${c1}" opacity="0.22"/>
        <!-- Desert dunes -->
        <path d="M0 104 Q60 92 120 104 T200 100 L200 130 L0 130 Z" fill="#E07A2F"/>
        <!-- Back pyramid -->
        <polygon points="104,104 146,48 188,104" fill="#C96A22"/>
        <polygon points="146,48 188,104 158,104" fill="#994B18"/>
        <!-- Main Great Pyramid -->
        <polygon points="26,106 90,26 154,106" fill="${c1}"/>
        <polygon points="90,26 154,106 106,106" fill="${c3}"/>
        <!-- Gleaming capstone -->
        <polygon points="79,40 90,26 101,40" fill="#FFFFFF"/>
        <circle class="kz-twinkle" cx="90" cy="24" r="4" fill="#FFF"/>
      `;
      break;

    case 'city':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="70" r="52" fill="${c1}" opacity="0.16"/>
        <!-- Stepped Ziggurat / Ancient City skyline -->
        <rect x="18" y="64" width="32" height="48" rx="4" fill="#294885"/>
        <rect x="150" y="58" width="32" height="54" rx="4" fill="#294885"/>
        <rect x="46" y="84" width="108" height="28" rx="4" fill="${c1}"/>
        <rect x="60" y="62" width="80" height="24" rx="4" fill="${c2}"/>
        <rect x="76" y="42" width="48" height="22" rx="4" fill="${c3}"/>
        <!-- Glowing windows -->
        <rect x="88" y="48" width="8" height="10" rx="2" fill="#FFF"/>
        <rect x="104" y="48" width="8" height="10" rx="2" fill="#FFF"/>
        <rect x="74" y="69" width="10" height="10" rx="2" fill="#0D1B36"/>
        <rect x="95" y="69" width="10" height="10" rx="2" fill="#0D1B36"/>
        <rect x="116" y="69" width="10" height="10" rx="2" fill="#0D1B36"/>
        <!-- River -->
        <rect x="0" y="108" width="200" height="22" fill="#00B4D8"/>
        <path class="kz-dash" d="M8 119 Q50 114 96 119 T192 119" stroke="#90F1FF" stroke-width="3" stroke-dasharray="14 10" fill="none"/>
      `;
      break;

    case 'ship':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle cx="162" cy="30" r="15" fill="${c3}"/>
        <!-- Bobbing Kurzgesagt Ship -->
        <g class="kz-bob">
          <!-- Mast -->
          <rect x="98" y="24" width="5" height="66" rx="2.5" fill="#FFB800"/>
          <!-- Billowing Sail -->
          <path d="M103 28 Q144 46 132 76 L103 76 Z" fill="#FFFFFF"/>
          <path d="M103 38 Q132 50 124 68 L103 68 Z" fill="${c2}" opacity="0.85"/>
          <path d="M98 34 Q72 52 78 74 L98 74 Z" fill="${c1}"/>
          <!-- Hull -->
          <path d="M50 82 L152 82 L138 102 L64 102 Z" fill="#FF6B2B"/>
          <path d="M56 88 L146 88" stroke="#FFB800" stroke-width="4"/>
        </g>
        <!-- Layered animated ocean waves -->
        <path d="M0 98 Q25 90 50 98 T100 98 T150 98 T200 98 L200 130 L0 130 Z" fill="#0096C7"/>
        <path d="M0 108 Q30 100 60 108 T120 108 T180 108 T210 108 L200 130 L0 130 Z" fill="${c1}"/>
      `;
      break;

    case 'compass':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle cx="100" cy="65" r="46" fill="${c1}" opacity="0.18"/>
        <circle cx="100" cy="65" r="38" fill="#142952" stroke="${c3}" stroke-width="6"/>
        <!-- Cardinal ticks -->
        <circle cx="100" cy="34" r="3" fill="#FFF"/>
        <circle cx="100" cy="96" r="3" fill="#FFF"/>
        <circle cx="69" cy="65" r="3" fill="#FFF"/>
        <circle cx="131" cy="65" r="3" fill="#FFF"/>
        <!-- Oscillating magnetic needle -->
        <g class="kz-tilt" style="transform-origin: 100px 65px">
          <polygon points="100,34 108,65 100,72 92,65" fill="${c2}"/>
          <polygon points="100,96 108,65 100,58 92,65" fill="${c1}"/>
          <circle cx="100" cy="65" r="5" fill="#FFF"/>
        </g>
      `;
      break;

    case 'printing':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <rect x="0" y="106" width="200" height="24" fill="#18325E"/>
        <!-- Press frame -->
        <rect x="52" y="28" width="12" height="80" rx="4" fill="#5C3B9E"/>
        <rect x="136" y="28" width="12" height="80" rx="4" fill="#5C3B9E"/>
        <rect x="46" y="22" width="108" height="14" rx="6" fill="${c1}"/>
        <!-- Moving screw & press plate -->
        <g class="kz-bob">
          <rect x="95" y="34" width="10" height="26" fill="${c2}"/>
          <rect x="68" y="56" width="64" height="12" rx="4" fill="${c3}"/>
        </g>
        <!-- Printed glowing sheet emerging -->
        <rect x="66" y="76" width="68" height="30" rx="4" fill="#FFFFFF"/>
        <rect x="76" y="83" width="48" height="4" rx="2" fill="${c1}"/>
        <rect x="76" y="91" width="38" height="4" rx="2" fill="${c3}"/>
        <rect x="76" y="99" width="44" height="4" rx="2" fill="#9B5CFF"/>
        ${bird(168, 86, 0.62, c2, c3, '#FFB800', true)}
      `;
      break;

    case 'telescope':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Ringed Planet in sky -->
        <g class="kz-bob" transform="translate(148, 36)">
          <circle cx="0" cy="0" r="15" fill="${c3}"/>
          <ellipse cx="0" cy="0" rx="26" ry="7" fill="none" stroke="${c1}" stroke-width="3.5" transform="rotate(-18)"/>
        </g>
        <!-- Light cone from telescope -->
        <polygon class="kz-pulse" points="86,62 152,18 166,54" fill="${c1}" opacity="0.22"/>
        <!-- Telescope tube & tripod -->
        <line x1="66" y1="80" x2="46" y2="116" stroke="#4868A8" stroke-width="5" stroke-linecap="round"/>
        <line x1="66" y1="80" x2="86" y2="116" stroke="#4868A8" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(66, 74) rotate(-32)">
          <rect x="-26" y="-9" width="58" height="18" rx="6" fill="${c2}"/>
          <rect x="26" y="-12" width="12" height="24" rx="4" fill="${c1}"/>
          <rect x="-32" y="-5" width="10" height="10" rx="3" fill="${c3}"/>
        </g>
        <path d="M0 112 Q100 102 200 112 L200 130 L0 130 Z" fill="#172D56"/>
      `;
      break;

    case 'microscope':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <!-- Petri Dish / Microscopic Zoom Circle -->
        <circle cx="100" cy="65" r="48" fill="#0B2D3D" stroke="${c1}" stroke-width="5"/>
        <circle cx="100" cy="65" r="42" fill="#0F4C5C" opacity="0.65"/>
        <!-- Animated Kurzgesagt Microbes -->
        <g class="kz-bob">
          <rect x="74" y="46" width="26" height="13" rx="6.5" fill="${c2}" transform="rotate(-20 87 52)"/>
          <circle cx="82" cy="52" r="2.2" fill="#0B1528"/>
          <circle cx="91" cy="50" r="2.2" fill="#0B1528"/>
        </g>
        <g class="kz-bob" style="animation-delay:0.7s">
          <circle cx="118" cy="74" r="14" fill="${c3}"/>
          <circle cx="114" cy="72" r="3" fill="#FFF"/>
          <circle cx="122" cy="72" r="3" fill="#FFF"/>
          <circle cx="118" cy="78" r="2.5" fill="#0B1528"/>
        </g>
        <circle class="kz-pulse" cx="84" cy="84" r="7" fill="${c1}"/>
        <circle class="kz-pulse" style="animation-delay:0.5s" cx="118" cy="44" r="5" fill="#FFB800"/>
      `;
      break;

    case 'steam':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Rising Kurzgesagt puff clouds -->
        <circle class="kz-float-up" cx="62" cy="36" r="11" fill="#FFFFFF" opacity="0.85"/>
        <circle class="kz-float-up" style="animation-delay:0.5s" cx="78" cy="24" r="14" fill="${c2}" opacity="0.75"/>
        <circle class="kz-float-up" style="animation-delay:1.0s" cx="98" cy="18" r="10" fill="#FFFFFF" opacity="0.6"/>
        <!-- Stylized Steam Locomotive / Engine -->
        <rect x="48" y="56" width="84" height="36" rx="10" fill="${c1}"/>
        <rect x="114" y="42" width="34" height="50" rx="6" fill="${c3}"/>
        <rect x="122" y="50" width="18" height="14" rx="3" fill="#0D1B36"/>
        <!-- Smokestack -->
        <rect x="56" y="38" width="14" height="22" rx="4" fill="${c2}"/>
        <!-- Spinning wheels -->
        <g class="kz-spin-slow" style="transform-origin: 68px 98px">
          <circle cx="68" cy="98" r="13" fill="${c2}" stroke="#0D1B36" stroke-width="3"/>
          <line x1="68" y1="87" x2="68" y2="109" stroke="#0D1B36" stroke-width="3"/>
        </g>
        <g class="kz-spin-slow" style="transform-origin: 102px 98px">
          <circle cx="102" cy="98" r="13" fill="${c2}" stroke="#0D1B36" stroke-width="3"/>
          <line x1="102" y1="87" x2="102" y2="109" stroke="#0D1B36" stroke-width="3"/>
        </g>
        <g class="kz-spin-slow" style="transform-origin: 134px 98px">
          <circle cx="134" cy="98" r="13" fill="${c2}" stroke="#0D1B36" stroke-width="3"/>
          <line x1="134" y1="87" x2="134" y2="109" stroke="#0D1B36" stroke-width="3"/>
        </g>
        <rect x="0" y="111" width="200" height="19" fill="#1C3563"/>
      `;
      break;

    case 'electricity':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <!-- Radiant Electric Aura -->
        <circle class="kz-pulse" cx="100" cy="60" r="48" fill="${c1}" opacity="0.24"/>
        <circle class="kz-pulse" cx="100" cy="60" r="32" fill="${c2}" opacity="0.28"/>
        <!-- Glowing Lightbulb -->
        <circle cx="100" cy="54" r="26" fill="${c1}"/>
        <rect x="88" y="76" width="24" height="14" rx="4" fill="#7B8CDE"/>
        <rect x="92" y="90" width="16" height="8" rx="4" fill="#4C5FA8"/>
        <!-- Lightning bolt inside -->
        <polygon class="kz-twinkle" points="103,36 90,56 100,56 96,72 111,50 101,50" fill="#FFFFFF"/>
        <!-- Orbiting electric sparks -->
        <line x1="56" y1="54" x2="42" y2="54" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <line x1="144" y1="54" x2="158" y2="54" stroke="${c2}" stroke-width="4" stroke-linecap="round"/>
        <line x1="68" y1="28" x2="58" y2="18" stroke="${c3}" stroke-width="4" stroke-linecap="round"/>
        <line x1="132" y1="28" x2="142" y2="18" stroke="${c3}" stroke-width="4" stroke-linecap="round"/>
      `;
      break;

    case 'flight':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <!-- Fluffy stylized clouds -->
        <g opacity="0.35">
          <circle cx="38" cy="96" r="16" fill="#FFFFFF"/>
          <circle cx="56" cy="96" r="20" fill="#FFFFFF"/>
          <circle cx="154" cy="90" r="18" fill="#FFFFFF"/>
          <circle cx="172" cy="94" r="14" fill="#FFFFFF"/>
        </g>
        <!-- Speed lines -->
        <line class="kz-dash" x1="14" y1="48" x2="64" y2="48" stroke="${c1}" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round"/>
        <line class="kz-dash" x1="20" y1="74" x2="58" y2="74" stroke="${c2}" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>
        <!-- Sleek Kurzgesagt Airplane / Flyer -->
        <g class="kz-bob" transform="translate(104, 60) rotate(-8)">
          <!-- Thruster flame -->
          <polygon class="kz-flame" points="-34,-3 -58,0 -34,6" fill="${c2}"/>
          <!-- Fuselage -->
          <path d="M-36 0 C-24 -12 24 -12 44 0 C24 12 -24 12 -36 0 Z" fill="${c1}"/>
          <!-- Wings -->
          <polygon points="-8,-4 12,-30 22,-26 8,-4" fill="${c3}"/>
          <polygon points="-8,4 12,28 22,24 8,4" fill="${c3}"/>
          <!-- Cockpit -->
          <ellipse cx="18" cy="-2" rx="10" ry="5" fill="#FFFFFF"/>
        </g>
      `;
      break;

    case 'atom':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="65" r="46" fill="${c1}" opacity="0.18"/>
        <!-- Orbital rings -->
        <g class="kz-spin-slow" style="transform-origin: 100px 65px">
          <ellipse cx="100" cy="65" rx="48" ry="18" fill="none" stroke="${c2}" stroke-width="3.5"/>
          <ellipse cx="100" cy="65" rx="48" ry="18" fill="none" stroke="${c1}" stroke-width="3.5" transform="rotate(60 100 65)"/>
          <ellipse cx="100" cy="65" rx="48" ry="18" fill="none" stroke="${c3}" stroke-width="3.5" transform="rotate(120 100 65)"/>
          <circle cx="148" cy="65" r="5.5" fill="#FFFFFF"/>
          <circle cx="76" cy="23" r="5.5" fill="${c2}"/>
          <circle cx="76" cy="107" r="5.5" fill="${c3}"/>
        </g>
        <!-- Nucleus -->
        <circle cx="96" cy="62" r="8" fill="${c1}"/>
        <circle cx="105" cy="66" r="8" fill="${c3}"/>
        <circle cx="99" cy="70" r="7" fill="${c2}"/>
      `;
      break;

    case 'dna':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <circle class="kz-pulse" cx="100" cy="65" r="48" fill="${c1}" opacity="0.15"/>
        <!-- Glowing Double Helix -->
        <g class="kz-bob">
          ${[34, 54, 74, 94, 114, 134, 154, 168].map((x, idx) => {
            const amp = Math.sin(idx * 0.9) * 24;
            const y1 = 65 + amp;
            const y2 = 65 - amp;
            return `
              <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${idx % 2 === 0 ? c2 : c3}" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
              <circle cx="${x}" cy="${y1}" r="5" fill="${c1}"/>
              <circle cx="${x}" cy="${y2}" r="5" fill="${c3}"/>
            `;
          }).join('')}
        </g>
      `;
      break;

    case 'space':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Planet / Moon horizon -->
        <circle cx="154" cy="116" r="44" fill="#2A447B"/>
        <circle cx="140" cy="96" r="7" fill="#1C315E"/>
        <circle cx="164" cy="104" r="5" fill="#1C315E"/>
        <!-- Kurzgesagt Rocket -->
        <g class="kz-bob" transform="translate(86, 62) rotate(32)">
          <!-- Thruster plume -->
          <path class="kz-flame" d="M-8 24 Q0 52 8 24 Z" fill="${c2}"/>
          <path class="kz-flame" d="M-4 24 Q0 42 4 24 Z" fill="#FFFFFF"/>
          <!-- Fins -->
          <polygon points="-14,10 -24,26 -10,22" fill="${c3}"/>
          <polygon points="14,10 24,26 10,22" fill="${c3}"/>
          <!-- Body -->
          <path d="M0 -30 C16 -14 16 14 12 24 L-12 24 C-16 14 -16 -14 0 -30 Z" fill="#FFFFFF"/>
          <path d="M0 -30 C8 -20 12 -10 12 -6 L-12 -6 C-12 -10 -8 -20 0 -30 Z" fill="${c3}"/>
          <!-- Porthole -->
          <circle cx="0" cy="4" r="7" fill="${c1}" stroke="#0D1B36" stroke-width="2.5"/>
        </g>
      `;
      break;

    case 'computer':
    case 'ai':
      // Directly inspired by user reference image #4 (Kurzgesagt purple/blue mainframe robot + perched bird + sine wave!)
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <!-- Retro-futuristic mainframe body -->
        <rect x="44" y="54" width="112" height="62" rx="10" fill="#2B48D9"/>
        <rect x="52" y="62" width="96" height="24" rx="5" fill="#0B1528"/>
        <!-- Oscillating neon sine wave inside screen -->
        <path class="kz-dash" d="M58 74 Q70 62 82 74 T106 74 T130 74 T144 74" stroke="${c3}" stroke-width="3.2" fill="none" stroke-dasharray="14 4"/>
        <path class="kz-dash" d="M58 74 Q70 86 82 74 T106 74 T130 74 T144 74" stroke="${c1}" stroke-width="3.2" fill="none" stroke-dasharray="14 4"/>
        <!-- Robot Head Screen -->
        <rect x="66" y="16" width="68" height="44" rx="9" fill="#7B2FFF"/>
        <rect x="73" y="22" width="54" height="32" rx="5" fill="#091224"/>
        <!-- Glowing green robot eyes -->
        <circle class="kz-pulse" cx="89" cy="35" r="5.5" fill="${c1}"/>
        <circle class="kz-pulse" cx="111" cy="35" r="5.5" fill="${c1}"/>
        <rect x="92" y="45" width="16" height="4" rx="2" fill="${c2}"/>
        <!-- Glowing red beacon on top -->
        <rect x="90" y="7" width="20" height="9" rx="4.5" fill="${c3}" class="kz-twinkle"/>
        <!-- Blinking LEDs -->
        <circle cx="62" cy="98" r="4" fill="${c1}" class="kz-twinkle"/>
        <circle cx="76" cy="98" r="4" fill="${c2}"/>
        <circle cx="90" cy="98" r="4" fill="${c3}" class="kz-twinkle"/>
        <rect x="106" y="94" width="36" height="8" rx="4" fill="#0B1528"/>
        <!-- Iconic pink Kurzgesagt bird perched on top-left! -->
        ${bird(42, 42, 0.56, '#FF4D79', '#D92662', '#FFB800', false)}
      `;
      break;

    case 'internet':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Glowing Planet + Network Nodes -->
        <circle cx="100" cy="65" r="34" fill="#183A7A" stroke="${c1}" stroke-width="3"/>
        <ellipse cx="100" cy="65" rx="34" ry="14" fill="none" stroke="${c1}" stroke-width="2" opacity="0.6"/>
        <ellipse cx="100" cy="65" rx="14" ry="34" fill="none" stroke="${c1}" stroke-width="2" opacity="0.6"/>
        <!-- Animated connection arcs -->
        <path class="kz-dash" d="M36 42 Q100 10 164 42" stroke="${c2}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
        <path class="kz-dash" d="M36 88 Q100 120 164 88" stroke="${c3}" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
        <!-- Nodes -->
        <circle class="kz-pulse" cx="36" cy="42" r="7" fill="${c2}"/>
        <circle class="kz-pulse" cx="164" cy="42" r="7" fill="${c3}"/>
        <circle class="kz-pulse" cx="36" cy="88" r="7" fill="${c1}"/>
        <circle class="kz-pulse" cx="164" cy="88" r="7" fill="${c2}"/>
      `;
      break;

    case 'medicine':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        <circle class="kz-pulse" cx="100" cy="65" r="46" fill="${c1}" opacity="0.2"/>
        <!-- Glowing Medical Shield / Capsule -->
        <g class="kz-bob">
          <path d="M100 22 L140 36 L136 74 C134 94 118 106 100 112 C82 106 66 94 64 74 L60 36 Z" fill="${c1}"/>
          <rect x="92" y="46" width="16" height="40" rx="4" fill="#FFFFFF"/>
          <rect x="80" y="58" width="40" height="16" rx="4" fill="#FFFFFF"/>
        </g>
        <!-- Floating protective sparkles -->
        <circle class="kz-float-up" cx="44" cy="68" r="4" fill="${c2}"/>
        <circle class="kz-float-up" style="animation-delay:0.8s" cx="158" cy="54" r="5" fill="${c3}"/>
      `;
      break;

    case 'war-empire':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="64" r="44" fill="${c1}" opacity="0.2"/>
        <!-- Stylized Crown / Banner -->
        <g class="kz-bob">
          <polygon points="56,88 64,42 86,62 100,32 114,62 136,42 144,88" fill="${c2}"/>
          <rect x="54" y="86" width="92" height="14" rx="5" fill="${c1}"/>
          <circle cx="100" cy="30" r="5" fill="#FFFFFF"/>
          <circle cx="64" cy="40" r="4" fill="${c3}"/>
          <circle cx="136" cy="40" r="4" fill="${c3}"/>
        </g>
        <path d="M0 108 Q100 98 200 108 L200 130 L0 130 Z" fill="#172D56"/>
      `;
      break;

    case 'earth-climate':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <!-- Glowing Planet Earth -->
        <circle class="kz-pulse" cx="100" cy="65" r="48" fill="${c2}" opacity="0.2"/>
        <circle cx="100" cy="65" r="38" fill="#1D7AF2"/>
        <!-- Stylized continents -->
        <path d="M78 46 Q92 40 104 48 Q112 58 98 70 Q84 74 76 62 Z" fill="${c1}"/>
        <path d="M110 66 Q126 62 130 78 Q120 92 108 86 Z" fill="${c1}"/>
        <!-- Orbiting satellite / moon -->
        <g class="kz-spin-slow" style="transform-origin: 100px 65px">
          <circle cx="152" cy="65" r="6" fill="${c3}"/>
        </g>
      `;
      break;

    case 'culture':
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="65" r="46" fill="${c1}" opacity="0.18"/>
        <!-- Kurzgesagt Birds Gathering (inspired by reference image #3!) -->
        <rect x="54" y="82" width="92" height="28" rx="8" fill="#5D2EE0"/>
        <rect x="54" y="82" width="92" height="9" rx="4" fill="#8250FF"/>
        ${bird(76, 66, 0.78, c1, c2, '#FFB800', false)}
        ${bird(124, 66, 0.78, c2, c3, '#FFB800', true)}
        <!-- Floating music/sparkle icons -->
        <circle class="kz-float-up" cx="100" cy="34" r="5" fill="${c3}"/>
        <circle class="kz-float-up" style="animation-delay:0.6s" cx="84" cy="24" r="3.5" fill="#FFFFFF"/>
      `;
      break;

    case 'science':
    default:
      content = `
        <rect width="200" height="130" fill="url(#${uid}-bg)"/>
        ${stars(s)}
        <circle class="kz-pulse" cx="100" cy="66" r="46" fill="${c1}" opacity="0.18"/>
        <!-- Glowing Lab Flask & Geometric Cosmos -->
        <g class="kz-bob">
          <path d="M88 28 L112 28 L112 52 L134 96 C137 102 132 108 126 108 L74 108 C68 108 63 102 66 96 L88 52 Z" fill="#1C3D7A" stroke="#FFFFFF" stroke-width="3"/>
          <path d="M74 84 L126 84 L132 98 C134 102 130 105 126 105 L74 105 C70 105 66 102 68 98 Z" fill="${c1}"/>
          <circle class="kz-float-up" cx="94" cy="74" r="4" fill="${c2}"/>
          <circle class="kz-float-up" style="animation-delay:0.7s" cx="108" cy="66" r="3.5" fill="${c3}"/>
          <circle class="kz-float-up" style="animation-delay:1.2s" cx="100" cy="20" r="4.5" fill="${c1}"/>
        </g>
        ${bird(42, 88, 0.62, c3, c2, '#FFB800', false)}
      `;
      break;
  }

  return `
    <svg class="kz-svg ${isHero ? 'kz-svg-hero' : 'kz-svg-card'}" viewBox="0 0 200 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${event.title}">
      <defs>
        <linearGradient id="${uid}-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}"/>
          <stop offset="100%" stop-color="${skyMid}"/>
        </linearGradient>
      </defs>
      ${content}
    </svg>
  `;
}
