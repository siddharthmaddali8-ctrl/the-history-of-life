import { PREHISTORY_EVENTS } from './events-prehistory.js';
import { ANCIENT_EVENTS } from './events-ancient.js';
import { MEDIEVAL_EVENTS } from './events-medieval.js';
import { EARLY_MODERN_EVENTS } from './events-earlymodern.js';
import { MODERN_EVENTS } from './events-modern.js?v=6';
import { ERAS } from './eras.js';
import { FUTURE_ERA } from '../future-era.js?v=1';
import { COSMIC_ERAS, DEEP_FUTURE_ERA } from '../cosmic-atlas-data.js?v=1';

export const ALL_EVENTS = [
  ...PREHISTORY_EVENTS,
  ...ANCIENT_EVENTS,
  ...MEDIEVAL_EVENTS,
  ...EARLY_MODERN_EVENTS,
  ...MODERN_EVENTS
];

export const ERA_MAP = Object.fromEntries(
  [...ERAS, FUTURE_ERA, ...COSMIC_ERAS, DEEP_FUTURE_ERA].map((era) => [era.id, era])
);

export function getEraForEvent(event) {
  if (event && ERA_MAP[event.era]) return ERA_MAP[event.era];
  return ERAS[0];
}
