// 19 Bespoke Kurzgesagt Dioramas ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Medieval, Renaissance & Early Industrial (#048ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“#078)
// Eliminates all shared-template clones so every single event has its own one-of-a-kind scene!
import { kzBird, kzCloud, kzGlow, kzMountainRange, kzSparkles, kzTree, seamlessGround } from './helpers.js?v=17';

export function renderUniqueMidScene(event, uid, [c1, c2, c3]) {
  const id = event.id;

  switch (id) {
    // #048 House of Wisdom & Algebra ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Turquoise Baghdad Dome, Golden Astrolabe & Glowing Equations
    case 48:
      return `
        ${kzGlow(uid, 170, 128, 96, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'palm')}
        ${seamlessGround(uid, '#176152', '#0B2B38', 'desert', id)}
        <!-- Iconic Turquoise Dome of Baghdad's House of Wisdom -->
        <path d="M114 166 C114 102 152 84 170 76 C188 84 226 102 226 166 Z" fill="#00D4E6"/>
        <path d="M170 76 C188 84 226 102 226 166 L170 166 Z" fill="#0096C7" opacity="0.55"/>
        <circle cx="170" cy="70" r="6" fill="#FFB800"/>
        <rect x="92" y="164" width="156" height="78" rx="8" fill="#E3B266"/>
        <rect x="170" y="164" width="78" height="78" rx="6" fill="#C4914A"/>
        <path d="M148 242 L148 198 C148 180 192 180 192 198 L192 242 Z" fill="#182C54"/>
        <!-- Floating golden algebra symbols -->
        <text class="kz-float-up" x="84" y="114" fill="#FFE066" font-size="22" font-weight="800" font-family="Fredoka,sans-serif">xÃƒâ€šÃ‚Â²</text>
        <text class="kz-float-up" style="animation-delay:0.8s" x="236" y="110" fill="#00F5D4" font-size="20" font-weight="800" font-family="Fredoka,sans-serif">a+b</text>
        ${kzBird(116, 220, 0.82, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(228, 220, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #050 Vikings Reach North America ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Dragon-Prow Longship, Striped Sail & Northern Aurora
    case 50:
      return `
        ${kzGlow(uid, 170, 96, 86, '#00F5D4', 0.3)}
        <!-- Shimmering green/violet Norse Aurora -->
        <path d="M34 92 C110 50 218 112 306 66" fill="none" stroke="#00F5D4" stroke-width="10" opacity="0.35"/>
        <path d="M44 86 C116 48 214 106 296 62" fill="none" stroke="#9B5CFF" stroke-width="4" opacity="0.55"/>
        <g transform="translate(170, 176)">
          <g class="kz-bob">
            <!-- Red & White Striped Viking Square Sail -->
            <rect x="-4" y="-82" width="8" height="104" rx="4" fill="#6B3423"/>
            <rect x="-44" y="-74" width="88" height="62" rx="10" fill="#FFF8E7"/>
            <rect x="-26" y="-74" width="18" height="62" fill="#FF3D5A"/>
            <rect x="10" y="-74" width="18" height="62" fill="#FF3D5A"/>
            <!-- Sweeping curved dragon-prow longship hull -->
            <path d="M-84 12 C-66 46 66 46 84 12 C78 28 62 36 0 36 C-62 36 -78 28 -84 12 Z" fill="#6B3423"/>
            <path d="M-78 16 C-88 -4 -84 -24 -70 -26 C-62 -24 -64 -10 -72 -6" stroke="#FFB800" stroke-width="7" fill="none"/>
            <path d="M78 16 C88 -2 86 -18 76 -22" stroke="#FFB800" stroke-width="6" fill="none"/>
            <!-- Row of painted round shields -->
            ${[-42, -22, -2, 18, 38].map((sx, i) => `
              <circle cx="${sx}" cy="24" r="7.5" fill="${i % 2 === 0 ? '#3A86FF' : '#FFB800'}" stroke="#FFF8E7" stroke-width="2"/>
            `).join('')}
          </g>
        </g>
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', id)}
        ${kzBird(156, 176, 0.72, '#00D4E6', '#3A86FF', '#FFB800', false, 'helmet')}
      `;

    // #051 Rise of Medieval Universities ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Twin Gothic Spires, Rose Window & Glowing Books
    case 51:
      return `
        ${kzGlow(uid, 170, 128, 92, '#9B5CFF', 0.28)}
        ${kzSparkles(id, '#FFE066', '#C49BFF')}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'pine')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Gothic University Hall with Glowing Stained-Glass Rose Window -->
        <rect x="84" y="138" width="172" height="104" rx="8" fill="#5D7299"/>
        <rect x="170" y="138" width="86" height="104" rx="6" fill="#465A80"/>
        <path d="M84 140 Q100 94 116 140 Z" fill="#9B5CFF"/>
        <path d="M224 140 Q240 94 256 140 Z" fill="#9B5CFF"/>
        <path d="M126 140 Q170 98 214 140 Z" fill="#3B4E78"/>
        <!-- Glowing Rose Window -->
        <circle cx="170" cy="176" r="22" fill="#182C54" stroke="#FFE066" stroke-width="3.5"/>
        <circle cx="170" cy="176" r="14" fill="#FF4D79" opacity="0.8"/>
        <circle cx="170" cy="176" r="7" fill="#00F5D4"/>
        ${kzBird(106, 220, 0.84, '#9B5CFF', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(236, 220, 0.82, '#FFE066', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #053 The Mongol Empire & Pax Mongolica ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Ornate White Steppe Ger (Yurt) & Golden Banner
    case 53:
      return `
        ${kzGlow(uid, 170, 142, 92, '#FFB800', 0.28)}
        ${kzMountainRange(16, 166, '#233D6B', '#355A96', '#FFFFFF')}
        ${seamlessGround(uid, '#7CFF6B', '#1B6B4E', 'hills', id)}
        <!-- Iconic White Circular Mongol Ger (Yurt) with ornate red door -->
        <path d="M98 186 C116 142 224 142 242 186 Z" fill="#FFF8E7"/>
        <rect x="98" y="182" width="144" height="60" rx="10" fill="#F0E6D2"/>
        <rect x="170" y="182" width="72" height="60" rx="8" fill="#D8CCB4"/>
        <rect x="98" y="182" width="144" height="9" rx="4" fill="#FF4D79"/>
        <rect x="154" y="198" width="32" height="44" rx="8" fill="#D90429"/>
        <circle cx="170" cy="216" r="5" fill="#FFE066"/>
        <!-- Crown smoke ring & fluttering horse-tail tug banner -->
        <ellipse cx="170" cy="150" rx="22" ry="6" fill="#FFB800"/>
        <line x1="264" y1="112" x2="264" y2="242" stroke="#8C4227" stroke-width="5"/>
        <path class="kz-sway" d="M264 114 Q292 122 296 138 Q276 140 264 134 Z" fill="#00D4E6"/>
        ${kzBird(74, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'helmet')}
      `;

    // #054 Signing of the Magna Carta ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Royal Pavilion Tent, Crimson Wax Seal & Feather Quill
    case 54:
      return `
        ${kzGlow(uid, 170, 138, 90, '#FF4D79', 0.28)}
        ${kzTree(42, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${kzTree(298, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Striped Runnymede Royal Pavilion Tent -->
        <path d="M84 152 Q170 86 256 152 Z" fill="#FF4D79"/>
        <path d="M128 152 Q170 86 212 152 Z" fill="#FFF8E7"/>
        <rect x="96" y="152" width="148" height="88" rx="6" fill="#2A467D"/>
        <path d="M116 240 L116 172 Q170 156 224 172 L224 240 Z" fill="#182C54"/>
        <!-- Giant Glowing Magna Carta Charter & Crimson Seal -->
        <rect x="134" y="176" width="72" height="54" rx="8" fill="#FFF3D1"/>
        <line x1="146" y1="190" x2="194" y2="190" stroke="#3B4E78" stroke-width="3.5"/>
        <line x1="146" y1="202" x2="188" y2="202" stroke="#3B4E78" stroke-width="3"/>
        <circle cx="186" cy="216" r="10" fill="#D90429"/>
        <circle cx="186" cy="216" r="5" fill="#FFE066"/>
        ${kzBird(80, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'crown')}
        ${kzBird(260, 218, 0.84, '#00D4E6', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #055 Invention of Eyeglasses ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Giant Gleaming Brass Spectacles Magnifying Illuminated Text
    case 55:
      return `
        ${kzGlow(uid, 170, 142, 92, '#00D4E6', 0.3)}
        ${kzSparkles(id, '#6BF0FF', '#FFE066')}
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', id)}
        <!-- Open medieval book in background -->
        <rect x="86" y="166" width="168" height="72" rx="12" fill="#FFF3D1"/>
        <line x1="170" y1="166" x2="170" y2="238" stroke="#D4B896" stroke-width="4"/>
        <!-- Giant floating brass spectacles with sparkling glass lenses -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <circle cx="-46" cy="0" r="36" fill="rgba(107,240,255,0.28)" stroke="#FFB800" stroke-width="8"/>
            <circle cx="46" cy="0" r="36" fill="rgba(107,240,255,0.28)" stroke="#FFB800" stroke-width="8"/>
            <path d="M-10 0 Q0 -14 10 0" stroke="#FFB800" stroke-width="7" fill="none"/>
            <path d="M-66 -14 A26 26 0 0 1 -36 -26" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.7"/>
            <path d="M26 -14 A26 26 0 0 1 56 -26" stroke="#FFFFFF" stroke-width="4" fill="none" opacity="0.7"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.86, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#9B5CFF', '#FF4D79', '#FFB800', true, 'glasses')}
      `;

    // #058 The Black Death Pandemic ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glowing Apothecary Lantern, Venetian Quarantine Arch & Herbal Flasks
    case 58:
      return `
        ${kzGlow(uid, 170, 134, 90, '#7CFF6B', 0.28)}
        ${kzCloud(88, 64, 0.9, '#9B5CFF', 0.24)}
        ${seamlessGround(uid, '#3B2854', '#18132B', 'city', id)}
        <!-- Glowing Apothecary Glass Lantern Hanging From Arch -->
        <path d="M84 242 L84 118 Q170 76 256 118 L256 242" fill="none" stroke="#4A5568" stroke-width="14"/>
        <g transform="translate(170, 148)">
          <g class="kz-tilt">
            <line x1="0" y1="-44" x2="0" y2="-22" stroke="#FFB800" stroke-width="4"/>
            <rect x="-24" y="-22" width="48" height="58" rx="14" fill="#182C54" stroke="#FFB800" stroke-width="5"/>
            <circle class="kz-pulse-soft" cx="0" cy="8" r="16" fill="#7CFF6B" opacity="0.85"/>
            <circle cx="0" cy="8" r="8" fill="#FFF8E7"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#9B5CFF', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#00F5D4', '#00A878', '#FFB800', true, 'none')}
      `;

    // #059 Zheng HeÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢s Treasure Fleets ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Colossal 3-Masted Crimson Chinese Junk Ship
    case 59:
      return `
        ${kzGlow(uid, 256, 72, 62, '#FFB800', 0.34)}
        <circle cx="256" cy="72" r="24" fill="#FFB800"/>
        <g transform="translate(170, 172)">
          <g class="kz-bob">
            <!-- Three iconic ribbed crimson Ming battened sails -->
            ${[-52, 0, 52].map((mx, i) => `
              <rect x="${mx - 3}" y="${i === 1 ? -88 : -70}" width="6" height="${i === 1 ? 110 : 92}" rx="3" fill="#6B3423"/>
              <path d="M${mx + 3} ${i === 1 ? -84 : -66} Q${mx + 38} ${i === 1 ? -54 : -42} ${mx + 32} -6 L${mx + 3} -10 Z" fill="${i === 1 ? '#FF3D5A' : '#FF6B2B'}"/>
              <line x1="${mx + 3}" y1="${i === 1 ? -60 : -46}" x2="${mx + 34}" y2="${i === 1 ? -56 : -42}" stroke="#FFE066" stroke-width="2.2"/>
              <line x1="${mx + 3}" y1="${i === 1 ? -34 : -26}" x2="${mx + 34}" y2="${i === 1 ? -30 : -22}" stroke="#FFE066" stroke-width="2.2"/>
            `).join('')}
            <!-- Towering Ming Treasure Hull -->
            <path d="M-86 16 L88 12 C80 44 62 54 44 54 L-52 54 C-72 54 -82 38 -86 16 Z" fill="#8C2D19"/>
            <rect x="-80" y="16" width="162" height="10" rx="4" fill="#FFB800"/>
          </g>
        </g>
        ${seamlessGround(uid, '#00B4D8', '#023E8A', 'ocean', id)}
        ${kzBird(168, 174, 0.72, '#FFB800', '#FF4D79', '#FFE066', false, 'crown')}
      `;

    // #062 The Columbian Exchange ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Twin Hemispheres Connected by Glowing Golden Trade Arcs
    case 62:
      return `
        ${kzGlow(uid, 170, 138, 96, '#00D4E6', 0.3)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#0096C7', '#023E8A', 'ocean', id)}
        <!-- Americas & Old World glowing globes -->
        <circle cx="96" cy="148" r="44" fill="#0096C7"/>
        <path d="M78 122 C94 128 102 146 92 164 C84 176 74 156 78 122 Z" fill="#00E07A"/>
        <circle cx="244" cy="148" r="44" fill="#0096C7"/>
        <path d="M226 124 C248 118 268 134 260 158 C248 172 224 156 226 124 Z" fill="#7CFF6B"/>
        <!-- Bidirectional glowing exchange arcs -->
        <path class="kz-dash" d="M126 116 Q170 76 214 116" stroke="#FFB800" stroke-width="4.5" stroke-dasharray="10 6" fill="none"/>
        <path class="kz-dash" d="M214 180 Q170 214 126 180" stroke="#FF4D79" stroke-width="4.5" stroke-dasharray="10 6" fill="none"/>
        ${kzBird(170, 218, 0.84, '#00F5D4', '#3A86FF', '#FFB800', false, 'none')}
      `;

    // #063 High Renaissance Art & Anatomy ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Vitruvian Golden Ratio Circle, Square & Artist Easel
    case 63:
      return `
        ${kzGlow(uid, 170, 138, 96, '#FFB800', 0.3)}
        ${kzSparkles(id, '#FFE066', '#F15BB5')}
        ${seamlessGround(uid, '#B5835A', '#4A2B1D', 'city', id)}
        <!-- Golden Vitruvian Geometry Medallion -->
        <g transform="translate(170, 144)">
          <g class="kz-bob">
            <circle cx="0" cy="0" r="68" fill="#FFF3D1" stroke="#FFB800" stroke-width="5"/>
            <rect x="-48" y="-48" width="96" height="96" rx="8" fill="none" stroke="#FF4D79" stroke-width="3.5"/>
            <line x1="-48" y1="-48" x2="48" y2="48" stroke="#00D4E6" stroke-width="2" opacity="0.6"/>
            <line x1="48" y1="-48" x2="-48" y2="48" stroke="#00D4E6" stroke-width="2" opacity="0.6"/>
            <!-- Stylized Kurzgesagt Vitruvian Bird inside the Golden Ratio! -->
            <circle cx="0" cy="-16" r="14" fill="#3A86FF"/>
            <circle cx="0" cy="14" r="18" fill="#00D4E6"/>
            <path d="M-38 -4 L38 -4 M-28 42 L0 16 L28 42" stroke="#182C54" stroke-width="4"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#FF4D79', '#9B5CFF', '#FFB800', false, 'none')}
        ${kzBird(266, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'glasses')}
      `;

    // #066 Circulation of the Blood ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Pulsing Stylized Kurzgesagt Heart & Red/Blue Vascular Loops
    case 66:
      return `
        ${kzGlow(uid, 170, 138, 94, '#FF3D68', 0.32)}
        ${kzSparkles(id, '#FF85A1', '#6BF0FF')}
        ${seamlessGround(uid, '#4A1D3D', '#1C112B', 'cosmic', id)}
        <!-- Circulatory red & blue figure-8 vessel loops -->
        <ellipse class="kz-dash" cx="116" cy="146" rx="52" ry="34" fill="none" stroke="#FF3D68" stroke-width="6" stroke-dasharray="14 8"/>
        <ellipse class="kz-dash" cx="224" cy="146" rx="52" ry="34" fill="none" stroke="#3A86FF" stroke-width="6" stroke-dasharray="14 8"/>
        <!-- Pulsing central heart -->
        <g transform="translate(170, 146)">
          <g class="kz-pulse">
            <path d="M0 36 C-42 6 -46 -32 -18 -36 C-4 -38 0 -24 0 -24 C0 -24 4 -38 18 -36 C46 -32 42 6 0 36 Z" fill="#FF3D68"/>
            <circle cx="-14" cy="-16" r="7" fill="#FF99B3" opacity="0.65"/>
          </g>
        </g>
        ${kzBird(74, 218, 0.85, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #069 First Practical Steam Engine ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Rocking-Beam Piston Pump, Boiler & Flywheel
    case 69:
      return `
        ${kzGlow(uid, 170, 148, 92, '#FF8C42', 0.28)}
        <g class="kz-float-up" opacity="0.75">
          <circle cx="106" cy="76" r="14" fill="#EBF4FF"/>
          <circle cx="122" cy="60" r="18" fill="#B8EEFF"/>
        </g>
        ${seamlessGround(uid, '#5C4D7D', '#26234A', 'city', id)}
        <!-- Brick boiler & glowing brass cylinder -->
        <rect x="84" y="168" width="64" height="74" rx="10" fill="#B55239"/>
        <rect x="98" y="188" width="36" height="32" rx="8" fill="#FF6B2B"/>
        <rect x="106" y="196" width="20" height="16" rx="5" fill="#FFE066"/>
        <!-- Rocking overhead beam -->
        <rect x="162" y="128" width="16" height="114" rx="6" fill="#5D7299"/>
        <g transform="translate(170, 130)">
          <g class="kz-tilt">
            <rect x="-74" y="-8" width="148" height="16" rx="8" fill="#FFB800"/>
            <circle cx="0" cy="0" r="11" fill="#FF4D79"/>
          </g>
        </g>
        <!-- Spinning flywheel -->
        <g transform="translate(236, 198)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="36" fill="none" stroke="#00D4E6" stroke-width="8"/>
            <line x1="-32" y1="0" x2="32" y2="0" stroke="#6BF0FF" stroke-width="4"/>
            <line x1="0" y1="-32" x2="0" y2="32" stroke="#6BF0FF" stroke-width="4"/>
          </g>
        </g>
        ${kzBird(62, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'glasses')}
      `;

    // #070 The Industrial Revolution ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Twin Brick Factory Chimneys, Glowing Windows & Meshing Gears
    case 70:
      return `
        ${kzGlow(uid, 170, 146, 94, '#FF8C42', 0.3)}
        <g class="kz-float-up" opacity="0.72">
          <circle cx="104" cy="70" r="16" fill="#D8E6FF"/>
          <circle cx="122" cy="54" r="20" fill="#B8EEFF"/>
          <circle cx="242" cy="64" r="15" fill="#D8E6FF"/>
        </g>
        ${seamlessGround(uid, '#54332C', '#24182B', 'city', id)}
        <!-- Tall factory smokestacks & sawtooth mill roof -->
        <rect x="94" y="92" width="22" height="148" rx="6" fill="#7D3B24"/>
        <rect x="230" y="86" width="22" height="154" rx="6" fill="#7D3B24"/>
        <rect x="74" y="156" width="192" height="86" rx="10" fill="#9E4B32"/>
        <rect x="170" y="156" width="96" height="86" rx="8" fill="#7A3622"/>
        <!-- Glowing golden factory windows -->
        ${[92, 126, 160, 194, 228].map((wx) => `
          <rect x="${wx}" y="176" width="20" height="24" rx="6" fill="#FFE066"/>
        `).join('')}
        <!-- Giant turning brass gear on facade -->
        <g transform="translate(170, 140)">
          <g class="kz-spin-slow">
            <circle cx="0" cy="0" r="24" fill="none" stroke="#FFB800" stroke-width="9" stroke-dasharray="10 6"/>
            <circle cx="0" cy="0" r="12" fill="#FFE066"/>
          </g>
        </g>
        ${kzBird(62, 220, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(278, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #071 Age of Democratic Revolutions ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glowing Liberty Torch, Tricolor Banner & Rising Stars
    case 71:
      return `
        ${kzGlow(uid, 170, 96, 84, '#FFE066', 0.36)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#3A86FF', '#182C54', 'city', id)}
        <!-- Waving Tricolor Banner -->
        <path class="kz-sway" d="M174 128 Q226 112 268 130 L268 176 Q226 158 174 174 Z" fill="#3A86FF"/>
        <path class="kz-sway" d="M204 122 Q226 118 238 124 L238 170 Q226 164 204 168 Z" fill="#FFFFFF"/>
        <path class="kz-sway" d="M238 124 Q254 126 268 130 L268 176 Q254 172 238 170 Z" fill="#FF3D5A"/>
        <!-- Iconic Raised Liberty Torch -->
        <rect x="160" y="130" width="20" height="114" rx="10" fill="#00D4E6"/>
        <ellipse cx="170" cy="130" rx="28" ry="9" fill="#FFB800"/>
        <g class="kz-flame">
          <path d="M170 62 C196 86 196 118 170 128 C144 118 144 86 170 62 Z" fill="#FF6B2B"/>
          <path d="M170 80 C186 98 186 116 170 124 C154 116 154 98 170 80 Z" fill="#FFE066"/>
        </g>
        ${kzBird(84, 218, 0.86, '#3A86FF', '#00F5D4', '#FFB800', false, 'none')}
        ${kzBird(256, 218, 0.84, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #073 Invention of Vaccination ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Glowing Immune Shield & Floating Vaccine Vial
    case 73:
      return `
        ${kzGlow(uid, 170, 140, 94, '#00E07A', 0.32)}
        ${kzSparkles(id, '#7CFF6B', '#6BF0FF')}
        ${kzTree(44, 240, 0.86, '#6B3423', '#00E07A', '#009E60', 'round')}
        ${seamlessGround(uid, '#00C875', '#0B5C4E', 'hills', id)}
        <!-- Glowing Emerald Protective Immune Shield -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <path d="M0 -62 C26 -58 50 -46 54 -36 C56 16 32 54 0 68 C-32 54 -56 16 -54 -36 C-50 -46 -26 -58 0 -62 Z" fill="#00E07A"/>
            <path d="M0 -62 C26 -58 50 -46 54 -36 C56 16 32 54 0 68 Z" fill="#00A878" opacity="0.45"/>
            <rect x="-12" y="-30" width="24" height="60" rx="8" fill="#FFFFFF"/>
            <rect x="-30" y="-12" width="60" height="24" rx="8" fill="#FFFFFF"/>
          </g>
        </g>
        ${kzBird(80, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(260, 218, 0.82, '#FFB800', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    // #074 VoltaÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢s Electric Battery ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Stacked Copper & Zinc Voltaic Pile with Crackling Arcs
    case 74:
      return `
        ${kzGlow(uid, 170, 142, 94, '#FFE066', 0.32)}
        ${kzSparkles(id, '#FFE066', '#00F5D4')}
        ${seamlessGround(uid, '#2A467D', '#122142', 'city', id)}
        <!-- Iconic Stacked Metal Discs of Volta's Pile -->
        <g transform="translate(170, 224)">
          ${[0, 1, 2, 3, 4, 5, 6].map((i) => `
            <rect x="-42" y="${-i * 18 - 14}" width="84" height="14" rx="7" fill="${i % 2 === 0 ? '#FF8C42' : '#9BB3DE'}"/>
            <rect x="-36" y="${-i * 18 - 17}" width="72" height="4" rx="2" fill="#00F5D4" opacity="0.75"/>
          `).join('')}
          <!-- Crackling electric wire looping top to bottom -->
          <path class="kz-dash" d="M42 -124 C86 -110 86 -18 42 -8" fill="none" stroke="#FFE066" stroke-width="5" stroke-dasharray="10 6"/>
          <path class="kz-dash" d="M-42 -124 C-86 -110 -86 -18 -42 -8" fill="none" stroke="#00F5D4" stroke-width="5" stroke-dasharray="10 6"/>
        </g>
        ${kzBird(74, 218, 0.84, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#00D4E6', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #076 Invention of Photography ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Vintage Wooden Bellows Tripod Camera & Starburst Flash
    case 76:
      return `
        ${kzGlow(uid, 170, 134, 92, '#6BF0FF', 0.32)}
        ${kzSparkles(id, '#FFFFFF', '#FFE066')}
        ${seamlessGround(uid, '#43316E', '#1E1A40', 'city', id)}
        <!-- Tripod legs -->
        <line x1="170" y1="186" x2="118" y2="246" stroke="#8C4227" stroke-width="8"/>
        <line x1="170" y1="186" x2="222" y2="246" stroke="#8C4227" stroke-width="8"/>
        <line x1="170" y1="186" x2="170" y2="248" stroke="#6B3423" stroke-width="7"/>
        <!-- Vintage Bellows Camera Body & Glowing Glass Lens -->
        <rect x="114" y="114" width="112" height="74" rx="14" fill="#9E5632"/>
        <rect x="170" y="114" width="56" height="74" rx="10" fill="#7A3E22"/>
        <circle cx="170" cy="151" r="28" fill="#182C54" stroke="#FFB800" stroke-width="6"/>
        <circle cx="170" cy="151" r="18" fill="#00D4E6"/>
        <circle cx="163" cy="144" r="6" fill="#FFFFFF" opacity="0.8"/>
        <!-- Vintage flash bulb puff -->
        <circle class="kz-pulse-soft" cx="212" cy="96" r="16" fill="#FFF3B0" opacity="0.85"/>
        ${kzBird(74, 218, 0.85, '#00F5D4', '#3A86FF', '#FFB800', false, 'glasses')}
        ${kzBird(266, 218, 0.82, '#FF4D79', '#9B5CFF', '#FFB800', true, 'none')}
      `;

    // #077 Electromagnetic Induction ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â FaradayÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢s Copper Coil, Moving Magnet & Field Rings
    case 77:
      return `
        ${kzGlow(uid, 170, 140, 94, '#00F5D4', 0.3)}
        ${kzSparkles(id, '#FFE066', '#FF4D79')}
        ${seamlessGround(uid, '#1C3564', '#0D1B36', 'cosmic', id)}
        <!-- Glowing magnetic field loops -->
        <ellipse class="kz-dash" cx="170" cy="146" rx="92" ry="44" fill="none" stroke="#00F5D4" stroke-width="3.5" stroke-dasharray="10 8"/>
        <ellipse class="kz-dash" cx="170" cy="146" rx="68" ry="62" fill="none" stroke="#FF4D79" stroke-width="3" stroke-dasharray="8 8"/>
        <!-- Copper Wire Coil Cylinder -->
        <rect x="122" y="118" width="96" height="56" rx="16" fill="#FF8C42"/>
        ${[-34, -18, -2, 14, 30].map((cx) => `
          <rect x="${170 + cx}" y="114" width="8" height="64" rx="4" fill="#FFB800"/>
        `).join('')}
        <!-- Sliding Bar Magnet (N/S) -->
        <g transform="translate(170, 146)">
          <g class="kz-bob">
            <rect x="-64" y="-12" width="64" height="24" rx="8" fill="#FF3D5A"/>
            <rect x="0" y="-12" width="64" height="24" rx="8" fill="#3A86FF"/>
          </g>
        </g>
        ${kzBird(76, 218, 0.85, '#FFB800', '#FF6B2B', '#FF4D79', false, 'glasses')}
        ${kzBird(264, 218, 0.82, '#00F5D4', '#3A86FF', '#FFB800', true, 'none')}
      `;

    // #078 The Electric Telegraph ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Twin Utility Poles, Crackling Morse Wire & Brass Key
    case 78:
      return `
        ${kzGlow(uid, 170, 118, 90, '#00F5D4', 0.28)}
        ${seamlessGround(uid, '#3B4E78', '#182C54', 'hills', id)}
        <!-- Twin Telegraph Poles & Singing Morse Code Line -->
        <rect x="76" y="96" width="12" height="148" rx="5" fill="#8C4227"/>
        <rect x="58" y="110" width="48" height="8" rx="4" fill="#A65332"/>
        <rect x="252" y="96" width="12" height="148" rx="5" fill="#8C4227"/>
        <rect x="234" y="110" width="48" height="8" rx="4" fill="#A65332"/>
        <path d="M82 114 Q170 144 258 114" fill="none" stroke="#6BF0FF" stroke-width="3.5"/>
        <path class="kz-dash" d="M82 114 Q170 144 258 114" fill="none" stroke="#FFE066" stroke-width="5" stroke-dasharray="4 8 14 8"/>
        <!-- Brass Morse Key on Pedestal -->
        <rect x="128" y="210" width="84" height="24" rx="8" fill="#5C2D1E"/>
        <rect x="142" y="194" width="56" height="12" rx="6" fill="#FFB800"/>
        <circle cx="192" cy="188" r="10" fill="#FF4D79"/>
        ${kzBird(110, 220, 0.82, '#00D4E6', '#3A86FF', '#FFB800', false, 'none')}
        ${kzBird(232, 220, 0.82, '#FFE066', '#FF6B2B', '#FF4D79', true, 'none')}
      `;

    default:
      return null;
  }
}
