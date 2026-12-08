// Rich Layered Kurzgesagt Scenes — Bronze Age, Ancient & Classical Empires
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround,
  seeded
} from './helpers.js';

export function renderAncientScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const v = seeded(s, 3);

  switch (scene) {
    case 'pyramid':
      return `
        ${kzGlow(254, 72, 60, '#FFB800', 0.3)}
        <circle cx="254" cy="72" r="32" fill="#FFB800"/>
        <circle cx="254" cy="72" r="22" fill="#FFF3B0" opacity="0.6"/>
        ${kzSparkles(s, '#FFE066', c3)}
        <!-- Distant smaller pyramid -->
        <polygon points="22,242 86,144 150,242" fill="#B57B2A"/>
        <polygon points="86,144 150,242 104,242" fill="#8C591C"/>
        <!-- Grand Great Pyramid with golden capstone -->
        <polygon points="78,246 178,76 278,246" fill="${c1}"/>
        <polygon points="178,76 278,246 206,246" fill="#C97E18"/>
        <polygon points="160,106 178,76 196,106" fill="#FFF3B0"/>
        <!-- Subtle masonry courses -->
        <line x1="126" y1="164" x2="230" y2="164" stroke="#8C591C" stroke-width="2" opacity="0.35"/>
        <line x1="104" y1="200" x2="252" y2="200" stroke="#8C591C" stroke-width="2" opacity="0.35"/>
        ${kzTree(44, 244, 0.9, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 242, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#B87333', 'desert', s)}
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'crown')}
        ${kzBird(260, 220, 0.8, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'city':
      return `
        ${kzGlow(170, 128, 86, c1, 0.22)}
        ${kzCloud(84, 62, 0.85, '#6BF0FF', 0.2)}
        ${kzCloud(264, 52, 0.8, '#FFB800', 0.18)}
        ${kzSparkles(s, c2, c1)}
        <!-- Classical / Ancient Skyline with Domes, Columns & Aqueduct -->
        <rect x="44" y="156" width="54" height="88" rx="4" fill="#2A467D"/>
        <rect x="242" y="148" width="54" height="96" rx="4" fill="#2A467D"/>
        <!-- Central Classical Parthenon / Citadel -->
        <polygon points="94,132 170,84 246,132" fill="${c2}"/>
        <rect x="102" y="132" width="136" height="12" fill="${c1}"/>
        ${[112, 134, 156, 178, 200, 222].map((cx) => `
          <rect x="${cx}" y="144" width="11" height="92" rx="2" fill="#EBF4FF"/>
        `).join('')}
        <rect x="92" y="232" width="156" height="14" rx="3" fill="${c1}"/>
        <!-- Glowing Arch Windows on side towers -->
        <rect x="62" y="176" width="16" height="26" rx="8" fill="${c2}"/>
        <rect x="260" y="172" width="16" height="26" rx="8" fill="${c3}"/>
        ${kzTree(34, 242, 0.82, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(308, 242, 0.82, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, c1, '#1C3564', 'city', s)}
        ${kzBird(88, 220, 0.82, c3, '#9B5CFF', '#FFB800', false, 'laurel')}
        ${kzBird(252, 220, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'scroll':
      return `
        ${kzGlow(170, 146, 84, c2, 0.24)}
        ${kzSparkles(s, c2, c3)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#7CFF6B', '#009E60', 'round')}
        ${seamlessGround(uid, c1, '#1C3564', 'hills', s)}
        <!-- Illuminated Floating Papyrus / Code of Laws Scroll -->
        <g class="kz-bob" transform="translate(170, 146)">
          <rect x="-70" y="-56" width="140" height="112" rx="8" fill="#FFF3D1"/>
          <!-- Scroll rollers -->
          <rect x="-82" y="-66" width="20" height="132" rx="10" fill="${c1}"/>
          <rect x="62" y="-66" width="20" height="132" rx="10" fill="${c1}"/>
          <circle cx="-72" cy="-68" r="7" fill="${c2}"/>
          <circle cx="-72" cy="68" r="7" fill="${c2}"/>
          <circle cx="72" cy="-68" r="7" fill="${c2}"/>
          <circle cx="72" cy="68" r="7" fill="${c2}"/>
          <!-- Vibrant calligraphy lines & wax seal -->
          <rect x="-46" y="-36" width="92" height="8" rx="4" fill="${c3}"/>
          <rect x="-46" y="-18" width="76" height="6" rx="3" fill="#3B4E78"/>
          <rect x="-46" y="-2" width="86" height="6" rx="3" fill="#3B4E78"/>
          <rect x="-46" y="14" width="60" height="6" rx="3" fill="#3B4E78"/>
          <circle cx="34" cy="30" r="14" fill="${c3}"/>
          <circle cx="34" cy="30" r="8" fill="${c2}"/>
        </g>
        ${kzBird(72, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(268, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    case 'ship':
      return `
        ${kzGlow(264, 68, 52, '#FFB800', 0.28)}
        <circle cx="264" cy="68" r="24" fill="#FFB800"/>
        ${kzCloud(88, 60, 0.9, '#B8EEFF', 0.22)}
        ${kzSparkles(s, '#6BF0FF', c2)}
        <!-- Animated Kurzgesagt Galley / Explorer Ship -->
        <g class="kz-bob" transform="translate(170, 168)">
          <!-- Mast & Rigging -->
          <rect x="-4" y="-92" width="8" height="120" rx="4" fill="#8C4227"/>
          <!-- Billowing Layered Sail -->
          <path d="M4 -82 Q66 -54 58 -2 Q24 -12 4 -8 Z" fill="${c1}"/>
          <path d="M4 -82 Q44 -54 38 -6 Q20 -12 4 -8 Z" fill="${c2}" opacity="0.55"/>
          <!-- Pennant Flag -->
          <polygon class="kz-sway" points="4,-92 44,-82 4,-72" fill="${c3}"/>
          <!-- Secondary front sail -->
          <path d="M-4 -66 Q-46 -44 -42 -12 Q-18 -18 -4 -14 Z" fill="#FFFFFF" opacity="0.9"/>
          <!-- Hull -->
          <path d="M-76 22 L78 22 L56 54 L-54 54 Z" fill="#6B3423"/>
          <path d="M-72 22 L74 22 L66 34 L-64 34 Z" fill="${c2}"/>
          <!-- Portholes / Shields -->
          <circle cx="-36" cy="38" r="6" fill="${c3}"/>
          <circle cx="-12" cy="38" r="6" fill="${c1}"/>
          <circle cx="12" cy="38" r="6" fill="${c3}"/>
          <circle cx="36" cy="38" r="6" fill="${c1}"/>
          ${kzBird(-34, 6, 0.72, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
        </g>
        ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', s)}
      `;

    case 'war-empire':
      return `
        ${kzGlow(170, 140, 86, c3, 0.24)}
        ${kzMountainRange(10, 164, '#1B2D58', '#29427A', '#FFB8D0')}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#3A2354', '#1C1638', 'hills', s)}
        <!-- Fortress / Empire Banner Tower -->
        <rect x="64" y="148" width="46" height="96" rx="3" fill="#2A3E6E"/>
        <rect x="230" y="148" width="46" height="96" rx="3" fill="#2A3E6E"/>
        <rect x="60" y="138" width="54" height="14" rx="2" fill="#3D5994"/>
        <rect x="226" y="138" width="54" height="14" rx="2" fill="#3D5994"/>
        <!-- Hero Geometric Shield & Crossed Spears -->
        <g class="kz-bob" transform="translate(170, 154)">
          <line x1="-64" y1="62" x2="64" y2="-66" stroke="#C4D7F2" stroke-width="7" stroke-linecap="round"/>
          <line x1="64" y1="62" x2="-64" y2="-66" stroke="#C4D7F2" stroke-width="7" stroke-linecap="round"/>
          <path d="M0 -56 L50 -36 L44 18 C36 48 16 64 0 72 C-16 64 -36 48 -44 18 L-50 -36 Z" fill="${c1}"/>
          <path d="M0 -56 L50 -36 L44 18 C36 48 16 64 0 72 Z" fill="${c3}" opacity="0.45"/>
          <polygon points="0,-28 10,-6 34,-6 15,8 22,30 0,16 -22,30 -15,8 -34,-6 -10,-6" fill="${c2}"/>
        </g>
        ${kzBird(86, 218, 0.85, c1, '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(254, 218, 0.85, c2, '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    case 'culture':
    default:
      return `
        ${kzGlow(170, 138, 86, c2, 0.25)}
        ${kzSparkles(s, c1, c3)}
        ${kzTree(44, 240, 0.88, '#6B3423', '#FF85A1', '#9B5CFF', 'round')}
        ${kzTree(296, 240, 0.88, '#6B3423', '#00F5D4', '#3A86FF', 'round')}
        ${seamlessGround(uid, c1, '#2B225A', 'hills', s)}
        <!-- Glowing Cultural Arch / Amphitheater & Golden Lyre / Globe -->
        <path d="M88 242 A82 82 0 0 1 252 242" fill="none" stroke="${c2}" stroke-width="10" opacity="0.4"/>
        <g class="kz-bob" transform="translate(170, 146)">
          ${v === 0 ? `
            <!-- Theatrical Masks & Laurel -->
            <circle cx="-24" cy="-4" r="34" fill="${c1}"/>
            <circle cx="24" cy="6" r="34" fill="${c3}"/>
            <circle cx="-34" cy="-10" r="5" fill="#0D1B36"/>
            <circle cx="-14" cy="-10" r="5" fill="#0D1B36"/>
            <path d="M-36 8 Q-24 22 -12 8" stroke="#0D1B36" stroke-width="4" stroke-linecap="round" fill="none"/>
            <circle cx="14" cy="0" r="5" fill="#FFF"/>
            <circle cx="34" cy="0" r="5" fill="#FFF"/>
            <path d="M12 20 Q24 10 36 20" stroke="#FFF" stroke-width="4" stroke-linecap="round" fill="none"/>
          ` : `
            <!-- Golden Musical Lyre & Floating Notes -->
            <path d="M-34 -44 C-56 -20 -46 34 0 42 C46 34 56 -20 34 -44" stroke="${c2}" stroke-width="11" stroke-linecap="round" fill="none"/>
            <rect x="-42" y="-50" width="84" height="12" rx="6" fill="${c1}"/>
            ${[-18, -6, 6, 18].map((lx) => `<line x1="${lx}" y1="-38" x2="${lx}" y2="38" stroke="#FFF3B0" stroke-width="2.6"/>`).join('')}
            <circle class="kz-float-up" cx="-46" cy="-64" r="7" fill="${c3}"/>
            <circle class="kz-float-up" style="animation-delay:0.8s" cx="48" cy="-58" r="6" fill="${c1}"/>
          `}
        </g>
        ${kzBird(86, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(254, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;
  }
}
