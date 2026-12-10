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
  return `
    <defs>
      <linearGradient id="kzwm-ocean" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#081D2C"/>
        <stop offset="60%" stop-color="#0E264C"/>
        <stop offset="100%" stop-color="#07182E"/>
      </linearGradient>
      <linearGradient id="kzwm-land" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#3FB984"/>
        <stop offset="100%" stop-color="#1896A0"/>
      </linearGradient>
      <linearGradient id="kzwm-land-warm" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#5FC47A"/>
        <stop offset="100%" stop-color="#228B7D"/>
      </linearGradient>
      <radialGradient id="kzwm-space-halo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#A855F7" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Ocean Base -->
    <rect width="1000" height="520" rx="22" fill="url(#kzwm-ocean)"/>

    <!-- Subtle Graticule Curves (no harsh strokes) -->
    <g opacity="0.14" stroke="#4DC7EB" stroke-width="1" fill="none">
      <line x1="0" y1="260" x2="1000" y2="260" stroke-dasharray="6 8"/>
      <line x1="0" y1="145" x2="1000" y2="145" stroke-dasharray="4 10"/>
      <line x1="0" y1="375" x2="1000" y2="375" stroke-dasharray="4 10"/>
      <line x1="500" y1="0" x2="500" y2="520" stroke-dasharray="4 10"/>
    </g>

    <!-- Continental Shelf Soft Halos -->
    <g opacity="0.32" fill="#1896A0">
      <path d="M90 112 Q180 78 292 108 Q305 168 256 225 Q226 268 186 266 Q128 232 90 112 Z"/>
      <path d="M238 282 Q314 274 344 334 Q326 420 278 468 Q244 432 238 282 Z"/>
      <path d="M446 118 Q556 96 588 158 Q562 206 462 206 Q436 168 446 118 Z"/>
      <path d="M444 218 Q556 206 604 268 Q594 374 544 428 Q494 390 444 218 Z"/>
      <path d="M566 116 Q764 90 874 166 Q852 268 748 292 Q646 286 566 196 Z"/>
      <path d="M768 338 Q862 326 888 392 Q846 436 774 416 Z"/>
    </g>

    <!-- Outlineless Stylized Continents -->
    <!-- North America -->
    <path d="M98 118 Q186 86 286 114 Q298 158 262 208 Q230 248 206 264 Q174 252 152 212 Q112 178 98 118 Z" fill="url(#kzwm-land-warm)"/>
    <!-- Greenland -->
    <path d="M314 78 Q364 68 386 104 Q364 138 324 128 Z" fill="#4DC7EB" opacity="0.65"/>
    <!-- South America -->
    <path d="M242 288 Q304 282 336 334 Q322 414 278 460 Q254 434 246 364 Z" fill="url(#kzwm-land)"/>
    <!-- UK & Ireland -->
    <ellipse cx="468" cy="148" rx="12" ry="18" fill="#5FC47A"/>
    <!-- Europe -->
    <path d="M454 176 Q492 128 564 126 Q586 156 566 198 Q516 204 464 198 Z" fill="url(#kzwm-land-warm)"/>
    <!-- Africa -->
    <path d="M452 222 Q536 210 592 262 Q584 358 542 418 Q502 384 484 316 Q442 282 452 222 Z" fill="url(#kzwm-land)"/>
    <!-- Madagascar -->
    <ellipse cx="604" cy="366" rx="9" ry="20" transform="rotate(18 604 366)" fill="#3FB984"/>
    <!-- Asia -->
    <path d="M570 124 Q748 96 862 166 Q846 248 766 278 Q686 286 626 246 Q576 226 570 124 Z" fill="url(#kzwm-land-warm)"/>
    <!-- Japan & Maritime SE Asia -->
    <ellipse cx="852" cy="194" rx="10" ry="24" transform="rotate(24 852 194)" fill="#5FC47A"/>
    <ellipse cx="798" cy="316" rx="28" ry="12" fill="#3FB984"/>
    <!-- Australia -->
    <path d="M776 346 Q852 336 876 388 Q842 426 782 406 Z" fill="url(#kzwm-land)"/>

    <!-- Off-World, Orbit & Future Zone (Upper Right) -->
    <g transform="translate(894, 78)">
      <circle cx="0" cy="0" r="68" fill="url(#kzwm-space-halo)"/>
      <circle cx="0" cy="0" r="46" fill="none" stroke="#A855F7" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.5"/>
      <circle cx="-22" cy="-6" r="11" fill="#F1F8FF" opacity="0.85"/>
      <circle cx="26" cy="14" r="9" fill="#FF8F4A" opacity="0.85"/>
      <text x="0" y="42" text-anchor="middle" fill="#C49BFF" font-size="9" font-weight="700" font-family="Fredoka, sans-serif" letter-spacing="0.06em">ORBIT &amp; BEYOND</text>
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
