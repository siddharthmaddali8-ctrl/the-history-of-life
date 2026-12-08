// Rich Layered Kurzgesagt Scenes — Medieval, Navigation, Printing & Scientific Spark
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js';

export function renderMedievalScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;

  switch (scene) {
    case 'compass':
      return `
        ${kzGlow(170, 134, 86, c2, 0.24)}
        ${kzSparkles(s, c2, c1)}
        ${kzCloud(68, 62, 0.85, '#6BF0FF', 0.2)}
        <!-- Giant Glowing Brass Astrolabe & Compass Rose -->
        <g transform="translate(170, 142)">
          <circle cx="0" cy="0" r="72" fill="#172B54" stroke="${c2}" stroke-width="8"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="${c1}" stroke-width="2.5" stroke-dasharray="6 5"/>
          <circle cx="0" cy="0" r="42" fill="#0F1F42"/>
          <!-- Cardinal points -->
          <polygon points="0,-62 12,-14 0,-22 -12,-14" fill="${c3}"/>
          <polygon points="0,62 12,14 0,22 -12,14" fill="${c1}"/>
          <polygon points="-62,0 -14,-12 -22,0 -14,12" fill="${c2}"/>
          <polygon points="62,0 14,-12 22,0 14,12" fill="${c2}"/>
          <!-- Spinning needle -->
          <g class="kz-tilt">
            <polygon points="0,-46 11,0 -11,0" fill="${c3}"/>
            <polygon points="0,46 11,0 -11,0" fill="#B8EEFF"/>
            <circle cx="0" cy="0" r="9" fill="${c2}"/>
            <circle cx="0" cy="0" r="4" fill="#FFFFFF"/>
          </g>
        </g>
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', s)}
        ${kzBird(68, 214, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(274, 216, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'printing':
      return `
        ${kzGlow(170, 138, 82, c1, 0.24)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(42, 240, 0.84, '#6B3423', '#9B5CFF', '#5A189A', 'round')}
        ${kzTree(298, 240, 0.84, '#6B3423', '#00D4E6', '#0077B6', 'round')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', s)}
        <!-- Gutenberg Wooden Screw Press -->
        <rect x="96" y="96" width="16" height="148" rx="4" fill="#7D3B24"/>
        <rect x="228" y="96" width="16" height="148" rx="4" fill="#7D3B24"/>
        <rect x="86" y="92" width="168" height="22" rx="6" fill="#A65332"/>
        <rect x="112" y="186" width="116" height="18" rx="4" fill="#A65332"/>
        <!-- Animated Press Screw & Platen -->
        <g class="kz-bob">
          <rect x="163" y="114" width="14" height="44" rx="4" fill="${c2}"/>
          <rect x="128" y="154" width="84" height="16" rx="4" fill="${c1}"/>
        </g>
        <!-- Flying Glowing Printed Broadsheets -->
        <g class="kz-float-up" transform="translate(88, 72) rotate(-14)">
          <rect x="0" y="0" width="38" height="48" rx="4" fill="#FFF8E7"/>
          <rect x="6" y="10" width="26" height="4" rx="2" fill="${c3}"/>
          <rect x="6" y="20" width="22" height="3" rx="1.5" fill="#3B4E78"/>
          <rect x="6" y="28" width="26" height="3" rx="1.5" fill="#3B4E78"/>
        </g>
        <g class="kz-float-up" style="animation-delay:0.9s" transform="translate(226, 62) rotate(16)">
          <rect x="0" y="0" width="38" height="48" rx="4" fill="#FFF8E7"/>
          <rect x="6" y="10" width="26" height="4" rx="2" fill="${c1}"/>
          <rect x="6" y="20" width="24" height="3" rx="1.5" fill="#3B4E78"/>
          <rect x="6" y="28" width="20" height="3" rx="1.5" fill="#3B4E78"/>
        </g>
        ${kzBird(170, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'telescope':
      return `
        ${kzGlow(254, 72, 66, c1, 0.28)}
        ${kzSparkles(s, '#FFE066', '#6BF0FF')}
        <!-- Ringed Kurzgesagt Saturn / Jupiter in the sky -->
        <g class="kz-bob" transform="translate(256, 76)">
          <ellipse cx="0" cy="0" rx="48" ry="13" fill="none" stroke="${c2}" stroke-width="6" transform="rotate(-18)"/>
          <circle cx="0" cy="0" r="24" fill="${c3}"/>
          <path d="M-22 -4 Q0 6 22 -4" stroke="${c2}" stroke-width="5" fill="none" opacity="0.7"/>
          <circle cx="-36" cy="-18" r="5" fill="#6BF0FF"/>
          <circle cx="42" cy="14" r="4" fill="#FFF3B0"/>
        </g>
        <!-- Glowing Observation Cone Beam -->
        <polygon class="kz-pulse" points="168,140 228,54 282,102" fill="${c1}" opacity="0.16"/>
        <!-- Observatory Hill & Brass Telescope -->
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'hills', s)}
        <!-- Tripod -->
        <line x1="126" y1="184" x2="96" y2="246" stroke="#8C4227" stroke-width="8" stroke-linecap="round"/>
        <line x1="126" y1="184" x2="156" y2="246" stroke="#8C4227" stroke-width="8" stroke-linecap="round"/>
        <line x1="126" y1="184" x2="126" y2="248" stroke="#6B3423" stroke-width="7" stroke-linecap="round"/>
        <!-- Brass Refracting Tube -->
        <g class="kz-tilt" transform="translate(132, 166) rotate(-32)">
          <rect x="-46" y="-12" width="112" height="24" rx="8" fill="${c2}"/>
          <rect x="44" y="-16" width="28" height="32" rx="6" fill="${c1}"/>
          <ellipse cx="72" cy="0" rx="5" ry="15" fill="#B8EEFF"/>
          <rect x="-60" y="-8" width="18" height="16" rx="4" fill="${c3}"/>
        </g>
        ${kzBird(72, 214, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'microscope':
    default:
      return `
        ${kzGlow(170, 134, 86, '#00F5D4', 0.25)}
        ${kzSparkles(s, '#00F5D4', c2)}
        ${seamlessGround(uid, '#00B4D8', '#14315C', 'cosmic', s)}
        <!-- Glowing Magnified Petri-Dish Micro-World -->
        <g transform="translate(170, 128)">
          <circle cx="0" cy="0" r="76" fill="#0F2C4C" stroke="${c1}" stroke-width="8"/>
          <circle cx="0" cy="0" r="64" fill="#134066"/>
          <!-- Animated Kurzgesagt Cells & Microbes -->
          <g class="kz-bob">
            <ellipse cx="-24" cy="-16" rx="22" ry="14" fill="${c3}" transform="rotate(-20 -24 -16)"/>
            <circle cx="-26" cy="-16" r="6" fill="#FFF3B0"/>
            <circle cx="24" cy="14" r="20" fill="${c2}"/>
            <circle cx="24" cy="14" r="9" fill="#FF4D79"/>
            <rect x="-32" y="20" width="32" height="12" rx="6" fill="#7CFF6B" transform="rotate(16 -16 26)"/>
            <circle cx="16" cy="-30" r="10" fill="#6BF0FF"/>
            <circle cx="16" cy="-30" r="4" fill="#FFFFFF"/>
          </g>
          <!-- Glass lens specular shine -->
          <path d="M-48 -36 A60 60 0 0 1 12 -58" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.32"/>
        </g>
        <!-- Brass Microscope Stand -->
        <rect x="156" y="202" width="28" height="36" rx="5" fill="${c2}"/>
        <rect x="118" y="232" width="104" height="16" rx="8" fill="${c1}"/>
        ${kzBird(74, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;
  }
}
