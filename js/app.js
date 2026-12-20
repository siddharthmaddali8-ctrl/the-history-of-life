import { ERAS } from './data/eras.js?v=6';
import { ALL_EVENTS, getEraForEvent } from './data/events.js?v=7';
import { renderEventSVG } from './illustrations.js?v=47';
import { renderPanoramicTimeline, renderMinimap, renderCivilizationChart } from './timeline.js?v=45';
import { createCosmicEffects } from './effects.js?v=32';
import { createWebGLSky } from './webgl-sky.js?v=2';
import { createBiomeAtmosphere } from './biome-atmosphere.js?v=4';
import { createBirdAI } from './bird-ai.js?v=23';
import { EASTER_EGGS, renderEggBadgeSVG } from './easter-eggs.js?v=6';
import { playIntro } from './intro.js?v=17';
import { createSoundEngine } from './sound-engine.js?v=1';
import {
  applyEraSky,
  getCausalConnections,
  renderTimeScalePanel,
  createTimelineQuiz,
  exportMilestonePostcard
} from './features.js?v=4';
import {
  shareEventLink,
  createPosterOverview,
  createCompareModal,
  createCommandPalette
} from './extras.js?v=7';
import {
  bindTalkingBirds,
  createNarrator,
  createAchievements
} from './delight.js?v=3';
import { createWorldMap } from './world-map.js?v=8';
import { createStoryTrailsController } from './story-trails.js?v=4';
import { FUTURE_ERA, FUTURE_EVENTS } from './future-era.js?v=1';
import {
  COSMIC_ERAS,
  COSMIC_EVENTS,
  DEEP_FUTURE_ERA,
  DEEP_FUTURE_EVENTS,
  COSMIC_SKY_PALETTES
} from './cosmic-atlas-data.js?v=1';
import { init3DTransforms } from './transforms-3d.js?v=1';
import { createWhatIfSimulator } from './what-if.js?v=1';
import { createTimeTravelerPassport } from './passport.js?v=1';
import { createCinematicMovieMode } from './movie-mode.js?v=1';
import { createCustomMilestoneComposer, loadInitialCustomMilestone } from './custom-milestone.js?v=2';
import { createBirdRunnerGame } from './bird-runner.js?v=11';
import { createTimeCompareModal } from './time-compare.js?v=5';
import { createHistoryGroupChat } from './history-chat.js?v=2';
import { createFirebaseAuthSync } from './auth-sync.js?v=2';
import { initCustomCursor } from './cursor.js?v=3';

const STORAGE_KEY = 'history_of_life_explored_v1';
const EGGS_STORAGE_KEY = 'history_of_life_eggs_v1';
const FAVS_STORAGE_KEY = 'history_of_life_favorites_v1';

const state = {
  activeEra: 'all',
  filterMode: 'all',
  currentVisibleEra: 'fire-dawn',
  searchQuery: '',
  currentEventId: null,
  animationsPaused: false,
  cinemaPlaying: false,
  showFutureEra: false,
  activeScale: 'human', // 'cosmic' | 'human' | 'future'
  customMilestone: loadInitialCustomMilestone().milestone,
  explored: loadExplored(),
  foundEggs: loadFoundEggs(),
  favorites: loadFavorites()
};

function getActiveEras() {
  if (state.activeScale === 'cosmic') return COSMIC_ERAS;
  if (state.activeScale === 'future') return [FUTURE_ERA, DEEP_FUTURE_ERA];
  return state.showFutureEra ? [...ERAS, FUTURE_ERA] : ERAS;
}

function getActiveEvents() {
  if (state.activeScale === 'cosmic') return COSMIC_EVENTS;
  if (state.activeScale === 'future') return [...FUTURE_EVENTS, ...DEEP_FUTURE_EVENTS];
  const base = state.showFutureEra ? [...ALL_EVENTS, ...FUTURE_EVENTS] : ALL_EVENTS;
  return state.customMilestone ? [...base, state.customMilestone] : base;
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVS_STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

let cloudAuthSync = null;

function saveFavorites() {
  try {
    localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify([...state.favorites]));
  } catch {
    // Ignore storage quota errors
  }
  cloudAuthSync?.scheduleSync();
}

function loadFoundEggs() {
  try {
    const raw = localStorage.getItem(EGGS_STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function saveFoundEggs() {
  try {
    localStorage.setItem(EGGS_STORAGE_KEY, JSON.stringify([...state.foundEggs]));
  } catch {
    // Ignore storage quota errors
  }
  cloudAuthSync?.scheduleSync();
}

function loadExplored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

function saveExplored() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.explored]));
  } catch {
    // Ignore storage quota errors
  }
  cloudAuthSync?.scheduleSync();
}

// DOM Elements
const els = {
  fxCanvas: document.getElementById('cosmic-fx-canvas'),
  totalCount: document.getElementById('total-events-count'),
  exploredCount: document.getElementById('explored-count'),
  exploredTotal: document.getElementById('explored-total'),
  progressBar: document.getElementById('explored-progress-bar'),
  eraPills: document.getElementById('era-pills'),
  searchInput: document.getElementById('search-input'),
  clearSearchBtn: document.getElementById('clear-search-btn'),
  filterStatus: document.getElementById('filter-status'),
  filterStatusText: document.getElementById('filter-status-text'),
  resetFiltersBtn: document.getElementById('reset-filters-btn'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  randomBtn: document.getElementById('random-event-btn'),
  meteorBurstBtn: document.getElementById('meteor-burst-btn'),
  viewport: document.getElementById('timeline-viewport'),
  timelineRoot: document.getElementById('timeline-root'),
  emptyState: document.getElementById('empty-state'),
  scrollLeftBtn: document.getElementById('scroll-left-btn'),
  scrollRightBtn: document.getElementById('scroll-right-btn'),
  minimapHud: document.getElementById('minimap-hud'),
  minimapScrubber: document.getElementById('minimap-scrubber'),
  minimapEraDot: document.getElementById('minimap-era-dot'),
  minimapEraName: document.getElementById('minimap-era-name'),
  civChart: document.getElementById('civ-chart'),
  // Modal elements
  modal: document.getElementById('event-modal'),
  modalClose: document.getElementById('modal-close'),
  modalIllustration: document.getElementById('modal-illustration'),
  modalNumber: document.getElementById('modal-number'),
  modalEraBadge: document.getElementById('modal-era-badge'),
  modalAnimToggle: document.getElementById('modal-anim-toggle'),
  modalDate: document.getElementById('modal-date'),
  modalLocation: document.getElementById('modal-location'),
  modalTitle: document.getElementById('modal-title'),
  modalBrief: document.getElementById('modal-brief'),
  modalWhat: document.getElementById('modal-what'),
  modalWhy: document.getElementById('modal-why'),
  modalFacts: document.getElementById('modal-facts'),
  modalNutshell: document.getElementById('modal-nutshell'),
  modalPrev: document.getElementById('modal-prev'),
  modalPrevTitle: document.getElementById('modal-prev-title'),
  modalNext: document.getElementById('modal-next'),
  modalNextTitle: document.getElementById('modal-next-title'),
  // Easter Egg elements
  eggsCollectionBtn: document.getElementById('eggs-collection-btn'),
  eggsCount: document.getElementById('eggs-count'),
  eggsTotal: document.getElementById('eggs-total'),
  eggModal: document.getElementById('egg-modal'),
  eggModalClose: document.getElementById('egg-modal-close'),
  eggModalBadge: document.getElementById('egg-modal-badge'),
  eggModalArt: document.getElementById('egg-modal-art'),
  eggModalSubtitle: document.getElementById('egg-modal-subtitle'),
  eggModalTitle: document.getElementById('egg-modal-title'),
  eggModalFact: document.getElementById('egg-modal-fact'),
  eggModalBonus: document.getElementById('egg-modal-bonus'),
  eggModalProgress: document.getElementById('egg-modal-progress'),
  eggViewAllBtn: document.getElementById('egg-view-all-btn'),
  eggsDrawerModal: document.getElementById('eggs-drawer-modal'),
  eggsDrawerClose: document.getElementById('eggs-drawer-close'),
  eggsEraFilters: document.getElementById('eggs-era-filters'),
  eggsGrid: document.getElementById('eggs-grid'),
  // Kurzgesagt Visual Engine inspector controls
  engineBtn: document.getElementById('engine-controls-btn'),
  enginePopover: document.getElementById('kz-engine-popover'),
  engineCloseBtn: document.getElementById('engine-close-btn'),
  engineLightSlider: document.getElementById('engine-light-slider'),
  engineLightOut: document.getElementById('engine-light-out'),
  engineBloomSlider: document.getElementById('engine-bloom-slider'),
  engineBloomOut: document.getElementById('engine-bloom-out'),
  engineGrainSlider: document.getElementById('engine-grain-slider'),
  engineGrainOut: document.getElementById('engine-grain-out'),
  engineTimeSlider: document.getElementById('engine-time-slider'),
  engineTimeOut: document.getElementById('engine-time-out'),
  enginePlayBtn: document.getElementById('engine-play-btn'),
  engineResetBtn: document.getElementById('engine-reset-btn'),
  // New Kurzgesagt Feature Suite elements
  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  quizOpenBtn: document.getElementById('quiz-open-btn'),
  quizModal: document.getElementById('quiz-modal'),
  filterModePills: document.getElementById('filter-mode-pills'),
  favCountBadge: document.getElementById('fav-count-badge'),
  cinemaToggleBtn: document.getElementById('cinema-toggle-btn'),
  timescaleToggleBtn: document.getElementById('timescale-toggle-btn'),
  timescalePanel: document.getElementById('timescale-panel'),
  modalFavBtn: document.getElementById('modal-fav-btn'),
  modalPostcardBtn: document.getElementById('modal-postcard-btn'),
  modalCompareBtn: document.getElementById('modal-compare-btn'),
  modalShareBtn: document.getElementById('modal-share-btn'),
  modalConnections: document.getElementById('modal-connections'),
  posterOpenBtn: document.getElementById('poster-open-btn'),
  posterModal: document.getElementById('poster-modal'),
  compareModal: document.getElementById('compare-modal'),
  cmdOpenBtn: document.getElementById('cmd-open-btn'),
  cmdModal: document.getElementById('cmd-modal'),
  installAppBtn: document.getElementById('install-app-btn'),
  badgesOpenBtn: document.getElementById('badges-open-btn'),
  badgesModal: document.getElementById('badges-modal'),
  modalListenBtn: document.getElementById('modal-listen-btn'),
  moodRow: document.getElementById('kz-mood-row'),
  worldMapOpenBtn: document.getElementById('world-map-open-btn'),
  futureToggleBtn: document.getElementById('future-toggle-btn'),
  storyTrailsBar: document.getElementById('story-trails-bar')
};

const cosmicFx = createCosmicEffects(els.fxCanvas);
const webglSky = createWebGLSky(document.getElementById('webgl-sky-canvas'));
const biomeAtmosphere = createBiomeAtmosphere(document.getElementById('biome-atmosphere-canvas'));
const birdAI = createBirdAI(els.viewport);
const kzAudio = createSoundEngine();
const narrator = createNarrator({ buttonEl: els.modalListenBtn });
const achievements = createAchievements({
  modalEl: els.badgesModal,
  badgeBtnEl: els.badgesOpenBtn,
  audio: kzAudio
});

function checkAchievements() {
  achievements.evaluate({
    exploredCount: state.explored.size,
    eggsCount: state.foundEggs.size,
    favoritesCount: state.favorites.size,
    totalEvents: getActiveEvents().length
  });
}

// Expose deterministic visual engine API for inspection & frame seeking
if (typeof window !== 'undefined') {
  window.__kzVisualEngine = cosmicFx;
}

// Quintic ease-out camera pan (smooth Kurzgesagt horizontal glide)
let panRafId = null;
function cancelCameraPan() {
  if (panRafId) {
    cancelAnimationFrame(panRafId);
    panRafId = null;
  }
}

function panCameraTo(targetLeft, durationMs = 740) {
  cancelCameraPan();
  const vp = els.viewport;
  const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
  const end = Math.max(0, Math.min(maxScroll, targetLeft));
  const start = vp.scrollLeft;
  const dist = end - start;
  if (Math.abs(dist) < 2) return;

  // Hyperspace Jump Transition for long cross-timeline jumps (> 1800px)
  if (Math.abs(dist) > 1800 && !prefersReduced()) {
    cosmicFx.triggerScaleWarp?.();
    const warpEl = document.getElementById('scale-warp-overlay');
    if (warpEl) {
      warpEl.classList.remove('is-warping');
      void warpEl.offsetWidth;
      warpEl.classList.add('is-warping');
      setTimeout(() => warpEl.classList.remove('is-warping'), 440);
    }
  }

  const t0 = performance.now();
  const dur = Math.max(280, Math.min(1100, durationMs));
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 5); // easeOutQuint
    vp.scrollLeft = start + dist * eased;
    if (p < 1) {
      panRafId = requestAnimationFrame(step);
    } else {
      panRafId = null;
    }
  };
  panRafId = requestAnimationFrame(step);
}

function getFilteredEvents() {
  let list = getActiveEvents();
  if (state.filterMode === 'favorites') {
    list = list.filter((ev) => state.favorites.has(ev.id));
  } else if (state.filterMode === 'unexplored') {
    list = list.filter((ev) => !state.explored.has(ev.id));
  }
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return list;
  return list.filter((ev) => (
    ev.title.toLowerCase().includes(q) ||
    ev.date.toLowerCase().includes(q) ||
    ev.location.toLowerCase().includes(q) ||
    ev.brief.toLowerCase().includes(q) ||
    ev.details.whatHappened.toLowerCase().includes(q)
  ));
}

function updateProgressUI() {
  const total = getActiveEvents().length;
  const count = state.explored.size;
  els.totalCount.textContent = String(total);
  els.exploredTotal.textContent = String(total);
  els.exploredCount.textContent = String(count);
  const hudDiscNum = document.getElementById('hud-discovered-num');
  const hudDiscTot = document.getElementById('hud-discovered-tot');
  if (hudDiscNum) hudDiscNum.textContent = String(count);
  if (hudDiscTot) hudDiscTot.textContent = String(total);
  els.progressBar.style.width = `${Math.round((count / total) * 100)}%`;
  if (els.eggsCount) els.eggsCount.textContent = String(state.foundEggs.size);
  if (els.eggsTotal) els.eggsTotal.textContent = String(EASTER_EGGS.length);
  if (els.favCountBadge) els.favCountBadge.textContent = String(state.favorites.size);
}

function spawnConfettiBurst(clientX, clientY, accent = '#FFB800') {
  const colors = [accent, '#00F5D4', '#FF4D79', '#FFE066', '#9B5CFF', '#7CFF6B'];
  const count = 26;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'egg-confetti';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 55 + Math.random() * 110;
    const tx = Math.round(Math.cos(angle) * dist);
    const ty = Math.round(Math.sin(angle) * dist - 28);
    piece.style.left = `${clientX}px`;
    piece.style.top = `${clientY}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--tx', `${tx}px`);
    piece.style.setProperty('--ty', `${ty}px`);
    piece.style.setProperty('--rot', `${Math.round(Math.random() * 480 - 240)}deg`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 950);
  }
}

function syncFoundEggStyles() {
  document.querySelectorAll('.kz-easter-egg').forEach((el) => {
    el.classList.toggle('is-found', state.foundEggs.has(el.dataset.eggId));
  });
}

function openEggDiscovery(eggId, clickEvent = null) {
  const egg = EASTER_EGGS.find((item) => item.id === eggId);
  if (!egg) return;

  const isNew = !state.foundEggs.has(egg.id);
  if (isNew) {
    state.foundEggs.add(egg.id);
    saveFoundEggs();
    updateProgressUI();
    syncFoundEggStyles();
  }

  const allFound = state.foundEggs.size === EASTER_EGGS.length;
  cosmicFx.spawnBurst(allFound ? 14 : 7);

  if (clickEvent && typeof clickEvent.clientX === 'number') {
    spawnConfettiBurst(clickEvent.clientX, clickEvent.clientY, egg.color);
  } else {
    spawnConfettiBurst(window.innerWidth / 2, window.innerHeight / 2, egg.color);
  }

  els.eggModalBadge.textContent = allFound
    ? `🏆 ALL ${EASTER_EGGS.length} SECRETS UNLOCKED! GRAND MASTER TIME-TRAVELER!`
    : isNew
      ? '🥚 NEW SECRET EASTER EGG DISCOVERED!'
      : '🥚 SECRET EASTER EGG (ALREADY COLLECTED)';
  els.eggModalArt.innerHTML = renderEggBadgeSVG(egg);
  els.eggModalSubtitle.textContent = egg.subtitle;
  els.eggModalTitle.textContent = egg.title;
  els.eggModalFact.textContent = egg.fact;
  els.eggModalBonus.textContent = egg.bonus;
  els.eggModalProgress.textContent = `${state.foundEggs.size} / ${EASTER_EGGS.length} Secrets Found`;
  els.eggModal.style.setProperty('--egg-color', egg.color);
  els.eggModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeEggModal() {
  els.eggModal.hidden = true;
  if (els.modal.hidden && els.eggsDrawerModal.hidden) {
    document.body.style.overflow = '';
  }
}

let activeEggsEraFilter = 'all';

function renderEggsDrawerGrid() {
  const list = activeEggsEraFilter === 'all'
    ? EASTER_EGGS
    : EASTER_EGGS.filter((egg) => egg.eraName === activeEggsEraFilter);

  els.eggsGrid.innerHTML = list.map((egg) => {
    const found = state.foundEggs.has(egg.id);
    return `
      <button
        type="button"
        class="egg-slot ${found ? 'is-found' : 'is-locked'}"
        data-egg-slot="${egg.id}"
        data-event-id="${egg.eventId}"
        style="--egg-color:${egg.color}"
      >
        <div class="egg-slot-icon">
          ${found ? renderEggBadgeSVG(egg) : '<span class="egg-locked-q">?</span>'}
        </div>
        <div class="egg-slot-info">
          <div class="egg-slot-meta">#${String(egg.eventId).padStart(3, '0')} &bull; ${egg.eraName}</div>
          <div class="egg-slot-title">${found ? egg.title : 'Hidden Secret'}</div>
          <div class="egg-slot-hint">${found ? 'Click to view secret lore &rarr;' : `Hint: ${egg.hint}`}</div>
        </div>
      </button>
    `;
  }).join('');

  els.eggsGrid.querySelectorAll('.egg-slot').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.eggSlot;
      const evId = Number(btn.dataset.eventId);
      if (state.foundEggs.has(id)) {
        closeEggsDrawer();
        openEggDiscovery(id);
      } else {
        closeEggsDrawer();
        const node = els.timelineRoot.querySelector(`[data-event-id="${evId}"]`);
        if (node) {
          const nodeRect = node.getBoundingClientRect();
          const vpRect = els.viewport.getBoundingClientRect();
          const target = els.viewport.scrollLeft + (nodeRect.left - vpRect.left) - vpRect.width / 2 + nodeRect.width / 2;
          els.viewport.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
          cosmicFx.spawnBurst(4);
        }
      }
    });
  });
}

function openEggsDrawer() {
  if (els.eggsEraFilters) {
    const filterButtons = [
      { id: 'all', label: `All (${EASTER_EGGS.length})` },
      ...ERAS.map((era) => ({ id: era.name, label: era.shortName }))
    ];
    els.eggsEraFilters.innerHTML = filterButtons.map((b) => `
      <button type="button" class="eggs-filter-pill${activeEggsEraFilter === b.id ? ' active' : ''}" data-egg-era="${b.id}">
        ${b.label}
      </button>
    `).join('');
    els.eggsEraFilters.querySelectorAll('.eggs-filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeEggsEraFilter = btn.dataset.eggEra;
        els.eggsEraFilters.querySelectorAll('.eggs-filter-pill').forEach((p) => p.classList.toggle('active', p === btn));
        renderEggsDrawerGrid();
      });
    });
  }

  renderEggsDrawerGrid();
  els.eggsDrawerModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeEggsDrawer() {
  els.eggsDrawerModal.hidden = true;
  if (els.modal.hidden && els.eggModal.hidden) {
    document.body.style.overflow = '';
  }
}

function highlightActiveEraPill(eraId) {
  els.eraPills.querySelectorAll('.era-pill').forEach((btn) => {
    const isActive = btn.dataset.era === eraId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function renderEraPills() {
  const activeEvents = getActiveEvents();
  const activeEras = getActiveEras();
  const pills = [
    { id: 'all', label: `Start (${activeEvents.length})`, color: '#00D4E6', roman: '' },
    ...activeEras.map((era, idx) => ({
      id: era.id,
      label: era.shortName,
      color: era.color,
      roman: ROMAN_NUMERALS[idx] ? `[ ${ROMAN_NUMERALS[idx]} ]` : ''
    }))
  ];

  els.eraPills.innerHTML = pills.map((p) => `
    <button
      type="button"
      class="era-pill${state.activeEra === p.id ? ' active' : ''}"
      style="--pill-color:${p.color}"
      data-era="${p.id}"
      role="tab"
      aria-selected="${state.activeEra === p.id}"
    >
      <span class="era-pill-dot" style="background:${p.color}"></span>
      ${p.roman ? `<span class="era-roman">${p.roman}</span>` : ''}${p.label}
    </button>
  `).join('');

  els.eraPills.querySelectorAll('.era-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetEra = btn.dataset.era;
      // Clear search if user clicks an era jump pill
      if (state.searchQuery) {
        state.searchQuery = '';
        els.searchInput.value = '';
        els.clearSearchBtn.hidden = true;
        renderTimeline();
      }
      state.activeEra = targetEra;
      highlightActiveEraPill(targetEra);
      jumpToEra(targetEra);
    });
  });
}

function jumpToEra(eraId) {
  if (eraId === 'all') {
    panCameraTo(0, 780);
    cosmicFx.spawnBurst(4);
    return;
  }
  const seg = els.timelineRoot.querySelector(`.era-segment[data-era-id="${eraId}"]`);
  if (seg) {
    const eraObj = getActiveEras().find((e) => e.id === eraId);
    if (eraObj) {
      window.__kzChapterCurtain?.('ENTERING CHAPTER', eraObj.name, eraObj.range, eraObj.color);
    }
    const targetLeft = Math.max(0, seg.offsetLeft - 48);
    panCameraTo(targetLeft, 780);
    cosmicFx.setEra(eraId);
    biomeAtmosphere.setEra(eraId);
    cosmicFx.spawnBurst(3);
  }
}

// Cached horizontal scroll metrics so scrolling triggers ZERO forced layout reflows!
let cachedMaxScroll = 1;
let cachedClientWidth = 1;
let cachedScrollWidth = 1;
let cachedSegments = [];

function refreshScrollMetrics() {
  const vp = els.viewport;
  cachedScrollWidth = Math.max(vp.scrollWidth, 1);
  cachedClientWidth = Math.max(vp.clientWidth, 1);
  cachedMaxScroll = Math.max(cachedScrollWidth - cachedClientWidth, 1);
  cachedSegments = Array.from(els.timelineRoot.querySelectorAll('.era-segment')).map((seg) => ({
    eraId: seg.dataset.eraId,
    start: seg.offsetLeft,
    end: seg.offsetLeft + seg.offsetWidth
  }));
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
function showEraChapterWhisper(era) {
  if (!era) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // Soft Kurzgesagt sunlit era bloom wave only (chapter whisper text overlay removed per user preference)
  const flareEl = document.getElementById('era-flare-wipe');
  if (flareEl) {
    flareEl.classList.remove('is-flashing');
    void flareEl.offsetWidth;
    flareEl.classList.add('is-flashing');
  }
}

const ERA_BILLBOARD_WORDS = {
  'fire-dawn': 'FIRE',
  neolithic: 'DAWN',
  'bronze-age': 'BRONZE',
  classical: 'EMPIRE',
  medieval: 'KINGDOM',
  renaissance: 'REBIRTH',
  industrial: 'STEAM',
  'atomic-flight': 'ATOM',
  'space-digital': 'APOLLO',
  hypermodern: 'FUTURE',
  'cosmic-origin': 'COSMOS',
  'primordial-life': 'OCEANS',
  'age-of-giants': 'GIANTS',
  'unwritten-future': 'HORIZON',
  'deep-future': 'ETERNITY'
};

// Awwwards SOTY Planetary Telemetry per Era (Lando Norris 2025 SOTY telemetry card inspired)
const ERA_TELEMETRY = {
  'fire-dawn':        { pop: '~100K',  co2: '210 ppm', tech: 'FIRE & FLINT' },
  'neolithic':        { pop: '~5M',    co2: '265 ppm', tech: 'AGRICULTURE' },
  'bronze-age':       { pop: '~50M',   co2: '275 ppm', tech: 'BRONZE & SCRIPT' },
  'classical':        { pop: '~200M',  co2: '280 ppm', tech: 'IRON & EMPIRES' },
  'medieval':         { pop: '~380M',  co2: '282 ppm', tech: 'OPTICS & TYPE' },
  'renaissance':      { pop: '~600M',  co2: '278 ppm', tech: 'PRINT & SCIENCE' },
  'industrial':       { pop: '~1.2B',  co2: '295 ppm', tech: 'STEAM & RAIL' },
  'atomic-flight':    { pop: '~2.5B',  co2: '312 ppm', tech: 'FLIGHT & ATOM' },
  'space-digital':    { pop: '~5.2B',  co2: '354 ppm', tech: 'ORBIT & SILICON' },
  'hypermodern':      { pop: '~8.2B',  co2: '425 ppm', tech: 'AI & GENOMICS' },
  'cosmic-origin':    { pop: '0',      co2: 'PLASMA',  tech: 'STAR FORMATION' },
  'primordial-life':  { pop: 'MICRO',  co2: '10,000 ppm', tech: 'PHOTOSYNTHESIS' },
  'age-of-giants':    { pop: 'FAUNA',  co2: '1,200 ppm', tech: 'MESOZOIC BIOME' },
  'unwritten-future': { pop: '~10B+',  co2: '350 ppm', tech: 'FUSION & MARS' },
  'deep-future':      { pop: 'GALACTIC', co2: 'VACUUM', tech: 'DYSON SPHERES' }
};

function syncSotyEraChrome(era) {
  if (!era) return;
  // 1. Update Planetary Telemetry Micro-Card strictly on era crossing
  const tele = ERA_TELEMETRY[era.id] || ERA_TELEMETRY['fire-dawn'];
  const card = document.getElementById('era-telemetry-card');
  const popEl = document.getElementById('tele-pop');
  const co2El = document.getElementById('tele-co2');
  const techEl = document.getElementById('tele-tech');
  if (popEl) popEl.textContent = tele.pop;
  if (co2El) co2El.textContent = tele.co2;
  if (techEl) techEl.textContent = tele.tech;
  if (card) {
    card.classList.remove('is-updating');
    void card.offsetWidth;
    card.classList.add('is-updating');
  }

  // 2. Update Emerging Pill-Tag Edge Era Navigators (In Pieces x Persepolis)
  const eras = getActiveEras();
  const idx = eras.findIndex((e) => e.id === era.id);
  const prevBtn = document.getElementById('edge-prev-era');
  const nextBtn = document.getElementById('edge-next-era');
  const prevLbl = document.getElementById('edge-prev-label');
  const nextLbl = document.getElementById('edge-next-label');
  if (prevBtn) {
    const prevEra = idx > 0 ? eras[idx - 1] : null;
    prevBtn.hidden = !prevEra;
    if (prevEra) {
      prevBtn.dataset.targetEra = prevEra.id;
      if (prevLbl) prevLbl.textContent = prevEra.shortName || prevEra.name;
    }
  }
  if (nextBtn) {
    const nextEra = idx >= 0 && idx < eras.length - 1 ? eras[idx + 1] : null;
    nextBtn.hidden = !nextEra;
    if (nextEra) {
      nextBtn.dataset.targetEra = nextEra.id;
      if (nextLbl) nextLbl.textContent = nextEra.shortName || nextEra.name;
    }
  }
}

let lastBillboardWord = '';
let billboardSwapTimer = null;
function applyLivingEraAccent(era) {
  if (!era || !era.color) return;
  const hex = era.color.trim();
  const root = document.documentElement;
  root.style.setProperty('--era-accent', hex);
  // Compute soft translucent variants once per era crossing (zero per-frame cost!)
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (m) {
    const r = parseInt(m[1], 16);
    const g = parseInt(m[2], 16);
    const b = parseInt(m[3], 16);
    root.style.setProperty('--era-accent-soft', `rgba(${r}, ${g}, ${b}, 0.28)`);
    root.style.setProperty('--era-glow', `rgba(${r}, ${g}, ${b}, 0.14)`);
  }

  // Sync GPU WebGL2 sky shader, Per-Era Kurzgesagt Biome Canvas & dramatic era biome strata
  webglSky.setEra(era.id);
  biomeAtmosphere.setEra(era.id);
  syncSotyEraChrome(era);
  const biome = (era.id === 'fire-dawn' || era.id === 'age-of-giants') ? 'fire'
    : era.id === 'industrial' ? 'industrial'
    : (era.id === 'space-digital' || era.id === 'hypermodern' || era.id === 'cosmic-origin' || era.id === 'unwritten-future' || era.id === 'deep-future') ? 'space'
    : '';
  if (biome) document.body.dataset.biome = biome;
  else delete document.body.dataset.biome;

  // Cross-fade giant Z-depth billboard word behind the dioramas (cancel stale timers on rapid era crossings!)
  const bbEl = document.getElementById('era-billboard-type');
  const nextWord = ERA_BILLBOARD_WORDS[era.id] || (era.shortName || '').toUpperCase();
  if (bbEl && nextWord && nextWord !== lastBillboardWord) {
    lastBillboardWord = nextWord;
    if (billboardSwapTimer) clearTimeout(billboardSwapTimer);
    bbEl.classList.add('is-swapping');
    billboardSwapTimer = setTimeout(() => {
      bbEl.textContent = nextWord;
      bbEl.classList.remove('is-swapping');
      billboardSwapTimer = null;
    }, 140);
  }
}

function syncEdgeMastheadEra(era) {
  if (!era) return;
  applyLivingEraAccent(era);
  const titleEl = document.getElementById('hud-era-title');
  const rangeEl = document.getElementById('hud-era-range');
  const dotEl = document.getElementById('hud-era-dot');
  if (titleEl) titleEl.textContent = era.name;
  if (rangeEl) rangeEl.textContent = era.range;
  if (dotEl) {
    dotEl.style.background = era.color;
    dotEl.style.color = era.color;
  }
}

function updateMinimapAndVisibleEra() {
  const vp = els.viewport;
  if (cachedMaxScroll <= 1 && vp.scrollWidth > vp.clientWidth) refreshScrollMetrics();
  const scrollLeft = vp.scrollLeft;
  const ratio = Math.min(Math.max(scrollLeft / cachedMaxScroll, 0), 1);

  const thumb = document.getElementById('minimap-thumb');
  if (thumb) {
    const visibleFraction = Math.min(Math.max(cachedClientWidth / cachedScrollWidth, 0.04), 1);
    const thumbWidthPct = visibleFraction * 100;
    const thumbLeftPct = ratio * (100 - thumbWidthPct);
    thumb.style.width = `${thumbWidthPct.toFixed(2)}%`;
    thumb.style.left = `${thumbLeftPct.toFixed(2)}%`;
  }
  els.minimapScrubber.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));

  // Detect which era segment is currently centered using cached offsets (zero reflow!)
  const centerX = scrollLeft + cachedClientWidth * 0.42;
  let foundEraId = state.currentVisibleEra;

  for (let i = 0; i < cachedSegments.length; i++) {
    const seg = cachedSegments[i];
    if (centerX >= seg.start && centerX <= seg.end) {
      foundEraId = seg.eraId;
      break;
    }
  }

  if (foundEraId && foundEraId !== state.currentVisibleEra) {
    state.currentVisibleEra = foundEraId;
    const activeEras = getActiveEras();
    const eraIdx = activeEras.findIndex((e) => e.id === foundEraId);
    const era = eraIdx >= 0 ? activeEras[eraIdx] : null;
    if (era) {
      els.minimapEraName.textContent = era.shortName || era.name;
      els.minimapEraDot.style.background = era.color;
      syncEdgeMastheadEra(era);
      showEraChapterWhisper(era, eraIdx);
      cosmicFx.setEra(era.id);
      kzAudio.setEra(era.id);
      applyEraSky(era.id);
      achievements.recordEra(era.id);
      checkAchievements();
      highlightActiveEraPill(era.id);
    }
  }
}

function renderTimeline() {
  const filtered = getFilteredEvents();
  const isSearching = state.searchQuery.trim() !== '' || state.filterMode !== 'all';

  els.filterStatus.hidden = !isSearching;
  if (isSearching) {
    const modeLabel = state.filterMode === 'favorites'
      ? 'saved favorites'
      : state.filterMode === 'unexplored'
        ? 'unexplored milestones'
        : 'milestones';
    const qPart = state.searchQuery.trim() ? ` matching "${state.searchQuery.trim()}"` : '';
    els.filterStatusText.textContent = `Showing ${filtered.length} ${modeLabel}${qPart}`;
  }

  els.emptyState.hidden = filtered.length > 0;
  els.viewport.hidden = filtered.length === 0;
  els.minimapHud.hidden = filtered.length === 0;

  renderPanoramicTimeline(els.timelineRoot, filtered, state.explored, openEventModal);
  observePanoramaVisibility();
  renderMinimap(els.minimapScrubber, filtered, getActiveEras());
  birdAI.refresh(els.timelineRoot);
  syncFoundEggStyles();

  els.viewport.scrollLeft = 0;
  const firstEra = filtered.length ? getEraForEvent(filtered[0]) : getActiveEras()[0];
  state.currentVisibleEra = firstEra.id;
  els.minimapEraName.textContent = firstEra.shortName || firstEra.name;
  els.minimapEraDot.style.background = firstEra.color;
  syncEdgeMastheadEra(firstEra);
  cosmicFx.setEra(firstEra.id);
  kzAudio.setEra(firstEra.id);
  if (COSMIC_SKY_PALETTES[firstEra.id]) {
    const p = COSMIC_SKY_PALETTES[firstEra.id];
    document.documentElement.style.setProperty('--sky-top', p.top);
    document.documentElement.style.setProperty('--sky-mid', p.mid);
    document.documentElement.style.setProperty('--sky-bot', p.bot);
  } else {
    applyEraSky(firstEra.id);
  }
  requestAnimationFrame(() => {
    refreshScrollMetrics();
    updateMinimapAndVisibleEra();
    window.__kzSyncSpotlight?.();
  });
}

function openEventModal(eventId, pageDir = null) {
  const activeEvents = getActiveEvents();
  const idx = activeEvents.findIndex((e) => e.id === eventId);
  if (idx === -1) return;

  const ev = activeEvents[idx];
  const era = getEraForEvent(ev);
  state.currentEventId = ev.id;

  // Mark as explored + subtle discovery pulse on top hairline
  if (!state.explored.has(ev.id)) {
    state.explored.add(ev.id);
    saveExplored();
    updateProgressUI();
    const hairline = document.querySelector('.edge-progress-hairline');
    if (hairline) {
      hairline.classList.remove('is-celebrating');
      void hairline.offsetWidth;
      hairline.classList.add('is-celebrating');
    }
    const node = els.timelineRoot.querySelector(`[data-event-id="${ev.id}"]`);
    if (node && !node.classList.contains('explored')) {
      node.classList.add('explored');
      const meta = node.querySelector('.pano-pin-meta');
      if (meta && !meta.querySelector('.pano-check')) {
        const badge = document.createElement('span');
        badge.className = 'pano-check';
        badge.title = 'Explored';
        badge.innerHTML = '&#10003;';
        meta.appendChild(badge);
      }
    }
  }

  // Populate Interactive Diorama X-Ray / Lore Hotspots inside the hero vitrine (all 130 milestones!)
  const hotspotsWrap = document.getElementById('modal-lore-hotspots');
  if (hotspotsWrap) {
    const facts = (ev.details && Array.isArray(ev.details.keyFacts)) ? ev.details.keyFacts.slice(0, 3) : [];
    const coords = [
      { x: 28, y: 54, tag: '01 · ARTIFACT' },
      { x: 50, y: 26, tag: '02 · BREAKTHROUGH' },
      { x: 72, y: 54, tag: '03 · LEGACY' }
    ];
    hotspotsWrap.innerHTML = facts.map((fact, i) => {
      const c = coords[i] || coords[0];
      const safe = String(fact).replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `
        <button type="button" class="lore-pin" style="left:${c.x}%;top:${c.y}%" aria-label="${c.tag}">
          <span class="lore-pin-dot">${i + 1}</span>
          <span class="lore-tooltip">
            <span class="lore-tip-tag">${c.tag}</span>
            <span class="lore-tip-body">${safe}</span>
          </span>
        </button>`;
    }).join('');
    hotspotsWrap.querySelectorAll('.lore-pin').forEach((pin) => {
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasOpen = pin.classList.contains('is-pinned');
        hotspotsWrap.querySelectorAll('.lore-pin.is-pinned').forEach((p) => p.classList.remove('is-pinned'));
        if (!wasOpen) {
          pin.classList.add('is-pinned');
          kzAudio.playHover?.();
        }
      });
    });
  }

  // Populate modal content
  els.modalIllustration.innerHTML = renderEventSVG(ev, 'hero');
  birdAI.refreshModal(els.modalIllustration);
  els.modalIllustration.classList.toggle('paused', state.animationsPaused);
  els.modalNumber.textContent = `#${String(ev.id).padStart(3, '0')} / ${activeEvents.length}`;
  els.modalEraBadge.textContent = era.name;
  els.modalEraBadge.style.background = era.color;
  const plateIdEl = document.getElementById('modal-plate-id');
  const plateEraEl = document.getElementById('modal-plate-era');
  if (plateIdEl) plateIdEl.textContent = `PLATE ${String(idx + 1).padStart(3, '0')}`;
  if (plateEraEl) plateEraEl.textContent = (era.name || '').toUpperCase();
  const heroYearBg = document.getElementById('modal-hero-year-bg');
  if (heroYearBg) heroYearBg.textContent = ev.date || '';
  const tsFill = document.getElementById('modal-timescale-fill');
  const tsPct = document.getElementById('modal-timescale-pct');
  const pct = Math.max(1, Math.round(((idx + 1) / Math.max(1, activeEvents.length)) * 100));
  if (tsFill) tsFill.style.width = `${pct}%`;
  if (tsPct) {
    const scaleName = state.activeScale === 'cosmic' ? 'COSMIC ATLAS' : state.activeScale === 'future' ? 'DEEP FUTURE' : 'HUMAN HISTORY';
    tsPct.textContent = `MILESTONE ${idx + 1} OF ${activeEvents.length} · ${pct}% THROUGH ${scaleName}`;
  }
  const provCat = document.getElementById('prov-catalog');
  const provEpoch = document.getElementById('prov-epoch');
  const provDate = document.getElementById('prov-date');
  const provRegion = document.getElementById('prov-region');
  if (provCat) provCat.textContent = `#${String(ev.id).padStart(3, '0')} / ${activeEvents.length}`;
  if (provEpoch) provEpoch.textContent = era.shortName || era.name;
  if (provDate) provDate.textContent = ev.date;
  if (provRegion) provRegion.textContent = ev.location;
  els.modalDate.textContent = ev.date;
  els.modalLocation.textContent = ev.location;
  els.modalTitle.textContent = ev.title;
  els.modalBrief.textContent = ev.brief;
  els.modalWhat.textContent = ev.details.whatHappened;
  els.modalWhy.textContent = ev.details.whyItMatters;
  els.modalFacts.innerHTML = ev.details.keyFacts.map((f, fIdx) => `
    <li>
      <span class="fact-num">${String(fIdx + 1).padStart(2, '0')}</span>
      <span class="fact-text">${f}</span>
      <button type="button" class="fact-copy-btn" data-fact-idx="${fIdx}" aria-label="Copy fact">Copy</button>
    </li>
  `).join('');
  els.modalFacts.querySelectorAll('.fact-copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fIdx = Number(btn.dataset.factIdx);
      const text = ev.details.keyFacts[fIdx];
      if (!text) return;
      const citation = `"${text}" — ${ev.title} (${ev.date}), The History of Life`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(citation).catch(() => {});
      }
      kzAudio.playClick();
      btn.textContent = '✓ Copied';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 1500);
    });
  });
  els.modalNutshell.textContent = ev.details.kurzgesagtNote;

  const prevEv = idx > 0 ? activeEvents[idx - 1] : null;
  const nextEv = idx < activeEvents.length - 1 ? activeEvents[idx + 1] : null;

  els.modalPrev.disabled = !prevEv;
  els.modalPrevTitle.textContent = prevEv ? `${prevEv.title} (${prevEv.date})` : 'Beginning of Timeline';
  els.modalPrev.onclick = () => prevEv && openEventModal(prevEv.id, 'prev');

  els.modalNext.disabled = !nextEv;
  els.modalNextTitle.textContent = nextEv ? `${nextEv.title} (${nextEv.date})` : 'Present Day';
  els.modalNext.onclick = () => nextEv && openEventModal(nextEv.id, 'next');

  const heroPrevBtn = document.getElementById('modal-hero-prev');
  const heroNextBtn = document.getElementById('modal-hero-next');
  if (heroPrevBtn) {
    heroPrevBtn.disabled = !prevEv;
    heroPrevBtn.onclick = () => prevEv && openEventModal(prevEv.id, 'prev');
  }
  if (heroNextBtn) {
    heroNextBtn.disabled = !nextEv;
    heroNextBtn.onclick = () => nextEv && openEventModal(nextEv.id, 'next');
  }

  // Sync Favorite button state
  if (els.modalFavBtn) {
    const isFav = state.favorites.has(ev.id);
    els.modalFavBtn.setAttribute('aria-pressed', String(isFav));
    els.modalFavBtn.classList.toggle('is-saved', isFav);
    els.modalFavBtn.innerHTML = isFav ? '&#9733; Saved' : '&#9734; Save';
    els.modalFavBtn.onclick = () => {
      if (state.favorites.has(ev.id)) {
        state.favorites.delete(ev.id);
      } else {
        state.favorites.add(ev.id);
      }
      saveFavorites();
      updateProgressUI();
      checkAchievements();
      kzAudio.playClick();
      const nowFav = state.favorites.has(ev.id);
      els.modalFavBtn.setAttribute('aria-pressed', String(nowFav));
      els.modalFavBtn.classList.toggle('is-saved', nowFav);
      els.modalFavBtn.innerHTML = nowFav ? '&#9733; Saved' : '&#9734; Save';
    };
  }

  // Wire High-Res Kurzgesagt Milestone Postcard Exporter
  if (els.modalPostcardBtn) {
    els.modalPostcardBtn.innerHTML = '&#128248; Postcard';
    els.modalPostcardBtn.onclick = async () => {
      kzAudio.playClick();
      els.modalPostcardBtn.innerHTML = '&#10024; Exporting...';
      await exportMilestonePostcard(ev, era, els.modalIllustration.querySelector('svg'));
      els.modalPostcardBtn.innerHTML = '&#10003; Saved PNG!';
      setTimeout(() => {
        if (els.modalPostcardBtn) els.modalPostcardBtn.innerHTML = '&#128248; Postcard';
      }, 1800);
    };
  }

  // Wire Split-Screen Compare Button
  if (els.modalCompareBtn) {
    els.modalCompareBtn.onclick = () => {
      closeEventModal();
      if (window.__kzCompare) window.__kzCompare.open(ev.id);
    };
  }

  // Wire One-Click Shareable Deep Link (?event=<id>)
  if (els.modalShareBtn) {
    els.modalShareBtn.innerHTML = '&#128279; Share';
    els.modalShareBtn.onclick = async () => {
      kzAudio.playClick();
      const status = await shareEventLink(ev);
      els.modalShareBtn.innerHTML = status === 'shared' ? '&#10003; Shared!' : '&#10003; Link Copied!';
      setTimeout(() => {
        if (els.modalShareBtn) els.modalShareBtn.innerHTML = '&#128279; Share';
      }, 1800);
    };
  }

  // Render Butterfly-Effect Causal Connections ("Built On <-" & "Led To ->")
  if (els.modalConnections) {
    const { prev, next } = getCausalConnections(ev, activeEvents);
    const makePills = (arr, arrow) => arr.map((item) => `
      <button type="button" class="causal-pill" data-jump-id="${item.id}">
        <span class="causal-arrow">${arrow}</span>
        <span class="causal-title">${item.title}</span>
        <span class="causal-date">${item.date}</span>
      </button>
    `).join('');

    els.modalConnections.innerHTML = `
      <div class="causal-group">
        <span class="causal-label">BUILT ON</span>
        <div class="causal-list">${prev.length ? makePills(prev, '&larr;') : '<span class="causal-empty">Dawn of humanity</span>'}</div>
      </div>
      <div class="causal-group">
        <span class="causal-label">LED TO</span>
        <div class="causal-list">${next.length ? makePills(next, '&rarr;') : '<span class="causal-empty">The unfolding future</span>'}</div>
      </div>
    `;

    els.modalConnections.querySelectorAll('.causal-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = Number(btn.dataset.jumpId);
        kzAudio.playClick();
        const node = els.timelineRoot.querySelector(`.pano-node[data-event-id="${targetId}"]`);
        if (node) {
          panCameraTo(Math.max(0, node.offsetLeft - els.viewport.clientWidth * 0.35), 700);
        }
        openEventModal(targetId);
      });
    });
  }

  kzAudio.playModalOpen();
  narrator.bindEvent(ev);
  checkAchievements();
  const modalCard = els.modal.querySelector('.modal-card');
  const wasHidden = els.modal.hidden;
  if (modalCard) {
    const pal = ev.palette || [era.color, era.accent || '#4DC7EB'];
    modalCard.style.setProperty('--modal-c1', pal[0] || era.color);
    modalCard.style.setProperty('--modal-c2', pal[1] || era.accent || '#4DC7EB');
    modalCard.classList.remove('is-paging-next', 'is-paging-prev', 'is-flip-opening');
    if (pageDir === 'next' || pageDir === 'prev') {
      void modalCard.offsetWidth;
      modalCard.classList.add(pageDir === 'next' ? 'is-paging-next' : 'is-paging-prev');
    } else if (wasHidden) {
      // FLIP Shared-Element Spatial Zoom from the clicked diorama's exact screen position!
      const srcNode = els.timelineRoot?.querySelector(`.pano-node[data-event-id="${ev.id}"]`);
      if (srcNode) {
        const r = srcNode.getBoundingClientRect();
        const dx = Math.max(-420, Math.min(420, (r.left + r.width * 0.5) - window.innerWidth * 0.5));
        const dy = Math.max(-260, Math.min(260, (r.top + r.height * 0.5) - window.innerHeight * 0.45));
        modalCard.style.setProperty('--flip-dx', `${dx.toFixed(0)}px`);
        modalCard.style.setProperty('--flip-dy', `${dy.toFixed(0)}px`);
      } else {
        modalCard.style.setProperty('--flip-dx', '0px');
        modalCard.style.setProperty('--flip-dy', '48px');
      }
      void modalCard.offsetWidth;
      modalCard.classList.add('is-flip-opening');
    }
  }
  els.modal.hidden = false;
  document.body.classList.add('modal-focus-pull');
  document.body.style.overflow = 'hidden';
  if (modalCard) modalCard.scrollTop = 0;
}

function closeEventModal() {
  narrator.stop();
  if (els.modal.hidden || els.modal.classList.contains('is-closing')) return;
  kzAudio.playModalClose();
  document.body.classList.remove('modal-focus-pull');
  els.modal.classList.add('is-closing');
  setTimeout(() => {
    els.modal.classList.remove('is-closing');
    els.modal.hidden = true;
    document.body.style.overflow = '';
    state.currentEventId = null;
    birdAI.refreshModal(null);
  }, 190);
}

function resetFilters() {
  state.activeEra = 'all';
  state.filterMode = 'all';
  state.searchQuery = '';
  els.searchInput.value = '';
  els.clearSearchBtn.hidden = true;
  if (els.filterModePills) {
    els.filterModePills.querySelectorAll('.filter-mode-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.filter === 'all');
    });
  }
  initCosmicRealityStrip();
  renderEraPills();
  renderTimeline();
}

function bindHorizontalInteractions() {
  const vp = els.viewport;
  let lastScrollLeft = 0;

  // 1. RAF-throttled scroll listener -> drives parallax stars, falling meteors & minimap with ZERO layout thrash
  let scrollRafPending = false;
  vp.addEventListener('scroll', () => {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      const current = vp.scrollLeft;
      const delta = current - lastScrollLeft;
      lastScrollLeft = current;
      cosmicFx.onScroll(current, delta);
      webglSky.onScroll(current);
      biomeAtmosphere.onScroll(current);

      // Awwwards Scroll-Velocity Kinetic Skew on the giant Z-depth background billboard word
      const bbType = document.getElementById('era-billboard-type');
      if (bbType && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
        const skew = Math.max(-4.5, Math.min(4.5, delta * 0.085));
        bbType.style.setProperty('--bb-skew', `${skew.toFixed(2)}deg`);
        clearTimeout(window.__kzBbSkewTimer);
        window.__kzBbSkewTimer = setTimeout(() => bbType.style.setProperty('--bb-skew', '0deg'), 130);
      }

      // Feature E: Time-Warp Velocity Speedometer HUD on rapid flick-scroll
      const warpHud = document.getElementById('warp-velocity-hud');
      const warpVal = document.getElementById('warp-vel-val');
      const absDelta = Math.abs(delta);
      if (warpHud && warpVal && absDelta > 14) {
        const scaleMult = state.activeScale === 'cosmic' ? 420000 : state.activeScale === 'future' ? 85000 : 120;
        const yrsPerSec = Math.round(absDelta * scaleMult);
        const fmt = yrsPerSec >= 1000000 ? `${(yrsPerSec / 1000000).toFixed(1)}M YRS / SEC`
          : yrsPerSec >= 1000 ? `${Math.round(yrsPerSec / 1000).toLocaleString()}K YRS / SEC`
          : `${yrsPerSec} YRS / SEC`;
        warpVal.textContent = fmt;
        warpHud.classList.add('is-visible');
        clearTimeout(window.__kzWarpHudTimer);
        window.__kzWarpHudTimer = setTimeout(() => warpHud.classList.remove('is-visible'), 420);
      }
      updateMinimapAndVisibleEra();
      window.__kzSyncSpotlight?.();
    });
  }, { passive: true });
  window.addEventListener('resize', refreshScrollMetrics, { passive: true });

  // 2. Silky Frame-Rate-Independent Apple-Fluid Inertia Wheel -> Horizontal Glide!
  const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let wheelVel = 0; // px per second
  let inertiaRaf = null;
  let lastInertiaMs = 0;

  function stopInertia() {
    wheelVel = 0;
    lastInertiaMs = 0;
    if (inertiaRaf) {
      cancelAnimationFrame(inertiaRaf);
      inertiaRaf = null;
    }
  }

  function runInertia(nowMs) {
    if (!lastInertiaMs) lastInertiaMs = nowMs;
    const dt = Math.min((nowMs - lastInertiaMs) / 1000, 0.05);
    lastInertiaMs = nowMs;

    if (Math.abs(wheelVel) < 12) {
      stopInertia();
      return;
    }
    vp.scrollLeft += wheelVel * dt;
    // Weighted Lenis-style smooth exponential damping (museum-hallway glide feel!)
    wheelVel *= Math.exp(-5.4 * dt);
    inertiaRaf = requestAnimationFrame(runInertia);
  }

  vp.addEventListener('wheel', (e) => {
    if (!els.modal.hidden) return;
    cancelCameraPan();
    const dominantDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (dominantDelta !== 0) {
      e.preventDefault();
      if (prefersReduced()) {
        vp.scrollLeft += dominantDelta * 1.25;
        return;
      }
      // Smooth interruptible momentum impulse (px/s)
      wheelVel = Math.max(-4600, Math.min(4600, wheelVel + dominantDelta * 10.2));
      if (!inertiaRaf) {
        lastInertiaMs = 0;
        inertiaRaf = requestAnimationFrame(runInertia);
      }
    }
  }, { passive: false });

  // 3. Click-and-Drag Panning with Velocity Throw (Apple-Fluid Interruptible Physics)
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;
  let lastDragX = 0;
  let dragVel = 0;

  vp.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    cancelCameraPan();
    stopInertia();
    isDown = true;
    moved = false;
    startX = e.pageX;
    lastDragX = e.pageX;
    dragVel = 0;
    startScrollLeft = vp.scrollLeft;
    vp.classList.add('is-grabbing');
    els.timelineRoot.dataset.dragging = 'false';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    dragVel = (lastDragX - e.pageX) * 0.85;
    lastDragX = e.pageX;
    if (Math.abs(dx) > 6) {
      moved = true;
      els.timelineRoot.dataset.dragging = 'true';
    }
    vp.scrollLeft = startScrollLeft - dx * 1.12;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    vp.classList.remove('is-grabbing');
    if (moved) {
      if (!prefersReduced() && Math.abs(dragVel) > 1.5) {
        wheelVel = Math.max(-3400, Math.min(3400, dragVel * 48));
        if (!inertiaRaf) {
          lastInertiaMs = 0;
          inertiaRaf = requestAnimationFrame(runInertia);
        }
      }
      setTimeout(() => {
        els.timelineRoot.dataset.dragging = 'false';
      }, 40);
    }
  });

  // 4. Left / Right floating arrow buttons
  els.scrollLeftBtn.addEventListener('click', () => {
    vp.scrollBy({ left: -Math.round(vp.clientWidth * 0.72), behavior: 'smooth' });
  });
  els.scrollRightBtn.addEventListener('click', () => {
    vp.scrollBy({ left: Math.round(vp.clientWidth * 0.72), behavior: 'smooth' });
  });

  // 5. Interactive Rainbow Minimap Scrubber (click + drag)
  let scrubbing = false;
  const scrubToClientX = (clientX) => {
    const rect = els.minimapScrubber.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    const maxScroll = Math.max(vp.scrollWidth - vp.clientWidth, 0);
    vp.scrollLeft = ratio * maxScroll;
  };

  els.minimapScrubber.addEventListener('mousedown', (e) => {
    scrubbing = true;
    scrubToClientX(e.clientX);
  });
  window.addEventListener('mousemove', (e) => {
    if (scrubbing) scrubToClientX(e.clientX);
  });
  window.addEventListener('mouseup', () => {
    scrubbing = false;
  });
}

function bindEvents() {
  bindHorizontalInteractions();

  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    els.clearSearchBtn.hidden = !state.searchQuery;
    renderTimeline();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.clearSearchBtn.hidden = true;
    els.searchInput.focus();
    renderTimeline();
  });

  els.resetFiltersBtn.addEventListener('click', resetFilters);
  els.emptyResetBtn.addEventListener('click', resetFilters);

  els.meteorBurstBtn.addEventListener('click', () => {
    cosmicFx.spawnBurst(8);
  });

  els.randomBtn.addEventListener('click', () => {
    const activeEvents = getActiveEvents();
    const randomEvent = activeEvents[Math.floor(Math.random() * activeEvents.length)];
    // Also glide horizontally to that event in the background!
    const node = els.timelineRoot.querySelector(`[data-event-id="${randomEvent.id}"]`);
    if (node) {
      const nodeRect = node.getBoundingClientRect();
      const vpRect = els.viewport.getBoundingClientRect();
      const target = els.viewport.scrollLeft + (nodeRect.left - vpRect.left) - vpRect.width / 2 + nodeRect.width / 2;
      els.viewport.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
    cosmicFx.spawnBurst(5);
    openEventModal(randomEvent.id);
  });

  els.modalClose.addEventListener('click', closeEventModal);
  els.modal.addEventListener('click', (e) => {
    if (e.target === els.modal) closeEventModal();
  });

  // Easter Egg click delegation (capture phase so clicking an egg does NOT open the normal event modal!)
  document.addEventListener('click', (e) => {
    const eggEl = e.target.closest && e.target.closest('.kz-easter-egg');
    if (!eggEl) return;
    if (els.viewport.dataset.dragging === 'true') return;
    e.stopPropagation();
    e.preventDefault();
    openEggDiscovery(eggEl.dataset.eggId, e);
  }, true);

  els.eggsCollectionBtn.addEventListener('click', openEggsDrawer);
  els.eggModalClose.addEventListener('click', closeEggModal);
  els.eggModal.addEventListener('click', (e) => {
    if (e.target === els.eggModal) closeEggModal();
  });
  els.eggViewAllBtn.addEventListener('click', () => {
    closeEggModal();
    openEggsDrawer();
  });
  els.eggsDrawerClose.addEventListener('click', closeEggsDrawer);
  els.eggsDrawerModal.addEventListener('click', (e) => {
    if (e.target === els.eggsDrawerModal) closeEggsDrawer();
  });

  els.modalAnimToggle.addEventListener('click', () => {
    state.animationsPaused = !state.animationsPaused;
    els.modalIllustration.classList.toggle('paused', state.animationsPaused);
    els.modalAnimToggle.innerHTML = state.animationsPaused ? '&#9654; Play' : '&#9208; Pause';
  });

  document.addEventListener('keydown', (e) => {
    if (!els.eggModal.hidden) {
      if (e.key === 'Escape') closeEggModal();
      return;
    }
    if (!els.eggsDrawerModal.hidden) {
      if (e.key === 'Escape') closeEggsDrawer();
      return;
    }
    // Modal keyboard navigation
    if (!els.modal.hidden) {
      if (e.key === 'Escape') {
        closeEventModal();
      } else if (e.key === 'ArrowLeft' && !els.modalPrev.disabled) {
        els.modalPrev.click();
      } else if (e.key === 'ArrowRight' && !els.modalNext.disabled) {
        els.modalNext.click();
      }
      return;
    }

    // Horizontal panorama keyboard scrolling (when not typing in search)
    if (document.activeElement === els.searchInput) return;
    if (e.key === 'ArrowRight') {
      els.viewport.scrollBy({ left: 380, behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft') {
      els.viewport.scrollBy({ left: -380, behavior: 'smooth' });
    } else if (/^[1-90]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Phase 7: Number keys 1-9, 0 jump smoothly to Historical Eras I–X!
      const activeEras = getActiveEras();
      const idx = e.key === '0' ? 9 : Number(e.key) - 1;
      if (activeEras[idx]) {
        kzAudio.playClick();
        jumpToEra(activeEras[idx].id);
      }
    }
  });

  window.addEventListener('resize', updateMinimapAndVisibleEra);
  bindVisualEngineControls();
}

function bindVisualEngineControls() {
  if (!els.engineBtn || !els.enginePopover) return;

  const setOpen = (open) => {
    els.enginePopover.hidden = !open;
    els.engineBtn.setAttribute('aria-expanded', String(open));
  };

  els.engineBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(els.enginePopover.hidden);
  });

  if (els.engineCloseBtn) {
    els.engineCloseBtn.addEventListener('click', () => setOpen(false));
  }

  document.addEventListener('click', (e) => {
    if (!els.enginePopover.hidden && !els.enginePopover.contains(e.target) && e.target !== els.engineBtn) {
      setOpen(false);
    }
  });

  if (els.engineLightSlider) {
    els.engineLightSlider.addEventListener('input', () => {
      const deg = Number(els.engineLightSlider.value);
      cosmicFx.setLightAngle(deg);
      if (els.engineLightOut) els.engineLightOut.textContent = `${deg}\u00B0`;
    });
  }

  if (els.engineBloomSlider) {
    els.engineBloomSlider.addEventListener('input', () => {
      const pct = Number(els.engineBloomSlider.value);
      cosmicFx.setBloom(pct / 100);
      if (els.engineBloomOut) els.engineBloomOut.textContent = `${pct}%`;
    });
  }

  if (els.engineGrainSlider) {
    els.engineGrainSlider.addEventListener('input', () => {
      const pct = Number(els.engineGrainSlider.value);
      document.documentElement.style.setProperty('--kz-grain-opacity', (pct / 100).toFixed(3));
      if (els.engineGrainOut) els.engineGrainOut.textContent = `${pct}%`;
    });
  }

  if (els.engineTimeSlider) {
    els.engineTimeSlider.addEventListener('input', () => {
      const t = Number(els.engineTimeSlider.value);
      cosmicFx.seek(t);
      if (els.engineTimeOut) els.engineTimeOut.textContent = `${t.toFixed(1)}s`;
      if (els.enginePlayBtn) {
        els.enginePlayBtn.classList.remove('is-active');
        els.enginePlayBtn.textContent = 'Resume Live';
      }
    });
  }

  if (els.enginePlayBtn) {
    els.enginePlayBtn.addEventListener('click', () => {
      const st = cosmicFx.getState();
      if (st.paused) {
        cosmicFx.resume();
        els.enginePlayBtn.classList.add('is-active');
        els.enginePlayBtn.textContent = 'Live Motion';
        if (els.engineTimeOut) els.engineTimeOut.textContent = 'Live';
      } else {
        const snap = Number((st.ambientTime % 60).toFixed(1));
        cosmicFx.seek(snap);
        if (els.engineTimeSlider) els.engineTimeSlider.value = String(snap);
        if (els.engineTimeOut) els.engineTimeOut.textContent = `${snap.toFixed(1)}s`;
        els.enginePlayBtn.classList.remove('is-active');
        els.enginePlayBtn.textContent = 'Resume Live';
      }
    });
  }

  if (els.engineResetBtn) {
    els.engineResetBtn.addEventListener('click', () => {
      cosmicFx.setLightAngle(325);
      cosmicFx.setBloom(1);
      cosmicFx.resume();
      document.documentElement.style.setProperty('--kz-grain-opacity', '0.05');
      if (els.engineLightSlider) els.engineLightSlider.value = '325';
      if (els.engineLightOut) els.engineLightOut.textContent = '325\u00B0';
      if (els.engineBloomSlider) els.engineBloomSlider.value = '100';
      if (els.engineBloomOut) els.engineBloomOut.textContent = '100%';
      if (els.engineGrainSlider) els.engineGrainSlider.value = '5';
      if (els.engineGrainOut) els.engineGrainOut.textContent = '5%';
      if (els.engineTimeSlider) els.engineTimeSlider.value = '0';
      if (els.engineTimeOut) els.engineTimeOut.textContent = 'Live';
      if (els.enginePlayBtn) {
        els.enginePlayBtn.classList.add('is-active');
        els.enginePlayBtn.textContent = 'Live Motion';
      }
    });
  }
}

// 3D Multi-Plane Diorama Perspective Tilt & Specular Light Tracking (delegated for 60fps across all 110 dioramas)
function bind3DDioramaTilt() {
  const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeNode = null;

  function resetTarget(el) {
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '30%');
    el.classList.remove('is-tilting');
  }

  function applyTilt(el, clientX, clientY, maxDeg = 8.5) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;
    el.style.setProperty('--rx', `${(-ny * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(nx * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--tx', `${(nx * 10).toFixed(2)}px`);
    el.style.setProperty('--ty', `${(ny * 7).toFixed(2)}px`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.classList.add('is-tilting');
  }

  if (els.timelineRoot) {
    els.timelineRoot.addEventListener('pointermove', (e) => {
      if (prefersReduced() || els.timelineRoot.dataset.dragging === 'true') {
        if (activeNode) {
          resetTarget(activeNode);
          activeNode = null;
        }
        return;
      }
      const node = e.target.closest('.pano-node');
      if (node !== activeNode) {
        resetTarget(activeNode);
        activeNode = node;
      }
      if (node) applyTilt(node, e.clientX, e.clientY, 8.5);
    }, { passive: true });

    els.timelineRoot.addEventListener('pointerleave', () => {
      resetTarget(activeNode);
      activeNode = null;
    });
  }

  if (els.modalIllustration) {
    els.modalIllustration.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      applyTilt(els.modalIllustration, e.clientX, e.clientY, 6.5);
    }, { passive: true });

    els.modalIllustration.addEventListener('pointerleave', () => {
      resetTarget(els.modalIllustration);
    });
  }
}

function bindNewKurzgesagtFeatures() {
  // 1. Web Audio Synth Toggle + Live 4-Bar Equalizer Button on Hairline Ruler + Top-Right Edge HUD Speaker
  const rulerSoundBtn = document.getElementById('ruler-sound-btn');
  const hudSoundBtn = document.getElementById('hud-sound-toggle');
  const syncSoundUI = () => {
    const on = kzAudio.isEnabled();
    if (els.soundToggleBtn) {
      els.soundToggleBtn.setAttribute('aria-pressed', String(on));
      els.soundToggleBtn.classList.toggle('is-on', on);
      els.soundToggleBtn.innerHTML = on ? '&#128266;' : '&#128263;';
    }
    if (rulerSoundBtn) {
      rulerSoundBtn.setAttribute('aria-pressed', String(on));
      rulerSoundBtn.classList.toggle('is-on', on);
    }
    if (hudSoundBtn) {
      hudSoundBtn.setAttribute('aria-pressed', String(on));
      hudSoundBtn.classList.toggle('is-on', on);
    }
  };
  syncSoundUI();
  if (rulerSoundBtn) {
    rulerSoundBtn.addEventListener('click', () => {
      kzAudio.toggle();
      syncSoundUI();
    });
  }
  if (hudSoundBtn) {
    hudSoundBtn.addEventListener('click', () => {
      kzAudio.toggle();
      syncSoundUI();
    });
  }

  let lastSpotlightId = null;
  const SCALE_EPOCH_LABELS = {
    cosmic: 'COSMIC EPOCH',
    human: 'HUMAN EPOCH',
    future: 'FUTURE EPOCH'
  };
  function setSpotlightByEventId(evId) {
    if (!evId || evId === lastSpotlightId) return;
    const activeList = getActiveEvents();
    const evIdx = activeList.findIndex((e) => e.id === evId);
    if (evIdx === -1) return;
    const ev = activeList[evIdx];
    lastSpotlightId = evId;
    const numEl = document.getElementById('spotlight-num');
    const dateEl = document.getElementById('spotlight-date');
    const locEl = document.getElementById('spotlight-loc');
    const titleEl = document.getElementById('spotlight-title');
    const briefEl = document.getElementById('spotlight-brief');
    const railCounter = document.getElementById('rail-counter');
    const railScale = document.getElementById('rail-scale');
    if (numEl) numEl.textContent = `#${String(ev.id).padStart(3, '0')}`;
    if (dateEl) {
      dateEl.textContent = ev.date || '';
      dateEl.classList.remove('is-sweeping');
      void dateEl.offsetWidth;
      dateEl.classList.add('is-sweeping');
    }
    if (locEl) locEl.textContent = ev.location || '';
    if (titleEl) {
      titleEl.textContent = ev.title || '';
      titleEl.classList.remove('is-revealing');
      void titleEl.offsetWidth;
      titleEl.classList.add('is-revealing');
    }
    if (briefEl) briefEl.textContent = ev.brief || '';
    const subEl = document.getElementById('cinema-subtitle-text');
    if (subEl) subEl.textContent = `${ev.date} — ${ev.title}. ${ev.brief}`;
    if (railCounter) railCounter.textContent = `${String(evIdx + 1).padStart(3, '0')} / ${activeList.length}`;
    if (railScale) railScale.textContent = SCALE_EPOCH_LABELS[state.activeScale] || 'HUMAN EPOCH';
    els.timelineRoot?.querySelectorAll('.pano-node.is-spotlight').forEach((n) => n.classList.remove('is-spotlight'));
    const activeNode = els.timelineRoot?.querySelector(`.pano-node[data-event-id="${evId}"]`);
    if (activeNode) activeNode.classList.add('is-spotlight');
  }

  function syncSpotlightToCenter() {
    if (!els.viewport || !els.timelineRoot) return;
    const nodes = els.timelineRoot.querySelectorAll('.pano-node');
    if (!nodes.length) return;
    const vpRect = els.viewport.getBoundingClientRect();
    const centerX = vpRect.left + vpRect.width * 0.5;
    let bestId = null;
    let bestDist = Infinity;
    for (const n of nodes) {
      const r = n.getBoundingClientRect();
      if (r.right < vpRect.left - 400 || r.left > vpRect.right + 400) continue;
      const dist = Math.abs(r.left + r.width * 0.5 - centerX);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = Number(n.dataset.eventId);
      }
    }
    if (bestId) setSpotlightByEventId(bestId);
  }

  // Interactive 3-Plane Kurzgesagt Shadow-Box Parallax (updates ONLY the 1 hovered diorama or modal hero!)
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const noReduced = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (finePointer && noReduced) {
    let activeTiltNode = null;
    const clearTiltNode = () => {
      if (!activeTiltNode) return;
      activeTiltNode.classList.remove('is-tilting');
      activeTiltNode.style.setProperty('--dx', '0');
      activeTiltNode.style.setProperty('--dy', '0');
      activeTiltNode = null;
    };
    els.timelineRoot?.addEventListener('pointermove', (e) => {
      const node = e.target.closest('.pano-node');
      if (!node) {
        clearTiltNode();
        return;
      }
      if (activeTiltNode && activeTiltNode !== node) clearTiltNode();
      activeTiltNode = node;
      const r = node.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const dx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const dy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      node.classList.add('is-tilting');
      node.style.setProperty('--dx', dx.toFixed(3));
      node.style.setProperty('--dy', dy.toFixed(3));
    }, { passive: true });
    els.timelineRoot?.addEventListener('pointerleave', clearTiltNode, { passive: true });

    const modalIll = document.getElementById('modal-illustration');
    if (modalIll) {
      modalIll.addEventListener('pointermove', (e) => {
        const r = modalIll.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const dx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
        const dy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
        modalIll.classList.add('is-tilting');
        modalIll.style.setProperty('--dx', dx.toFixed(3));
        modalIll.style.setProperty('--dy', dy.toFixed(3));
      }, { passive: true });
      modalIll.addEventListener('pointerleave', () => {
        modalIll.classList.remove('is-tilting');
        modalIll.style.setProperty('--dx', '0');
        modalIll.style.setProperty('--dy', '0');
      }, { passive: true });
    }
  }

  // Hovering any diorama immediately spotlights its title in the open sky
  els.timelineRoot?.addEventListener('pointerover', (e) => {
    const node = e.target.closest('.pano-node');
    if (node && node.dataset.eventId) {
      setSpotlightByEventId(Number(node.dataset.eventId));
    }
  }, { passive: true });

  // Civilizations & Live Cosmic Clock Drawer Modal
  const civDrawerModal = document.getElementById('civ-drawer-modal');
  const openCivDrawer = () => {
    if (!civDrawerModal) return;
    civDrawerModal.hidden = false;
    kzAudio.playModalOpen?.();
  };
  const closeCivDrawer = () => {
    if (!civDrawerModal || civDrawerModal.hidden || civDrawerModal.classList.contains('is-closing')) return;
    kzAudio.playModalClose?.();
    civDrawerModal.classList.add('is-closing');
    setTimeout(() => {
      civDrawerModal.classList.remove('is-closing');
      civDrawerModal.hidden = true;
    }, 190);
  };
  document.getElementById('civ-drawer-open-btn')?.addEventListener('click', openCivDrawer);
  document.getElementById('ruler-civ-btn')?.addEventListener('click', openCivDrawer);
  document.getElementById('civ-drawer-close')?.addEventListener('click', closeCivDrawer);
  civDrawerModal?.addEventListener('click', (e) => {
    if (e.target === civDrawerModal) closeCivDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && civDrawerModal && !civDrawerModal.hidden) closeCivDrawer();
  });

  // Apple TV-Style Scrub Preview on Bottom Hairline Time-Ruler (#8)
  const scrubPreview = document.getElementById('ruler-scrub-preview');
  const scrubDot = document.getElementById('scrub-preview-dot');
  const scrubDate = document.getElementById('scrub-preview-date');
  const scrubTitle = document.getElementById('scrub-preview-title');
  if (els.minimapScrubber && scrubPreview) {
    let lastScrubIdx = -1;
    els.minimapScrubber.addEventListener('pointermove', (e) => {
      const rect = els.minimapScrubber.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const list = getFilteredEvents();
      if (!list.length) return;
      const evIdx = Math.min(list.length - 1, Math.floor(ratio * list.length));
      if (evIdx !== lastScrubIdx) {
        lastScrubIdx = evIdx;
        kzAudio.playRulerTick?.();
      }
      const ev = list[evIdx];
      const era = getEraForEvent(ev);
      scrubPreview.hidden = false;
      scrubPreview.style.left = `${(ratio * 100).toFixed(1)}%`;
      if (scrubDot) scrubDot.style.background = era.color || '#00F5D4';
      if (scrubDate) scrubDate.textContent = ev.date || '';
      if (scrubTitle) scrubTitle.textContent = ev.title || '';
    }, { passive: true });
    els.minimapScrubber.addEventListener('pointerleave', () => {
      scrubPreview.hidden = true;
      lastScrubIdx = -1;
    }, { passive: true });
  }

  // Auto-Fading "Zen Theater" Chrome (#10): softly dims top/bottom chrome after 4.5s idle in center canvas
  let zenTimer = null;
  const resetZen = (e) => {
    document.body.classList.remove('zen-idle');
    if (zenTimer) clearTimeout(zenTimer);
    const nearEdge = e && typeof e.clientY === 'number' && (e.clientY < 80 || e.clientY > window.innerHeight - 80);
    if (nearEdge || !els.modal.hidden) return;
    zenTimer = setTimeout(() => {
      if (els.modal.hidden && (!civDrawerModal || civDrawerModal.hidden)) {
        document.body.classList.add('zen-idle');
      }
    }, 4500);
  };
  window.addEventListener('pointermove', resetZen, { passive: true });
  window.addEventListener('keydown', () => resetZen(null), { passive: true });

  // Expose spotlight sync hook for scroll & timeline re-renders
  window.__kzSyncSpotlight = syncSpotlightToCenter;
  requestAnimationFrame(syncSpotlightToCenter);

  // Awwwards Editorial Chapter Curtain Wipe helper (GPU-only transform/opacity)
  let curtainTimer = null;
  function triggerChapterCurtain(kicker, title, range, accent = '#4DC7EB') {
    const curtain = document.getElementById('chapter-curtain');
    if (!curtain) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const kEl = document.getElementById('chapter-curtain-kicker');
    const tEl = document.getElementById('chapter-curtain-title');
    const rEl = document.getElementById('chapter-curtain-range');
    if (kEl) kEl.textContent = kicker || 'ENTERING CHAPTER';
    if (tEl) tEl.textContent = title || '';
    if (rEl) rEl.textContent = range || '';
    curtain.style.setProperty('--curtain-accent', accent);
    curtain.classList.remove('is-active');
    void curtain.offsetWidth;
    curtain.classList.add('is-active');
    clearTimeout(curtainTimer);
    curtainTimer = setTimeout(() => curtain.classList.remove('is-active'), 720);
  }
  window.__kzChapterCurtain = triggerChapterCurtain;

  // Awwwards Magnetic Micro-Pull (<= 4px GPU translate3d) on Primary HUD & Modal Controls (zero cursor bubble!)
  if (finePointer && noReduced) {
    document.querySelectorAll('#auth-open-btn, #cmd-open-btn, #hud-sound-toggle, #more-menu-btn, #modal-hero-prev, #modal-hero-next').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width * 0.5)) / Math.max(1, r.width)) * 7;
        const dy = ((e.clientY - (r.top + r.height * 0.5)) / Math.max(1, r.height)) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      }, { passive: true });
    });
  }

  // Modal Editorial Reading-Progress Hairline pinned to top of #event-modal .modal-card
  const modalCardScroll = els.modal?.querySelector('.modal-card');
  const readProgBar = document.getElementById('modal-read-progress');
  if (modalCardScroll && readProgBar) {
    modalCardScroll.addEventListener('scroll', () => {
      const maxS = Math.max(1, modalCardScroll.scrollHeight - modalCardScroll.clientHeight);
      const pct = Math.min(100, Math.max(0, (modalCardScroll.scrollTop / maxS) * 100));
      readProgBar.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
    }, { passive: true });
  }

  // Awwwards SOTY Emerging Edge Era Navigators (In Pieces x Persepolis)
  const edgePrevBtn = document.getElementById('edge-prev-era');
  const edgeNextBtn = document.getElementById('edge-next-era');
  edgePrevBtn?.addEventListener('click', () => {
    const id = edgePrevBtn.dataset.targetEra;
    if (id) {
      kzAudio.playClick?.();
      jumpToEra(id);
    }
  });
  edgeNextBtn?.addEventListener('click', () => {
    const id = edgeNextBtn.dataset.targetEra;
    if (id) {
      kzAudio.playClick?.();
      jumpToEra(id);
    }
  });

  // Serene Museum Ruler Tools Popover (tucks Filter, Glide, 60s, Scale, Atlas cleanly into 1 pill)
  const toolsTrigger = document.getElementById('ruler-tools-trigger');
  const toolsPopover = document.getElementById('ruler-tools-popover');
  if (toolsTrigger && toolsPopover) {
    const closeTools = () => {
      toolsPopover.hidden = true;
      toolsTrigger.setAttribute('aria-expanded', 'false');
    };
    toolsTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = toolsPopover.hidden;
      toolsPopover.hidden = !willOpen;
      toolsTrigger.setAttribute('aria-expanded', String(willOpen));
      kzAudio.playClick?.();
    });
    document.addEventListener('click', (e) => {
      if (!toolsPopover.hidden && !toolsPopover.contains(e.target) && e.target !== toolsTrigger) {
        closeTools();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !toolsPopover.hidden) closeTools();
    });
  }

  // End-Cap "Explore Future Scale ->" CTA (#5)
  els.timelineRoot?.addEventListener('click', (e) => {
    const futureBtn = e.target.closest('[data-jump-future]');
    if (!futureBtn) return;
    const scaleBtn = document.querySelector('#atlas-scale-switcher .edge-scale-btn[data-scale="future"]');
    scaleBtn?.click();
  });

  // Auto-fading Keyboard Shortcut Micro-Cue (#15): dismisses cleanly on first scroll or arrow key
  const kbdCue = document.getElementById('soty-kbd-cue');
  if (kbdCue) {
    const dismissCue = () => {
      kbdCue.classList.add('is-dismissed');
      els.viewport?.removeEventListener('scroll', dismissCue);
      window.removeEventListener('keydown', onCueKey);
    };
    const onCueKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
        dismissCue();
      }
    };
    els.viewport?.addEventListener('scroll', dismissCue, { passive: true, once: true });
    window.addEventListener('keydown', onCueKey, { passive: true });
  }

  // 3-Scale Cosmic Atlas Switcher (Cosmic & Life | Human History | Deep Future)
  const timeCompareModal = createTimeCompareModal({
    allEvents: [...COSMIC_EVENTS, ...ALL_EVENTS, ...FUTURE_EVENTS, ...DEEP_FUTURE_EVENTS],
    audio: kzAudio
  });
  document.getElementById('time-compare-btn')?.addEventListener('click', () => {
    timeCompareModal.open();
  });
  document.getElementById('modal-compare-btn')?.addEventListener('click', () => {
    const curId = state.currentEventId;
    closeEventModal();
    timeCompareModal.open(curId || 27, curId === 99 ? 27 : 99);
  });

  const scaleSwitcher = document.getElementById('atlas-scale-switcher');
  const scaleWarpOverlay = document.getElementById('scale-warp-overlay');
  if (scaleSwitcher) {
    scaleSwitcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.edge-scale-btn');
      if (!btn) return;
      const nextScale = btn.dataset.scale;
      if (!nextScale || nextScale === state.activeScale) return;
      state.activeScale = nextScale;
      state.searchQuery = '';
      state.filterMode = 'all';
      if (els.searchInput) els.searchInput.value = '';
      scaleSwitcher.querySelectorAll('.edge-scale-btn').forEach((b) => {
        const active = b.dataset.scale === nextScale;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (scaleWarpOverlay) {
        scaleWarpOverlay.classList.remove('is-warping');
        void scaleWarpOverlay.offsetWidth;
        scaleWarpOverlay.classList.add('is-warping');
        setTimeout(() => scaleWarpOverlay.classList.remove('is-warping'), 460);
      }
      if (els.viewport) {
        els.viewport.classList.remove('is-scale-morphing');
        void els.viewport.offsetWidth;
        els.viewport.classList.add('is-scale-morphing');
        setTimeout(() => els.viewport.classList.remove('is-scale-morphing'), 420);
      }
      const scaleMeta = {
        cosmic: ['DEEP TIME ATLAS', 'Cosmic & Primordial Life', '13.8 Billion – 2M Years Ago', '#B388FF'],
        human:  ['HUMAN EPOCH', 'The History of Life', '1.5M BCE – Present Day', '#4DC7EB'],
        future: ['SPECULATIVE HORIZON', 'The Unwritten Future', '2030 CE – 10¹⁰⁰ Years', '#00F5D4']
      }[nextScale];
      if (scaleMeta) triggerChapterCurtain(...scaleMeta);
      cosmicFx.triggerScaleWarp?.();
      if (els.totalCount) els.totalCount.textContent = String(getActiveEvents().length);
      if (els.exploredTotal) els.exploredTotal.textContent = String(getActiveEvents().length);
      initCosmicRealityStrip();
      renderEraPills();
      renderTimeline();
      kzAudio.playPassportStamp?.();
    });
  }

  // Edge HUD: Live Era Masthead + Era Switcher Popover + Filter/Trails Popover
  const eraTriggerBtn = document.getElementById('hud-era-trigger');
  const eraPopover = document.getElementById('hud-era-popover');
  const filterBtn = document.getElementById('hud-filter-btn');
  const filterPopover = document.getElementById('hud-filter-popover');
  const moreBtn = document.getElementById('more-menu-btn');
  const morePopover = document.getElementById('hud-more-popover');

  const closeAllEdgePopovers = (except = null) => {
    if (eraPopover && except !== eraPopover) {
      eraPopover.hidden = true;
      eraTriggerBtn?.setAttribute('aria-expanded', 'false');
    }
    if (filterPopover && except !== filterPopover) {
      filterPopover.hidden = true;
      filterBtn?.setAttribute('aria-expanded', 'false');
    }
    if (morePopover && except !== morePopover) {
      morePopover.hidden = true;
      moreBtn?.setAttribute('aria-expanded', 'false');
    }
  };

  if (eraTriggerBtn && eraPopover) {
    eraTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = eraPopover.hidden;
      closeAllEdgePopovers(eraPopover);
      eraPopover.hidden = !opening;
      eraTriggerBtn.setAttribute('aria-expanded', String(opening));
      kzAudio.playClick();
    });
    eraPopover.addEventListener('click', (e) => {
      if (e.target.closest('.era-pill')) {
        eraPopover.hidden = true;
        eraTriggerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (filterBtn && filterPopover) {
    filterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = filterPopover.hidden;
      closeAllEdgePopovers(filterPopover);
      filterPopover.hidden = !opening;
      filterBtn.setAttribute('aria-expanded', String(opening));
      kzAudio.playClick();
    });
    filterPopover.addEventListener('click', (e) => e.stopPropagation());
  }

  document.addEventListener('click', (e) => {
    if (eraPopover && !eraPopover.hidden && !eraPopover.contains(e.target) && !eraTriggerBtn?.contains(e.target)) {
      eraPopover.hidden = true;
      eraTriggerBtn?.setAttribute('aria-expanded', 'false');
    }
    if (filterPopover && !filterPopover.hidden && !filterPopover.contains(e.target) && !filterBtn?.contains(e.target)) {
      filterPopover.hidden = true;
      filterBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllEdgePopovers();
  });

  // Clean "More" HUD dropdown popover toggle
  if (moreBtn && morePopover) {
    moreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const opening = morePopover.hidden;
      closeAllEdgePopovers(morePopover);
      morePopover.hidden = !opening;
      moreBtn.setAttribute('aria-expanded', String(opening));
      kzAudio.playClick();
    });
    morePopover.addEventListener('click', () => {
      morePopover.hidden = true;
      moreBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('click', (e) => {
      if (!morePopover.hidden && !morePopover.contains(e.target) && e.target !== moreBtn) {
        morePopover.hidden = true;
        moreBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (els.soundToggleBtn) {
    els.soundToggleBtn.addEventListener('click', () => {
      kzAudio.toggle();
      syncSoundUI();
    });
  }
  window.addEventListener('pointerdown', () => kzAudio.unlockIfEnabled(), { once: true });

  if (els.meteorBurstBtn) {
    els.meteorBurstBtn.addEventListener('click', () => kzAudio.playMeteor());
  }

  // Subtle marimba hover pop on timeline nodes
  if (els.timelineRoot) {
    els.timelineRoot.addEventListener('pointerover', (e) => {
      if (e.target.closest('.pano-node')) kzAudio.playHover();
    }, { passive: true });
  }

  // 2. Favorites & Unexplored Quick Filter Pills
  // Also wire the 4 new interactive modules: What-If, Passport, 60s Movie Mode & Custom Milestone
  const whatIfSim = createWhatIfSimulator({
    allEvents: [...ALL_EVENTS, ...FUTURE_EVENTS],
    timelineRoot: els.timelineRoot,
    getCausalConnections,
    onCloseModal: closeEventModal,
    audio: kzAudio
  });
  const passportCtrl = createTimeTravelerPassport({
    eras: [...ERAS, FUTURE_ERA],
    audio: kzAudio
  });
  const movieCtrl = createCinematicMovieMode({
    timelineRoot: els.timelineRoot,
    getEvents: getActiveEvents,
    getEraForEvent,
    audio: kzAudio,
    onSyncMinimap: updateMinimapAndVisibleEra
  });
  const customComposer = createCustomMilestoneComposer({
    audio: kzAudio,
    onSave(milestone) {
      state.customMilestone = milestone;
      renderTimeline();
      setTimeout(() => {
        const node = els.timelineRoot?.querySelector(`.pano-node[data-event-id="${milestone.id}"]`);
        if (node) node.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }, 100);
    }
  });

  const runnerGame = createBirdRunnerGame({ audio: kzAudio });
  const historyChat = createHistoryGroupChat({ audio: kzAudio });

  cloudAuthSync = createFirebaseAuthSync({
    authBtnEl: document.getElementById('auth-open-btn'),
    audio: kzAudio,
    getLocalProgress: () => ({
      explored: state.explored,
      foundEggs: state.foundEggs,
      favorites: state.favorites
    }),
    applyMergedProgress(merged) {
      const toNum = (v) => (/^\d+$/.test(String(v)) ? Number(v) : v);
      state.explored = new Set((merged.explored || []).map(toNum));
      state.foundEggs = new Set((merged.foundEggs || []).map(toNum));
      state.favorites = new Set((merged.favorites || []).map(toNum));
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.explored]));
        localStorage.setItem(EGGS_STORAGE_KEY, JSON.stringify([...state.foundEggs]));
        localStorage.setItem(FAVS_STORAGE_KEY, JSON.stringify([...state.favorites]));
      } catch {}
      updateProgressUI();
      renderTimeline();
    }
  });

  document.getElementById('movie-mode-btn')?.addEventListener('click', () => movieCtrl.start());
  document.getElementById('minimap-movie-btn')?.addEventListener('click', () => movieCtrl.start());
  document.getElementById('passport-open-btn')?.addEventListener('click', () => passportCtrl.open(state.currentVisibleEra));
  document.getElementById('custom-milestone-btn')?.addEventListener('click', () => customComposer.open());
  document.getElementById('bird-runner-btn')?.addEventListener('click', () => runnerGame.open());
  document.getElementById('history-chat-btn')?.addEventListener('click', () => historyChat.open());

  const modalWhatIfBtn = document.getElementById('modal-whatif-btn');
  const modalWhatIfDrawer = document.getElementById('modal-whatif-drawer');
  if (modalWhatIfBtn && modalWhatIfDrawer) {
    modalWhatIfBtn.addEventListener('click', () => {
      const ev = getActiveEvents().find((item) => item.id === state.currentEventId);
      if (!ev) return;
      if (!modalWhatIfDrawer.hidden) {
        modalWhatIfDrawer.hidden = true;
        return;
      }
      whatIfSim.renderDrawer(modalWhatIfDrawer, ev);
      kzAudio.playClick();
    });
  }

  document.getElementById('modal-drop-here-btn')?.addEventListener('click', () => {
    const ev = getActiveEvents().find((item) => item.id === state.currentEventId);
    const eraId = ev?.era || state.currentVisibleEra;
    closeEventModal();
    passportCtrl.open(eraId, true);
  });

  // Reset inline What-If drawer whenever modal closes or switches
  const modalObserver = new MutationObserver(() => {
    if (modalWhatIfDrawer) modalWhatIfDrawer.hidden = true;
  });
  if (els.modalTitle) modalObserver.observe(els.modalTitle, { childList: true, characterData: true, subtree: true });

  // Deep-link to shared ?custom= milestone if present
  if (loadInitialCustomMilestone().fromUrl && state.customMilestone) {
    setTimeout(() => {
      const node = els.timelineRoot?.querySelector(`.pano-node[data-event-id="${state.customMilestone.id}"]`);
      if (node) node.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, 350);
  }
  if (els.filterModePills) {
    els.filterModePills.querySelectorAll('.filter-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.filter || 'all';
        if (state.filterMode === mode) return;
        state.filterMode = mode;
        els.filterModePills.querySelectorAll('.filter-mode-btn').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        kzAudio.playClick();
        renderTimeline();
      });
    });
  }

  // 3. Cinema Mode / Auto-Glide Documentary Tour
  let cinemaRaf = null;
  let cinemaLastMs = 0;

  function stopCinema() {
    if (!state.cinemaPlaying) return;
    state.cinemaPlaying = false;
    document.body.classList.remove('cinema-active');
    if (cinemaRaf) {
      cancelAnimationFrame(cinemaRaf);
      cinemaRaf = null;
    }
    if (els.cinemaToggleBtn) {
      els.cinemaToggleBtn.setAttribute('aria-pressed', 'false');
      els.cinemaToggleBtn.classList.remove('is-active');
      els.cinemaToggleBtn.textContent = 'Glide';
    }
  }

  function stepCinema(nowMs) {
    if (!state.cinemaPlaying) return;
    if (!cinemaLastMs) cinemaLastMs = nowMs;
    const dt = Math.min((nowMs - cinemaLastMs) / 1000, 0.05);
    cinemaLastMs = nowMs;

    const vp = els.viewport;
    const maxScroll = Math.max(0, vp.scrollWidth - vp.clientWidth);
    if (vp.scrollLeft >= maxScroll - 2) {
      stopCinema();
      return;
    }
    vp.scrollLeft += 78 * dt;
    cinemaRaf = requestAnimationFrame(stepCinema);
  }

  function startCinema() {
    cancelCameraPan();
    state.cinemaPlaying = true;
    document.body.classList.add('cinema-active');
    cinemaLastMs = 0;
    if (els.cinemaToggleBtn) {
      els.cinemaToggleBtn.setAttribute('aria-pressed', 'true');
      els.cinemaToggleBtn.classList.add('is-active');
      els.cinemaToggleBtn.textContent = 'Pause';
    }
    cinemaRaf = requestAnimationFrame(stepCinema);
  }

  if (els.cinemaToggleBtn) {
    els.cinemaToggleBtn.addEventListener('click', () => {
      kzAudio.playClick();
      if (state.cinemaPlaying) stopCinema();
      else startCinema();
    });
  }

  // Interrupt Cinema Mode cleanly on any manual user wheel, drag, or touch
  els.viewport.addEventListener('wheel', stopCinema, { passive: true });
  els.viewport.addEventListener('mousedown', stopCinema, { passive: true });
  els.viewport.addEventListener('touchstart', stopCinema, { passive: true });

  // 4. True Time Scale Perspective Drawer Toggle
  if (els.timescaleToggleBtn && els.timescalePanel) {
    els.timescaleToggleBtn.addEventListener('click', () => {
      const opening = els.timescalePanel.hidden;
      els.timescalePanel.hidden = !opening;
      els.timescaleToggleBtn.setAttribute('aria-expanded', String(opening));
      els.timescaleToggleBtn.classList.toggle('is-active', opening);
      kzAudio.playClick();
      if (opening) {
        renderTimeScalePanel(els.timescalePanel, ERAS, 'linear', (eraId) => {
          kzAudio.playClick();
          glideToEra(eraId);
        }, ALL_EVENTS);
      }
    });
  }

  // 5. Interactive "Guess the Era" Timeline Quiz Modal
  const quiz = createTimelineQuiz({
    modalEl: els.quizModal,
    eras: ERAS,
    allEvents: ALL_EVENTS,
    renderEventSVG,
    audio: kzAudio,
    onJumpToEvent: (eventId) => {
      const node = els.timelineRoot.querySelector(`.pano-node[data-event-id="${eventId}"]`);
      if (node) {
        panCameraTo(Math.max(0, node.offsetLeft - els.viewport.clientWidth * 0.35), 760);
      }
    }
  });
  if (els.quizOpenBtn) {
    els.quizOpenBtn.addEventListener('click', () => quiz.open());
  }

  // 6. Smooth Mobile Touch-Swipe Momentum on Panorama Viewport
  let touchStartX = 0;
  let touchLastX = 0;
  let touchVel = 0;
  let touchRaf = null;

  els.viewport.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    if (touchRaf) cancelAnimationFrame(touchRaf);
    touchStartX = e.touches[0].clientX;
    touchLastX = touchStartX;
    touchVel = 0;
  }, { passive: true });

  els.viewport.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 1) return;
    const x = e.touches[0].clientX;
    touchVel = touchLastX - x;
    touchLastX = x;
  }, { passive: true });

  els.viewport.addEventListener('touchend', () => {
    if (Math.abs(touchVel) < 2) return;
    const glide = () => {
      if (Math.abs(touchVel) < 0.4) return;
      els.viewport.scrollLeft += touchVel;
      touchVel *= 0.91;
      touchRaf = requestAnimationFrame(glide);
    };
    touchRaf = requestAnimationFrame(glide);
  }, { passive: true });
  // 7. Giant Z-Depth Billboard Multi-Plane Parallax + Open-Sky Gravity Vortex Playground
  const billboardEl = document.getElementById('era-billboard-type');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    window.addEventListener('pointermove', (e) => {
      if (billboardEl) {
        const nx = (e.clientX / Math.max(1, window.innerWidth)) - 0.5;
        const ny = (e.clientY / Math.max(1, window.innerHeight)) - 0.5;
        billboardEl.style.setProperty('--bb-px', `${(-nx * 36).toFixed(1)}px`);
        billboardEl.style.setProperty('--bb-py', `${(-ny * 20).toFixed(1)}px`);
      }
      if (skyVortexTimer) {
        cosmicFx.setVortex(true, e.clientX, e.clientY);
        webglSky.setVortex(true, e.clientX / Math.max(1, window.innerWidth), e.clientY / Math.max(1, window.innerHeight));
      }
    }, { passive: true });

    let skyVortexTimer = null;
    let skyVortexActive = false;
    window.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || !els.modal.hidden) return;
      const t = e.target;
      if (t && t.closest && t.closest('.pano-node, .top-hud, .minimap-hud, .modal-backdrop, .civ-drawer-backdrop, .edge-popover, button, a, input')) return;
      if (e.clientY > window.innerHeight * 0.68) return;
      const cx = e.clientX;
      const cy = e.clientY;
      skyVortexTimer = setTimeout(() => {
        skyVortexActive = true;
        cosmicFx.setVortex(true, cx, cy);
        webglSky.setVortex(true, cx / Math.max(1, window.innerWidth), cy / Math.max(1, window.innerHeight));
      }, 140);
    }, { passive: true });

    const endVortex = () => {
      if (skyVortexTimer) {
        clearTimeout(skyVortexTimer);
        skyVortexTimer = null;
      }
      if (skyVortexActive) {
        skyVortexActive = false;
        cosmicFx.setVortex(false);
        webglSky.setVortex(false);
        kzAudio.playMeteor?.();
      }
    };
    window.addEventListener('pointerup', endVortex, { passive: true });
    window.addEventListener('pointercancel', endVortex, { passive: true });
  }
  // 8. Wall-Poster Overview, Split-Screen Compare Time Machine & Ctrl+K Command Palette
  const jumpToEvent = (eventId, openModal = false) => {
    const node = els.timelineRoot.querySelector(`.pano-node[data-event-id="${eventId}"]`);
    if (node) {
      panCameraTo(Math.max(0, node.offsetLeft - els.viewport.clientWidth * 0.35), 760);
    }
    if (openModal) openEventModal(eventId);
  };

  // 8b. Interactive World Map, Curated Story Trails & The Unwritten Future (11th Bonus Era)
  const toggleFutureEra = (forceState) => {
    const next = typeof forceState === 'boolean' ? forceState : !state.showFutureEra;
    if (next === state.showFutureEra) return;
    state.showFutureEra = next;
    if (els.futureToggleBtn) {
      els.futureToggleBtn.setAttribute('aria-pressed', String(next));
      els.futureToggleBtn.classList.toggle('is-active', next);
      els.futureToggleBtn.innerHTML = next ? '&#128302; Future On' : '&#128302; Peek Future';
    }
    kzAudio.playClick();
    updateProgressUI();
    initCosmicRealityStrip();
  renderEraPills();
    renderTimeline();
    if (next) {
      requestAnimationFrame(() => jumpToEra(FUTURE_ERA.id));
    }
  };

  if (els.futureToggleBtn) {
    els.futureToggleBtn.addEventListener('click', () => toggleFutureEra());
  }

  const worldMap = createWorldMap({
    allEvents: [...ALL_EVENTS, ...FUTURE_EVENTS],
    eras: [...ERAS, FUTURE_ERA],
    getExplored: () => state.explored,
    renderSVG: (ev) => renderEventSVG(ev, 'panorama'),
    onSelectEvent: (ev) => {
      if (ev.era === FUTURE_ERA.id && !state.showFutureEra) {
        toggleFutureEra(true);
      }
      requestAnimationFrame(() => jumpToEvent(ev.id, true));
    },
    audio: kzAudio
  });
  if (els.worldMapOpenBtn) {
    els.worldMapOpenBtn.addEventListener('click', () => worldMap.open());
  }

  const storyTrails = createStoryTrailsController({
    barEl: els.storyTrailsBar,
    allEvents: ALL_EVENTS,
    onJumpToEvent: (id) => {
      if (state.searchQuery || state.filterMode !== 'all') {
        state.searchQuery = '';
        state.filterMode = 'all';
        if (els.searchInput) els.searchInput.value = '';
        if (els.clearSearchBtn) els.clearSearchBtn.hidden = true;
        renderTimeline();
      }
      jumpToEvent(id, false);
    },
    onTrailChange: (trail) => {
      const activeIds = new Set(trail ? trail.eventIds : []);
      els.timelineRoot.querySelectorAll('.pano-node').forEach((node) => {
        node.classList.toggle('is-trail-active', activeIds.has(Number(node.dataset.eventId)));
      });
    },
    audio: kzAudio
  });

  const poster = createPosterOverview({
    modalEl: els.posterModal,
    eras: ERAS,
    allEvents: ALL_EVENTS,
    getExplored: () => state.explored,
    getFavorites: () => state.favorites,
    audio: kzAudio,
    onSelectEvent: (id) => jumpToEvent(id, true)
  });
  if (els.posterOpenBtn) els.posterOpenBtn.addEventListener('click', () => poster.open());

  const compare = createCompareModal({
    modalEl: els.compareModal,
    allEvents: ALL_EVENTS,
    getEraForEvent,
    renderEventSVG,
    audio: kzAudio
  });
  window.__kzCompare = compare;

  const cmdPalette = createCommandPalette({
    modalEl: els.cmdModal,
    eras: ERAS,
    allEvents: ALL_EVENTS,
    audio: kzAudio,
    onSelectEvent: (id) => jumpToEvent(id, true),
    onSelectEra: (eraId) => glideToEra(eraId),
    actions: [
      { icon: '🗺️', label: 'Open Wall-Poster Overview (All 110 Milestones)', keywords: 'poster grid map overview', run: () => poster.open() },
      { icon: '🌎', label: 'Open Interactive World Map ("Where History Happened")', keywords: 'world map globe geography regions', run: () => worldMap.open() },
      { icon: '🔮', label: 'Toggle The Unwritten Future (11th Bonus Era)', keywords: 'future unwritten fusion mars dyson', run: () => toggleFutureEra() },
      { icon: '⚡', label: 'Start Story Trail: Energy', keywords: 'story trail energy fire fusion', run: () => storyTrails.openTrail('energy') },
      { icon: '🏆', label: 'Open Explorer Trophy Shelf (Badges)', keywords: 'badges trophy achievements', run: () => achievements.open() },
      { icon: '⚖️', label: 'Compare Two Moments in History', keywords: 'compare vs split diff time', run: () => compare.open(1) },
      { icon: '🎮', label: 'Play Guess the Era Quiz', keywords: 'quiz game trivia owl', run: () => quiz.open() },
      { icon: '▶', label: 'Toggle Cinema Auto-Glide', keywords: 'play auto glide cinema tour', run: () => els.cinemaToggleBtn && els.cinemaToggleBtn.click() },
      { icon: '⏳', label: 'Toggle Time Scale & Your Life Perspective', keywords: 'time scale birth year life', run: () => els.timescaleToggleBtn && els.timescaleToggleBtn.click() },
      { icon: '☄️', label: 'Launch Meteor Shower', keywords: 'meteor shower fx stars', run: () => { cosmicFx.spawnBurst(7); kzAudio.playMeteor(); } },
      { icon: '🐦', label: 'Open Bird Collection Field Guide', keywords: 'birds collection guide', run: () => { window.location.href = './birds.html'; } }
    ]
  });
  if (els.cmdOpenBtn) els.cmdOpenBtn.addEventListener('click', () => cmdPalette.open());

  // Global Keyboard Shortcuts: Ctrl+K / Cmd+K / "/" for Spotlight, Left/Right arrows to glide
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette.isOpen()) cmdPalette.close();
      else cmdPalette.open();
      return;
    }

    if (e.key === '/' && !isTyping && els.modal.hidden) {
      e.preventDefault();
      cmdPalette.open();
      return;
    }

    if (e.key === 'Escape') {
      if (els.cmdModal && !els.cmdModal.hidden) cmdPalette.close();
      if (els.posterModal && !els.posterModal.hidden) poster.close();
      if (els.compareModal && !els.compareModal.hidden) compare.close();
      if (els.quizModal && !els.quizModal.hidden) quiz.close();
      if (els.badgesModal && !els.badgesModal.hidden) achievements.close();
      return;
    }

    const anyModalOpen = !els.modal.hidden
      || (els.posterModal && !els.posterModal.hidden)
      || (els.compareModal && !els.compareModal.hidden)
      || (els.cmdModal && !els.cmdModal.hidden)
      || (els.quizModal && !els.quizModal.hidden);

    if (!anyModalOpen && !isTyping) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        panCameraTo(els.viewport.scrollLeft + Math.round(els.viewport.clientWidth * 0.55), 520);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        panCameraTo(els.viewport.scrollLeft - Math.round(els.viewport.clientWidth * 0.55), 520);
      }
    }
  });
  // 9. One-Tap PWA Install Button (Android/Desktop native prompt + iOS Safari guided hint)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);

  const showInstallToast = (msg) => {
    let toast = document.getElementById('kz-install-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kz-install-toast';
      toast.className = 'kz-install-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = msg;
    toast.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-visible'), 5200);
  };

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (els.installAppBtn && !isStandalone) els.installAppBtn.hidden = false;
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    if (els.installAppBtn) els.installAppBtn.hidden = true;
    showInstallToast('&#10024; <strong>The History of Life</strong> installed to your home screen!');
  });

  if (isIOS && !isStandalone && els.installAppBtn) {
    els.installAppBtn.hidden = false;
  }

  if (els.installAppBtn) {
    els.installAppBtn.addEventListener('click', async () => {
      kzAudio.playClick();
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice && choice.outcome === 'accepted') {
          els.installAppBtn.hidden = true;
        }
        deferredInstallPrompt = null;
      } else if (isIOS) {
        showInstallToast('&#128242; Tap Safari\'s <strong>Share (&uarr;)</strong> button &rarr; <strong>Add to Home Screen</strong>!');
      } else {
        showInstallToast('&#128242; Open your browser menu (<strong>&#8942;</strong>) &rarr; <strong>Add to Home screen</strong>!');
      }
    });
  }
  // 10. Talking Kurzgesagt Birds, Achievements Trophy Shelf & Visual Mood Presets
  bindTalkingBirds({
    timelineRoot: els.timelineRoot,
    audio: kzAudio,
    onBirdChat: () => {
      achievements.recordBirdChat();
      checkAchievements();
    }
  });

  if (els.badgesOpenBtn) {
    els.badgesOpenBtn.addEventListener('click', () => {
      checkAchievements();
      achievements.open();
    });
  }

  const MOOD_PRESETS = {
    classic:     { angle: 325, bloom: 100, grain: 5, filter: '', grade: '' },
    observatory: { angle: 28,  bloom: 120, grain: 6, filter: 'sepia(0.14) saturate(1.12)', grade: 'observatory' },
    slate:       { angle: 215, bloom: 95,  grain: 4, filter: 'saturate(0.88) hue-rotate(-6deg)', grade: 'slate' },
    minimal:     { angle: 325, bloom: 25,  grain: 0, filter: '', grade: '' }
  };

  if (els.moodRow) {
    els.moodRow.querySelectorAll('.kz-mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = MOOD_PRESETS[btn.dataset.mood];
        if (!preset) return;
        kzAudio.playClick();
        els.moodRow.querySelectorAll('.kz-mood-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (preset.grade) {
          document.body.dataset.grade = preset.grade;
        } else {
          delete document.body.dataset.grade;
        }
        cosmicFx.setLightAngle(preset.angle);
        cosmicFx.setBloom(preset.bloom / 100);
        document.documentElement.style.setProperty('--kz-grain-opacity', String(preset.grain / 100));
        if (els.fxCanvas) els.fxCanvas.style.filter = preset.filter;
        if (els.engineLightSlider) els.engineLightSlider.value = String(preset.angle);
        if (els.engineLightOut) els.engineLightOut.textContent = `${preset.angle}\u00B0`;
        if (els.engineBloomSlider) els.engineBloomSlider.value = String(preset.bloom);
        if (els.engineBloomOut) els.engineBloomOut.textContent = `${preset.bloom}%`;
        if (els.engineGrainSlider) els.engineGrainSlider.value = String(preset.grain);
        if (els.engineGrainOut) els.engineGrainOut.textContent = `${preset.grain}%`;
      });
    });
  }
}

let panoVirtObserver = null;
function observePanoramaVisibility() {
  if (panoVirtObserver) {
    panoVirtObserver.disconnect();
    panoVirtObserver = null;
  }
  if (typeof IntersectionObserver === 'undefined' || !els.viewport || !els.timelineRoot) return;
  const nodes = els.timelineRoot.querySelectorAll('.pano-node');
  if (!nodes.length) return;
  // Pre-mark distant nodes offscreen so initial paint skips 100+ offscreen SVG filter chains
  nodes.forEach((n, idx) => {
    if (idx > 5) n.classList.add('is-offscreen');
  });
  panoVirtObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
    }
  }, {
    root: els.viewport,
    rootMargin: '0px 420px 0px 420px',
    threshold: 0.01
  });
  nodes.forEach((n) => panoVirtObserver.observe(n));
}

function initCosmicRealityStrip() {
  const strip = document.getElementById('cosmic-reality-strip');
  if (!strip) return;
  const elapsedEl = document.getElementById('cosmic-reality-elapsed');
  const earthEl = document.getElementById('cr-earth-km');
  const voyagerEl = document.getElementById('cr-voyager-km');
  const galaxyEl = document.getElementById('cr-galaxy-km');
  const birthsEl = document.getElementById('cr-births');
  const startMs = performance.now();
  let visible = false;
  let timer = null;

  const tick = () => {
    if (!visible || document.hidden) return;
    const sec = Math.max(0, (performance.now() - startMs) / 1000);
    if (elapsedEl) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      elapsedEl.textContent = m > 0 ? `${m}m ${s}s elapsed` : `${s}s elapsed`;
    }
    if (earthEl) earthEl.textContent = `${Math.round(sec * 29.78).toLocaleString()} km`;
    if (voyagerEl) voyagerEl.textContent = `${Math.round(sec * 16.9).toLocaleString()} km`;
    if (galaxyEl) galaxyEl.textContent = `${Math.round(sec * 230).toLocaleString()} km`;
    if (birthsEl) birthsEl.textContent = Math.floor(sec * 4.3).toLocaleString();
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver((entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible && !timer) {
        tick();
        timer = setInterval(tick, 250);
      } else if (!visible && timer) {
        clearInterval(timer);
        timer = null;
      }
    }, { threshold: 0.05 });
    io.observe(strip);
  } else {
    visible = true;
    timer = setInterval(tick, 500);
  }
}

function init() {
  updateProgressUI();
  initCosmicRealityStrip();
  renderEraPills();
  renderTimeline();
  renderCivilizationChart(els.civChart);
  bindEvents();
  bind3DDioramaTilt();
  initCustomCursor(document.getElementById('cursor-picker-wrap'));
  init3DTransforms({
    timelineRoot: els.timelineRoot,
    modalHeroEl: document.querySelector('#event-modal .modal-hero'),
    eggStageEl: document.getElementById('egg-modal-art')
  });
  bindNewKurzgesagtFeatures();

  // Deep-link support from Bird Collection (?event=<id>): skip intro and glide straight to that diorama!
  const params = new URLSearchParams(window.location.search);
  const deepEventId = Number(params.get('event'));
  if (deepEventId) {
    document.body.classList.remove('intro-active', 'intro-reveal');
    const introEl = document.getElementById('intro');
    if (introEl) introEl.remove();
    const targetNode = els.timelineRoot.querySelector(`.pano-node[data-event-id="${deepEventId}"]`);
    if (targetNode) {
      setTimeout(() => {
        targetNode.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
        refreshScrollMetrics();
        updateMinimapAndVisibleEra();
        window.__kzSyncSpotlight?.();
        cosmicFx.spawnBurst(6);
        if (params.get('open') === '1') {
          openEventModal(deepEventId);
        }
      }, 120);
    }
    return;
  }

  // Drone Pullback camera choreography when opening 10-Era Wall Poster
  if (els.posterModal && typeof MutationObserver !== 'undefined') {
    const posterObs = new MutationObserver(() => {
      document.body.classList.toggle('poster-pullback', !els.posterModal.hidden);
    });
    posterObs.observe(els.posterModal, { attributes: true, attributeFilter: ['hidden'] });
  }

  const openingCue = document.getElementById('opening-glide-cue');
  const showOpeningCue = () => {
    if (!openingCue) return;
    openingCue.classList.add('is-visible');
    const dismiss = () => {
      openingCue.classList.add('is-dismissed');
      openingCue.classList.remove('is-visible');
      els.viewport?.removeEventListener('scroll', dismiss);
      window.removeEventListener('keydown', onKeyDismiss);
    };
    const onKeyDismiss = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') dismiss();
    };
    els.viewport?.addEventListener('scroll', dismiss, { passive: true, once: true });
    window.addEventListener('keydown', onKeyDismiss, { passive: true });
    setTimeout(dismiss, 9000);
  };

  playIntro({
    onReveal() {
      cosmicFx.spawnBurst(6);
      updateMinimapAndVisibleEra();
      setTimeout(showOpeningCue, 900);
    }
  });
}

init();
