// Seamless Horizontal Kurzgesagt Panoramic Timeline Renderer
// Zero boxes, zero grids — overlapping borderless animated dioramas flowing continuously
// atop a thick multi-colored era ribbon, with floating sky callouts and a live minimap.

import { renderEventSVG } from './illustrations.js';
import { getEraForEvent } from './data/events.js';
import { ERAS, CIVILIZATION_BARS } from './data/eras.js';

export function renderPanoramicTimeline(container, events, exploredSet, onSelectEvent) {
  container.innerHTML = '';
  if (!events.length) return;

  // Group consecutive events by Era so each Era gets a seamless colored ribbon segment
  const segments = [];
  events.forEach((ev) => {
    const era = getEraForEvent(ev);
    const prev = segments[segments.length - 1];
    if (prev && prev.era.id === era.id) {
      prev.events.push(ev);
    } else {
      segments.push({ era, events: [ev] });
    }
  });

  const track = document.createElement('div');
  track.className = 'panorama-track';

  // Leading cosmic intro cap
  const startCap = document.createElement('div');
  startCap.className = 'panorama-cap panorama-cap-start';
  startCap.innerHTML = `
    <div class="cap-badge">BEGINNING OF HUMAN HISTORY</div>
    <div class="cap-year">~1,500,000 BCE</div>
    <div class="cap-hint">Scroll or drag &rarr;</div>
  `;
  track.appendChild(startCap);

  let globalIndex = 0;

  segments.forEach((seg, segIdx) => {
    const nextSeg = segments[segIdx + 1];
    const nextColor = nextSeg ? nextSeg.era.color : seg.era.accent || seg.era.color;

    const segEl = document.createElement('section');
    segEl.className = 'era-segment';
    segEl.dataset.eraId = seg.era.id;
    segEl.style.setProperty('--era-color', seg.era.color);
    segEl.style.setProperty('--era-accent', seg.era.accent || seg.era.color);
    segEl.style.setProperty('--era-next-color', nextColor);

    // Era boundary aurora beam (subtle vertical glow marking era transitions)
    if (segIdx > 0) {
      const aurora = document.createElement('div');
      aurora.className = 'era-aurora-divider';
      aurora.setAttribute('aria-hidden', 'true');
      segEl.appendChild(aurora);
    }

    // Continuous overlapping illustrated scenes row
    const scenesRow = document.createElement('div');
    scenesRow.className = 'era-scenes';

    seg.events.forEach((ev) => {
      const isExplored = exploredSet.has(ev.id);
      const pinTier = globalIndex % 3; // 0 = high, 1 = mid, 2 = low (staggered like Kurzgesagt poster)
      const tierClass = pinTier === 0 ? 'pin-high' : pinTier === 1 ? 'pin-mid' : 'pin-low';
      const numLabel = `#${String(ev.id).padStart(3, '0')}`;

      const node = document.createElement('article');
      node.className = `pano-node ${tierClass}${isExplored ? ' explored' : ''}`;
      node.dataset.eventId = String(ev.id);
      node.dataset.eraId = seg.era.id;
      node.style.setProperty('--node-color', seg.era.color);
      node.style.zIndex = String(10 + (globalIndex % 2));
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      node.setAttribute('aria-label', `${ev.title}, ${ev.date}. Click to explore in detail.`);

      node.innerHTML = `
        <div class="pano-pin">
          <div class="pano-pin-meta">
            <span class="pano-num">${numLabel}</span>
            <span class="pano-date">${ev.date}</span>
            ${isExplored ? '<span class="pano-check" title="Explored">&#10003;</span>' : ''}
          </div>
          <h3 class="pano-title">${ev.title}</h3>
          <span class="pano-hover-pill">Explore &rarr;</span>
        </div>
        <div class="pano-stem" aria-hidden="true"></div>
        <div class="pano-art">
          ${renderEventSVG(ev, 'panorama')}
        </div>
        <div class="pano-ribbon-dot" aria-hidden="true"></div>
        <p class="pano-caption">${ev.brief}</p>
      `;

      const openHandler = () => onSelectEvent(ev.id);
      node.addEventListener('click', (e) => {
        // Ignore click if user was actively dragging to pan
        if (container.dataset.dragging === 'true') return;
        e.stopPropagation();
        openHandler();
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      scenesRow.appendChild(node);
      globalIndex++;
    });

    // Continuous thick Kurzgesagt Era Ribbon directly beneath the scenes
    const ribbon = document.createElement('div');
    ribbon.className = 'era-ribbon-bar';
    ribbon.innerHTML = `
      <div class="era-ribbon-label">
        <span class="era-ribbon-name">${seg.era.name}</span>
        <span class="era-ribbon-range">${seg.era.range}</span>
      </div>
    `;

    segEl.appendChild(scenesRow);
    segEl.appendChild(ribbon);
    track.appendChild(segEl);
  });

  // Trailing cosmic present cap
  const endCap = document.createElement('div');
  endCap.className = 'panorama-cap panorama-cap-end';
  endCap.innerHTML = `
    <div class="cap-badge">TO BE CONTINUED...</div>
    <div class="cap-year">THE FUTURE</div>
    <div class="cap-hint">What happens next is up to us &#10024;</div>
  `;
  track.appendChild(endCap);

  container.appendChild(track);
}

export function renderMinimap(container, events) {
  if (!container) return;
  const total = Math.max(events.length, 1);

  // Build proportional rainbow segments for each era present
  const counts = new Map();
  events.forEach((ev) => {
    counts.set(ev.era, (counts.get(ev.era) || 0) + 1);
  });

  const segmentsHtml = ERAS.filter((era) => counts.has(era.id))
    .map((era) => {
      const pct = ((counts.get(era.id) / total) * 100).toFixed(2);
      return `<div class="minimap-seg" style="width:${pct}%;background:${era.color}" title="${era.name} (${era.range})" data-era="${era.id}"></div>`;
    })
    .join('');

  container.innerHTML = `
    <div class="minimap-track-bg">${segmentsHtml}</div>
    <div class="minimap-thumb" id="minimap-thumb"></div>
  `;
}

export function renderCivilizationChart(container) {
  if (!container) return;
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
