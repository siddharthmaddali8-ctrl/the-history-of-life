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
} from './helpers.js?v=19';

export function renderMonumentScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #013 Göbekli Tepe Megaliths — Iconic T-Shaped Carved Limestone Pillars in Stone Ring
    case 13:
      return `
        ${kzGlow(uid, 170, 148, 92, '#FFB800', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzMountainRange(12, 168, '#2B224C', '#3F3069', '#FFD1A9')}
        <!-- Sunken circular dry-stone enclosure wall with layered masonry courses -->
        <path d="M26 260 C68 214 122 204 170 206 C218 208 272 214 314 260 Z" fill="#6E5A54" opacity="0.92"/>
        <path d="M40 260 C78 224 126 215 170 217 C214 219 262 224 300 260 Z" fill="#54423E" opacity="0.85"/>
        <!-- Dry-stone ring bench & staggered stone blocks -->
        <path d="M52 246 Q170 210 288 246" stroke="#A68C7B" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.72"/>
        <path d="M56 244 Q170 208 284 244" stroke="#E8D2B8" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.55"/>
        <g fill="#8C7368" opacity="0.75">
          <rect x="64" y="230" width="18" height="6" rx="2"/>
          <rect x="94" y="221" width="22" height="6" rx="2"/>
          <rect x="224" y="221" width="22" height="6" rx="2"/>
          <rect x="258" y="230" width="18" height="6" rx="2"/>
        </g>
        <!-- Outer perimeter T-pillars (4 recessed stone monoliths with 3-tone cel-shading) -->
        <g>
          <!-- Far-left T-pillar -->
          <ellipse cx="52" cy="240" rx="14" ry="3.5" fill="#2A1D2E" opacity="0.35"/>
          <rect x="46" y="182" width="12" height="58" rx="2" fill="#B59572"/>
          <rect x="53" y="182" width="5" height="58" rx="1" fill="#8C6E4F"/>
          <rect x="38" y="172" width="28" height="12" rx="3" fill="#CFAF8B"/>
          <rect x="54" y="172" width="12" height="12" rx="2" fill="#A68663"/>
          <rect x="40" y="173" width="16" height="2" rx="1" fill="#FFF7DC" opacity="0.65"/>
          <!-- Mid-left T-pillar -->
          <ellipse cx="84" cy="240" rx="18" ry="4" fill="#2A1D2E" opacity="0.4"/>
          <rect x="74" y="168" width="18" height="72" rx="2.5" fill="#C9A882"/>
          <rect x="84" y="168" width="8" height="72" rx="1.5" fill="#9E7D5A"/>
          <rect x="74" y="170" width="18" height="5" fill="#6E5238" opacity="0.45"/>
          <rect x="64" y="154" width="38" height="16" rx="3.5" fill="#E3C7A3"/>
          <rect x="86" y="154" width="16" height="16" rx="2.5" fill="#B89772"/>
          <rect x="66" y="155.5" width="22" height="2.5" rx="1.2" fill="#FFF7DC" opacity="0.78"/>
          <rect x="77" y="192" width="10" height="4" rx="1.5" fill="#8C5332" opacity="0.7"/>
          <!-- Mid-right T-pillar -->
          <ellipse cx="256" cy="240" rx="18" ry="4" fill="#2A1D2E" opacity="0.4"/>
          <rect x="248" y="168" width="18" height="72" rx="2.5" fill="#C9A882"/>
          <rect x="258" y="168" width="8" height="72" rx="1.5" fill="#9E7D5A"/>
          <rect x="248" y="170" width="18" height="5" fill="#6E5238" opacity="0.45"/>
          <rect x="238" y="154" width="38" height="16" rx="3.5" fill="#E3C7A3"/>
          <rect x="260" y="154" width="16" height="16" rx="2.5" fill="#B89772"/>
          <rect x="240" y="155.5" width="22" height="2.5" rx="1.2" fill="#FFF7DC" opacity="0.78"/>
          <rect x="251" y="192" width="10" height="4" rx="1.5" fill="#8C5332" opacity="0.7"/>
          <!-- Far-right T-pillar -->
          <ellipse cx="288" cy="240" rx="14" ry="3.5" fill="#2A1D2E" opacity="0.35"/>
          <rect x="282" y="182" width="12" height="58" rx="2" fill="#B59572"/>
          <rect x="289" y="182" width="5" height="58" rx="1" fill="#8C6E4F"/>
          <rect x="274" y="172" width="28" height="12" rx="3" fill="#CFAF8B"/>
          <rect x="290" y="172" width="12" height="12" rx="2" fill="#A68663"/>
          <rect x="276" y="173" width="16" height="2" rx="1" fill="#FFF7DC" opacity="0.65"/>
        </g>
        <!-- Twin Monumental Central T-Shaped Monoliths (Enclosure D) with Carved Animal Reliefs & 3-Tone Cel-Shading -->
        <g>
          <!-- Grounded cast shadows -->
          <ellipse cx="144" cy="244" rx="24" ry="5.5" fill="#2A1D2E" opacity="0.45"/>
          <ellipse cx="204" cy="244" rx="24" ry="5.5" fill="#2A1D2E" opacity="0.45"/>
          <!-- Left Central T-Pillar (Pillar 18) -->
          <rect x="126" y="122" width="28" height="122" rx="3" fill="#DEC099"/>
          <rect x="142" y="122" width="12" height="122" rx="2" fill="#A6845C"/>
          <rect x="126" y="122" width="4" height="122" rx="1.5" fill="#FFF7DC" opacity="0.5"/>
          <rect x="126" y="123" width="28" height="7" fill="#6E4F33" opacity="0.48"/>
          <!-- Pillar Cap with sunlit top-left bevel & cool right facet -->
          <rect x="108" y="94" width="64" height="30" rx="5" fill="#F2DCBE"/>
          <rect x="146" y="94" width="26" height="30" rx="4" fill="#C9A67D"/>
          <rect x="111" y="96" width="38" height="4" rx="2" fill="#FFF7DC" opacity="0.88"/>
          <!-- Carved limestone weathering strata -->
          <rect x="129" y="138" width="12" height="2" rx="1" fill="#9E7952" opacity="0.45"/>
          <rect x="134" y="216" width="14" height="2" rx="1" fill="#8C6843" opacity="0.45"/>
          <!-- Carved Relief: Stylized Fox / Jackal & Solar Belt Motif -->
          <path d="M128 110 L135 104 L142 108 L152 106 L156 112 L144 114 L132 114 Z" fill="#8C5332" opacity="0.78"/>
          <circle cx="140" cy="146" r="5" fill="#FF6B2B"/>
          <path d="M134 146 A6 6 0 0 1 146 146" fill="none" stroke="#FFE066" stroke-width="2" stroke-linecap="round"/>
          <!-- Anthropomorphic carved belt & arms -->
          <rect x="127" y="162" width="26" height="7" rx="2" fill="#8C5332"/>
          <rect x="135" y="163" width="10" height="5" rx="1.5" fill="#FFB800"/>
          <path d="M128 176 L136 184 L144 176 L152 184" fill="none" stroke="#8C5332" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="135" y="192" width="10" height="16" rx="3" fill="#B58A60"/>
          <!-- Right Central T-Pillar (Pillar 31) -->
          <rect x="186" y="122" width="28" height="122" rx="3" fill="#DEC099"/>
          <rect x="202" y="122" width="12" height="122" rx="2" fill="#A6845C"/>
          <rect x="186" y="122" width="4" height="122" rx="1.5" fill="#FFF7DC" opacity="0.5"/>
          <rect x="186" y="123" width="28" height="7" fill="#6E4F33" opacity="0.48"/>
          <!-- Pillar Cap -->
          <rect x="168" y="94" width="64" height="30" rx="5" fill="#F2DCBE"/>
          <rect x="206" y="94" width="26" height="30" rx="4" fill="#C9A67D"/>
          <rect x="171" y="96" width="38" height="4" rx="2" fill="#FFF7DC" opacity="0.88"/>
          <!-- Carved Relief: Stylized Crane / Bull-Head & Crescent Motif -->
          <path d="M188 106 Q200 116 212 106" fill="none" stroke="#8C5332" stroke-width="3" stroke-linecap="round"/>
          <circle cx="200" cy="112" r="3.5" fill="#8C5332"/>
          <circle cx="200" cy="146" r="5" fill="#00E07A"/>
          <path d="M194 146 A6 6 0 0 1 206 146" fill="none" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round"/>
          <!-- Carved belt & geometric chevrons -->
          <rect x="187" y="162" width="26" height="7" rx="2" fill="#8C5332"/>
          <rect x="195" y="163" width="10" height="5" rx="1.5" fill="#00D4E6"/>
          <path d="M188 176 L196 184 L204 176 L212 184" fill="none" stroke="#8C5332" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <rect x="195" y="192" width="10" height="16" rx="3" fill="#B58A60"/>
        </g>
        ${seamlessGround(uid, '#B5835A', '#5C3D2E', 'desert', id)}
        <!-- Glowing solstice fire bowls & carved limestone relief offering stone -->
        <g transform="translate(170, 232)">
          <rect x="-14" y="2" width="28" height="10" rx="3" fill="#7D6A5C"/>
          <path class="kz-flame" d="M0 -12 C6 -4 6 2 0 4 C-6 2 -6 -4 0 -12 Z" fill="#FFB800"/>
          <circle cx="0" cy="-2" r="2.2" fill="#FFF7DC"/>
        </g>
        <g stroke="#FFE066" stroke-width="1.2" stroke-dasharray="3 6" opacity="0.45" fill="none">
          <path d="M58 96 Q170 52 282 96"/>
        </g>
        ${kzBird(88, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none', 'hoopoe')}
        ${kzBird(254, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'spiky')}
      `;

    // #014 Walled Town of Jericho — Iconic Round Stone Tower of Jericho + Crenellated Stone Wall + Oasis
    case 14:
      return `
        ${kzGlow(uid, 256, 74, 58, '#FFB800', 0.32)}
        <circle cx="256" cy="74" r="24" fill="#FFB800"/>
        <circle cx="256" cy="74" r="16" fill="#FFF3B0" opacity="0.65"/>
        ${kzCloud(84, 66, 0.85, '#FFE066', 0.18)}
        <!-- Distant Judean desert hills -->
        <path d="M10 260 C56 202 118 192 178 214 C236 234 282 198 332 260 Z" fill="#5A3E36" opacity="0.72"/>
        <!-- Massive Stone Defensive Perimeter Wall flanking both sides -->
        <rect x="30" y="176" width="98" height="70" rx="4" fill="#B09070"/>
        <rect x="30" y="176" width="98" height="6" rx="2" fill="#FFF7DC" opacity="0.62"/>
        <rect x="30" y="224" width="98" height="22" fill="#6E553D" opacity="0.48"/>
        <rect x="212" y="176" width="98" height="70" rx="4" fill="#8C7154"/>
        <rect x="212" y="176" width="98" height="6" rx="2" fill="#DEC4A4" opacity="0.52"/>
        <rect x="212" y="224" width="98" height="22" fill="#4D3928" opacity="0.55"/>
        <!-- Staggered ashlar masonry blocks on perimeter walls -->
        <g fill="#7A5E45" opacity="0.45">
          <rect x="40" y="190" width="22" height="8" rx="1.5"/>
          <rect x="72" y="190" width="26" height="8" rx="1.5"/>
          <rect x="52" y="206" width="28" height="8" rx="1.5"/>
          <rect x="88" y="206" width="22" height="8" rx="1.5"/>
          <rect x="224" y="190" width="24" height="8" rx="1.5"/>
          <rect x="260" y="190" width="26" height="8" rx="1.5"/>
          <rect x="236" y="206" width="26" height="8" rx="1.5"/>
          <rect x="272" y="206" width="22" height="8" rx="1.5"/>
        </g>
        <!-- Stone battlements with 3-tone cel-shading -->
        ${[36, 60, 84, 106, 218, 242, 266, 288].map((bx) => `
          <rect x="${bx}" y="164" width="16" height="14" rx="3" fill="#CFAF8E"/>
          <rect x="${bx + 10}" y="164" width="6" height="14" rx="2" fill="#85684C" opacity="0.6"/>
          <rect x="${bx + 1}" y="164" width="14" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
        `).join('')}
        <!-- Grounded cast shadow behind/under tower -->
        <ellipse cx="174" cy="245" rx="58" ry="8" fill="#3B241A" opacity="0.45"/>
        <!-- Iconic Round Tapered Stone Tower of Jericho (8.5m Neolithic watchtower) -->
        <polygon points="120,244 134,104 206,104 220,244" fill="#C9AA86"/>
        <!-- Sunlit left curvature highlight -->
        <polygon points="120,244 134,104 152,104 144,244" fill="#E8CCA8"/>
        <polygon points="124,244 137,104 142,104 131,244" fill="#FFF7DC" opacity="0.45"/>
        <!-- Cool deep-umber right shadow curvature -->
        <polygon points="174,104 206,104 220,244 174,244" fill="#997B5C"/>
        <polygon points="192,104 206,104 220,244 200,244" fill="#735840" opacity="0.65"/>
        <!-- Curved horizontal stone masonry rings & dressed stones on the round tower -->
        <path d="M132 132 Q170 139 208 132" stroke="#755A42" stroke-width="2.5" fill="none" opacity="0.55"/>
        <path d="M129 158 Q170 165 211 158" stroke="#755A42" stroke-width="2.5" fill="none" opacity="0.55"/>
        <path d="M126 184 Q170 191 214 184" stroke="#755A42" stroke-width="2.5" fill="none" opacity="0.55"/>
        <path d="M123 210 Q170 217 217 210" stroke="#755A42" stroke-width="2.5" fill="none" opacity="0.5"/>
        <!-- Individual protruding stone course accents -->
        <g fill="#E8CCA8" opacity="0.65">
          <rect x="138" y="140" width="14" height="7" rx="2"/>
          <rect x="134" y="168" width="16" height="7" rx="2"/>
          <rect x="132" y="194" width="14" height="7" rx="2"/>
        </g>
        <g fill="#6B5039" opacity="0.5">
          <rect x="184" y="142" width="16" height="7" rx="2"/>
          <rect x="188" y="168" width="16" height="7" rx="2"/>
          <rect x="190" y="194" width="16" height="7" rx="2"/>
        </g>
        <!-- Tower battlement crown with sunlit cornice & merlons -->
        <rect x="128" y="106" width="84" height="5" fill="#5E4532" opacity="0.45"/>
        <rect x="126" y="94" width="88" height="14" rx="3.5" fill="#DEC29E"/>
        <rect x="174" y="94" width="40" height="14" rx="3" fill="#B09070"/>
        <rect x="128" y="95" width="48" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.82"/>
        ${[130, 150, 170, 190].map((mx) => `
          <rect x="${mx}" y="84" width="14" height="11" rx="2.5" fill="${mx >= 170 ? '#B59472' : '#E8CCA8'}"/>
          <rect x="${mx + 1}" y="84.5" width="11" height="2.5" rx="1" fill="#FFF7DC" opacity="0.72"/>
        `).join('')}
        <!-- Recessed stair slit window with warm inner torchlight glow -->
        <rect x="162" y="138" width="16" height="30" rx="8" fill="#2A1A18"/>
        <rect x="165" y="146" width="10" height="20" rx="5" fill="#FF8C42" opacity="0.48"/>
        <circle cx="170" cy="158" r="3.5" fill="#FFE066" opacity="0.85"/>
        <!-- Arched Ground Portal with Stone Voussoir Rim & Steps -->
        <path d="M154 244 L154 214 C154 198 186 198 186 214 L186 244 Z" fill="#8C6D50"/>
        <path d="M158 244 L158 216 C158 203 182 203 182 216 L182 244 Z" fill="#241614"/>
        <path d="M162 244 L162 224 C162 216 178 216 178 224 L178 244 Z" fill="#FF8C42" opacity="0.32"/>
        <rect x="150" y="240" width="40" height="5" rx="2" fill="#DEC29E"/>
        <!-- Desert Oasis Spring & Palms -->
        ${kzTree(46, 240, 0.9, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#D9A760', '#8C5E3C', 'desert', id)}
        <!-- Shimmering Jericho spring water pool with concentric ripples -->
        <ellipse cx="170" cy="252" rx="54" ry="7.5" fill="#0096C7" opacity="0.9"/>
        <ellipse cx="168" cy="251" rx="36" ry="4.6" fill="#48CAE4" opacity="0.92"/>
        <ellipse cx="162" cy="250" rx="15" ry="2" fill="#FFF7DC" opacity="0.78"/>
        <!-- Oasis spring amphorae & glowing watch-tower parapet brazier -->
        <g transform="translate(68, 234)">
          <ellipse cx="0" cy="4" rx="12" ry="3.5" fill="#180E24" opacity="0.4"/>
          <path d="M-7 -6 C-10 0 -8 6 0 6 C8 6 10 0 7 -6 Z" fill="#C97E50"/>
          <rect x="-5" y="-9" width="10" height="3" rx="1.5" fill="#FFE0A3"/>
        </g>
        <circle class="kz-pulse-soft" cx="170" cy="96" r="6" fill="#FFE066" opacity="0.55"/>
        ${kzBird(94, 216, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'helmet', 'pigeon')}
        ${kzBird(248, 216, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none', 'parrot')}
      `;

    // #015 Çatalhöyük Rooftop City — Tightly Packed Stepped Mudbrick Houses + Rooftop Hatches & Ladders!
    case 15:
      return `
        ${kzGlow(uid, 170, 140, 92, '#FF8C42', 0.26)}
        ${kzCloud(260, 62, 0.85, '#FFE066', 0.2)}
        <!-- Rising cozy hearth smoke puffs from rooftop openings -->
        <g class="kz-float-up" opacity="0.65" fill="#EBF4FF">
          <circle cx="112" cy="108" r="7.5"/>
          <circle cx="122" cy="92" r="10.5"/>
          <circle cx="218" cy="96" r="8.5"/>
          <circle cx="228" cy="80" r="11.5"/>
        </g>
        <!-- Back Tier Mudbrick Rooftop Houses (honeycomb stepped cluster with 3-tone cel-shading) -->
        <rect x="72" y="128" width="78" height="116" rx="3" fill="#BD7448"/>
        <rect x="122" y="128" width="28" height="116" rx="2" fill="#8C4E2C"/>
        <rect x="72" y="128" width="4" height="116" fill="#FFE0B5" opacity="0.45"/>
        <rect x="68" y="121" width="86" height="10" rx="2.5" fill="#E8AC7E"/>
        <rect x="122" y="121" width="32" height="10" rx="2" fill="#BA7B4E"/>
        <rect x="70" y="122.5" width="54" height="2.5" rx="1" fill="#FFF7DC" opacity="0.8"/>
        <!-- Upper right back house -->
        <rect x="182" y="114" width="86" height="130" rx="3" fill="#CC8052"/>
        <rect x="236" y="114" width="32" height="130" rx="2" fill="#995834"/>
        <rect x="182" y="114" width="4" height="130" fill="#FFE8C2" opacity="0.45"/>
        <rect x="178" y="107" width="94" height="10" rx="2.5" fill="#F2BE94"/>
        <rect x="236" y="107" width="36" height="10" rx="2" fill="#C4885C"/>
        <rect x="180" y="108.5" width="60" height="2.5" rx="1" fill="#FFF7DC" opacity="0.82"/>
        <!-- Protruding round roof timber beam ends under upper eaves -->
        <g fill="#5C2D1E">
          ${[80, 96, 112, 128, 190, 206, 222, 238, 254].map((rx) => `<circle cx="${rx}" cy="${rx < 150 ? 133 : 119}" r="2.6"/>`).join('')}
        </g>
        <!-- Front Overlapping Honeycomb Adobe Houses (no streets! with 3-tone shading & beam ends) -->
        <!-- Front Left House -->
        <rect x="42" y="174" width="90" height="74" rx="3" fill="#D99062"/>
        <rect x="104" y="174" width="28" height="74" rx="2" fill="#A8653E"/>
        <rect x="42" y="174" width="4" height="74" fill="#FFE8C2" opacity="0.5"/>
        <rect x="42" y="176" width="90" height="6" fill="#6B381E" opacity="0.38"/>
        <rect x="38" y="167" width="98" height="10" rx="2.5" fill="#F5C79E"/>
        <rect x="104" y="167" width="32" height="10" rx="2" fill="#C99267"/>
        <rect x="40" y="168.5" width="64" height="2.5" rx="1" fill="#FFF7DC" opacity="0.82"/>
        <!-- Front Center Hero House -->
        <rect x="126" y="154" width="98" height="94" rx="3" fill="#CF8354"/>
        <rect x="194" y="154" width="30" height="94" rx="2" fill="#9E5A35"/>
        <rect x="126" y="154" width="4" height="94" fill="#FFE8C2" opacity="0.5"/>
        <rect x="126" y="156" width="98" height="6" fill="#6B381E" opacity="0.4"/>
        <rect x="122" y="147" width="106" height="10" rx="2.5" fill="#F2BC8F"/>
        <rect x="194" y="147" width="34" height="10" rx="2" fill="#C4885A"/>
        <rect x="124" y="148.5" width="70" height="2.5" rx="1" fill="#FFF7DC" opacity="0.85"/>
        <!-- Front Right House -->
        <rect x="218" y="176" width="80" height="72" rx="3" fill="#BA6E43"/>
        <rect x="272" y="176" width="26" height="72" rx="2" fill="#874828"/>
        <rect x="218" y="178" width="80" height="6" fill="#5C2D18" opacity="0.38"/>
        <rect x="214" y="169" width="88" height="10" rx="2.5" fill="#E6A97C"/>
        <rect x="272" y="169" width="30" height="10" rx="2" fill="#B57A50"/>
        <rect x="216" y="170.5" width="56" height="2.5" rx="1" fill="#FFF7DC" opacity="0.78"/>
        <!-- Protruding front timber beam ends -->
        <g fill="#5C2D1E">
          ${[52, 68, 84, 100].map((rx) => `<circle cx="${rx}" cy="179" r="2.4"/>`).join('')}
          ${[136, 152, 168, 184, 200].map((rx) => `<circle cx="${rx}" cy="159" r="2.5"/>`).join('')}
          ${[228, 244, 260, 276].map((rx) => `<circle cx="${rx}" cy="181" r="2.4"/>`).join('')}
        </g>
        <!-- Mudbrick courses & plaster patches -->
        <g fill="#8C492B" opacity="0.38">
          <rect x="52" y="194" width="18" height="5" rx="1.5"/>
          <rect x="76" y="206" width="20" height="5" rx="1.5"/>
          <rect x="136" y="176" width="18" height="5" rx="1.5"/>
          <rect x="232" y="198" width="22" height="5" rx="1.5"/>
          <rect x="244" y="212" width="18" height="5" rx="1.5"/>
        </g>
        <!-- Rooftop clay grain jars & woven baskets -->
        <ellipse cx="110" cy="119" rx="7" ry="4.5" fill="#D95D39"/>
        <rect x="106" y="112" width="8" height="4" rx="1.5" fill="#F29E4C"/>
        <ellipse cx="254" cy="105" rx="8" ry="5" fill="#E8985E"/>
        <!-- Rooftop Entry Hatches with Warm Hearth Glow -->
        <rect x="154" y="148" width="28" height="9" rx="2.5" fill="#2A1814"/>
        <rect x="158" y="151" width="20" height="4.5" rx="1.5" fill="#FF8C42" opacity="0.75"/>
        <rect x="204" y="108" width="28" height="9" rx="2.5" fill="#2A1814"/>
        <rect x="208" y="111" width="20" height="4.5" rx="1.5" fill="#FFB800" opacity="0.75"/>
        <!-- Iconic Wooden Ladders Climbing Onto the Rooftops -->
        <g stroke="#5C2D1E" stroke-width="3.6" stroke-linecap="round">
          <line x1="160" y1="126" x2="146" y2="182"/>
          <line x1="173" y1="126" x2="159" y2="182"/>
          <line x1="158" y1="138" x2="171" y2="138"/>
          <line x1="155" y1="150" x2="168" y2="150"/>
          <line x1="152" y1="162" x2="165" y2="162"/>
          <line x1="149" y="174" x2="162" y2="174"/>
          <line x1="222" y1="88" x2="236" y2="147"/>
          <line x1="235" y1="88" x2="249" y2="147"/>
          <line x1="224" y1="102" x2="237" y2="102"/>
          <line x1="227" y1="115" x2="240" y2="115"/>
          <line x1="230" y1="128" x2="243" y2="128"/>
          <line x1="233" y1="141" x2="246" y2="141"/>
        </g>
        <!-- Painted ochre & crimson Catalhoyuk bull-horn (bucrania) relief + geometric kilim mural -->
        <rect x="148" y="190" width="44" height="34" rx="4" fill="#F2D7B6" opacity="0.88"/>
        <path d="M154 202 Q170 218 186 202" stroke="#D6385C" stroke-width="4" stroke-linecap="round" fill="none"/>
        <circle cx="170" cy="209" r="5" fill="#FFB800"/>
        <path d="M154 219 L162 214 L170 219 L178 214 L186 219" stroke="#C94B2B" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${seamlessGround(uid, '#B56E3E', '#5C2D1E', 'desert', id)}
        <!-- Glowing rooftop hearth smoke wisps & woven Anatolian textiles drying -->
        <g opacity="0.34" fill="none" stroke-linecap="round">
          <path class="kz-float-up" d="M134 114 C126 98 142 84 132 68" stroke="#FFF3D1" stroke-width="4"/>
          <path class="kz-float-up" style="animation-delay:0.8s" d="M214 118 C222 102 206 88 216 72" stroke="#FFE0A3" stroke-width="3.5"/>
        </g>
        <rect x="150" y="164" width="26" height="14" rx="2" fill="#FF4D79" opacity="0.9"/>
        <path d="M153 171 L159 167 L165 171 L171 167 L174 171" stroke="#FFE066" stroke-width="1.8" fill="none"/>
        <!-- Birds perched right on the mudbrick rooftops! -->
        ${kzBird(88, 152, 0.78, '#00E07A', '#009E60', '#FFB800', false, 'none', 'chick')}
        ${kzBird(264, 154, 0.8, '#3A86FF', '#7CFF6B', '#FFB800', true, 'none', 'peacock')}
      `;

    // #021 Rise of Uruk — Stepped Mesopotamian Ziggurat & White Temple of Anu
    case 21:
      return `
        ${kzGlow(uid, 170, 128, 94, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#6BF0FF')}
        ${kzTree(42, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        <!-- Grounded Ziggurat shadow -->
        <ellipse cx="172" cy="247" rx="122" ry="8" fill="#4A2511" opacity="0.45"/>
        <!-- Tier 1 (Base) with 3-tone cel-shading & vertical Mesopotamian buttress niches -->
        <polygon points="52,246 68,194 272,194 288,246" fill="#C47944"/>
        <polygon points="170,194 272,194 288,246 170,246" fill="#91512A"/>
        <rect x="68" y="194" width="204" height="4" fill="#FFF7DC" opacity="0.58"/>
        ${[76, 94, 112, 130, 206, 224, 242, 260].map((nx) => `
          <rect x="${nx}" y="202" width="8" height="40" rx="1.5" fill="${nx < 170 ? '#9E5B30' : '#6B381B'}" opacity="0.6"/>
        `).join('')}
        <!-- Tier 2 (Middle) with buttress pilasters & sunlit top bevel -->
        <polygon points="82,194 96,152 244,152 258,194" fill="#D98F54"/>
        <polygon points="170,152 244,152 258,194 170,194" fill="#A66134"/>
        <rect x="96" y="152" width="148" height="3.8" fill="#FFF7DC" opacity="0.65"/>
        ${[104, 120, 136, 202, 218, 234].map((nx) => `
          <rect x="${nx}" y="159" width="7" height="32" rx="1.5" fill="${nx < 170 ? '#B06A38' : '#784120'}" opacity="0.58"/>
        `).join('')}
        <!-- Tier 3 (Upper) with lapis-accent cornice -->
        <polygon points="110,152 122,118 218,118 230,152" fill="#EBA66A"/>
        <polygon points="170,118 218,118 230,152 170,152" fill="#BD7842"/>
        <rect x="122" y="118" width="96" height="3.5" fill="#FFF7DC" opacity="0.72"/>
        ${[128, 142, 194, 208].map((nx) => `
          <rect x="${nx}" y="124" width="6" height="25" rx="1.5" fill="${nx < 170 ? '#C47F47' : '#8A4E26'}" opacity="0.55"/>
        `).join('')}
        <!-- White Temple of Anu on the summit with gypsum plaster niches & lapis-lazuli frieze -->
        <rect x="132" y="80" width="76" height="38" rx="3" fill="#FFF8E7"/>
        <rect x="174" y="80" width="34" height="38" rx="2" fill="#E3D7BF"/>
        <rect x="132" y="80" width="5" height="38" fill="#FFFFFF" opacity="0.75"/>
        <!-- Temple vertical niches -->
        <rect x="139" y="88" width="5" height="26" rx="1" fill="#D4C5AA"/>
        <rect x="148" y="88" width="5" height="26" rx="1" fill="#D4C5AA"/>
        <rect x="187" y="88" width="5" height="26" rx="1" fill="#BDAD91"/>
        <rect x="196" y="88" width="5" height="26" rx="1" fill="#BDAD91"/>
        <!-- Glazed Lapis-Lazuli & Gold Cornice Crown -->
        <rect x="126" y="72" width="88" height="10" rx="2.5" fill="#00B4D8"/>
        <rect x="174" y="72" width="40" height="10" rx="2" fill="#0077B6"/>
        <rect x="128" y="73.5" width="48" height="2.5" rx="1" fill="#90F1FF" opacity="0.85"/>
        <rect x="130" y="68" width="80" height="4" rx="1.5" fill="#FFB800"/>
        <!-- Glowing Sanctuary Portal -->
        <rect x="160" y="92" width="20" height="26" rx="3" fill="#2A1D1A"/>
        <rect x="163" y="96" width="14" height="22" rx="2" fill="#FF8C42" opacity="0.55"/>
        <circle cx="170" cy="108" r="4" fill="#FFE066" opacity="0.9"/>
        <!-- Monumental Triple-Flight Ceremonial Staircase with Stepped Treads & Parapets -->
        <polygon points="146,246 158,118 182,118 194,246" fill="#F2C894"/>
        <polygon points="152,246 162,118 178,118 188,246" fill="#D99B58"/>
        <polygon points="170,118 178,118 188,246 170,246" fill="#BA7B3E" opacity="0.55"/>
        <!-- Stair tread lines -->
        <g stroke="#8C4F28" stroke-width="1.6" opacity="0.45">
          ${[130, 144, 158, 172, 186, 200, 214, 228].map((sy) => `<line x1="${162 - (sy - 118) * 0.08}" y1="${sy}" x2="${178 + (sy - 118) * 0.08}" y2="${sy}"/>`).join('')}
        </g>
        <!-- Sunlit left staircase balustrade -->
        <polygon points="146,246 158,118 162,118 152,246" fill="#FFF7DC" opacity="0.72"/>
        ${seamlessGround(uid, '#D9A760', '#7D4E2D', 'desert', id)}
        <!-- Shimmering Euphrates canal & crimson-gold Sumerian standards -->
        <path d="M24 246 Q170 238 316 246" stroke="#00D4E6" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.62"/>
        <path d="M68 244 Q170 239 272 244" stroke="#B8EEFF" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.78"/>
        <g transform="translate(64, 210)">
          <line x1="0" y1="26" x2="0" y2="-14" stroke="#FFE066" stroke-width="2.4"/>
          <polygon points="0,-14 16,-8 0,-2" fill="#FF4D79"/>
        </g>
        ${kzBird(94, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown', 'crane')}
        ${kzBird(250, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none', 'fantail')}
      `;

    // #025 Stonehenge & Megalithic Skies — Iconic Curved Ring of Sarsen Trilithons
    case 25:
      return `
        ${kzGlow(uid, 170, 94, 92, '#FFB800', 0.36)}
        <circle cx="170" cy="82" r="28" fill="#FFB800"/>
        <circle cx="170" cy="82" r="19" fill="#FFF3B0" opacity="0.78"/>
        <circle cx="170" cy="82" r="36" fill="none" stroke="#FFE066" stroke-width="2" stroke-dasharray="6 8" opacity="0.45"/>
        <!-- Solstice Sunbeam through the center trilithon -->
        <polygon class="kz-pulse-soft" points="170,82 118,244 222,244" fill="#FFE066" opacity="0.24"/>
        ${kzTree(38, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(302, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        <!-- Inner Bluestone Circle (smaller dark blue-grey monoliths behind) -->
        <g>
          <rect x="114" y="180" width="12" height="62" rx="3" fill="#465978"/>
          <rect x="114" y="180" width="4" height="62" rx="1.5" fill="#6F86AD" opacity="0.6"/>
          <rect x="214" y="180" width="12" height="62" rx="3" fill="#465978"/>
          <rect x="214" y="180" width="4" height="62" rx="1.5" fill="#6F86AD" opacity="0.6"/>
        </g>
        <!-- Outer Stonehenge Sarsen Circle with 3-tone cel-shading & lintel joints -->
        <g>
          <!-- Left Outer Trilithon -->
          <rect x="62" y="152" width="22" height="92" rx="4" fill="#6D82A6"/>
          <rect x="74" y="152" width="10" height="92" rx="3" fill="#4A5D7D"/>
          <rect x="63" y="154" width="4" height="88" rx="1.5" fill="#B8CCF0" opacity="0.45"/>
          <rect x="96" y="146" width="22" height="98" rx="4" fill="#6D82A6"/>
          <rect x="108" y="146" width="10" height="98" rx="3" fill="#4A5D7D"/>
          <rect x="97" y="148" width="4" height="94" rx="1.5" fill="#B8CCF0" opacity="0.45"/>
          <!-- Left Curved Lintel -->
          <rect x="56" y="136" width="68" height="17" rx="5" fill="#8EA5CC"/>
          <rect x="92" y="136" width="32" height="17" rx="4" fill="#63789C"/>
          <rect x="59" y="137.5" width="40" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.72"/>
          <!-- Right Outer Trilithon -->
          <rect x="222" y="146" width="22" height="98" rx="4" fill="#6D82A6"/>
          <rect x="234" y="146" width="10" height="98" rx="3" fill="#4A5D7D"/>
          <rect x="223" y="148" width="4" height="94" rx="1.5" fill="#B8CCF0" opacity="0.45"/>
          <rect x="256" y="152" width="22" height="92" rx="4" fill="#6D82A6"/>
          <rect x="268" y="152" width="10" height="92" rx="3" fill="#4A5D7D"/>
          <rect x="257" y="154" width="4" height="88" rx="1.5" fill="#B8CCF0" opacity="0.45"/>
          <!-- Right Curved Lintel -->
          <rect x="216" y="136" width="68" height="17" rx="5" fill="#8EA5CC"/>
          <rect x="252" y="136" width="32" height="17" rx="4" fill="#63789C"/>
          <rect x="219" y="137.5" width="40" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.72"/>
        </g>
        <!-- Grounded cast shadows under Central Trilithon -->
        <ellipse cx="144" cy="245" rx="22" ry="5" fill="#0B3B36" opacity="0.48"/>
        <ellipse cx="200" cy="245" rx="22" ry="5" fill="#0B3B36" opacity="0.48"/>
        <!-- Grand Central Trilithon Arch with 3-Tone Cel-Shading, Stone Strata & Moss Flecks -->
        <rect x="128" y="122" width="26" height="122" rx="5" fill="#88A0C7"/>
        <rect x="142" y="122" width="12" height="122" rx="4" fill="#5A6F94"/>
        <rect x="130" y="124" width="5" height="118" rx="2" fill="#DCE8FA" opacity="0.58"/>
        <rect x="128" y="126" width="26" height="6" fill="#3B4D6B" opacity="0.42"/>
        <rect x="186" y="122" width="26" height="122" rx="5" fill="#88A0C7"/>
        <rect x="200" y="122" width="12" height="122" rx="4" fill="#5A6F94"/>
        <rect x="188" y="124" width="5" height="118" rx="2" fill="#DCE8FA" opacity="0.58"/>
        <rect x="186" y="126" width="26" height="6" fill="#3B4D6B" opacity="0.42"/>
        <!-- Grand Central Lintel with Mortise-and-Tenon Crown & Warm Solstice Rim-Light -->
        <rect x="118" y="102" width="104" height="24" rx="6" fill="#ADC4E6"/>
        <rect x="174" y="102" width="48" height="24" rx="5" fill="#7D94B8"/>
        <rect x="122" y="104" width="68" height="4.5" rx="2" fill="#FFF7DC" opacity="0.88"/>
        <!-- Weathered lichen & chiseled stone cracks -->
        <g fill="#7CFF6B" opacity="0.55">
          <ellipse cx="136" cy="168" rx="4" ry="2.2"/>
          <ellipse cx="195" cy="196" rx="4.5" ry="2.4"/>
          <ellipse cx="152" cy="113" rx="5" ry="2"/>
        </g>
        <!-- Fallen Altar / Heel Stone in foreground with 3-tone bevel -->
        <g transform="rotate(-11 218 234)">
          <rect x="194" y="224" width="48" height="18" rx="6" fill="#7D94B8"/>
          <rect x="194" y="233" width="48" height="9" rx="4" fill="#506485"/>
          <rect x="198" y="226" width="32" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
        </g>
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Solstice alignment sunbeam & concentric chalk henge aura -->
        <ellipse cx="170" cy="242" rx="116" ry="9" fill="none" stroke="#FFF7DC" stroke-width="1.6" stroke-dasharray="6 8" opacity="0.42"/>
        <polygon class="kz-pulse-soft" points="170,74 134,238 206,238" fill="#FFE066" opacity="0.16"/>
        ${kzBird(116, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none', 'owl')}
        ${kzBird(248, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none', 'cardinal')}
      `;

    // #026 Indus Valley Planned Cities (Mohenjo-daro) — Baked-Brick Great Bath & Terraced Grid Houses
    case 26:
      return `
        ${kzGlow(uid, 256, 72, 60, '#FFB800', 0.3)}
        <circle cx="256" cy="72" r="22" fill="#FFB800"/>
        <circle cx="256" cy="72" r="14" fill="#FFF3B0" opacity="0.68"/>
        <!-- Background Citadel Stupa Mound Silhouette -->
        <path d="M132 178 L142 138 Q170 112 198 138 L208 178 Z" fill="#9E4B2F" opacity="0.88"/>
        <path d="M170 120 Q188 122 198 138 L208 178 L170 178 Z" fill="#783520" opacity="0.72"/>
        <rect x="150" y="138" width="40" height="4" rx="1.5" fill="#E89A6B" opacity="0.6"/>
        <!-- Left & Right Baked-Brick Mohenjo-daro Multi-Story Citadel Houses (3-tone cel-shaded) -->
        <rect x="44" y="144" width="72" height="100" rx="3" fill="#C4643F"/>
        <rect x="92" y="144" width="24" height="100" rx="2" fill="#944326"/>
        <rect x="40" y="138" width="80" height="8" rx="2" fill="#E8986B"/>
        <rect x="42" y="139.5" width="48" height="2.5" rx="1" fill="#FFF7DC" opacity="0.75"/>
        <!-- Right Granary House -->
        <rect x="224" y="140" width="72" height="104" rx="3" fill="#B55634"/>
        <rect x="272" y="140" width="24" height="104" rx="2" fill="#873B20"/>
        <rect x="220" y="134" width="80" height="8" rx="2" fill="#DE8C60"/>
        <rect x="222" y="135.5" width="48" height="2.5" rx="1" fill="#FFF7DC" opacity="0.72"/>
        <!-- Recessed Corbeled Windows with Warm Interior Lamp Glow -->
        ${[58, 84, 236, 262].map((wx) => `
          <rect x="${wx}" y="${wx < 150 ? 162 : 158}" width="16" height="22" rx="2.5" fill="#2E1510"/>
          <rect x="${wx + 3}" y="${wx < 150 ? 168 : 164}" width="10" height="14" rx="1.5" fill="#FF8C42" opacity="0.45"/>
          <rect x="${wx - 2}" y="${wx < 150 ? 159 : 155}" width="20" height="3.5" rx="1" fill="#E8986B"/>
        `).join('')}
        <!-- Standardized Baked-Brick Masonry Courses -->
        <g fill="#7A321C" opacity="0.42">
          <rect x="52" y="196" width="24" height="4" rx="1"/>
          <rect x="64" y="208" width="22" height="4" rx="1"/>
          <rect x="234" y="192" width="24" height="4" rx="1"/>
          <rect x="246" y="204" width="22" height="4" rx="1"/>
        </g>
        <!-- Terraced Brick Courtyard of the Great Bath with Colonnade Pillars -->
        <rect x="98" y="172" width="144" height="72" rx="4" fill="#DC7B4F"/>
        <rect x="196" y="172" width="46" height="72" rx="3" fill="#B05A35"/>
        <rect x="98" y="172" width="144" height="5" rx="2" fill="#FFF7DC" opacity="0.65"/>
        <!-- Colonnade Brick Veranda Pillars framing the Great Bath -->
        ${[108, 134, 160, 186, 212].map((px) => `
          <rect x="${px}" y="156" width="10" height="20" rx="2" fill="${px > 170 ? '#A85230' : '#E8986B'}"/>
          <rect x="${px + 1}" y="156.5" width="4" height="19" rx="1" fill="#FFF7DC" opacity="0.45"/>
        `).join('')}
        <!-- Shimmering Turquoise Great Bath Water Basin with Bitumen Rim & Descending Brick Steps -->
        <rect x="112" y="186" width="116" height="42" rx="6" fill="#7D3B22"/>
        <rect x="116" y="190" width="108" height="34" rx="4.5" fill="#00B4D8"/>
        <rect x="116" y="190" width="108" height="12" rx="3" fill="#48CAE4" opacity="0.78"/>
        <!-- Brick Descending Bath Steps on Left & Right -->
        <rect x="116" y="192" width="8" height="30" rx="1.5" fill="#E8986B"/>
        <rect x="124" y="196" width="6" height="22" rx="1.5" fill="#C46B42" opacity="0.85"/>
        <rect x="216" y="192" width="8" height="30" rx="1.5" fill="#B05A35"/>
        <rect x="210" y="196" width="6" height="22" rx="1.5" fill="#8C4224" opacity="0.85"/>
        <!-- Water Caustic Shimmer Lines -->
        <rect x="138" y="197" width="38" height="3" rx="1.5" fill="#FFF7DC" opacity="0.72"/>
        <rect x="156" y="207" width="44" height="2.5" rx="1.2" fill="#90F1FF" opacity="0.68"/>
        <rect x="142" y="216" width="26" height="2.2" rx="1.1" fill="#90F1FF" opacity="0.55"/>
        <!-- Signature Indus Covered Brick Drainage Arch -->
        <path d="M156 244 L156 234 C156 226 184 226 184 234 L184 244 Z" fill="#2A1410"/>
        <path d="M161 244 L161 236 C161 231 179 231 179 236 L179 244 Z" fill="#00B4D8" opacity="0.65"/>
        ${kzTree(36, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#C97A4B', '#6B3423', 'desert', id)}
        <!-- Terracotta trade jars & baked-brick water channel shimmer -->
        <path d="M36 244 L304 244" stroke="#00D4E6" stroke-width="3.6" stroke-dasharray="18 8" opacity="0.58"/>
        <g transform="translate(56, 232)">
          <path d="M-7 -4 C-9 4 -5 9 0 9 C5 9 9 4 7 -4 Z" fill="#D14932"/>
          <rect x="-5" y="-7" width="10" height="3" rx="1.5" fill="#FFE066"/>
        </g>
        ${kzBird(88, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', false, 'none', 'peacock')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none', 'flapping')}
      `;

    // #027 The Great Pyramid of Giza — 3 Giza Pyramids + The Great Sphinx!
    case 27:
      return `
        ${kzGlow(uid, 256, 70, 68, '#FFB800', 0.36)}
        <circle cx="256" cy="70" r="28" fill="#FFB800"/>
        <circle cx="256" cy="70" r="19" fill="#FFF3B0" opacity="0.72"/>
        <!-- Khafre Background Pyramid with Preserved Smooth Limestone Cap -->
        <polygon points="16,244 76,148 136,244" fill="#D99B38"/>
        <polygon points="76,148 136,244 92,244" fill="#A66A1E"/>
        <polygon points="62,170 76,148 90,170" fill="#F2E2B8"/>
        <polygon points="76,148 90,170 80,170" fill="#D4BA82"/>
        <!-- Distant Menkaure Pyramid -->
        <polygon points="248,244 282,190 316,244" fill="#C98A32"/>
        <polygon points="282,190 316,244 290,244" fill="#995F1C"/>
        <!-- The Great Pyramid of Khufu with 3-Tone Cel-Shading, Stone Courses & Electrum Capstone -->
        <polygon points="78,246 184,70 290,246" fill="#FFC42E"/>
        <!-- Sunlit left edge bevel -->
        <polygon points="78,246 184,70 184,82 88,246" fill="#FFF7DC" opacity="0.58"/>
        <!-- Cool deep-amber right shadow facet -->
        <polygon points="184,70 290,246 212,246" fill="#CF8419"/>
        <polygon points="184,70 290,246 254,246" fill="#A66112" opacity="0.45"/>
        <!-- Subtle stepped limestone masonry courses on both faces -->
        <g stroke="#B87318" stroke-width="1.5" opacity="0.38">
          <line x1="156" y1="120" x2="214" y2="120"/>
          <line x1="142" y1="144" x2="228" y2="144"/>
          <line x1="128" y1="168" x2="242" y2="168"/>
          <line x1="114" y1="192" x2="256" y2="192"/>
          <line x1="100" y1="216" x2="270" y2="216"/>
        </g>
        <!-- Gleaming Golden Electrum Pyramidion Capstone -->
        <polygon points="164,103 184,70 204,103" fill="#FFF7DC"/>
        <polygon points="184,70 204,103 190,103" fill="#FFE066"/>
        <!-- Recessed Entrance Portal on North Face -->
        <polygon points="175,214 184,204 193,214" fill="#7D4810"/>
        <rect x="179" y="213" width="10" height="12" rx="1.5" fill="#2A1810"/>
        <!-- The Great Sphinx in Foreground with 3-Tone Cel-Shading, Striped Nemes Headdress & Dream Stele -->
        <g transform="translate(116, 218)">
          <!-- Grounded cast shadow -->
          <ellipse cx="6" cy="25" rx="52" ry="6" fill="#6E3B16" opacity="0.48"/>
          <!-- Recumbent Lion Body & Haunch -->
          <rect x="-38" y="0" width="68" height="24" rx="7" fill="#E8AE50"/>
          <rect x="-38" y="13" width="68" height="11" rx="5" fill="#C4852B" opacity="0.72"/>
          <rect x="-34" y="2" width="44" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
          <!-- Curved tail wrap & haunch -->
          <path d="M-34 20 Q-44 10 -32 6" stroke="#C4852B" stroke-width="4" stroke-linecap="round" fill="none"/>
          <!-- Outstretched Stone Paws -->
          <rect x="20" y="14" width="34" height="10" rx="5" fill="#F2C272"/>
          <rect x="20" y="19" width="34" height="5" rx="2.5" fill="#CC8E35" opacity="0.6"/>
          <!-- Dream Stele between the Sphinx's paws -->
          <path d="M36 16 L36 6 Q41 2 46 6 L46 16 Z" fill="#9E5632"/>
          <line x1="39" y1="9" x2="43" y2="9" stroke="#FFE066" stroke-width="1.2"/>
          <line x1="39" y1="12" x2="43" y2="12" stroke="#FFE066" stroke-width="1.2"/>
          <!-- Royal Striped Nemes Headdress (Gold & Lapis Stripes!) -->
          <polygon points="4,-22 28,-22 36,10 -2,10" fill="#D48C1C"/>
          <polygon points="18,-22 28,-22 36,10 22,10" fill="#A66512"/>
          <g stroke="#00B4D8" stroke-width="2.4" stroke-linecap="round">
            <line x1="4" y1="-14" x2="29" y2="-14"/>
            <line x1="2" y1="-7" x2="31" y2="-7"/>
            <line x1="1" y1="0" x2="33" y2="0"/>
          </g>
          <!-- Sculpted Sphinx Face & Uraeus Cobra Crest -->
          <circle cx="18" cy="-8" r="11" fill="#F5C97A"/>
          <path d="M18 -19 A11 11 0 0 1 18 3 Z" fill="#D99B42" opacity="0.45"/>
          <circle cx="15" cy="-10" r="1.4" fill="#3B241A"/>
          <circle cx="22" cy="-10" r="1.4" fill="#3B241A"/>
          <!-- Golden Uraeus Cobra on brow -->
          <circle cx="18" cy="-19" r="3" fill="#FFB800"/>
          <circle cx="18" cy="-19" r="1.3" fill="#FF4D79"/>
        </g>
        ${kzTree(296, 242, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#B87333', 'desert', id)}
        <!-- Golden electrum obelisk & shimmering Nile felucca sail -->
        <g transform="translate(54, 212)">
          <polygon points="0,-32 6,-22 8,28 -8,28 -6,-22" fill="#D99B5E"/>
          <polygon points="0,-32 6,-22 0,-20 -6,-22" fill="#FFE066"/>
          <polygon points="0,-32 6,-22 8,28 0,28" fill="#6E3522" opacity="0.35"/>
        </g>
        <path d="M34 246 Q170 238 306 246" stroke="#00D4E6" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.55"/>
        ${kzBird(248, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', true, 'crown', 'hoopoe')}
      `;

    // #041 Rise of the Roman Empire — The Iconic Roman Colosseum!
    case 41:
      return `
        ${kzGlow(uid, 170, 140, 94, '#FF4D79', 0.26)}
        ${kzCloud(84, 62, 0.85, '#FFE066', 0.2)}
        ${kzTree(40, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(300, 240, 0.85, '#6B3423', '#00E07A', '#009E60', 'pine')}
        <!-- Twin crimson-and-gold Roman vexillum banners flanking the Colosseum piazza -->
        <g transform="translate(56, 204)">
          <line x1="0" y1="36" x2="0" y2="-18" stroke="#FFE066" stroke-width="2.4"/>
          <rect x="-8" y="-14" width="16" height="18" rx="2" fill="#D9264E"/>
          <circle cx="0" cy="-5" r="3.5" fill="#FFE066"/>
        </g>
        <g transform="translate(284, 204)">
          <line x1="0" y1="36" x2="0" y2="-18" stroke="#FFE066" stroke-width="2.4"/>
          <rect x="-8" y="-14" width="16" height="18" rx="2" fill="#D9264E"/>
          <circle cx="0" cy="-5" r="3.5" fill="#FFE066"/>
        </g>
        <!-- Grounded cast shadow beneath the amphitheater -->
        <ellipse cx="172" cy="245" rx="112" ry="8" fill="#132649" opacity="0.42"/>
        <!-- Inner recessed arena wall peeking behind the iconic broken right side -->
        <path d="M196 144 L196 122 Q232 126 264 146 L264 244 L196 244 Z" fill="#9E7654"/>
        <!-- Multi-Tiered Travertine Roman Colosseum Outer Shell (3-tone cel-shading) -->
        <path d="M64 244 L64 106 Q134 90 206 104 L206 144 L276 144 L276 244 Z" fill="#EDD4AD"/>
        <!-- Sunlit left curvature highlight -->
        <path d="M64 244 L64 106 Q92 98 118 98 L118 244 Z" fill="#F7E4C4"/>
        <rect x="65" y="108" width="5" height="136" fill="#FFF7DC" opacity="0.65"/>
        <!-- Cool deep-travertine right shadow facet -->
        <path d="M194 144 L276 144 L276 244 L194 244 Z" fill="#C79F71"/>
        <path d="M236 144 L276 144 L276 244 L236 244 Z" fill="#A67E56" opacity="0.55"/>
        <!-- Projecting Wooden Velarium Awning Masts along the 4th-Story Attic -->
        <g stroke="#6B3A24" stroke-width="2.6" stroke-linecap="round">
          ${[76, 98, 120, 142, 164, 186].map((mx) => `<line x1="${mx}" y1="102" x2="${mx}" y2="88"/>`).join('')}
        </g>
        <!-- 4th-Story Attic Shields & Small Square Windows -->
        ${[84, 108, 132, 156, 180].map((ax) => `
          <rect x="${ax}" y="108" width="10" height="10" rx="2" fill="#4A3236"/>
          <circle cx="${ax + 16}" cy="113" r="3.2" fill="#FFB800" opacity="0.75"/>
        `).join('')}
        <!-- 3 Tiers of Iconic Recessed Roman Arches with Engaged Half-Columns & Statues -->
        ${[0, 1, 2].map((row) => {
          const y = 132 + row * 36;
          const cols = row === 0 ? [78, 104, 130, 156, 180] : [78, 104, 130, 156, 182, 208, 234, 254];
          return cols.map((ax) => {
            const w = ax === 254 ? 12 : 16;
            const isShadow = ax >= 194;
            return `
              <rect x="${ax}" y="${y}" width="${w}" height="24" rx="${w / 2}" fill="${isShadow ? '#2B1D24' : '#3E2B33'}"/>
              <rect x="${ax + 2}" y="${y + 3}" width="${w - 4}" height="18" rx="${(w - 4) / 2}" fill="${row === 2 ? '#FF8C42' : '#593F4A'}" opacity="${row === 2 ? '0.28' : '0.35'}"/>
              ${row === 1 && ax < 234 ? `<rect x="${ax + 6}" y="${y + 10}" width="4" height="13" rx="1.5" fill="#E8CFA8" opacity="0.72"/>` : ''}
              <rect x="${ax - 5}" y="${y - 1}" width="4" height="26" rx="1" fill="${isShadow ? '#B58D62' : '#FFF7DC'}" opacity="0.65"/>
            `;
          }).join('');
        }).join('')}
        <!-- Horizontal Travertine Cornice Bands with Under-Eave Shadows -->
        <rect x="62" y="124" width="146" height="6" rx="2" fill="#FFF7DC"/>
        <rect x="62" y="129" width="146" height="2.5" fill="#8C6746" opacity="0.45"/>
        <rect x="60" y="160" width="218" height="6.5" rx="2" fill="#FFF7DC"/>
        <rect x="194" y="160" width="84" height="6.5" rx="2" fill="#DFC096"/>
        <rect x="60" y="166" width="218" height="2.5" fill="#8C6746" opacity="0.45"/>
        <rect x="60" y="196" width="218" height="6.5" rx="2" fill="#FFF7DC"/>
        <rect x="194" y="196" width="84" height="6.5" rx="2" fill="#DFC096"/>
        <rect x="60" y="202" width="218" height="2.5" fill="#8C6746" opacity="0.45"/>
        <!-- Stepped Travertine Base Plinth -->
        <rect x="56" y="236" width="228" height="9" rx="3" fill="#DEC29B"/>
        <rect x="194" y="236" width="90" height="9" rx="2" fill="#B58D62"/>
        ${seamlessGround(uid, '#00C875', '#1B4965', 'hills', id)}
        ${kzBird(88, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'laurel', 'cardinal')}
        ${kzBird(256, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', true, 'helmet', 'noble')}
      `;

    // #046 Classic Maya Astronomy — El Castillo (Chichén Itzá) Stepped Pyramid
    case 46:
      return `
        ${kzGlow(uid, 170, 118, 94, '#00F5D4', 0.28)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(40, 240, 0.92, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(300, 240, 0.92, '#6B3423', '#7CFF6B', '#009E60', 'round')}
        <!-- Grounded cast shadow -->
        <ellipse cx="172" cy="246" rx="116" ry="7" fill="#0B3B36" opacity="0.45"/>
        <!-- 6-Tiered Limestone Mayan Pyramid of Kukulcán with 3-Tone Cel-Shading & Tablero-Talud Recessed Panels -->
        ${[
          [60, 218, 220, 26, '#C4B59B', '#948670'],
          [74, 194, 192, 24, '#D4C5AA', '#A3957E'],
          [88, 170, 164, 24, '#C4B59B', '#948670'],
          [102, 146, 136, 24, '#D4C5AA', '#A3957E'],
          [116, 122, 108, 24, '#E3D6BE', '#B0A28A']
        ].map(([x, y, w, h, light, dark]) => `
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2.5" fill="${light}"/>
          <rect x="${170}" y="${y}" width="${x + w - 170}" height="${h}" rx="2" fill="${dark}"/>
          <rect x="${x}" y="${y}" width="${w}" height="3.5" rx="1.5" fill="#FFF7DC" opacity="0.65"/>
          <rect x="${x + 8}" y="${y + 7}" width="${Math.max(12, (152 - x) - 16)}" height="${h - 12}" rx="1.5" fill="#9E9079" opacity="0.55"/>
          <rect x="${192}" y="${y + 7}" width="${Math.max(12, (x + w - 192) - 8)}" height="${h - 12}" rx="1.5" fill="#786B58" opacity="0.55"/>
        `).join('')}
        <!-- Ornate Summit Temple of Kukulcán with Carved Frieze & Roof Comb -->
        <rect x="138" y="88" width="64" height="34" rx="3" fill="#F5ECD9"/>
        <rect x="172" y="88" width="30" height="34" rx="2" fill="#CFC2AA"/>
        <rect x="134" y="82" width="72" height="8" rx="2.5" fill="#FFF7DC"/>
        <rect x="172" y="82" width="34" height="8" rx="2" fill="#C4B59B"/>
        <!-- Carved jade & gold Mayan frieze band -->
        <rect x="138" y="90" width="64" height="4" fill="#00C875" opacity="0.72"/>
        <!-- Glowing Triple-Jamb Summit Portal -->
        <rect x="156" y="100" width="28" height="22" rx="2.5" fill="#142347"/>
        <rect x="160" y="104" width="20" height="18" rx="1.5" fill="#00F5D4" opacity="0.35"/>
        <rect x="168" y="100" width="4" height="22" fill="#E3D6BE"/>
        <!-- Steep Central 91-Step Staircase with Equinox Serpent-Shadow Balustrades -->
        <polygon points="144,244 156,122 184,122 196,244" fill="#EFE4CE"/>
        <polygon points="170,122 184,122 196,244 170,244" fill="#CFC1A8"/>
        <!-- Horizontal stair-tread steps -->
        <g stroke="#8C7E68" stroke-width="1.5" opacity="0.48">
          ${[132, 144, 156, 168, 180, 192, 204, 216, 228].map((sy) => `<line x1="${156 - (sy - 122) * 0.08}" y1="${sy}" x2="${184 + (sy - 122) * 0.08}" y2="${sy}"/>`).join('')}
        </g>
        <!-- Glowing Jade Feathered-Serpent Balustrades -->
        <line x1="147" y1="242" x2="158" y2="122" stroke="#00E07A" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="193" y1="242" x2="182" y2="122" stroke="#00B865" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Carved Stone Kukulcán Serpent Heads at the Base of Both Balustrades -->
        <g>
          <rect x="135" y="232" width="16" height="13" rx="4" fill="#D4C5AA"/>
          <circle cx="141" cy="237" r="2.2" fill="#00F5D4"/>
          <rect x="189" y="232" width="16" height="13" rx="4" fill="#B0A28A"/>
          <circle cx="199" cy="237" r="2.2" fill="#00F5D4"/>
        </g>
        ${seamlessGround(uid, '#00C875', '#0B5E4F', 'hills', id)}
        <!-- Glowing Kukulkan jade-gold equinox serpent shimmer along pyramid steps -->
        <path class="kz-pulse-soft" d="M168 106 L158 134 L174 164 L156 196 L172 228" stroke="#00F5D4" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.72"/>
        <circle cx="172" cy="230" r="4.5" fill="#FFE066"/>
        ${kzBird(94, 218, 0.85, '#00E5B8', '#FFE066', '#FFB800', false, 'none', 'parrot')}
        ${kzBird(254, 218, 0.85, '#00C875', '#FF6B9D', '#FFB800', true, 'none', 'fantail')}
      `;

    // #052 Angkor Wat — Iconic 5 Lotus-Bud Sandstone Towers Reflecting in Moat!
    case 52:
      return `
        ${kzGlow(uid, 170, 126, 98, '#FFB800', 0.34)}
        <circle cx="170" cy="96" r="36" fill="#FF8C42" opacity="0.88"/>
        <circle cx="170" cy="96" r="24" fill="#FFE066" opacity="0.65"/>
        ${kzTree(40, 232, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(300, 232, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        <!-- Outer Sandstone Galleries with Colonnade Openings & 3-Tone Cel-Shading -->
        <rect x="60" y="182" width="220" height="52" rx="3" fill="#9E7B62"/>
        <rect x="170" y="182" width="110" height="52" rx="2" fill="#735545"/>
        <rect x="60" y="180" width="220" height="5" rx="2" fill="#F0CEAB" opacity="0.72"/>
        <!-- Recessed Gallery Colonnade Windows -->
        ${[72, 92, 112, 132, 198, 218, 238, 258].map((gx) => `
          <rect x="${gx}" y="196" width="10" height="24" rx="2" fill="${gx > 170 ? '#2E1E24' : '#452E32'}"/>
        `).join('')}
        <!-- Upper Cruciform Terrace Gallery -->
        <rect x="92" y="156" width="156" height="30" rx="3" fill="#B58E72"/>
        <rect x="170" y="156" width="78" height="30" rx="2" fill="#876654"/>
        <rect x="92" y="154" width="156" height="4" rx="1.5" fill="#FFF7DC" opacity="0.68"/>
        <!-- Central Cruciform Entrance Pediment (Gopura) -->
        <polygon points="146,196 170,172 194,196" fill="#D9B08C"/>
        <polygon points="170,172 194,196 170,196" fill="#A67E62"/>
        <rect x="160" y="198" width="20" height="36" rx="3" fill="#2A1B24"/>
        <rect x="164" y="206" width="12" height="28" rx="2" fill="#FFB800" opacity="0.38"/>
        <!-- 5 Iconic Lotus-Bud Prang Towers of Angkor Wat with Tiered Lotus Petals & 3-Tone Cel-Shading -->
        ${[
          [86, 142, 24, 44],
          [122, 118, 28, 62],
          [170, 78, 38, 98],
          [218, 118, 28, 62],
          [254, 142, 24, 44]
        ].map(([tx, ty, tw, th]) => `
          <!-- Sunlit sandstone left silhouette + full lotus body -->
          <path d="M${tx - tw / 2} ${ty + th} Q${tx - tw * 0.46} ${ty + th * 0.3} ${tx} ${ty} Q${tx + tw * 0.46} ${ty + th * 0.3} ${tx + tw / 2} ${ty + th} Z" fill="#D9AF89"/>
          <!-- Cool deep-plum/umber right shadow half -->
          <path d="M${tx} ${ty} Q${tx + tw * 0.46} ${ty + th * 0.3} ${tx + tw / 2} ${ty + th} L${tx} ${ty + th} Z" fill="#9E7358"/>
          <!-- Sunlit top-left edge glint -->
          <path d="M${tx - tw * 0.42} ${ty + th * 0.85} Q${tx - tw * 0.38} ${ty + th * 0.32} ${tx - 1} ${ty + 4}" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
          <!-- Tiered redented lotus-petal horizontal collars -->
          <rect x="${tx - tw * 0.34}" y="${ty + th * 0.32}" width="${tw * 0.68}" height="3.5" rx="1.5" fill="#6E4C3B" opacity="0.65"/>
          <rect x="${tx - tw * 0.42}" y="${ty + th * 0.54}" width="${tw * 0.84}" height="3.5" rx="1.5" fill="#6E4C3B" opacity="0.65"/>
          <rect x="${tx - tw * 0.48}" y="${ty + th * 0.76}" width="${tw * 0.96}" height="3.5" rx="1.5" fill="#6E4C3B" opacity="0.65"/>
          <!-- Golden lotus finial spire -->
          <line x1="${tx}" y1="${ty}" x2="${tx}" y2="${ty - 8}" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>
          <circle cx="${tx}" cy="${ty - 9}" r="2.2" fill="#FFF7DC"/>
        `).join('')}
        <!-- Shimmering Reflective Temple Moat -->
        ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', id)}
        <!-- Subtle Golden Tower Reflection Ripples in Moat -->
        <g opacity="0.34">
          <rect x="148" y="242" width="44" height="3.5" rx="1.7" fill="#FFE066"/>
          <rect x="114" y="248" width="112" height="3" rx="1.5" fill="#FFB800"/>
          <rect x="134" y="254" width="72" height="2.5" rx="1.2" fill="#FFF7DC"/>
        </g>
        <!-- Floating glowing pink lotus blossoms & golden moat lanterns -->
        <g transform="translate(128, 244)">
          <ellipse cx="0" cy="2" rx="10" ry="3" fill="#00B86B"/>
          <path d="M-6 0 Q0 -8 6 0 Z" fill="#FF85A1"/>
          <circle cx="0" cy="-2" r="2" fill="#FFE066"/>
        </g>
        <g transform="translate(212, 246)">
          <ellipse cx="0" cy="2" rx="10" ry="3" fill="#00B86B"/>
          <path d="M-6 0 Q0 -8 6 0 Z" fill="#FF85A1"/>
          <circle cx="0" cy="-2" r="2" fill="#FFE066"/>
        </g>
        ${kzBird(84, 214, 0.84, '#3A86FF', '#7CFF6B', '#FFB800', false, 'none', 'peacock')}
        ${kzBird(256, 214, 0.84, '#FF3D5A', '#FFB800', '#FFE066', true, 'none', 'crane')}
      `;

    // #057 Mali Empire & Timbuktu — Great Mosque of Djenné / Sankoré Mudbrick Spires with Toron Beams!
    case 57:
      return `
        ${kzGlow(uid, 256, 72, 62, '#FFB800', 0.32)}
        <circle cx="256" cy="72" r="24" fill="#FFB800"/>
        <circle cx="256" cy="72" r="15" fill="#FFF3B0" opacity="0.7"/>
        <!-- Grounded cast shadow -->
        <ellipse cx="172" cy="245" rx="114" ry="7" fill="#5C2D1E" opacity="0.42"/>
        <!-- Iconic Sahelian Adobe Mosque Facade with 3-Tone Cel-Shading -->
        <rect x="64" y="154" width="212" height="90" rx="4" fill="#D4945C"/>
        <rect x="170" y="154" width="106" height="90" rx="3" fill="#AD6F3E"/>
        <rect x="64" y="154" width="212" height="5" rx="2" fill="#FFF7DC" opacity="0.58"/>
        <!-- Vertical Tapered Mudbrick Buttress Pilasters with Conical Pinnacles along Roofline -->
        ${[74, 134, 200, 260].map((bx) => `
          <polygon points="${bx - 5},244 ${bx - 3},144 ${bx + 3},144 ${bx + 5},244" fill="${bx > 170 ? '#9E6133' : '#E3A771'}"/>
          <polygon points="${bx - 3},144 ${bx},134 ${bx + 3},144" fill="${bx > 170 ? '#C4834F' : '#F2C496'}"/>
        `).join('')}
        <!-- 3 Towering Tapered Mudbrick Minaret Spires with 3-Tone Shading -->
        <!-- Left Minaret -->
        <polygon points="82,158 95,98 115,98 128,158" fill="#E3A46B"/>
        <polygon points="105,98 115,98 128,158 105,158" fill="#B87A47"/>
        <polygon points="84,158 96,98 100,98 90,158" fill="#FFF7DC" opacity="0.45"/>
        <!-- Central Grand Minaret -->
        <polygon points="146,158 159,80 181,80 194,158" fill="#EBB078"/>
        <polygon points="170,80 181,80 194,158 170,158" fill="#BD7E4B"/>
        <polygon points="148,158 160,80 165,80 155,158" fill="#FFF7DC" opacity="0.52"/>
        <!-- Right Minaret -->
        <polygon points="212,158 225,98 245,98 258,158" fill="#D4945C"/>
        <polygon points="235,98 245,98 258,158 235,158" fill="#A66939"/>
        <!-- Gleaming Ostrich-Egg Pinnacles on Spire Rods -->
        <line x1="105" y1="98" x2="105" y2="86" stroke="#5C2D1E" stroke-width="2.2"/>
        <ellipse cx="105" cy="91" rx="5" ry="6" fill="#FFF8E7"/>
        <line x1="170" y1="80" x2="170" y2="66" stroke="#5C2D1E" stroke-width="2.5"/>
        <ellipse cx="170" cy="72" rx="6" ry="7.5" fill="#FFF8E7"/>
        <line x1="235" y1="98" x2="235" y2="86" stroke="#5C2D1E" stroke-width="2.2"/>
        <ellipse cx="235" cy="91" rx="5" ry="6" fill="#FFF8E7"/>
        <!-- Signature Protruding Wooden Toron Scaffolding Beams with Cast Shadows! -->
        ${[114, 132, 170, 188, 206, 224].map((by) => `
          <g>
            ${by >= 170 ? `
              <line x1="76" y1="${by + 2}" x2="94" y2="${by + 2}" stroke="#4A2012" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
              <line x1="76" y1="${by}" x2="94" y2="${by}" stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round"/>
              <line x1="246" y1="${by + 2}" x2="264" y2="${by + 2}" stroke="#4A2012" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
              <line x1="246" y1="${by}" x2="264" y2="${by}" stroke="#5C2D1E" stroke-width="3.5" stroke-linecap="round"/>
            ` : `
              <line x1="94" y1="${by}" x2="116" y2="${by}" stroke="#5C2D1E" stroke-width="3.2" stroke-linecap="round"/>
              <line x1="224" y1="${by}" x2="246" y2="${by}" stroke="#5C2D1E" stroke-width="3.2" stroke-linecap="round"/>
            `}
            ${by < 196 ? `
              <line x1="156" y1="${by + 2}" x2="184" y2="${by + 2}" stroke="#4A2012" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
              <line x1="156" y1="${by}" x2="184" y2="${by}" stroke="#5C2D1E" stroke-width="3.6" stroke-linecap="round"/>
            ` : ''}
          </g>
        `).join('')}
        <!-- Recessed Arched Entry Portal with Carved Timber Door & Warm Lantern Glow -->
        <path d="M150 244 L150 208 C150 192 190 192 190 208 L190 244 Z" fill="#8C4F28"/>
        <path d="M155 244 L155 210 C155 198 185 198 185 210 L185 244 Z" fill="#3B1D12"/>
        <path d="M161 244 L161 218 C161 210 179 210 179 218 L179 244 Z" fill="#FF8C42" opacity="0.45"/>
        <circle cx="170" cy="226" r="4" fill="#FFE066" opacity="0.85"/>
        ${kzTree(38, 240, 0.88, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#9E5632', 'desert', id)}
        <!-- Illuminated Timbuktu gold-leaf manuscripts & spice baskets -->
        <g transform="translate(170, 232)">
          <rect x="-18" y="0" width="36" height="8" rx="4" fill="#FFF3D1"/>
          <circle cx="-18" cy="4" r="4" fill="#FFB800"/>
          <circle cx="18" cy="4" r="4" fill="#FFB800"/>
          <line x1="-10" y1="4" x2="10" y2="4" stroke="#9E5632" stroke-width="1.4"/>
        </g>
        ${kzBird(88, 218, 0.85, '#FFC800', '#0096C7', '#FF8C42', false, 'crown', 'spiky')}
        ${kzBird(256, 218, 0.84, '#00A884', '#00E6B8', '#FFB800', true, 'glasses', 'pigeon')}
      `;

    // #061 Inca Empire & Machu Picchu — Stepped Emerald Andean Terraces + Towering Huayna Picchu Peak!
    case 61:
      return `
        ${kzGlow(uid, 170, 114, 94, '#00E07A', 0.28)}
        ${kzCloud(84, 78, 0.9, '#FFFFFF', 0.28)}
        ${kzCloud(264, 92, 0.85, '#B8EEFF', 0.24)}
        <!-- Iconic Towering Sugar-Loaf Peak of Huayna Picchu in Background with 3-Tone Cel-Shading -->
        <polygon points="150,234 226,52 310,234" fill="#1F6E58"/>
        <polygon points="150,234 226,52 204,234" fill="#2A8A6E"/>
        <polygon points="226,52 310,234 246,234" fill="#114034"/>
        <!-- Drifting Andean Cloud-Mist Band hugging Huayna Picchu -->
        <path d="M166 142 Q204 134 244 144 Q266 150 288 142" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.32"/>
        <!-- Dramatic Stepped Emerald Agricultural Terraces (Andenes) with Stone Retaining Walls -->
        <path d="M22 246 L50 176 L248 176 L276 246 Z" fill="#00B884"/>
        <path d="M180 176 L248 176 L276 246 L196 246 Z" fill="#008F67"/>
        <!-- Retaining Stone Terrace Walls with Sunlit Turf Edges -->
        <rect x="48" y="192" width="202" height="11" rx="2" fill="#8C9BB3"/>
        <rect x="48" y="192" width="202" height="3" rx="1" fill="#7CFF6B" opacity="0.72"/>
        <rect x="184" y="195" width="66" height="8" fill="#5D6E85"/>
        <rect x="38" y="214" width="222" height="12" rx="2" fill="#8C9BB3"/>
        <rect x="38" y="214" width="222" height="3" rx="1" fill="#7CFF6B" opacity="0.72"/>
        <rect x="190" y="217" width="70" height="9" fill="#5D6E85"/>
        <!-- Polygonal Stone Staircase Connecting the Terraces -->
        <polygon points="150,244 156,178 170,178 176,244" fill="#CBD7E6"/>
        <g stroke="#6F8099" stroke-width="1.4" opacity="0.6">
          <line x1="155" y1="188" x2="171" y2="188"/>
          <line x1="154" y1="200" x2="172" y2="200"/>
          <line x1="153" y1="212" x2="173" y2="212"/>
          <line x1="152" y1="224" x2="174" y2="224"/>
          <line x1="151" y1="236" x2="175" y2="236"/>
        </g>
        <!-- Precision-Fitted Granite Machu Picchu Gabled Stone Citadel Houses with Trapezoidal Doorways -->
        <g>
          <!-- Left Citadel House -->
          <rect x="74" y="146" width="48" height="32" rx="2" fill="#C4D1E0"/>
          <rect x="104" y="146" width="18" height="32" rx="1.5" fill="#92A3BA"/>
          <polygon points="68,148 98,124 128,148" fill="#A3B4C9"/>
          <polygon points="98,124 128,148 104,148" fill="#7688A1"/>
          <line x1="70" y1="147" x2="98" y2="125" stroke="#FFF7DC" stroke-width="2" opacity="0.75"/>
          <!-- Iconic Inca Trapezoidal Window (narrower at top!) -->
          <polygon points="91,168 93,156 103,156 105,168" fill="#182C54"/>
          <polygon points="93,167 94.5,158 101.5,158 103,167" fill="#FFE066" opacity="0.55"/>
          <!-- Central Temple of the Three Windows / Hero Citadel House -->
          <rect x="132" y="132" width="58" height="46" rx="2" fill="#DAE5F2"/>
          <rect x="170" y="132" width="20" height="46" rx="1.5" fill="#A6B7CE"/>
          <polygon points="124,134 161,106 198,134" fill="#B5C5DA"/>
          <polygon points="161,106 198,134 168,134" fill="#8294AD"/>
          <line x1="126" y1="133" x2="161" y2="107" stroke="#FFF7DC" stroke-width="2.2" opacity="0.82"/>
          <!-- Iconic Inca Trapezoidal Doorway + Flanking Trapezoidal Windows -->
          <polygon points="152,178 155,152 167,152 170,178" fill="#142547"/>
          <polygon points="155,178 157,156 165,156 167,178" fill="#FF8C42" opacity="0.45"/>
          <polygon points="138,162 139.5,152 146.5,152 148,162" fill="#182C54"/>
          <polygon points="174,162 175.5,152 182.5,152 184,162" fill="#182C54"/>
          <!-- Right Watchhouse + Intihuatana Sun-Pillar Stone -->
          <rect x="196" y="152" width="40" height="26" rx="2" fill="#C4D1E0"/>
          <rect x="220" y="152" width="16" height="26" rx="1.5" fill="#8E9FB5"/>
          <polygon points="190,154 216,134 242,154" fill="#9BB0C9"/>
          <polygon points="216,134 242,154 220,154" fill="#70829B"/>
          <polygon points="209,172 211,161 219,161 221,172" fill="#182C54"/>
          <!-- Intihuatana Carved Sun-Hitching Stone on Left Terrace -->
          <rect x="54" y="168" width="14" height="10" rx="2" fill="#B8C4D4"/>
          <rect x="58" y="160" width="6" height="9" rx="1.5" fill="#FFF7DC"/>
        </g>
        ${seamlessGround(uid, '#00E07A', '#0B5E4F', 'hills', id)}
        <!-- Drifting Andean cloud-forest mist & golden Intihuatana sun-stone -->
        <ellipse class="kz-sway" cx="112" cy="148" rx="34" ry="8" fill="#E6FAFF" opacity="0.28"/>
        <ellipse class="kz-sway" style="animation-delay:1.2s" cx="236" cy="136" rx="38" ry="9" fill="#E6FAFF" opacity="0.24"/>
        <g transform="translate(170, 228)">
          <rect x="-10" y="2" width="20" height="10" rx="3" fill="#7D94BF"/>
          <rect x="-4" y="-8" width="8" height="12" rx="2" fill="#FFE066"/>
        </g>
        ${kzBird(82, 218, 0.85, '#FFC800', '#00E5B8', '#FF6B2B', false, 'none', 'flapping')}
        ${kzBird(264, 218, 0.85, '#FF4D6D', '#C9184A', '#FFB800', true, 'none', 'hoopoe')}
      `;

    default:
      return null;
  }
}
