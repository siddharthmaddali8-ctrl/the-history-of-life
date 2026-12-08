import { ERAS } from './data/eras.js';
import { ALL_EVENTS, getEraForEvent } from './data/events.js';
import { renderEventSVG } from './illustrations.js';
import { renderSerpentineTimeline, renderCivilizationChart } from './timeline.js';

const STORAGE_KEY = 'history_of_life_explored_v1';

const state = {
  activeEra: 'all',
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
  timelineRoot: document.getElementById('timeline-root'),
  emptyState: document.getElementById('empty-state'),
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

function getFilteredEvents() {
  const q = state.searchQuery.trim().toLowerCase();
  return ALL_EVENTS.filter((ev) => {
    const matchesEra = state.activeEra === 'all' || ev.era === state.activeEra;
    if (!matchesEra) return false;
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      ev.date.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q) ||
      ev.brief.toLowerCase().includes(q) ||
      ev.details.whatHappened.toLowerCase().includes(q)
    );
  });
}

function updateProgressUI() {
  const total = ALL_EVENTS.length;
  const count = state.explored.size;
  els.totalCount.textContent = String(total);
  els.exploredTotal.textContent = String(total);
  els.exploredCount.textContent = String(count);
  els.progressBar.style.width = `${Math.round((count / total) * 100)}%`;
}

function renderEraPills() {
  const pills = [
    { id: 'all', label: `All Eras (${ALL_EVENTS.length})`, color: '#00D4E6' },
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
      state.activeEra = btn.dataset.era;
      renderEraPills();
      renderTimeline();
    });
  });
}

function renderTimeline() {
  const filtered = getFilteredEvents();
  const isFiltered = state.activeEra !== 'all' || state.searchQuery.trim() !== '';

  els.filterStatus.hidden = !isFiltered;
  if (isFiltered) {
    const eraLabel =
      state.activeEra === 'all'
        ? 'All Eras'
        : ERAS.find((e) => e.id === state.activeEra)?.name || '';
    const queryNote = state.searchQuery.trim() ? ` matching "${state.searchQuery.trim()}"` : '';
    els.filterStatusText.textContent = `Showing ${filtered.length} of ${ALL_EVENTS.length} moments in ${eraLabel}${queryNote}`;
  }

  els.emptyState.hidden = filtered.length > 0;
  renderSerpentineTimeline(els.timelineRoot, filtered, state.explored, openEventModal);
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
    // Update the card's explored visual without full re-render flicker
    const card = els.timelineRoot.querySelector(`[data-event-id="${ev.id}"]`);
    if (card && !card.classList.contains('explored')) {
      card.classList.add('explored');
      const visual = card.querySelector('.event-visual');
      if (visual && !visual.querySelector('.event-explored-check')) {
        const badge = document.createElement('span');
        badge.className = 'event-explored-check';
        badge.title = 'Explored';
        badge.innerHTML = '&#10003;';
        visual.appendChild(badge);
      }
    }
  }

  // Populate modal content
  els.modalIllustration.innerHTML = renderEventSVG(ev, 'hero');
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

  // Previous / Next event buttons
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
}

function resetFilters() {
  state.activeEra = 'all';
  state.searchQuery = '';
  els.searchInput.value = '';
  els.clearSearchBtn.hidden = true;
  renderEraPills();
  renderTimeline();
}

function bindEvents() {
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

  els.randomBtn.addEventListener('click', () => {
    const randomEvent = ALL_EVENTS[Math.floor(Math.random() * ALL_EVENTS.length)];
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
    if (els.modal.hidden) return;
    if (e.key === 'Escape') {
      closeEventModal();
    } else if (e.key === 'ArrowLeft' && !els.modalPrev.disabled) {
      els.modalPrev.click();
    } else if (e.key === 'ArrowRight' && !els.modalNext.disabled) {
      els.modalNext.click();
    }
  });

  // Re-chunk serpentine layout cleanly on viewport resize across breakpoints
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderTimeline, 160);
  });
}

function init() {
  updateProgressUI();
  renderEraPills();
  renderTimeline();
  renderCivilizationChart(els.civChart);
  bindEvents();
}

init();
