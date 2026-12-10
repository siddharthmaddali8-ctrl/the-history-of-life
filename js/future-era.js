// The Unwritten Future (2030 – 10,000 CE)
// 5 speculative Kurzgesagt milestones extending The History of Life beyond the present.
import { renderFutureEventSVG } from './scenes/future.js?v=1';

export const FUTURE_ERA = {
  id: 'unwritten-future',
  name: 'The Unwritten Future',
  shortName: 'Future',
  range: '2030 – 10,000 CE',
  color: '#A855F7',
  accent: '#00F5D4',
  bgTint: 'rgba(168, 85, 247, 0.16)',
  isSpeculative: true,
  description: 'From fusion power and orbital ecosystems to Dyson swarms and interstellar seedships—what humanity might build next.'
};

export const FUTURE_SKY_PALETTE = {
  top: '#090D2E',
  mid: '#17124A',
  bot: '#06091F'
};

export const FUTURE_EVENTS = [
  {
    id: 111,
    date: '2035 CE',
    title: 'Commercial Fusion & Solar Supergrids',
    era: 'unwritten-future',
    location: 'Global & Orbit',
    scene: 'fusion',
    palette: ['#00F5D4', '#FFC857', '#A855F7'],
    isSpeculative: true,
    horizonTag: 'Near Horizon',
    brief: 'Compact magnetic fusion reactors and continent-spanning clean grids unlock abundant zero-carbon energy.',
    details: {
      whatHappened: 'High-temperature superconducting magnets shrink tokamak reactors to city-block scale, delivering net-positive fusion power alongside orbital and desert solar supergrids.',
      whyItMatters: 'Abundant, clean, baseload electricity makes seawater desalination, green hydrogen, and direct carbon capture cheap enough to transform global living standards.',
      keyFacts: [
        'One kilogram of fusion fuel releases roughly 10 million times more energy than a kilogram of coal.',
        'Fusion reactions produce zero greenhouse gases and no long-lived high-level nuclear waste.',
        'Ultra-high-voltage DC supergrids link sunny deserts with distant cities across time zones.'
      ],
      kurzgesagtNote: 'For 1.5 million years we burned things to stay warm. Now we bottle miniature stars.'
    }
  },
  {
    id: 112,
    date: '2045 CE',
    title: 'Permanent Lunar & Martian Habitats',
    era: 'unwritten-future',
    location: 'The Moon & Mars',
    scene: 'mars-colony',
    palette: ['#FF8F4A', '#4DC7EB', '#FFC857'],
    isSpeculative: true,
    horizonTag: 'Multi-Planetary',
    brief: 'Pressurized geodesic biodomes and closed-loop hydroponics turn humanity into a two-world species.',
    details: {
      whatHappened: 'Reusable heavy-lift rockets and in-situ water-ice mining allow researchers and settlers to build radiation-shielded lava-tube and geodesic habitats on the Moon and Mars.',
      whyItMatters: 'Life from Earth gains a permanent off-world backup, while closed-loop recycling teaches us how to sustain ecosystems with near-zero waste.',
      keyFacts: [
        'Lunar south-pole craters hold millions of tons of water ice for drinking, oxygen, and rocket fuel.',
        'Martian greenhouses grow Spirulina, potatoes, and leafy greens under LED-tuned sunlight.',
        '3D-printed regolith domes shield crews from cosmic radiation and micrometeorites.'
      ],
      kurzgesagtNote: 'Every species in Earth’s 4-billion-year history lived on one fragile rock—until now.'
    }
  },
  {
    id: 113,
    date: '2075 CE',
    title: 'Global Biosphere Rewilding & Drawdown',
    era: 'unwritten-future',
    location: 'Planet Earth',
    scene: 'rewilding',
    palette: ['#5FC47A', '#4DC7EB', '#FFC857'],
    isSpeculative: true,
    horizonTag: 'Planetary Healing',
    brief: 'Precision agriculture, ocean sanctuaries, and carbon-drawdown fleets restore half of Earth’s wild ecosystems.',
    details: {
      whatHappened: 'Vertical farming and cellular agriculture free up vast tracts of pasture and farmland, allowing rainforests, kelp forests, wetlands, and wildlife corridors to rebound worldwide.',
      whyItMatters: 'Stabilizing Earth’s climate and halting the sixth mass extinction preserves millions of irreplaceable evolutionary lineages.',
      keyFacts: [
        'Restoring coastal mangroves and kelp forests sequesters carbon up to 10x faster than land forests.',
        'Autonomous ocean drones monitor coral reefs and guard marine sanctuaries from illegal fishing.',
        'Clean energy powers gigaton-scale mineral weathering to pull legacy CO₂ back into stone.'
      ],
      kurzgesagtNote: 'The Anthropocene doesn’t have to be an ending—it can be the century Earth’s gardeners woke up.'
    }
  },
  {
    id: 114,
    date: '2200 CE',
    title: 'Dyson Swarm & Interstellar Laser Probes',
    era: 'unwritten-future',
    location: 'Inner Solar System',
    scene: 'dyson-swarm',
    palette: ['#FFC857', '#4DC7EB', '#A855F7'],
    isSpeculative: true,
    horizonTag: 'Type II Dawn',
    brief: 'Self-replicating Mercury-mined solar collectors harvest a fraction of the Sun’s power to launch starships.',
    details: {
      whatHappened: 'Automated factories on Mercury launch millions of lightweight solar-reflector satellites into solar orbit—forming an expanding Dyson Swarm that powers planetary-scale laser arrays.',
      whyItMatters: 'Beamed light accelerates wafer-thin lightsail probes to 20% the speed of light, reaching Proxima Centauri in two decades instead of 70,000 years.',
      keyFacts: [
        'Even capturing 0.01% of the Sun’s output provides millions of times more energy than 21st-century civilization.',
        'A Dyson Swarm is not a rigid solid shell—it is a shimmering cloud of independent orbital collectors.',
        'Laser-propelled probes beam back close-up images of exoplanet atmospheres.'
      ],
      kurzgesagtNote: 'Our Sun radiates enough energy every second to power human civilization for half a million years—why let it all drift into the void?'
    }
  },
  {
    id: 115,
    date: '10,000 CE',
    title: 'Post-Biological Mind & Cosmic Seedships',
    era: 'unwritten-future',
    location: 'Orion Arm, Milky Way',
    scene: 'cosmic-seedship',
    palette: ['#00F5D4', '#A855F7', '#F15BB5'],
    isSpeculative: true,
    horizonTag: 'Deep Future',
    brief: 'Biological and synthetic minds co-evolve, sending resilient seedships to awaken life across quiet star systems.',
    details: {
      whatHappened: 'Across millennia, human descendants adapt to zero-gravity habitats, cybernetic longevity, and vast interplanetary networks—dispatching autonomous ark seedships carrying Earth’s genetic library to habitable exoplanets.',
      whyItMatters: 'Intelligence becomes a cosmic steward, carrying curiosity, art, and biodiversity across the Milky Way.',
      keyFacts: [
        'Even at 5% of light speed, seedships could cross a significant fraction of the Milky Way in geological time.',
        'Cryo-preserved DNA libraries and AI caretakers allow life to sprout only on sterile, lifeless worlds.',
        'Every future starfarer still shares the same 1.5-million-year spark that began around a campfire.'
      ],
      kurzgesagtNote: 'We are the universe’s way of remembering its own story—and maybe, one day, writing the next chapter among the stars.'
    }
  }
];

function injectFutureStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-future-era-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-future-era-styles';
  style.textContent = `
    .kz-future-section {
      position: relative;
      margin: 24px auto;
      padding: 24px;
      border-radius: 24px;
      background: linear-gradient(145deg, rgba(16, 21, 58, 0.92), rgba(9, 13, 46, 0.96));
      box-shadow: 0 20px 50px rgba(4, 8, 24, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
      overflow: hidden;
    }
    .kz-future-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 18px;
    }
    .kz-future-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 5px 12px;
      border-radius: 999px;
      background: rgba(168, 85, 247, 0.2);
      color: #00F5D4;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .kz-future-title {
      margin: 6px 0 4px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.45rem;
      color: #fff7dc;
    }
    .kz-future-desc {
      margin: 0;
      color: #c0d2f2;
      font-size: 0.94rem;
      max-width: 68ch;
    }
    .kz-future-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 14px;
    }
    .kz-future-card {
      appearance: none;
      border: 0;
      text-align: left;
      cursor: pointer;
      padding: 12px;
      border-radius: 18px;
      background: rgba(6, 20, 40, 0.72);
      color: inherit;
      display: flex;
      flex-direction: column;
      gap: 10px;
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease;
    }
    .kz-future-card:hover,
    .kz-future-card:focus-visible {
      transform: translateY(-4px);
      background: rgba(24, 34, 78, 0.88);
      outline: none;
    }
    .kz-future-art {
      width: 100%;
      aspect-ratio: 340 / 240;
      border-radius: 12px;
      overflow: hidden;
      background: #090d2e;
    }
    .kz-future-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 0.78rem;
    }
    .kz-future-date {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-weight: 700;
      color: #00F5D4;
    }
    .kz-future-tag {
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(168, 85, 247, 0.22);
      color: #e9d5ff;
      font-size: 0.7rem;
      font-weight: 700;
    }
    .kz-future-card-title {
      margin: 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1rem;
      line-height: 1.25;
      color: #f1f8ff;
    }
    .kz-future-card-brief {
      margin: 0;
      font-size: 0.82rem;
      line-height: 1.4;
      color: #a9bee4;
    }
    @media (prefers-reduced-motion: reduce) {
      .kz-future-card { transition: none; }
      .kz-future-card:hover { transform: none; }
    }
  `;
  document.head.appendChild(style);
}

/**
 * Returns the Future Era descriptor, 5 speculative milestones, and sky palette.
 */
export function getFutureEraData() {
  return {
    era: FUTURE_ERA,
    events: FUTURE_EVENTS,
    skyPalette: FUTURE_SKY_PALETTE
  };
}

/**
 * Renders the interactive "The Unwritten Future" showcase into a container element.
 */
export function renderFutureEraBanner(container, { onSelectEvent, audio } = {}) {
  if (!container) return null;
  injectFutureStyles();

  const cardsHtml = FUTURE_EVENTS.map((ev) => `
    <button type="button" class="kz-future-card" data-future-id="${ev.id}">
      <div class="kz-future-art">${renderFutureEventSVG(ev, 'panorama')}</div>
      <div class="kz-future-meta">
        <span class="kz-future-date">${ev.date}</span>
        <span class="kz-future-tag">${ev.horizonTag}</span>
      </div>
      <h3 class="kz-future-card-title">${ev.title}</h3>
      <p class="kz-future-card-brief">${ev.brief}</p>
    </button>
  `).join('');

  container.innerHTML = `
    <section class="kz-future-section" aria-label="The Unwritten Future">
      <div class="kz-future-header">
        <div>
          <span class="kz-future-badge">Speculative Horizon • ${FUTURE_ERA.range}</span>
          <h2 class="kz-future-title">${FUTURE_ERA.name}</h2>
          <p class="kz-future-desc">${FUTURE_ERA.description}</p>
        </div>
      </div>
      <div class="kz-future-grid">${cardsHtml}</div>
    </section>
  `;

  container.querySelectorAll('[data-future-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.getAttribute('data-future-id'));
      const ev = FUTURE_EVENTS.find((item) => item.id === id);
      if (audio?.playClick) audio.playClick();
      if (ev && typeof onSelectEvent === 'function') {
        onSelectEvent(ev);
      }
    });
  });

  return container;
}

/**
 * Creates a reusable controller for mounting or opening "The Unwritten Future" section.
 */
export function createFutureEraSection({ container, onSelectEvent, audio } = {}) {
  let mountedEl = container || null;

  function mount(targetEl = mountedEl) {
    if (!targetEl) return null;
    mountedEl = targetEl;
    return renderFutureEraBanner(mountedEl, { onSelectEvent, audio });
  }

  if (mountedEl) mount(mountedEl);

  return {
    mount,
    getEvents: () => FUTURE_EVENTS,
    getEra: () => FUTURE_ERA,
    getSkyPalette: () => FUTURE_SKY_PALETTE
  };
}
