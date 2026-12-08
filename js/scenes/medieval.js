// Rich Layered Kurzgesagt Scenes ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Medieval, Navigation, Printing & Scientific Spark
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=17';

export function renderMedievalScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;

  switch (scene) {
    case 'compass':
      return `
        ${kzGlow(uid, 170, 134, 94, c2, 0.3)}
        ${kzSparkles(s, c2, c1)}
        ${kzCloud(68, 62, 0.85, '#6BF0FF', 0.22)}
        <g transform="translate(170, 142)">
          <!-- Outer rotating brass astrolabe ring -->
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="82" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="3 9" opacity="0.55"/>
            <circle cx="0" cy="-82" r="4" fill="${c2}"/>
            <circle cx="0" cy="82" r="4" fill="${c3}"/>
          </g>
          <!-- Cel-shaded compass housing & specular bezel -->
          <circle cx="0" cy="0" r="72" fill="#172B54" stroke="${c2}" stroke-width="8"/>
          <path d="M-54 -48 A70 70 0 0 1 44 -56" fill="none" stroke="#FFF3B0" stroke-width="3" opacity="0.6"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="${c1}" stroke-width="2.5" stroke-dasharray="6 5"/>
          <circle cx="0" cy="0" r="44" fill="#0F1F42"/>
          <!-- Soft curved compass rose petals -->
          <path d="M0 -62 Q10 -26 12 -14 Q0 -22 -12 -14 Q-10 -26 0 -62 Z" fill="${c3}"/>
          <path d="M0 62 Q10 26 12 14 Q0 22 -12 14 Q-10 26 0 62 Z" fill="${c1}"/>
          <path d="M-62 0 Q-26 -10 -14 -12 Q-22 0 -14 12 Q-26 10 -62 0 Z" fill="${c2}"/>
          <path d="M62 0 Q26 -10 14 -12 Q22 0 14 12 Q26 10 62 0 Z" fill="${c2}"/>
          <g class="kz-tilt">
            <path d="M0 -46 Q8 -12 10 0 L-10 0 Q-8 -12 0 -46 Z" fill="${c3}"/>
            <path d="M0 46 Q8 12 10 0 L-10 0 Q-8 12 0 46 Z" fill="#B8EEFF"/>
            <circle cx="0" cy="0" r="9.5" fill="${c2}"/>
            <circle cx="-2" cy="-2" r="3.8" fill="#FFFFFF" opacity="0.85"/>
          </g>
        </g>
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', s)}
        ${kzBird(68, 214, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(274, 216, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'printing':
      return `
        ${kzGlow(uid, 170, 138, 92, c1, 0.28)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(42, 240, 0.86, '#6B3423', '#9B5CFF', '#5A189A', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00D4E6', '#0077B6', 'round')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', s)}
        <!-- Cel-shaded timber printing press frame with warm candle & paper stack -->
        <rect x="94" y="96" width="18" height="148" rx="5" fill="#7D3B24"/>
        <rect x="104" y="96" width="8" height="148" rx="3" fill="#542415"/>
        <rect x="228" y="96" width="18" height="148" rx="5" fill="#7D3B24"/>
        <rect x="238" y="96" width="8" height="148" rx="3" fill="#542415"/>
        <rect x="84" y="90" width="172" height="24" rx="8" fill="#A65332"/>
        <line x1="92" y1="95" x2="248" y2="95" stroke="#E39E64" stroke-width="2.5" opacity="0.65"/>
        <rect x="110" y="186" width="120" height="18" rx="6" fill="#A65332"/>
        <rect x="122" y="176" width="96" height="12" rx="4" fill="#FFF3D1"/>
        <g class="kz-bob">
          <rect x="162" y="114" width="16" height="44" rx="5" fill="${c2}"/>
          <line x1="163" y1="124" x2="177" y2="128" stroke="#8C5332" stroke-width="2.4"/>
          <line x1="163" y1="136" x2="177" y2="140" stroke="#8C5332" stroke-width="2.4"/>
          <rect x="126" y="152" width="88" height="18" rx="6" fill="${c1}"/>
          <line x1="132" y1="156" x2="208" y2="156" stroke="#FFFFFF" stroke-width="2" opacity="0.45"/>
        </g>
        <!-- Illuminated printed sheets floating skyward -->
        <g transform="translate(86, 72) rotate(-14)">
          <g class="kz-float-up">
            <rect x="0" y="0" width="40" height="50" rx="6" fill="#FFF8E7"/>
            <rect x="6" y="10" width="28" height="5" rx="2.5" fill="${c3}"/>
            <rect x="6" y="21" width="24" height="3.5" rx="1.8" fill="#3B4E78"/>
            <rect x="6" y="30" width="26" height="3.5" rx="1.8" fill="#3B4E78"/>
            <circle cx="28" cy="40" r="4" fill="${c2}"/>
          </g>
        </g>
        <g transform="translate(224, 62) rotate(16)">
          <g class="kz-float-up" style="animation-delay:0.9s">
            <rect x="0" y="0" width="40" height="50" rx="6" fill="#FFF8E7"/>
            <rect x="6" y="10" width="28" height="5" rx="2.5" fill="${c1}"/>
            <rect x="6" y="21" width="24" height="3.5" rx="1.8" fill="#3B4E78"/>
            <rect x="6" y="30" width="20" height="3.5" rx="1.8" fill="#3B4E78"/>
          </g>
        </g>
        ${kzBird(170, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'telescope':
      return `
        ${kzGlow(uid, 254, 72, 68, c1, 0.3)}
        ${kzSparkles(s, '#FFE066', '#6BF0FF')}
        <g transform="translate(256, 76)">
          <g class="kz-bob">
            <ellipse cx="0" cy="0" rx="48" ry="13" fill="none" stroke="${c2}" stroke-width="6" transform="rotate(-18)"/>
            <circle cx="0" cy="0" r="24" fill="${c3}"/>
            <path d="M-22 -4 Q0 6 22 -4" stroke="${c2}" stroke-width="5" fill="none" opacity="0.7"/>
            <circle cx="-36" cy="-18" r="5" fill="#6BF0FF"/>
            <circle cx="42" cy="14" r="4" fill="#FFF3B0"/>
          </g>
        </g>
        <polygon class="kz-pulse-soft" points="168,140 228,54 282,102" fill="${c1}" opacity="0.16"/>
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'hills', s)}
        <line x1="126" y1="184" x2="96" y2="246" stroke="#8C4227" stroke-width="8" stroke-linecap="round"/>
        <line x1="126" y1="184" x2="156" y2="246" stroke="#8C4227" stroke-width="8" stroke-linecap="round"/>
        <line x1="126" y1="184" x2="126" y2="248" stroke="#6B3423" stroke-width="7" stroke-linecap="round"/>
        <g transform="translate(132, 166) rotate(-32)">
          <g class="kz-tilt">
            <rect x="-46" y="-12" width="112" height="24" rx="8" fill="${c2}"/>
            <rect x="44" y="-16" width="28" height="32" rx="6" fill="${c1}"/>
            <ellipse cx="72" cy="0" rx="5" ry="15" fill="#B8EEFF"/>
            <rect x="-60" y="-8" width="18" height="16" rx="4" fill="${c3}"/>
          </g>
        </g>
        ${kzBird(72, 214, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    case 'microscope':
    default:
      return `
        ${kzGlow(uid, 170, 134, 88, '#00F5D4', 0.26)}
        ${kzSparkles(s, '#00F5D4', c2)}
        ${seamlessGround(uid, '#00B4D8', '#14315C', 'cosmic', s)}
        <g transform="translate(170, 128)">
          <circle cx="0" cy="0" r="76" fill="#0F2C4C" stroke="${c1}" stroke-width="8"/>
          <circle cx="0" cy="0" r="64" fill="#134066"/>
          <g class="kz-bob">
            <ellipse cx="-24" cy="-16" rx="22" ry="14" fill="${c3}" transform="rotate(-20 -24 -16)"/>
            <circle cx="-26" cy="-16" r="6" fill="#FFF3B0"/>
            <circle cx="24" cy="14" r="20" fill="${c2}"/>
            <circle cx="24" cy="14" r="9" fill="#FF4D79"/>
            <rect x="-32" y="20" width="32" height="12" rx="6" fill="#7CFF6B" transform="rotate(16 -16 26)"/>
            <circle cx="16" cy="-30" r="10" fill="#6BF0FF"/>
            <circle cx="16" cy="-30" r="4" fill="#FFFFFF"/>
          </g>
          <path d="M-48 -36 A60 60 0 0 1 12 -58" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.32"/>
        </g>
        <rect x="156" y="202" width="28" height="36" rx="5" fill="${c2}"/>
        <rect x="118" y="232" width="104" height="16" rx="8" fill="${c1}"/>
        ${kzBird(74, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;
  }
}
