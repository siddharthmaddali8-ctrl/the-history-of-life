// 18 Bespoke Kurzgesagt Dioramas — Prehistory, Neolithic, Bronze Age & Classical (#003–#047)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js';

export function renderUniqueEarlyScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #003 Emergence of Homo Sapiens — Luminous Savanna Tree of Humanity & Starlit Horizon
    case 3:
      return `
        ${kzGlow(uid, 170, 128, 96, '#FFB800', 0.34)}
        <circle cx="170" cy="112" r="46" fill="#FFB800" opacity="0.24"/>
        <circle cx="170" cy="112" r="30" fill="#FFE066" opacity="0.55"/>
        <!-- Iconic flat-topped African Acacia tree silhouette -->
        <path d="M164 242 C164 204 166 176 170 156 C174 176 176 204 176 242 Z" fill="#4A2118"/>
        <path d="M170 174 L132 146 M170 170 L208 144 M170 162 L170 138" stroke="#4A2118" stroke-width="5"/>
        <ellipse cx="170" cy="134" rx="68" ry="18" fill="#0D6E52"/>
        <ellipse cx="144" cy="138" rx="42" ry="13" fill="#00B86B"/>
        <ellipse cx="198" cy="136" rx="40" ry="12" fill="#00E07A"/>
        <path d="M116 126 Q170 112 224 126" stroke="#B7FF9E" stroke-width="3" fill="none" opacity="0.5"/>
        <!-- Glowing human mind-constellation halo above the acacia -->
        <g class="kz-pulse-soft" opacity="0.85">
          <circle cx="148" cy="84" r="4" fill="#00F5D4"/>
          <circle cx="170" cy="72" r="5" fill="#FFF3B0"/>
          <circle cx="192" cy="84" r="4" fill="#FF4D79"/>
          <path d="M148 84 Q170 72 192 84" stroke="#6BF0FF" stroke-width="2" fill="none"/>
        </g>
        ${seamlessGround(uid, '#FF8C42', '#7D3B24', 'desert', id)}
        ${kzBird(94, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(248, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #005 Symbolic Language & Ochre — Carved Geometric Ochre Plaque & Floating Sound Waves
    case 5:
      return `
        ${kzGlow(uid, 170, 140, 92, '#FF6B2B', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.86, '#6B3423', '#FF8C42', '#9B2226', 'round')}
        ${seamlessGround(uid, '#B55239', '#4A1D2A', 'desert', id)}
        <!-- Famous Blombos cross-hatched ochre stone -->
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <rect x="-52" y="-44" width="104" height="88" rx="22" fill="#C94A38"/>
            <rect x="12" y="-44" width="40" height="88" rx="18" fill="#9E3124" opacity="0.55"/>
            <g stroke="#FFE066" stroke-width="3.5" opacity="0.9">
              <line x1="-30" y1="-16" x2="30" y2="16"/>
              <line x1="-30" y1="16" x2="30" y2="-16"/>
              <line x1="-32" y1="0" x2="32" y2="0"/>
              <line x1="-14" y1="-24" x2="14" y2="24"/>
              <line x1="14" y1="-24" x2="-14" y2="24"/>
            </g>
          </g>
        </g>
        <!-- Glowing spoken-language soundwave rings -->
        <path class="kz-pulse-soft" d="M232 132 Q248 152 232 172" stroke="#00F5D4" stroke-width="4" fill="none"/>
        <path class="kz-pulse-soft" style="animation-delay:0.4s" d="M248 120 Q270 152 248 184" stroke="#6BF0FF" stroke-width="3.5" fill="none"/>
        ${kzBird(84, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(256, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #011 Peopling of the Americas — Glacial Ice-Bridge Arch, Aurora & Canoe
    case 11:
      return `
        ${kzGlow(uid, 170, 118, 92, '#6BF0FF', 0.3)}
        ${kzMountainRange(14, 158, '#1B3B6F', '#2C5E9E', '#FFFFFF')}
        ${kzMountainRange(162, 166, '#142C54', '#234C82', '#E0F7FF')}
        <!-- Curved Ice-Age glacier bridge -->
        <path d="M24 242 C82 192 140 184 196 196 C248 206 286 220 318 242 Z" fill="#B8EEFF" opacity="0.88"/>
        <path d="M56 242 C112 206 226 206 288 242 Z" fill="#6BF0FF" opacity="0.55"/>
        <!-- Wooden Beringia coastal kayak -->
        <g transform="translate(170, 214)">
          <g class="kz-bob">
            <path d="M-48 4 Q0 24 48 4 Q28 16 -28 16 Z" fill="#8C4227"/>
            <path d="M-40 4 Q0 14 40 4 Z" fill="#D48C5E"/>
            <line x1="-22" y1="-8" x2="24" y2="12" stroke="#FFE066" stroke-width="3"/>
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(94, 206, 0.82, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(248, 208, 0.8, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #016 Brewing & Fermentation — Foaming Oak Fermentation Vat, Barley & Golden Mugs
    case 16:
      return `
        ${kzGlow(uid, 170, 146, 92, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#6B3F23', 'hills', id)}
        <!-- Big cozy foaming fermentation barrel -->
        <g transform="translate(170, 166)">
          <ellipse cx="0" cy="70" rx="54" ry="8" fill="#071021" opacity="0.32"/>
          <path d="M-44 -48 C-60 -12 -60 28 -44 64 L44 64 C60 28 60 -12 44 -48 Z" fill="#9E5632"/>
          <path d="M12 -48 L44 -48 C60 -12 60 28 44 64 L12 64 C28 28 28 -12 12 -48 Z" fill="#73391E"/>
          <!-- Brass hoops -->
          <rect x="-52" y="-22" width="104" height="8" rx="4" fill="#FFB800"/>
          <rect x="-52" y="28" width="104" height="8" rx="4" fill="#FFB800"/>
          <!-- Bubbling golden foam crown -->
          <g class="kz-bob">
            <circle cx="-28" cy="-48" r="14" fill="#FFF8E7"/>
            <circle cx="-6" cy="-56" r="18" fill="#FFFFFF"/>
            <circle cx="20" cy="-52" r="16" fill="#FFF8E7"/>
            <circle cx="34" cy="-42" r="11" fill="#FFE066"/>
          </g>
          <circle class="kz-float-up" cx="-12" cy="-76" r="5" fill="#FFE066"/>
          <circle class="kz-float-up" style="animation-delay:0.7s" cx="16" cy="-82" r="4" fill="#FFF8E7"/>
        </g>
        ${kzBird(80, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(264, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #017 Irrigation & Canal Farming — Wooden Waterwheel, Sparkling Aqueduct Canal & Lush Terraces
    case 17:
      return `
        ${kzGlow(uid, 170, 146, 92, '#00D4E6', 0.28)}
        ${kzTree(44, 238, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 238, 0.86, '#6B3423', '#7CFF6B', '#00B86B', 'round')}
        <!-- Curved stone aqueduct canal channeling sparkling water -->
        <path d="M56 196 L284 196 L284 214 L56 214 Z" fill="#C9A882" rx="6"/>
        <path d="M62 192 Q170 184 278 192 L278 202 L62 202 Z" fill="#00D4E6"/>
        <path class="kz-dash" d="M72 196 L268 196" stroke="#B8EEFF" stroke-width="3" stroke-dasharray="10 8"/>
        <!-- Arched bridge piers -->
        <rect x="86" y="212" width="18" height="36" rx="4" fill="#A68663"/>
        <rect x="162" y="212" width="18" height="36" rx="4" fill="#A68663"/>
        <rect x="236" y="212" width="18" height="36" rx="4" fill="#A68663"/>
        <!-- Turning wooden Noria waterwheel -->
        <g transform="translate(170, 152)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="46" fill="none" stroke="#8C4227" stroke-width="9"/>
            <circle cx="0" cy="0" r="34" fill="none" stroke="#D48C5E" stroke-width="3"/>
            ${[0, 45, 90, 135].map((a) => `<line x1="-44" y1="0" x2="44" y2="0" stroke="#A65332" stroke-width="5" transform="rotate(${a})"/>`).join('')}
            <circle cx="0" cy="0" r="10" fill="#FFB800"/>
          </g>
        </g>
        ${seamlessGround(uid, '#00D4E6', '#0077B6', 'ocean', id)}
        ${kzBird(88, 220, 0.84, '#00E07A', '#00A878', '#FFB800', false, 'none')}
        ${kzBird(254, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #019 Domestication of the Horse — Stylized Kurzgesagt Galloping Steppe Horse & Wind Streaks
    case 19:
      return `
        ${kzGlow(uid, 170, 140, 92, '#FF8C42', 0.28)}
        ${kzCloud(94, 62, 0.9, '#FFE066', 0.22)}
        ${kzMountainRange(16, 168, '#1C3564', '#2A4E8C', '#FFF3D1')}
        ${seamlessGround(uid, '#7CFF6B', '#0B6E4F', 'hills', id)}
        <line class="kz-dash" x1="28" y1="138" x2="96" y2="138" stroke="#FFE066" stroke-width="4" stroke-dasharray="12 8"/>
        <line class="kz-dash" x1="38" y1="168" x2="88" y2="168" stroke="#00F5D4" stroke-width="3.5" stroke-dasharray="8 8"/>
        <!-- Stylized rounded Kurzgesagt Horse -->
        <g transform="translate(174, 176)">
          <g class="kz-bob">
            <!-- Flowing tail & legs -->
            <path d="M-44 -4 C-66 -12 -74 10 -60 22 C-50 12 -46 4 -40 4 Z" fill="#5C2D1E"/>
            <line x1="-30" y1="18" x2="-44" y2="54" stroke="#8C4227" stroke-width="8"/>
            <line x1="-14" y1="18" x2="-18" y2="56" stroke="#A65332" stroke-width="8"/>
            <line x1="22" y1="18" x2="36" y2="52" stroke="#8C4227" stroke-width="8"/>
            <line x1="32" y1="14" x2="54" y2="42" stroke="#A65332" stroke-width="8"/>
            <!-- Rounded body & arched neck -->
            <rect x="-44" y="-14" width="84" height="38" rx="19" fill="#C97038"/>
            <path d="M-36 10 C-14 26 24 26 38 10 Z" fill="#9E5124" opacity="0.45"/>
            <path d="M20 -4 C24 -34 38 -52 52 -46 C58 -36 46 -12 38 4 Z" fill="#C97038"/>
            <ellipse cx="56" cy="-42" rx="16" ry="9" fill="#D98248" transform="rotate(24 56 -42)"/>
            <!-- Flowing mane & woven saddle blanket -->
            <path d="M22 -14 C20 -36 32 -52 44 -52 C38 -36 34 -22 30 -10 Z" fill="#4A2115"/>
            <rect x="-18" y="-15" width="32" height="22" rx="6" fill="${c3}"/>
            <line x1="-14" y1="-4" x2="10" y2="-4" stroke="#FFE066" stroke-width="3.5"/>
            <circle cx="54" cy="-45" r="2.8" fill="#FFFFFF"/>
            <circle cx="55" cy="-45" r="1.2" fill="#071021"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #023 Dawn of the Bronze Age — Molten Pouring Crucible & Gleaming Bronze Sword/Shield Mold
    case 23:
      return `
        ${kzGlow(uid, 170, 148, 96, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#B56E3E', '#4A2115', 'volcanic', id)}
        <!-- Tilted glowing crucible pouring liquid bronze -->
        <g transform="translate(132, 118) rotate(32)">
          <g class="kz-tilt">
            <path d="M-24 -22 L24 -22 C28 12 18 28 0 28 C-18 28 -28 12 -24 -22 Z" fill="#4A5568"/>
            <ellipse cx="0" cy="-22" rx="24" ry="7" fill="#FFB800"/>
          </g>
        </g>
        <!-- Molten stream flowing into glowing bronze cast -->
        <path class="kz-dash" d="M162 128 Q172 162 170 202" stroke="#FFE066" stroke-width="7" stroke-dasharray="12 6" fill="none"/>
        <!-- Glowing cast bronze sun-shield resting on stone mold -->
        <rect x="108" y="204" width="124" height="34" rx="10" fill="#3B4E78"/>
        <ellipse cx="170" cy="204" rx="48" ry="12" fill="#FFB800"/>
        <ellipse cx="170" cy="204" rx="30" ry="7" fill="#FFF3B0"/>
        <circle class="kz-float-up" cx="156" cy="186" r="3.5" fill="#FFE066"/>
        <circle class="kz-float-up" style="animation-delay:0.5s" cx="186" cy="180" r="3" fill="#FF6B2B"/>
        ${kzBird(76, 218, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(264, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #024 Unification of Ancient Egypt — Twin Golden Obelisks & The Iconic Double Crown (Pschent)
    case 24:
      return `
        ${kzGlow(uid, 170, 126, 94, '#FFB800', 0.34)}
        ${kzTree(42, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E622B', 'desert', id)}
        <!-- Twin Hieroglyph Obelisks -->
        <path d="M84 242 L90 120 Q98 102 106 120 L112 242 Z" fill="#E3B266"/>
        <path d="M98 106 L106 120 L112 242 L98 242 Z" fill="#B8833B"/>
        <path d="M228 242 L234 120 Q242 102 250 120 L256 242 Z" fill="#E3B266"/>
        <path d="M242 106 L250 120 L256 242 L242 242 Z" fill="#B8833B"/>
        <!-- Floating Golden-Red-White Double Crown of Unified Egypt -->
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <path d="M-24 22 C-26 -14 -14 -48 0 -54 C14 -48 26 -14 24 22 Z" fill="#FFF8E7"/>
            <path d="M-36 32 L-30 -6 L-12 10 L28 10 L36 -2 L32 32 Z" fill="#FF3D5A"/>
            <path d="M-34 26 L34 26 L32 34 L-32 34 Z" fill="#FFB800"/>
            <path d="M24 -12 Q42 -26 36 -4 Q32 4 24 2" stroke="#FFE066" stroke-width="3.5" fill="none"/>
          </g>
        </g>
        ${kzBird(132, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'crown')}
        ${kzBird(210, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #028 Oldest Board Games — Royal Game of Ur Checkered Inlaid Board & Glowing Rosettes
    case 28:
      return `
        ${kzGlow(uid, 170, 146, 92, '#FF4D79', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#C98A54', '#5C2D1E', 'desert', id)}
        <!-- Tilted Royal Game of Ur board with inlaid lapis & shell squares -->
        <g transform="translate(170, 154)">
          <g class="kz-bob">
            <rect x="-86" y="-36" width="172" height="72" rx="14" fill="#6B3423" stroke="#FFB800" stroke-width="4"/>
            ${[-66, -34, -2, 30, 62].map((gx, i) => `
              <rect x="${gx - 12}" y="-24" width="24" height="22" rx="4" fill="${i % 2 === 0 ? '#1C3564' : '#FFF3D1'}"/>
              <rect x="${gx - 12}" y="2" width="24" height="22" rx="4" fill="${i % 2 === 1 ? '#1C3564' : '#FFF3D1'}"/>
            `).join('')}
            <!-- Iconic rosette star squares & playing discs -->
            <circle cx="-66" cy="-13" r="6" fill="#FF4D79"/>
            <circle cx="62" cy="13" r="6" fill="#00F5D4"/>
            <circle cx="-2" cy="-13" r="7" fill="#FFB800" stroke="#FFFFFF" stroke-width="2"/>
            <circle cx="30" cy="13" r="7" fill="#00D4E6" stroke="#FFFFFF" stroke-width="2"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #029 First Empire: Akkad — Sun-Disc Royal Standard & Twin Mesopotamian Gate Towers
    case 29:
      return `
        ${kzGlow(uid, 170, 128, 92, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#D49A6A', '#6B3423', 'desert', id)}
        <!-- Twin lapis-trimmed Akkadian archway towers -->
        <rect x="64" y="138" width="48" height="104" rx="6" fill="#C97E50"/>
        <rect x="228" y="138" width="48" height="104" rx="6" fill="#C97E50"/>
        <rect x="60" y="128" width="56" height="14" rx="5" fill="#00D4E6"/>
        <rect x="224" y="128" width="56" height="14" rx="5" fill="#00D4E6"/>
        <!-- Iconic bronze Akkadian Sun-Disc Banner -->
        <rect x="166" y="114" width="8" height="128" rx="4" fill="#8C4227"/>
        <g transform="translate(170, 122)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="36" fill="none" stroke="#FFB800" stroke-width="5" stroke-dasharray="10 6"/>
          </g>
          <circle cx="0" cy="0" r="24" fill="#FFB800"/>
          <circle cx="0" cy="0" r="13" fill="#FF4D79"/>
          <circle cx="0" cy="0" r="6" fill="#FFF3B0"/>
        </g>
        ${kzBird(94, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(248, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'helmet')}
      `;

    // #030 Code of Hammurabi — Tall Rounded Black Basalt Law Stele & Glowing Golden Scales
    case 30:
      return `
        ${kzGlow(uid, 170, 140, 94, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#B5835A', '#3B2820', 'desert', id)}
        <!-- Iconic Finger-Shaped Black Basalt Stele of Hammurabi -->
        <path d="M132 246 L138 94 C140 62 200 62 202 94 L208 246 Z" fill="#1F2937"/>
        <path d="M170 68 C186 68 200 78 202 94 L208 246 L170 246 Z" fill="#111827"/>
        <!-- Relief carving halo at top of stele -->
        <circle cx="170" cy="108" r="20" fill="#FFB800" opacity="0.25"/>
        <circle cx="163" cy="106" r="6" fill="#FFE066"/>
        <circle cx="178" cy="108" r="6" fill="#00D4E6"/>
        <!-- 282 Engraved law bands -->
        ${[140, 154, 168, 182, 196, 210].map((ly) => `
          <line x1="146" y1="${ly}" x2="194" y2="${ly}" stroke="#FFE066" stroke-width="2.6" opacity="0.72"/>
        `).join('')}
        ${kzBird(84, 218, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(256, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #031 Shang Dynasty & Oracle Bones — Bronze Ding Tripod Cauldron & Glowing Oracle Shell
    case 31:
      return `
        ${kzGlow(uid, 170, 146, 92, '#00E07A', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#8C5E3C', '#3B2820', 'hills', id)}
        <!-- Iconic Bronze Shang Ritual Ding Cauldron -->
        <g transform="translate(170, 174)">
          <line x1="-34" y1="26" x2="-42" y2="66" stroke="#2D6A4F" stroke-width="11"/>
          <line x1="34" y1="26" x2="42" y2="66" stroke="#1B4332" stroke-width="11"/>
          <line x1="0" y1="28" x2="0" y2="68" stroke="#2D6A4F" stroke-width="10"/>
          <rect x="-46" y="-44" width="12" height="24" rx="6" fill="#40916C"/>
          <rect x="34" y="-44" width="12" height="24" rx="6" fill="#40916C"/>
          <path d="M-54 -22 L54 -22 C54 24 34 38 0 38 C-34 38 -54 24 -54 -22 Z" fill="#40916C"/>
          <path d="M0 -22 L54 -22 C54 24 34 38 0 38 Z" fill="#2D6A4F" opacity="0.5"/>
          <rect x="-58" y="-28" width="116" height="12" rx="6" fill="#52B788"/>
          <!-- Taotie bronze motif eyes -->
          <circle cx="-18" cy="4" r="6" fill="#FFE066"/>
          <circle cx="18" cy="4" r="6" fill="#FFE066"/>
          <path d="M-28 18 Q0 28 28 18" stroke="#FFE066" stroke-width="3" fill="none"/>
        </g>
        <!-- Floating glowing oracle glyphs -->
        <path class="kz-float-up" d="M156 104 L170 86 L184 104 M170 86 L170 116" stroke="#FFE066" stroke-width="3.5" fill="none"/>
        ${kzBird(76, 218, 0.85, '#00E07A', '#00A878', '#FFB800', false, 'none')}
        ${kzBird(264, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #037 Athenian Democracy — Terracotta Ballot Urn, Pebbles & Marble Pnyx Assembly Podium
    case 37:
      return `
        ${kzGlow(uid, 170, 140, 92, '#00D4E6', 0.28)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#E6D5B8', '#5D7299', 'hills', id)}
        <!-- Marble Pnyx semicircular steps -->
        <path d="M74 242 C96 218 244 218 266 242 Z" fill="#D8E6FF"/>
        <path d="M98 228 C122 208 218 208 242 228 Z" fill="#FFFFFF"/>
        <!-- Giant Athenian Ballot Urn with glowing voting pebbles dropping in! -->
        <g transform="translate(170, 166)">
          <path d="M-28 -36 L28 -36 C46 -8 44 36 22 52 L-22 52 C-44 36 -46 -8 -28 -36 Z" fill="#FF6B2B"/>
          <path d="M0 -36 L28 -36 C46 -8 44 36 22 52 L0 52 Z" fill="#D94E1F" opacity="0.45"/>
          <rect x="-34" y="-44" width="68" height="12" rx="6" fill="#FFB800"/>
          <rect x="-38" y="-2" width="76" height="12" rx="4" fill="#1C3564"/>
          <circle cx="-18" cy="4" r="3.5" fill="#FFE066"/>
          <circle cx="0" cy="4" r="3.5" fill="#00F5D4"/>
          <circle cx="18" cy="4" r="3.5" fill="#FFE066"/>
        </g>
        <!-- Voting pebbles dropping into the urn -->
        <circle class="kz-bob" cx="158" cy="96" r="7" fill="#00F5D4"/>
        <circle class="kz-bob" style="animation-delay:0.6s" cx="182" cy="86" r="7" fill="#FFE066"/>
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(256, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'laurel')}
      `;

    // #038 Alexander & The Hellenistic World — Lighthouse of Alexandria & Radiant Sunburst
    case 38:
      return `
        ${kzGlow(uid, 170, 88, 76, '#FFE066', 0.38)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        <!-- Sweeping lighthouse light beams across the Mediterranean -->
        <path class="kz-pulse-soft" d="M170 84 L38 42 L38 118 Z" fill="#FFE066" opacity="0.2"/>
        <path class="kz-pulse-soft" d="M170 84 L302 42 L302 118 Z" fill="#FFE066" opacity="0.2"/>
        <!-- Iconic 3-Tiered Pharos Lighthouse of Alexandria -->
        <rect x="132" y="176" width="76" height="68" rx="6" fill="#E6D5B8"/>
        <rect x="170" y="176" width="38" height="68" rx="4" fill="#C9B290"/>
        <rect x="142" y="128" width="56" height="50" rx="5" fill="#F0E2CA"/>
        <rect x="170" y="128" width="28" height="50" rx="3" fill="#D4C0A1"/>
        <rect x="154" y="96" width="32" height="34" rx="5" fill="#FFF8E7"/>
        <path d="M150 96 Q170 74 190 96 Z" fill="#00D4E6"/>
        <circle class="kz-flame" cx="170" cy="86" r="12" fill="#FFB800"/>
        <circle cx="170" cy="86" r="6" fill="#FFFFFF"/>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(80, 214, 0.86, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(260, 216, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'laurel')}
      `;

    // #040 Opening of the Silk Road — Glowing Silk Ribbon Arch, Desert Oasis & Camel Caravan
    case 40:
      return `
        ${kzGlow(uid, 170, 124, 94, '#FF4D79', 0.28)}
        ${kzMountainRange(12, 166, '#3B1D4A', '#5C2A6E', '#FFD1A9')}
        <!-- Flowing shimmering silk ribbon across the sky -->
        <path class="kz-dash" d="M28 144 C94 86 184 166 312 102" fill="none" stroke="#FF4D79" stroke-width="10" opacity="0.72"/>
        <path class="kz-dash" d="M28 144 C94 86 184 166 312 102" fill="none" stroke="#FFE066" stroke-width="3.5" stroke-dasharray="14 8"/>
        <!-- Stylized Kurzgesagt Desert Camel Caravan -->
        <g transform="translate(170, 194)">
          <g class="kz-bob">
            <line x1="-26" y1="16" x2="-30" y2="46" stroke="#C98A54" stroke-width="6"/>
            <line x1="-8" y1="16" x2="-6" y2="46" stroke="#B0723F" stroke-width="6"/>
            <line x1="16" y1="16" x2="14" y2="46" stroke="#C98A54" stroke-width="6"/>
            <line x1="30" y1="16" x2="36" y2="46" stroke="#B0723F" stroke-width="6"/>
            <ellipse cx="0" cy="4" rx="38" ry="18" fill="#E3A857"/>
            <circle cx="-12" cy="-14" r="14" fill="#E3A857"/>
            <circle cx="12" cy="-12" r="13" fill="#D49544"/>
            <path d="M32 2 C44 -6 50 -24 58 -22 C64 -18 58 -2 46 8 Z" fill="#E3A857"/>
            <circle cx="58" cy="-20" r="7" fill="#E3A857"/>
            <!-- Colorful silk cargo packs -->
            <rect x="-24" y="-12" width="22" height="16" rx="6" fill="#00D4E6"/>
            <rect x="2" y="-10" width="22" height="16" rx="6" fill="#FF4D79"/>
          </g>
        </g>
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E622B', 'desert', id)}
        ${kzBird(276, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #042 Invention of Paper — Hanging Drying Paper Sheets & Bamboo Pulp Vat
    case 42:
      return `
        ${kzGlow(uid, 170, 142, 90, '#6BF0FF', 0.28)}
        ${kzSparkles(id, '#FFF3B0', '#00F5D4')}
        ${kzTree(44, 240, 0.86, '#00A878', '#7CFF6B', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Bamboo drying rack with luminous hanging paper sheets -->
        <line x1="76" y1="108" x2="264" y2="108" stroke="#00E07A" stroke-width="7"/>
        <line x1="88" y1="108" x2="88" y2="244" stroke="#00A878" stroke-width="7"/>
        <line x1="252" y1="108" x2="252" y2="244" stroke="#00A878" stroke-width="7"/>
        ${[106, 152, 198].map((px, i) => `
          <g transform="translate(${px}, 112)">
            <g class="kz-sway" style="animation-delay:${(i * 0.45).toFixed(2)}s">
              <rect x="0" y="0" width="38" height="54" rx="6" fill="#FFF8E7"/>
              <rect x="6" y="10" width="26" height="4" rx="2" fill="${i === 1 ? '#FF4D79' : '#00D4E6'}"/>
              <rect x="6" y="20" width="22" height="3.5" rx="1.8" fill="#5D7299"/>
              <rect x="6" y="30" width="24" height="3.5" rx="1.8" fill="#5D7299"/>
            </g>
          </g>
        `).join('')}
        <!-- Pulp mixing tub -->
        <rect x="122" y="200" width="96" height="36" rx="12" fill="#8C4227"/>
        <ellipse cx="170" cy="200" rx="44" ry="8" fill="#B8EEFF"/>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(268, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #045 Fall of Western Rome — Broken Triumphal Arch, Ivy Vines & Sunset Horizon
    case 45:
      return `
        ${kzGlow(uid, 170, 128, 94, '#FF4D79', 0.3)}
        <circle cx="170" cy="128" r="36" fill="#FF6B2B" opacity="0.32"/>
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C3D6E', '#2A183B', 'hills', id)}
        <!-- Weathered Roman Triumphal Arch with broken top notch -->
        <path d="M90 244 L90 128 C90 116 124 116 138 124 L152 138 L184 120 C208 112 250 118 250 132 L250 244 L212 244 L212 184 C212 156 128 156 128 184 L128 244 Z" fill="#D8C4A8"/>
        <path d="M212 122 C232 122 250 126 250 132 L250 244 L212 244 Z" fill="#B59F82"/>
        <!-- Climbing emerald ivy vines -->
        <path d="M98 144 Q112 172 102 204 Q116 222 108 240" stroke="#00E07A" stroke-width="4" fill="none"/>
        <circle cx="108" cy="176" r="5" fill="#7CFF6B"/>
        <circle cx="102" cy="204" r="5" fill="#00E07A"/>
        ${kzBird(80, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', false, 'laurel')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #047 Woodblock Printing in East Asia — Carved Cherrywood Stamp Block & Red Vermilion Scroll
    case 47:
      return `
        ${kzGlow(uid, 170, 144, 92, '#FF4D79', 0.28)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#7D3B24', '#3B1810', 'hills', id)}
        <!-- Tilted carved woodblock slab -->
        <g transform="translate(170, 168)">
          <g class="kz-bob">
            <rect x="-78" y="-36" width="156" height="68" rx="14" fill="#8C4227" stroke="#FFB800" stroke-width="3.5"/>
            <rect x="-66" y="-24" width="132" height="44" rx="8" fill="#5C2615"/>
            <!-- Raised crimson ink characters -->
            <g fill="#FF4D79">
              <rect x="-52" y="-14" width="24" height="24" rx="5"/>
              <rect x="-12" y="-14" width="24" height="24" rx="5" fill="#FFE066"/>
              <rect x="28" y="-14" width="24" height="24" rx="5"/>
            </g>
            <!-- Ink roller hovering above -->
            <rect x="-46" y="-62" width="92" height="16" rx="8" fill="#FF3D5A"/>
            <line x1="-60" y1="-54" x2="60" y2="-54" stroke="#FFE066" stroke-width="4"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    default:
      return null;
  }
}
