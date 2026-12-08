// Rich Layered Kurzgesagt Scenes ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Industrial, Atomic, Space Age & 21st Century
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=17';

export function renderModernScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const title = (event.title || '').toLowerCase();

  // #104 Smartphone Era Begins
  if (s === 104 || title.includes('smartphone')) {
    return `
      ${kzGlow(uid, 170, 134, 92, '#00F5D4', 0.28)}
      ${kzSparkles(s, '#00F5D4', '#F15BB5')}
      ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'city', s)}
      <g class="kz-bob">
        <circle cx="76" cy="96" r="18" fill="#FF4D79"/>
        <polygon points="71,88 85,96 71,104" fill="#FFFFFF"/>
        <circle cx="264" cy="90" r="18" fill="#FFB800"/>
        <circle cx="264" cy="90" r="8" fill="#FFFFFF"/>
        <circle cx="66" cy="162" r="15" fill="#00E07A"/>
        <path d="M59 162 L64 167 L74 157" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <circle cx="274" cy="158" r="16" fill="#9B5CFF"/>
        <circle cx="274" cy="158" r="6" fill="#00F5D4"/>
      </g>
      <path class="kz-dash" d="M96 98 Q128 84 134 114" stroke="#00F5D4" stroke-width="3" stroke-dasharray="6 5" fill="none"/>
      <path class="kz-dash" d="M244 96 Q216 84 208 114" stroke="#FFB800" stroke-width="3" stroke-dasharray="6 5" fill="none"/>
      <g transform="translate(170, 146)">
        <g class="kz-bob">
          <rect x="-42" y="-76" width="84" height="152" rx="16" fill="#1A2E5C" stroke="#00F5D4" stroke-width="4"/>
          <rect x="-34" y="-62" width="68" height="122" rx="8" fill="#0D1B36"/>
          <circle cx="0" cy="-22" r="22" fill="#3A86FF"/>
          <ellipse cx="0" cy="-22" rx="10" ry="22" fill="none" stroke="#72EFDD" stroke-width="2"/>
          <line x1="-22" y1="-22" x2="22" y2="-22" stroke="#72EFDD" stroke-width="2"/>
          <rect x="-24" y="14" width="18" height="18" rx="5" fill="#FF4D79"/>
          <rect x="6" y="14" width="18" height="18" rx="5" fill="#00F5D4"/>
          <rect x="-24" y="38" width="48" height="12" rx="6" fill="#FFB800"/>
          <rect x="-12" y="-70" width="24" height="4" rx="2" fill="#6BF0FF"/>
        </g>
      </g>
      ${kzBird(94, 216, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'phone')}
      ${kzBird(248, 218, 0.82, '#F15BB5', '#9B5CFF', '#FFB800', true, 'phone')}
    `;
  }

  // #105 CRISPR Gene Editing & Higgs Boson
  if (s === 105 || title.includes('crispr')) {
    return `
      ${kzGlow(uid, 110, 134, 72, '#00F5D4', 0.28)}
      ${kzGlow(uid, 236, 134, 72, '#F15BB5', 0.28)}
      ${kzSparkles(s, '#00F5D4', '#FFB800')}
      ${seamlessGround(uid, '#7209B7', '#1D1E4E', 'cosmic', s)}
      <g transform="translate(106, 140)">
        <g class="kz-bob">
          <path d="M-46 -44 Q-10 -22 -46 0 T-46 44" stroke="#00F5D4" stroke-width="6" stroke-linecap="round" fill="none"/>
          <path d="M18 -44 Q-18 -22 18 0 T18 44" stroke="#7CFF6B" stroke-width="6" stroke-linecap="round" fill="none"/>
          <line x1="-38" y1="-32" x2="10" y2="-32" stroke="#FFB800" stroke-width="4" stroke-linecap="round"/>
          <line x1="-38" y1="32" x2="10" y2="32" stroke="#FFB800" stroke-width="4" stroke-linecap="round"/>
          <g transform="translate(-8, 0)">
            <g class="kz-tilt">
              <line x1="-22" y1="-16" x2="26" y2="14" stroke="#FF4D79" stroke-width="6" stroke-linecap="round"/>
              <line x1="-22" y1="16" x2="26" y2="-14" stroke="#FFB800" stroke-width="6" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="6" fill="#FFFFFF"/>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(232, 136)">
        <circle class="kz-spin-slow" cx="0" cy="0" r="56" fill="none" stroke="#9B5CFF" stroke-width="6" stroke-dasharray="18 10"/>
        <circle cx="0" cy="0" r="42" fill="#181F4A" stroke="#F15BB5" stroke-width="3"/>
        <g class="kz-pulse-soft">
          ${[0, 45, 90, 135, 180, 225, 270, 315].map((a, idx) => `
            <line x1="0" y1="0" x2="${Math.round(Math.cos((a * Math.PI) / 180) * 34)}" y2="${Math.round(Math.sin((a * Math.PI) / 180) * 34)}" stroke="${idx % 2 === 0 ? '#FFB800' : '#00F5D4'}" stroke-width="3" stroke-linecap="round"/>
          `).join('')}
          <circle cx="0" cy="0" r="11" fill="#FFFFFF"/>
          <circle cx="0" cy="0" r="6" fill="#FFB800"/>
        </g>
      </g>
      ${kzBird(168, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
    `;
  }

  // #106 Gravitational Waves & Reusable Rockets
  if (s === 106 || title.includes('gravitational')) {
    return `
      ${kzGlow(uid, 116, 118, 80, '#9B5CFF', 0.3)}
      ${kzGlow(uid, 244, 198, 60, '#FF6B2B', 0.34)}
      ${kzSparkles(s, '#6BF0FF', '#FFB800')}
      <g transform="translate(116, 118)">
        <circle class="kz-pulse-soft" cx="0" cy="0" r="66" fill="none" stroke="#9B5CFF" stroke-width="2.5" opacity="0.45"/>
        <circle class="kz-pulse-soft" style="animation-delay:0.4s" cx="0" cy="0" r="48" fill="none" stroke="#00F5D4" stroke-width="3" opacity="0.65"/>
        <circle class="kz-pulse-soft" style="animation-delay:0.8s" cx="0" cy="0" r="30" fill="none" stroke="#F15BB5" stroke-width="3.5" opacity="0.85"/>
        <g class="kz-spin-slow">
          <circle cx="-14" cy="0" r="11" fill="#070B18" stroke="#FFB800" stroke-width="2.5"/>
          <circle cx="14" cy="0" r="9" fill="#070B18" stroke="#00F5D4" stroke-width="2.5"/>
        </g>
      </g>
      <g transform="translate(244, 140)">
        <g class="kz-bob">
          <path class="kz-flame" d="M-12 68 Q0 108 12 68 Z" fill="#FF6B2B"/>
          <path class="kz-flame" d="M-6 68 Q0 94 6 68 Z" fill="#FFF3B0"/>
          <line x1="-10" y1="56" x2="-28" y2="76" stroke="#B8EEFF" stroke-width="4" stroke-linecap="round"/>
          <line x1="10" y1="56" x2="28" y2="76" stroke="#B8EEFF" stroke-width="4" stroke-linecap="round"/>
          <rect x="-12" y="-58" width="24" height="122" rx="10" fill="#F4F8FF"/>
          <rect x="-12" y="28" width="24" height="16" fill="#1C3564"/>
          <rect x="-20" y="-42" width="8" height="12" rx="2" fill="#3A86FF"/>
          <rect x="12" y="-42" width="8" height="12" rx="2" fill="#3A86FF"/>
          <path d="M-12 -48 Q0 -76 12 -48 Z" fill="#00F5D4"/>
        </g>
      </g>
      <rect x="196" y="232" width="96" height="12" rx="4" fill="#3B4E78"/>
      <rect x="218" y="230" width="52" height="4" rx="2" fill="#FFB800"/>
      ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', s)}
      ${kzBird(76, 214, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
    `;
  }

  // #108 AI Revolution & Clean Energy Future
  if (s === 108 || title.includes('ai revolution')) {
    return `
      ${kzGlow(uid, 170, 120, 96, '#00F5D4', 0.3)}
      ${kzSparkles(s, '#00F5D4', '#FFB800')}
      ${kzTree(44, 240, 0.88, '#3A86FF', '#00F5D4', '#00B86B', 'cyber')}
      ${kzTree(296, 240, 0.88, '#9B5CFF', '#F15BB5', '#7209B7', 'cyber')}
      ${seamlessGround(uid, '#00E07A', '#0D4C6B', 'hills', s)}
      <g transform="translate(86, 174)">
        <rect x="-3" y="0" width="6" height="68" fill="#EBF4FF"/>
        <g class="kz-spin-slow">
          <ellipse cx="0" cy="-22" rx="4" ry="22" fill="#FFFFFF"/>
          <ellipse cx="0" cy="-22" rx="4" ry="22" fill="#FFFFFF" transform="rotate(120)"/>
          <ellipse cx="0" cy="-22" rx="4" ry="22" fill="#FFFFFF" transform="rotate(240)"/>
          <circle cx="0" cy="0" r="5" fill="#00F5D4"/>
        </g>
      </g>
      <g transform="translate(254, 182)">
        <rect x="-2.5" y="0" width="5" height="60" fill="#EBF4FF"/>
        <g class="kz-spin-slow" style="animation-duration:9s">
          <ellipse cx="0" cy="-18" rx="3.5" ry="18" fill="#FFFFFF"/>
          <ellipse cx="0" cy="-18" rx="3.5" ry="18" fill="#FFFFFF" transform="rotate(120)"/>
          <ellipse cx="0" cy="-18" rx="3.5" ry="18" fill="#FFFFFF" transform="rotate(240)"/>
          <circle cx="0" cy="0" r="4.5" fill="#FFB800"/>
        </g>
      </g>
      <g transform="translate(170, 128)">
        <g class="kz-bob">
          <polygon points="0,-58 50,-28 50,28 0,58 -50,28 -50,-28" fill="#132649" stroke="#00F5D4" stroke-width="4.5"/>
          <circle class="kz-pulse-soft" cx="0" cy="0" r="24" fill="#F15BB5"/>
          <circle cx="0" cy="0" r="12" fill="#FFF3B0"/>
          ${[0, 60, 120, 180, 240, 300].map((a) => {
            const x = Math.round(Math.cos((a * Math.PI) / 180) * 48);
            const y = Math.round(Math.sin((a * Math.PI) / 180) * 48);
            return `
              <line x1="0" y1="0" x2="${x}" y2="${y}" stroke="#6BF0FF" stroke-width="2.5"/>
              <circle cx="${x}" cy="${y}" r="7" fill="#FFB800"/>
            `;
          }).join('')}
        </g>
      </g>
      ${kzBird(170, 218, 0.88, '#00F5D4', '#3A86FF', '#FFB800', false, 'astronaut')}
    `;
  }

  switch (scene) {
    case 'steam':
      return `
        ${kzGlow(uid, 170, 150, 92, c1, 0.28)}
        <g class="kz-float-up" opacity="0.78">
          <circle cx="222" cy="84" r="18" fill="#EBF4FF"/>
          <circle cx="242" cy="70" r="22" fill="#B8EEFF"/>
          <circle cx="268" cy="58" r="16" fill="#FFFFFF"/>
        </g>
        ${kzTree(40, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', s)}
        <!-- Glowing iron railway sleepers -->
        <line x1="48" y1="242" x2="296" y2="242" stroke="#9BB3DE" stroke-width="3.5" opacity="0.65"/>
        <g transform="translate(170, 180)">
          <g class="kz-bob">
            <rect x="44" y="-66" width="18" height="44" rx="5" fill="#3B4E78"/>
            <rect x="38" y="-68" width="30" height="12" rx="5" fill="${c2}"/>
            <!-- Cel-shaded cylindrical steam boiler with specular top highlight & brass bands -->
            <rect x="-24" y="-32" width="102" height="54" rx="16" fill="${c1}"/>
            <rect x="-20" y="6" width="96" height="16" rx="8" fill="#071021" opacity="0.22"/>
            <line x1="-14" y1="-25" x2="68" y2="-25" stroke="#FFFFFF" stroke-width="3" opacity="0.4"/>
            <rect x="4" y="-32" width="14" height="54" rx="3" fill="${c2}"/>
            <rect x="40" y="-32" width="14" height="54" rx="3" fill="${c2}"/>
            <!-- Engineer cab with glowing warm lantern window -->
            <rect x="-78" y="-56" width="58" height="78" rx="10" fill="${c3}"/>
            <rect x="-82" y="-62" width="66" height="10" rx="5" fill="#1C3564"/>
            <rect x="-66" y="-44" width="34" height="26" rx="7" fill="#FFF3B0"/>
            <rect x="-62" y="-40" width="12" height="10" rx="3" fill="#FFFFFF" opacity="0.65"/>
            <!-- Softly curved cowcatcher & glowing headlamp -->
            <path d="M78 20 Q96 28 102 46 Q88 48 78 46 Z" fill="${c2}"/>
            <circle cx="80" cy="-12" r="7" fill="#FFE066"/>
            <circle cx="80" cy="-12" r="14" fill="#FFB800" opacity="0.24"/>
            ${[-54, -8, 44].map((wx) => `
              <g transform="translate(${wx}, 42)">
                <g class="kz-spin-slow">
                  <circle cx="0" cy="0" r="20" fill="#1C3564" stroke="${c2}" stroke-width="6"/>
                  <line x1="-16" y1="0" x2="16" y2="0" stroke="#FFF3B0" stroke-width="3.5"/>
                  <line x1="0" y1="-16" x2="0" y2="16" stroke="#FFF3B0" stroke-width="3.5"/>
                  <circle cx="0" cy="0" r="6" fill="${c3}"/>
                </g>
              </g>
            `).join('')}
          </g>
        </g>
        ${kzBird(64, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
      `;

    case 'electricity':
      return `
        ${kzGlow(uid, 170, 126, 98, '#FFB800', 0.36)}
        ${kzSparkles(s, '#FFF3B0', '#00F5D4')}
        ${seamlessGround(uid, '#2A467D', '#122142', 'city', s)}
        <g class="kz-pulse-soft" stroke="${c2}" stroke-width="4" opacity="0.78">
          <line x1="170" y1="28" x2="170" y2="52"/>
          <line x1="94" y1="62" x2="112" y2="78"/>
          <line x1="246" y1="62" x2="228" y2="78"/>
          <line x1="68" y1="130" x2="94" y2="130"/>
          <line x1="272" y1="130" x2="246" y2="130"/>
        </g>
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <circle cx="0" cy="-12" r="56" fill="${c2}"/>
            <circle cx="0" cy="-12" r="44" fill="#FFF3B0"/>
            <!-- Glass bulb glossy reflection arc -->
            <path d="M-38 -26 A42 42 0 0 1 -6 -50" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.65"/>
            <path d="M6 -40 L-15 -6 L2 -6 L-7 22 L17 -14 L0 -14 Z" fill="${c1}"/>
            <rect x="-24" y="40" width="48" height="24" rx="8" fill="#5D7299"/>
            <rect x="4" y="40" width="20" height="24" rx="6" fill="#3B4E78" opacity="0.55"/>
            <line x1="-22" y1="48" x2="22" y2="48" stroke="#9BB3DE" stroke-width="3"/>
            <line x1="-22" y1="56" x2="22" y2="56" stroke="#9BB3DE" stroke-width="3"/>
            <path d="M-14 64 L14 64 Q10 76 0 77 Q-10 76 -14 64 Z" fill="#3B4E78"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'flight':
      return `
        ${kzGlow(uid, 258, 70, 62, '#FFB800', 0.32)}
        <circle cx="258" cy="70" r="24" fill="#FFB800"/>
        <circle cx="253" cy="65" r="15" fill="#FFF3B0" opacity="0.6"/>
        ${kzCloud(86, 86, 1.05, '#FFFFFF', 0.28)}
        ${kzCloud(244, 134, 0.9, '#6BF0FF', 0.26)}
        ${seamlessGround(uid, '#00C875', '#0D5C54', 'hills', s)}
        <path d="M22 152 Q96 146 154 128" stroke="#E0F7FF" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.45"/>
        <path d="M38 160 Q104 154 152 136" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.35"/>
        <g transform="translate(178, 126) rotate(-10)">
          <g class="kz-bob">
            <path d="M-68 6 Q-20 -18 58 -8 Q82 -4 88 8 Q82 20 56 20 L-62 18 Z" fill="${c1}"/>
            <path d="M-62 10 L84 10 Q80 20 56 20 L-62 18 Z" fill="#071021" opacity="0.2"/>
            <path d="M-62 6 Q-76 -10 -78 -20 Q-62 -22 -48 -14 L-40 6 Z" fill="${c3}"/>
            <rect x="-18" y="-34" width="66" height="12" rx="6" fill="${c2}"/>
            <rect x="-12" y="14" width="60" height="10" rx="5" fill="${c2}"/>
            <line x1="-2" y1="-22" x2="-2" y2="14" stroke="#FFF3B0" stroke-width="3.5"/>
            <line x1="30" y1="-22" x2="30" y2="14" stroke="#FFF3B0" stroke-width="3.5"/>
            <path d="M12 -10 Q32 -24 46 -8 Z" fill="#B8EEFF"/>
            <ellipse class="kz-pulse-soft" cx="92" cy="8" rx="4.5" ry="26" fill="#FFFFFF" opacity="0.82"/>
            ${kzBird(18, -16, 0.62, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
          </g>
        </g>
        ${kzTree(54, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(288, 240, 0.88, '#6B3423', '#7CFF6B', '#009E60', 'round')}
      `;

    case 'atom':
      return `
        ${kzGlow(uid, 170, 134, 92, c1, 0.28)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', s)}
        <g transform="translate(170, 134)">
          <g class="kz-spin-slow">
            <ellipse cx="0" cy="0" rx="84" ry="30" fill="none" stroke="${c1}" stroke-width="5"/>
            <ellipse cx="0" cy="0" rx="84" ry="30" fill="none" stroke="${c2}" stroke-width="5" transform="rotate(60)"/>
            <ellipse cx="0" cy="0" rx="84" ry="30" fill="none" stroke="${c3}" stroke-width="5" transform="rotate(120)"/>
            <circle cx="84" cy="0" r="8" fill="#FFFFFF"/>
            <circle cx="-42" cy="72" r="8" fill="${c2}"/>
            <circle cx="-42" cy="-72" r="8" fill="${c3}"/>
          </g>
          <g class="kz-pulse-soft">
            <circle cx="-9" cy="-7" r="13" fill="${c3}"/>
            <circle cx="10" cy="-6" r="13" fill="${c1}"/>
            <circle cx="0" cy="10" r="13" fill="${c2}"/>
            <circle cx="0" cy="-2" r="10" fill="#FFF3B0"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'dna':
      return `
        ${kzGlow(uid, 170, 134, 92, c1, 0.28)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#00B86B', '#0F384A', 'cosmic', s)}
        <g transform="translate(170, 134) rotate(-14)">
          <g class="kz-bob">
            ${[-78, -52, -26, 0, 26, 52, 78].map((x, idx) => {
              const amp = Math.sin((idx * Math.PI) / 3) * 34;
              const colA = idx % 2 === 0 ? c1 : c3;
              const colB = idx % 2 === 0 ? c2 : '#6BF0FF';
              return `
                <line x1="${x}" y1="${-amp}" x2="${x}" y2="0" stroke="${colA}" stroke-width="7" stroke-linecap="round"/>
                <line x1="${x}" y1="0" x2="${x}" y2="${amp}" stroke="${colB}" stroke-width="7" stroke-linecap="round"/>
                <circle cx="${x}" cy="${-amp}" r="8" fill="${colA}"/>
                <circle cx="${x}" cy="${amp}" r="8" fill="${colB}"/>
              `;
            }).join('')}
            <path d="M-92 0 Q-52 -48 -12 0 T68 0 T100 -18" stroke="#FFFFFF" stroke-width="4.5" fill="none" opacity="0.85"/>
            <path d="M-92 0 Q-52 48 -12 0 T68 0 T100 18" stroke="${c2}" stroke-width="4.5" fill="none" opacity="0.85"/>
          </g>
        </g>
        <rect x="44" y="62" width="44" height="7" rx="3.5" fill="${c1}" opacity="0.8"/>
        <rect x="44" y="75" width="30" height="7" rx="3.5" fill="${c3}" opacity="0.8"/>
        <rect x="252" y="168" width="44" height="7" rx="3.5" fill="${c2}" opacity="0.8"/>
        ${kzBird(74, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'space':
      return `
        ${kzGlow(uid, 250, 74, 66, c1, 0.3)}
        ${kzSparkles(s, '#FFF3B0', '#6BF0FF')}
        <g transform="translate(254, 78)">
          <circle cx="0" cy="0" r="34" fill="#D8E6FF"/>
          <circle cx="-10" cy="-8" r="8" fill="#9BB3DE"/>
          <circle cx="12" cy="10" r="6" fill="#9BB3DE"/>
          <circle cx="8" cy="-14" r="4" fill="#9BB3DE"/>
        </g>
        <g transform="translate(148, 134) rotate(24)">
          <g class="kz-bob">
            <path class="kz-flame" d="M-18 56 Q0 124 18 56 Z" fill="#FF4D79"/>
            <path class="kz-flame" d="M-12 56 Q0 104 12 56 Z" fill="#FFB800"/>
            <path class="kz-flame" d="M-6 56 Q0 86 6 56 Z" fill="#FFF8D6"/>
            <polygon points="-22,26 -44,62 -16,54" fill="${c3}"/>
            <polygon points="22,26 44,62 16,54" fill="${c3}"/>
            <path d="M-22 52 L-22 -24 Q0 -80 22 -24 L22 52 Z" fill="#F4F8FF"/>
            <path d="M0 -56 Q22 -24 22 52 L0 52 Z" fill="#D4E4FF"/>
            <path d="M-16 -36 Q0 -76 16 -36 Z" fill="${c3}"/>
            <rect x="-22" y="28" width="44" height="12" fill="${c1}"/>
            <circle cx="0" cy="-6" r="13" fill="#1C3564" stroke="${c2}" stroke-width="4"/>
            <circle cx="0" cy="-6" r="8" fill="#6BF0FF"/>
          </g>
        </g>
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', s)}
        ${kzBird(248, 214, 0.88, '#00F5D4', '#3A86FF', '#FFB800', true, 'astronaut')}
      `;

    case 'computer':
      return `
        ${kzGlow(uid, 170, 136, 90, c1, 0.26)}
        ${kzSparkles(s, '#00F5D4', c2)}
        ${seamlessGround(uid, '#2A467D', '#101E3D', 'city', s)}
        <g transform="translate(170, 138)">
          <g class="kz-bob">
            <path d="M-86 -16 L-56 -16" stroke="${c1}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <circle cx="-86" cy="-16" r="3.5" fill="${c1}"/>
            <path d="M-86 12 L-56 12" stroke="${c2}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <circle cx="-86" cy="12" r="3.5" fill="${c2}"/>
            <path d="M56 -16 L86 -16" stroke="${c1}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <circle cx="86" cy="-16" r="3.5" fill="${c1}"/>
            <path d="M56 12 L86 12" stroke="${c3}" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
            <circle cx="86" cy="12" r="3.5" fill="${c3}"/>
            <rect x="-64" y="-58" width="128" height="94" rx="14" fill="#2A467D" stroke="${c1}" stroke-width="4"/>
            <rect x="-52" y="-46" width="104" height="70" rx="8" fill="#0A162E"/>
            <rect x="-40" y="-32" width="46" height="7" rx="3.5" fill="#00F5D4"/>
            <rect x="-40" y="-18" width="76" height="7" rx="3.5" fill="${c2}"/>
            <rect x="-40" y="-4" width="58" height="7" rx="3.5" fill="${c3}"/>
            <rect class="kz-twinkle" x="24" y="-4" width="10" height="7" rx="2" fill="#FFFFFF"/>
            <rect x="-40" y="10" width="66" height="7" rx="3.5" fill="#3A86FF"/>
            <rect x="-18" y="36" width="36" height="18" fill="#1C3564"/>
            <rect x="-48" y="52" width="96" height="12" rx="6" fill="${c1}"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(268, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'ai':
      return `
        ${kzGlow(uid, 170, 130, 92, '#F15BB5', 0.28)}
        ${kzSparkles(s, '#00F5D4', '#F15BB5')}
        ${seamlessGround(uid, '#7209B7', '#132649', 'cosmic', s)}
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <circle class="kz-spin-slow" cx="0" cy="0" r="68" fill="none" stroke="#00F5D4" stroke-width="3" stroke-dasharray="12 10"/>
            <circle cx="0" cy="0" r="46" fill="#182B59" stroke="#F15BB5" stroke-width="4"/>
            ${[[-36, -18, 0, -28], [0, -28, 36, -18], [-36, 18, 0, 28], [0, 28, 36, 18], [-36, -18, 0, 0], [36, -18, 0, 0], [-36, 18, 0, 0], [36, 18, 0, 0]].map(([x1, y1, x2, y2]) => `
              <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6BF0FF" stroke-width="3"/>
            `).join('')}
            <circle class="kz-pulse-soft" cx="0" cy="0" r="14" fill="#FFB800"/>
            <circle cx="-36" cy="-18" r="8" fill="#00F5D4"/>
            <circle cx="36" cy="-18" r="8" fill="#F15BB5"/>
            <circle cx="-36" cy="18" r="8" fill="#9B5CFF"/>
            <circle cx="36" cy="18" r="8" fill="#00F5D4"/>
            <circle cx="0" cy="-28" r="8" fill="#FFFFFF"/>
            <circle cx="0" cy="28" r="8" fill="#FFB800"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.85, '#F15BB5', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'internet':
      return `
        ${kzGlow(uid, 170, 132, 92, c1, 0.28)}
        ${kzSparkles(s, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'cosmic', s)}
        <g transform="translate(170, 132)">
          <circle cx="0" cy="0" r="56" fill="#2176FF"/>
          <path d="M-36 -18 Q-12 -32 6 -14 Q14 2 -8 18 Q-28 24 -38 4 Z" fill="#00E07A"/>
          <path d="M16 -24 Q38 -16 42 12 Q26 28 14 14 Q10 -4 16 -24 Z" fill="#7CFF6B"/>
          <ellipse class="kz-dash" cx="0" cy="0" rx="86" ry="30" fill="none" stroke="${c2}" stroke-width="4" stroke-dasharray="10 8" transform="rotate(-18)"/>
          <ellipse class="kz-dash" cx="0" cy="0" rx="86" ry="30" fill="none" stroke="${c3}" stroke-width="4" stroke-dasharray="10 8" transform="rotate(18)"/>
          <circle cx="-78" cy="-24" r="9" fill="#00F5D4"/>
          <circle cx="78" cy="24" r="9" fill="#FF4D79"/>
          <circle cx="76" cy="-26" r="8" fill="#FFB800"/>
          <circle cx="-76" cy="26" r="8" fill="#9B5CFF"/>
        </g>
        ${kzBird(74, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'phone')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'phone')}
      `;

    case 'medicine':
      return `
        ${kzGlow(uid, 170, 134, 90, '#00F5D4', 0.28)}
        ${kzSparkles(s, '#00F5D4', '#FF4D79')}
        ${seamlessGround(uid, '#00B86B', '#0E3E52', 'hills', s)}
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <path d="M0 -64 L54 -42 L48 16 C40 48 18 66 0 74 C-18 66 -40 48 -48 16 L-54 -42 Z" fill="#183668" stroke="#00F5D4" stroke-width="6"/>
            <rect x="-12" y="-34" width="24" height="68" rx="6" fill="#FF4D79"/>
            <rect x="-34" y="-12" width="68" height="24" rx="6" fill="#FF4D79"/>
            <circle class="kz-float-up" cx="-68" cy="-16" r="10" fill="#00E07A"/>
            <circle class="kz-float-up" style="animation-delay:0.7s" cx="68" cy="-22" r="9" fill="#FFB800"/>
            <circle class="kz-float-up" style="animation-delay:1.3s" cx="62" cy="26" r="7" fill="#6BF0FF"/>
          </g>
        </g>
        ${kzBird(76, 218, 0.86, '#FFFFFF', '#00F5D4', '#FFB800', false, 'glasses')}
        ${kzBird(264, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'earth-climate':
      return `
        ${kzGlow(uid, 170, 130, 92, '#00E07A', 0.28)}
        ${kzCloud(82, 66, 0.9, '#B8EEFF', 0.24)}
        ${kzCloud(262, 72, 0.85, '#FFFFFF', 0.22)}
        ${kzTree(46, 240, 0.95, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(294, 240, 0.95, '#6B3423', '#7CFF6B', '#00B86B', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', s)}
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="58" fill="#0096C7"/>
            <path d="M-38 -16 Q-8 -38 14 -12 Q24 10 -6 26 Q-32 32 -42 6 Z" fill="#00E07A"/>
            <path d="M18 -26 Q42 -14 44 16 Q26 30 16 14 Z" fill="#7CFF6B"/>
            <circle class="kz-pulse-soft" cx="0" cy="0" r="68" fill="none" stroke="#00F5D4" stroke-width="5" opacity="0.6"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(260, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'science':
    default:
      return `
        ${kzGlow(uid, 170, 138, 88, c1, 0.26)}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#1E3A70', '#0F1F42', 'cosmic', s)}
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <path d="M-18 -64 L18 -64 L18 -24 L56 46 Q62 60 46 64 L-46 64 Q-62 60 -56 46 L-18 -24 Z" fill="rgba(184,238,255,0.22)" stroke="#B8EEFF" stroke-width="5"/>
            <path d="M-36 16 L36 16 L52 46 Q56 56 44 58 L-44 58 Q-56 56 -52 46 Z" fill="${c1}"/>
            <ellipse cx="0" cy="16" rx="36" ry="7" fill="${c2}"/>
            <circle class="kz-float-up" cx="-10" cy="4" r="7" fill="${c3}"/>
            <circle class="kz-float-up" style="animation-delay:0.6s" cx="12" cy="-16" r="5.5" fill="#FFF3B0"/>
            <circle class="kz-float-up" style="animation-delay:1.2s" cx="-2" cy="-38" r="6" fill="${c1}"/>
            <rect x="-24" y="-72" width="48" height="10" rx="5" fill="#B8EEFF"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;
  }
}
