import { ERAS } from './data/eras.js';
import { ALL_EVENTS, getEraForEvent } from './data/events.js';
import { renderEventSVG } from './illustrations.js';
import { renderPanoramicTimeline, renderMinimap, renderCivilizationChart } from './timeline.js';
import { createCosmicEffects } from './effects.js';
import { createBirdAI } from './bird-ai.js';

const STORAGE_KEY = 'history_of_life_explored_v1';

const state = {
  activeEra: 'all',
  currentVisibleEra: 'fire-dawn',
  searchQuery: '',
  currentEventId: null,
  animationsPaused: false,
  explored: loadExplored()
};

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
  modalNextTitle: document.getElementById('modal-next-title')
};

const cosmicFx = createCosmicEffects(els.fxCanvas);
const birdAI = createBirdAI(els.viewport);

function getFilteredEvents() {
  const q = state.searchQuery.trim().toLowerCase();
  if (!q) return ALL_EVENTS;
  return ALL_EVENTS.filter((ev) => (
    ev.title.toLowerCase().includes(q) ||
    ev.date.toLowerCase().includes(q) ||
    ev.location.toLowerCase().includes(q) ||
    ev.brief.toLowerCase().includes(q) ||
    ev.details.whatHappened.toLowerCase().includes(q)
  ));
}

function updateProgressUI() {
  const total = ALL_EVENTS.length;
  const count = state.explored.size;
  els.totalCount.textContent = String(total);
  els.exploredTotal.textContent = String(total);
  els.exploredCount.textContent = String(count);
  els.progressBar.style.width = `${Math.round((count / total) * 100)}%`;
}

function highlightActiveEraPill(eraId) {
  els.eraPills.querySelectorAll('.era-pill').forEach((btn) => {
    const isActive = btn.dataset.era === eraId;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function renderEraPills() {
  const pills = [
    { id: 'all', label: `Start (${ALL_EVENTS.length})`, color: '#00D4E6' },
    ...ERAS.map((era) => ({
      id: era.id,
      label: era.shortName,
      color: era.color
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
      ${p.label}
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
    els.viewport.scrollTo({ left: 0, behavior: 'smooth' });
    cosmicFx.spawnBurst(4);
    return;
  }
  const seg = els.timelineRoot.querySelector(`.era-segment[data-era-id="${eraId}"]`);
  if (seg) {
    const targetLeft = Math.max(0, seg.offsetLeft - 48);
    els.viewport.scrollTo({ left: targetLeft, behavior: 'smooth' });
    cosmicFx.setEra(eraId);
    cosmicFx.spawnBurst(5);
  }
}

function updateMinimapAndVisibleEra() {
  const vp = els.viewport;
  const maxScroll = Math.max(vp.scrollWidth - vp.clientWidth, 1);
  const ratio = Math.min(Math.max(vp.scrollLeft / maxScroll, 0), 1);

  const thumb = document.getElementById('minimap-thumb');
  if (thumb) {
    const visibleFraction = Math.min(Math.max(vp.clientWidth / Math.max(vp.scrollWidth, 1), 0.04), 1);
    const thumbWidthPct = visibleFraction * 100;
    const thumbLeftPct = ratio * (100 - thumbWidthPct);
    thumb.style.width = `${thumbWidthPct.toFixed(2)}%`;
    thumb.style.left = `${thumbLeftPct.toFixed(2)}%`;
  }
  els.minimapScrubber.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));

  // Detect which era segment is currently centered in the viewport
  const centerX = vp.scrollLeft + vp.clientWidth * 0.42;
  const segments = els.timelineRoot.querySelectorAll('.era-segment');
  let foundEraId = state.currentVisibleEra;

  for (const seg of segments) {
    const start = seg.offsetLeft;
    const end = start + seg.offsetWidth;
    if (centerX >= start && centerX <= end) {
      foundEraId = seg.dataset.eraId;
      break;
    }
  }

  if (foundEraId && foundEraId !== state.currentVisibleEra) {
    state.currentVisibleEra = foundEraId;
    const era = ERAS.find((e) => e.id === foundEraId);
    if (era) {
      els.minimapEraName.textContent = `${era.name} (${era.range})`;
      els.minimapEraDot.style.background = era.color;
      cosmicFx.setEra(era.id);
      highlightActiveEraPill(era.id);
    }
  }
}

function renderTimeline() {
  const filtered = getFilteredEvents();
  const isSearching = state.searchQuery.trim() !== '';

  els.filterStatus.hidden = !isSearching;
  if (isSearching) {
    els.filterStatusText.textContent = `Showing ${filtered.length} of ${ALL_EVENTS.length} milestones matching "${state.searchQuery.trim()}"`;
  }

  els.emptyState.hidden = filtered.length > 0;
  els.viewport.hidden = filtered.length === 0;
  els.minimapHud.hidden = filtered.length === 0;

  renderPanoramicTimeline(els.timelineRoot, filtered, state.explored, openEventModal);
  renderMinimap(els.minimapScrubber, filtered);
  birdAI.refresh(els.timelineRoot);

  els.viewport.scrollLeft = 0;
  const firstEra = filtered.length ? getEraForEvent(filtered[0]) : ERAS[0];
  state.currentVisibleEra = firstEra.id;
  els.minimapEraName.textContent = `${firstEra.name} (${firstEra.range})`;
  els.minimapEraDot.style.background = firstEra.color;
  cosmicFx.setEra(firstEra.id);
  requestAnimationFrame(updateMinimapAndVisibleEra);
}

function openEventModal(eventId) {
  const idx = ALL_EVENTS.findIndex((e) => e.id === eventId);
  if (idx === -1) return;

  const ev = ALL_EVENTS[idx];
  const era = getEraForEvent(ev);
  state.currentEventId = ev.id;

  // Mark as explored
  if (!state.explored.has(ev.id)) {
    state.explored.add(ev.id);
    saveExplored();
    updateProgressUI();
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

  // Populate modal content
  els.modalIllustration.innerHTML = renderEventSVG(ev, 'hero');
  birdAI.refreshModal(els.modalIllustration);
  els.modalIllustration.classList.toggle('paused', state.animationsPaused);
  els.modalNumber.textContent = `#${String(ev.id).padStart(3, '0')} / ${ALL_EVENTS.length}`;
  els.modalEraBadge.textContent = era.name;
  els.modalEraBadge.style.background = era.color;
  els.modalDate.textContent = ev.date;
  els.modalLocation.innerHTML = `&#128205; ${ev.location}`;
  els.modalTitle.textContent = ev.title;
  els.modalBrief.textContent = ev.brief;
  els.modalWhat.textContent = ev.details.whatHappened;
  els.modalWhy.textContent = ev.details.whyItMatters;
  els.modalFacts.innerHTML = ev.details.keyFacts.map((f) => `<li>${f}</li>`).join('');
  els.modalNutshell.textContent = ev.details.kurzgesagtNote;

  const prevEv = idx > 0 ? ALL_EVENTS[idx - 1] : null;
  const nextEv = idx < ALL_EVENTS.length - 1 ? ALL_EVENTS[idx + 1] : null;

  els.modalPrev.disabled = !prevEv;
  els.modalPrevTitle.textContent = prevEv ? `${prevEv.title} (${prevEv.date})` : 'Beginning of Timeline';
  els.modalPrev.onclick = () => prevEv && openEventModal(prevEv.id);

  els.modalNext.disabled = !nextEv;
  els.modalNextTitle.textContent = nextEv ? `${nextEv.title} (${nextEv.date})` : 'Present Day';
  els.modalNext.onclick = () => nextEv && openEventModal(nextEv.id);

  els.modal.hidden = false;
  document.body.style.overflow = 'hidden';
  els.modal.querySelector('.modal-card').scrollTop = 0;
}

function closeEventModal() {
  els.modal.hidden = true;
  document.body.style.overflow = '';
  state.currentEventId = null;
  birdAI.refreshModal(null);
}

function resetFilters() {
  state.activeEra = 'all';
  state.searchQuery = '';
  els.searchInput.value = '';
  els.clearSearchBtn.hidden = true;
  renderEraPills();
  renderTimeline();
}

function bindHorizontalInteractions() {
  const vp = els.viewport;
  let lastScrollLeft = 0;

  // 1. Scroll listener -> drives parallax stars, falling meteors & minimap
  vp.addEventListener('scroll', () => {
    const current = vp.scrollLeft;
    const delta = current - lastScrollLeft;
    lastScrollLeft = current;
    cosmicFx.onScroll(current, delta);
    updateMinimapAndVisibleEra();
  }, { passive: true });

  // 2. Smooth Mouse Wheel -> Horizontal Glide!
  vp.addEventListener('wheel', (e) => {
    if (!els.modal.hidden) return;
    // Allow natural horizontal trackpad scroll, or convert vertical wheel to horizontal
    const dominantDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (dominantDelta !== 0) {
      e.preventDefault();
      vp.scrollLeft += dominantDelta * 1.35;
    }
  }, { passive: false });

  // 3. Click-and-Drag Panning
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;
  let moved = false;

  vp.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDown = true;
    moved = false;
    startX = e.pageX;
    startScrollLeft = vp.scrollLeft;
    vp.classList.add('is-grabbing');
    els.timelineRoot.dataset.dragging = 'false';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 6) {
      moved = true;
      els.timelineRoot.dataset.dragging = 'true';
    }
    vp.scrollLeft = startScrollLeft - dx * 1.15;
  });

  window.addEventListener('mouseup', () => {
    if (!isDown) return;
    isDown = false;
    vp.classList.remove('is-grabbing');
    if (moved) {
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
    const randomEvent = ALL_EVENTS[Math.floor(Math.random() * ALL_EVENTS.length)];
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

  els.modalAnimToggle.addEventListener('click', () => {
    state.animationsPaused = !state.animationsPaused;
    els.modalIllustration.classList.toggle('paused', state.animationsPaused);
    els.modalAnimToggle.innerHTML = state.animationsPaused ? '&#9654; Play' : '&#9208; Pause';
  });

  document.addEventListener('keydown', (e) => {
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
    }
  });

  window.addEventListener('resize', updateMinimapAndVisibleEra);
}

function init() {
  updateProgressUI();
  renderEraPills();
  renderTimeline();
  renderCivilizationChart(els.civChart);
  bindEvents();
}

init();
