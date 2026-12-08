// 108 Hidden Interactive Kurzgesagt Easter Eggs — One Unique Secret in EVERY Diorama!
import { EGGS_PART_1 } from './data/eggs-1.js';
import { EGGS_PART_2 } from './data/eggs-2.js';
import { EGGS_PART_3 } from './data/eggs-3.js?v=6';
import { renderEggIconSVG } from './scenes/egg-icons.js?v=6';
import { signedJitter } from './scenes/helpers.js?v=6';

export const EASTER_EGGS = [...EGGS_PART_1, ...EGGS_PART_2, ...EGGS_PART_3];
export const EGGS_BY_EVENT_ID = new Map(EASTER_EGGS.map((egg) => [egg.eventId, egg]));

export function renderDioramaEasterEgg(eventId) {
  const egg = EGGS_BY_EVENT_ID.get(eventId);
  if (!egg) return '';
  // Subtle organic hand-placed tilt, scale & oval halo so no two Easter eggs look mechanically stamped
  const rot = signedJitter(eventId * 13 + 5, 11.5);
  const sc = +(1 + signedJitter(eventId * 19 + 3, 0.08)).toFixed(3);
  const hRx = +(12.5 + signedJitter(eventId * 23, 1.8)).toFixed(1);
  const hRy = +(11.8 + signedJitter(eventId * 29, 1.8)).toFixed(1);
  const spX = +(7.5 + signedJitter(eventId * 31, 3.2)).toFixed(1);
  const spY = +(-8.0 + signedJitter(eventId * 37, 2.8)).toFixed(1);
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
        <ellipse class="kz-egg-halo" cx="0" cy="0" rx="${hRx}" ry="${hRy}" fill="${egg.color}" opacity="0.16" transform="rotate(${(rot * 0.6).toFixed(1)})"/>
        <g transform="rotate(${rot}) scale(${sc})">
          ${renderEggIconSVG(egg.icon, egg.color)}
        </g>
        <circle class="kz-twinkle" cx="${spX}" cy="${spY}" r="2.1" fill="#FFFFFF" opacity="0.85"/>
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
