// Authentic Historical Monument Dioramas in Kurzgesagt Flat-Vector Style
// Every monument resembles its actual archaeological/architectural landmark!
import {
  kzBird,
  kzCloud,
  kzGlow,
  kzMountainRange,
  kzSparkles,
  kzTree,
  seamlessGround
} from './helpers.js?v=18';

export function renderMonumentScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #013 GÃƒÆ’Ã‚Â¶bekli Tepe Megaliths ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Iconic T-Shaped Carved Limestone Pillars in Stone Ring
    case 13:
      return `
        ${kzGlow(uid, 170, 148, 88, '#FFB800', 0.25)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzMountainRange(12, 168, '#2B224C', '#3F3069', '#FFD1A9')}
        <!-- Sunken circular dry-stone enclosure wall (tapered seamlessly to baseline) -->
        <path d="M30 260 C72 220 124 208 170 210 C216 212 268 220 310 260 Z" fill="#6E5A54" opacity="0.88"/>
        <path d="M58 252 Q170 216 282 252" stroke="#8C756D" stroke-width="2.5" fill="none" opacity="0.55"/>
        <!-- Outer smaller T-pillars with cel-shaded right sides -->
        <g>
          <rect x="74" y="168" width="16" height="72" rx="2" fill="#C9A882"/>
          <rect x="83" y="168" width="7" height="72" rx="1" fill="#A68663"/>
          <rect x="64" y="156" width="36" height="16" rx="3" fill="#DEC29E"/>
          <rect x="84" y="156" width="16" height="16" rx="2" fill="#BFA17C"/>
          <rect x="250" y="168" width="16" height="72" rx="2" fill="#C9A882"/>
          <rect x="259" y="168" width="7" height="72" rx="1" fill="#A68663"/>
          <rect x="240" y="156" width="36" height="16" rx="3" fill="#DEC29E"/>
          <rect x="260" y="156" width="16" height="16" rx="2" fill="#BFA17C"/>
        </g>
        <!-- Twin Monumental Central T-Shaped Monoliths (Enclosure D) with Kurzgesagt directional shading -->
        <g>
          <rect x="128" y="122" width="24" height="122" rx="3" fill="#D9B991"/>
          <rect x="142" y="122" width="10" height="122" rx="2" fill="#B39168"/>
          <rect x="128" y="124" width="24" height="6" fill="#7D5E3C" opacity="0.4"/>
          <rect x="112" y="98" width="56" height="28" rx="5" fill="#F0D8B8"/>
          <rect x="144" y="98" width="24" height="28" rx="4" fill="#D4B58D"/>
          <line x1="115" y1="101" x2="165" y2="101" stroke="#FFF6E5" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          <!-- Relief carving band -->
          <rect x="131" y="156" width="18" height="6" rx="2" fill="#8C5332"/>
          <rect x="133" y="170" width="14" height="3.5" rx="1.5" fill="#A66D48" opacity="0.7"/>
          <circle cx="140" cy="142" r="4" fill="#FF6B2B"/>
        </g>
        <g>
          <rect x="188" y="122" width="24" height="122" rx="3" fill="#D9B991"/>
          <rect x="202" y="122" width="10" height="122" rx="2" fill="#B39168"/>
          <rect x="188" y="124" width="24" height="6" fill="#7D5E3C" opacity="0.4"/>
          <rect x="172" y="98" width="56" height="28" rx="5" fill="#F0D8B8"/>
          <rect x="204" y="98" width="24" height="28" rx="4" fill="#D4B58D"/>
          <line x1="175" y1="101" x2="225" y2="101" stroke="#FFF6E5" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          <rect x="191" y="156" width="18" height="6" rx="2" fill="#8C5332"/>
          <rect x="193" y="170" width="14" height="3.5" rx="1.5" fill="#A66D48" opacity="0.7"/>
          <circle cx="200" cy="142" r="4" fill="#00E07A"/>
        </g>
        ${seamlessGround(uid, '#B5835A', '#5C3D2E', 'desert', id)}
        ${kzBird(88, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none', 'hoopoe')}
        ${kzBird(254, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'spiky')}
      `;

    // #014 Walled Town of Jericho ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Iconic Round Stone Tower of Jericho + Crenellated Stone Wall + Oasis
    case 14:
      return `
        ${kzGlow(uid, 256, 74, 58, '#FFB800', 0.3)}
        <circle cx="256" cy="74" r="24" fill="#FFB800"/>
        ${kzCloud(84, 66, 0.85, '#FFE066', 0.18)}
        <!-- Distant Judean desert hills (tapered seamlessly to baseline) -->
        <path d="M10 260 C56 202 118 192 178 214 C236 234 282 198 332 260 Z" fill="#5A3E36" opacity="0.72"/>
        <!-- Iconic Round Tapered Stone Tower of Jericho (8.5m tall Neolithic watchtower!) -->
        <polygon points="122,244 134,106 206,106 218,244" fill="#B89B7A"/>
        <polygon points="170,106 206,106 218,244 170,244" fill="#9A7E60"/>
        <!-- Horizontal stone masonry rings on the round tower -->
        <line x1="132" y1="134" x2="208" y2="134" stroke="#7D6248" stroke-width="2.5" opacity="0.5"/>
        <line x1="129" y1="164" x2="211" y2="164" stroke="#7D6248" stroke-width="2.5" opacity="0.5"/>
        <line x1="126" y1="194" x2="214" y2="194" stroke="#7D6248" stroke-width="2.5" opacity="0.5"/>
        <!-- Tower battlement crown & narrow stair slit -->
        <rect x="128" y="96" width="84" height="14" rx="3" fill="#D4B896"/>
        <rect x="163" y="138" width="14" height="28" rx="7" fill="#2A1D1A"/>
        <rect x="158" y="206" width="24" height="38" rx="12" fill="#2A1D1A"/>
        <!-- Massive Stone Defensive Perimeter Wall flanking both sides with cel-shaded masonry courses & parapet bevels -->
        <rect x="34" y="178" width="94" height="68" rx="4" fill="#A6896A"/>
        <rect x="34" y="178" width="94" height="6" rx="2" fill="#E3C7A3" opacity="0.65"/>
        <rect x="34" y="226" width="94" height="20" fill="#6E553D" opacity="0.45"/>
        <rect x="212" y="178" width="94" height="68" rx="4" fill="#8C7154"/>
        <rect x="212" y="178" width="94" height="6" rx="2" fill="#C9AD8D" opacity="0.55"/>
        <rect x="212" y="226" width="94" height="20" fill="#543F2C" opacity="0.5"/>
        <g stroke="#6E543D" stroke-width="1.5" stroke-linecap="round" opacity="0.4">
          <line x1="42" y1="198" x2="118" y2="198"/>
          <line x1="46" y1="214" x2="114" y2="214"/>
          <line x1="220" y1="198" x2="296" y2="198"/>
          <line x1="224" y1="214" x2="292" y2="214"/>
        </g>
        <!-- Stone battlements with sunlit top caps & shadow flanks -->
        ${[40, 64, 88, 110, 218, 242, 266, 288].map((bx) => `
          <rect x="${bx}" y="166" width="16" height="14" rx="3" fill="#C9AD8D"/>
          <rect x="${bx + 10}" y="166" width="6" height="14" rx="2" fill="#8C7154" opacity="0.55"/>
          <rect x="${bx + 1}" y="166" width="14" height="3" rx="1.5" fill="#FFF1D6" opacity="0.6"/>
        `).join('')}
        <!-- Desert Oasis Spring & Palms -->
        ${kzTree(46, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#D9A760', '#8C5E3C', 'desert', id)}
        <!-- Shimmering Jericho spring water pool with concentric ripples -->
        <ellipse cx="170" cy="252" rx="52" ry="7" fill="#0096C7" opacity="0.88"/>
        <ellipse cx="168" cy="251" rx="34" ry="4.4" fill="#48CAE4" opacity="0.9"/>
        <ellipse cx="162" cy="250" rx="14" ry="1.8" fill="#FFF7DC" opacity="0.72"/>
        ${kzBird(94, 216, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'helmet', 'pigeon')}
        ${kzBird(248, 216, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none', 'parrot')}
      `;

    // #015 ÃƒÆ’Ã¢â‚¬Â¡atalhÃƒÆ’Ã‚Â¶yÃƒÆ’Ã‚Â¼k Rooftop City ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Tightly Packed Stepped Mudbrick Houses + Rooftop Hatches & Ladders!
    case 15:
      return `
        ${kzGlow(uid, 170, 140, 88, '#FF8C42', 0.24)}
        ${kzCloud(260, 62, 0.85, '#FFE066', 0.2)}
        <!-- Rising cozy hearth smoke puffs from rooftop openings -->
        <g class="kz-float-up" opacity="0.65" fill="#EBF4FF">
          <circle cx="112" cy="112" r="8"/>
          <circle cx="122" cy="96" r="11"/>
          <circle cx="218" cy="100" r="9"/>
          <circle cx="228" cy="84" r="12"/>
        </g>
        <!-- Back Tier Mudbrick Rooftop Houses (honeycomb stepped cluster with cel-shading!) -->
        <rect x="74" y="130" width="76" height="114" rx="3" fill="#B56E45"/>
        <rect x="122" y="130" width="28" height="114" rx="2" fill="#8C4F2F"/>
        <rect x="70" y="124" width="84" height="9" rx="2" fill="#E3A476"/>
        <line x1="73" y1="126" x2="151" y2="126" stroke="#FFE0B5" stroke-width="1.6" opacity="0.75"/>
        <rect x="184" y="118" width="82" height="126" rx="3" fill="#C47B4E"/>
        <rect x="234" y="118" width="32" height="126" rx="2" fill="#995935"/>
        <rect x="180" y="112" width="90" height="9" rx="2" fill="#F0BA8E"/>
        <line x1="183" y1="114" x2="267" y2="114" stroke="#FFE8C2" stroke-width="1.6" opacity="0.75"/>
        <!-- Front Overlapping Honeycomb Adobe Houses (no streets! with eaves shadows & brick textures) -->
        <rect x="44" y="176" width="88" height="72" rx="3" fill="#D48C5E"/>
        <rect x="104" y="176" width="28" height="72" rx="2" fill="#AD6A42"/>
        <rect x="44" y="178" width="88" height="5" fill="#6B381E" opacity="0.35"/>
        <rect x="40" y="170" width="96" height="9" rx="2" fill="#F2C299"/>
        <rect x="128" y="156" width="96" height="92" rx="3" fill="#C97E50"/>
        <rect x="194" y="156" width="30" height="92" rx="2" fill="#9E5B36"/>
        <rect x="128" y="158" width="96" height="5" fill="#6B381E" opacity="0.35"/>
        <rect x="124" y="150" width="104" height="9" rx="2" fill="#F0B88A"/>
        <rect x="220" y="178" width="78" height="70" rx="3" fill="#B56A40"/>
        <rect x="272" y="178" width="26" height="70" rx="2" fill="#8C4B2A"/>
        <rect x="220" y="180" width="78" height="5" fill="#5C2D18" opacity="0.35"/>
        <rect x="216" y="172" width="86" height="9" rx="2" fill="#E3A578"/>
        <!-- Subtle mudbrick horizontal texture courses -->
        <g stroke="#7A3E22" stroke-width="1.6" stroke-linecap="round" opacity="0.35">
          <line x1="56" y1="198" x2="88" y2="198"/>
          <line x1="72" y1="214" x2="102" y2="214"/>
          <line x1="142" y1="184" x2="184" y2="184"/>
          <line x1="234" y1="204" x2="264" y2="204"/>
        </g>
        <!-- Dark Rooftop Entry Hatches -->
        <rect x="156" y="152" width="24" height="8" rx="2" fill="#2A1814"/>
        <rect x="206" y="114" width="24" height="8" rx="2" fill="#2A1814"/>
        <!-- Iconic Wooden Ladders Climbing Onto the Rooftops! -->
        <g stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round">
          <!-- Ladder 1 -->
          <line x1="160" y1="130" x2="148" y2="182"/>
          <line x1="172" y1="130" x2="160" y2="182"/>
          <line x1="158" y1="142" x2="170" y2="142"/>
          <line x1="155" y1="154" x2="167" y2="154"/>
          <line x1="152" y1="166" x2="164" y2="166"/>
          <!-- Ladder 2 -->
          <line x1="224" y1="92" x2="236" y2="146"/>
          <line x1="236" y1="92" x2="248" y2="146"/>
          <line x1="226" y1="106" x2="238" y2="106"/>
          <line x1="229" y1="120" x2="241" y2="120"/>
          <line x1="232" y1="134" x2="244" y2="134"/>
        </g>
        <!-- Painted ochre bull-horn mural on front mudbrick wall -->
        <path d="M160 206 Q176 222 192 206" stroke="#FF4D79" stroke-width="4" stroke-linecap="round" fill="none"/>
        <circle cx="176" cy="214" r="5" fill="#FFE066"/>
        ${seamlessGround(uid, '#B56E3E', '#5C2D1E', 'desert', id)}
        <!-- Birds perched right on the mudbrick rooftops! -->
        ${kzBird(88, 152, 0.78, '#00E07A', '#009E60', '#FFB800', false, 'none', 'chick')}
        ${kzBird(264, 154, 0.8, '#3A86FF', '#7CFF6B', '#FFB800', true, 'none', 'peacock')}
      `;

    // #021 Rise of Uruk ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Stepped Mesopotamian Ziggurat & White Temple of Anu
    case 21:
      return `
        ${kzGlow(uid, 170, 128, 90, '#FFB800', 0.28)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(42, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        <!-- Massive Stepped Mudbrick Ziggurat of Uruk with split-lit cel-shading & vertical buttress niches -->
        <polygon points="56,246 72,196 268,196 284,246" fill="#B56E3E"/>
        <polygon points="170,196 268,196 284,246 170,246" fill="#8C4E28"/>
        <polygon points="84,196 98,154 242,154 256,196" fill="#CC844E"/>
        <polygon points="170,154 242,154 256,196 170,196" fill="#A16032"/>
        <polygon points="112,154 124,120 216,120 228,154" fill="#E39E64"/>
        <polygon points="170,120 216,120 228,154 170,154" fill="#B8743E"/>
        <line x1="74" y1="197" x2="266" y2="197" stroke="#FFE0B5" stroke-width="2" opacity="0.5"/>
        <line x1="100" y1="155" x2="240" y2="155" stroke="#FFE0B5" stroke-width="2" opacity="0.55"/>
        <line x1="126" y1="121" x2="214" y2="121" stroke="#FFF3D1" stroke-width="2" opacity="0.65"/>
        <!-- White Temple of Anu on the summit -->
        <rect x="136" y="84" width="68" height="36" rx="3" fill="#FFF8E7"/>
        <rect x="130" y="78" width="80" height="8" rx="2" fill="#00D4E6"/>
        <rect x="162" y="96" width="16" height="24" rx="2" fill="#2A1D1A"/>
        <!-- Monumental Central Staircase Ramp -->
        <polygon points="150,246 160,120 180,120 190,246" fill="#F0C28A"/>
        <polygon points="154,246 163,120 177,120 186,246" fill="#D99B58"/>
        ${seamlessGround(uid, '#D9A760', '#7D4E2D', 'desert', id)}
        ${kzBird(94, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown', 'crane')}
        ${kzBird(250, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none', 'fantail')}
      `;

    // #025 Stonehenge & Megalithic Skies ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Iconic Curved Ring of Sarsen Trilithons
    case 25:
      return `
        ${kzGlow(uid, 170, 96, 86, '#FFB800', 0.34)}
        <circle cx="170" cy="84" r="28" fill="#FFB800"/>
        <circle cx="170" cy="84" r="19" fill="#FFF3B0" opacity="0.7"/>
        <!-- Solstice Sunbeam through the center trilithon -->
        <polygon class="kz-pulse-soft" points="170,84 126,244 214,244" fill="#FFE066" opacity="0.2"/>
        ${kzTree(38, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(302, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        <!-- Outer Stonehenge Sarsen Circle -->
        <g fill="#5B6E8C">
          <rect x="64" y="154" width="20" height="90" rx="4"/>
          <rect x="96" y="148" width="20" height="96" rx="4"/>
          <rect x="58" y="138" width="64" height="16" rx="5" fill="#7D94B8"/>
          <rect x="224" y="148" width="20" height="96" rx="4"/>
          <rect x="256" y="154" width="20" height="90" rx="4"/>
          <rect x="218" y="138" width="64" height="16" rx="5" fill="#7D94B8"/>
        </g>
        <!-- Grand Central Trilithon Arch -->
        <rect x="130" y="124" width="24" height="120" rx="5" fill="#7D94B8"/>
        <rect x="186" y="124" width="24" height="120" rx="5" fill="#7D94B8"/>
        <rect x="120" y="106" width="100" height="22" rx="6" fill="#A3B9DB"/>
        <!-- Fallen heel stone in foreground -->
        <rect x="196" y="226" width="44" height="16" rx="6" fill="#6F84A6" transform="rotate(-12 218 234)"/>
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        ${kzBird(116, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none', 'owl')}
        ${kzBird(248, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none', 'cardinal')}
      `;

    // #026 Indus Valley Planned Cities (Mohenjo-daro) ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Baked-Brick Great Bath & Terraced Grid Houses
    case 26:
      return `
        ${kzGlow(uid, 256, 72, 56, '#FFB800', 0.28)}
        <circle cx="256" cy="72" r="22" fill="#FFB800"/>
        <!-- Baked-brick Mohenjo-daro Citadel & Stupa Mound -->
        <rect x="46" y="148" width="70" height="96" rx="3" fill="#B85D3B"/>
        <rect x="224" y="144" width="70" height="100" rx="3" fill="#A64E2E"/>
        <rect x="60" y="168" width="18" height="22" rx="2" fill="#3B1D14"/>
        <rect x="86" y="168" width="18" height="22" rx="2" fill="#3B1D14"/>
        <rect x="238" y="164" width="18" height="22" rx="2" fill="#3B1D14"/>
        <rect x="264" y="164" width="18" height="22" rx="2" fill="#3B1D14"/>
        <!-- Terraced Brick Courtyard of the Great Bath -->
        <rect x="102" y="176" width="136" height="68" rx="4" fill="#D4744A"/>
        <!-- Shimmering Turquoise Great Bath Water Basin with Brick Steps -->
        <rect x="118" y="192" width="104" height="36" rx="5" fill="#00D4E6"/>
        <rect x="118" y="192" width="104" height="10" rx="3" fill="#6BF0FF" opacity="0.6"/>
        <!-- Brick drainage arches -->
        <rect x="158" y="232" width="24" height="14" rx="7" fill="#2A1410"/>
        ${kzTree(36, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#C97A4B', '#6B3423', 'desert', id)}
        ${kzBird(88, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none', 'peacock')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'flapping')}
      `;

    // #027 The Great Pyramid of Giza ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â 3 Giza Pyramids + The Great Sphinx!
    case 27:
      return `
        ${kzGlow(uid, 256, 70, 62, '#FFB800', 0.34)}
        <circle cx="256" cy="70" r="28" fill="#FFB800"/>
        <circle cx="256" cy="70" r="19" fill="#FFF3B0" opacity="0.65"/>
        <!-- Menkaure & Khafre Background Pyramids -->
        <polygon points="18,244 76,154 134,244" fill="#C98A32"/>
        <polygon points="76,154 134,244 92,244" fill="#9E651E"/>
        <!-- The Great Pyramid of Khufu with Golden Capstone -->
        <polygon points="82,246 184,74 286,246" fill="#FFB800"/>
        <polygon points="184,74 286,246 214,246" fill="#D48C1C"/>
        <polygon points="166,104 184,74 202,104" fill="#FFF3B0"/>
        <!-- The Great Sphinx Silhouette in Foreground -->
        <g transform="translate(114, 218)">
          <rect x="-34" y="2" width="66" height="22" rx="6" fill="#E3A84B"/>
          <rect x="22" y="14" width="28" height="10" rx="5" fill="#F0BE6E"/>
          <!-- Nemes royal headdress & Sphinx head -->
          <polygon points="6,-20 26,-20 34,8 0,8" fill="#D48C1C"/>
          <circle cx="18" cy="-8" r="11" fill="#F0BE6E"/>
          <rect x="8" y="-12" width="20" height="3" fill="#00D4E6"/>
        </g>
        ${kzTree(296, 242, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#B87333', 'desert', id)}
        ${kzBird(248, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'crown', 'hoopoe')}
      `;

    // #041 Rise of the Roman Empire ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â The Iconic Roman Colosseum!
    case 41:
      return `
        ${kzGlow(uid, 170, 140, 90, '#FF4D79', 0.25)}
        ${kzCloud(84, 62, 0.85, '#FFE066', 0.2)}
        ${kzTree(40, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(300, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        <!-- Multi-Tiered Travertine Roman Colosseum with Iconic Broken Outer Wall -->
        <path d="M68 244 L68 118 Q134 102 204 114 L204 146 L272 146 L272 244 Z" fill="#E8CFA8"/>
        <path d="M196 146 L272 146 L272 244 L196 244 Z" fill="#CCA87A"/>
        <!-- 3 Rows of Iconic Roman Arches -->
        ${[0, 1, 2].map((row) => {
          const y = 132 + row * 36;
          const cols = row === 0 ? [82, 108, 134, 160, 180] : [82, 108, 134, 160, 186, 212, 238];
          return cols.map((ax) => `<rect x="${ax}" y="${y}" width="16" height="24" rx="8" fill="#3B2A2E"/>`).join('');
        }).join('')}
        <!-- Horizontal travertine cornices -->
        <rect x="64" y="160" width="212" height="6" rx="2" fill="#FFF3DC"/>
        <rect x="64" y="196" width="212" height="6" rx="2" fill="#FFF3DC"/>
        ${seamlessGround(uid, '#00C875', '#1B4965', 'hills', id)}
        ${kzBird(88, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'laurel', 'cardinal')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'helmet', 'noble')}
      `;

    // #046 Classic Maya Astronomy ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â El Castillo (ChichÃƒÆ’Ã‚Â©n ItzÃƒÆ’Ã‚Â¡) Stepped Pyramid
    case 46:
      return `
        ${kzGlow(uid, 170, 118, 90, '#00F5D4', 0.26)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(40, 240, 0.92, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(300, 240, 0.92, '#6B3423', '#7CFF6B', '#009E60', 'round')}
        <!-- 6-Tiered Limestone Mayan Pyramid of KukulcÃƒÆ’Ã‚Â¡n -->
        <rect x="64" y="218" width="212" height="26" rx="2" fill="#B5A68E"/>
        <rect x="78" y="194" width="184" height="24" rx="2" fill="#C9BA9F"/>
        <rect x="92" y="170" width="156" height="24" rx="2" fill="#B5A68E"/>
        <rect x="106" y="146" width="128" height="24" rx="2" fill="#C9BA9F"/>
        <rect x="120" y="122" width="100" height="24" rx="2" fill="#DFD1B8"/>
        <!-- Summit Temple of KukulcÃƒÆ’Ã‚Â¡n -->
        <rect x="142" y="92" width="56" height="30" rx="3" fill="#F2E8D5"/>
        <rect x="158" y="102" width="24" height="20" rx="2" fill="#182C54"/>
        <!-- Steep Central Staircase with Feathered Serpent Balustrades -->
        <polygon points="146,244 156,122 184,122 194,244" fill="#E8DCC6"/>
        <line x1="150" y1="244" x2="158" y2="122" stroke="#00E07A" stroke-width="4"/>
        <line x1="190" y1="244" x2="182" y2="122" stroke="#00E07A" stroke-width="4"/>
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        ${kzBird(94, 218, 0.85, '#00E5B8', '#FFE066', '#FFB800', false, 'none', 'parrot')}
        ${kzBird(254, 218, 0.85, '#00C875', '#FF6B9D', '#FFB800', true, 'none', 'fantail')}
      `;

    // #052 Angkor Wat ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Iconic 5 Lotus-Bud Sandstone Towers Reflecting in Moat!
    case 52:
      return `
        ${kzGlow(uid, 170, 126, 92, '#FFB800', 0.3)}
        <circle cx="170" cy="96" r="34" fill="#FF8C42" opacity="0.85"/>
        ${kzTree(40, 232, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(300, 232, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        <!-- Outer Galleries -->
        <rect x="66" y="182" width="208" height="52" rx="3" fill="#8C6D58"/>
        <rect x="96" y="156" width="148" height="32" rx="3" fill="#A68268"/>
        <!-- 5 Iconic Lotus-Bud Prang Towers of Angkor Wat -->
        ${[
          [86, 146, 22, 42],
          [122, 124, 26, 56],
          [170, 88, 34, 88],
          [218, 124, 26, 56],
          [254, 146, 22, 42]
        ].map(([tx, ty, tw, th]) => `
          <path d="M${tx - tw / 2} ${ty + th} Q${tx - tw * 0.45} ${ty + th * 0.3} ${tx} ${ty} Q${tx + tw * 0.45} ${ty + th * 0.3} ${tx + tw / 2} ${ty + th} Z" fill="#C9A27E"/>
          <line x1="${tx - tw * 0.35}" y1="${ty + th * 0.45}" x2="${tx + tw * 0.35}" y2="${ty + th * 0.45}" stroke="#7D5A42" stroke-width="2"/>
          <line x1="${tx - tw * 0.42}" y1="${ty + th * 0.7}" x2="${tx + tw * 0.42}" y2="${ty + th * 0.7}" stroke="#7D5A42" stroke-width="2"/>
        `).join('')}
        <!-- Shimmering Reflective Temple Moat -->
        ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', id)}
        ${kzBird(84, 214, 0.84, '#3A86FF', '#7CFF6B', '#FFB800', false, 'none', 'peacock')}
        ${kzBird(256, 214, 0.84, '#FF3D5A', '#FFB800', '#FFE066', true, 'none', 'crane')}
      `;

    // #057 Mali Empire & Timbuktu ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Great Mosque of DjennÃƒÆ’Ã‚Â© / SankorÃƒÆ’Ã‚Â© Mudbrick Spires with Toron Beams!
    case 57:
      return `
        ${kzGlow(uid, 256, 72, 58, '#FFB800', 0.3)}
        <circle cx="256" cy="72" r="24" fill="#FFB800"/>
        <!-- Iconic Sahelian Adobe Mosque Facade & 3 Tapered Minarets -->
        <rect x="66" y="156" width="208" height="88" rx="4" fill="#C98A54"/>
        <!-- 3 Tapered Mudbrick Minaret Spires -->
        <polygon points="84,158 96,102 114,102 126,158" fill="#D99B62"/>
        <polygon points="148,158 160,84 180,84 192,158" fill="#E3A972"/>
        <polygon points="214,158 226,102 244,102 256,158" fill="#D99B62"/>
        <!-- Ostrich-egg pinnacles atop spires -->
        <circle cx="105" cy="96" r="5" fill="#FFF8E7"/>
        <circle cx="170" cy="78" r="6" fill="#FFF8E7"/>
        <circle cx="235" cy="96" r="5" fill="#FFF8E7"/>
        <!-- Signature Protruding Wooden Toron Beams! -->
        <g stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round">
          ${[124, 144, 174, 194, 214].map((by) => `
            <line x1="76" y1="${by}" x2="90" y2="${by}"/>
            <line x1="158" y1="${by}" x2="182" y2="${by}"/>
            <line x1="250" y1="${by}" x2="264" y2="${by}"/>
          `).join('')}
        </g>
        <rect x="156" y="204" width="28" height="40" rx="14" fill="#4A2511"/>
        ${kzTree(38, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E5632', 'desert', id)}
        ${kzBird(88, 218, 0.85, '#FFC800', '#0096C7', '#FF8C42', false, 'crown', 'spiky')}
        ${kzBird(256, 218, 0.84, '#00A884', '#00E6B8', '#FFB800', true, 'glasses', 'pigeon')}
      `;

    // #061 Inca Empire & Machu Picchu ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Stepped Emerald Andean Terraces + Towering Huayna Picchu Peak!
    case 61:
      return `
        ${kzGlow(uid, 170, 114, 90, '#00E07A', 0.25)}
        ${kzCloud(84, 78, 0.9, '#FFFFFF', 0.28)}
        ${kzCloud(264, 92, 0.85, '#B8EEFF', 0.24)}
        <!-- Iconic Towering Sugar-Loaf Peak of Huayna Picchu in Background -->
        <polygon points="154,230 226,56 306,230" fill="#1B5E4B"/>
        <polygon points="226,56 306,230 248,230" fill="#124236"/>
        <!-- Dramatic Stepped Green Agricultural Terraces -->
        <path d="M24 246 L52 178 L244 178 L272 246 Z" fill="#00A878"/>
        <rect x="52" y="196" width="192" height="10" fill="#00805C"/>
        <rect x="40" y="218" width="216" height="10" fill="#00805C"/>
        <!-- Granite Machu Picchu Gabled Stone Citadel Houses -->
        <g>
          <rect x="78" y="148" width="44" height="32" fill="#B8C4D4"/>
          <polygon points="72,150 100,128 128,150" fill="#8C9BB3"/>
          <rect x="134" y="136" width="54" height="44" fill="#D4DFED"/>
          <polygon points="128,138 161,112 194,138" fill="#9BB0C9"/>
          <rect x="154" y="156" width="14" height="24" fill="#182C54"/>
          <rect x="196" y="154" width="38" height="26" fill="#B8C4D4"/>
          <polygon points="190,156 215,136 240,156" fill="#8C9BB3"/>
        </g>
        ${seamlessGround(uid, '#00E07A', '#0B5E4F', 'hills', id)}
        ${kzBird(82, 218, 0.85, '#FFC800', '#00E5B8', '#FF6B2B', false, 'none', 'flapping')}
        ${kzBird(264, 218, 0.85, '#FF4D6D', '#C9184A', '#FFB800', true, 'none', 'hoopoe')}
      `;

    default:
      return null;
  }
}
