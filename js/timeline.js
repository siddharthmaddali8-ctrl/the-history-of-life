import { renderEventSVG } from './illustrations.js';
import { getEraForEvent } from './data/events.js';
import { CIVILIZATION_BARS } from './data/eras.js';

function getColumnsPerRow() {
  if (window.innerWidth <= 720) return 1;
  if (window.innerWidth <= 1120) return 2;
  return 4;
}

export function renderSerpentineTimeline(container, events, exploredSet, onSelectEvent) {
  container.innerHTML = '';

  if (!events.length) {
    return;
  }

  const cols = getColumnsPerRow();
  const fragment = document.createDocumentFragment();

  // Chunk events into serpentine rows
  const rows = [];
  for (let i = 0; i < events.length; i += cols) {
    rows.push(events.slice(i, i + cols));
  }

  let lastEraId = null;

  rows.forEach((rowEvents, rowIndex) => {
    const isRtl = cols > 1 && rowIndex % 2 === 1;
    const isLastRow = rowIndex === rows.length - 1;

    // Insert an Era Divider header above the row whenever a new Era starts in this row
    const firstEventEra = getEraForEvent(rowEvents[0]);
    if (firstEventEra.id !== lastEraId) {
      lastEraId = firstEventEra.id;
      const divider = document.createElement('div');
      divider.className = 'era-divider';
      divider.style.setProperty('--era-color', firstEventEra.color);
      divider.style.setProperty('--era-bg', firstEventEra.bgTint);
      divider.innerHTML = `
        <div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="era-divider-title">${firstEventEra.name}</h2>
            <span class="era-divider-range">${firstEventEra.range}</span>
          </div>
          <p class="era-divider-desc">${firstEventEra.description}</p>
        </div>
      `;
      fragment.appendChild(divider);
    }

    const rowEl = document.createElement('div');
    rowEl.className = `serpentine-row ${isRtl ? 'row-rtl' : 'row-ltr'}`;

    if (!isLastRow && cols > 1) {
      rowEl.classList.add(isRtl ? 'has-bend-left' : 'has-bend-right');
    }

    // Subtle direction arrow pill right on the glowing cyan river
    if (cols > 1) {
      const flowPill = document.createElement('span');
      flowPill.className = 'row-flow-indicator';
      flowPill.textContent = isRtl ? '← TIME FLOWS' : 'TIME FLOWS →';
      rowEl.appendChild(flowPill);
    }

    rowEvents.forEach((ev) => {
      const era = getEraForEvent(ev);
      const isExplored = exploredSet.has(ev.id);

      const card = document.createElement('article');
      card.className = `event-node${isExplored ? ' explored' : ''}`;
      card.style.setProperty('--node-color', era.color);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `${ev.title}, ${ev.date}. Click to explore in detail.`);
      card.dataset.eventId = String(ev.id);

      const numLabel = `#${String(ev.id).padStart(3, '0')}`;

      card.innerHTML = `
        <div class="event-visual">
          ${renderEventSVG(ev, 'card')}
          <span class="event-num">${numLabel}</span>
          ${isExplored ? '<span class="event-explored-check" title="Explored">&#10003;</span>' : ''}
          <span class="event-hover-cta">Explore &rarr;</span>
        </div>
        <div class="event-content">
          <div class="event-date-row">
            <span class="event-date">${ev.date}</span>
            <span class="event-era-tag">${era.shortName}</span>
          </div>
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-brief">${ev.brief}</p>
        </div>
        <span class="event-river-dot" aria-hidden="true"></span>
      `;

      const openHandler = () => onSelectEvent(ev.id);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      rowEl.appendChild(card);
    });

    fragment.appendChild(rowEl);
  });

  container.appendChild(fragment);
}

export function renderCivilizationChart(container) {
  container.innerHTML = CIVILIZATION_BARS.map((row) => `
    <div class="civ-row">
      <div class="civ-region">${row.region}</div>
      <div class="civ-track">
        ${row.spans.map((span) => `
          <div
            class="civ-bar"
            title="${row.region}: ${span.label}"
            style="left:${span.start}%;width:${Math.max(span.end - span.start, 4)}%;background:${row.color};"
          >
            ${span.label}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}
