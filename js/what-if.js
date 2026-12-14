// "What If?" Butterfly-Effect Timeline Simulator
// Lets users erase any milestone to see which downstream events collapse and how the
// modern world changes — with live magenta fracture highlighting on the panorama.

const CURATED_WHAT_IFS = {
  1: {
    headline: 'Without Control of Fire, humans never cook food or leave the tropics.',
    dominoes: [
      'No cooked calories -> human brains stay smaller and foraging takes all day.',
      'No bronze smelting, no pottery kilns, no steam engines, and no rockets.',
      'Today: small nomadic bands still gather raw tubers along warm equatorial rivers.'
    ],
    impactedIds: [9, 14, 18, 20, 69, 74, 96, 108]
  },
  10: {
    headline: 'Without Agriculture, cities, empires, and 8 billion people never materialize.',
    dominoes: [
      'Humanity stays a sparse global population of ~5-10 million hunter-gatherers.',
      'No grain surpluses -> no writing, no taxes, no standing armies, and no pyramids.',
      'Today: Earth is a lush megafauna wilderness with zero skyscrapers or smartphones.'
    ],
    impactedIds: [15, 22, 24, 37, 42, 60, 69, 100]
  },
  22: {
    headline: 'Without Writing, every generation forgets what the last one discovered.',
    dominoes: [
      'Law codes, astronomy records, and engineering formulas vanish whenever elders pass.',
      'No printing press, no scientific journals, and no programming languages.',
      'Today: civilization plateaus at oral-tradition bronze kingdoms.'
    ],
    impactedIds: [28, 33, 42, 60, 65, 92, 100, 108]
  },
  60: {
    headline: 'Without the Printing Press, knowledge stays locked inside royal monasteries.',
    dominoes: [
      'Books cost as much as a house; literacy remains below 5% across Eurasia.',
      'The Scientific Revolution, vaccines, and democratic constitutions stall by centuries.',
      'Today: you would be reading this timeline on a hand-copied vellum scroll by candlelight.'
    ],
    impactedIds: [63, 65, 66, 70, 75, 92, 100, 102]
  },
  69: {
    headline: 'Without the Steam Engine, muscle, wind, and rivers still power the entire planet.',
    dominoes: [
      'No railways, no factories, no electrical power grids, and no transcontinental trade.',
      'Global CO2 stays pre-industrial, while travel from London to New York still takes 6 weeks by sail.',
      'Today: a quiet, agrarian world of sailing clippers and watermills.'
    ],
    impactedIds: [74, 77, 79, 86, 92, 96, 100, 106]
  },
  90: {
    headline: 'Without Penicillin, a routine paper cut or tooth infection stays life-threatening.',
    dominoes: [
      'Surgery, childbirth, and cancer chemotherapy remain far deadlier worldwide.',
      'Average global life expectancy hovers around 45-50 instead of 73+.',
      'Today: every scratch is treated like an emergency and hospitals are built like sanatoriums.'
    ],
    impactedIds: [95, 103, 105, 107]
  },
  92: {
    headline: 'Without Transistors & Computing, the digital age never switches on.',
    dominoes: [
      'No personal computers, no GPS satellites, no internet, and no AI.',
      'Apollo 11 cannot compute lunar guidance in real time; spaceflight stays unmanned and short-range.',
      'Today: giant mechanical libraries, analog radio, and paper maps rule daily life.'
    ],
    impactedIds: [96, 99, 100, 102, 104, 108]
  },
  100: {
    headline: 'Without the Internet, humanity remains connected only by phone lines and TV.',
    dominoes: [
      'No instant global collaboration, no open-source science, no remote work, and no smartphones.',
      'Finding a single fact means driving to a library and flipping through a card catalog.',
      'Today: you are reading an encyclopedia volume instead of scrolling this interactive panorama.'
    ],
    impactedIds: [102, 104, 106, 108]
  }
};

function injectWhatIfStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-whatif-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-whatif-styles';
  style.textContent = `
    .kz-whatif-drawer {
      margin: 14px 0 4px;
      padding: 14px 16px;
      border-radius: 16px;
      background: linear-gradient(155deg, rgba(64, 14, 58, 0.88), rgba(22, 10, 44, 0.94));
      border: 1.5px solid rgba(255, 94, 126, 0.48);
      box-shadow: inset 0 1px 0 rgba(255, 220, 235, 0.2), 0 12px 26px rgba(4, 8, 24, 0.45);
      color: #fff6df;
    }
    .kz-whatif-drawer[hidden] { display: none; }
    .kz-whatif-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
    }
    .kz-whatif-badge {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #ff8fb1;
    }
    .kz-whatif-headline {
      margin: 0 0 8px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.04rem;
      color: #fff7dc;
    }
    .kz-whatif-list {
      margin: 0 0 12px;
      padding-left: 18px;
      font-size: 0.88rem;
      color: #e6d4f8;
      display: grid;
      gap: 5px;
    }
    .kz-whatif-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }
    .kz-whatif-sim-btn {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 8px 14px;
      border-radius: 999px;
      background: linear-gradient(135deg, #ff5e7e, #ff8f4a);
      color: #16092e;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.84rem;
      font-weight: 700;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 6px 16px rgba(255, 94, 126, 0.35);
      transition: transform 0.16s ease;
    }
    .kz-whatif-sim-btn:hover { transform: translateY(-1px); }
    .kz-whatif-banner {
      position: fixed;
      top: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1050;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(72, 12, 58, 0.96), rgba(26, 10, 48, 0.96));
      border: 1.5px solid rgba(255, 94, 126, 0.65);
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55);
      color: #fff7dc;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.86rem;
      max-width: calc(100vw - 24px);
    }
    .kz-whatif-banner[hidden] { display: none; }
    .kz-whatif-restore {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 6px 12px;
      border-radius: 999px;
      background: #4dc7eb;
      color: #08182e;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-weight: 700;
      font-size: 0.8rem;
      white-space: nowrap;
    }
    .pano-node.is-whatif-erased .pano-pin {
      border-color: #ff5e7e !important;
      box-shadow: 0 0 0 2px rgba(255, 94, 126, 0.65), 0 18px 34px rgba(0, 0, 0, 0.6) !important;
    }
    .pano-node.is-whatif-erased .pano-art {
      filter: hue-rotate(-35deg) saturate(1.35) drop-shadow(0 0 14px rgba(255, 94, 126, 0.6));
    }
    .pano-node.is-whatif-collapsed {
      opacity: 0.28;
      filter: grayscale(0.85) contrast(0.85);
      transition: opacity 0.35s ease, filter 0.35s ease;
    }
  `;
  document.head.appendChild(style);
}

export function createWhatIfSimulator({
  allEvents = [],
  timelineRoot = null,
  getCausalConnections = null,
  onCloseModal = null,
  audio = null
} = {}) {
  injectWhatIfStyles();

  let activeErasedId = null;

  const banner = document.createElement('div');
  banner.className = 'kz-whatif-banner';
  banner.hidden = true;
  banner.innerHTML = `
    <span id="kz-whatif-banner-text"></span>
    <button type="button" class="kz-whatif-restore" id="kz-whatif-restore-btn">Restore Timeline</button>
  `;
  document.body.appendChild(banner);

  function buildScenario(ev) {
    const curated = CURATED_WHAT_IFS[ev.id];
    const causal = typeof getCausalConnections === 'function' ? getCausalConnections(ev, allEvents) : null;
    const downstreamFromCausal = (causal?.leadsTo || []).map((item) => item.id);
    const laterEvents = allEvents.filter((item) => item.id > ev.id);

    if (curated) {
      const merged = Array.from(new Set([...curated.impactedIds, ...downstreamFromCausal]));
      return {
        headline: curated.headline,
        dominoes: curated.dominoes,
        impactedIds: merged
      };
    }

    const fallbackImpacted = downstreamFromCausal.length
      ? downstreamFromCausal
      : laterEvents.slice(0, Math.min(8, Math.max(3, Math.floor(laterEvents.length * 0.25)))).map((e) => e.id);

    return {
      headline: `Without "${ev.title}" (${ev.date}), history bends onto a slower branch.`,
      dominoes: [
        `${fallbackImpacted.length} downstream breakthroughs lose a key stepping stone.`,
        `Regions around ${ev.location || 'the globe'} innovate decades or centuries later.`,
        `Modern life still exists, but the tools and ideas shaped by ${ev.title} look unrecognizable.`
      ],
      impactedIds: fallbackImpacted
    };
  }

  function clearSimulation() {
    activeErasedId = null;
    banner.hidden = true;
    if (timelineRoot) {
      timelineRoot.querySelectorAll('.is-whatif-erased, .is-whatif-collapsed').forEach((n) => {
        n.classList.remove('is-whatif-erased', 'is-whatif-collapsed');
      });
    }
  }

  function runSimulation(ev) {
    clearSimulation();
    if (!ev || !timelineRoot) return;
    activeErasedId = ev.id;
    const scenario = buildScenario(ev);
    const impactedSet = new Set(scenario.impactedIds);

    // Also dim a wave of later milestones if this is a foundational early milestone
    if (ev.id <= 25) {
      allEvents.forEach((item) => {
        if (item.id > ev.id && item.id % 2 === 0) impactedSet.add(item.id);
      });
    }

    timelineRoot.querySelectorAll('.pano-node').forEach((node) => {
      const id = Number(node.dataset.eventId);
      if (id === ev.id) {
        node.classList.add('is-whatif-erased');
      } else if (impactedSet.has(id)) {
        node.classList.add('is-whatif-collapsed');
      }
    });

    const bannerText = banner.querySelector('#kz-whatif-banner-text');
    if (bannerText) {
      bannerText.textContent = `🦋 Alternate Timeline: "${ev.title}" erased — ${impactedSet.size} downstream milestones fractured`;
    }
    banner.hidden = false;
    if (audio?.playTimelineGlitch) audio.playTimelineGlitch();
    if (typeof onCloseModal === 'function') onCloseModal();

    const erasedNode = timelineRoot.querySelector(`.pano-node[data-event-id="${ev.id}"]`);
    if (erasedNode) {
      erasedNode.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  banner.querySelector('#kz-whatif-restore-btn').addEventListener('click', () => {
    clearSimulation();
    if (audio?.playClick) audio.playClick();
  });

  function renderDrawer(containerEl, ev) {
    if (!containerEl || !ev) return;
    const scenario = buildScenario(ev);
    containerEl.hidden = false;
    containerEl.innerHTML = `
      <div class="kz-whatif-head">
        <span class="kz-whatif-badge">🦋 Butterfly-Effect Simulator</span>
        <button type="button" class="kz-wm-btn" id="kz-whatif-close-inline">Hide</button>
      </div>
      <p class="kz-whatif-headline">${scenario.headline}</p>
      <ul class="kz-whatif-list">
        ${scenario.dominoes.map((line) => `<li>${line}</li>`).join('')}
      </ul>
      <div class="kz-whatif-actions">
        <button type="button" class="kz-whatif-sim-btn" id="kz-whatif-run-btn">Simulate Collapse on Panorama</button>
      </div>
    `;
    containerEl.querySelector('#kz-whatif-close-inline').addEventListener('click', () => {
      containerEl.hidden = true;
    });
    containerEl.querySelector('#kz-whatif-run-btn').addEventListener('click', () => {
      runSimulation(ev);
    });
  }

  return {
    renderDrawer,
    runSimulation,
    clearSimulation,
    isActive: () => activeErasedId !== null
  };
}
