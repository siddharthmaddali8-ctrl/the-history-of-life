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
  [/moon|tranquility/i, 872, 74],
  [/mars|martian/i, 922, 92],
  [/lagrange|l2|voyager|interstellar|orion|milky way|dyson|solar system/i, 902, 58],
  [/orbit|baikonur/i, 660, 148],
  [/global & orbit|planet earth & beyond/i, 854, 108],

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
  const radius = 3 + (h % 11);
  return {
    x: Math.max(24, Math.min(MAP_WIDTH - 24, +(baseX + Math.cos(angle) * radius).toFixed(1))),
    y: Math.max(24, Math.min(MAP_HEIGHT - 24, +(baseY + Math.sin(angle) * radius).toFixed(1)))
  };
}

function renderWorldMapArtSVG() {
  const landShapes = `
    <!-- North & Central America -->
    <path d="M58 118 L96 102 L148 96 L196 92 L248 96 L282 114 L294 134 L276 144 L264 136 L246 148 L268 164 L296 168 L286 184 L264 202 L248 224 L236 226 L232 214 L216 218 L206 234 L216 254 L236 266 L248 278 L236 284 L214 268 L188 250 L166 226 L146 194 L126 158 L98 142 L68 140 Z"/>
    <!-- Greenland -->
    <path d="M294 64 L344 52 L386 64 L394 90 L368 116 L328 124 L302 104 Z"/>
    <!-- Caribbean (Cuba & Hispaniola) -->
    <path d="M236 238 L266 236 L274 244 L244 248 Z"/>
    <path d="M278 246 L296 246 L298 254 L280 254 Z"/>
    <!-- South America -->
    <path d="M248 286 L284 282 L322 296 L354 326 L360 356 L336 392 L310 426 L292 464 L276 468 L266 436 L256 384 L242 336 Z"/>
    <!-- UK & Ireland -->
    <path d="M460 132 L472 128 L478 144 L474 160 L460 158 Z"/>
    <path d="M446 142 L455 140 L456 152 L446 152 Z"/>
    <!-- Europe (Iberia, France, Central Europe, Italy, Balkans, Scandinavia) -->
    <path d="M450 186 L468 176 L490 160 L504 146 L508 118 L534 98 L568 98 L576 116 L552 130 L534 128 L528 144 L548 146 L574 144 L584 166 L568 192 L556 208 L544 206 L542 192 L528 184 L528 202 L516 206 L510 188 L492 184 L476 196 L454 198 Z"/>
    <!-- Africa -->
    <path d="M446 232 L474 214 L518 214 L558 220 L578 232 L592 262 L614 276 L602 304 L584 334 L568 378 L546 418 L522 418 L508 380 L498 334 L484 302 L452 290 L438 264 Z"/>
    <!-- Madagascar -->
    <path d="M598 354 L610 350 L612 384 L598 392 Z"/>
    <!-- Eurasia / Asia (Arabia, Anatolia, Steppe, India, SE Asia, China, Siberia) -->
    <path d="M568 120 L618 102 L696 96 L788 104 L868 118 L908 134 L886 152 L858 158 L848 182 L828 196 L822 222 L802 246 L784 264 L782 288 L766 294 L754 272 L736 254 L718 256 L696 292 L680 288 L666 252 L646 234 L628 242 L614 256 L588 260 L574 234 L586 218 L566 202 L568 176 L578 150 Z"/>
    <!-- Japan -->
    <path d="M846 184 L862 174 L868 194 L852 214 L840 210 Z"/>
    <!-- Maritime SE Asia (Sumatra, Borneo, Java, Philippines) -->
    <path d="M754 304 L778 318 L774 328 L748 314 Z"/>
    <path d="M792 300 L816 298 L820 322 L796 324 Z"/>
    <path d="M778 332 L814 332 L816 340 L778 340 Z"/>
    <path d="M830 264 L842 264 L844 288 L832 288 Z"/>
    <!-- Australia & New Zealand -->
    <path d="M778 364 L814 348 L852 350 L878 374 L874 406 L844 420 L806 412 L780 394 Z"/>
    <path d="M896 414 L910 404 L914 422 L898 432 Z"/>
  `;

  const mtn = (x, y, s = 1) => `
    <g transform="translate(${x}, ${y}) scale(${s})">
      <path d="M-16 10 L0 -12 L16 10 Z" fill="#D94E34"/>
      <path d="M0 -12 L16 10 L2 10 Z" fill="#A83224"/>
      <path d="M-7 0 L0 -12 L7 0 L2 -3 L-2 1 Z" fill="#FFFFFF"/>
    </g>
  `;

  return `
    <defs>
      <linearGradient id="kzwm-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#210B6B"/>
        <stop offset="55%" stop-color="#1A0857"/>
        <stop offset="100%" stop-color="#11053E"/>
      </linearGradient>
      <clipPath id="kzwm-land-clip">
        ${landShapes}
      </clipPath>
      <radialGradient id="kzwm-space-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Deep Kurzgesagt Royal-Indigo Ocean -->
    <rect width="1000" height="520" rx="22" fill="url(#kzwm-ocean)"/>

    <!-- Subtle Ocean Wave Ripples & Graticule -->
    <g opacity="0.16" stroke="#5E3CF5" stroke-width="1.5" fill="none" stroke-linecap="round">
      <path d="M360 228 Q376 222 392 228 T424 228"/>
      <path d="M372 340 Q388 334 404 340 T436 340"/>
      <path d="M642 332 Q658 326 674 332 T706 332"/>
      <path d="M120 330 Q136 324 152 330 T184 330"/>
    </g>

    <!-- Kurzgesagt Concentric Violet/Indigo Coastal Aura Rings -->
    <g fill="#31158C" stroke="#31158C" stroke-width="28" stroke-linejoin="round" stroke-linecap="round" opacity="0.72">
      ${landShapes}
    </g>
    <g fill="#4E29D6" stroke="#4E29D6" stroke-width="14" stroke-linejoin="round" stroke-linecap="round" opacity="0.85">
      ${landShapes}
    </g>

    <!-- Bright Lime-Green Kurzgesagt Shoreline Rim -->
    <g fill="#64CE3B" stroke="#9BF046" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      ${landShapes}
    </g>

    <!-- Rich Kurzgesagt Biomes Clipped Inside Continents -->
    <g clip-path="url(#kzwm-land-clip)">
      <!-- Base Lush Meadow Green -->
      <rect width="1000" height="520" fill="#5BC43A"/>

      <!-- Rolling Forest & Jungle Canopy Patches -->
      <g fill="#3CA135" opacity="0.88">
        <ellipse cx="184" cy="176" rx="52" ry="26"/>
        <ellipse cx="304" cy="342" rx="46" ry="38"/>
        <ellipse cx="526" cy="322" rx="34" ry="32"/>
        <ellipse cx="520" cy="148" rx="48" ry="24"/>
        <ellipse cx="758" cy="204" rx="58" ry="34"/>
        <ellipse cx="776" cy="272" rx="28" ry="26"/>
      </g>

      <!-- Autumn / Crimson Forest Clusters (Eastern NA & Patagonia) -->
      <g fill="#A81D42" opacity="0.9">
        <circle cx="236" cy="190" r="14"/><circle cx="250" cy="196" r="12"/><circle cx="242" cy="206" r="10"/>
        <circle cx="176" cy="204" r="11"/><circle cx="186" cy="214" r="10"/>
        <circle cx="294" cy="408" r="14"/><circle cx="284" cy="422" r="12"/><circle cx="300" cy="428" r="10"/>
      </g>

      <!-- Golden-Amber Deserts & Dunes (Sahara, Arabia, SW US, Central Asia, Outback) -->
      <g fill="#FF9E1B">
        <!-- Sahara & Arabia -->
        <path d="M432 212 Q518 206 588 214 L646 226 L628 264 L570 268 L516 268 L442 266 Z"/>
        <!-- Namib / Kalahari -->
        <ellipse cx="528" cy="392" rx="24" ry="26"/>
        <!-- SW North America / Mexico -->
        <path d="M148 184 Q182 184 206 238 L228 272 L182 260 L148 218 Z"/>
        <!-- Central Asia / Gobi / Thar -->
        <ellipse cx="668" cy="196" rx="56" ry="24"/>
        <ellipse cx="728" cy="174" rx="46" ry="18"/>
        <!-- Australian Outback -->
        <ellipse cx="824" cy="384" rx="34" ry="20"/>
      </g>

      <!-- Warm Orange Dune Ridges -->
      <g fill="#E86A17" opacity="0.72">
        <path d="M466 236 L486 226 L502 238 Z"/>
        <path d="M518 242 L538 232 L556 244 Z"/>
        <path d="M598 244 L616 234 L630 246 Z"/>
        <path d="M652 198 L674 188 L692 200 Z"/>
        <path d="M812 386 L830 376 L846 388 Z"/>
      </g>

      <!-- Arctic & Greenland Ice / Snow Caps -->
      <g fill="#B8EEFF">
        <path d="M290 50 L400 50 L400 128 L290 128 Z"/>
        <path d="M54 90 L296 90 L282 132 L210 132 L170 124 L94 126 Z"/>
        <path d="M502 90 L916 90 L916 140 L768 138 L660 126 L568 126 L504 124 Z"/>
      </g>
      <g fill="#FFFFFF" opacity="0.72">
        <ellipse cx="344" cy="84" rx="28" ry="14"/>
        <ellipse cx="182" cy="108" rx="38" ry="10"/>
        <ellipse cx="742" cy="112" rx="48" ry="12"/>
      </g>

      <!-- Winding Kurzgesagt Blue Rivers -->
      <g stroke="#4E7BFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.92">
        <!-- Mississippi -->
        <path d="M214 156 Q226 178 220 196 T226 222"/>
        <!-- Amazon -->
        <path d="M262 328 Q294 334 328 320"/>
        <!-- Nile -->
        <path d="M558 224 Q564 252 558 278 T566 314"/>
        <!-- Congo -->
        <path d="M508 312 Q528 302 544 316"/>
        <!-- Indus / Ganges -->
        <path d="M674 226 Q682 246 676 264"/>
        <path d="M694 236 Q712 244 724 256"/>
        <!-- Yangtze -->
        <path d="M752 192 Q782 204 818 200"/>
      </g>

      <!-- Snow-Capped Mountains (Rockies, Andes, Alps, Himalayas, Siberia) -->
      ${mtn(134, 154, 0.9)}
      ${mtn(154, 174, 0.8)}
      ${mtn(264, 344, 0.85)}
      ${mtn(272, 384, 0.85)}
      ${mtn(516, 168, 0.72)}
      ${mtn(682, 206, 0.95)}
      ${mtn(712, 212, 0.9)}
      ${mtn(738, 208, 0.82)}
      ${mtn(786, 152, 0.85)}
    </g>

    <!-- Off-World, Orbit & Future Zone (Upper Right) -->
    <g transform="translate(910, 74)">
      <circle cx="0" cy="0" r="64" fill="url(#kzwm-space-halo)"/>
      <circle cx="0" cy="0" r="44" fill="none" stroke="#A855F7" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.6"/>
      <circle cx="-20" cy="-6" r="11" fill="#F1F8FF" opacity="0.92"/>
      <circle cx="24" cy="14" r="9" fill="#FF8F4A" opacity="0.92"/>
      <text x="0" y="40" text-anchor="middle" fill="#C49BFF" font-size="9" font-weight="700" font-family="Fredoka, sans-serif" letter-spacing="0.06em">ORBIT &amp; BEYOND</text>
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
      width: min(1180px, 100%);
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 20px;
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
      flex: 1;
      min-height: 320px;
      border-radius: 18px;
      overflow: hidden;
      background: #081d2c;
      user-select: none;
      touch-action: none;
    }
    .kz-wm-svg {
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
      gap: 14px;
      padding: 12px 14px;
      border-radius: 16px;
      background: rgba(6, 20, 40, 0.85);
    }
    .kz-wm-preview[hidden] { display: none; }
    .kz-wm-preview-art {
      width: 112px;
      height: 78px;
      border-radius: 10px;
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

    pinsLayer.innerHTML = visible.map((ev) => {
      const { x, y } = getEventCoordinates(ev);
      const col = eraColorMap[ev.era] || ev.palette?.[0] || '#4DC7EB';
      const isDone = explored.has(ev.id);
      const isSelected = selectedEvent?.id === ev.id;
      const r = isSelected ? 7.5 : 5.2;
      return `
        <g class="kz-wm-pin" data-wm-event="${ev.id}" transform="translate(${x}, ${y})">
          <circle cx="0" cy="0" r="${r + 4}" fill="${col}" opacity="${isSelected ? 0.36 : 0.18}"/>
          <circle class="kz-wm-pin-core" cx="0" cy="0" r="${r}" fill="${col}"/>
          ${isDone ? '<circle cx="0" cy="0" r="2.2" fill="#FFF7DC"/>' : ''}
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
