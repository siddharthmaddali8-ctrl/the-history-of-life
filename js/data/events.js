import { PREHISTORY_EVENTS } from './events-prehistory.js';
import { ANCIENT_EVENTS } from './events-ancient.js';
import { MEDIEVAL_EVENTS } from './events-medieval.js';
import { EARLY_MODERN_EVENTS } from './events-earlymodern.js';
import { MODERN_EVENTS } from './events-modern.js?v=6';
import { ERAS } from './eras.js';

export const ALL_EVENTS = [
  ...PREHISTORY_EVENTS,
  ...ANCIENT_EVENTS,
  ...MEDIEVAL_EVENTS,
  ...EARLY_MODERN_EVENTS,
  ...MODERN_EVENTS
];

export const ERA_MAP = Object.fromEntries(ERAS.map((era) => [era.id, era]));

export function getEraForEvent(event) {
  return ERA_MAP[event.era] || ERAS[0];
}
