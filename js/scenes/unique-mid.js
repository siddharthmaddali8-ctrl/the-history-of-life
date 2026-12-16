// 19 Bespoke Kurzgesagt Dioramas — Medieval, Renaissance & Early Industrial (#048–#078)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=18';

export function renderUniqueMidScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #048 House of Wisdom & Algebra — Ribbed Turquoise Baghdad Dome, Pointed Iwan, Astrolabe & Equations
    case 48:
      return `
        ${kzGlow(uid, 170, 126, 100, '#00F5D4', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#176152', '#0B2B38', 'desert', id)}
        <!-- Iconic Ribbed Turquoise Dome & Pointed-Arch Courtyard of Baghdad's House of Wisdom -->
        <g>
          <!-- Flanking twin slender minarets -->
          ${[86, 254].map((mx) => `
            <rect x="${mx - 7}" y="128" width="14" height="114" rx="4" fill="#E3B266"/>
            <rect x="${mx}" y="128" width="7" height="114" rx="2" fill="#B8833B" opacity="0.65"/>
            <rect x="${mx - 10}" y="124" width="20" height="6" rx="3" fill="#00D4E6"/>
            <path d="M${mx - 7} 124 Q${mx} 106 ${mx + 7} 124 Z" fill="#00B4D8"/>
            <circle cx="${mx}" cy="108" r="2.8" fill="#FFB800"/>
          `).join('')}
          <!-- Ribbed Turquoise Onion Dome (3-Tone Cel Shaded + Gold Crescent Finial) -->
          <path d="M112 166 C110 100 148 80 170 72 C192 80 230 100 228 166 Z" fill="#00D4E6"/>
          <!-- Sunlit left dome lobe highlight -->
          <path d="M118 164 C118 108 148 86 168 75 C146 92 136 124 138 164 Z" fill="#6BF0FF" opacity="0.72"/>
          <path d="M126 140 C128 108 146 90 162 80" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.7"/>
          <!-- Cool right-side dome terminator shadow -->
          <path d="M170 72 C192 80 230 100 228 166 L170 166 C186 132 186 98 170 72 Z" fill="#0077B6" opacity="0.7"/>
          <!-- Dome geometric rib lines & gilded drum frieze -->
          <path d="M148 164 C148 118 158 92 170 74 M192 164 C192 118 182 92 170 74" stroke="#005F8A" stroke-width="2" fill="none" opacity="0.4"/>
          <rect x="108" y="156" width="124" height="10" rx="4" fill="#FFB800"/>
          <rect x="108" y="156" width="66" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
          <!-- Golden spire & crescent finial -->
          <rect x="168" y="54" width="4" height="20" rx="2" fill="#FFB800"/>
          <circle cx="170" cy="52" r="6" fill="#FFE066"/>
          <circle cx="173" cy="50" r="4.5" fill="#0B1E3D"/>
          <!-- Main Sandstone Madrasa Facade with Side Arches & Central Pointed Iwan -->
          <rect x="94" y="164" width="152" height="78" rx="6" fill="#E8BE74"/>
          <rect x="94" y="164" width="28" height="78" rx="4" fill="#F5D799" opacity="0.65"/>
          <rect x="170" y="164" width="76" height="78" rx="4" fill="#C4914A" opacity="0.72"/>
          <!-- Turquoise mosaic tiled spandrels & side alcoves -->
          <path d="M106 236 L106 206 C106 194 128 194 128 206 L128 236 Z" fill="#182C54"/>
          <path d="M212 236 L212 206 C212 194 234 194 234 206 L234 236 Z" fill="#182C54"/>
          <!-- Grand central pointed Iwan portal -->
          <rect x="140" y="172" width="60" height="70" rx="4" fill="#00B4D8"/>
          <path d="M146 242 L146 200 C146 184 170 176 170 176 C170 176 194 184 194 200 L194 242 Z" fill="#182C54"/>
          <!-- Glowing Hanging Brass Astrolabe inside the Iwan Arch -->
          <g transform="translate(170, 206)">
            <circle cx="0" cy="0" r="11" fill="none" stroke="#FFB800" stroke-width="2.6"/>
            <line x1="-9" y1="6" x2="9" y2="-6" stroke="#FFE066" stroke-width="2" stroke-linecap="round"/>
            <circle cx="0" cy="0" r="3" fill="#00F5D4"/>
          </g>
        </g>
        <!-- Floating Golden Algebra Symbols -->
        <text class="kz-float-up" x="62" y="102" fill="#FFE066" font-size="22" font-weight="800" font-family="Fredoka,sans-serif">x&#178;</text>
        <text class="kz-float-up" style="animation-delay:0.8s" x="244" y="98" fill="#00F5D4" font-size="20" font-weight="800" font-family="Fredoka,sans-serif">a+b</text>
        ${kzBird(116, 220, 0.82, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(228, 220, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #050 Vikings Reach North America — Clinker Dragon-Prow Longship, Billowing Striped Sail & Aurora
    case 50:
      return `
        ${kzGlow(uid, 170, 96, 92, '#00F5D4', 0.34)}
        <!-- Shimmering Green & Violet Norse Aurora Ribbons -->
        <path class="kz-pulse-soft" d="M26 92 C108 46 218 112 314 64" fill="none" stroke="#00F5D4" stroke-width="11" stroke-linecap="round" opacity="0.34"/>
        <path class="kz-pulse-soft" style="animation-delay:0.4s" d="M40 84 C114 44 214 104 300 58" fill="none" stroke="#9B5CFF" stroke-width="4.5" stroke-linecap="round" opacity="0.58"/>
        <!-- Detailed Clinker-Planked Viking Dragon-Prow Longship -->
        <g transform="translate(170, 176)">
          <g class="kz-bob">
            <!-- Rigging stays -->
            <line x1="0" y1="-82" x2="-74" y2="12" stroke="#D8E6FF" stroke-width="1.6" opacity="0.5"/>
            <line x1="0" y1="-82" x2="74" y2="12" stroke="#D8E6FF" stroke-width="1.6" opacity="0.5"/>
            <!-- Mast, yardarm & billowing 3-tone Red & Cream Square Sail -->
            <rect x="-4" y="-88" width="8" height="110" rx="4" fill="#6B3423"/>
            <rect x="-4" y="-88" width="3" height="110" rx="1.5" fill="#A65A33"/>
            <rect x="-54" y="-78" width="108" height="6" rx="3" fill="#8C4227"/>
            <!-- Billowing sail belly -->
            <path d="M-48 -72 Q-56 -40 -46 -10 Q0 -4 46 -10 Q56 -40 48 -72 Z" fill="#FFF8E7"/>
            <path d="M-30 -72 Q-35 -40 -28 -9 L-10 -8 Q-15 -40 -12 -72 Z" fill="#FF3D5A"/>
            <path d="M12 -72 Q15 -40 10 -8 L28 -9 Q35 -40 30 -72 Z" fill="#FF3D5A"/>
            <!-- Sail right-side wind shadow & top highlight -->
            <path d="M18 -72 L48 -72 Q56 -40 46 -10 L18 -8 Q26 -40 18 -72 Z" fill="#182C54" opacity="0.18"/>
            <path d="M-44 -68 Q-48 -42 -42 -18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.65"/>
            <!-- Golden wind vane pennant at masthead -->
            <path d="M4 -86 L24 -80 L4 -74 Z" fill="#FFB800"/>
            <!-- Sweeping Clinker-Planked Hull (3-Tone Dark Oak) -->
            <path d="M-86 10 C-68 48 68 48 86 10 C78 30 60 38 0 38 C-60 38 -78 30 -86 10 Z" fill="#6B3423"/>
            <path d="M-84 12 C-68 28 -28 32 10 30 C-26 26 -62 22 -84 12 Z" fill="#A65A33" opacity="0.72"/>
            <path d="M-20 34 C24 38 68 34 86 10 C76 34 52 44 0 44 C-18 44 -34 42 -48 38 Z" fill="#3B1A12" opacity="0.72"/>
            <!-- Clinker plank strake lines -->
            <path d="M-74 22 Q0 34 74 22 M-64 30 Q0 40 64 30" stroke="#3B1A12" stroke-width="1.8" fill="none" opacity="0.5"/>
            <!-- Carved Golden Dragon Head Prow & Curled Tail Stern -->
            <path d="M-80 14 C-92 -6 -88 -28 -72 -30 C-62 -28 -64 -12 -74 -8" stroke="#FFB800" stroke-width="8" stroke-linecap="round" fill="none"/>
            <path d="M-80 14 C-90 -6 -86 -26 -72 -28" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <circle cx="-72" cy="-24" r="2.5" fill="#FF3D5A"/>
            <path d="M80 14 C92 -4 90 -22 76 -26 C70 -24 72 -14 78 -14" stroke="#FFB800" stroke-width="7" stroke-linecap="round" fill="none"/>
            <!-- Row of Overlapping Painted Viking Shields with Iron Bosses -->
            ${[-44, -22, 0, 22, 44].map((sx, i) => `
              <g transform="translate(${sx}, 23)">
                <circle cx="0" cy="0" r="8.5" fill="${i % 2 === 0 ? '#3A86FF' : '#FFB800'}"/>
                <path d="M0 -8.5 A8.5 8.5 0 0 1 8.5 0 L0 0 Z" fill="${i % 2 === 0 ? '#00F5D4' : '#FF3D5A'}"/>
                <circle cx="0" cy="0" r="8.5" fill="none" stroke="#FFF8E7" stroke-width="2"/>
                <circle cx="0" cy="0" r="2.8" fill="#E2E8F0"/>
              </g>
            `).join('')}
          </g>
        </g>
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', id)}
        ${kzBird(156, 176, 0.72, '#00D4E6', '#3A86FF', '#FFB800', false, 'helmet')}
      `;

    // #051 Rise of Medieval Universities — Twin Gothic Spires, Flying Buttresses, Lancet Windows & Rose Window
    case 51:
      return `
        ${kzGlow(uid, 170, 128, 96, '#9B5CFF', 0.32)}
        ${kzSparkles(id, '#FFE066', '#C49BFF')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Gothic University Cathedral Hall with Twin Spires, Buttresses & Glowing Stained-Glass Rose Window -->
        <g>
          <!-- Flying buttresses on flanks -->
          <path d="M68 242 L68 182 Q76 168 88 164 L88 242 Z" fill="#465A80"/>
          <path d="M272 242 L272 182 Q264 168 252 164 L252 242 Z" fill="#324366"/>
          <!-- Main limestone cathedral facade (3-tone cel shaded) -->
          <rect x="84" y="138" width="172" height="104" rx="6" fill="#647AA3"/>
          <rect x="84" y="138" width="32" height="104" rx="4" fill="#8299C4" opacity="0.72"/>
          <rect x="170" y="138" width="86" height="104" rx="4" fill="#43557A" opacity="0.78"/>
          <!-- Central Gable Roof & Twin Violet Gothic Spires with Golden Finials -->
          <polygon points="122,140 170,94 218,140" fill="#3B4E78"/>
          <polygon points="122,140 170,94 170,140" fill="#526999"/>
          <!-- Left & Right Bell-Tower Spires -->
          <polygon points="82,140 100,82 118,140" fill="#9B5CFF"/>
          <polygon points="82,140 100,82 100,140" fill="#C49BFF" opacity="0.65"/>
          <circle cx="100" cy="80" r="4" fill="#FFE066"/>
          <polygon points="222,140 240,82 258,140" fill="#7B3FE4"/>
          <polygon points="222,140 240,82 240,140" fill="#9B5CFF"/>
          <circle cx="240" cy="80" r="4" fill="#FFE066"/>
          <!-- Glowing Pointed Gothic Lancet Windows on Towers -->
          ${[100, 240].map((wx) => `
            <path d="M${wx - 7} 196 L${wx - 7} 164 C${wx - 7} 154 ${wx} 148 ${wx} 148 C${wx} 148 ${wx + 7} 154 ${wx + 7} 164 L${wx + 7} 196 Z" fill="#182C54"/>
            <path d="M${wx - 4.5} 193 L${wx - 4.5} 165 C${wx - 4.5} 158 ${wx} 153 ${wx} 153 C${wx} 153 ${wx + 4.5} 158 ${wx + 4.5} 165 L${wx + 4.5} 193 Z" fill="#FFE066" opacity="0.88"/>
          `).join('')}
          <!-- Arched Gothic Wooden Portal -->
          <path d="M150 242 L150 214 C150 202 170 196 170 196 C170 196 190 202 190 214 L190 242 Z" fill="#1E1B4B"/>
          <path d="M156 242 L156 216 C156 208 170 203 170 203 C170 203 184 208 184 216 L184 242 Z" fill="#FFB800" opacity="0.28"/>
          <!-- Intricate Luminous Stained-Glass Rose Window -->
          <g transform="translate(170, 166)">
            <circle cx="0" cy="0" r="24" fill="#182C54" stroke="#FFE066" stroke-width="3.5"/>
            <circle cx="0" cy="0" r="18" fill="#FF4D79" opacity="0.88"/>
            ${[0, 45, 90, 135].map((a) => `
              <line x1="-18" y1="0" x2="18" y2="0" stroke="#FFE066" stroke-width="2" transform="rotate(${a})"/>
            `).join('')}
            <circle cx="0" cy="0" r="10" fill="#9B5CFF"/>
            <circle cx="0" cy="0" r="5.5" fill="#00F5D4"/>
            <circle cx="-1.5" cy="-1.5" r="2" fill="#FFFFFF"/>
          </g>
        </g>
        ${kzBird(106, 220, 0.84, '#9B5CFF', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(236, 220, 0.82, '#FFE066', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #053 The Mongol Empire & Pax Mongolica — Ornate White Steppe Ger (Yurt), Smoke Crown & Horse-Tail Tug
    case 53:
      return `
        ${kzGlow(uid, 170, 140, 96, '#FFB800', 0.32)}
        ${kzMountainRange(16, 166, '#233D6B', '#355A96', '#FFFFFF')}
        ${seamlessGround(uid, '#7CFF6B', '#1B6B4E', 'hills', id)}
        <!-- Iconic White Circular Mongol Ger (Yurt) with Felt Lattice, Ornate Portal & Toono Crown -->
        <g>
          <ellipse cx="170" cy="242" rx="78" ry="8" fill="#0E3828" opacity="0.36"/>
          <!-- Conical felt roof dome (3-tone cel shaded) -->
          <path d="M94 186 C112 138 228 138 246 186 Z" fill="#FFF8E7"/>
          <path d="M94 186 C112 138 158 138 168 148 C142 152 122 166 112 186 Z" fill="#FFFFFF"/>
          <path d="M170 146 C206 146 232 160 246 186 L170 186 Z" fill="#DFD4BE" opacity="0.65"/>
          <!-- Roof rib seams & scalloped felt valance -->
          <path d="M132 184 Q146 160 162 150 M208 184 Q194 160 178 150" stroke="#C9B99B" stroke-width="2" fill="none" opacity="0.55"/>
          <!-- Cylindrical felt wall body -->
          <rect x="96" y="182" width="148" height="60" rx="10" fill="#F2E8D5"/>
          <rect x="96" y="182" width="38" height="60" rx="8" fill="#FFFFFF" opacity="0.6"/>
          <rect x="170" y="182" width="74" height="60" rx="8" fill="#D4C7AE" opacity="0.72"/>
          <!-- Embroidered crimson & gold nomad tension bands -->
          <rect x="96" y="180" width="148" height="10" rx="4" fill="#FF3D5A"/>
          <line x1="104" y1="185" x2="236" y2="185" stroke="#FFE066" stroke-width="2.5" stroke-dasharray="6 6"/>
          <rect x="96" y="218" width="148" height="5" fill="#00D4E6" opacity="0.75"/>
          <!-- Ornate Carved Crimson & Gold Ger Doorway -->
          <rect x="150" y="194" width="40" height="48" rx="8" fill="#FFB800"/>
          <rect x="154" y="198" width="32" height="44" rx="6" fill="#D90429"/>
          <line x1="170" y1="198" x2="170" y2="242" stroke="#FFB800" stroke-width="2.4"/>
          <circle cx="162" cy="216" r="4.5" fill="#FFE066"/>
          <circle cx="178" cy="216" r="4.5" fill="#FFE066"/>
          <!-- Crown Smoke Ring (Toono) with Rising Hearth Wisps -->
          <ellipse cx="170" cy="148" rx="24" ry="7" fill="#FFB800"/>
          <ellipse cx="170" cy="147" rx="17" ry="4" fill="#FF3D5A"/>
          <circle class="kz-float-up" cx="170" cy="128" r="7" fill="#FFF8E7" opacity="0.5"/>
          <circle class="kz-float-up" style="animation-delay:0.6s" cx="178" cy="114" r="5" fill="#FFFFFF" opacity="0.4"/>
          <!-- Ceremonial Mongol Horse-Tail Tug Standard & Fluttering Steppe Banner -->
          <rect x="262" y="106" width="6" height="136" rx="3" fill="#73391E"/>
          <circle cx="265" cy="104" r="5" fill="#FFB800"/>
          <g transform="translate(268, 114)">
            <g class="kz-sway">
              <path d="M0 0 Q28 6 34 22 Q14 26 0 20 Z" fill="#00D4E6"/>
              <path d="M0 6 Q22 10 28 18" stroke="#FFE066" stroke-width="2.5" fill="none"/>
            </g>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
      `;

    // #054 Signing of the Magna Carta — Striped Royal Pavilion, Illuminated Charter, Crimson Seal & Quill
    case 54:
      return `
        ${kzGlow(uid, 170, 138, 94, '#FF4D79', 0.3)}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Striped Runnymede Royal Pavilion Tent with Golden Pennant & Scalloped Valance -->
        <g>
          <!-- Golden roof finial & waving pennant -->
          <rect x="168" y="66" width="4" height="24" rx="2" fill="#FFB800"/>
          <path class="kz-sway" d="M172 68 L200 74 L172 82 Z" fill="#FFB800"/>
          <!-- Conical striped pavilion canopy (3-tone) -->
          <path d="M80 152 Q170 84 260 152 Z" fill="#FF3D5A"/>
          <path d="M124 152 Q170 84 216 152 Z" fill="#FFF8E7"/>
          <path d="M154 152 Q170 84 186 152 Z" fill="#FF3D5A"/>
          <path d="M170 86 Q216 118 260 152 L170 152 Z" fill="#182C54" opacity="0.18"/>
          <!-- Golden scalloped pavilion valance trim -->
          <rect x="82" y="148" width="176" height="8" rx="4" fill="#FFB800"/>
          <rect x="82" y="148" width="94" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
          <!-- Pavilion draped walls & royal blue interior -->
          <rect x="94" y="156" width="152" height="84" rx="6" fill="#2A467D"/>
          <rect x="170" y="156" width="76" height="84" rx="4" fill="#1C3159" opacity="0.6"/>
          <path d="M114 240 L114 170 Q170 154 226 170 L226 240 Z" fill="#122142"/>
          <!-- Giant Illuminated Magna Carta Parchment Charter with Ribbons, Wax Seal & Feather Quill -->
          <g transform="translate(170, 204)">
            <g class="kz-bob">
              <!-- Parchment curl & shadow -->
              <rect x="-38" y="-30" width="76" height="60" rx="8" fill="#E8D2A6"/>
              <rect x="-40" y="-32" width="76" height="60" rx="8" fill="#FFF7DC"/>
              <rect x="-40" y="-32" width="20" height="60" rx="6" fill="#FFFFFF" opacity="0.65"/>
              <!-- Rubricated illuminated drop-cap & Latin charter lines -->
              <rect x="-31" y="-22" width="14" height="14" rx="3" fill="#FF3D5A"/>
              <circle cx="-24" cy="-15" r="3.5" fill="#FFE066"/>
              <line x1="-12" y1="-19" x2="26" y2="-19" stroke="#3B4E78" stroke-width="3.2" stroke-linecap="round"/>
              <line x1="-12" y1="-10" x2="22" y2="-10" stroke="#3B4E78" stroke-width="2.8" stroke-linecap="round"/>
              <line x1="-30" y1="0" x2="24" y2="0" stroke="#5D7299" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="-30" y1="10" x2="10" y2="10" stroke="#5D7299" stroke-width="2.6" stroke-linecap="round"/>
              <!-- Hanging crimson silk ribbons & Great Royal Wax Seal -->
              <path d="M14 18 L8 34 M22 18 L28 34" stroke="#FF3D5A" stroke-width="4" stroke-linecap="round"/>
              <circle cx="18" cy="14" r="11" fill="#D90429"/>
              <circle cx="18" cy="14" r="7" fill="#FFB800"/>
              <circle cx="16.5" cy="12.5" r="2.5" fill="#FFF7DC"/>
              <!-- White Swan-Feather Quill Pen -->
              <path d="M26 -6 C42 -22 50 -36 46 -44 C36 -40 24 -26 22 -8 Z" fill="#FFFFFF"/>
              <line x1="22" y1="-4" x2="45" y2="-40" stroke="#00D4E6" stroke-width="2" stroke-linecap="round"/>
            </g>
          </g>
        </g>
        ${kzBird(80, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(260, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #055 Invention of Eyeglasses — Illuminated Manuscript, Giant Riveted Brass Spectacles & Magnified Text
    case 55:
      return `
        ${kzGlow(uid, 170, 142, 96, '#00D4E6', 0.34)}
        ${kzSparkles(id, '#6BF0FF', '#FFE066')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', id)}
        <!-- Open Illuminated Medieval Codex Book with Leather Binding & Ribbon Bookmark -->
        <g>
          <rect x="78" y="172" width="184" height="70" rx="12" fill="#59221A"/>
          <rect x="84" y="166" width="172" height="68" rx="10" fill="#FFF3D1"/>
          <rect x="170" y="166" width="86" height="68" rx="8" fill="#EBE0C5" opacity="0.65"/>
          <line x1="170" y1="166" x2="170" y2="234" stroke="#B89B74" stroke-width="4"/>
          <!-- Illuminated red initial & manuscript text lines -->
          <rect x="98" y="178" width="16" height="16" rx="4" fill="#FF3D5A"/>
          <line x1="120" y1="182" x2="156" y2="182" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
          <line x1="120" y1="191" x2="152" y2="191" stroke="#475569" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="98" y1="204" x2="156" y2="204" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="184" y1="182" x2="242" y2="182" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
          <line x1="184" y1="194" x2="238" y2="194" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="184" y1="206" x2="230" y2="206" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Crimson silk ribbon bookmark -->
          <path d="M167 228 L167 248 L171 243 L175 248 L175 228 Z" fill="#FF3D5A"/>
        </g>
        <!-- Giant Floating Riveted Brass Spectacles with Convex Glass Reflections -->
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <!-- Arched riveted nose bridge -->
            <path d="M-12 -2 Q0 -20 12 -2" stroke="#D97706" stroke-width="9" stroke-linecap="round" fill="none"/>
            <path d="M-10 -4 Q0 -19 10 -4" stroke="#FFE066" stroke-width="3.5" stroke-linecap="round" fill="none"/>
            <circle cx="0" cy="-12" r="4" fill="#FFF7DC"/>
            <!-- Left & Right Brass-Rimmed Convex Glass Lenses -->
            ${[-48, 48].map((lx) => `
              <g transform="translate(${lx}, 0)">
                <!-- Drop shadow -->
                <circle cx="3" cy="6" r="37" fill="#182C54" opacity="0.24"/>
                <!-- Outer brass bezel (3-tone) -->
                <circle cx="0" cy="0" r="38" fill="#FFB800"/>
                <path d="M-28 -26 A38 38 0 0 1 26 -28" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.75"/>
                <path d="M26 28 A38 38 0 0 1 -18 33" stroke="#B86200" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.65"/>
                <!-- Tinted convex glass lens -->
                <circle cx="0" cy="0" r="30" fill="rgba(107,240,255,0.34)"/>
                <circle cx="0" cy="0" r="30" fill="none" stroke="#00D4E6" stroke-width="2" opacity="0.55"/>
                <!-- Diagonal specular glass reflection bands -->
                <path d="M-20 -12 L-6 -24 L4 -22 L-16 0 Z" fill="#FFFFFF" opacity="0.6"/>
                <path d="M-22 2 A24 24 0 0 1 12 -22" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.75"/>
                <circle cx="14" cy="14" r="3.5" fill="#FFFFFF" opacity="0.5"/>
              </g>
            `).join('')}
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#9B5CFF', '#FF4D79', '#FFB800', true, 'glasses')}
      `;

    // #058 The Black Death Pandemic — Stone Venetian Quarantine Arch, Ornate Apothecary Lantern & Herbal Flasks
    case 58:
      return `
        ${kzGlow(uid, 170, 136, 96, '#7CFF6B', 0.32)}
        ${kzCloud(88, 64, 0.9, '#9B5CFF', 0.24)}
        ${seamlessGround(uid, '#3B2854', '#18132B', 'city', id)}
        <!-- Stone Venetian Quarantine Arch with Carved Voussoirs & Keystone -->
        <g>
          <path d="M78 242 L78 118 Q170 72 262 118 L262 242" fill="none" stroke="#3B475E" stroke-width="18" stroke-linecap="round"/>
          <path d="M78 242 L78 118 Q170 72 262 118 L262 242" fill="none" stroke="#5D6F8F" stroke-width="10" stroke-linecap="round" opacity="0.65"/>
          <path d="M78 118 Q124 94 170 95" fill="none" stroke="#94A3B8" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
          <!-- Central arch keystone -->
          <polygon points="162,84 178,84 175,104 165,104" fill="#8294B3"/>
          <polygon points="162,84 170,84 168,104 165,104" fill="#CBD5E1" opacity="0.65"/>
        </g>
        <!-- Ornate Hanging Wrought-Iron & Brass Apothecary Lantern with Glowing Herbal Flame -->
        <g transform="translate(170, 146)">
          <g class="kz-tilt">
            <!-- Hanging iron chain -->
            <line x1="0" y1="-44" x2="0" y2="-28" stroke="#FFB800" stroke-width="4" stroke-linecap="round"/>
            <circle cx="0" cy="-32" r="5" fill="none" stroke="#FFE066" stroke-width="2.5"/>
            <!-- Conical brass lantern hood -->
            <path d="M-28 -22 Q0 -40 28 -22 Z" fill="#FFB800"/>
            <path d="M-24 -22 Q-8 -36 0 -31 L0 -22 Z" fill="#FFF7DC" opacity="0.65"/>
            <path d="M0 -31 Q14 -34 28 -22 L0 -22 Z" fill="#B86200" opacity="0.6"/>
            <!-- Hexagonal glass lantern chamber with brass cage bars -->
            <rect x="-24" y="-22" width="48" height="58" rx="12" fill="#142342" stroke="#FFB800" stroke-width="5"/>
            <!-- Glowing emerald herbal cleansing aura inside -->
            <circle class="kz-pulse-soft" cx="0" cy="8" r="20" fill="#00E07A" opacity="0.4"/>
            <circle class="kz-pulse-soft" cx="0" cy="8" r="14" fill="#7CFF6B" opacity="0.9"/>
            <circle cx="0" cy="8" r="7" fill="#FFF7DC"/>
            <!-- Vertical brass mullions & specular glass glint -->
            <line x1="-10" y1="-20" x2="-10" y2="34" stroke="#FFB800" stroke-width="2.2" opacity="0.7"/>
            <line x1="10" y1="-20" x2="10" y2="34" stroke="#FFB800" stroke-width="2.2" opacity="0.7"/>
            <!-- Lantern bottom finial -->
            <path d="M-18 36 L18 36 L0 48 Z" fill="#FFB800"/>
          </g>
        </g>
        <!-- Glowing Apothecary Glass Herbal Flasks on Ground Ledge -->
        <g transform="translate(132, 224)">
          <circle cx="0" cy="6" r="10" fill="#00F5D4" opacity="0.85"/>
          <rect x="-3.5" y="-8" width="7" height="10" rx="2" fill="#B8EEFF"/>
          <circle cx="-3" cy="3" r="3" fill="#FFFFFF" opacity="0.7"/>
        </g>
        <g transform="translate(208, 226)">
          <circle cx="0" cy="5" r="8.5" fill="#9B5CFF" opacity="0.9"/>
          <rect x="-3" y="-7" width="6" height="9" rx="2" fill="#E0C3FF"/>
          <circle cx="-2.5" cy="2.5" r="2.5" fill="#FFFFFF" opacity="0.7"/>
        </g>
        ${kzBird(80, 218, 0.85, '#9B5CFF', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#00F5D4', '#00A878', '#FFB800', true, 'none')}
      `;

    // #059 Zheng He's Treasure Fleets — Colossal 3-Masted Ming Treasure Junk with High Sterncastle & Sails
    case 59:
      return `
        ${kzGlow(uid, 256, 72, 68, '#FFB800', 0.36)}
        <circle cx="256" cy="72" r="24" fill="#FFB800"/>
        <circle cx="252" cy="68" r="14" fill="#FFE066" opacity="0.75"/>
        <!-- Colossal 3-Masted Ming Treasure Ship (Baochuan) -->
        <g transform="translate(170, 172)">
          <g class="kz-bob">
            <!-- Three Towering Battened Crimson Ming Junk Sails with 3-Tone Folds & Gold Pennants -->
            ${[-54, 0, 52].map((mx, i) => `
              <g>
                <!-- Mast pole -->
                <rect x="${mx - 3.5}" y="${i === 1 ? -92 : -74}" width="7" height="${i === 1 ? 114 : 96}" rx="3.5" fill="#6B3423"/>
                <!-- Streaming golden imperial pennant -->
                <path d="M${mx + 3} ${i === 1 ? -90 : -72} Q${mx + 20} ${i === 1 ? -94 : -76} ${mx + 30} ${i === 1 ? -86 : -68} Q${mx + 18} ${i === 1 ? -84 : -66} ${mx + 3} ${i === 1 ? -82 : -64} Z" fill="#FFB800"/>
                <!-- Billowing ribbed sail -->
                <path d="M${mx + 3} ${i === 1 ? -84 : -66} Q${mx + 42} ${i === 1 ? -52 : -40} ${mx + 34} -4 L${mx + 3} -10 Z" fill="${i === 1 ? '#FF3D5A' : '#FF5A36'}"/>
                <!-- Sail sunlit edge & shadow fold -->
                <path d="M${mx + 3} ${i === 1 ? -84 : -66} Q${mx + 16} ${i === 1 ? -52 : -40} ${mx + 14} -8 L${mx + 3} -10 Z" fill="#FF85A1" opacity="0.45"/>
                <path d="M${mx + 22} ${i === 1 ? -68 : -52} Q${mx + 42} ${i === 1 ? -46 : -34} ${mx + 34} -4 L${mx + 22} -6 Z" fill="#A6142F" opacity="0.48"/>
                <!-- Bamboo battens across sail -->
                <line x1="${mx + 3}" y1="${i === 1 ? -66 : -50}" x2="${mx + 35}" y2="${i === 1 ? -62 : -46}" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="${mx + 3}" y1="${i === 1 ? -46 : -34}" x2="${mx + 37}" y2="${i === 1 ? -42 : -30}" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>
                <line x1="${mx + 3}" y1="${i === 1 ? -26 : -18}" x2="${mx + 36}" y2="${i === 1 ? -22 : -14}" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>
              </g>
            `).join('')}
            <!-- High Ornate Pagoda Sterncastle on Left -->
            <rect x="-86" y="-8" width="38" height="26" rx="4" fill="#B5172E"/>
            <path d="M-92 -6 Q-67 -18 -42 -6 Z" fill="#FFB800"/>
            <rect x="-76" y="0" width="8" height="10" rx="2" fill="#FFE066"/>
            <rect x="-62" y="0" width="8" height="10" rx="2" fill="#FFE066"/>
            <!-- Towering Ming Treasure Hull (3-Tone Lacquered Red-Brown & Gold Trim) -->
            <path d="M-88 14 L92 10 C84 44 64 56 44 56 L-54 56 C-74 56 -84 38 -88 14 Z" fill="#8C2D19"/>
            <path d="M-88 14 L92 10 L86 24 L-84 26 Z" fill="#B54026" opacity="0.65"/>
            <path d="M-54 42 L68 42 C60 52 52 56 44 56 L-54 56 C-64 56 -72 50 -76 42 Z" fill="#4A150E" opacity="0.72"/>
            <!-- Golden gunwale trim & porthole lanterns -->
            <rect x="-84" y="14" width="170" height="9" rx="4" fill="#FFB800"/>
            <rect x="-82" y="15" width="96" height="3" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
            ${[-56, -28, 0, 28, 56].map((px) => `
              <circle cx="${px}" cy="33" r="4" fill="#FFE066"/>
            `).join('')}
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(168, 174, 0.72, '#FFB800', '#FF4D79', '#FFE066', false, 'crown')}
      `;

    // #062 The Columbian Exchange — 3-Tone Americas & Old World Globes, Meridians & Bidirectional Trade Arcs
    case 62:
      return `
        ${kzGlow(uid, 170, 138, 100, '#00D4E6', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', id)}
        <!-- Left Hemisphere Globe: The Americas (3-Tone Ocean, Continents, Meridians & Specular Glint) -->
        <g transform="translate(94, 146)">
          <circle cx="0" cy="0" r="48" fill="#00F5D4" opacity="0.14"/>
          <circle cx="0" cy="0" r="44" fill="#0096C7"/>
          <!-- Latitude/Longitude grid arcs -->
          <ellipse cx="0" cy="0" rx="22" ry="44" fill="none" stroke="#6BF0FF" stroke-width="1.2" opacity="0.32"/>
          <line x1="-44" y1="0" x2="44" y2="0" stroke="#6BF0FF" stroke-width="1.2" opacity="0.32"/>
          <!-- North & South America stylized landmass -->
          <path d="M-22 -28 C-6 -32 8 -20 2 -6 C-4 2 14 8 10 24 C4 36 -8 32 -12 18 C-16 8 -26 -6 -22 -28 Z" fill="#00E07A"/>
          <path d="M-20 -26 C-12 -28 -6 -22 -10 -12 C-16 -14 -22 -20 -20 -26 Z" fill="#7CFF6B" opacity="0.7"/>
          <!-- Globe 3-tone terminator shadow & sunlit rim -->
          <path d="M8 -43 A44 44 0 0 1 8 43 A34 44 0 0 0 8 -43 Z" fill="#022B5E" opacity="0.45"/>
          <path d="M-32 -22 A36 36 0 0 1 -6 -36" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.65"/>
        </g>
        <!-- Right Hemisphere Globe: Europe, Africa & Asia -->
        <g transform="translate(246, 146)">
          <circle cx="0" cy="0" r="48" fill="#FFE066" opacity="0.14"/>
          <circle cx="0" cy="0" r="44" fill="#0096C7"/>
          <ellipse cx="0" cy="0" rx="22" ry="44" fill="none" stroke="#6BF0FF" stroke-width="1.2" opacity="0.32"/>
          <line x1="-44" y1="0" x2="44" y2="0" stroke="#6BF0FF" stroke-width="1.2" opacity="0.32"/>
          <!-- Eurasia & Africa stylized landmass -->
          <path d="M-20 -26 C2 -34 26 -20 24 0 C18 8 6 2 8 16 C6 32 -12 34 -16 14 C-20 2 -28 -12 -20 -26 Z" fill="#7CFF6B"/>
          <path d="M-16 -22 C-2 -26 10 -20 6 -10 C-6 -10 -14 -14 -16 -22 Z" fill="#B7FF9E" opacity="0.6"/>
          <path d="M8 -43 A44 44 0 0 1 8 43 A34 44 0 0 0 8 -43 Z" fill="#022B5E" opacity="0.45"/>
          <path d="M-32 -22 A36 36 0 0 1 -6 -36" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.65"/>
        </g>
        <!-- Bidirectional Glowing Golden & Coral Exchange Arcs with Cargo Tokens -->
        <path d="M122 110 Q170 68 218 110" stroke="#FFB800" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.25"/>
        <path class="kz-dash" d="M122 110 Q170 68 218 110" stroke="#FFB800" stroke-width="4.5" stroke-dasharray="10 6" stroke-linecap="round" fill="none"/>
        <polygon points="222,113 210,109 216,101" fill="#FFE066"/>
        <path d="M218 182 Q170 220 122 182" stroke="#FF4D79" stroke-width="8" stroke-linecap="round" fill="none" opacity="0.25"/>
        <path class="kz-dash" d="M218 182 Q170 220 122 182" stroke="#FF4D79" stroke-width="4.5" stroke-dasharray="10 6" stroke-linecap="round" fill="none"/>
        <polygon points="118,179 130,183 124,191" fill="#FF85A1"/>
        <!-- Glowing golden compass rose between globes -->
        <g transform="translate(170, 146)">
          <g class="kz-spin-slow">
            <polygon points="0,-16 4,-4 16,0 4,4 0,16 -4,4 -16,0 -4,-4" fill="#FFE066"/>
            <circle cx="0" cy="0" r="4" fill="#FF4D79"/>
          </g>
        </g>
        ${kzBird(170, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #063 High Renaissance Art & Anatomy — Ornate Gilded Vitruvian Medallion, Bird & Calipers
    case 63:
      return `
        ${kzGlow(uid, 170, 138, 100, '#FFB800', 0.34)}
        ${kzSparkles(id, '#FFE066', '#F15BB5')}
        ${seamlessGround(uid, '#B5835A', '#4A2B1D', 'city', id)}
        <!-- Ornate Gilded Vitruvian Golden-Ratio Medallion with Renaissance Bird & Geometry -->
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <!-- Outer golden bezel with 3-tone shading & calibration ticks -->
            <circle cx="0" cy="0" r="74" fill="#FFB800"/>
            <path d="M-54 -52 A74 74 0 0 1 54 -52" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.75"/>
            <path d="M54 52 A74 74 0 0 1 -54 52" stroke="#B86200" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.65"/>
            <circle cx="0" cy="0" r="67" fill="#FFF3D1"/>
            <circle cx="0" cy="0" r="67" fill="none" stroke="#D4A373" stroke-width="2" stroke-dasharray="4 6"/>
            <!-- Inscribed Renaissance Square & Golden Ratio Diagonals -->
            <rect x="-47" y="-47" width="94" height="94" rx="6" fill="none" stroke="#FF4D79" stroke-width="3.5"/>
            <line x1="-47" y1="-47" x2="47" y2="47" stroke="#00D4E6" stroke-width="1.8" opacity="0.6"/>
            <line x1="47" y1="-47" x2="-47" y2="47" stroke="#00D4E6" stroke-width="1.8" opacity="0.6"/>
            <line x1="-64" y1="0" x2="64" y2="0" stroke="#D4A373" stroke-width="1.4" opacity="0.55"/>
            <line x1="0" y1="-64" x2="0" y2="64" stroke="#D4A373" stroke-width="1.4" opacity="0.55"/>
            <!-- Stylized Kurzgesagt Vitruvian Bird with Outstretched Anatomical Wings -->
            <!-- Secondary posed wing & leg echoes (Da Vinci double-pose) -->
            <path d="M-44 -18 L44 -18 M-34 38 L0 16 L34 38" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" opacity="0.55"/>
            <!-- Primary outstretched wings & legs -->
            <path d="M-46 -2 L46 -2 M-22 44 L0 18 L22 44" stroke="#182C54" stroke-width="4.5" stroke-linecap="round"/>
            <!-- 3-tone cel-shaded Vitruvian bird torso & head -->
            <ellipse cx="0" cy="14" rx="19" ry="22" fill="#00D4E6"/>
            <path d="M0 -8 A19 22 0 0 1 0 36 Z" fill="#0096C7" opacity="0.55"/>
            <circle cx="0" cy="-16" r="15" fill="#3A86FF"/>
            <circle cx="-4" cy="-20" r="5" fill="#6BF0FF" opacity="0.65"/>
            <!-- Eyes & golden beak -->
            <circle cx="-5" cy="-17" r="2.2" fill="#FFFFFF"/>
            <circle cx="-5" cy="-17" r="1.2" fill="#182C54"/>
            <circle cx="5" cy="-17" r="2.2" fill="#FFFFFF"/>
            <circle cx="5" cy="-17" r="1.2" fill="#182C54"/>
            <polygon points="0,-13 4,-8 -4,-8" fill="#FFB800"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #066 Circulation of the Blood — Stylized Anatomical Kurzgesagt Heart, Aorta Valves & Vascular Loops
    case 66:
      return `
        ${kzGlow(uid, 170, 138, 100, '#FF3D68', 0.36)}
        ${kzSparkles(id, '#FF85A1', '#6BF0FF')}
        ${seamlessGround(uid, '#4A1D3D', '#1C112B', 'cosmic', id)}
        <!-- Circulatory Oxygenated (Red) & Deoxygenated (Blue) Figure-8 Vascular Loops -->
        <ellipse cx="114" cy="146" rx="54" ry="36" fill="none" stroke="#FF3D68" stroke-width="11" opacity="0.22"/>
        <ellipse class="kz-dash" cx="114" cy="146" rx="54" ry="36" fill="none" stroke="#FF3D68" stroke-width="5.5" stroke-dasharray="14 8" stroke-linecap="round"/>
        <ellipse cx="226" cy="146" rx="54" ry="36" fill="none" stroke="#3A86FF" stroke-width="11" opacity="0.22"/>
        <ellipse class="kz-dash" cx="226" cy="146" rx="54" ry="36" fill="none" stroke="#3A86FF" stroke-width="5.5" stroke-dasharray="14 8" stroke-linecap="round"/>
        <!-- Orbiting Red & Blue Blood Cells on Loops -->
        <circle class="kz-bob" cx="62" cy="146" r="5" fill="#FF85A1"/>
        <circle class="kz-bob" style="animation-delay:0.5s" cx="278" cy="146" r="5" fill="#6BF0FF"/>
        <!-- Pulsing 3-Tone Stylized Anatomical Kurzgesagt Heart with Aorta & Vena Cava -->
        <g transform="translate(170, 148)">
          <g class="kz-pulse">
            <!-- Superior Vena Cava (Blue) & Aortic Arch (Red) Vessels -->
            <path d="M12 -28 L16 -52" stroke="#3A86FF" stroke-width="11" stroke-linecap="round"/>
            <path d="M12 -28 L16 -52" stroke="#6BF0FF" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
            <path d="M-6 -26 C-12 -52 10 -60 20 -44" stroke="#FF3D68" stroke-width="12" stroke-linecap="round" fill="none"/>
            <path d="M-6 -26 C-12 -50 6 -58 16 -46" stroke="#FF85A1" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.7"/>
            <!-- Main Heart Body (3-Tone Cel Shaded) -->
            <path d="M0 42 C-44 10 -50 -30 -20 -36 C-5 -39 0 -24 0 -24 C0 -24 5 -39 20 -36 C50 -30 44 10 0 42 Z" fill="#FF3D68"/>
            <!-- Right-side cool plum-crimson terminator shadow -->
            <path d="M0 -24 C0 -24 5 -39 20 -36 C50 -30 44 10 0 42 C18 14 20 -12 0 -24 Z" fill="#B51748" opacity="0.62"/>
            <!-- Warm sunlit top-left lobe highlight & specular sheen -->
            <path d="M-34 -18 C-34 -30 -20 -34 -10 -28 C-20 -24 -26 -14 -26 0 C-34 -4 -36 -10 -34 -18 Z" fill="#FF85A1" opacity="0.75"/>
            <ellipse cx="-18" cy="-18" rx="8" ry="5" fill="#FFF7DC" opacity="0.72" transform="rotate(-28 -18 -18)"/>
            <!-- Glowing coronary pulse line -->
            <path d="M-24 2 L-10 2 L-4 -10 L4 12 L10 2 L24 2" stroke="#FFF7DC" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.85"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #069 First Practical Steam Engine — Brick Boiler, Riveted Brass Dome, Rocking Beam & Spoked Flywheel
    case 69:
      return `
        ${kzGlow(uid, 170, 148, 96, '#FF8C42', 0.32)}
        <!-- Rising Billowing Steam Puffs -->
        <g class="kz-float-up" opacity="0.82">
          <circle cx="106" cy="76" r="14" fill="#EBF4FF"/>
          <circle cx="122" cy="58" r="19" fill="#FFFFFF"/>
          <circle cx="138" cy="48" r="12" fill="#B8EEFF"/>
        </g>
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', id)}
        <!-- Brick Furnace Boiler with Riveted Brass Steam Dome & Glowing Firebox Grate -->
        <g>
          <!-- Exhaust stack -->
          <rect x="98" y="100" width="14" height="58" rx="4" fill="#3B4E78"/>
          <rect x="94" y="96" width="22" height="8" rx="3" fill="#FFB800"/>
          <!-- Brass dome atop boiler -->
          <path d="M88 168 C88 140 144 140 144 168 Z" fill="#FFB800"/>
          <path d="M94 166 C94 148 110 144 118 144 C108 150 104 158 104 166 Z" fill="#FFF7DC" opacity="0.65"/>
          <path d="M118 144 C134 144 144 154 144 168 L118 168 Z" fill="#C97600" opacity="0.6"/>
          <!-- Brick furnace masonry body (3-tone) -->
          <rect x="82" y="166" width="68" height="76" rx="8" fill="#B55239"/>
          <rect x="82" y="166" width="18" height="76" rx="6" fill="#D97352" opacity="0.65"/>
          <rect x="122" y="166" width="28" height="76" rx="6" fill="#7D3221" opacity="0.72"/>
          <!-- Glowing iron firebox arch & grate bars -->
          <path d="M96 226 L96 196 C96 184 136 184 136 196 L136 226 Z" fill="#FF4D29"/>
          <path d="M102 224 L102 200 C102 192 130 192 130 200 L130 224 Z" fill="#FFE066"/>
          <line x1="108" y1="192" x2="108" y2="226" stroke="#3B1D14" stroke-width="2.5"/>
          <line x1="116" y1="190" x2="116" y2="226" stroke="#3B1D14" stroke-width="2.5"/>
          <line x1="124" y1="192" x2="124" y2="226" stroke="#3B1D14" stroke-width="2.5"/>
          <!-- Pressure gauge dial -->
          <circle cx="116" cy="176" r="7" fill="#FFF7DC" stroke="#182C54" stroke-width="2"/>
          <line x1="116" y1="176" x2="120" y2="173" stroke="#FF3D5A" stroke-width="2" stroke-linecap="round"/>
        </g>
        <!-- Central Cast-Iron A-Frame Support Pillar -->
        <path d="M154 242 L162 126 L178 126 L186 242 Z" fill="#5D7299"/>
        <path d="M154 242 L162 126 L170 126 L168 242 Z" fill="#8299C4" opacity="0.65"/>
        <!-- Rocking Timber-and-Brass Walking Beam with Connecting Piston Rods -->
        <g transform="translate(170, 128)">
          <g class="kz-tilt">
            <!-- Piston rod left & crank rod right -->
            <rect x="-58" y="4" width="6" height="44" rx="3" fill="#CBD5E1"/>
            <rect x="60" y="4" width="6" height="66" rx="3" fill="#CBD5E1"/>
            <!-- Beam body (3-tone brass & iron) -->
            <rect x="-78" y="-9" width="156" height="18" rx="9" fill="#FFB800"/>
            <rect x="-74" y="-7" width="148" height="5" rx="2.5" fill="#FFF7DC" opacity="0.65"/>
            <rect x="-74" y="3" width="148" height="5" rx="2.5" fill="#C97600" opacity="0.6"/>
            <!-- Central crimson pivot axle -->
            <circle cx="0" cy="0" r="12" fill="#FF3D5A"/>
            <circle cx="0" cy="0" r="6" fill="#FFE066"/>
            <circle cx="-64" cy="0" r="4" fill="#182C54"/>
            <circle cx="64" cy="0" r="4" fill="#182C54"/>
          </g>
        </g>
        <!-- Spinning 6-Spoke Cyan & Brass Flywheel -->
        <g transform="translate(236, 198)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="38" fill="none" stroke="#0096C7" stroke-width="11"/>
            <circle cx="0" cy="0" r="38" fill="none" stroke="#00D4E6" stroke-width="7"/>
            ${[0, 60, 120].map((a) => `
              <line x1="-34" y1="0" x2="34" y2="0" stroke="#6BF0FF" stroke-width="4.5" stroke-linecap="round" transform="rotate(${a})"/>
            `).join('')}
            <circle cx="0" cy="0" r="11" fill="#FFB800"/>
            <circle cx="0" cy="0" r="5" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(62, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #070 The Industrial Revolution — Twin Banded Smokestacks, Sawtooth Mill, Glowing Windows & Meshing Gears
    case 70:
      return `
        ${kzGlow(uid, 170, 146, 98, '#FF8C42', 0.34)}
        <g class="kz-float-up" opacity="0.76">
          <circle cx="104" cy="68" r="16" fill="#D8E6FF"/>
          <circle cx="124" cy="50" r="20" fill="#B8EEFF"/>
          <circle cx="242" cy="60" r="15" fill="#D8E6FF"/>
          <circle cx="258" cy="46" r="18" fill="#EBF4FF"/>
        </g>
        ${seamlessGround(uid, '#54332C', '#24182B', 'city', id)}
        <!-- Twin Tapering Brick Smokestacks with Iron Bands & Sawtooth Mill Hall -->
        <g>
          ${[94, 230].map((sx, i) => `
            <polygon points="${sx},240 ${sx + 3},${i === 0 ? 90 : 84} ${sx + 21},${i === 0 ? 90 : 84} ${sx + 24},240" fill="#7D3B24"/>
            <polygon points="${sx},240 ${sx + 3},${i === 0 ? 90 : 84} ${sx + 10},${i === 0 ? 90 : 84} ${sx + 9},240" fill="#A65332" opacity="0.7"/>
            <rect x="${sx}" y="${i === 0 ? 88 : 82}" width="24" height="7" rx="3" fill="#FFB800"/>
            <rect x="${sx + 2}" y="${i === 0 ? 112 : 106}" width="20" height="4" fill="#3B4E78"/>
          `).join('')}
          <!-- Sawtooth Industrial Mill Roofline -->
          <polygon points="74,158 106,134 106,158 138,134 138,158 170,134 170,158 202,134 202,158 234,134 234,158 266,134 266,158" fill="#465A80"/>
          <polygon points="106,134 106,158 114,158 114,140" fill="#6BF0FF" opacity="0.55"/>
          <polygon points="202,134 202,158 210,158 210,140" fill="#6BF0FF" opacity="0.55"/>
          <!-- Main Red-Brick Factory Hall (3-tone cel shaded) -->
          <rect x="74" y="156" width="192" height="86" rx="8" fill="#A64E32"/>
          <rect x="74" y="156" width="44" height="86" rx="6" fill="#C96844" opacity="0.65"/>
          <rect x="170" y="156" width="96" height="86" rx="6" fill="#702E1C" opacity="0.75"/>
          <!-- Cornice ledge -->
          <rect x="70" y="154" width="200" height="7" rx="3" fill="#5D7299"/>
          <!-- Arched Multi-Pane Glowing Golden Factory Windows -->
          ${[90, 124, 158, 192, 226].map((wx) => `
            <path d="M${wx} 206 L${wx} 182 C${wx} 174 ${wx + 22} 174 ${wx + 22} 182 L${wx + 22} 206 Z" fill="#FFE066"/>
            <path d="M${wx + 2} 184 C${wx + 2} 178 ${wx + 12} 178 ${wx + 12} 184 L${wx + 12} 194 L${wx + 2} 194 Z" fill="#FFF7DC" opacity="0.8"/>
            <line x1="${wx + 11}" y1="176" x2="${wx + 11}" y2="206" stroke="#702E1C" stroke-width="2"/>
            <line x1="${wx}" y1="192" x2="${wx + 22}" y2="192" stroke="#702E1C" stroke-width="2"/>
          `).join('')}
        </g>
        <!-- Meshing Interlocked Brass & Cyan Factory Gears -->
        <g transform="translate(154, 134)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="24" fill="none" stroke="#FFB800" stroke-width="10" stroke-dasharray="10 6"/>
            <circle cx="0" cy="0" r="18" fill="#FFB800"/>
            <circle cx="0" cy="0" r="9" fill="#3B4E78"/>
            <circle cx="0" cy="0" r="4" fill="#FFF7DC"/>
          </g>
        </g>
        <g transform="translate(194, 146)">
          <g class="kz-spin-slow" style="animation-direction:reverse">
            <circle cx="0" cy="0" r="15" fill="none" stroke="#00D4E6" stroke-width="7" stroke-dasharray="7 5"/>
            <circle cx="0" cy="0" r="11" fill="#00D4E6"/>
            <circle cx="0" cy="0" r="5" fill="#182C54"/>
          </g>
        </g>
        ${kzBird(62, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(278, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #071 Age of Democratic Revolutions — Fluted Copper Liberty Torch, Roaring Flame & Waving Tricolor Banner
    case 71:
      return `
        ${kzGlow(uid, 170, 92, 92, '#FFE066', 0.4)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#3A86FF', '#182C54', 'city', id)}
        <!-- Waving Tricolor Banner with Golden Pole, Finial & Silk Fold Shadows -->
        <g transform="translate(174, 126)">
          <g class="kz-sway">
            <path d="M0 2 Q52 -14 96 4 L96 52 Q52 34 0 50 Z" fill="#3A86FF"/>
            <path d="M32 -4 Q54 -8 64 -2 L64 46 Q54 40 32 44 Z" fill="#FFFFFF"/>
            <path d="M64 -2 Q80 0 96 4 L96 52 Q80 48 64 46 Z" fill="#FF3D5A"/>
            <!-- Subtle fabric wave shadow -->
            <path d="M44 -5 Q58 -6 66 -1 L66 47 Q58 42 44 43 Z" fill="#182C54" opacity="0.14"/>
            <path d="M0 2 Q52 -14 96 4" stroke="#FFF7DC" stroke-width="2" fill="none" opacity="0.55"/>
          </g>
        </g>
        <!-- Iconic Raised Fluted Patina-Copper Liberty Torch with Crown Gallery & Layered Flame -->
        <g>
          <!-- Fluted tapering torch handle (3-tone patina turquoise) -->
          <polygon points="158,244 154,132 186,132 182,244" fill="#00D4E6"/>
          <polygon points="158,244 154,132 166,132 167,244" fill="#6BF0FF" opacity="0.72"/>
          <polygon points="172,132 186,132 182,244 172,244" fill="#0088B8" opacity="0.72"/>
          <!-- Vertical fluting grooves & gold grip rings -->
          <line x1="165" y1="142" x2="166" y2="236" stroke="#006D94" stroke-width="2" opacity="0.45"/>
          <line x1="175" y1="142" x2="174" y2="236" stroke="#006D94" stroke-width="2" opacity="0.45"/>
          <rect x="155" y="198" width="30" height="8" rx="4" fill="#FFB800"/>
          <!-- Ornate Golden Torch Gallery Balcony -->
          <path d="M140 132 L200 132 L188 144 L152 144 Z" fill="#FFB800"/>
          <ellipse cx="170" cy="130" rx="32" ry="9.5" fill="#FFB800"/>
          <ellipse cx="170" cy="129" rx="28" ry="6.5" fill="#FFE066"/>
          <ellipse cx="170" cy="129" rx="20" ry="4" fill="#FF6B2B"/>
          <!-- Layered Roaring Liberty Flame -->
          <g class="kz-flame">
            <path d="M170 54 C202 82 200 118 170 130 C140 118 138 82 170 54 Z" fill="#FF4D29"/>
            <path d="M170 70 C192 92 190 118 170 128 C150 118 148 92 170 70 Z" fill="#FFB800"/>
            <path d="M170 88 C182 102 182 118 170 125 C158 118 158 102 170 88 Z" fill="#FFF7DC"/>
          </g>
        </g>
        ${kzBird(84, 218, 0.86, '#3A86FF', '#00F5D4', '#FFB800', false, 'none')}
        ${kzBird(256, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #073 Invention of Vaccination — Faceted Emerald Immune Shield, Medical Cross & Glass Vaccine Vial
    case 73:
      return `
        ${kzGlow(uid, 170, 140, 98, '#00E07A', 0.34)}
        ${kzSparkles(id, '#7CFF6B', '#6BF0FF')}
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Multi-Layered Faceted Emerald Protective Immune Shield with Gold Trim & Glass Vial -->
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <!-- Outer radiant shield halo -->
            <path d="M0 -68 C30 -64 56 -50 60 -38 C62 18 36 58 0 74 C-36 58 -62 18 -60 -38 C-56 -50 -30 -64 0 -68 Z" fill="#7CFF6B" opacity="0.22"/>
            <!-- Golden bevel shield border -->
            <path d="M0 -64 C28 -60 52 -47 56 -36 C58 16 34 55 0 70 C-34 55 -58 16 -56 -36 C-52 -47 -28 -60 0 -64 Z" fill="#FFB800"/>
            <!-- Emerald shield body (3-tone faceted) -->
            <path d="M0 -57 C24 -53 45 -42 49 -32 C51 14 29 48 0 62 C-29 48 -51 14 -49 -32 C-45 -42 -24 -53 0 -57 Z" fill="#00E07A"/>
            <!-- Left sunlit facet highlight -->
            <path d="M0 -57 C-24 -53 -45 -42 -49 -32 C-51 -6 -42 18 -26 36 C-34 12 -34 -14 -24 -36 C-16 -46 -6 -52 0 -57 Z" fill="#7CFF6B" opacity="0.65"/>
            <!-- Right deep-emerald terminator shadow -->
            <path d="M0 -57 C24 -53 45 -42 49 -32 C51 14 29 48 0 62 L0 -57 Z" fill="#009E60" opacity="0.52"/>
            <!-- Crisp embossed white medical cross with subtle shadow -->
            <g transform="translate(2, 3)" opacity="0.24">
              <rect x="-11" y="-28" width="22" height="56" rx="7" fill="#063B32"/>
              <rect x="-28" y="-11" width="56" height="22" rx="7" fill="#063B32"/>
            </g>
            <rect x="-11" y="-28" width="22" height="56" rx="7" fill="#FFFFFF"/>
            <rect x="-28" y="-11" width="56" height="22" rx="7" fill="#FFFFFF"/>
            <rect x="-8" y="-25" width="7" height="20" rx="3" fill="#E6FAFF"/>
            <!-- Floating Glass Vaccine Vial & Brass Cap Orbiting Bottom-Right -->
            <g transform="translate(52, 24) rotate(18)">
              <rect x="-10" y="-16" width="20" height="32" rx="6" fill="#E6FAFF" stroke="#00D4E6" stroke-width="2.5"/>
              <rect x="-8" y="-2" width="16" height="16" rx="4" fill="#00F5D4"/>
              <rect x="-7" y="-23" width="14" height="8" rx="2.5" fill="#FFB800"/>
              <line x1="-5" y1="-12" x2="-5" y2="10" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity="0.8"/>
            </g>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #074 Volta's Electric Battery — Stacked Copper & Zinc Voltaic Pile, Guide Rods & Crackling Arcs
    case 74:
      return `
        ${kzGlow(uid, 170, 140, 98, '#FFE066', 0.34)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#2A467D', '#122142', 'city', id)}
        <!-- Iconic Stacked Metal Discs of Volta's Pile with Wooden Guide Rods, Brass Terminals & Electric Arcs -->
        <g transform="translate(170, 224)">
          <!-- Mahogany insulator base pedestal -->
          <rect x="-56" y="-4" width="112" height="18" rx="6" fill="#73391E"/>
          <rect x="-56" y="-4" width="112" height="5" rx="2.5" fill="#A65A33" opacity="0.7"/>
          <!-- Flanking vertical glass/wooden guide rods -->
          <rect x="-48" y="-136" width="6" height="134" rx="3" fill="#B8EEFF" opacity="0.55"/>
          <rect x="42" y="-136" width="6" height="134" rx="3" fill="#B8EEFF" opacity="0.55"/>
          <!-- 7 Alternating 3-Tone Copper & Zinc Discs with Brine-Soaked Turquoise Felt Pads -->
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => `
            <g transform="translate(0, ${-i * 18})">
              <rect x="-42" y="-15" width="84" height="14" rx="7" fill="${i % 2 === 0 ? '#FF8C42' : '#9BB3DE'}"/>
              <!-- Left sunlit highlight -->
              <rect x="-38" y="-13" width="28" height="4.5" rx="2" fill="${i % 2 === 0 ? '#FFE09E' : '#EBF4FF'}" opacity="0.8"/>
              <!-- Right terminator shadow -->
              <rect x="12" y="-15" width="30" height="14" rx="6" fill="${i % 2 === 0 ? '#B54814' : '#5D7299'}" opacity="0.62"/>
              <!-- Brine-soaked electrolyte felt pad -->
              <rect x="-36" y="-18" width="72" height="4.5" rx="2" fill="#00F5D4" opacity="0.85"/>
            </g>
          `).join('')}
          <!-- Top Brass Cap & Positive/Negative Terminals -->
          <rect x="-20" y="-140" width="40" height="10" rx="5" fill="#FFB800"/>
          <circle cx="0" cy="-144" r="6" fill="#FFE066"/>
          <!-- Crackling Electric Wire Loops & Jagged Lightning Sparks -->
          <path d="M42 -128 C90 -114 90 -16 42 -6" fill="none" stroke="#FFE066" stroke-width="8" opacity="0.22"/>
          <path class="kz-dash" d="M42 -128 C90 -114 90 -16 42 -6" fill="none" stroke="#FFE066" stroke-width="4.5" stroke-dasharray="10 6" stroke-linecap="round"/>
          <path d="M-42 -128 C-90 -114 -90 -16 -42 -6" fill="none" stroke="#00F5D4" stroke-width="8" opacity="0.22"/>
          <path class="kz-dash" d="M-42 -128 C-90 -114 -90 -16 -42 -6" fill="none" stroke="#00F5D4" stroke-width="4.5" stroke-dasharray="10 6" stroke-linecap="round"/>
          <!-- Top spark bolt -->
          <path class="kz-pulse-soft" d="M-12 -156 L-2 -148 L-8 -144 L4 -136" stroke="#FFF7DC" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </g>
        ${kzBird(74, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #076 Invention of Photography — Mahogany Tripod, Pleated Bellows Camera, Brass Lens & Flash Burst
    case 76:
      return `
        ${kzGlow(uid, 170, 134, 96, '#6BF0FF', 0.34)}
        ${kzSparkles(id, '#FFFFFF', '#FFE066')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Mahogany Tripod Legs with Brass Clamps & Feet -->
        <g>
          <line x1="170" y1="186" x2="114" y2="246" stroke="#8C4227" stroke-width="9" stroke-linecap="round"/>
          <line x1="170" y1="186" x2="114" y2="246" stroke="#C97E50" stroke-width="3" stroke-linecap="round"/>
          <line x1="170" y1="186" x2="226" y2="246" stroke="#6B3423" stroke-width="9" stroke-linecap="round"/>
          <line x1="170" y1="186" x2="170" y2="248" stroke="#59221A" stroke-width="7.5" stroke-linecap="round"/>
          <rect x="148" y="182" width="44" height="10" rx="5" fill="#FFB800"/>
        </g>
        <!-- Vintage Accordion Bellows Camera Body, Brass Fittings & Multi-Element Glass Lens -->
        <g>
          <!-- Accordion pleated leather bellows peeking behind front plate -->
          <rect x="104" y="122" width="132" height="58" rx="8" fill="#2A1B3D"/>
          ${[112, 224].map((bx) => `
            <line x1="${bx}" y1="126" x2="${bx}" y2="176" stroke="#5C4D7D" stroke-width="3" stroke-dasharray="6 4"/>
          `).join('')}
          <!-- Main mahogany front standard (3-tone cel shaded) -->
          <rect x="114" y="112" width="112" height="76" rx="14" fill="#A65A33"/>
          <rect x="114" y="112" width="32" height="76" rx="12" fill="#D4844A" opacity="0.65"/>
          <rect x="174" y="112" width="52" height="76" rx="12" fill="#6E321B" opacity="0.72"/>
          <!-- Brass corner brackets & top viewfinder -->
          <rect x="156" y="100" width="28" height="14" rx="5" fill="#FFB800"/>
          <rect x="162" y="103" width="16" height="8" rx="3" fill="#6BF0FF"/>
          <circle cx="124" cy="122" r="3" fill="#FFB800"/>
          <circle cx="216" cy="122" r="3" fill="#FFB800"/>
          <circle cx="124" cy="178" r="3" fill="#FFB800"/>
          <circle cx="216" cy="178" r="3" fill="#FFB800"/>
          <!-- Multi-Element Brass & Deep-Indigo Glass Camera Lens -->
          <circle cx="170" cy="150" r="32" fill="#FFB800"/>
          <path d="M148 128 A32 32 0 0 1 192 128" stroke="#FFF7DC" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.75"/>
          <circle cx="170" cy="150" r="26" fill="#182C54"/>
          <circle cx="170" cy="150" r="19" fill="#00B4D8"/>
          <circle cx="170" cy="150" r="11" fill="#0B1E3D"/>
          <!-- Specular lens reflections -->
          <circle cx="162" cy="142" r="6" fill="#FFFFFF" opacity="0.88"/>
          <circle cx="177" cy="158" r="3" fill="#6BF0FF" opacity="0.85"/>
          <!-- Vintage Flash Powder Pan & Starburst Flash Puff -->
          <rect x="208" y="102" width="8" height="12" rx="2" fill="#FFB800"/>
          <rect x="198" y="98" width="28" height="6" rx="3" fill="#FFE066"/>
          <g class="kz-pulse-soft" transform="translate(212, 86)">
            <circle cx="0" cy="0" r="20" fill="#FFF3B0" opacity="0.55"/>
            <polygon points="0,-24 5,-6 22,0 5,6 0,24 -5,6 -22,0 -5,-6" fill="#FFFFFF"/>
            <circle cx="0" cy="0" r="8" fill="#FFE066"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #077 Electromagnetic Induction — Wound Copper Solenoid Bobbin, Sliding N/S Magnet & Field Rings
    case 77:
      return `
        ${kzGlow(uid, 170, 140, 98, '#00F5D4', 0.34)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#1C3564', '#0D1B36', 'cosmic', id)}
        <!-- Glowing Concentric Magnetic Flux Field Loops -->
        <ellipse class="kz-dash" cx="170" cy="146" rx="98" ry="46" fill="none" stroke="#00F5D4" stroke-width="3.5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <ellipse class="kz-dash" cx="170" cy="146" rx="70" ry="66" fill="none" stroke="#FF4D79" stroke-width="3" stroke-dasharray="8 8" stroke-linecap="round"/>
        <!-- Wooden Solenoid Bobbin Flanges & Wound Copper Wire Coil (3-Tone) -->
        <g>
          <!-- Wooden bobbin flanges & brass binding posts -->
          <rect x="114" y="108" width="12" height="76" rx="5" fill="#8C4227"/>
          <rect x="214" y="108" width="12" height="76" rx="5" fill="#6B3423"/>
          <circle cx="120" cy="192" r="5" fill="#FFB800"/>
          <circle cx="220" cy="192" r="5" fill="#FFB800"/>
          <!-- Coil core shadow -->
          <rect x="124" y="116" width="92" height="60" rx="12" fill="#B54814"/>
          <!-- Individual 3-tone wound copper solenoid turns -->
          ${[-34, -20, -6, 8, 22, 36].map((cx) => `
            <rect x="${170 + cx - 5}" y="112" width="10" height="68" rx="5" fill="#FF8C42"/>
            <rect x="${170 + cx - 3}" y="115" width="4" height="24" rx="2" fill="#FFE09E" opacity="0.8"/>
            <rect x="${170 + cx}" y="156" width="5" height="22" rx="2" fill="#9E3A10" opacity="0.65"/>
          `).join('')}
        </g>
        <!-- Sliding 3-Tone Bar Magnet (North Crimson / South Cobalt) with Specular Rim -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <rect x="-66" y="-11" width="132" height="26" rx="9" fill="#0B1120" opacity="0.35"/>
            <!-- North Pole (Red) -->
            <path d="M-66 -4 C-66 -10 -62 -14 -56 -14 L0 -14 L0 14 L-56 14 C-62 14 -66 10 -66 4 Z" fill="#FF3D5A"/>
            <rect x="-60" y="-11" width="56" height="5" rx="2.5" fill="#FF85A1" opacity="0.75"/>
            <!-- South Pole (Blue) -->
            <path d="M0 -14 L56 -14 C62 -14 66 -10 66 -4 L66 4 C66 10 62 14 56 14 L0 14 Z" fill="#3A86FF"/>
            <rect x="4" y="-11" width="56" height="5" rx="2.5" fill="#6BF0FF" opacity="0.75"/>
            <!-- Bold N / S pole labels -->
            <text x="-44" y="6" fill="#FFFFFF" font-size="15" font-weight="800" font-family="Fredoka,sans-serif">N</text>
            <text x="34" y="6" fill="#FFFFFF" font-size="15" font-weight="800" font-family="Fredoka,sans-serif">S</text>
          </g>
        </g>
        ${kzBird(76, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(264, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #078 The Electric Telegraph — Twin Cross-Arm Poles, Glass Insulators, Morse Wire & Brass Key
    case 78:
      return `
        ${kzGlow(uid, 170, 118, 96, '#00F5D4', 0.32)}
        ${seamlessGround(uid, '#3B4E78', '#182C54', 'hills', id)}
        <!-- Twin Wooden Telegraph Poles with Cross-Arms & Cyan Glass Insulators -->
        ${[82, 258].map((px) => `
          <g>
            <rect x="${px - 6}" y="94" width="12" height="150" rx="5" fill="#8C4227"/>
            <rect x="${px - 6}" y="94" width="4.5" height="150" rx="2" fill="#B5653B" opacity="0.7"/>
            <rect x="${px - 26}" y="108" width="52" height="8" rx="4" fill="#A65332"/>
            <rect x="${px - 20}" y="124" width="40" height="6" rx="3" fill="#8C4227"/>
            <!-- Cyan glass bell insulators -->
            <rect x="${px - 22}" y="101" width="7" height="8" rx="3" fill="#6BF0FF"/>
            <rect x="${px + 15}" y="101" width="7" height="8" rx="3" fill="#6BF0FF"/>
            <circle cx="${px - 18.5}" cy="103" r="1.8" fill="#FFFFFF"/>
            <circle cx="${px + 18.5}" cy="103" r="1.8" fill="#FFFFFF"/>
          </g>
        `).join('')}
        <!-- Singing Electric Morse-Code Telegraph Lines (Dots & Dashes) -->
        <path d="M82 108 Q170 144 258 108" fill="none" stroke="#6BF0FF" stroke-width="3" opacity="0.65"/>
        <path class="kz-dash" d="M82 108 Q170 144 258 108" fill="none" stroke="#FFE066" stroke-width="5.5" stroke-dasharray="5 8 16 8" stroke-linecap="round"/>
        <path d="M82 126 Q170 156 258 126" fill="none" stroke="#00F5D4" stroke-width="2.2" opacity="0.45"/>
        <!-- Detailed Mahogany & Brass Morse Telegraph Key on Pedestal -->
        <g transform="translate(170, 212)">
          <!-- Beveled mahogany plinth (3-tone) -->
          <rect x="-46" y="0" width="92" height="24" rx="8" fill="#6B3423"/>
          <rect x="-46" y="0" width="92" height="7" rx="4" fill="#9E5632"/>
          <rect x="10" y="0" width="36" height="24" rx="6" fill="#421C14" opacity="0.65"/>
          <!-- Brass binding posts & contact anvil -->
          <rect x="-36" y="-8" width="10" height="10" rx="3" fill="#FFB800"/>
          <rect x="24" y="-8" width="12" height="10" rx="3" fill="#FFB800"/>
          <circle cx="30" cy="-10" r="4" fill="#00F5D4" class="kz-pulse-soft"/>
          <!-- Central brass fulcrum pivot -->
          <rect x="-8" y="-22" width="16" height="24" rx="4" fill="#D97706"/>
          <circle cx="0" cy="-16" r="4.5" fill="#FFF7DC"/>
          <!-- Brass lever bar & crimson finger-tap knob -->
          <rect x="-34" y="-20" width="68" height="9" rx="4.5" fill="#FFB800"/>
          <rect x="-32" y="-19" width="44" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
          <ellipse cx="26" cy="-24" rx="12" ry="7.5" fill="#FF3D5A"/>
          <ellipse cx="23" cy="-26" rx="5.5" ry="2.8" fill="#FF85A1" opacity="0.75"/>
        </g>
        ${kzBird(110, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(232, 220, 0.82, '#FFE066', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    default:
      return null;
  }
}
