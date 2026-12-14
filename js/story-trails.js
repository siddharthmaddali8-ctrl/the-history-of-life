// Curated "Story Trails" — Thematic Guided Journeys Across 1.5 Million Years
// Trails: Energy, Information, Medicine, Flight

export const STORY_TRAILS = [
  {
    id: 'energy',
    name: 'Energy',
    title: 'The Story of Energy',
    icon: '&#9889;',
    color: '#FFC857',
    accent: '#FF8F4A',
    tagline: 'From taming the first spark to splitting atoms and harvesting sunlight.',
    eventIds: [1, 18, 49, 69, 74, 77, 87, 93, 108]
  },
  {
    id: 'information',
    name: 'Information',
    title: 'The Story of Information',
    icon: '&#128225;',
    color: '#4DC7EB',
    accent: '#5865F2',
    tagline: 'How humans encoded thought into ochre, clay, paper, radio waves, and global silicon.',
    eventIds: [5, 22, 33, 42, 60, 78, 92, 100, 102, 104]
  },
  {
    id: 'medicine',
    name: 'Medicine',
    title: 'The Story of Medicine',
    icon: '&#129516;',
    color: '#5FC47A',
    accent: '#39D0B6',
    tagline: 'From ancient fermentation and anatomy to germ theory, antibiotics, and editing DNA.',
    eventIds: [16, 63, 66, 67, 73, 80, 82, 90, 95, 103, 105, 107]
  },
  {
    id: 'flight',
    name: 'Flight',
    title: 'The Story of Flight',
    icon: '&#128640;',
    color: '#FF5E7E',
    accent: '#B388FF',
    tagline: 'From hot air balloons and Kitty Hawk to Apollo 11, Voyager, and reusable rockets.',
    eventIds: [72, 86, 109, 96, 99, 101, 106, 107]
  }
];

function injectStoryTrailsStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('kz-story-trails-styles')) return;

  const style = document.createElement('style');
  style.id = 'kz-story-trails-styles';
  style.textContent = `
    .kz-trails-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 6px 14px;
      border-radius: 16px;
      background: linear-gradient(180deg, rgba(16, 26, 62, 0.42) 0%, rgba(9, 17, 42, 0.28) 100%);
      border: none;
      color: #F1F8FF;
      font-family: var(--font-body, 'Nunito', system-ui, sans-serif);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.12), inset 0 -1px 0 rgba(4, 10, 28, 0.35), 0 8px 20px rgba(4, 10, 28, 0.22);
    }
    .kz-trails-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .kz-trails-label {
      font-family: var(--font-display, 'Fredoka', system-ui, sans-serif);
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4DC7EB;
    }
    .kz-trails-pills {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .kz-trail-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: none;
      border-radius: 999px;
      padding: 6px 13px;
      background: linear-gradient(180deg, rgba(36, 46, 94, 0.72) 0%, rgba(16, 24, 56, 0.82) 100%);
      color: #F1F8FF;
      font-family: var(--font-display, 'Fredoka', system-ui, sans-serif);
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.18), inset 0 -2px 0 rgba(4, 10, 28, 0.48), 0 4px 12px rgba(4, 10, 28, 0.28);
      transition: transform 160ms ease, background 160ms ease, box-shadow 160ms ease;
    }
    .kz-trail-pill:hover {
      transform: translateY(-1px);
      background: rgba(77, 199, 235, 0.2);
    }
    .kz-trail-pill.is-active {
      background: linear-gradient(135deg, var(--trail-c, #4DC7EB), var(--trail-a, #1A66B8));
      color: #081D2C;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
    }
    .kz-trail-exit {
      border: none;
      border-radius: 999px;
      padding: 5px 11px;
      background: rgba(255, 94, 126, 0.18);
      color: #FF94A8;
      font-family: var(--font-display, 'Fredoka', system-ui, sans-serif);
      font-size: 0.76rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .kz-trail-exit:hover {
      background: rgba(255, 94, 126, 0.32);
    }
    .kz-trail-stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 14px;
      background: rgba(6, 20, 40, 0.72);
    }
    .kz-trail-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 180px;
      flex: 1;
    }
    .kz-trail-tagline {
      font-size: 0.78rem;
      color: #9FB7DA;
    }
    .kz-trail-current {
      font-family: var(--font-display, 'Fredoka', system-ui, sans-serif);
      font-size: 0.95rem;
      font-weight: 700;
      color: #F1F8FF;
    }
    .kz-trail-date {
      color: var(--trail-c, #4DC7EB);
      margin-right: 6px;
    }
    .kz-trail-dots {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .kz-trail-dot {
      width: 11px;
      height: 11px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: rgba(241, 248, 255, 0.22);
      cursor: pointer;
      transition: transform 150ms ease, background 150ms ease;
    }
    .kz-trail-dot:hover {
      transform: scale(1.25);
      background: rgba(241, 248, 255, 0.55);
    }
    .kz-trail-dot.is-active {
      transform: scale(1.35);
      background: var(--trail-c, #4DC7EB);
      box-shadow: 0 0 8px var(--trail-c, #4DC7EB);
    }
    .kz-trail-nav {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .kz-trail-nav-btn {
      border: none;
      border-radius: 12px;
      padding: 6px 12px;
      background: rgba(77, 199, 235, 0.16);
      color: #F1F8FF;
      font-family: var(--font-display, 'Fredoka', system-ui, sans-serif);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 150ms ease;
    }
    .kz-trail-nav-btn:hover:not(:disabled) {
      background: rgba(77, 199, 235, 0.32);
    }
    .kz-trail-nav-btn:disabled {
      opacity: 0.38;
      cursor: not-allowed;
    }
    @media (prefers-reduced-motion: reduce) {
      .kz-trail-pill,
      .kz-trail-dot,
      .kz-trail-nav-btn,
      .kz-trail-exit {
        transition: none;
      }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Returns all curated Story Trail definitions.
 */
export function getStoryTrails() {
  return STORY_TRAILS;
}

/**
 * Resolves a trail's eventIds against allEvents in chronological trail order.
 */
export function getTrailEvents(trailId, allEvents = []) {
  const trail = STORY_TRAILS.find((t) => t.id === trailId) || null;
  if (!trail) return { trail: null, events: [] };
  const byId = new Map(allEvents.map((e) => [e.id, e]));
  const events = trail.eventIds.map((id) => byId.get(id)).filter(Boolean);
  return { trail, events };
}

/**
 * Renders the Story Trails selector bar and (when active) guided stepper into `container`.
 */
export function renderStoryTrailsBar(container, {
  allEvents = [],
  activeTrailId = null,
  activeStepIndex = 0,
  onSelectTrail,
  onClearTrail,
  onSelectStep,
  audio
} = {}) {
  if (!container) return;
  injectStoryTrailsStyles();

  const { trail: activeTrail, events: trailEvents } = activeTrailId
    ? getTrailEvents(activeTrailId, allEvents)
    : { trail: null, events: [] };

  const safeIdx = trailEvents.length
    ? Math.max(0, Math.min(activeStepIndex, trailEvents.length - 1))
    : 0;
  const currentEvent = trailEvents[safeIdx] || null;

  const pillsHTML = STORY_TRAILS.map((t) => {
    const isActive = t.id === activeTrailId;
    return `
      <button
        type="button"
        class="kz-trail-pill ${isActive ? 'is-active' : ''}"
        data-trail-id="${t.id}"
        style="--trail-c:${t.color};--trail-a:${t.accent}"
        aria-pressed="${isActive}"
        title="${t.tagline}"
      >
        <span>${t.icon}</span>
        <span>${t.name}</span>
      </button>
    `;
  }).join('');

  const stepperHTML = activeTrail && currentEvent ? `
    <div class="kz-trail-stepper" style="--trail-c:${activeTrail.color}">
      <div class="kz-trail-info">
        <span class="kz-trail-tagline">${activeTrail.title} (${safeIdx + 1}/${trailEvents.length}) &mdash; ${activeTrail.tagline}</span>
        <span class="kz-trail-current">
          <span class="kz-trail-date">${currentEvent.date}</span>${currentEvent.title}
        </span>
      </div>
      <div class="kz-trail-dots" role="tablist" aria-label="${activeTrail.title} stops">
        ${trailEvents.map((ev, idx) => `
          <button
            type="button"
            class="kz-trail-dot ${idx === safeIdx ? 'is-active' : ''}"
            data-step-idx="${idx}"
            title="${ev.date}: ${ev.title}"
            aria-label="Stop ${idx + 1}: ${ev.title}"
          ></button>
        `).join('')}
      </div>
      <div class="kz-trail-nav">
        <button type="button" class="kz-trail-nav-btn" data-trail-nav="prev" ${safeIdx === 0 ? 'disabled' : ''}>&larr; Prev</button>
        <button type="button" class="kz-trail-nav-btn" data-trail-nav="next" ${safeIdx >= trailEvents.length - 1 ? 'disabled' : ''}>Next &rarr;</button>
      </div>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="kz-trails-wrap">
      <div class="kz-trails-header">
        <span class="kz-trails-label">&#129517; Story Trails</span>
        <div class="kz-trails-pills">
          ${pillsHTML}
          ${activeTrail ? '<button type="button" class="kz-trail-exit">Exit Trail &times;</button>' : ''}
        </div>
      </div>
      ${stepperHTML}
    </div>
  `;

  container.querySelectorAll('.kz-trail-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (audio) audio.playClick();
      const id = btn.dataset.trailId;
      if (id === activeTrailId) {
        if (onClearTrail) onClearTrail();
      } else if (onSelectTrail) {
        onSelectTrail(id);
      }
    });
  });

  const exitBtn = container.querySelector('.kz-trail-exit');
  if (exitBtn) {
    exitBtn.addEventListener('click', () => {
      if (audio) audio.playClick();
      if (onClearTrail) onClearTrail();
    });
  }

  container.querySelectorAll('.kz-trail-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      if (audio) audio.playClick();
      const idx = Number(dot.dataset.stepIdx);
      if (onSelectStep) onSelectStep(idx, trailEvents[idx]);
    });
  });

  const prevBtn = container.querySelector('[data-trail-nav="prev"]');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (safeIdx > 0 && onSelectStep) {
        if (audio) audio.playClick();
        onSelectStep(safeIdx - 1, trailEvents[safeIdx - 1]);
      }
    });
  }

  const nextBtn = container.querySelector('[data-trail-nav="next"]');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (safeIdx < trailEvents.length - 1 && onSelectStep) {
        if (audio) audio.playClick();
        onSelectStep(safeIdx + 1, trailEvents[safeIdx + 1]);
      }
    });
  }
}

/**
 * Stateful Story Trails controller for easy integration into the main timeline.
 */
export function createStoryTrailsController({
  barEl,
  allEvents = [],
  onJumpToEvent,
  onTrailChange,
  audio
} = {}) {
  let activeTrailId = null;
  let activeStepIndex = 0;

  const getActiveEvents = () => (activeTrailId ? getTrailEvents(activeTrailId, allEvents).events : []);

  const notifyChange = () => {
    if (!onTrailChange) return;
    const { trail, events } = activeTrailId
      ? getTrailEvents(activeTrailId, allEvents)
      : { trail: null, events: [] };
    onTrailChange({
      trail,
      events,
      activeStepIndex,
      activeEventIds: new Set(events.map((e) => e.id))
    });
  };

  const goToStep = (idx) => {
    const events = getActiveEvents();
    if (!events.length) return;
    activeStepIndex = Math.max(0, Math.min(idx, events.length - 1));
    render();
    notifyChange();
    const target = events[activeStepIndex];
    if (target && onJumpToEvent) onJumpToEvent(target.id, target);
  };

  const openTrail = (trailId) => {
    const { trail, events } = getTrailEvents(trailId, allEvents);
    if (!trail || !events.length) return;
    activeTrailId = trail.id;
    activeStepIndex = 0;
    render();
    notifyChange();
    if (onJumpToEvent) onJumpToEvent(events[0].id, events[0]);
  };

  const clearTrail = () => {
    activeTrailId = null;
    activeStepIndex = 0;
    render();
    notifyChange();
  };

  function render() {
    if (!barEl) return;
    renderStoryTrailsBar(barEl, {
      allEvents,
      activeTrailId,
      activeStepIndex,
      onSelectTrail: openTrail,
      onClearTrail: clearTrail,
      onSelectStep: goToStep,
      audio
    });
  }

  render();

  return {
    openTrail,
    clearTrail,
    nextStep: () => goToStep(activeStepIndex + 1),
    prevStep: () => goToStep(activeStepIndex - 1),
    getActiveTrail: () => STORY_TRAILS.find((t) => t.id === activeTrailId) || null,
    getActiveEventIds: () => new Set(getActiveEvents().map((e) => e.id)),
    render
  };
}
