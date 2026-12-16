// Rich Layered Kurzgesagt Scenes — Bronze Age, Ancient & Classical Empires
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
} from './helpers.js?v=18';

export function renderAncientScene(scene, event, uid, [c1, c2, c3]) {
  const s = event.id;
  const v = seeded(s, 3);

  switch (scene) {
    case 'pyramid':
      return `
        ${kzGlow(uid, 254, 72, 70, '#FFB800', 0.36)}
        <circle cx="254" cy="72" r="30" fill="#FFB800"/>
        <circle cx="249" cy="67" r="20" fill="#FFF3B0" opacity="0.65"/>
        ${kzSparkles(s, '#FFE066', c3)}
        <!-- Companion secondary pyramid with sunlit slope, cool shadow & stone courses -->
        <polygon points="18,244 86,138 154,244" fill="#C98A36"/>
        <polygon points="18,244 86,138 92,244" fill="#E9B45C" opacity="0.45"/>
        <polygon points="86,138 154,244 102,244" fill="#7D491B"/>
        <polygon points="75,156 86,138 97,156" fill="#FFE082"/>
        <line x1="56" y1="186" x2="116" y2="186" stroke="#6E3F14" stroke-width="1.6" opacity="0.35"/>
        <line x1="38" y1="214" x2="134" y2="214" stroke="#6E3F14" stroke-width="1.6" opacity="0.35"/>
        <!-- Hero Great Pyramid of Giza with multi-layered limestone masonry courses -->
        <polygon points="72,246 178,68 284,246" fill="${c1}"/>
        <!-- Warm sunlit top-left limestone rim highlight -->
        <polygon points="72,246 178,68 106,246" fill="#FFF7DC" opacity="0.28"/>
        <!-- Cool deep-amber/indigo right terminator shadow face -->
        <polygon points="178,68 284,246 206,246" fill="#A65E18"/>
        <polygon points="178,68 284,246 236,246" fill="#2A1942" opacity="0.28"/>
        <!-- Limestone masonry course strata & staggered vertical block joints -->
        ${[116, 138, 160, 182, 204, 226].map((py) => {
          const half = Math.round(((py - 68) / 178) * 106);
          return `<line x1="${178 - half + 2}" y1="${py}" x2="${178 + half - 2}" y2="${py}" stroke="#7D4512" stroke-width="1.8" opacity="0.34"/>`;
        }).join('')}
        <line x1="154" y1="138" x2="154" y2="160" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <line x1="138" y1="160" x2="138" y2="182" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <line x1="168" y1="160" x2="168" y2="182" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <line x1="124" y1="182" x2="124" y2="204" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <line x1="152" y1="182" x2="152" y2="204" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <line x1="196" y1="182" x2="196" y2="204" stroke="#3D1C24" stroke-width="1.5" opacity="0.32"/>
        <line x1="140" y1="204" x2="140" y2="226" stroke="#7D4512" stroke-width="1.5" opacity="0.32"/>
        <!-- Gleaming golden electrum pyramidion capstone with specular glint -->
        <polygon points="157,104 178,68 199,104" fill="#FFE066"/>
        <polygon points="157,104 178,68 182,104" fill="#FFF7DC"/>
        <polygon points="178,68 199,104 185,104" fill="#D98A16"/>
        <circle class="kz-twinkle" cx="178" cy="68" r="5.5" fill="#FFFFFF"/>
        <!-- Carved monumental entrance sanctuary portal & flanking guardian obelisks -->
        <rect x="158" y="212" width="40" height="34" rx="2" fill="#D99B43"/>
        <rect x="154" y="207" width="48" height="7" rx="2.5" fill="#FFE082"/>
        <rect x="154" y="207" width="32" height="3" rx="1.5" fill="#FFF7DC" opacity="0.7"/>
        <rect x="184" y="212" width="14" height="34" fill="#7D4512" opacity="0.5"/>
        <rect x="170" y="220" width="16" height="26" rx="3" fill="#21122E"/>
        <rect x="173" y="224" width="10" height="22" rx="2" fill="#FFB800" opacity="0.45"/>
        <!-- Twin flanking carved obelisks with golden tips -->
        <polygon points="140,246 143,194 147,188 151,194 154,246" fill="#E9B45C"/>
        <polygon points="147,188 151,194 154,246 147,246" fill="#9E5E1E"/>
        <polygon points="143,194 147,188 151,194" fill="#FFF7DC"/>
        <polygon points="202,246 205,194 209,188 213,194 216,246" fill="#E9B45C"/>
        <polygon points="209,188 213,194 216,246 209,246" fill="#9E5E1E"/>
        <polygon points="205,194 209,188 213,194" fill="#FFF7DC"/>
        <!-- Reclining miniature sandstone sphinx silhouette on the right approach -->
        <g transform="translate(248, 232)">
          <rect x="-14" y="2" width="24" height="10" rx="4" fill="#D49542"/>
          <rect x="-22" y="8" width="12" height="4" rx="2" fill="#E9B45C"/>
          <circle cx="-10" cy="-2" r="6" fill="#E9B45C"/>
          <path d="M-15 -2 L-17 7 L-4 7 L-5 -2 Z" fill="#C97E28"/>
          <path d="M-15 -2 L-10 -8 L-5 -2 Z" fill="#FFE082"/>
        </g>
        ${kzTree(44, 244, 0.9, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(296, 242, 0.85, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#E9B44C', '#B87333', 'desert', s)}
        ${kzBird(84, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'crown')}
        ${kzBird(260, 220, 0.8, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    case 'city':
      return `
        ${kzGlow(uid, 170, 126, 98, c1, 0.3)}
        ${kzCloud(84, 62, 0.85, '#6BF0FF', 0.22)}
        ${kzCloud(264, 52, 0.8, '#FFB800', 0.2)}
        ${kzSparkles(s, c2, c1)}
        <!-- Flanking cel-shaded colonnaded civic wings with roof cornices & glowing arched windows -->
        <rect x="38" y="156" width="60" height="88" rx="5" fill="#2A467D"/>
        <rect x="38" y="156" width="8" height="88" rx="3" fill="#5D82C4" opacity="0.45"/>
        <rect x="76" y="156" width="22" height="88" rx="4" fill="#182B54"/>
        <rect x="34" y="150" width="66" height="8" rx="3" fill="#4668A8"/>
        <rect x="34" y="150" width="44" height="3" rx="1.5" fill="#B8D6FF" opacity="0.6"/>
        <rect x="50" y="170" width="14" height="24" rx="7" fill="${c2}"/>
        <rect x="53" y="174" width="8" height="16" rx="4" fill="#FFF7DC" opacity="0.8"/>
        <rect x="50" y="204" width="14" height="18" rx="7" fill="#182B54"/>
        <rect x="242" y="148" width="60" height="96" rx="5" fill="#2A467D"/>
        <rect x="242" y="148" width="8" height="96" rx="3" fill="#5D82C4" opacity="0.45"/>
        <rect x="280" y="148" width="22" height="96" rx="4" fill="#182B54"/>
        <rect x="238" y="142" width="66" height="8" rx="3" fill="#4668A8"/>
        <rect x="238" y="142" width="44" height="3" rx="1.5" fill="#B8D6FF" opacity="0.6"/>
        <rect x="254" y="166" width="14" height="24" rx="7" fill="${c3}"/>
        <rect x="257" y="170" width="8" height="16" rx="4" fill="#FFF7DC" opacity="0.8"/>
        <rect x="254" y="200" width="14" height="18" rx="7" fill="#182B54"/>
        <!-- Grand Classical Parthenon Pediment with acroteria finials, raking cornice & sculpted tympanum -->
        <circle cx="170" cy="74" r="7" fill="#FFE066"/>
        <circle cx="168" cy="72" r="3" fill="#FFF7DC"/>
        <circle cx="88" cy="126" r="4.5" fill="#FFE066"/>
        <circle cx="252" cy="126" r="4.5" fill="#FFE066"/>
        <path d="M84 132 L170 76 L256 132 Z" fill="${c2}"/>
        <!-- Sunlit left raking cornice & cool indigo right pediment shadow -->
        <path d="M84 132 L170 76 L170 84 L96 132 Z" fill="#FFF7DC" opacity="0.72"/>
        <path d="M170 76 L256 132 L170 132 Z" fill="#181B45" opacity="0.28"/>
        <!-- Recessed sculpted tympanum relief & gilded solar medallion -->
        <polygon points="104,128 170,86 236,128" fill="#1C305E" opacity="0.72"/>
        <circle cx="170" cy="112" r="11" fill="${c3}"/>
        <circle cx="168" cy="110" r="6" fill="#FFF7DC"/>
        <path d="M134 122 L152 114 L152 124 Z" fill="#FFE082" opacity="0.75"/>
        <path d="M206 122 L188 114 L188 124 Z" fill="#FFE082" opacity="0.75"/>
        <!-- Classical Entablature with triglyph-and-metope frieze -->
        <rect x="92" y="130" width="156" height="16" rx="3" fill="${c1}"/>
        <rect x="92" y="130" width="156" height="4" rx="2" fill="#FFF7DC" opacity="0.6"/>
        <rect x="92" y="142" width="156" height="4" rx="2" fill="#141F45" opacity="0.45"/>
        ${[104, 126, 148, 170, 192, 214, 232].map((tx) => `
          <rect x="${tx}" y="134" width="6" height="8" rx="1" fill="#FFF7DC" opacity="0.65"/>
        `).join('')}
        <!-- Deep temple cella interior with glowing golden sanctuary light -->
        <rect x="106" y="146" width="128" height="86" fill="#0E1C3D"/>
        <ellipse cx="170" cy="196" rx="32" ry="38" fill="${c2}" opacity="0.24"/>
        <rect x="156" y="176" width="28" height="54" rx="14" fill="#FFB800" opacity="0.32"/>
        <rect x="162" y="186" width="16" height="44" rx="8" fill="#FFF3B0" opacity="0.45"/>
        <!-- 6 Sculpted fluted marble columns with capitals, sunlit edge, flutes & molded bases -->
        ${[110, 132, 154, 176, 198, 220].map((cx) => `
          <rect x="${cx - 3}" y="146" width="17" height="5.5" rx="2.5" fill="#FFF7DC"/>
          <rect x="${cx - 1}" y="151" width="13" height="3.5" rx="1.5" fill="#C4D8F2"/>
          <rect x="${cx}" y="154" width="11" height="72" rx="2" fill="#EBF4FF"/>
          <rect x="${cx}" y="154" width="3" height="72" rx="1" fill="#FFFFFF"/>
          <rect x="${cx + 6.5}" y="154" width="4.5" height="72" rx="1.5" fill="#9BB5DC"/>
          <line x1="${cx + 4.5}" y1="156" x2="${cx + 4.5}" y2="224" stroke="#B8CCE8" stroke-width="1" opacity="0.7"/>
          <rect x="${cx - 2}" y="225" width="15" height="5" rx="2" fill="#D4E4FA"/>
        `).join('')}
        <!-- 3-Tier stepped marble stylobate with sunlit top edges & cool step shadows -->
        <rect x="90" y="228" width="160" height="7" rx="3" fill="#EBF4FF"/>
        <rect x="90" y="228" width="160" height="2.5" rx="1.2" fill="#FFFFFF"/>
        <rect x="84" y="234" width="172" height="7" rx="3" fill="${c1}"/>
        <rect x="76" y="240" width="188" height="8" rx="4" fill="#1B3566"/>
        <!-- Ornate bronze tripod braziers with multi-layer flickering flames -->
        <rect x="98" y="226" width="8" height="14" rx="2" fill="#8C5324"/>
        <path d="M94 224 L110 224 L106 230 L98 230 Z" fill="#D98A2B"/>
        <g class="kz-flame">
          <path d="M102 210 C108 216 108 223 102 225 C96 223 96 216 102 210 Z" fill="#FF6B2B"/>
          <path d="M102 215 C105 219 105 223 102 224 C99 223 99 219 102 215 Z" fill="#FFF7DC"/>
        </g>
        <rect x="234" y="226" width="8" height="14" rx="2" fill="#8C5324"/>
        <path d="M230 224 L246 224 L242 230 L234 230 Z" fill="#D98A2B"/>
        <g class="kz-flame" style="animation-delay:0.5s">
          <path d="M238 210 C244 216 244 223 238 225 C232 223 232 216 238 210 Z" fill="#FF6B2B"/>
          <path d="M238 215 C241 219 241 223 238 224 C235 223 235 219 238 215 Z" fill="#FFF7DC"/>
        </g>
        ${kzTree(34, 242, 0.84, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(308, 242, 0.84, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, c1, '#1C3564', 'city', s)}
        ${kzBird(88, 220, 0.82, c3, '#9B5CFF', '#FFB800', false, 'laurel')}
        ${kzBird(252, 220, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    case 'scroll':
      return `
        ${kzGlow(uid, 170, 146, 96, c2, 0.3)}
        ${kzSparkles(s, c2, c3)}
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(296, 240, 0.86, '#6B3423', '#7CFF6B', '#009E60', 'round')}
        ${seamlessGround(uid, c1, '#1C3564', 'hills', s)}
        <!-- Soft floating shadow beneath the scroll -->
        <ellipse cx="170" cy="238" rx="76" ry="7" fill="#071021" opacity="0.3"/>
        <g transform="translate(170, 142)">
          <g class="kz-bob">
            <!-- Warm parchment sheet with 3-tone cylindrical curl shading -->
            <rect x="-72" y="-56" width="144" height="112" rx="10" fill="#FFF3D1"/>
            <!-- Sunlit left parchment sheen & cool shaded right curl -->
            <rect x="-64" y="-56" width="22" height="112" fill="#FFFDF4" opacity="0.7"/>
            <rect x="40" y="-56" width="32" height="112" rx="6" fill="#DFC38C" opacity="0.72"/>
            <rect x="-72" y="-56" width="144" height="6" fill="#FFFFFF" opacity="0.55"/>
            <rect x="-72" y="50" width="144" height="6" fill="#B5915A" opacity="0.45"/>
            <!-- Decorative illuminated manuscript border frame & corner florets -->
            <rect x="-56" y="-46" width="112" height="92" rx="6" fill="none" stroke="${c2}" stroke-width="2.4" opacity="0.75"/>
            <rect x="-52" y="-42" width="104" height="84" rx="4" fill="none" stroke="${c1}" stroke-width="1.2" opacity="0.45"/>
            <circle cx="-54" cy="-44" r="3.5" fill="${c3}"/>
            <circle cx="54" cy="-44" r="3.5" fill="${c3}"/>
            <circle cx="-54" cy="44" r="3.5" fill="${c3}"/>
            <circle cx="54" cy="44" r="3.5" fill="${c3}"/>
            <!-- Turned wooden & gold scroll rollers with spiral end-caps & 3-tone shading -->
            <rect x="-86" y="-66" width="22" height="132" rx="10" fill="${c1}"/>
            <rect x="-84" y="-66" width="6" height="132" rx="3" fill="#FFF7DC" opacity="0.45"/>
            <rect x="-73" y="-66" width="9" height="132" rx="4" fill="#181236" opacity="0.34"/>
            <rect x="-87" y="-54" width="24" height="6" rx="2.5" fill="${c2}"/>
            <rect x="-87" y="48" width="24" height="6" rx="2.5" fill="${c2}"/>
            <rect x="64" y="-66" width="22" height="132" rx="10" fill="${c1}"/>
            <rect x="66" y="-66" width="6" height="132" rx="3" fill="#FFF7DC" opacity="0.45"/>
            <rect x="77" y="-66" width="9" height="132" rx="4" fill="#181236" opacity="0.34"/>
            <rect x="63" y="-54" width="24" height="6" rx="2.5" fill="${c2}"/>
            <rect x="63" y="48" width="24" height="6" rx="2.5" fill="${c2}"/>
            <!-- Turned golden finials -->
            <rect x="-79" y="-76" width="8" height="10" rx="3" fill="#C98A2C"/>
            <circle cx="-75" cy="-76" r="7" fill="${c2}"/>
            <circle cx="-77" cy="-78" r="2.5" fill="#FFF7DC" opacity="0.8"/>
            <rect x="-79" y="66" width="8" height="10" rx="3" fill="#C98A2C"/>
            <circle cx="-75" cy="76" r="7" fill="${c2}"/>
            <circle cx="-77" cy="74" r="2.5" fill="#FFF7DC" opacity="0.8"/>
            <rect x="71" y="-76" width="8" height="10" rx="3" fill="#C98A2C"/>
            <circle cx="75" cy="-76" r="7" fill="${c2}"/>
            <circle cx="73" cy="-78" r="2.5" fill="#FFF7DC" opacity="0.8"/>
            <rect x="71" y="66" width="8" height="10" rx="3" fill="#C98A2C"/>
            <circle cx="75" cy="76" r="7" fill="${c2}"/>
            <circle cx="73" cy="74" r="2.5" fill="#FFF7DC" opacity="0.8"/>
            <!-- Illuminated drop-cap miniature with gold leaf & rubricated calligraphy -->
            <rect x="-46" y="-36" width="28" height="28" rx="6" fill="${c3}"/>
            <rect x="-43" y="-33" width="22" height="22" rx="4" fill="#FFE066" opacity="0.35"/>
            <path d="M-38 -15 L-32 -30 L-26 -15 M-36 -20 L-28 -20" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            <rect x="-12" y="-34" width="58" height="6.5" rx="3.2" fill="${c3}"/>
            <rect x="-12" y="-22" width="48" height="4.5" rx="2.2" fill="#3B4E78"/>
            <rect x="-12" y="-13" width="54" height="4.5" rx="2.2" fill="#3B4E78"/>
            <rect x="-46" y="-1" width="92" height="4.5" rx="2.2" fill="#3B4E78"/>
            <rect x="-46" y="10" width="66" height="4.5" rx="2.2" fill="#3B4E78"/>
            <rect x="-46" y="21" width="56" height="4.5" rx="2.2" fill="#5D7299"/>
            <rect x="-46" y="31" width="42" height="4" rx="2" fill="#7D94BF"/>
            <!-- Hanging swallowtail silk ribbons & sculpted embossed wax seal -->
            <path d="M22 36 L14 68 L23 60 L29 69 L32 36 Z" fill="${c3}"/>
            <path d="M36 36 L34 66 L41 59 L49 67 L44 36 Z" fill="#A6264E"/>
            <circle cx="34" cy="28" r="16" fill="#8C1D3E"/>
            <circle cx="33" cy="27" r="14.5" fill="${c3}"/>
            <circle cx="33" cy="27" r="10" fill="${c2}"/>
            <polygon points="33,20 35.2,24.8 40,25.4 36.4,28.8 37.4,33.5 33,31 28.6,33.5 29.6,28.8 26,25.4 30.8,24.8" fill="#FFF7DC"/>
            <circle cx="29" cy="22" r="2.6" fill="#FFFFFF" opacity="0.65"/>
          </g>
        </g>
        ${kzBird(72, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(268, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'glasses')}
      `;

    case 'ship':
      return `
        ${kzGlow(uid, 264, 68, 66, '#FFB800', 0.34)}
        <circle cx="264" cy="68" r="24" fill="#FFB800"/>
        <circle cx="259" cy="64" r="15" fill="#FFF3B0" opacity="0.65"/>
        ${kzCloud(88, 60, 0.9, '#B8EEFF', 0.24)}
        ${kzSparkles(s, '#6BF0FF', c2)}
        <!-- Distant companion trireme on the horizon -->
        <g transform="translate(64, 206) scale(0.45)" opacity="0.62">
          <path d="M0 -34 Q26 -16 20 8 L0 8 Z" fill="#FFF3D1"/>
          <path d="M-22 10 L24 10 L16 22 L-14 22 Z" fill="#3B4E78"/>
        </g>
        <g transform="translate(170, 166)">
          <g class="kz-bob">
            <!-- Rigging shrouds, forestay & backstay -->
            <line x1="-2" y1="-88" x2="-74" y2="20" stroke="#D4F1FF" stroke-width="1.6" opacity="0.55"/>
            <line x1="2" y1="-88" x2="74" y2="20" stroke="#D4F1FF" stroke-width="1.6" opacity="0.55"/>
            <line x1="0" y1="-72" x2="-46" y2="22" stroke="#B8EEFF" stroke-width="1.2" opacity="0.4"/>
            <line x1="0" y1="-72" x2="48" y2="22" stroke="#B8EEFF" stroke-width="1.2" opacity="0.4"/>
            <!-- Carved cedar mast, crow's nest & yardarm spar -->
            <rect x="-4.5" y="-94" width="9" height="122" rx="4.5" fill="#7D3B22"/>
            <rect x="-4.5" y="-94" width="3" height="122" rx="1.5" fill="#C47448"/>
            <rect x="-14" y="-80" width="28" height="7" rx="3.5" fill="#9E5230"/>
            <rect x="-54" y="-76" width="118" height="6" rx="3" fill="#6E3522" transform="rotate(-4)"/>
            <!-- Swelling foresail with sunlit curve & cool fold shadow -->
            <path d="M-5 -68 Q-50 -44 -44 -8 Q-20 -16 -5 -12 Z" fill="#FFF7DC"/>
            <path d="M-5 -68 Q-26 -46 -22 -13 Q-12 -15 -5 -12 Z" fill="#B8D0EB" opacity="0.45"/>
            <!-- Billowing cel-shaded square mainsail with sewn panel seams & sun emblem -->
            <path d="M4 -80 C48 -68 74 -40 60 0 C32 -12 14 -10 4 -6 Z" fill="${c1}"/>
            <!-- Sunlit top-left billowing highlight & wind-pocket shadow fold -->
            <path d="M4 -80 C34 -72 52 -54 50 -24 C32 -36 16 -46 4 -52 Z" fill="#FFF7DC" opacity="0.34"/>
            <path d="M36 -54 C58 -42 68 -20 60 0 C40 -10 26 -10 18 -8 C34 -20 42 -36 36 -54 Z" fill="#181B45" opacity="0.28"/>
            <!-- Sewn sail stripes & painted classical emblem -->
            <path d="M8 -52 Q36 -46 58 -36" stroke="#FFF7DC" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.82"/>
            <path d="M8 -26 Q34 -22 56 -14" stroke="${c2}" stroke-width="4.5" stroke-linecap="round" fill="none" opacity="0.88"/>
            <circle cx="34" cy="-37" r="7" fill="${c2}"/>
            <circle cx="34" cy="-37" r="3.5" fill="#FFF7DC"/>
            <!-- Fluttering masthead pennant -->
            <path class="kz-sway" d="M4 -94 Q26 -92 48 -84 Q28 -78 4 -74 Z" fill="${c3}"/>
            <!-- Sweeping bank of wooden trireme oars dipping into the waves -->
            ${[-44, -26, -8, 10, 28, 46].map((ox) => `
              <line x1="${ox}" y1="42" x2="${ox - 16}" y2="70" stroke="#D99B5E" stroke-width="3.2" stroke-linecap="round"/>
              <line x1="${ox - 12}" y1="63" x2="${ox - 18}" y2="73" stroke="#FFF7DC" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>
            `).join('')}
            <!-- Curved swan-neck sternpost & bronze-sheathed bow ram -->
            <path d="M-76 24 C-86 12 -90 -4 -78 -10 C-72 -13 -68 -6 -72 0 C-76 6 -72 14 -64 22 Z" fill="#8C4227"/>
            <path d="M-78 -10 C-84 -6 -84 4 -78 14" stroke="#FFE082" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <polygon points="74,34 98,42 74,48" fill="#E09A2B"/>
            <polygon points="74,34 98,42 74,41" fill="#FFF7DC" opacity="0.75"/>
            <!-- Layered clinker-built timber hull with sunlit upper strake & deep-indigo keel shadow -->
            <path d="M-80 20 C-72 42 -58 56 -44 58 L50 58 C64 56 76 42 84 20 Z" fill="#7D3B22"/>
            <path d="M-76 20 L80 20 L74 32 L-70 32 Z" fill="${c2}"/>
            <path d="M-76 20 L80 20 L78 24 L-74 24 Z" fill="#FFF7DC" opacity="0.65"/>
            <line x1="-68" y1="38" x2="72" y2="38" stroke="#4A2115" stroke-width="1.8" opacity="0.6"/>
            <line x1="-60" y1="46" x2="64" y2="46" stroke="#4A2115" stroke-width="1.8" opacity="0.6"/>
            <path d="M-66 44 L70 44 C62 54 54 58 46 58 L-44 58 C-54 58 -60 52 -66 44 Z" fill="#1C1438" opacity="0.52"/>
            <!-- Apotropaic painted eye on the bow & glowing prow lantern -->
            <ellipse cx="64" cy="28" rx="6.5" ry="3.8" fill="#FFF7DC"/>
            <circle cx="65" cy="28" r="2.2" fill="#182B54"/>
            <circle cx="80" cy="12" r="5" fill="#FFE066"/>
            <circle cx="80" cy="12" r="9.5" fill="#FFB800" opacity="0.28"/>
            <!-- Row of bossed hoplite shields along the gunwale -->
            ${[-42, -20, 2, 24, 44].map((sx, idx) => `
              <circle cx="${sx}" cy="36" r="7.5" fill="${idx % 2 === 0 ? c3 : c1}"/>
              <circle cx="${sx}" cy="36" r="6" fill="none" stroke="#FFF7DC" stroke-width="1.4" opacity="0.85"/>
              <circle cx="${sx}" cy="36" r="2.2" fill="#FFE066"/>
            `).join('')}
            ${kzBird(-34, 4, 0.72, '#00F5D4', '#3A86FF', '#FFB800', false, 'helmet')}
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#005F8C', 'ocean', s)}
      `;

    case 'war-empire':
      return `
        ${kzGlow(uid, 170, 140, 92, c3, 0.28)}
        ${kzMountainRange(10, 164, '#1B2D58', '#29427A', '#FFB8D0')}
        ${kzSparkles(s, c2, c3)}
        ${seamlessGround(uid, '#3A2354', '#1C1638', 'hills', s)}
        <!-- Fortified Imperial Citadel Twin Towers with crenellations, ashlar courses & fluttering banners -->
        <!-- Left Tower -->
        <rect x="58" y="144" width="52" height="100" rx="3" fill="#2A3E6E"/>
        <rect x="58" y="144" width="10" height="100" rx="2" fill="#5270B0" opacity="0.55"/>
        <rect x="92" y="144" width="18" height="100" rx="2" fill="#141F42" opacity="0.72"/>
        <rect x="54" y="134" width="60" height="14" rx="2" fill="#3D5994"/>
        <rect x="54" y="126" width="12" height="10" rx="2" fill="#4D6EB0"/>
        <rect x="78" y="126" width="12" height="10" rx="2" fill="#4D6EB0"/>
        <rect x="102" y="126" width="12" height="10" rx="2" fill="#324B80"/>
        <line x1="60" y1="168" x2="108" y2="168" stroke="#18264D" stroke-width="1.6" opacity="0.5"/>
        <line x1="60" y1="192" x2="108" y2="192" stroke="#18264D" stroke-width="1.6" opacity="0.5"/>
        <rect x="79" y="160" width="6" height="18" rx="3" fill="#FFB800" opacity="0.85"/>
        <path class="kz-sway" d="M62 126 L62 104 L84 112 L62 120 Z" fill="${c3}"/>
        <!-- Right Tower -->
        <rect x="230" y="144" width="52" height="100" rx="3" fill="#2A3E6E"/>
        <rect x="230" y="144" width="10" height="100" rx="2" fill="#5270B0" opacity="0.55"/>
        <rect x="264" y="144" width="18" height="100" rx="2" fill="#141F42" opacity="0.72"/>
        <rect x="226" y="134" width="60" height="14" rx="2" fill="#3D5994"/>
        <rect x="226" y="126" width="12" height="10" rx="2" fill="#4D6EB0"/>
        <rect x="250" y="126" width="12" height="10" rx="2" fill="#4D6EB0"/>
        <rect x="274" y="126" width="12" height="10" rx="2" fill="#324B80"/>
        <line x1="232" y1="168" x2="280" y2="168" stroke="#18264D" stroke-width="1.6" opacity="0.5"/>
        <line x1="232" y1="192" x2="280" y2="192" stroke="#18264D" stroke-width="1.6" opacity="0.5"/>
        <rect x="253" y="160" width="6" height="18" rx="3" fill="#FFB800" opacity="0.85"/>
        <path class="kz-sway" style="animation-delay:0.4s" d="M278 126 L278 104 L256 112 L278 120 Z" fill="${c2}"/>
        <!-- Hero Ornate Imperial Shield & Crossed Beveled Gladius Blades -->
        <g transform="translate(170, 152)">
          <g class="kz-bob">
            <!-- Crossed Gladius Sword 1 (bottom-left to top-right) with 3-tone metallic bevel & bronze hilt -->
            <g transform="rotate(-45)">
              <polygon points="-7,46 -7,-74 0,-92 7,-74 7,46" fill="#C9DCF5"/>
              <polygon points="-7,46 -7,-74 0,-92 0,46" fill="#FFFFFF" opacity="0.78"/>
              <polygon points="0,-92 7,-74 7,46 0,46" fill="#5D77A8"/>
              <rect x="-18" y="44" width="36" height="8" rx="4" fill="#E09A2B"/>
              <rect x="-18" y="44" width="22" height="3" rx="1.5" fill="#FFF7DC" opacity="0.75"/>
              <rect x="-5" y="52" width="10" height="22" rx="3" fill="#6B3423"/>
              <circle cx="0" cy="77" r="7.5" fill="#FFE066"/>
              <circle cx="-2" cy="75" r="2.5" fill="#FFFFFF" opacity="0.75"/>
            </g>
            <!-- Crossed Gladius Sword 2 (bottom-right to top-left) -->
            <g transform="rotate(45)">
              <polygon points="-7,46 -7,-74 0,-92 7,-74 7,46" fill="#C9DCF5"/>
              <polygon points="-7,46 -7,-74 0,-92 0,46" fill="#FFFFFF" opacity="0.78"/>
              <polygon points="0,-92 7,-74 7,46 0,46" fill="#5D77A8"/>
              <rect x="-18" y="44" width="36" height="8" rx="4" fill="#E09A2B"/>
              <rect x="-18" y="44" width="22" height="3" rx="1.5" fill="#FFF7DC" opacity="0.75"/>
              <rect x="-5" y="52" width="10" height="22" rx="3" fill="#6B3423"/>
              <circle cx="0" cy="77" r="7.5" fill="#FFE066"/>
              <circle cx="-2" cy="75" r="2.5" fill="#FFFFFF" opacity="0.75"/>
            </g>
            <!-- Sculpted 3-tone Imperial Heater Shield with gilded bronze rim & rivets -->
            <path d="M0 -62 L54 -40 L48 18 C40 50 18 68 0 76 C-18 68 -40 50 -48 18 L-54 -40 Z" fill="#C98A2C"/>
            <path d="M0 -62 L-54 -40 L-48 18 C-40 50 -18 68 0 76 Z" fill="#FFE066" opacity="0.55"/>
            <path d="M0 -55 L46 -36 L41 16 C34 44 15 60 0 68 C-15 60 -34 44 -41 16 L-46 -36 Z" fill="${c1}"/>
            <!-- Sunlit left shield facet & cool indigo right shadow facet -->
            <path d="M0 -55 L-46 -36 L-41 16 C-34 44 -15 60 0 68 Z" fill="#FFF7DC" opacity="0.18"/>
            <path d="M0 -55 L46 -36 L41 16 C34 44 15 60 0 68 Z" fill="#181236" opacity="0.34"/>
            <!-- Rim rivets -->
            <circle cx="-40" cy="-30" r="2.5" fill="#FFF7DC"/>
            <circle cx="40" cy="-30" r="2.5" fill="#FFE066"/>
            <circle cx="-36" cy="14" r="2.5" fill="#FFF7DC"/>
            <circle cx="36" cy="14" r="2.5" fill="#FFE066"/>
            <circle cx="0" cy="58" r="2.5" fill="#FFE066"/>
            <!-- Heraldic sunburst star & central raised boss -->
            <polygon points="0,-34 9,-10 34,-10 14,6 22,30 0,16 -22,30 -14,6 -34,-10 -9,-10" fill="${c2}"/>
            <polygon points="0,-34 -9,-10 -34,-10 -14,6 -22,30 0,16" fill="#FFF7DC" opacity="0.45"/>
            <circle cx="0" cy="2" r="10" fill="${c3}"/>
            <circle cx="-2.5" cy="-0.5" r="4.5" fill="#FFF7DC" opacity="0.72"/>
          </g>
        </g>
        ${kzBird(86, 218, 0.85, c1, '#3A86FF', '#FFB800', false, 'helmet')}
        ${kzBird(254, 218, 0.85, c2, '#FF6B2B', '#FF4D79', true, 'crown')}
      `;

    case 'culture':
    default:
      return `
        ${kzGlow(uid, 170, 138, 94, c2, 0.28)}
        ${kzSparkles(s, c1, c3)}
        ${kzTree(44, 240, 0.88, '#6B3423', '#FF85A1', '#9B5CFF', 'round')}
        ${kzTree(296, 240, 0.88, '#6B3423', '#00F5D4', '#3A86FF', 'round')}
        ${seamlessGround(uid, c1, '#2B225A', 'hills', s)}
        <!-- Stepped Classical Amphitheatre Arches behind the hero emblem -->
        <path d="M74 242 A96 96 0 0 1 266 242" fill="none" stroke="${c2}" stroke-width="6" opacity="0.28"/>
        <path d="M94 242 A76 76 0 0 1 246 242" fill="none" stroke="#FFF7DC" stroke-width="4" opacity="0.25"/>
        <path d="M114 242 A56 56 0 0 1 226 242" fill="none" stroke="${c3}" stroke-width="3.5" opacity="0.28"/>
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            ${v === 0 ? `
              <!-- Sculpted 3-Tone Cel-Shaded Classical Theatre Comedy & Tragedy Masks -->
              <!-- Tragedy Mask (back-right, angled slightly) -->
              <g transform="translate(26, 8) rotate(10)">
                <path d="M-32 -28 C-32 -42 32 -42 32 -28 L30 12 C28 32 14 44 0 46 C-14 44 -28 32 -30 12 Z" fill="${c3}"/>
                <path d="M0 -38 C16 -38 32 -34 32 -28 L30 12 C28 32 14 44 0 46 Z" fill="#181236" opacity="0.34"/>
                <path d="M-28 -24 C-26 -35 -10 -36 0 -36 C-14 -30 -20 -18 -20 12 C-24 4 -28 -8 -28 -24 Z" fill="#FFF7DC" opacity="0.32"/>
                <!-- Crown laurel trim -->
                <path d="M-24 -32 Q0 -44 24 -32" stroke="#FFE066" stroke-width="4" stroke-linecap="round" fill="none"/>
                <!-- Expressive furrowed brows, carved eyes & tragic mouth -->
                <path d="M-19 -14 L-7 -18 M19 -14 L7 -18" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="-12" cy="-5" rx="6" ry="4.5" fill="#140D26"/>
                <ellipse cx="12" cy="-5" rx="6" ry="4.5" fill="#140D26"/>
                <path d="M-14 24 Q0 10 14 24 Q0 18 -14 24 Z" fill="#140D26"/>
                <path d="M-12 25 Q0 16 12 25" stroke="#FFF7DC" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
              </g>
              <!-- Comedy Mask (front-left, sunlit hero) -->
              <g transform="translate(-26, -6) rotate(-10)">
                <path d="M-34 -28 C-34 -44 34 -44 34 -28 L31 12 C29 34 14 46 0 48 C-14 46 -29 34 -31 12 Z" fill="${c1}"/>
                <path d="M-30 -24 C-28 -36 -10 -38 2 -38 C-14 -30 -22 -16 -22 14 C-26 6 -30 -8 -30 -24 Z" fill="#FFF7DC" opacity="0.45"/>
                <path d="M4 -39 C18 -38 34 -34 34 -28 L31 12 C29 34 14 46 0 48 C10 38 14 20 14 -12 C14 -24 10 -34 4 -39 Z" fill="#181236" opacity="0.28"/>
                <!-- Golden theatre headband & rosy sculpted cheeks -->
                <path d="M-26 -32 Q0 -45 26 -32" stroke="#FFE066" stroke-width="4.5" stroke-linecap="round" fill="none"/>
                <circle cx="0" cy="-38" r="4" fill="#FFF7DC"/>
                <ellipse cx="-18" cy="6" rx="6" ry="3.5" fill="#FF6B9D" opacity="0.45"/>
                <ellipse cx="18" cy="6" rx="6" ry="3.5" fill="#FF6B9D" opacity="0.45"/>
                <!-- Joyful arched eyes & open laughing mouth -->
                <path d="M-20 -6 Q-13 -16 -6 -6" stroke="#140D26" stroke-width="4.5" stroke-linecap="round" fill="none"/>
                <path d="M6 -6 Q13 -16 20 -6" stroke="#140D26" stroke-width="4.5" stroke-linecap="round" fill="none"/>
                <path d="M-18 12 Q0 34 18 12 Q0 18 -18 12 Z" fill="#140D26"/>
                <path d="M-12 15 Q0 20 12 15" stroke="#FFF7DC" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              </g>
            ` : `
              <!-- Ornate Classical Apollo's Golden Kithara / Lyre with Tortoiseshell Soundbox -->
              <!-- Curved sculpted golden horn arms with 3-tone highlights & shadows -->
              <path d="M-34 -46 C-62 -22 -54 32 -18 44" stroke="#9E6212" stroke-width="14" stroke-linecap="round" fill="none"/>
              <path d="M-34 -46 C-60 -22 -52 30 -18 42" stroke="${c2}" stroke-width="10" stroke-linecap="round" fill="none"/>
              <path d="M-36 -46 C-56 -26 -54 6 -38 26" stroke="#FFF7DC" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.72"/>
              <path d="M34 -46 C62 -22 54 32 18 44" stroke="#6E3F0C" stroke-width="14" stroke-linecap="round" fill="none"/>
              <path d="M34 -46 C60 -22 52 30 18 42" stroke="${c2}" stroke-width="10" stroke-linecap="round" fill="none"/>
              <path d="M36 -46 C54 -26 52 6 38 26" stroke="#FFF7DC" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.42"/>
              <!-- Carved soundbox base with decorative acoustic rosette -->
              <path d="M-34 22 C-34 14 34 14 34 22 L28 48 C18 58 -18 58 -28 48 Z" fill="${c1}"/>
              <path d="M-32 22 C-24 18 -10 18 -6 52 L-28 48 Z" fill="#FFF7DC" opacity="0.34"/>
              <path d="M6 18 L34 22 L28 48 C18 56 6 56 6 56 Z" fill="#181236" opacity="0.32"/>
              <circle cx="0" cy="36" r="10" fill="#1C1438"/>
              <circle cx="0" cy="36" r="6.5" fill="none" stroke="#FFE066" stroke-width="2"/>
              <circle cx="0" cy="36" r="2.5" fill="#FFF7DC"/>
              <!-- Carved wooden crossbar with golden finials & tuning pegs -->
              <rect x="-46" y="-54" width="92" height="14" rx="7" fill="${c1}"/>
              <rect x="-44" y="-53" width="66" height="4.5" rx="2.2" fill="#FFF7DC" opacity="0.55"/>
              <rect x="14" y="-54" width="32" height="14" rx="6" fill="#181236" opacity="0.28"/>
              <circle cx="-46" cy="-47" r="7" fill="#FFE066"/>
              <circle cx="46" cy="-47" r="7" fill="#FFE066"/>
              <!-- 5 Taut gleaming golden strings with tuning pegs -->
              ${[-20, -10, 0, 10, 20].map((lx) => `
                <circle cx="${lx}" cy="-56" r="3" fill="#FFF7DC"/>
                <line x1="${lx}" y1="-40" x2="${lx}" y2="26" stroke="#FFF7DC" stroke-width="2.2" opacity="0.92"/>
              `).join('')}
              <!-- Floating stylized musical notes -->
              <g transform="translate(-52, -62)">
                <g class="kz-float-up">
                  <circle cx="0" cy="0" r="6" fill="${c3}"/>
                  <rect x="4" y="-18" width="3" height="18" rx="1.5" fill="${c3}"/>
                  <path d="M5 -18 L15 -14 L15 -9 L5 -13 Z" fill="${c3}"/>
                </g>
              </g>
              <g transform="translate(50, -56)">
                <g class="kz-float-up" style="animation-delay:0.8s">
                  <circle cx="0" cy="0" r="5.5" fill="${c1}"/>
                  <rect x="3.5" y="-16" width="3" height="16" rx="1.5" fill="${c1}"/>
                </g>
              </g>
            `}
          </g>
        </g>
        ${kzBird(86, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'laurel')}
        ${kzBird(254, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;
  }
}
