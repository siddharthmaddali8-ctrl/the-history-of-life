// Dedicated Event-Specific Kurzgesagt Landmark Dioramas
// Gives iconic milestones across all eras unmistakably relevant illustrations!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=17';

export function renderLandmarkScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #004 Invention of Clothing ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Woven Tunic & Bone Needle
    case 4:
      return `
        ${kzGlow(uid, 170, 146, 86, c1, 0.26)}
        ${kzSparkles(id, c2, c3)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'hills', id)}
        <!-- Wooden loom frame -->
        <rect x="108" y="90" width="12" height="154" rx="4" fill="#8C4227"/>
        <rect x="220" y="90" width="12" height="154" rx="4" fill="#8C4227"/>
        <rect x="98" y="86" width="144" height="14" rx="5" fill="#B56E3E"/>
        <!-- Colorful woven tapestry tunic -->
        <path d="M126 100 L214 100 L214 218 L126 218 Z" fill="${c1}"/>
        <rect x="126" y="128" width="88" height="14" fill="${c2}"/>
        <rect x="126" y="162" width="88" height="14" fill="${c3}"/>
        <path d="M126 150 L144 138 L162 150 L180 138 L198 150 L214 138" stroke="#FFF3B0" stroke-width="3.5" fill="none"/>
        <!-- Bone needle & glowing thread -->
        <g transform="translate(248, 152) rotate(-32)">
          <g class="kz-bob">
            <rect x="-4" y="-36" width="8" height="72" rx="4" fill="#FFF3D1"/>
            <circle cx="0" cy="-26" r="2.6" fill="#0D1B36"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #008 First Musical Instruments ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Bone Flute & Floating Music Notes
    case 8:
      return `
        ${kzGlow(uid, 170, 142, 86, c2, 0.26)}
        ${kzSparkles(id, c2, c3)}
        ${kzTree(44, 240, 0.85, '#6B3423', '#FF85A1', '#9B5CFF', 'round')}
        ${seamlessGround(uid, c1, '#26234A', 'hills', id)}
        <!-- Tilted Paleolithic Bone Flute -->
        <g transform="translate(170, 162) rotate(-24)">
          <g class="kz-bob">
            <rect x="-82" y="-12" width="164" height="24" rx="12" fill="#FFF3D1"/>
            <rect x="-82" y="2" width="164" height="10" rx="5" fill="#E6CFA3"/>
            <circle cx="-44" cy="0" r="5" fill="#1C3564"/>
            <circle cx="-18" cy="0" r="5" fill="#1C3564"/>
            <circle cx="8" cy="0" r="5" fill="#1C3564"/>
            <circle cx="34" cy="0" r="5" fill="#1C3564"/>
            <circle cx="60" cy="0" r="5" fill="#1C3564"/>
          </g>
        </g>
        <!-- Floating glowing music notes -->
        <g class="kz-float-up" fill="${c3}">
          <circle cx="118" cy="96" r="9"/>
          <rect x="124" y="64" width="5" height="32" rx="2.5"/>
          <path d="M124 64 L146 58 L146 66 L124 72 Z"/>
        </g>
        <g class="kz-float-up" style="animation-delay:0.8s" fill="${c1}">
          <circle cx="216" cy="84" r="8"/>
          <rect x="221" y="54" width="5" height="30" rx="2.5"/>
          <path d="M221 54 L242 50 L242 58 L221 62 Z"/>
        </g>
        ${kzBird(82, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(260, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #009 Domestication of the Dog ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Geometric Kurzgesagt Wolf/Dog by Campfire
    case 9:
      return `
        ${kzGlow(uid, 170, 166, 86, '#FF6B2B', 0.25)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#7CFF6B', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Cute Geometric Kurzgesagt Dog / Loyal Wolf -->
        <g transform="translate(158, 198)">
          <g class="kz-bob">
            <!-- Wagging tail -->
            <path d="M-44 6 Q-70 -14 -56 -28 Q-42 -16 -32 0 Z" fill="#C98A54"/>
            <!-- Body & Legs -->
            <ellipse cx="-6" cy="14" rx="40" ry="22" fill="#D49A6A"/>
            <rect x="-34" y="24" width="12" height="24" rx="6" fill="#A66D3F"/>
            <rect x="16" y="24" width="12" height="24" rx="6" fill="#A66D3F"/>
            <!-- Fluffy collar -->
            <circle cx="28" cy="-4" r="22" fill="#FFF3D1"/>
            <!-- Head & pointed ears -->
            <polygon points="16,-24 22,-46 34,-26" fill="#A66D3F"/>
            <polygon points="34,-24 44,-44 48,-20" fill="#D49A6A"/>
            <circle cx="34" cy="-10" r="18" fill="#D49A6A"/>
            <!-- Snout & nose -->
            <ellipse cx="52" cy="-6" rx="12" ry="8" fill="#FFF3D1"/>
            <circle cx="62" cy="-8" r="4" fill="#0B1528"/>
            <!-- Happy eye -->
            <circle cx="40" cy="-14" r="4.2" fill="#FFFFFF"/>
            <circle cx="41.5" cy="-14" r="2" fill="#0B1528"/>
            <!-- Red collar tag -->
            <rect x="18" y="4" width="24" height="6" rx="3" fill="#FF4D79" transform="rotate(-14 30 7)"/>
          </g>
        </g>
        <!-- Small cozy campfire -->
        <path class="kz-flame" d="M248 188 C264 206 266 228 248 236 C230 228 232 206 248 188 Z" fill="#FF6B2B"/>
        <path class="kz-flame" d="M248 206 C256 218 256 230 248 234 C240 230 240 218 248 206 Z" fill="#FFE066"/>
        ${kzBird(74, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #018 Copper Smelting ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Molten Crucible & Glowing Anvil
    case 18:
      return `
        ${kzGlow(uid, 170, 152, 88, '#FF6B2B', 0.3)}
        ${kzSparkles(id, '#FFB800', '#FF4D79')}
        ${seamlessGround(uid, '#5C2D1E', '#2A1429', 'volcanic', id)}
        <!-- Tilted Molten Crucible pouring liquid metal -->
        <g transform="translate(116, 114) rotate(28)">
          <g class="kz-tilt">
            <path d="M-26 -24 L26 -24 L18 28 L-18 28 Z" fill="#4B5B78"/>
            <ellipse cx="0" cy="-24" rx="26" ry="8" fill="#FFB800"/>
          </g>
        </g>
        <!-- Pouring molten stream -->
        <path class="kz-pulse-soft" d="M138 128 Q166 154 166 196" stroke="#FFB800" stroke-width="10" stroke-linecap="round" fill="none"/>
        <path d="M138 128 Q166 154 166 196" stroke="#FFF8D6" stroke-width="4" stroke-linecap="round" fill="none"/>
        <!-- Heavy Blacksmith Anvil + Glowing Blade -->
        <path d="M116 200 L226 200 L248 190 L216 218 L224 244 L128 244 L138 218 Z" fill="#3B4E78"/>
        <rect x="134" y="192" width="76" height="10" rx="4" fill="#FF6B2B"/>
        <!-- Forge sparks -->
        <circle class="kz-float-up" cx="170" cy="182" r="4" fill="#FFF3B0"/>
        <circle class="kz-float-up" style="animation-delay:0.5s" cx="192" cy="176" r="3.5" fill="#FF6B2B"/>
        <circle class="kz-float-up" style="animation-delay:1s" cx="152" cy="174" r="3" fill="#FFB800"/>
        ${kzBird(264, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', true, 'helmet')}
      `;

    // #032 The Iron Age Begins ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Grounded Kurzgesagt Bloomery Smelting Furnace, Oak-Stump Anvil & Forged Blade
    case 32:
      return `
        ${kzGlow(uid, 170, 152, 92, '#FF6B2B', 0.3)}
        ${kzSparkles(id, '#FFE066', '#FF6B2B')}
        ${seamlessGround(uid, '#7D4230', '#2B1626', 'volcanic', id)}
        <!-- Rising chimney smoke & glowing embers from the bloomery furnace -->
        <circle class="kz-float-up" cx="118" cy="84" r="9" fill="#94A3B8" opacity="0.45"/>
        <circle class="kz-float-up" style="animation-delay:0.6s" cx="128" cy="64" r="12" fill="#CBD5E1" opacity="0.32"/>
        <circle class="kz-float-up" style="animation-delay:0.3s" cx="114" cy="96" r="3.5" fill="#FFE066"/>
        <circle class="kz-float-up" style="animation-delay:0.9s" cx="126" cy="90" r="3" fill="#FF6B2B"/>
        <!-- Domed Terracotta & Stone Iron Bloomery Furnace -->
        <g transform="translate(118, 176)">
          <!-- Chimney crown -->
          <rect x="-18" y="-76" width="36" height="12" rx="5" fill="#475569"/>
          <path d="M-46 68 C-48 10 -34 -46 -14 -68 L14 -68 C34 -46 48 10 46 68 Z" fill="#8C4A3B"/>
          <path d="M0 -68 L14 -68 C34 -46 48 10 46 68 L0 68 Z" fill="#632E24" opacity="0.62"/>
          <!-- Geometric stone courses -->
          <rect x="-32" y="-12" width="16" height="7" rx="3" fill="#A65E4E" opacity="0.7"/>
          <rect x="8" y="4" width="18" height="7" rx="3" fill="#4A2118" opacity="0.6"/>
          <rect x="-36" y="22" width="14" height="7" rx="3" fill="#A65E4E" opacity="0.65"/>
          <!-- Glowing White-Hot Arched Hearth Opening -->
          <path d="M-18 68 L-18 32 C-18 16 18 16 18 32 L18 68 Z" fill="#FF4D29"/>
          <path d="M-12 68 L-12 38 C-12 26 12 26 12 38 L12 68 Z" fill="#FFB800"/>
          <path class="kz-pulse-soft" d="M-6 68 L-6 46 C-6 38 6 38 6 46 L6 68 Z" fill="#FFF8D6"/>
        </g>
        <!-- Sturdy Oak Stump + Heavy Iron Blacksmith Anvil + Glowing Forged Iron Sword -->
        <g transform="translate(226, 208)">
          <!-- Oak stump -->
          <rect x="-22" y="4" width="44" height="34" rx="6" fill="#6B3A24"/>
          <rect x="0" y="4" width="22" height="34" rx="5" fill="#4A2516" opacity="0.65"/>
          <!-- Iron Anvil -->
          <path d="M-36 -12 L28 -12 L44 -20 L20 2 L24 10 L-24 10 L-18 0 Z" fill="#334155"/>
          <path d="M-34 -12 L28 -12 L24 -7 L-30 -7 Z" fill="#64748B"/>
          <!-- Glowing Red-Hot Forged Iron Blade on the Anvil -->
          <path d="M-24 -18 L24 -18 L34 -15 L24 -12 L-24 -12 Z" fill="#FF6B2B"/>
          <path d="M-20 -16.5 L22 -16.5 L28 -15 L22 -13.5 L-20 -13.5 Z" fill="#FFE066"/>
          <rect x="-32" y="-17.5" width="9" height="5" rx="2" fill="#1E293B"/>
          <!-- Animated Forging Hammer & Sparks -->
          <g transform="translate(2, -40)">
            <g class="kz-tilt">
              <rect x="-4" y="-6" width="8" height="32" rx="3" fill="#8C4227" transform="rotate(-24)"/>
              <rect x="-14" y="-12" width="24" height="12" rx="4" fill="#475569" transform="rotate(-24)"/>
            </g>
          </g>
          <circle class="kz-float-up" cx="-4" cy="-24" r="3.6" fill="#FFF3B0"/>
          <circle class="kz-float-up" style="animation-delay:0.45s" cx="14" cy="-28" r="3" fill="#FF6B2B"/>
        </g>
        ${kzBird(56, 220, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
        ${kzBird(286, 220, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #033 The Phoenician Alphabet ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Carved Mediterranean Letter Stele & Purple Ship
    case 33:
      return `
        ${kzGlow(uid, 170, 146, 84, '#00D4E6', 0.25)}
        ${kzSparkles(id, '#6BF0FF', '#FFB800')}
        ${kzTree(46, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        <!-- Sunlit Limestone Alphabet Stele -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <path d="M-64 88 L-64 -52 Q-64 -84 0 -84 Q64 -84 64 -52 L64 88 Z" fill="#E8D5B5"/>
            <path d="M-54 80 L-54 -48 Q-54 -72 0 -72 Q54 -72 54 -48 L54 80 Z" fill="#FFF3DC"/>
            <!-- Bold Geometric Alphabet Glyphs (Aleph, Beth, Gimel, A B C) -->
            <text x="-36" y="-22" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#FF4D79">A</text>
            <text x="-4" y="-22" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#00B4D8">B</text>
            <text x="24" y="-22" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#9B5CFF">ÃƒÅ½Ã¢â‚¬Å“</text>
            <text x="-36" y="20" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#FFB800">ÃƒÅ½Ã¢â‚¬Â</text>
            <text x="-4" y="20" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#00E07A">E</text>
            <text x="24" y="20" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#FF6B2B">ÃƒÅ½Ã‚Â©</text>
            <rect x="-38" y="42" width="76" height="8" rx="4" fill="#9B5CFF"/>
            <rect x="-26" y="58" width="52" height="6" rx="3" fill="#00B4D8"/>
          </g>
        </g>
        ${kzBird(82, 214, 0.85, '#9B5CFF', '#FF4D79', '#FFB800', false, 'glasses')}
        ${kzBird(264, 214, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #034 The First Olympic Games ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Blazing Golden Olympic Cauldron, 5 Rings & Laurel Wreath
    case 34:
      return `
        ${kzGlow(uid, 170, 128, 86, '#FFB800', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#00C875', '#1B4965', 'hills', id)}
        <!-- Five Interlocking Olympic Rings in the Sky -->
        <g transform="translate(170, 62)" fill="none" stroke-width="4.5">
          <circle cx="-38" cy="0" r="14" stroke="#3A86FF"/>
          <circle cx="0" cy="0" r="14" stroke="#EBF4FF"/>
          <circle cx="38" cy="0" r="14" stroke="#FF4D79"/>
          <circle cx="-19" cy="13" r="14" stroke="#FFB800"/>
          <circle cx="19" cy="13" r="14" stroke="#00E07A"/>
        </g>
        <!-- Blazing Olympic Torch Flame -->
        <g class="kz-flame">
          <path d="M170 92 C198 118 200 148 170 158 C140 148 142 118 170 92 Z" fill="#FF4D79"/>
          <path d="M170 108 C188 126 188 146 170 154 C152 146 152 126 170 108 Z" fill="#FFB800"/>
          <path d="M170 124 C178 134 178 146 170 150 C162 146 162 134 170 124 Z" fill="#FFF8D6"/>
        </g>
        <!-- Golden Marble Stadium Cauldron Bowl & Pedestal -->
        <path d="M132 154 L208 154 L194 182 L146 182 Z" fill="#FFB800"/>
        <rect x="128" y="150" width="84" height="8" rx="4" fill="#FFF3B0"/>
        <rect x="156" y="182" width="28" height="58" rx="3" fill="#EBF4FF"/>
        <rect x="136" y="232" width="68" height="14" rx="4" fill="#B8D4F5"/>
        <!-- Victory Birds with Laurels -->
        ${kzBird(88, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(252, 218, 0.86, '#FF4D79', '#9B5CFF', '#FFB800', true, 'laurel')}
      `;

    // #035 Invention of Coinage ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Gleaming Stack of Stamped Gold Lydian Coins
    case 35:
      return `
        ${kzGlow(uid, 170, 146, 86, '#FFB800', 0.28)}
        ${kzSparkles(id, '#FFF3B0', '#FFB800')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#D4A373', '#7D4E2D', 'desert', id)}
        <!-- Stacked Gold Coins on Left & Right -->
        <g transform="translate(106, 224)">
          ${[0, -10, -20, -30].map((dy) => `
            <ellipse cx="0" cy="${dy + 5}" rx="28" ry="9" fill="#C97E18"/>
            <ellipse cx="0" cy="${dy}" rx="28" ry="9" fill="#FFB800"/>
          `).join('')}
        </g>
        <g transform="translate(238, 224)">
          ${[0, -10, -20].map((dy) => `
            <ellipse cx="0" cy="${dy + 5}" rx="26" ry="8" fill="#8C9BB8"/>
            <ellipse cx="0" cy="${dy}" rx="26" ry="8" fill="#D8E6FF"/>
          `).join('')}
        </g>
        <!-- Hero Floating Stamped Gold Coin with Star/Owl Emblem -->
        <g transform="translate(170, 134)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="56" fill="#C97E18"/>
            <circle cx="0" cy="0" r="50" fill="#FFB800"/>
            <circle cx="0" cy="0" r="41" fill="none" stroke="#FFF3B0" stroke-width="3" stroke-dasharray="6 4"/>
            <!-- Stamped Crown / Owl Crest inside Coin -->
            <polygon points="0,-24 8,-6 26,-6 11,6 17,24 0,13 -17,24 -11,6 -26,-6 -8,-6" fill="#FFF3B0"/>
            <!-- Diagonal glossy glint -->
            <path d="M-32 -28 L-16 -38 L24 22 L8 32 Z" fill="#FFFFFF" opacity="0.22"/>
          </g>
        </g>
        ${kzBird(268, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    // #036 The Axial Age of Ideas ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Radiant Philosophy Mind, Classical Pillars & Yin-Yang Harmony
    case 36:
      return `
        ${kzGlow(uid, 170, 128, 88, '#9B5CFF', 0.28)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(44, 240, 0.85, '#6B3423', '#9B5CFF', '#5A189A', 'round')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00F5D4', '#0077B6', 'round')}
        ${seamlessGround(uid, '#5C4D7D', '#1E1A40', 'hills', id)}
        <!-- Classical Pedestal & Glowing Radiant Mind / Harmony Orb -->
        <rect x="132" y="198" width="76" height="46" rx="6" fill="#EBF4FF"/>
        <rect x="122" y="188" width="96" height="14" rx="5" fill="#B8D4F5"/>
        <g transform="translate(170, 124)">
          <g class="kz-bob">
            <!-- Outer glowing wisdom halo -->
            <circle cx="0" cy="0" r="54" fill="none" stroke="#FFE066" stroke-width="3.5" stroke-dasharray="10 7"/>
            <!-- Yin-Yang / Balanced Philosophy Medallion -->
            <circle cx="0" cy="0" r="40" fill="#182C54"/>
            <path d="M0 -40 A40 40 0 0 1 0 40 A20 20 0 0 1 0 0 A20 20 0 0 0 0 -40 Z" fill="#FFF3D1"/>
            <circle cx="0" cy="-20" r="7" fill="#182C54"/>
            <circle cx="0" cy="20" r="7" fill="#FFF3D1"/>
            <!-- Radiating idea rays -->
            <line x1="0" y1="-64" x2="0" y2="-76" stroke="#FFE066" stroke-width="4" stroke-linecap="round"/>
            <line x1="-54" y1="-34" x2="-66" y2="-42" stroke="#00F5D4" stroke-width="4" stroke-linecap="round"/>
            <line x1="54" y1="-34" x2="66" y2="-42" stroke="#FF4D79" stroke-width="4" stroke-linecap="round"/>
          </g>
        </g>
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    // #039 Unification of China & Great Wall ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Winding Great Wall over Mountains
    case 39:
      return `
        ${kzGlow(uid, 256, 72, 56, '#FFB800', 0.28)}
        <circle cx="256" cy="72" r="26" fill="#FF6B2B"/>
        ${kzMountainRange(10, 148, '#1B4332', '#2D6A4F', '#B7E4C7')}
        ${kzMountainRange(156, 156, '#1B4332', '#40916C', '#D8F3DC')}
        <!-- Snaking Great Wall Ribbon & Watchtowers -->
        <path d="M18 232 Q96 156 170 184 T324 148 L324 176 Q244 212 170 210 T18 254 Z" fill="#E8D5B5"/>
        <path d="M18 232 Q96 156 170 184 T324 148" stroke="#FFF3DC" stroke-width="6" stroke-dasharray="10 6" fill="none"/>
        <!-- Watchtowers -->
        <rect x="86" y="138" width="32" height="44" rx="3" fill="#D4A373"/>
        <polygon points="78,140 102,120 126,140" fill="#FF4D79"/>
        <rect x="234" y="124" width="34" height="48" rx="3" fill="#D4A373"/>
        <polygon points="226,126 251,106 276,126" fill="#FF4D79"/>
        ${seamlessGround(uid, '#00C875', '#1B4332', 'hills', id)}
        ${kzBird(168, 218, 0.85, '#FF4D79', '#FFB800', '#FFE066', false, 'helmet')}
      `;

    // #044 Zero & Place-Value Math ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Radiant Golden Zero & Floating Numerals
    case 44:
      return `
        ${kzGlow(uid, 170, 134, 88, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', id)}
        <g transform="translate(170, 136)">
          <g class="kz-bob">
            <!-- Giant Radiant Golden Zero -->
            <ellipse cx="0" cy="0" rx="46" ry="60" fill="none" stroke="#FFB800" stroke-width="18"/>
            <ellipse cx="0" cy="0" rx="46" ry="60" fill="none" stroke="#FFF3B0" stroke-width="5"/>
            <!-- Orbiting Numerals -->
            <text x="-88" y="-26" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#00F5D4">1</text>
            <text x="72" y="-32" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#FF4D79">2</text>
            <text x="-94" y="34" font-family="Fredoka, sans-serif" font-size="26" font-weight="700" fill="#9B5CFF">5</text>
            <text x="76" y="38" font-family="Fredoka, sans-serif" font-size="28" font-weight="700" fill="#7CFF6B">9</text>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #049 Invention of Gunpowder ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Vibrant Fireworks Bursting Over Pagoda
    case 49:
      return `
        ${kzGlow(uid, 120, 88, 66, '#FF4D79', 0.3)}
        ${kzGlow(uid, 232, 76, 62, '#FFB800', 0.3)}
        <!-- Firework Burst 1 -->
        <g transform="translate(120, 88)">
          <g class="kz-pulse-soft">
            ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `
              <line x1="0" y1="0" x2="${Math.round(Math.cos((a * Math.PI) / 180) * 42)}" y2="${Math.round(Math.sin((a * Math.PI) / 180) * 42)}" stroke="${a % 60 === 0 ? '#FF4D79' : '#FFE066'}" stroke-width="3.5" stroke-linecap="round"/>
            `).join('')}
            <circle cx="0" cy="0" r="8" fill="#FFFFFF"/>
          </g>
        </g>
        <!-- Firework Burst 2 -->
        <g transform="translate(232, 76)">
          <g class="kz-pulse-soft" style="animation-delay:0.8s">
            ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `
              <line x1="0" y1="0" x2="${Math.round(Math.cos((a * Math.PI) / 180) * 34)}" y2="${Math.round(Math.sin((a * Math.PI) / 180) * 34)}" stroke="${a % 90 === 0 ? '#00F5D4' : '#FFB800'}" stroke-width="3.5" stroke-linecap="round"/>
            `).join('')}
            <circle cx="0" cy="0" r="7" fill="#FFFFFF"/>
          </g>
        </g>
        <!-- Pagoda Silhouette -->
        <rect x="136" y="184" width="68" height="58" fill="#3B4E78"/>
        <polygon points="118,186 170,162 222,186" fill="#FF4D79"/>
        <rect x="148" y="150" width="44" height="24" fill="#4E6699"/>
        <polygon points="130,154 170,132 210,154" fill="#FFB800"/>
        ${seamlessGround(uid, '#5C4D7D', '#1E1A40', 'hills', id)}
        ${kzBird(74, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'none')}
      `;

    // #056 Mechanical Escapement Clocks ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Ornate Astronomical Clock & Interlocking Gears
    case 56:
      return `
        ${kzGlow(uid, 170, 134, 86, '#FFB800', 0.26)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Spinning Brass Gears Behind Clock -->
        <g transform="translate(106, 152)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#FFB800" stroke-width="10" stroke-dasharray="10 7"/>
            <circle cx="0" cy="0" r="18" fill="#C97E18"/>
          </g>
        </g>
        <g transform="translate(234, 158)">
          <g class="kz-spin-slow" style="animation-direction:reverse">
            <circle cx="0" cy="0" r="28" fill="none" stroke="#00D4E6" stroke-width="9" stroke-dasharray="9 6"/>
            <circle cx="0" cy="0" r="14" fill="#0077B6"/>
          </g>
        </g>
        <!-- Grand Clock Face -->
        <circle cx="170" cy="134" r="56" fill="#182C54" stroke="#FFB800" stroke-width="8"/>
        <circle cx="170" cy="134" r="44" fill="#FFF8E7"/>
        <line x1="170" y1="134" x2="170" y2="100" stroke="#182C54" stroke-width="6" stroke-linecap="round"/>
        <line x1="170" y1="134" x2="196" y2="146" stroke="#FF4D79" stroke-width="5" stroke-linecap="round"/>
        <circle cx="170" cy="134" r="6" fill="#FFB800"/>
        ${kzBird(264, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #064 Copernicus Moves the Earth ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Heliocentric Solar System
    case 64:
      return `
        ${kzGlow(uid, 170, 132, 92, '#FFB800', 0.32)}
        ${kzSparkles(id, '#6BF0FF', '#FFE066')}
        ${seamlessGround(uid, '#1B4965', '#0D2647', 'cosmic', id)}
        <!-- Concentric Planetary Orbits around Radiant Sun -->
        <g transform="translate(170, 132)">
          <circle cx="0" cy="0" r="82" fill="none" stroke="#6BF0FF" stroke-width="2" stroke-dasharray="6 6" opacity="0.65"/>
          <circle cx="0" cy="0" r="56" fill="none" stroke="#FFB800" stroke-width="2.5" opacity="0.7"/>
          <circle cx="0" cy="0" r="34" fill="none" stroke="#FF85A1" stroke-width="2" opacity="0.65"/>
          <!-- Blazing Sun at Center -->
          <circle cx="0" cy="0" r="24" fill="#FFB800"/>
          <circle cx="0" cy="0" r="16" fill="#FFF3B0"/>
          <!-- Orbiting Earth & Planets -->
          <g class="kz-spin-slow">
            <circle cx="56" cy="0" r="11" fill="#3A86FF"/>
            <circle cx="54" cy="-2" r="5" fill="#00E07A"/>
            <circle cx="-34" cy="0" r="7" fill="#FF6B2B"/>
            <circle cx="0" cy="-82" r="10" fill="#FF4D79"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #068 Newton's Laws & Gravity ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Apple Tree + Rainbow Optical Prism
    case 68:
      return `
        ${kzGlow(uid, 170, 134, 84, '#00D4E6', 0.25)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${kzTree(92, 240, 1.15, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Falling Red Apple -->
        <g transform="translate(116, 178)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="14" fill="#FF3D68"/>
            <path d="M0 -14 Q6 -24 12 -18" stroke="#7CFF6B" stroke-width="4" stroke-linecap="round" fill="none"/>
          </g>
        </g>
        <!-- Newton's Glass Prism Splitting White Light into a Rainbow -->
        <line x1="142" y1="138" x2="196" y2="124" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
        <polygon points="184,158 214,96 244,158" fill="rgba(184,238,255,0.34)" stroke="#B8EEFF" stroke-width="3.5"/>
        <line x1="230" y1="120" x2="306" y2="96" stroke="#FF4D79" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="232" y1="128" x2="308" y2="114" stroke="#FFB800" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="234" y1="136" x2="308" y2="132" stroke="#00E07A" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="236" y1="144" x2="306" y2="150" stroke="#3A86FF" stroke-width="4.5" stroke-linecap="round"/>
        ${kzBird(164, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #072 First Human Flight ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Colorful Montgolfier Hot Air Balloon
    case 72:
      return `
        ${kzGlow(uid, 170, 114, 86, '#FFB800', 0.26)}
        ${kzCloud(72, 108, 0.95, '#FFFFFF', 0.26)}
        ${kzCloud(268, 86, 0.9, '#6BF0FF', 0.24)}
        ${seamlessGround(uid, '#00C875', '#0D5C54', 'hills', id)}
        <!-- Floating Striped Hot Air Balloon -->
        <g transform="translate(170, 120)">
          <g class="kz-bob">
            <path d="M0 -72 C48 -72 62 -22 36 24 L20 44 L-20 44 L-36 24 C-62 -22 -48 -72 0 -72 Z" fill="#FF4D79"/>
            <path d="M0 -72 C24 -72 30 -22 14 44 L-14 44 C-30 -22 -24 -72 0 -72 Z" fill="#FFB800"/>
            <path d="M0 -72 C10 -72 12 -22 5 44 L-5 44 C-12 -22 -10 -72 0 -72 Z" fill="#00F5D4"/>
            <!-- Basket & ropes -->
            <line x1="-14" y1="44" x2="-12" y2="64" stroke="#E8D5B5" stroke-width="2.5"/>
            <line x1="14" y1="44" x2="12" y2="64" stroke="#E8D5B5" stroke-width="2.5"/>
            <rect x="-18" y="64" width="36" height="24" rx="5" fill="#A65332"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #083 Periodic Table of Elements ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glowing Floating Element Tiles
    case 83:
      return `
        ${kzGlow(uid, 170, 134, 86, '#00F5D4', 0.26)}
        ${kzSparkles(id, '#00F5D4', '#FFB800')}
        ${seamlessGround(uid, '#2A467D', '#101E3D', 'cosmic', id)}
        <g transform="translate(170, 138)">
          <g class="kz-bob">
            ${[
              [-86, -48, 'H', '1', '#FF4D79'],
              [-28, -48, 'C', '6', '#00F5D4'],
              [30, -48, 'O', '8', '#3A86FF'],
              [-58, 12, 'Fe', '26', '#FFB800'],
              [0, 12, 'Au', '79', '#FFE066'],
              [58, 12, 'U', '92', '#7CFF6B']
            ].map(([x, y, sym, num, col]) => `
              <rect x="${x - 24}" y="${y - 24}" width="48" height="48" rx="9" fill="#132649" stroke="${col}" stroke-width="3.5"/>
              <text x="${x - 16}" y="${y - 9}" font-family="Nunito, sans-serif" font-size="10" font-weight="800" fill="${col}">${num}</text>
              <text x="${x}" y="${y + 13}" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">${sym}</text>
            `).join('')}
          </g>
        </g>
        ${kzBird(274, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #087 Einstein's Relativity & E = mcÃƒâ€šÃ‚Â² ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Warped Spacetime Grid + Glowing Formula
    case 87:
      return `
        ${kzGlow(uid, 170, 134, 88, '#9B5CFF', 0.3)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${seamlessGround(uid, '#3A86FF', '#132649', 'cosmic', id)}
        <!-- Warped Gravity Grid -->
        <g stroke="#00F5D4" stroke-width="2" fill="none" opacity="0.55">
          <path d="M36 172 Q170 236 304 172"/>
          <path d="M56 154 Q170 212 284 154"/>
          <path d="M76 138 Q170 186 264 138"/>
          <line x1="90" y1="142" x2="128" y2="212"/>
          <line x1="250" y1="142" x2="212" y2="212"/>
        </g>
        <!-- Heavy Gravity Sphere & Bold E = mcÃƒâ€šÃ‚Â² -->
        <g transform="translate(170, 118)">
          <g class="kz-bob">
            <circle cx="0" cy="36" r="24" fill="#FFB800"/>
            <text x="0" y="-12" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="38" font-weight="700" fill="#FFFFFF">E = mcÃƒâ€šÃ‚Â²</text>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'glasses')}
      `;

    // #099 Apollo 11 Moon Landing ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Golden Lunar Module + Flag + Blue Earthrise
    case 99:
      return `
        ${kzGlow(uid, 260, 68, 56, '#3A86FF', 0.32)}
        ${kzSparkles(id, '#FFFFFF', '#6BF0FF')}
        <!-- Blue Marble Earthrise in Deep Space -->
        <g transform="translate(260, 68)">
          <circle cx="0" cy="0" r="28" fill="#2176FF"/>
          <path d="M-16 -8 Q-4 -20 10 -6 Q14 8 -6 16 Z" fill="#00E07A"/>
        </g>
        <!-- Cratered Lunar Surface (tapered seamlessly to baseline) -->
        <path d="M0 260 C56 218 118 214 176 226 C236 238 288 220 340 260 Z" fill="#9BB3DE" opacity="0.92"/>
        <ellipse cx="96" cy="242" rx="22" ry="6" fill="#6F86B3"/>
        <ellipse cx="256" cy="244" rx="18" ry="5" fill="#6F86B3"/>
        <!-- Golden Apollo Lunar Lander Module -->
        <g transform="translate(154, 174)">
          <line x1="-26" y1="24" x2="-48" y2="54" stroke="#EBF4FF" stroke-width="4" stroke-linecap="round"/>
          <line x1="26" y1="24" x2="48" y2="54" stroke="#EBF4FF" stroke-width="4" stroke-linecap="round"/>
          <rect x="-32" y="-4" width="64" height="32" rx="6" fill="#FFB800"/>
          <polygon points="-24,-4 24,-4 18,-36 -18,-36" fill="#D8E6FF"/>
          <rect x="-12" y="-26" width="24" height="12" rx="3" fill="#0D1B36"/>
        </g>
        <!-- Planted Flag -->
        <line x1="226" y1="168" x2="226" y2="232" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="226" y="170" width="38" height="22" rx="3" fill="#FF4D79"/>
        <rect x="226" y="170" width="16" height="12" fill="#3A86FF"/>
        ${kzBird(86, 206, 0.88, '#FFFFFF', '#B8EEFF', '#FFB800', false, 'astronaut')}
      `;

    // #107 mRNA Vaccines & James Webb Space Telescope ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â 18-Hexagon Golden JWST Mirror!
    case 107:
      return `
        ${kzGlow(uid, 170, 126, 92, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#7209B7', '#132649', 'cosmic', id)}
        <!-- Layered Silver Sunshield -->
        <polygon points="82,208 170,180 258,208 170,232" fill="#9BB3DE"/>
        <polygon points="94,204 170,182 246,204 170,224" fill="#F15BB5" opacity="0.65"/>
        <!-- Iconic Golden Hexagonal JWST Primary Mirror Array -->
        <g transform="translate(170, 126)">
          <g class="kz-bob">
            ${[
              [0, -34], [-30, -17], [30, -17],
              [-30, 17], [30, 17], [0, 34]
            ].map(([hx, hy]) => `
              <polygon points="${hx},${hy - 16} ${hx + 14},${hy - 8} ${hx + 14},${hy + 8} ${hx},${hy + 16} ${hx - 14},${hy + 8} ${hx - 14},${hy - 8}" fill="#FFB800" stroke="#FFF3B0" stroke-width="2.5"/>
            `).join('')}
            <circle cx="0" cy="0" r="10" fill="#182C54" stroke="#FFE066" stroke-width="3"/>
          </g>
        </g>
        <!-- Glowing mRNA Lipid Nanoparticle floating left -->
        <g transform="translate(74, 128)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="24" fill="#00F5D4" opacity="0.28" stroke="#00F5D4" stroke-width="3"/>
            <path d="M-12 0 Q-4 -10 4 0 T14 0" stroke="#FF4D79" stroke-width="4" stroke-linecap="round" fill="none"/>
          </g>
        </g>
        ${kzBird(268, 214, 0.85, '#00F5D4', '#3A86FF', '#FFB800', true, 'astronaut')}
      `;

    default:
      return null;
  }
}
