// 108 Hidden Interactive Kurzgesagt Easter Eggs — One Unique Secret in EVERY Diorama!
import { EGGS_PART_1 } from './data/eggs-1.js';
import { EGGS_PART_2 } from './data/eggs-2.js';
import { EGGS_PART_3 } from './data/eggs-3.js';

export const EASTER_EGGS = [...EGGS_PART_1, ...EGGS_PART_2, ...EGGS_PART_3];
export const EGGS_BY_EVENT_ID = new Map(EASTER_EGGS.map((egg) => [egg.eventId, egg]));

// Softly curved flat-vector SVG artwork for every Easter egg icon type
export function renderEggIconSVG(icon, color = '#FFB800') {
  switch (icon) {
    case 'marshmallow':
      return `<line x1="-11" y1="9" x2="7" y2="-4" stroke="#8C4227" stroke-width="2.6"/><rect x="3" y="-10" width="11" height="9.5" rx="4.5" fill="#FFF8E7" transform="rotate(-30 8 -5)"/><path d="M5 -8 Q9 -11 12 -7" stroke="#D97706" stroke-width="1.8" fill="none"/>`;
    case 'cave-duck':
    case 'caesar-duck':
    case 'rubber-duck':
      return `<circle cx="0" cy="1" r="7.5" fill="${icon === 'cave-duck' ? '#FF6B2B' : '#FFE066'}"/><path d="M6 -0.5 Q12 1 6 3.5 Z" fill="#FF6B2B"/><circle cx="3" cy="-1.5" r="1.5" fill="#071021"/>${icon === 'caesar-duck' ? '<path d="M-5 -6 Q0 -10 5 -6" stroke="#00E07A" stroke-width="2.2" fill="none"/>' : ''}`;
    case 'cyber-duck':
      return `<circle cx="0" cy="1" r="8" fill="#FFC800"/><circle cx="0" cy="1" r="10.2" fill="none" stroke="#00F5D4" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M7 -0.5 Q12.5 0.5 7 3.5 Z" fill="#FF6B2B"/><circle cx="3.5" cy="-1.5" r="1.6" fill="#00F5D4"/>`;
    case 'bone':
      return `<g transform="rotate(-18)"><rect x="-8" y="-3" width="16" height="6" rx="3" fill="#FFF8E7"/><circle cx="-8.5" cy="-3.2" r="3.2" fill="#FFF8E7"/><circle cx="-8.5" cy="3.2" r="3.2" fill="#FFF8E7"/><circle cx="8.5" cy="-3.2" r="3.2" fill="#FFF8E7"/><circle cx="8.5" cy="3.2" r="3.2" fill="#FFF8E7"/></g>`;
    case 'watch':
      return `<circle cx="0" cy="0" r="8.2" fill="#FFB800"/><circle cx="0" cy="0" r="5.8" fill="#0B1730"/><line x1="0" y1="0" x2="0" y2="-3.8" stroke="#00F5D4" stroke-width="1.6"/><line x1="0" y1="0" x2="3.2" y2="1.4" stroke="#FF4D79" stroke-width="1.5"/><circle cx="0" cy="-9.5" r="2" fill="#FFE066"/>`;
    case 'cat':
      return `<ellipse cx="0" cy="3" rx="8.5" ry="5.2" fill="#9B5CFF"/><circle cx="6.5" cy="-1" r="4.8" fill="#B57BFF"/><path d="M3.5 -5 Q5 -9.5 7.5 -5 Z" fill="#9B5CFF"/><path d="M7.5 -5 Q10.5 -9.5 10.5 -4 Z" fill="#9B5CFF"/><path d="M-8 4 Q-13 0 -9.5 -5" stroke="#C49BFF" stroke-width="2.2" fill="none"/>`;
    case 'square-wheel':
      return `<rect x="-7.5" y="-7.5" width="15" height="15" rx="3.5" fill="#B56E3E" stroke="#FFE066" stroke-width="1.6" transform="rotate(14)"/><circle cx="0" cy="0" r="2.6" fill="#5C2D1E"/>`;
    case 'no-aliens':
      return `<ellipse cx="0" cy="0" rx="9.5" ry="4.4" fill="#00F5D4"/><path d="M-5 -1 Q0 -8.5 5 -1 Z" fill="#B8EEFF"/><line x1="-7.5" y1="-6.5" x2="7.5" y2="6.5" stroke="#FF4D79" stroke-width="2.4"/>`;
    case 'black-hole':
    case 'galaxy':
      return `<circle cx="0" cy="0" r="9.5" fill="#9B5CFF" opacity="0.35"/><ellipse cx="0" cy="0" rx="10.5" ry="3.8" fill="none" stroke="#00F5D4" stroke-width="1.8" transform="rotate(-22)"/><circle cx="0" cy="0" r="4.6" fill="#040914" stroke="#F15BB5" stroke-width="1.4"/>`;
    case 'potion':
    case 'flask':
      return `<rect x="-2.8" y="-10" width="5.6" height="5" rx="2" fill="#FFE066"/><circle cx="0" cy="2" r="7.6" fill="${color}"/><circle cx="-2.4" cy="0" r="2.1" fill="#FFFFFF" opacity="0.7"/><circle cx="3" cy="-12.5" r="2" fill="#FF4D79"/>`;
    case 'monkey':
      return `<circle cx="-6.8" cy="-1.5" r="3.2" fill="#D98A4E"/><circle cx="6.8" cy="-1.5" r="3.2" fill="#D98A4E"/><circle cx="0" cy="0" r="7.5" fill="#B56E3E"/><ellipse cx="0" cy="2" rx="5.2" ry="3.8" fill="#F0C28A"/><circle cx="-2.2" cy="-1.4" r="1.2" fill="#071021"/><circle cx="2.2" cy="-1.4" r="1.2" fill="#071021"/>`;
    case 'llama':
      return `<ellipse cx="0" cy="4" rx="7.6" ry="4.8" fill="#FFF8E7"/><rect x="3" y="-7.5" width="4.8" height="11.5" rx="2.4" fill="#FFF8E7"/><circle cx="6.2" cy="-7.5" r="3.8" fill="#FFF8E7"/><ellipse cx="4.8" cy="-12.2" rx="1.4" ry="3" fill="#FFE066"/><ellipse cx="7.8" cy="-12.2" rx="1.4" ry="3" fill="#FFE066"/><circle cx="7.2" cy="-8" r="1.1" fill="#071021"/>`;
    case 'apple':
    case 'tomato':
      return `<circle cx="0" cy="2" r="7.4" fill="#FF3D5A"/><circle cx="-2.4" cy="-0.4" r="2.1" fill="#FF99B3" opacity="0.7"/><path d="M0 -5 Q3 -10.5 7 -8.5 Q4 -4 0 -5 Z" fill="#00E07A"/>`;
    case 'sheep':
    case 'cloud-zzz':
      return `<circle cx="-4" cy="2" r="5.2" fill="#FFFFFF"/><circle cx="3" cy="2" r="5.2" fill="#FFFFFF"/><circle cx="0" cy="-2" r="5.2" fill="#FFFFFF"/>${icon === 'sheep' ? '<circle cx="6.8" cy="0" r="3.6" fill="#1B2A4A"/><circle cx="7.8" cy="-0.8" r="1.1" fill="#FFFFFF"/>' : ''}`;
    case 'banana':
      return `<path d="M-8.5 5 C-3.5 9.5 7.5 4.5 9.5 -7.5 C4.5 -2 -3 2 -8.5 5 Z" fill="#FFE066"/><path d="M-6.5 4.8 C-2 7.5 5.5 3.8 7.5 -4.8" stroke="#FFB800" stroke-width="1.8" fill="none"/>`;
    case 'golf':
      return `<circle cx="0" cy="0" r="7.4" fill="#F4F8FF"/><circle cx="-2.4" cy="-2" r="1" fill="#9BB3DE"/><circle cx="2" cy="-2.4" r="1" fill="#9BB3DE"/><circle cx="0" cy="1.5" r="1" fill="#9BB3DE"/><circle cx="2.8" cy="2" r="1" fill="#9BB3DE"/>`;
    case 'heart':
      return `<path d="M0 7.5 C-9 1 -10 -7 -4 -8 C-1 -8.5 0 -5.5 0 -5.5 C0 -5.5 1 -8.5 4 -8 C10 -7 9 1 0 7.5 Z" fill="#FF3D68"/><circle cx="-3.2" cy="-3.6" r="1.6" fill="#FFB3C6" opacity="0.8"/>`;
    case 'medal':
    case 'coin':
      return `<circle cx="0" cy="1.5" r="7.4" fill="#FFB800"/><circle cx="0" cy="1.5" r="4.8" fill="#FFE066"/>${icon === 'medal' ? '<path d="M-4 -5.5 L-6.5 -11.5 L0 -8.5 L6.5 -11.5 L4 -5.5 Z" fill="#FF4D79"/>' : '<circle cx="0" cy="1.5" r="2" fill="#FFB800"/>'}`;
    case 'note':
      return `<circle cx="-3" cy="5" r="3.8" fill="${color}"/><line x1="0.5" y1="5" x2="0.5" y2="-8" stroke="${color}" stroke-width="2.4"/><path d="M0.5 -8 Q7 -9 7 -3" stroke="${color}" stroke-width="2.4" fill="none"/>`;
    case 'sprout':
    case 'herb':
    case 'wheat-gold':
      return `<path d="M0 9 Q-1 0 0 -7" stroke="#00E07A" stroke-width="2.4" fill="none"/><path d="M0 0 C-8 -2 -10 -9 -2 -8 C1 -7 1 -2 0 0 Z" fill="#7CFF6B"/><path d="M0 -3 C8 -5 10 -12 2 -11 C-1 -10 -1 -5 0 -3 Z" fill="${color}"/>`;
    case 'bolt':
      return `<path d="M2 -10 L-6 1 L0 1 L-2 10 L6 -1 L0 -1 Z" fill="#FFE066" stroke="#FFB800" stroke-width="1.2"/>`;
    case 'dna':
      return `<path d="M-5 -9 C5 -5 -5 5 5 9" stroke="#00F5D4" stroke-width="2.2" fill="none"/><path d="M5 -9 C-5 -5 5 5 -5 9" stroke="#F15BB5" stroke-width="2.2" fill="none"/><line x1="-3.5" y1="-4" x2="3.5" y2="-4" stroke="#FFE066" stroke-width="1.6"/><line x1="-3.5" y1="4" x2="3.5" y2="4" stroke="#FFE066" stroke-width="1.6"/>`;
    case 'glasses':
      return `<circle cx="-5" cy="0" r="4.2" fill="rgba(184,238,255,0.28)" stroke="${color}" stroke-width="1.8"/><circle cx="5" cy="0" r="4.2" fill="rgba(184,238,255,0.28)" stroke="${color}" stroke-width="1.8"/><line x1="-0.8" y1="0" x2="0.8" y2="0" stroke="${color}" stroke-width="1.8"/>`;
    case 'planet':
    case 'atom':
    case 'ripple':
      return `<ellipse cx="0" cy="0" rx="10.5" ry="4" fill="none" stroke="${color}" stroke-width="1.8" transform="rotate(-18)"/><circle cx="0" cy="0" r="5" fill="${color}"/><circle cx="-1.6" cy="-1.6" r="1.6" fill="#FFFFFF" opacity="0.65"/>`;
    case 'bulb':
      return `<circle cx="0" cy="-2" r="6.8" fill="#FFE066"/><rect x="-3.2" y="4.5" width="6.4" height="4" rx="2" fill="#9BB3DE"/><circle cx="-2" cy="-4" r="2" fill="#FFFFFF" opacity="0.75"/>`;
    case 'microbe':
    case 'petri':
      return `<circle cx="0" cy="0" r="8" fill="rgba(124,255,107,0.22)" stroke="#7CFF6B" stroke-width="1.6"/><ellipse cx="-1" cy="0" rx="4.2" ry="2.6" fill="#00E07A" transform="rotate(-20)"/><circle cx="3" cy="-2" r="1.4" fill="#FFE066"/>`;
    case 'record':
    case 'gear':
      return `<circle cx="0" cy="0" r="8.2" fill="${color}"/><circle cx="0" cy="0" r="5" fill="none" stroke="#071021" stroke-width="1.2" opacity="0.4"/><circle cx="0" cy="0" r="2.2" fill="#071021"/>`;
    case 'hex-gold':
      return `<rect x="-6.5" y="-6.5" width="13" height="13" rx="4" fill="#FFB800" transform="rotate(45)"/><circle cx="-1.5" cy="-1.5" r="2.4" fill="#FFF3B0" opacity="0.8"/>`;
    case 'chip':
    case 'mini-phone':
    case 'tablet':
    case 'type-block':
    case 'card':
    case 'punchcard':
    case 'sticker':
      return `<rect x="-7" y="-8.5" width="14" height="17" rx="4" fill="#182C54" stroke="${color}" stroke-width="1.8"/><rect x="-4" y="-4.5" width="8" height="4" rx="1.8" fill="${color}"/><line x1="-3.5" y1="3" x2="3.5" y2="3" stroke="#FFF8E7" stroke-width="1.8"/>`;
    case 'scroll':
    case 'letter':
    case 'ticket':
      return `<rect x="-8.5" y="-5.5" width="17" height="11" rx="3.5" fill="#FFF3D1" stroke="${color}" stroke-width="1.6"/><path d="M-5 -2 L0 2 L5 -2" stroke="${color}" stroke-width="1.6" fill="none"/>`;
    default:
      // Glowing Kurzgesagt Mystery Star-Orb with custom accent color
      return `
        <circle cx="0" cy="0" r="7.5" fill="${color}"/>
        <circle cx="-2.2" cy="-2.2" r="2.6" fill="#FFFFFF" opacity="0.7"/>
        <path d="M0 -10.5 Q0 -6 4.5 -6 Q0 -6 0 -1.5 Q0 -6 -4.5 -6 Q0 -6 0 -10.5 Z" fill="#FFF8E7" opacity="0.9"/>
      `;
  }
}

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
