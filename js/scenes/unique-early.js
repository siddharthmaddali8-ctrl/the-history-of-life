// 18 Bespoke Kurzgesagt Dioramas ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Prehistory, Neolithic, Bronze Age & Classical (#003ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“#047)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=17';
import { kzHorse } from './horse.js?v=6';

export function renderUniqueEarlyScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #003 Emergence of Homo Sapiens ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Luminous Savanna Tree of Humanity & Starlit Horizon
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

    // #005 Symbolic Language & Ochre ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Carved Geometric Ochre Plaque & Floating Sound Waves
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

    // #011 Peopling of the Americas ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glacial Ice-Bridge Arch, Aurora & Canoe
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

    // #016 Brewing & Fermentation ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Foaming Oak Fermentation Vat, Barley & Golden Mugs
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

    // #017 Irrigation & Canal Farming ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Wooden Waterwheel, Sparkling Aqueduct Canal & Lush Terraces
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

    // #019 Domestication of the Horse ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Stylized Kurzgesagt Galloping Steppe Horse & Wind Streaks
    case 19:
      return `
        ${kzGlow(uid, 170, 140, 92, '#FF8C42', 0.28)}
        ${kzCloud(94, 62, 0.9, '#FFE066', 0.22)}
        ${kzMountainRange(16, 168, '#1C3564', '#2A4E8C', '#FFF3D1')}
        ${seamlessGround(uid, '#7CFF6B', '#0B6E4F', 'hills', id)}
        <!-- Soft curved Kurzgesagt steppe breeze swirls (zero clunky dashed lines) -->
        <g opacity="0.42" fill="none" stroke-linecap="round">
          <path d="M26 144 C48 134 68 138 88 132 C98 129 102 121 95 117 C89 114 84 120 88 125" stroke="#FFF3D1" stroke-width="2.4"/>
          <path d="M36 168 C58 164 74 170 92 162" stroke="#6BF0FF" stroke-width="2"/>
        </g>
        ${kzHorse(166, 178, c3)}
        ${kzBird(80, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #023 Dawn of the Bronze Age ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Molten Pouring Crucible & Gleaming Bronze Sword/Shield Mold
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

    // #024 Unification of Ancient Egypt ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Twin Golden Obelisks & The Iconic Double Crown (Pschent)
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

    // #028 Oldest Board Games ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Royal Game of Ur Checkered Inlaid Board & Glowing Rosettes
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

    // #029 First Empire: Akkad ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Sun-Disc Royal Standard & Twin Mesopotamian Gate Towers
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

    // #030 Code of Hammurabi ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Kurzgesagt Babylonian Law Plaza, Ishtar Glazed Pillars & Scales of Justice
    case 30:
      return `
        ${kzGlow(uid, 170, 140, 94, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#D4A373', '#5C3A28', 'desert', id)}
        <!-- Flanking Cobalt-Blue Ishtar Glazed-Brick Pillars -->
        <g transform="translate(88, 176)">
          <rect x="-14" y="-32" width="28" height="96" rx="4" fill="#1D4ED8"/>
          <rect x="2" y="-32" width="12" height="96" rx="3" fill="#1E3A8A" opacity="0.65"/>
          <rect x="-18" y="-40" width="36" height="10" rx="4" fill="#00D4E6"/>
          <rect x="-14" y="-12" width="28" height="5" fill="#FFB800"/>
          <rect x="-14" y="24" width="28" height="5" fill="#FFB800"/>
          <circle cx="0" cy="6" r="5" fill="#FFE066"/>
        </g>
        <g transform="translate(252, 176)">
          <rect x="-14" y="-32" width="28" height="96" rx="4" fill="#1D4ED8"/>
          <rect x="2" y="-32" width="12" height="96" rx="3" fill="#1E3A8A" opacity="0.65"/>
          <rect x="-18" y="-40" width="36" height="10" rx="4" fill="#00D4E6"/>
          <rect x="-14" y="-12" width="28" height="5" fill="#FFB800"/>
          <rect x="-14" y="24" width="28" height="5" fill="#FFB800"/>
          <circle cx="0" cy="6" r="5" fill="#FFE066"/>
        </g>
        <!-- Stepped Sandstone Plaza Plinth -->
        <rect x="112" y="228" width="116" height="16" rx="5" fill="#E9C46A"/>
        <rect x="124" y="216" width="92" height="14" rx="4" fill="#F4A261"/>
        <!-- Sculpted Basalt Stele of Hammurabi with Golden Sun-God Crest -->
        <path d="M138 220 L143 102 C145 72 195 72 197 102 L202 220 Z" fill="#1E293B"/>
        <path d="M170 77 C184 77 195 86 197 102 L202 220 L170 220 Z" fill="#0F172A" opacity="0.72"/>
        <!-- Golden Shamash Solar Crest & Ring of Justice -->
        <circle cx="170" cy="110" r="19" fill="#FFB800"/>
        <circle cx="170" cy="110" r="12" fill="#FFF3B0"/>
        <circle cx="170" cy="110" r="5.5" fill="#1D4ED8"/>
        <!-- Glowing Carved Cuneiform Columns -->
        ${[140, 152, 164, 176, 188, 200].map((ly, idx) => `
          <line x1="${idx % 2 === 0 ? 150 : 154}" y1="${ly}" x2="${idx % 2 === 0 ? 190 : 186}" y2="${ly}" stroke="#FFE066" stroke-width="2.4" stroke-dasharray="10 4 6 4" opacity="0.82"/>
        `).join('')}
        <!-- Floating Golden Scales of Justice above the Stele -->
        <g transform="translate(170, 56)">
          <g class="kz-bob">
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#FFB800" stroke-width="3.5"/>
            <circle cx="0" cy="0" r="4.5" fill="#00F5D4"/>
            <path d="M-34 14 Q-26 22 -18 14 Z" fill="#FFE066"/>
            <path d="M18 14 Q26 22 34 14 Z" fill="#FFE066"/>
            <line x1="-26" y1="0" x2="-26" y2="14" stroke="#FFE066" stroke-width="1.8"/>
            <line x1="26" y1="0" x2="26" y2="14" stroke="#FFE066" stroke-width="1.8"/>
          </g>
        </g>
        ${kzBird(62, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(276, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #031 Shang Dynasty & Oracle Bones ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Multi-Tiered Kurzgesagt Chinese Imperial Palace
    case 31:
      return `
        ${kzGlow(uid, 170, 146, 92, '#FFB800', 0.28)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#7A9E7E', '#1E3A3A', 'hills', id)}
        <!-- Stepped White-Jade Palace Terrace & Imperial Crimson Staircase -->
        <rect x="64" y="224" width="212" height="22" rx="6" fill="#E2E8F0"/>
        <rect x="76" y="210" width="188" height="16" rx="5" fill="#F8FAFC"/>
        <rect x="170" y="210" width="94" height="36" rx="5" fill="#CBD5E1" opacity="0.55"/>
        <!-- Central grand staircase -->
        <path d="M150 246 L156 210 L184 210 L190 246 Z" fill="#FFB800"/>
        <line x1="154" y1="220" x2="186" y2="220" stroke="#B5172E" stroke-width="2.5"/>
        <line x1="152" y1="230" x2="188" y2="230" stroke="#B5172E" stroke-width="2.5"/>
        <line x1="150" y1="240" x2="190" y2="240" stroke="#B5172E" stroke-width="2.5"/>
        <!-- Lower Palace Hall (Crimson Wall, Lacquered Pillars & Golden Doorway) -->
        <rect x="94" y="158" width="152" height="54" rx="4" fill="#9B1B30"/>
        <rect x="170" y="158" width="76" height="54" rx="4" fill="#731222" opacity="0.55"/>
        ${[104, 126, 214, 236].map((px) => `
          <rect x="${px - 4}" y="158" width="8" height="54" rx="3" fill="#E63946"/>
          <rect x="${px - 5}" y="158" width="10" height="5" rx="2" fill="#FFB800"/>
        `).join('')}
        <!-- Grand Palace Arch Doorway -->
        <path d="M154 212 L154 176 C154 166 186 166 186 176 L186 212 Z" fill="#1E1B4B"/>
        <path d="M158 212 L158 179 C158 172 182 172 182 179 L182 212 Z" fill="#FFB800" opacity="0.28"/>
        <!-- Lower Sweeping Upturned Chinese Palace Roof (Imperial Gold & Jade Eaves) -->
        <path d="M62 162 C92 156 106 144 114 134 L226 134 C234 144 248 156 278 162 C264 168 242 166 226 164 L114 164 C98 166 76 168 62 162 Z" fill="#FFB800"/>
        <path d="M170 134 L226 134 C234 144 248 156 278 162 C264 168 242 166 226 164 L170 164 Z" fill="#D97706" opacity="0.55"/>
        <path d="M68 162 Q170 156 272 162" stroke="#00A896" stroke-width="4.5" fill="none"/>
        <!-- Upper Pagoda Pavilion Tier -->
        <rect x="122" y="102" width="96" height="34" rx="4" fill="#B5172E"/>
        <rect x="170" y="102" width="48" height="34" rx="4" fill="#7F1020" opacity="0.55"/>
        <rect x="148" y="108" width="44" height="18" rx="4" fill="#FFE066"/>
        <rect x="154" y="112" width="32" height="10" rx="2.5" fill="#E63946"/>
        <!-- Upper Sweeping Upturned Palace Roof + Golden Finial Spire -->
        <path d="M92 106 C118 100 134 86 144 74 L196 74 C206 86 222 100 248 106 C234 112 216 110 198 108 L142 108 C124 110 106 112 92 106 Z" fill="#FFB800"/>
        <path d="M170 74 L196 74 C206 86 222 100 248 106 C234 112 216 110 198 108 L170 108 Z" fill="#D97706" opacity="0.55"/>
        <path d="M98 106 Q170 100 242 106" stroke="#00F5D4" stroke-width="4" fill="none"/>
        <rect x="166" y="54" width="8" height="22" rx="4" fill="#FFE066"/>
        <circle cx="170" cy="52" r="6" fill="#FF4D79"/>
        <!-- Swaying Glowing Red & Gold Chinese Lanterns -->
        <g transform="translate(88, 165)">
          <g class="kz-sway">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#FFE066" stroke-width="2"/>
            <ellipse cx="0" cy="14" rx="7" ry="8" fill="#FF3D5A"/>
            <rect x="-4" y="6" width="8" height="2.5" rx="1" fill="#FFE066"/>
            <rect x="-4" y="21" width="8" height="2.5" rx="1" fill="#FFE066"/>
          </g>
        </g>
        <g transform="translate(252, 165)">
          <g class="kz-sway" style="animation-delay:0.5s">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#FFE066" stroke-width="2"/>
            <ellipse cx="0" cy="14" rx="7" ry="8" fill="#FF3D5A"/>
            <rect x="-4" y="6" width="8" height="2.5" rx="1" fill="#FFE066"/>
            <rect x="-4" y="21" width="8" height="2.5" rx="1" fill="#FFE066"/>
          </g>
        </g>
        ${kzBird(62, 220, 0.85, '#00E07A', '#00A878', '#FFB800', false, 'none')}
        ${kzBird(276, 220, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    // #037 Athenian Democracy ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Terracotta Ballot Urn, Pebbles & Marble Pnyx Assembly Podium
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

    // #038 Alexander & The Hellenistic World ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Lighthouse of Alexandria & Radiant Sunburst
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

    // #040 Opening of the Silk Road ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glowing Silk Ribbon Arch, Desert Oasis & Camel Caravan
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

    // #042 Invention of Paper ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Hanging Drying Paper Sheets & Bamboo Pulp Vat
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

    // #045 Fall of Western Rome ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Broken Triumphal Arch, Ivy Vines & Sunset Horizon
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

    // #047 Woodblock Printing in East Asia ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Carved Cherrywood Stamp Block & Red Vermilion Scroll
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
