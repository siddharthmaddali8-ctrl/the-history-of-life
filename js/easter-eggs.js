// 108 Hidden Interactive Kurzgesagt Easter Eggs — One Unique Secret in EVERY Diorama!
import { EGGS_PART_1 } from './data/eggs-1.js';
import { EGGS_PART_2 } from './data/eggs-2.js';
import { EGGS_PART_3 } from './data/eggs-3.js';
import { renderEggIconSVG } from './scenes/egg-icons.js';

export const EASTER_EGGS = [...EGGS_PART_1, ...EGGS_PART_2, ...EGGS_PART_3];
export const EGGS_BY_EVENT_ID = new Map(EASTER_EGGS.map((egg) => [egg.eventId, egg]));

export function renderDioramaEasterEgg(eventId) {
  const egg = EGGS_BY_EVENT_ID.get(eventId);
  if (!egg) return '';
  return `
    <g
      class="kz-easter-egg"
      data-egg-id="${egg.id}"
      transform="translate(${egg.x}, ${egg.y})"
      role="button"
      tabindex="0"
      aria-label="Hidden Easter Egg! Click to discover a secret"
    >
      <g class="kz-egg-glint">
        <!-- Invisible generous hit target so tiny eggs are effortless to click -->
        <circle cx="0" cy="0" r="19" fill="transparent"/>
        <circle class="kz-egg-halo" cx="0" cy="0" r="12.5" fill="${egg.color}" opacity="0.16"/>
        ${renderEggIconSVG(egg.icon, egg.color)}
        <circle class="kz-twinkle" cx="8.5" cy="-8.5" r="2.1" fill="#FFFFFF" opacity="0.85"/>
      </g>
    </g>
  `;
}

export function renderEggBadgeSVG(egg) {
  return `
    <svg viewBox="-18 -18 36 36" class="egg-badge-svg" aria-hidden="true">
      <circle cx="0" cy="0" r="15" fill="${egg.color}" opacity="0.18"/>
      ${renderEggIconSVG(egg.icon, egg.color)}
    </svg>
  `;
}
