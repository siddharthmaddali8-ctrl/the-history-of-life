// Event-Specific Bespoke Sky Callout Plaque Engine
// Gives every one of the 108 milestones a unique, diorama-matched plaque shape,
// material vibe, color aura, organic curvature, location badge, and miniature emblem!

function getPlaqueTheme(event) {
  const id = event.id;
  const s = event.scene || '';
  const t = (event.title || '').toLowerCase();

  if ([13, 14, 25, 39, 46, 61].includes(id) || s === 'fire' || s === 'tools' || s === 'cave-art') return 'stone';
  if ([15, 16, 20, 21, 22, 26, 30, 31, 47].includes(id) || s === 'pottery' || s === 'writing' || s === 'wheel') return 'clay';
  if ([12, 17, 19, 81, 88, 98].includes(id) || s === 'farming') return 'leaf';
  if ([23, 24, 27, 28, 29, 34, 35, 38, 57].includes(id) || s === 'pyramid') return 'gold';
  if ([37, 41, 45, 63].includes(id) || s === 'city' || s === 'culture') return 'marble';
  if ([33, 36, 42, 54, 71].includes(id) || s === 'scroll') return 'scroll';
  if ([11, 43, 50, 59, 62].includes(id) || s === 'ship' || s === 'compass') return 'wave';
  if ([40, 48, 51, 52, 53].includes(id) || s === 'temple') return 'arch';
  if ([18, 32, 49, 55, 56, 60, 69, 70, 72, 74, 75, 76, 77, 84, 86].includes(id) || s === 'steam' || s === 'printing' || s === 'flight') return 'brass';
  if ([44, 64, 65, 68, 83, 85, 87, 91, 93, 96, 97, 99, 101, 106, 107].includes(id) || s === 'telescope' || s === 'space' || s === 'atom') return 'cosmos';
  if ([58, 66, 67, 73, 80, 82, 90, 95, 103, 105].includes(id) || s === 'medicine' || s === 'microscope' || s === 'dna') return 'bio';
  if ([78, 79, 92, 94, 100, 102, 104, 108].includes(id) || s === 'computer' || s === 'internet' || t.includes('ai')) return 'cyber';
  return 'stone';
}

// Crisp miniature flat-vector emblem tailored to each plaque's event/theme
function renderPlaqueEmblem(theme, [c1, c2, c3]) {
  switch (theme) {
    case 'stone':
      return `<path d="M10 3 C14 7 15 12 10 16 C5 12 6 7 10 3 Z" fill="${c1}"/><circle cx="10" cy="11" r="2.6" fill="${c2}"/>`;
    case 'clay':
      return `<rect x="4" y="4" width="12" height="12" rx="4" fill="${c1}"/><line x1="7" y1="8" x2="13" y2="8" stroke="#071021" stroke-width="1.6"/><line x1="7" y1="12" x2="11" y2="12" stroke="#071021" stroke-width="1.6"/>`;
    case 'leaf':
      return `<path d="M5 15 C5 8 10 4 16 4 C16 11 12 15 5 15 Z" fill="${c1}"/><path d="M5 15 Q10 10 14 6" stroke="#FFF8E7" stroke-width="1.4" fill="none"/>`;
    case 'gold':
      return `<path d="M3 14 L5 6 L10 10 L15 6 L17 14 Z" fill="${c1}"/><circle cx="10" cy="6" r="2" fill="${c2}"/>`;
    case 'marble':
      return `<path d="M3 8 Q10 3 17 8 Z" fill="${c2}"/><rect x="5" y="9" width="2.2" height="7" rx="1" fill="#FFF8E7"/><rect x="8.9" y="9" width="2.2" height="7" rx="1" fill="#FFF8E7"/><rect x="12.8" y="9" width="2.2" height="7" rx="1" fill="#FFF8E7"/>`;
    case 'scroll':
      return `<rect x="4" y="5" width="12" height="10" rx="3" fill="#FFF3D1"/><rect x="3" y="4" width="14" height="2.4" rx="1.2" fill="${c1}"/><rect x="3" y="13.6" width="14" height="2.4" rx="1.2" fill="${c1}"/>`;
    case 'wave':
      return `<path d="M3 12 Q7 6 10 11 Q13 15 17 9" stroke="${c1}" stroke-width="2.6" fill="none"/><circle cx="10" cy="6" r="2.2" fill="${c2}"/>`;
    case 'arch':
      return `<path d="M4 16 L4 10 C4 5 16 5 16 10 L16 16 Z" fill="${c1}"/><path d="M7.5 16 L7.5 11 C7.5 8.5 12.5 8.5 12.5 11 L12.5 16 Z" fill="#071021"/>`;
    case 'brass':
      return `<circle cx="10" cy="10" r="6" fill="none" stroke="${c1}" stroke-width="3" stroke-dasharray="3 2"/><circle cx="10" cy="10" r="2.4" fill="${c2}"/>`;
    case 'cosmos':
      return `<ellipse cx="10" cy="10" rx="8" ry="3" fill="none" stroke="${c2}" stroke-width="1.6" transform="rotate(-22 10 10)"/><circle cx="10" cy="10" r="3.6" fill="${c1}"/>`;
    case 'bio':
      return `<path d="M6 4 C14 7 6 13 14 16" stroke="${c1}" stroke-width="2" fill="none"/><path d="M14 4 C6 7 14 13 6 16" stroke="${c2}" stroke-width="2" fill="none"/>`;
    case 'cyber':
    default:
      return `<rect x="4" y="4" width="12" height="12" rx="3.5" fill="none" stroke="${c1}" stroke-width="1.8"/><circle cx="10" cy="10" r="2.8" fill="${c2}"/>`;
  }
}

function shortLocation(loc = '') {
  if (!loc) return '';
  const clean = loc.split('(')[0].split('/')[0].trim();
  return clean.length > 22 ? `${clean.slice(0, 20)}…` : clean;
}

export function buildEventPinSpec(event, eraColor) {
  const palette = event.palette || [eraColor, '#FFB800', '#FF4D79'];
  const [c1, c2, c3] = palette;
  const theme = getPlaqueTheme(event);
  const seed = event.id;

  // Organic subtle per-event tilt & hand-curved border-radius variation so NO two plaques match!
  const tilt = (((seed * 37) % 9) - 4) * 0.42; // -1.68deg to +1.68deg
  const r1 = 18 + ((seed * 13) % 12);
  const r2 = 16 + ((seed * 19) % 14);
  const r3 = 18 + ((seed * 23) % 12);
  const r4 = 16 + ((seed * 29) % 14);

  return {
    theme,
    c1,
    c2,
    c3,
    tilt: tilt.toFixed(2),
    radius: `${r1}px ${r2}px ${r3}px ${r4}px`,
    locationShort: shortLocation(event.location),
    emblemSVG: `<svg class="pano-pin-emblem" viewBox="0 0 20 20" aria-hidden="true">${renderPlaqueEmblem(theme, [c1, c2, c3])}</svg>`
  };
}
