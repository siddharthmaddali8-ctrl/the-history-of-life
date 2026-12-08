// Rich Layered Kurzgesagt Scenes ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Prehistory, Fire Dawn & Neolithic
// Every animated <g> is properly nested inside its transform wrapper so nothing shifts!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround,
  seeded
} from './helpers.js?v=17';

export function renderPrehistoryScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const v = seeded(s, 3);

  switch (scene) {
    case 'fire':
      return `
        ${kzGlow(uid, 170, 174, 92, c1, 0.3)}
        ${kzSparkles(s, c2, c1)}
        ${kzMountainRange(12, 168, '#1B2C52', '#263B6B', '#FFB88C')}
        ${kzTree(44, 240, 0.9, '#5C2D1E', '#FF6B2B', '#B8336A', 'pine')}
        ${kzTree(296, 238, 0.85, '#5C2D1E', '#FF8C42', '#9B2226', 'round')}
        ${seamlessGround(uid, '#7D2E2E', '#3D1936', 'volcanic', s)}
        <ellipse cx="170" cy="236" rx="56" ry="12" fill="#2A1429"/>
        <circle cx="126" cy="236" r="8" fill="#5A4A68"/>
        <circle cx="144" cy="242" r="9" fill="#6F5B7F"/>
        <circle cx="196" cy="242" r="9" fill="#6F5B7F"/>
        <circle cx="214" cy="236" r="8" fill="#5A4A68"/>
        <rect x="130" y="220" width="80" height="12" rx="6" fill="#5C2D1E" transform="rotate(-9 170 226)"/>
        <rect x="130" y="220" width="80" height="12" rx="6" fill="#8C4227" transform="rotate(10 170 226)"/>
        <g class="kz-flame">
          <path d="M170 96 C214 140 222 192 200 222 C186 236 154 236 140 222 C118 192 126 140 170 96 Z" fill="${c3}"/>
          <path d="M170 120 C202 154 208 194 192 218 C180 229 160 229 148 218 C132 194 138 154 170 120 Z" fill="${c1}"/>
          <path d="M170 150 C188 174 192 198 182 214 C175 222 165 222 158 214 C148 198 152 174 170 150 Z" fill="${c2}"/>
          <path d="M170 178 C178 192 180 206 174 214 C171 217 169 217 166 214 C160 206 162 192 170 178 Z" fill="#FFF8D6"/>
        </g>
        <circle class="kz-float-up" cx="144" cy="142" r="4" fill="${c2}"/>
        <circle class="kz-float-up" style="animation-delay:0.6s" cx="196" cy="134" r="3.4" fill="${c1}"/>
        <circle class="kz-float-up" style="animation-delay:1.2s" cx="170" cy="108" r="3.6" fill="#FFF3B0"/>
        ${kzBird(94, 214, 0.88, '#00D4E6', '#3A86FF', '#FFB800', false, 'torch')}
        ${kzBird(248, 216, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'tools':
      return `
        ${kzGlow(uid, 170, 150, 84, c2, 0.26)}
        ${kzSparkles(s, c1, c3)}
        ${kzMountainRange(150, 166, '#1E3361', '#2B4A84', '#E0F7FF')}
        ${kzTree(54, 240, 0.95, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(292, 238, 0.8, '#6B3423', '#7CFF6B', '#00B86B', 'pine')}
        ${seamlessGround(uid, '#00B86B', '#0D5C54', 'hills', s)}
        <path d="M112 246 Q116 206 156 202 Q196 198 220 220 Q232 232 232 248 Z" fill="#3B4E78"/>
        <path d="M126 246 Q132 214 166 210 Q198 208 214 234 L214 246 Z" fill="#526B9E"/>
        <g transform="translate(174, 148)">
          <g class="kz-tilt">
            <rect x="-86" y="-6" width="136" height="12" rx="6" fill="#9E5632" transform="rotate(-26)"/>
            <rect x="-82" y="-3" width="128" height="4" rx="2" fill="#C47448" transform="rotate(-26)"/>
            <polygon points="34,-44 92,-62 62,-8 28,-22" fill="${c1}"/>
            <polygon points="44,-40 92,-62 66,-22" fill="${c3}"/>
            <polygon points="34,-44 64,-34 28,-22" fill="#FFFFFF" opacity="0.24"/>
            <rect x="16" y="-29" width="16" height="24" rx="4" fill="${c2}" transform="rotate(-26 24 -17)"/>
          </g>
        </g>
        <circle class="kz-twinkle" cx="242" cy="86" r="5" fill="${c2}"/>
        <circle class="kz-twinkle" style="animation-delay:0.5s" cx="262" cy="110" r="3.6" fill="${c3}"/>
        ${kzBird(94, 214, 0.88, c1, c2, '#FFB800', false, 'none')}
        ${kzBird(248, 218, 0.78, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    case 'cave-art':
      return `
        ${kzGlow(uid, 170, 148, 88, c2, 0.28)}
        ${kzSparkles(s, c2, c3)}
        <path d="M16 260 C24 84 64 64 170 62 C276 64 316 84 324 260 Z" fill="#2A132C"/>
        <path d="M38 260 C46 98 82 82 170 80 C258 82 294 98 302 260 Z" fill="#46203F"/>
        <path d="M62 260 C70 116 98 104 170 102 C242 104 270 116 278 260 Z" fill="#6B3048"/>
        <!-- Warm torchlit cave interior highlight -->
        <path d="M62 260 C70 116 98 104 170 102 L170 260 Z" fill="#FF8C42" opacity="0.1"/>
        ${seamlessGround(uid, '#54243D', '#2A132C', 'volcanic', s)}
        <g transform="translate(106, 128) scale(1.35)">
          <path d="M12 42 Q10 14 38 12 Q60 10 74 22 Q88 20 96 32 Q90 44 78 46 L78 64 L68 64 L66 48 L36 50 L32 64 L22 64 L24 48 Z" fill="${c1}"/>
          <path d="M24 22 Q44 14 62 22" stroke="${c2}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
          <path d="M84 22 Q94 12 90 6" stroke="${c2}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <circle cx="84" cy="28" r="2.6" fill="#FFFFFF"/>
        </g>
        <g opacity="0.9">
          <circle cx="94" cy="144" r="6" fill="${c3}"/>
          <circle cx="86" cy="132" r="2.6" fill="${c3}"/>
          <circle cx="92" cy="128" r="2.6" fill="${c3}"/>
          <circle cx="98" cy="129" r="2.6" fill="${c3}"/>
          <circle cx="104" cy="134" r="2.6" fill="${c3}"/>
        </g>
        <rect x="64" y="196" width="8" height="46" rx="4" fill="#8C4227"/>
        <path class="kz-flame" d="M68 164 C80 180 80 194 68 198 C56 194 56 180 68 164 Z" fill="${c2}"/>
        ${kzBird(248, 214, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'torch')}
      `;

    case 'migration':
      return `
        ${kzGlow(uid, 170, 120, 86, c1, 0.24)}
        ${kzCloud(88, 66, 0.9, '#6BF0FF', 0.24)}
        ${kzCloud(264, 54, 0.85, '#FFB800', 0.22)}
        ${kzMountainRange(16, 162, '#1D3566', '#2D4E8E', '#E0F7FF')}
        ${kzMountainRange(166, 174, '#182C54', '#26447D', '#B8EEFF')}
        ${seamlessGround(uid, c1, '#124E66', 'hills', s)}
        <path class="kz-dash" d="M40 202 Q130 82 296 138" stroke="${c2}" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round" fill="none"/>
        <polygon points="294,126 314,142 290,148" fill="${c2}"/>
        <circle cx="296" cy="140" r="11" fill="${c3}" opacity="0.5"/>
        <circle cx="296" cy="140" r="5" fill="#FFFFFF"/>
        ${kzBird(76, 216, 0.86, c1, '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(134, 210, 0.78, c3, '#9B5CFF', '#FFB800', false, 'torch')}
        ${kzBird(188, 218, 0.7, c2, '#FF6B2B', '#FF4D79', false, 'none')}
        ${kzTree(274, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
      `;

    case 'farming':
      return `
        ${kzGlow(uid, 254, 72, 66, '#FFB800', 0.34)}
        <circle cx="254" cy="72" r="28" fill="#FFB800"/>
        <circle cx="248" cy="67" r="19" fill="#FFF3B0" opacity="0.65"/>
        ${kzCloud(94, 62, 0.9, '#FFFFFF', 0.2)}
        ${kzTree(44, 238, 0.95, '#6B3423', '#00E07A', '#00A878', 'round')}
        ${kzTree(298, 240, 0.9, '#6B3423', '#7CFF6B', '#00B86B', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B6E4F', 'hills', s)}
        <!-- Tapered cultivated soil mound with furrowed strata (zero hard edges!) -->
        <path d="M32 260 C72 228 124 222 170 225 C216 228 268 230 308 260 Z" fill="#5E331E" opacity="0.92"/>
        <path d="M58 252 C110 232 230 232 282 252" stroke="#8C4E30" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.75"/>
        <path d="M84 256 C132 242 208 242 256 256" stroke="#3D1F12" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.5"/>
        ${[96, 124, 152, 180, 208, 236].map((wx, idx) => `
          <g transform="translate(${wx}, 238)">
            <g class="kz-sway" style="animation-delay:${(idx * 0.25).toFixed(2)}s">
              <path d="M0 0 Q-3 -42 2 -80" stroke="#00B86B" stroke-width="5" stroke-linecap="round" fill="none"/>
              <path d="M-1 0 Q-4 -42 1 -80" stroke="#7CFF6B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <ellipse cx="-6" cy="-58" rx="6" ry="12" fill="#E09100" transform="rotate(-24 -6 -58)"/>
              <ellipse cx="-7" cy="-60" rx="4" ry="9" fill="${c2}" transform="rotate(-24 -7 -60)"/>
              <ellipse cx="7" cy="-64" rx="6" ry="12" fill="#E09100" transform="rotate(24 7 -64)"/>
              <ellipse cx="6" cy="-66" rx="4" ry="9" fill="${c2}" transform="rotate(24 6 -66)"/>
              <ellipse cx="-5" cy="-76" rx="5.5" ry="11" fill="#FFE066" transform="rotate(-18 -5 -76)"/>
              <ellipse cx="6" cy="-82" rx="5.5" ry="11" fill="#FFE066" transform="rotate(18 6 -82)"/>
              <ellipse cx="1" cy="-94" rx="5" ry="10" fill="#FFF3B0"/>
            </g>
          </g>
        `).join('')}
        <!-- Shaded Neolithic Mudbrick Hut with Eaves Shadow & Glowing Window -->
        <ellipse cx="264" cy="242" rx="28" ry="5" fill="#071021" opacity="0.32"/>
        <rect x="242" y="204" width="44" height="36" rx="5" fill="#D4A373"/>
        <rect x="266" y="204" width="20" height="36" rx="4" fill="#B07D52"/>
        <rect x="242" y="204" width="44" height="5" rx="2.5" fill="#6E4427" opacity="0.45"/>
        <path d="M232 206 C242 190 256 173 264 172 C272 173 286 189 296 206 C276 209 252 208 232 206 Z" fill="${c3}"/>
        <path d="M264 172 C272 173 286 189 296 206 L264 207 Z" fill="#071021" opacity="0.22"/>
        <rect x="256" y="218" width="14" height="22" rx="7" fill="#3B1D10"/>
        <rect x="272" y="216" width="8" height="8" rx="2" fill="#FFE066" opacity="0.9"/>
        ${kzBird(74, 218, 0.85, c1, '#009E60', '#FFB800', false, 'none')}
      `;

    case 'temple':
      return `
        ${kzGlow(uid, 170, 126, 92, c2, 0.26)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, c1, '#1B4965', 'hills', s)}
        ${v === 0 ? `
          <rect x="78" y="138" width="22" height="104" rx="4" fill="#5D7299"/>
          <rect x="116" y="124" width="24" height="118" rx="4" fill="#7D94BF"/>
          <rect x="200" y="124" width="24" height="118" rx="4" fill="#7D94BF"/>
          <rect x="240" y="138" width="22" height="104" rx="4" fill="#5D7299"/>
          <rect x="70" y="122" width="76" height="18" rx="5" fill="#9BB3DE"/>
          <rect x="194" y="122" width="76" height="18" rx="5" fill="#9BB3DE"/>
          <rect x="128" y="102" width="84" height="22" rx="6" fill="${c2}"/>
          <polygon class="kz-pulse-soft" points="170,60 132,242 208,242" fill="${c2}" opacity="0.22"/>
          <circle cx="170" cy="64" r="20" fill="${c2}"/>
        ` : `
          <rect x="74" y="196" width="192" height="46" rx="4" fill="#8C5332"/>
          <rect x="98" y="156" width="144" height="42" rx="4" fill="#B56E3E"/>
          <rect x="124" y="120" width="92" height="38" rx="4" fill="${c2}"/>
          <rect x="148" y="92" width="44" height="30" rx="4" fill="${c3}"/>
          <polygon points="154,242 164,120 176,120 186,242" fill="#FFE066" opacity="0.75"/>
          <circle cx="170" cy="76" r="13" fill="#FFF3B0"/>
        `}
        ${kzBird(110, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(232, 220, 0.78, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'pottery':
      return `
        ${kzGlow(uid, 170, 154, 92, c1, 0.28)}
        ${kzSparkles(s, c2, c3)}
        ${kzTree(48, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#B56E3E', '#5C2D1E', 'desert', s)}
        <!-- Small companion clay bowl & kiln embers -->
        <ellipse cx="268" cy="238" rx="18" ry="5" fill="#071021" opacity="0.28"/>
        <path d="M254 226 L282 226 C280 237 274 240 268 240 C262 240 256 237 254 226 Z" fill="#C97E50"/>
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <!-- Ornate cel-shaded amphora with glossy ceramic highlight & deep right shadow -->
            <path d="M-36 -28 C-62 -28 -64 12 -36 18" stroke="${c2}" stroke-width="9" fill="none"/>
            <path d="M36 -28 C62 -28 64 12 36 18" stroke="${c2}" stroke-width="9" fill="none"/>
            <path d="M-26 -56 L26 -56 L20 -30 C52 -12 54 44 26 76 L-26 76 C-54 44 -52 -12 -20 -30 Z" fill="${c1}"/>
            <path d="M4 -56 L26 -56 L20 -30 C52 -12 54 44 26 76 L4 76 C22 44 22 -12 4 -30 Z" fill="#071021" opacity="0.22"/>
            <path d="M-26 -14 C-34 8 -32 34 -20 56" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.28"/>
            <rect x="-32" y="-64" width="64" height="12" rx="6" fill="${c2}"/>
            <line x1="-26" y1="-61" x2="26" y2="-61" stroke="#FFF8E7" stroke-width="2" opacity="0.6"/>
            <rect x="-32" y="72" width="64" height="12" rx="6" fill="#7D3B24"/>
            <rect x="-43" y="4" width="86" height="14" rx="3" fill="${c3}"/>
            <path d="M-40 11 Q-35 4 -30 11 Q-25 18 -20 11 Q-15 4 -10 11 Q-5 18 0 11 Q5 4 10 11 Q15 18 20 11 Q25 4 30 11 Q35 18 40 11" stroke="#FFF3B0" stroke-width="2.8" fill="none"/>
            <circle cx="-18" cy="36" r="6" fill="${c2}"/>
            <circle cx="0" cy="36" r="6" fill="${c2}"/>
            <circle cx="18" cy="36" r="6" fill="${c2}"/>
          </g>
        </g>
        ${kzBird(80, 216, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(264, 218, 0.82, c3, '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'wheel':
      return `
        ${kzGlow(uid, 170, 154, 92, c2, 0.28)}
        ${kzCloud(256, 62, 0.85, '#FFE066', 0.22)}
        ${kzTree(42, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#7D4E2D', 'desert', s)}
        <!-- Soft curved airflow wisps behind the rolling wheel -->
        <g opacity="0.38" fill="none" stroke-linecap="round">
          <path d="M26 134 C46 124 64 130 84 124 C92 121 95 115 89 112" stroke="#FFF3D1" stroke-width="2.2"/>
          <path d="M38 166 C56 160 72 166 90 158" stroke="${c2}" stroke-width="2"/>
        </g>
        <ellipse cx="170" cy="240" rx="58" ry="8" fill="#071021" opacity="0.32"/>
        <g transform="translate(170, 166)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="68" fill="none" stroke="#5C2D1E" stroke-width="18"/>
            <circle cx="0" cy="0" r="66" fill="none" stroke="${c1}" stroke-width="13"/>
            <circle cx="0" cy="0" r="56" fill="none" stroke="${c2}" stroke-width="4"/>
            ${[0, 45, 90, 135].map((ang) => `
              <line x1="-58" y1="0" x2="58" y2="0" stroke="${c2}" stroke-width="7" transform="rotate(${ang})"/>
            `).join('')}
            <!-- Bronze rim rivets -->
            ${[0, 60, 120, 180, 240, 300].map((ang) => `
              <circle cx="${Math.round(Math.cos(ang * Math.PI / 180) * 66)}" cy="${Math.round(Math.sin(ang * Math.PI / 180) * 66)}" r="3" fill="#FFF3B0"/>
            `).join('')}
            <circle cx="0" cy="0" r="18" fill="${c3}"/>
            <circle cx="0" cy="0" r="8" fill="#FFF3B0"/>
          </g>
        </g>
        ${kzBird(266, 214, 0.88, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'writing':
    default:
      return `
        ${kzGlow(uid, 170, 142, 86, c2, 0.25)}
        ${kzSparkles(s, c2, c1)}
        ${kzTree(42, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#C9965B', '#6B3F23', 'desert', s)}
        <g transform="translate(170, 150)">
          <g class="kz-bob">
            <rect x="-58" y="-70" width="116" height="140" rx="16" fill="#C98A54"/>
            <rect x="-50" y="-62" width="100" height="124" rx="11" fill="#E3A972"/>
            <polygon points="-34,-42 -12,-46 -12,-38" fill="#5C2D1E"/>
            <polygon points="-2,-42 22,-46 22,-38" fill="#5C2D1E"/>
            <rect x="-34" y="-22" width="68" height="7" rx="3.5" fill="${c3}"/>
            <rect x="-34" y="-4" width="52" height="7" rx="3.5" fill="#5C2D1E"/>
            <circle cx="30" cy="-0.5" r="5" fill="${c1}"/>
            <rect x="-34" y="14" width="66" height="7" rx="3.5" fill="#5C2D1E"/>
            <rect x="-34" y="32" width="44" height="7" rx="3.5" fill="${c1}"/>
            <polygon points="18,35 36,28 36,42" fill="${c3}"/>
          </g>
        </g>
        <g transform="translate(238, 126) rotate(28)">
          <g class="kz-tilt">
            <rect x="-5" y="-42" width="10" height="78" rx="4" fill="${c1}"/>
            <polygon points="-5,36 5,36 0,52" fill="#FFF3B0"/>
          </g>
        </g>
        ${kzBird(80, 214, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;
  }
}
