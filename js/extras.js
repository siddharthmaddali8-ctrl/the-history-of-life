// Kurzgesagt Standout Extras Suite:
// 1) Full-Screen Wall-Poster Overview Grid (all 10 eras & 110 milestones at a glance)
// 2) Split-Screen "Compare Two Moments" Time Machine
// 3) One-Click Shareable Deep Links (?event=<id>)
// 4) Ctrl+K / "/" Kurzgesagt Quick-Jump Command Palette

import { parseEventYear } from './features.js?v=4';

// 1. Shareable Deep Link (?event=<id>)
export async function shareEventLink(event) {
  const url = `${window.location.origin}${window.location.pathname}?event=${event.id}`;
  const title = `${event.title} (${event.date}) — The History of Life`;
  const text = event.details?.kurzgesagtNote || event.brief;

  if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch {
      // Fallback to clipboard copy
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    return 'copied';
  } catch {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return 'copied';
  }
}

// 2. Full-Screen Kurzgesagt Wall-Poster Overview Grid
export function createPosterOverview({ modalEl, eras, allEvents, getExplored, getFavorites, audio, onSelectEvent }) {
  if (!modalEl) return { open: () => {}, close: () => {} };

  const gridEl = modalEl.querySelector('#poster-grid');
  const closeBtn = modalEl.querySelector('#poster-close');
  const statsEl = modalEl.querySelector('#poster-stats');

  const close = () => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (audio) audio.playModalClose();
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });

  function render() {
    const explored = getExplored();
    const favorites = getFavorites();
    if (statsEl) {
      statsEl.textContent = `${explored.size} / ${allEvents.length} Explored  •  ${favorites.size} Saved`;
    }
    if (!gridEl) return;

    gridEl.innerHTML = eras.map((era) => {
      const items = allEvents.filter((e) => e.era === era.id);
      const doneCount = items.filter((e) => explored.has(e.id)).length;
      const pct = items.length ? Math.round((doneCount / items.length) * 100) : 0;
      const crowned = pct === 100 && items.length > 0;

      const tiles = items.map((ev) => {
        const isDone = explored.has(ev.id);
        const isFav = favorites.has(ev.id);
        return `
          <button
            type="button"
            class="poster-tile ${isDone ? 'is-explored' : ''}"
            data-event-id="${ev.id}"
            style="--tile-c:${era.color}"
          >
            <span class="poster-tile-top">
              <span class="poster-tile-num">#${String(ev.id).padStart(3, '0')}</span>
              <span class="poster-tile-date">${ev.date}</span>
              ${isFav ? '<span class="poster-tile-star" title="Saved">&#9733;</span>' : ''}
              ${isDone ? '<span class="poster-tile-check" title="Explored">&#10003;</span>' : ''}
            </span>
            <span class="poster-tile-title">${ev.title}</span>
          </button>
        `;
      }).join('');

      return `
        <section class="poster-era-block" style="--era-c:${era.color}">
          <div class="poster-era-head">
            <span class="poster-era-dot" style="background:${era.color}"></span>
            <h3 class="poster-era-name">${era.name}</h3>
            <span class="poster-era-range">${era.range}</span>
            <span class="poster-era-pct ${crowned ? 'is-crown' : ''}">
              ${crowned ? '&#128081; 100%' : `${doneCount}/${items.length} (${pct}%)`}
            </span>
          </div>
          <div class="poster-tiles">${tiles}</div>
        </section>
      `;
    }).join('');

    gridEl.querySelectorAll('.poster-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.eventId);
        close();
        if (onSelectEvent) onSelectEvent(id);
      });
    });
  }

  return {
    open() {
      render();
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      if (audio) audio.playModalOpen();
    },
    close
  };
}

// 3. Split-Screen "Compare Two Moments" Time Machine
export function createCompareModal({ modalEl, allEvents, getEraForEvent, renderEventSVG, audio }) {
  if (!modalEl) return { open: () => {}, close: () => {} };

  const closeBtn = modalEl.querySelector('#compare-close');
  const selectA = modalEl.querySelector('#compare-select-a');
  const selectB = modalEl.querySelector('#compare-select-b');
  const gapBadge = modalEl.querySelector('#compare-gap-badge');
  const slotA = modalEl.querySelector('#compare-slot-a');
  const slotB = modalEl.querySelector('#compare-slot-b');

  let idA = 1;
  let idB = allEvents[allEvents.length - 1]?.id || 110;

  const close = () => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (audio) audio.playModalClose();
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });

  function populateSelects() {
    const opts = allEvents
      .map((ev) => `<option value="${ev.id}">#${String(ev.id).padStart(3, '0')} ${ev.title} (${ev.date})</option>`)
      .join('');
    if (selectA && !selectA.options.length) selectA.innerHTML = opts;
    if (selectB && !selectB.options.length) selectB.innerHTML = opts;
    if (selectA) selectA.value = String(idA);
    if (selectB) selectB.value = String(idB);
  }

  function renderSlot(slotEl, ev) {
    if (!slotEl || !ev) return;
    const era = getEraForEvent(ev);
    slotEl.innerHTML = `
      <div class="compare-art">${renderEventSVG(ev, 'hero')}</div>
      <span class="compare-era-pill" style="background:${era.color}">${era.name}</span>
      <div class="compare-date">${ev.date} &bull; ${ev.location}</div>
      <h3 class="compare-name">${ev.title}</h3>
      <p class="compare-note">${ev.details?.kurzgesagtNote || ev.brief}</p>
    `;
  }

  function renderComparison() {
    const evA = allEvents.find((e) => e.id === idA) || allEvents[0];
    const evB = allEvents.find((e) => e.id === idB) || allEvents[allEvents.length - 1];
    renderSlot(slotA, evA);
    renderSlot(slotB, evB);

    if (gapBadge && evA && evB) {
      const yA = parseEventYear(evA.date);
      const yB = parseEventYear(evB.date);
      const diff = Math.abs(yB - yA);
      gapBadge.innerHTML = diff === 0
        ? '&#9878;&#65039; Same Era Moment'
        : `&#9203; <strong>${diff.toLocaleString()}</strong> years apart`;
    }
  }

  if (selectA) {
    selectA.addEventListener('change', () => {
      idA = Number(selectA.value);
      if (audio) audio.playClick();
      renderComparison();
    });
  }
  if (selectB) {
    selectB.addEventListener('change', () => {
      idB = Number(selectB.value);
      if (audio) audio.playClick();
      renderComparison();
    });
  }

  return {
    open(initialEventId) {
      if (initialEventId) {
        idA = initialEventId;
        // Pick an interesting contrasting counterpart by default
        const lastId = allEvents[allEvents.length - 1]?.id || 110;
        idB = initialEventId === lastId ? 1 : lastId;
      }
      populateSelects();
      renderComparison();
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      if (audio) audio.playModalOpen();
    },
    close
  };
}

import { renderEventSVG } from './illustrations.js?v=45';

// 4. Ctrl+K / "/" Kurzgesagt Quick-Jump Command Palette
export function createCommandPalette({
  modalEl,
  eras,
  allEvents,
  actions,
  audio,
  onSelectEvent,
  onSelectEra
}) {
  if (!modalEl) return { open: () => {}, close: () => {}, isOpen: () => false };

  const inputEl = modalEl.querySelector('#cmd-input');
  const listEl = modalEl.querySelector('#cmd-results');
  const closeBtn = modalEl.querySelector('#cmd-close');
  let activeIndex = 0;
  let currentItems = [];

  const close = () => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });

  function renderResults(query = '') {
    const q = query.trim().toLowerCase();
    const results = [];

    // 0. "Jump to Any Year" instant closest-milestone matcher (e.g. "1969", "-3000", "500 bce")
    const yearMatch = q.match(/^(-?\d{1,7})\s*(bce|bc|ce|ad)?$/i);
    if (yearMatch) {
      let targetYear = parseInt(yearMatch[1], 10);
      if (yearMatch[2] && /bce|bc/i.test(yearMatch[2]) && targetYear > 0) targetYear = -targetYear;
      let closestEv = allEvents[0];
      let bestDiff = Infinity;
      for (const ev of allEvents) {
        const d = Math.abs(parseEventYear(ev.date) - targetYear);
        if (d < bestDiff) {
          bestDiff = d;
          closestEv = ev;
        }
      }
      if (closestEv) {
        const displayYear = targetYear < 0 ? `${Math.abs(targetYear).toLocaleString()} BCE` : `${targetYear} CE`;
        results.push({
          type: 'year',
          icon: '⏳',
          title: `Closest to ${displayYear}: ${closestEv.title}`,
          meta: closestEv.date,
          run: () => onSelectEvent && onSelectEvent(closestEv.id)
        });
      }
    }

    // 1. Quick Actions
    actions.forEach((act) => {
      if (!q || act.label.toLowerCase().includes(q) || act.keywords.includes(q)) {
        results.push({ type: 'action', icon: act.icon, title: act.label, meta: 'Action', run: act.run });
      }
    });

    // 2. Eras
    eras.forEach((era) => {
      if (!q || era.name.toLowerCase().includes(q) || era.range.toLowerCase().includes(q)) {
        results.push({
          type: 'era',
          icon: '●',
          color: era.color,
          title: era.name,
          meta: era.range,
          run: () => onSelectEra && onSelectEra(era.id)
        });
      }
    });

    // 3. Matching Milestones with live miniature SVG diorama thumbnails (capped for instant 60fps!)
    const matchedEvents = allEvents
      .filter((ev) => !q || ev.title.toLowerCase().includes(q) || ev.date.toLowerCase().includes(q) || (ev.location || '').toLowerCase().includes(q))
      .slice(0, q ? 8 : 5);

    matchedEvents.forEach((ev) => {
      results.push({
        type: 'event',
        ev,
        icon: `#${String(ev.id).padStart(3, '0')}`,
        title: ev.title,
        meta: `${ev.date} · ${ev.location || ''}`,
        run: () => onSelectEvent && onSelectEvent(ev.id)
      });
    });

    currentItems = results.slice(0, 18);
    activeIndex = 0;

    if (!listEl) return;
    if (!currentItems.length) {
      listEl.innerHTML = '<div class="cmd-empty">No matching milestones, eras, or commands.</div>';
      return;
    }

    listEl.innerHTML = currentItems.map((item, idx) => `
      <button type="button" class="cmd-item ${idx === 0 ? 'is-selected' : ''} ${item.ev ? 'has-thumb' : ''}" data-idx="${idx}">
        ${item.ev
          ? `<span class="cmd-thumb" aria-hidden="true">${renderEventSVG(item.ev, 'panorama')}</span>`
          : `<span class="cmd-item-icon" ${item.color ? `style="color:${item.color}"` : ''}>${item.icon}</span>`}
        <span class="cmd-item-body">
          <span class="cmd-item-title">${item.title}</span>
          <span class="cmd-item-meta">${item.meta}</span>
        </span>
      </button>
    `).join('');

    listEl.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const picked = currentItems[idx];
        close();
        if (audio) audio.playClick();
        if (picked && picked.run) picked.run();
      });
    });
  }

  function highlightActive() {
    if (!listEl) return;
    listEl.querySelectorAll('.cmd-item').forEach((btn, i) => {
      btn.classList.toggle('is-selected', i === activeIndex);
      if (i === activeIndex) btn.scrollIntoView({ block: 'nearest' });
    });
  }

  if (inputEl) {
    inputEl.addEventListener('input', () => renderResults(inputEl.value));
    inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = Math.min(currentItems.length - 1, activeIndex + 1);
        highlightActive();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = Math.max(0, activeIndex - 1);
        highlightActive();
      } else if (e.key === 'Enter' && currentItems[activeIndex]) {
        e.preventDefault();
        const picked = currentItems[activeIndex];
        close();
        if (audio) audio.playClick();
        if (picked.run) picked.run();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });
  }

  return {
    open() {
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      if (inputEl) {
        inputEl.value = '';
        renderResults('');
        setTimeout(() => inputEl.focus(), 20);
      }
      if (audio) audio.playClick();
    },
    close,
    isOpen: () => !modalEl.hidden
  };
}
