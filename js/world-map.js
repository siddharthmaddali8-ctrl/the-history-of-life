// Interactive Kurzgesagt World Map ("Where History Happened")
// 100% outlineless flat-vector stylized continents, orbital space zone, era filters,
// region quick-jumps, pan/zoom, deterministic pin declustering, and milestone preview card.

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 520;

export const WORLD_REGIONS = [
  { id: 'all', label: 'World', cx: 500, cy: 260, zoom: 1 },
  { id: 'africa', label: 'Africa', cx: 535, cy: 315, zoom: 2.1 },
  { id: 'middle-east', label: 'Fertile Crescent', cx: 595, cy: 235, zoom: 2.7 },
  { id: 'europe', label: 'Europe', cx: 515, cy: 165, zoom: 2.8 },
  { id: 'asia', label: 'Asia', cx: 745, cy: 225, zoom: 2.1 },
  { id: 'americas', label: 'Americas', cx: 245, cy: 255, zoom: 1.9 },
  { id: 'space', label: 'Space & Future', cx: 880, cy: 86, zoom: 2.4 }
];

// Exact & keyword-matched [x, y] coordinates on the 1000x520 Kurzgesagt projection
const LOCATION_PATTERNS = [
  // Off-world, Space & Future
  [/moon|tranquility/i, 916, 56],
  [/mars|martian/i, 950, 72],
  [/lagrange|l2|voyager|interstellar|orion|milky way|dyson|solar system/i, 936, 46],
  [/orbit|baikonur/i, 660, 148],
  [/global & orbit|planet earth & beyond/i, 908, 82],

  // Americas
  [/kitty hawk|north carolina/i, 254, 206],
  [/boston/i, 266, 186],
  [/bell labs|new jersey/i, 260, 194],
  [/malibu|mount wilson|california|ucla|stanford|cupertino/i, 168, 204],
  [/ligo|cape canaveral/i, 242, 224],
  [/beringia/i, 118, 128],
  [/greenland|newfoundland/i, 336, 124],
  [/mesoamerica|mexico/i, 202, 256],
  [/andes|south america/i, 276, 366],
  [/americas/i, 246, 260],
  [/north america/i, 212, 188],

  // Europe
  [/london|runnymede|england|britain|cambridge|berkeley, england|down house|wiltshire|wales/i, 472, 152],
  [/paris|france|lascaux|chauvet/i, 488, 168],
  [/delft|netherlands/i, 496, 152],
  [/mainz|berlin|germany|swabian jura/i, 518, 154],
  [/bern|switzerland|cern|geneva/i, 502, 174],
  [/florence|rome|padua|como|northern italy|italy/i, 520, 186],
  [/poland/i, 540, 154],
  [/st\. petersburg|russia/i, 574, 132],
  [/athens|olympia|greece|balkans/i, 548, 204],
  [/europe/i, 512, 166],

  // Africa
  [/jebel irhoud|pan-african/i, 468, 224],
  [/giza|egypt|nile/i, 566, 234],
  [/east africa/i, 588, 306],
  [/west africa/i, 474, 286],
  [/blombos|southern africa/i, 546, 404],
  [/africa/i, 536, 304],

  // Middle East / Fertile Crescent / Central Asia
  [/sumer|babylon|iraq|mesopotamia|fertile crescent/i, 608, 224],
  [/jordan|levant|lebanon/i, 584, 226],
  [/anatolia|turkey|lydia/i, 570, 202],
  [/baghdad|abbasid/i, 604, 220],
  [/near east|eurasian steppe/i, 624, 192],

  // South, Southeast & East Asia
  [/mohenjo|harappa|gupta|india/i, 692, 246],
  [/khmer|cambodia/i, 764, 276],
  [/sulawesi|indonesia/i, 804, 326],
  [/jiahu|xianrendong|yellow river|han|tang|song|china/i, 774, 212],
  [/korea|japan/i, 836, 206],
  [/eurasia/i, 646, 176],

  // Global fallback
  [/global|worldwide|planet earth/i, 500, 256]
];

function hashId(n) {
  return Math.abs((Number(n || 1) * 2654435761) >>> 0);
}

/**
 * Resolves an event's [x, y] position on the 1000x520 Kurzgesagt World Map,
 * applying subtle deterministic declustering so dense hubs remain clickable.
 */
export function getEventCoordinates(event) {
  const loc = String(event?.location || '');
  let baseX = 500;
  let baseY = 256;

  for (const [regex, x, y] of LOCATION_PATTERNS) {
    if (regex.test(loc)) {
      baseX = x;
      baseY = y;
      break;
    }
  }

  const h = hashId(event?.id || loc.length);
  const angle = ((h % 360) * Math.PI) / 180;
  const radius = 2 + (h % 7);
  return {
    x: Math.max(24, Math.min(MAP_WIDTH - 24, +(baseX + Math.cos(angle) * radius).toFixed(1))),
    y: Math.max(24, Math.min(MAP_HEIGHT - 24, +(baseY + Math.sin(angle) * radius).toFixed(1)))
  };
}

function renderWorldMapArtSVG() {
  // Green & desert continents across the full 1000x520 Kurzgesagt projection
  const landShapes = `
    <!-- North & Central America (Alaska, Canada, Hudson Bay notch, Quebec square peninsula, US, Florida, Baja, Mexico, Isthmus) -->
    <path d="M48 114 L92 114 L108 102 L168 102 L188 120 L180 144 L198 160 L224 138 L244 126 L268 148 L246 174 L234 196 L232 214 L236 230 L226 234 L218 218 L198 218 L188 232 L198 248 L214 248 L222 260 L212 274 L228 288 L242 296 L234 304 L212 292 L192 272 L176 248 L162 224 L156 238 L148 234 L146 208 L130 188 L124 164 L106 148 L78 148 L56 134 L44 124 Z"/>
    <!-- Cuba & Caribbean -->
    <rect x="226" y="244" width="24" height="11" rx="5.5" transform="rotate(24 238 250)"/>
    <!-- South America (Colombia shoulder, broad Amazon bulge, Andes west spine, Patagonia taper) -->
    <path d="M244 302 L274 292 L298 308 L322 308 L348 334 L360 362 L352 392 L332 420 L312 452 L298 484 L280 490 L270 464 L264 424 L250 386 L234 352 L234 318 Z"/>
    <!-- Great Britain & Ireland -->
    <path d="M454 134 L468 130 L476 148 L474 166 L454 166 L450 150 Z"/>
    <rect x="434" y="144" width="13" height="16" rx="6.5"/>
    <!-- Europe (Iberia, France, Scandinavia 45° arch, Central/Eastern Europe, Italy, Greece) -->
    <path d="M446 188 L466 174 L484 164 L496 146 L496 126 L526 98 L554 98 L572 116 L576 144 L586 168 L570 192 L556 208 L544 208 L540 194 L526 184 L532 204 L522 208 L512 190 L496 184 L480 202 L450 204 Z"/>
    <!-- Africa (Maghreb, Sahara, West Africa bulge, Horn of Africa, Congo & Southern Cape) -->
    <path d="M446 226 L474 216 L526 216 L546 224 L566 226 L582 252 L598 276 L618 282 L608 310 L590 336 L584 370 L564 410 L542 440 L516 440 L506 402 L502 358 L494 326 L460 322 L438 296 L432 260 Z"/>
    <!-- Madagascar -->
    <rect x="602" y="366" width="16" height="40" rx="8" transform="rotate(10 610 386)"/>
    <!-- Eurasia / Asia (Anatolia, Arabia, Persia, India triangle, Indochina, China, Korea, Siberia) -->
    <path d="M568 114 L616 98 L696 96 L780 100 L854 114 L894 130 L882 150 L856 158 L862 176 L848 186 L830 178 L822 196 L832 214 L824 238 L802 260 L782 270 L784 296 L770 306 L758 284 L746 264 L728 262 L704 306 L690 306 L672 266 L654 248 L636 250 L628 270 L602 282 L588 256 L576 230 L588 218 L566 206 L566 190 L582 184 L574 154 Z"/>
    <!-- Sri Lanka -->
    <circle cx="710" cy="314" r="5.5"/>
    <!-- Japan & Taiwan -->
    <path d="M852 188 L866 182 L872 204 L856 224 L844 220 L852 204 Z"/>
    <rect x="816" y="252" width="9" height="16" rx="4.5" transform="rotate(15 820 260)"/>
    <!-- Maritime SE Asia (Sumatra, Borneo, Java, Sulawesi, Philippines, New Guinea) -->
    <rect x="748" y="310" width="36" height="12" rx="6" transform="rotate(34 766 316)"/>
    <rect x="788" y="306" width="26" height="24" rx="9"/>
    <rect x="776" y="338" width="36" height="10" rx="5"/>
    <rect x="826" y="272" width="12" height="24" rx="6" transform="rotate(-10 832 284)"/>
    <rect x="842" y="322" width="38" height="16" rx="8" transform="rotate(14 861 330)"/>
    <!-- Australia, Tasmania & New Zealand -->
    <path d="M782 378 L814 358 L848 358 L876 378 L882 408 L862 432 L832 434 L804 420 L778 408 Z"/>
    <circle cx="854" cy="446" r="5.5"/>
    <rect x="904" y="424" width="12" height="32" rx="6" transform="rotate(28 910 440)"/>
  `;

  // Pure Arctic ice landmasses (Greenland, angled Canadian Arctic pill-islands, Svalbard, New Siberian Island)
  // Rendered with icy cyan-white bevels instead of green lime rims, matching the Kurzgesagt reference!
  const arcticIceShapes = `
    <!-- Canadian Arctic Archipelago Pill-Islands & Ice Dots -->
    <rect x="192" y="80" width="28" height="13" rx="6.5" transform="rotate(-38 206 86)"/>
    <rect x="224" y="54" width="44" height="16" rx="8" transform="rotate(-38 246 62)"/>
    <rect x="218" y="88" width="34" height="14" rx="7" transform="rotate(-36 235 95)"/>
    <circle cx="168" cy="84" r="6"/>
    <circle cx="188" cy="70" r="5.5"/>
    <circle cx="212" cy="68" r="5.5"/>
    <!-- Greenland (Stepped Kurzgesagt Ice Continent tapering to Cape Farewell) -->
    <path d="M286 58 L314 58 L324 66 L364 66 L378 78 L368 96 L350 114 L330 136 L316 136 L308 114 L292 98 L280 76 Z"/>
    <!-- Jan Mayen / Iceland Ice Dot & Svalbard Dot -->
    <circle cx="372" cy="112" r="5.5"/>
    <circle cx="518" cy="62" r="7"/>
    <!-- New Siberian / Wrangel Arctic Ice Island -->
    <path d="M792 64 L832 64 L842 78 L824 90 L798 86 Z"/>
  `;

  // Isometric dual-shaded Kurzgesagt mountain (warm coral sunlit left + deep crimson right + optional snow cap)
  const mtn = (x, y, s = 1, snow = true) => `
    <g transform="translate(${x}, ${y}) scale(${s * 0.78})" stroke-linejoin="round" stroke-width="4">
      <path d="M-20 12 L0 -14 L0 12 Z" fill="#F05A28" stroke="#F05A28"/>
      <path d="M0 -14 L20 12 L0 12 Z" fill="#9E162A" stroke="#9E162A"/>
      ${snow ? `
        <path d="M-9 -2 L0 -14 L0 -1 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2"/>
        <path d="M0 -14 L9 -2 L0 -1 Z" fill="#BCEBFF" stroke="#BCEBFF" stroke-width="2"/>
      ` : ''}
    </g>
  `;

  // Towering faceted Arctic blue-and-white glacier massif
  const iceMtn = (x, y, s = 1) => `
    <g transform="translate(${x}, ${y}) scale(${s * 0.8})" stroke-linejoin="round" stroke-width="4">
      <path d="M-26 14 L-2 -18 L2 14 Z" fill="#FFFFFF" stroke="#FFFFFF"/>
      <path d="M-2 -18 L26 14 L2 14 Z" fill="#79CEFF" stroke="#79CEFF"/>
      <path d="M-15 14 L-5 -3 L5 14 Z" fill="#C4EEFF" stroke="#C4EEFF" stroke-width="2"/>
    </g>
  `;

  // Wide low-profile isometric Sahara/Arabia sand-dune pyramid
  const dune = () => '';

  // Little rounded dark-green Kurzgesagt forest hill bump
  const hill = (x, y, s = 1) => `<path d="M${x - 9.5 * s} ${y} C${x - 6 * s} ${y - 9.5 * s}, ${x + 6 * s} ${y - 9.5 * s}, ${x + 9.5 * s} ${y} Z" fill="#2B8017"/>`;

  // Puffy multi-lobed Kurzgesagt deep-crimson canopy cluster
  const berryCluster = (x, y, s = 1) => `
    <g transform="translate(${x}, ${y}) scale(${s * 0.72})">
      <circle cx="-9" cy="5" r="10.5" fill="#5E0523"/>
      <circle cx="9" cy="5" r="9.5" fill="#5E0523"/>
      <circle cx="0" cy="8" r="10.5" fill="#5E0523"/>
      <circle cx="-8" cy="1" r="10" fill="#960E3C"/>
      <circle cx="8" cy="2" r="9" fill="#960E3C"/>
      <circle cx="0" cy="-5" r="10.5" fill="#B8174D"/>
      <circle cx="-3" cy="-7" r="4.5" fill="#D62964" opacity="0.72"/>
    </g>
  `;

  const hillsHTML = [
    // North America forest bumps
    [82, 128, 0.95], [108, 136, 1], [146, 152, 1.05], [178, 158, 1.1], [216, 162, 0.95], [244, 158, 0.9], [168, 178, 1], [202, 184, 0.9],
    // South America Amazon bumps
    [268, 322, 1], [292, 326, 1.1], [318, 344, 1.05], [286, 356, 1.1], [328, 368, 0.95], [304, 380, 0.9],
    // Europe & Russia forest bumps
    [462, 154, 0.8], [482, 180, 0.85], [506, 162, 0.95], [546, 156, 1], [574, 160, 1], [608, 148, 1.1], [646, 156, 1.05], [684, 148, 1.1], [726, 162, 1], [768, 152, 1.05], [812, 158, 0.95],
    // Central Africa Congo bumps
    [514, 318, 1], [534, 330, 1.05], [520, 348, 0.95], [542, 356, 0.9],
    // India, China & SE Asia bumps
    [702, 276, 0.9], [758, 226, 1.05], [788, 220, 1], [804, 240, 0.95], [772, 258, 0.9], [858, 414, 0.9]
  ].map(([x, y, s]) => hill(x, y, s)).join('');

  return `
    <defs>
      <linearGradient id="kzwm-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#2B0588"/>
        <stop offset="55%" stop-color="#240475"/>
        <stop offset="100%" stop-color="#1B025C"/>
      </linearGradient>
      <mask id="kzwm-land-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="520">
        <g filter="url(#kzwm-soft)" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round">
          ${landShapes}
        </g>
      </mask>
      <linearGradient id="kzwm-light" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#FFF3A0" stop-opacity="0.34"/>
        <stop offset="45%" stop-color="#FFF3A0" stop-opacity="0"/>
        <stop offset="100%" stop-color="#1A0B4A" stop-opacity="0.36"/>
      </linearGradient>
      <radialGradient id="kzwm-ocean-glow" cx="50%" cy="48%" r="62%">
        <stop offset="0%" stop-color="#6A45F0" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#6A45F0" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="kzwm-land-clip">
        ${landShapes}
      </clipPath>
      <pattern id="kzwm-hillpat" width="38" height="24" patternUnits="userSpaceOnUse">
        <path d="M3 12 C7 3, 17 3, 21 12 Z" fill="#3A9A1E"/>
        <path d="M22 23 C26 14, 34 14, 38 23 Z" fill="#2E8416"/>
        <path d="M12 8 C14 5, 18 5, 20 8 Z" fill="#86E23A" opacity="0.75"/>
        <path d="M28 10 C30 7, 34 7, 36 10 Z" fill="#86E23A" opacity="0.55"/>
      </pattern>
      <pattern id="kzwm-dunepat" width="46" height="28" patternUnits="userSpaceOnUse">
        <g stroke-linejoin="round" stroke-width="3">
          <path d="M4 18 L15 8 L26 18 Z" fill="#F5700F" stroke="#F5700F"/>
          <path d="M15 8 L26 18 L19 18 Z" fill="#C23A1C" stroke="#C23A1C" stroke-width="1.5"/>
        </g>
        <path d="M28 24 Q36 20 44 24" fill="none" stroke="#FFD23A" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
      </pattern>
      <filter id="kzwm-soft" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="520">
        <feGaussianBlur stdDeviation="4.5" result="b"/>
        <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>
      </filter>
      <clipPath id="kzwm-desert-clip">
        <path d="M426 212 L656 212 L650 282 L620 304 L596 368 L560 364 L554 316 L516 296 L462 292 L428 272 Z"/>
        <path d="M500 384 Q544 372 588 386 L568 446 L504 446 Z"/>
        <path d="M140 188 L186 196 L208 244 L200 278 L152 256 L138 218 Z"/>
        <path d="M232 346 L268 358 L286 430 L254 430 Z"/>
        <path d="M566 196 L754 178 L768 206 L712 246 L684 282 L646 254 L572 228 Z"/>
        <ellipse cx="822" cy="394" rx="44" ry="26"/>
        <ellipse cx="728" cy="142" rx="34" ry="14"/>
      </clipPath>
      <clipPath id="kzwm-ice-clip">
        ${arcticIceShapes}
      </clipPath>
      <radialGradient id="kzwm-space-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.38"/>
        <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- 1. Deep Kurzgesagt Royal Purple-Indigo Ocean -->
    <rect width="1000" height="520" rx="22" fill="url(#kzwm-ocean)"/>
    <rect width="1000" height="520" rx="22" fill="url(#kzwm-ocean-glow)"/>

    <!-- Subtle Kurzgesagt Ocean Wave Ripples -->
    <g opacity="0.32" stroke="#4720CF" stroke-width="2.4" fill="none" stroke-linecap="round">
      <path d="M342 232 Q358 225 374 232 T406 232"/>
      <path d="M380 364 Q396 357 412 364 T444 364"/>
      <path d="M646 348 Q662 341 678 348 T710 348"/>
      <path d="M674 436 Q690 429 706 436 T738 436"/>
      <path d="M108 344 Q124 337 140 344 T172 344"/>
      <path d="M138 438 Q154 431 170 438 T202 438"/>
    </g>

    <!-- 2. Three Wide Concentric Kurzgesagt Coastal Water Shelves -->
    <!-- Outer Deep Royal Violet Shelf -->
    <g filter="url(#kzwm-soft)">
    <g fill="#390FA8" stroke="#390FA8" stroke-width="68" stroke-linejoin="round" stroke-linecap="round">
      ${landShapes}
      ${arcticIceShapes}
    </g>
    <!-- Middle Electric Purple-Blue Shelf -->
    <g fill="#4E24D9" stroke="#4E24D9" stroke-width="44" stroke-linejoin="round" stroke-linecap="round">
      ${landShapes}
      ${arcticIceShapes}
    </g>
    <!-- Inner Bright Periwinkle Shallow Sea (Fills Mediterranean, Red Sea, Persian Gulf, Caribbean & Arctic Straits!) -->
    <g fill="#5C7EFF" stroke="#5C7EFF" stroke-width="22" stroke-linejoin="round" stroke-linecap="round">
      ${landShapes}
      ${arcticIceShapes}
    </g>

    </g>
    <!-- 3A. Arctic Ice Islands & Greenland (Icy Cyan Rim + Layered Snow Shelves, No Green Rim) -->
    <g filter="url(#kzwm-soft)" fill="#BCEBFF" stroke="#79CEFF" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
      ${arcticIceShapes}
    </g>
    <g clip-path="url(#kzwm-ice-clip)">
      <rect width="1000" height="200" fill="#BCEBFF"/>
      <path d="M284 56 L372 56 L356 96 L312 112 L286 84 Z" fill="#E8FAFF"/>
      <path d="M296 58 L352 58 L340 82 L306 86 Z" fill="#FFFFFF"/>
      <rect x="160" y="48" width="118" height="44" fill="#E8FAFF"/>
      <rect x="790" y="60" width="54" height="20" fill="#F0FBFF"/>
    </g>

    <!-- 3B. Bright Chartreuse-Lime Shoreline Rim on Continents (+ Warm Golden Sand Rim on Desert Coasts) -->
    <g filter="url(#kzwm-soft)" fill="#5AC426" stroke="#A8F53B" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
      ${landShapes}
    </g>
    <!-- Warm Golden-Yellow Sandy Shoreline Rim on Sahara, Mediterranean Africa, Red Sea, Arabia, Madagascar & Outback -->
    <g filter="url(#kzwm-soft)" fill="none" stroke="#FFE03D" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M432 260 L446 226 L474 216 L526 216 L546 224 L566 226 L582 252 L598 276 L618 282 L608 310 L590 336"/>
      <path d="M576 230 L588 256 L602 282 L628 270 L636 250 L654 248"/>
      <rect x="602" y="366" width="16" height="40" rx="8" transform="rotate(10 610 386)"/>
      <path d="M148 234 L146 208 L162 224 L176 248"/>
      <path d="M782 378 L814 358 L848 358"/>
    </g>

    <!-- 4. Rich Kurzgesagt Biomes Clipped Cleanly Inside Green/Desert Landmasses -->
    <g mask="url(#kzwm-land-mask)">
      <!-- Lush Kurzgesagt Meadow Base -->
      <rect width="1000" height="520" fill="#5AC426"/>

      <!-- Deeper Emerald Forest & Taiga Blobs -->
      <g fill="#3B9E1D">
        <ellipse cx="176" cy="164" rx="68" ry="30"/>
        <ellipse cx="302" cy="348" rx="54" ry="44"/>
        <ellipse cx="524" cy="336" rx="36" ry="36"/>
        <ellipse cx="536" cy="156" rx="56" ry="26"/>
        <ellipse cx="668" cy="152" rx="96" ry="28"/>
        <ellipse cx="776" cy="228" rx="54" ry="36"/>
        <ellipse cx="786" cy="318" rx="48" ry="28"/>
      </g>

      <!-- Sunlit Chartreuse Meadow Highlights -->
      <g fill="#8DF03E" opacity="0.5">
        <ellipse cx="220" cy="176" rx="28" ry="12"/>
        <ellipse cx="316" cy="332" rx="24" ry="14"/>
        <ellipse cx="496" cy="174" rx="22" ry="10"/>
        <ellipse cx="754" cy="242" rx="26" ry="12"/>
      </g>

      <!-- Dense hand-drawn hill texture + darker inner coastal shading -->
      <rect width="1000" height="520" fill="url(#kzwm-hillpat)"/>
      <g fill="none" stroke="#2F8A18" stroke-width="14" stroke-linejoin="round" opacity="0.5">
        ${landShapes}
      </g>

      <!-- Golden-Amber Deserts (Sahara, East/South Africa, Arabia, Iberia tip, Siberian Basin, Persia/Gobi, Sonora, Atacama, Outback) -->
      <g fill="#FFA31A">
        <!-- Sahara, Arabia & Horn of Africa (leaving lush green Guinea/Congo wedge on West/Central Africa!) -->
        <path d="M426 212 L656 212 L650 282 L620 304 L596 368 L560 364 L554 316 L516 296 L462 292 L428 272 Z"/>
        <!-- Southern Africa Kalahari / Namib -->
        <path d="M500 384 Q544 372 588 386 L568 446 L504 446 Z"/>
        <!-- Madagascar -->
        <rect x="596" y="360" width="28" height="52"/>
        <!-- SW US & Mexico Sonora/Baja -->
        <path d="M140 188 L186 196 L208 244 L200 278 L152 256 L138 218 Z"/>
        <!-- Andes Western Atacama Strip -->
        <path d="M232 346 L268 358 L286 430 L254 430 Z"/>
        <!-- Southern Iberia -->
        <ellipse cx="464" cy="196" rx="18" ry="11"/>
        <!-- North-Central Siberian Amber Basin (Matching Top-Right of Reference!) -->
        <ellipse cx="728" cy="142" rx="34" ry="14"/>
        <!-- Anatolia, Persia, Central Asia & Thar -->
        <path d="M566 196 L754 178 L768 206 L712 246 L684 282 L646 254 L572 228 Z"/>
        <!-- Australian Outback -->
        <ellipse cx="822" cy="394" rx="44" ry="26"/>
      </g>

      <!-- Sweeping Warm Terracotta-Orange Sand Contour Waves -->
      <g fill="#E66810" opacity="0.82">
        <path d="M434 252 Q494 238 552 254 T634 252 L634 276 Q554 266 494 276 T434 272 Z"/>
        <path d="M508 404 Q544 392 580 406 L570 434 L508 434 Z"/>
        <path d="M634 198 Q694 184 748 198 L738 216 Q688 206 634 216 Z"/>
        <ellipse cx="728" cy="145" rx="24" ry="8"/>
        <ellipse cx="818" cy="398" rx="30" ry="13"/>
      </g>

      <!-- Layered dune-ridge texture across all deserts -->
      <g clip-path="url(#kzwm-desert-clip)">
        <rect width="1000" height="520" fill="url(#kzwm-dunepat)" opacity="0.9"/>
      </g>

      <!-- Isometric 3D Shaded Sand-Dune Pyramids -->
      ${dune(470, 236, 0.95)}
      ${dune(510, 228, 1.05)}
      ${dune(538, 246, 0.9)}
      ${dune(482, 260, 1.05)}
      ${dune(524, 270, 0.95)}
      ${dune(576, 286, 0.95)}
      ${dune(608, 256, 0.95)}
      ${dune(542, 416, 0.9)}
      ${dune(728, 136, 1.15)}
      ${dune(820, 394, 0.95)}

      <!-- Northern Mainland Tundra Snow Strips -->
      <path d="M576 96 L898 96 L894 122 L776 118 L676 114 L576 114 Z" fill="#BCEBFF"/>

      <!-- Enclosed Baltic Sea Loop Inside Scandinavia (Periwinkle Water + Lime Rim, Matching Reference!) -->
      <path d="M524 128 L538 118 L552 128 L538 142 Z" fill="#5C7EFF" stroke="#A8F53B" stroke-width="4.5" stroke-linejoin="round"/>

      <!-- Little Dark-Green Kurzgesagt Forest Hill Mounds -->
      ${hillsHTML}

      <!-- Crisp 45°-Routed Kurzgesagt Periwinkle-Blue Rivers -->
      <g stroke="#5C7EFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <!-- Mississippi + Missouri/Ohio Branching Network -->
        <path d="M182 174 L204 174 L214 186 L212 204 L218 220"/>
        <path d="M222 162 L214 186"/>
        <!-- Rio Grande -->
        <path d="M174 202 L188 218 L194 234"/>
        <!-- Amazon + Tributary -->
        <path d="M268 338 L298 338 L320 324 L344 330"/>
        <path d="M288 354 L304 338"/>
        <!-- Parana -->
        <path d="M314 380 L304 400 L318 416"/>
        <!-- Bold Nile River (Mediterranean Delta all the way down East Africa!) -->
        <path d="M550 218 L558 242 L552 260 L560 284 L560 310 L568 318"/>
        <!-- Congo -->
        <path d="M496 324 L516 310 L536 310 L546 324"/>
        <!-- Danube & Russian Steppes Rivers -->
        <path d="M508 164 L532 172 L560 172"/>
        <path d="M624 156 L648 168 L664 164 L684 176"/>
        <!-- Tigris & Euphrates -->
        <path d="M588 204 L608 224 L630 246"/>
        <!-- Indus & Ganges -->
        <path d="M674 220 L664 244 L658 256"/>
        <path d="M694 228 L716 240 L730 258"/>
        <!-- Yangtze & Yellow River -->
        <path d="M744 200 L778 210 L806 206 L828 214"/>
        <path d="M756 180 L786 178 L816 190"/>
      </g>

      <!-- Diagonal Icy Siberian Meltwater Channel (Like Top-Right of Reference) -->
      <path d="M654 110 L702 134" stroke="#BCEBFF" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Puffy Deep-Crimson Canopy Clusters (Exact Match to Reference Image!) -->
      ${berryCluster(152, 198, 0.95)}
      ${berryCluster(160, 216, 0.88)}
      ${berryCluster(206, 206, 1.12)}
      ${berryCluster(198, 224, 0.95)}
      ${berryCluster(230, 192, 0.58)}
      ${berryCluster(246, 204, 0.58)}
      ${berryCluster(228, 226, 0.55)}
      ${berryCluster(244, 356, 0.92)}
      ${berryCluster(298, 414, 1.18)}
      ${berryCluster(276, 464, 0.88)}

      <!-- Kurzgesagt cel shading: lit from top-left, hard shadow band on bottom-right coasts + smooth light gradient -->
      <g fill="none" stroke-linejoin="round">
        <g transform="translate(-5 -6)" stroke="#1F5E12" stroke-width="11" opacity="0.32">${landShapes}</g>
        <g transform="translate(4 5)" stroke="#C8FF6A" stroke-width="6" opacity="0.4">${landShapes}</g>
      </g>
      <rect width="1000" height="520" fill="url(#kzwm-light)"/>

      <!-- Isometric 3D Dual-Shaded Mountain Chains -->
      <!-- Andes Spine -->
      ${mtn(246, 362, 0.82, false)}
      ${mtn(250, 394, 0.9, true)}
      ${mtn(254, 428, 0.86, true)}
      <!-- Alps -->
      ${mtn(508, 174, 0.74, true)}
      <!-- Continuous Anatolia -> Zagros -> Persia -> Himalaya Chain -->
      ${mtn(590, 206, 0.9, false)}
      ${mtn(630, 214, 0.95, false)}
      ${mtn(670, 212, 1.0, false)}
      ${mtn(710, 216, 1.1, true)}
      ${mtn(752, 214, 0.9, false)}
    </g>

    <!-- 5. Protruding Mountains & Towering Arctic Glaciers Breaking Above Northern Coastlines (Like Reference!) -->
    <!-- Alaska/Yukon Red-Orange Snow-Capped Peak + Twin Rockies Peaks -->
    ${mtn(146, 102, 1.08, true)}
    ${mtn(106, 126, 0.85, true)}
    <!-- Northern Canada Nunavut Faceted Ice Glacier Range -->
    ${iceMtn(196, 114, 1.05)}
    ${iceMtn(232, 120, 0.92)}
    <!-- Northern Russia Arctic Glacier Massif -->
    ${iceMtn(632, 96, 1.25)}
    ${iceMtn(856, 112, 0.95)}

    <!-- Golden Mediterranean Island Dot (Sicily/Sardinia) -->
    <circle cx="504" cy="200" r="4.5" fill="#FFA31A" stroke="#FFE03D" stroke-width="1.5"/>

    <!-- Kurzgesagt Dashed White Maritime Arc off Portugal / West Africa -->
    <path d="M448 196 Q424 204 418 232 Q412 248 398 258" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="4 6" stroke-linecap="round" opacity="0.9"/>
    <circle cx="418" cy="232" r="5.5" fill="#7D092F"/>

    <!-- 6. Off-World, Orbit & Future Zone (Compact Upper-Right Corner) -->
    <g transform="translate(936, 58)">
      <circle cx="0" cy="0" r="48" fill="url(#kzwm-space-halo)"/>
      <circle cx="0" cy="0" r="34" fill="none" stroke="#B77BFF" stroke-width="1.5" stroke-dasharray="4 5" opacity="0.65"/>
      <circle cx="-14" cy="-5" r="8" fill="#F1F8FF" opacity="0.94"/>
      <circle cx="16" cy="9" r="6.5" fill="#FF8F4A" opacity="0.94"/>
      <text x="0" y="30" text-anchor="middle" fill="#D8B4FE" font-size="7.2" font-weight="700" font-family="Fredoka, sans-serif" letter-spacing="0.06em">ORBIT &amp; BEYOND</text>
    </g>
  `;
}

function injectWorldMapStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-world-map-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-world-map-styles';
  style.textContent = `
    .kz-world-map-modal {
      position: fixed;
      inset: 0;
      z-index: 1200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(4, 10, 24, 0.84);
      backdrop-filter: blur(12px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-world-map-modal[hidden] { display: none; }
    .kz-wm-shell {
      width: min(1140px, 100%);
      max-height: 95vh;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 13px 18px;
      border-radius: 24px;
      background: linear-gradient(160deg, #0b1c36, #071326);
      box-shadow: 0 28px 80px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      overflow: hidden;
    }
    .kz-wm-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .kz-wm-title {
      margin: 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.4rem;
      color: #fff7dc;
    }
    .kz-wm-sub {
      margin: 2px 0 0;
      font-size: 0.85rem;
      color: #9bb4de;
    }
    .kz-wm-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .kz-wm-btn {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 7px 13px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      color: #f1f8ff;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.82rem;
      font-weight: 600;
      transition: background 0.18s ease, transform 0.18s ease;
    }
    .kz-wm-btn:hover { background: rgba(77, 199, 235, 0.24); transform: translateY(-1px); }
    .kz-wm-btn.is-active { background: #4dc7eb; color: #061428; }
    .kz-wm-close {
      background: rgba(255, 94, 126, 0.2);
      color: #ff9eb1;
    }
    .kz-wm-close:hover { background: rgba(255, 94, 126, 0.35); }
    .kz-wm-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .kz-wm-pill {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 5px 11px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      color: #c0d2f2;
      font-size: 0.76rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: background 0.16s ease, color 0.16s ease;
    }
    .kz-wm-pill:hover { background: rgba(255, 255, 255, 0.14); }
    .kz-wm-pill.is-active { background: var(--pill-c, #4dc7eb); color: #061428; }
    .kz-wm-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pill-c, #4dc7eb); }
    .kz-wm-pill.is-active .kz-wm-dot { background: #061428; }
    .kz-wm-stage {
      position: relative;
      flex: 1 1 auto;
      width: 100%;
      aspect-ratio: 1000 / 520;
      min-height: 220px;
      margin: 0 auto;
      border-radius: 18px;
      overflow: hidden;
      background: #240475;
      user-select: none;
      touch-action: none;
    }
    .kz-wm-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      cursor: grab;
    }
    .kz-wm-svg:active { cursor: grabbing; }
    .kz-wm-pin {
      cursor: pointer;
      transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .kz-wm-pin:hover .kz-wm-pin-core { r: 7.5; }
    .kz-wm-tooltip {
      position: absolute;
      pointer-events: none;
      padding: 8px 12px;
      border-radius: 12px;
      background: rgba(6, 20, 40, 0.92);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
      font-size: 0.78rem;
      color: #f1f8ff;
      max-width: 240px;
      z-index: 4;
    }
    .kz-wm-tooltip[hidden] { display: none; }
    .kz-wm-preview {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 13px;
      border-radius: 14px;
      background: rgba(6, 20, 40, 0.88);
      flex-shrink: 0;
    }
    .kz-wm-preview[hidden] { display: none; }
    .kz-wm-preview-art {
      width: 96px;
      height: 64px;
      border-radius: 9px;
      overflow: hidden;
      flex-shrink: 0;
      background: #09152e;
    }
    .kz-wm-preview-body { flex: 1; min-width: 0; }
    .kz-wm-preview-meta { font-size: 0.76rem; font-weight: 700; color: #4dc7eb; }
    .kz-wm-preview-title {
      margin: 2px 0 4px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.02rem;
      color: #fff7dc;
    }
    .kz-wm-preview-brief {
      margin: 0;
      font-size: 0.82rem;
      color: #b7cae8;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    @media (prefers-reduced-motion: reduce) {
      .kz-wm-btn, .kz-wm-pill, .kz-wm-pin { transition: none; }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Creates the Interactive Kurzgesagt World Map ("Where History Happened").
 */
export function createWorldMap({
  modalEl,
  allEvents = [],
  eras = [],
  getExplored = () => new Set(),
  renderSVG = null,
  onSelectEvent = null,
  audio = null
} = {}) {
  injectWorldMapStyles();

  let ownedModal = false;
  let rootEl = modalEl;
  if (!rootEl && typeof document !== 'undefined') {
    rootEl = document.createElement('div');
    rootEl.className = 'kz-world-map-modal';
    rootEl.hidden = true;
    document.body.appendChild(rootEl);
    ownedModal = true;
  }
  if (!rootEl) {
    return { open: () => {}, close: () => {}, setEra: () => {}, focusEvent: () => {}, destroy: () => {} };
  }

  let activeEra = 'all';
  let activeRegion = 'all';
  let selectedEvent = null;
  let showPins = true;
  let zoom = 1;
  let panX = 0;
  let panY = 0;

  const eraColorMap = Object.fromEntries(eras.map((e) => [e.id, e.color]));

  rootEl.innerHTML = `
    <div class="kz-wm-shell" role="dialog" aria-modal="true" aria-label="Where History Happened World Map">
      <div class="kz-wm-header">
        <div>
          <h2 class="kz-wm-title">Where History Happened</h2>
          <p class="kz-wm-sub" id="kzwm-count">Explore ${allEvents.length} milestones across Earth and Orbit</p>
        </div>
        <div class="kz-wm-controls">
          <button type="button" class="kz-wm-btn is-active" id="kzwm-pins-toggle" title="Toggle milestone pins">Pins: On</button>
          <button type="button" class="kz-wm-btn" id="kzwm-zoom-in" title="Zoom in">+</button>
          <button type="button" class="kz-wm-btn" id="kzwm-zoom-out" title="Zoom out">−</button>
          <button type="button" class="kz-wm-btn" id="kzwm-zoom-reset">Reset</button>
          <button type="button" class="kz-wm-btn kz-wm-close" id="kzwm-close">Close</button>
        </div>
      </div>

      <div class="kz-wm-filters" id="kzwm-regions">
        ${WORLD_REGIONS.map((r) => `
          <button type="button" class="kz-wm-btn ${r.id === 'all' ? 'is-active' : ''}" data-wm-region="${r.id}">${r.label}</button>
        `).join('')}
      </div>

      <div class="kz-wm-filters" id="kzwm-eras">
        <button type="button" class="kz-wm-pill is-active" data-wm-era="all" style="--pill-c:#4DC7EB">
          <span class="kz-wm-dot"></span>All Eras
        </button>
        ${eras.map((era) => `
          <button type="button" class="kz-wm-pill" data-wm-era="${era.id}" style="--pill-c:${era.color}">
            <span class="kz-wm-dot"></span>${era.shortName || era.name}
          </button>
        `).join('')}
      </div>

      <div class="kz-wm-stage" id="kzwm-stage">
        <svg class="kz-wm-svg" id="kzwm-svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" preserveAspectRatio="xMidYMid meet">
          ${renderWorldMapArtSVG()}
          <g id="kzwm-pins"></g>
        </svg>
        <div class="kz-wm-tooltip" id="kzwm-tooltip" hidden></div>
      </div>

      <div class="kz-wm-preview" id="kzwm-preview" hidden>
        <div class="kz-wm-preview-art" id="kzwm-preview-art"></div>
        <div class="kz-wm-preview-body">
          <div class="kz-wm-preview-meta" id="kzwm-preview-meta"></div>
          <h3 class="kz-wm-preview-title" id="kzwm-preview-title"></h3>
          <p class="kz-wm-preview-brief" id="kzwm-preview-brief"></p>
        </div>
        <button type="button" class="kz-wm-btn is-active" id="kzwm-open-event">Open Diorama</button>
      </div>
    </div>
  `;

  const svgEl = rootEl.querySelector('#kzwm-svg');
  const pinsLayer = rootEl.querySelector('#kzwm-pins');
  const tooltipEl = rootEl.querySelector('#kzwm-tooltip');
  const countEl = rootEl.querySelector('#kzwm-count');
  const previewEl = rootEl.querySelector('#kzwm-preview');
  const previewArtEl = rootEl.querySelector('#kzwm-preview-art');
  const previewMetaEl = rootEl.querySelector('#kzwm-preview-meta');
  const previewTitleEl = rootEl.querySelector('#kzwm-preview-title');
  const previewBriefEl = rootEl.querySelector('#kzwm-preview-brief');

  function applyViewBox() {
    const w = MAP_WIDTH / zoom;
    const h = MAP_HEIGHT / zoom;
    const x = Math.max(0, Math.min(MAP_WIDTH - w, (MAP_WIDTH - w) / 2 + panX));
    const y = Math.max(0, Math.min(MAP_HEIGHT - h, (MAP_HEIGHT - h) / 2 + panY));
    svgEl.setAttribute('viewBox', `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  }

  function renderPins() {
    const explored = getExplored();
    const visible = activeEra === 'all' ? allEvents : allEvents.filter((e) => e.era === activeEra);
    if (countEl) {
      countEl.textContent = `Showing ${visible.length} of ${allEvents.length} milestones`;
    }
    if (!showPins) {
      pinsLayer.innerHTML = '';
      return;
    }

    pinsLayer.innerHTML = visible.map((ev) => {
      const { x, y } = getEventCoordinates(ev);
      const col = eraColorMap[ev.era] || ev.palette?.[0] || '#4DC7EB';
      const isDone = explored.has(ev.id);
      const isSelected = selectedEvent?.id === ev.id;
      const r = isSelected ? 6.2 : 3.2;
      return `
        <g class="kz-wm-pin" data-wm-event="${ev.id}" transform="translate(${x}, ${y})">
          <circle cx="0" cy="0" r="${r + 2.4}" fill="${col}" opacity="${isSelected ? 0.45 : 0.16}"/>
          <circle class="kz-wm-pin-core" cx="0" cy="0" r="${r}" fill="${col}" stroke="#16044E" stroke-width="1.1"/>
          ${isDone ? '<circle cx="0" cy="0" r="1.4" fill="#FFF7DC"/>' : ''}
        </g>
      `;
    }).join('');
  }

  function showPreview(ev) {
    selectedEvent = ev;
    if (!ev) {
      previewEl.hidden = true;
      renderPins();
      return;
    }
    previewEl.hidden = false;
    previewMetaEl.textContent = `#${ev.id} • ${ev.date} • ${ev.location || 'Global'}`;
    previewTitleEl.textContent = ev.title;
    previewBriefEl.textContent = ev.brief;
    if (typeof renderSVG === 'function') {
      previewArtEl.innerHTML = renderSVG(ev, 'panorama');
    } else {
      previewArtEl.innerHTML = '';
    }
    renderPins();
  }

  function setEra(eraId = 'all') {
    activeEra = eraId || 'all';
    rootEl.querySelectorAll('[data-wm-era]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-wm-era') === activeEra);
    });
    renderPins();
  }

  function focusRegion(regionId) {
    const reg = WORLD_REGIONS.find((r) => r.id === regionId) || WORLD_REGIONS[0];
    activeRegion = reg.id;
    zoom = reg.zoom;
    panX = reg.cx - MAP_WIDTH / 2;
    panY = reg.cy - MAP_HEIGHT / 2;
    rootEl.querySelectorAll('[data-wm-region]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-wm-region') === activeRegion);
    });
    applyViewBox();
  }

  function focusEvent(eventId) {
    const ev = allEvents.find((e) => e.id === eventId);
    if (!ev) return;
    const { x, y } = getEventCoordinates(ev);
    zoom = 2.4;
    panX = x - MAP_WIDTH / 2;
    panY = y - MAP_HEIGHT / 2;
    applyViewBox();
    showPreview(ev);
  }

  function open(initialEra = 'all') {
    rootEl.hidden = false;
    document.body.style.overflow = 'hidden';
    setEra(initialEra);
    applyViewBox();
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    rootEl.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  // Event listeners
  rootEl.querySelector('#kzwm-close').addEventListener('click', close);
  rootEl.addEventListener('click', (e) => {
    if (e.target === rootEl) close();
  });

  const pinsToggleBtn = rootEl.querySelector('#kzwm-pins-toggle');
  if (pinsToggleBtn) {
    pinsToggleBtn.addEventListener('click', () => {
      showPins = !showPins;
      pinsToggleBtn.textContent = showPins ? 'Pins: On' : 'Pins: Off';
      pinsToggleBtn.classList.toggle('is-active', showPins);
      if (!showPins) tooltipEl.hidden = true;
      if (audio?.playClick) audio.playClick();
      renderPins();
    });
  }

  rootEl.querySelector('#kzwm-zoom-in').addEventListener('click', () => {
    zoom = Math.min(4.5, +(zoom * 1.35).toFixed(2));
    applyViewBox();
  });
  rootEl.querySelector('#kzwm-zoom-out').addEventListener('click', () => {
    zoom = Math.max(1, +(zoom / 1.35).toFixed(2));
    applyViewBox();
  });
  rootEl.querySelector('#kzwm-zoom-reset').addEventListener('click', () => focusRegion('all'));

  rootEl.querySelectorAll('[data-wm-era]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio?.playClick) audio.playClick();
      setEra(btn.getAttribute('data-wm-era'));
    });
  });

  rootEl.querySelectorAll('[data-wm-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio?.playClick) audio.playClick();
      focusRegion(btn.getAttribute('data-wm-region'));
    });
  });

  rootEl.querySelector('#kzwm-open-event').addEventListener('click', () => {
    if (selectedEvent && typeof onSelectEvent === 'function') {
      close();
      onSelectEvent(selectedEvent);
    }
  });

  pinsLayer.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-wm-event]');
    if (!pin) return;
    const id = Number(pin.getAttribute('data-wm-event'));
    const ev = allEvents.find((item) => item.id === id);
    if (ev) {
      if (audio?.playClick) audio.playClick();
      showPreview(ev);
    }
  });

  pinsLayer.addEventListener('pointermove', (e) => {
    const pin = e.target.closest('[data-wm-event]');
    if (!pin) {
      tooltipEl.hidden = true;
      return;
    }
    const id = Number(pin.getAttribute('data-wm-event'));
    const ev = allEvents.find((item) => item.id === id);
    if (!ev) return;
    const stageRect = rootEl.querySelector('#kzwm-stage').getBoundingClientRect();
    tooltipEl.hidden = false;
    tooltipEl.innerHTML = `<strong>${ev.title}</strong><br><span>${ev.date} • ${ev.location || 'Global'}</span>`;
    tooltipEl.style.left = `${Math.min(stageRect.width - 250, Math.max(8, e.clientX - stageRect.left + 12))}px`;
    tooltipEl.style.top = `${Math.max(8, e.clientY - stageRect.top - 48)}px`;
  });

  pinsLayer.addEventListener('pointerleave', () => {
    tooltipEl.hidden = true;
  });

  // Drag to pan
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  svgEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-wm-event]')) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = (e.clientX - lastX) / zoom;
    const dy = (e.clientY - lastY) / zoom;
    lastX = e.clientX;
    lastY = e.clientY;
    panX -= dx;
    panY -= dy;
    applyViewBox();
  });
  window.addEventListener('pointerup', () => {
    dragging = false;
  });

  svgEl.addEventListener('wheel', (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 0.87;
    zoom = Math.max(1, Math.min(4.5, +(zoom * factor).toFixed(2)));
    applyViewBox();
  }, { passive: false });

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && !rootEl.hidden) close();
  };
  document.addEventListener('keydown', onKeyDown);

  return {
    open,
    close,
    setEra,
    focusRegion,
    focusEvent,
    destroy: () => {
      document.removeEventListener('keydown', onKeyDown);
      if (ownedModal && rootEl.parentNode) rootEl.parentNode.removeChild(rootEl);
    }
  };
}
