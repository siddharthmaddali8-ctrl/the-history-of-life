// 12 Distinct Kurzgesagt-Style Bird Species (inspired by official Kurzgesagt bird silhouettes)
// Includes: pigeon, parrot, spiky, hoopoe, peacock, crane, chick, fantail, cardinal, flapping, noble, owl
// Every animated <g> is nested inside the outer transform wrapper so positions never shift.

export const BIRD_SPECIES = [
  'pigeon',
  'parrot',
  'spiky',
  'hoopoe',
  'peacock',
  'crane',
  'chick',
  'fantail',
  'cardinal',
  'flapping',
  'noble',
  'owl'
];

function renderProp(prop, x = 0, y = -16) {
  if (!prop || prop === 'none') return '';
  if (prop === 'crown') {
    return `<polygon points="${x - 6},${y + 4} ${x - 4},${y - 6} ${x},${y} ${x + 4},${y - 6} ${x + 6},${y + 4}" fill="#FFB800"/>`;
  }
  if (prop === 'astronaut') {
    return `
      <circle cx="${x + 1}" cy="${y + 11}" r="14" fill="rgba(184,238,255,0.22)" stroke="#B8EEFF" stroke-width="2.2"/>
      <path d="M${x - 5},${y + 2} Q${x + 1},${y - 2} ${x + 7},${y + 3}" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.75"/>
    `;
  }
  if (prop === 'laurel') {
    return `<path d="M${x - 8},${y + 6} Q${x + 1},${y - 2} ${x + 10},${y + 6}" stroke="#00E07A" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
  }
  if (prop === 'glasses') {
    return `
      <circle cx="${x + 5}" cy="${y + 10}" r="5.2" fill="none" stroke="#FFE066" stroke-width="1.8"/>
      <line x1="${x - 3}" y1="${y + 10}" x2="${x}" y2="${y + 10}" stroke="#FFE066" stroke-width="1.6"/>
    `;
  }
  if (prop === 'torch') {
    return `
      <rect x="${x + 14}" y="${y + 6}" width="4" height="18" rx="2" fill="#8C4227" transform="rotate(14 ${x + 16} ${y + 14})"/>
      <path class="kz-flame" d="M${x + 18},${y - 8} C${x + 24},${y} ${x + 23},${y + 6} ${x + 18},${y + 7} C${x + 13},${y + 6} ${x + 12},${y} ${x + 18},${y - 8} Z" fill="#FFB800"/>
    `;
  }
  if (prop === 'helmet') {
    return `
      <path d="M${x - 10},${y + 9} A12 12 0 0 1 ${x + 12},${y + 9} Z" fill="#FF4D79"/>
      <path d="M${x - 2},${y - 3} Q${x + 4},${y - 10} ${x + 10},${y - 2}" stroke="#FFB800" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    `;
  }
  if (prop === 'phone') {
    return `
      <rect x="${x + 13}" y="${y + 6}" width="8" height="13" rx="2" fill="#182C54" stroke="#00F5D4" stroke-width="1.3"/>
      <rect x="${x + 15}" y="${y + 9}" width="4" height="7" rx="1" fill="#6BF0FF"/>
    `;
  }
  return '';
}

function feet(c = '#FFB800', y = 16, spread = 5) {
  return `
    <g class="kz-leg-l">
      <line x1="${-spread}" y1="${y}" x2="${-spread}" y2="${y + 8}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="${-spread - 3}" y1="${y + 8}" x2="${-spread + 4}" y2="${y + 8}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g class="kz-leg-r">
      <line x1="${spread}" y1="${y}" x2="${spread}" y2="${y + 8}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="${spread - 3}" y1="${y + 8}" x2="${spread + 4}" y2="${y + 8}" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
    </g>
  `;
}

export function renderBirdSpecies(species, bodyColor, wingColor, beakColor = '#FFB800', prop = 'none') {
  switch (species) {
    // 1. Sleek Upright Teal Pigeon with Neck Collar Stripe (Row 1, #3)
    case 'pigeon':
      return `
        ${feet('#FFB800', 14, 5)}
        <!-- Tail -->
        <path d="M-12 6 L-22 10 L-16 14 L-6 12 Z" fill="#007F66"/>
        <!-- Plump body + upright neck -->
        <path d="M-14 4 C-14 16 10 18 12 4 L12 -14 C12 -21 0 -21 0 -14 L0 -2 C-8 -2 -14 0 -14 4 Z" fill="#00A884"/>
        <!-- Light mint neck collar -->
        <rect x="0" y="-11" width="12" height="3.2" rx="1.5" fill="#72EFDD"/>
        <!-- Rounded wing -->
        <path d="M-12 2 C-12 12 4 12 6 2 C2 -2 -8 -2 -12 2 Z" fill="#00E6B8"/>
        <!-- Eye & small beak -->
        <circle cx="7.5" cy="-14.5" r="2.6" fill="#FFFFFF"/>
        <polygon points="12,-15.5 18,-13.5 12,-11.5" fill="#FFB800"/>
        ${renderProp(prop, 6, -24)}
      `;

    // 2. Round Chubby Turquoise Parrot with Big Curved Beak (Row 1, #2)
    case 'parrot':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Split tail -->
        <path d="M-15 2 L-24 -3 L-20 3 L-24 8 L-15 6 Z" fill="#FFD166"/>
        <!-- Spherical body -->
        <circle cx="0" cy="1" r="15" fill="#00E5B8"/>
        <path d="M0 -14 A15 15 0 0 1 15 1 A15 15 0 0 1 0 16 Z" fill="#00C49A" opacity="0.35"/>
        <!-- Curved Parrot Beak -->
        <path d="M13 -6 C22 -5 23 6 15 9 L13 4 Z" fill="#FFB800"/>
        <path d="M13 3 C18 4 19 8 15 9 Z" fill="#FF6B2B"/>
        <!-- Compact yellow wing -->
        <path class="kz-wing-flutter" d="M-8 1 C-6 10 5 10 7 2 Z" fill="#FFE066"/>
        <!-- Crisp white eye -->
        <circle cx="6.5" cy="-4" r="3.4" fill="#FFFFFF"/>
        <circle cx="7.3" cy="-4" r="1.2" fill="#0B1528"/>
        ${renderProp(prop, 2, -18)}
      `;

    // 3. Spiky-Crested Round Golden Bird with Bright Blue Wing (Row 1, #4)
    case 'spiky':
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Spiky turquoise mohawk triangles -->
        <polygon points="-9,-11 -6,-19 -2,-13 2,-20 6,-13 10,-18 11,-10" fill="#00B4D8"/>
        <!-- Round sunny body -->
        <circle cx="0" cy="1" r="14.5" fill="#FFC800"/>
        <path d="M-12 6 C-4 16 10 15 13 4" fill="#FF9F1C" opacity="0.45"/>
        <!-- Bold blue teardrop wing -->
        <path d="M-14 -1 C-14 10 3 10 4 0 C1 -4 -10 -4 -14 -1 Z" fill="#0096C7"/>
        <!-- Eye & stubby orange beak -->
        <circle cx="7" cy="-3" r="3.5" fill="#FFFFFF"/>
        <circle cx="7.8" cy="-3" r="1.2" fill="#0B1528"/>
        <rect x="13" y="-3.5" width="7" height="5.5" rx="2.7" fill="#FF8C42"/>
        ${renderProp(prop, 1, -22)}
      `;

    // 4. Dramatic Fanned-Crest Coral Hoopoe (Row 2, #3)
    case 'hoopoe':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- 3-feather tipped punk crest -->
        <g>
          <rect x="-3" y="-22" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(-24 0 -10)"/>
          <circle cx="-6" cy="-19" r="2.2" fill="#9B1B30"/>
          <rect x="0" y="-24" width="5" height="15" rx="2.5" fill="#FF4D6D"/>
          <circle cx="2.5" cy="-22" r="2.2" fill="#9B1B30"/>
          <rect x="4" y="-21" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(24 6 -10)"/>
          <circle cx="10" cy="-18" r="2.2" fill="#9B1B30"/>
        </g>
        <!-- Sleek horizontal body & tail -->
        <path d="M-24 10 L-12 0 C-6 -8 10 -10 13 0 C15 10 4 15 -14 14 Z" fill="#FF4D6D"/>
        <!-- Dark crimson folded wing -->
        <path d="M-14 4 C-12 -4 2 -4 6 4 C2 10 -10 10 -14 4 Z" fill="#C9184A"/>
        <!-- Eye & sharp beak -->
        <circle cx="7.5" cy="-1.5" r="3.2" fill="#FFFFFF"/>
        <polygon points="12.5,-2.5 21,-0.5 12.5,2" fill="#FFB800"/>
        ${renderProp(prop, 4, -24)}
      `;

    // 5. Royal Blue Peacock with Emerald Crown & Lime Wing (Row 5, #3)
    case 'peacock':
      return `
        ${feet('#FF9F1C', 15, 4.5)}
        <!-- Emerald 3-lobe crown -->
        <circle cx="-4" cy="-21" r="3.4" fill="#00E07A"/>
        <circle cx="1" cy="-23" r="3.8" fill="#00E07A"/>
        <circle cx="6" cy="-21" r="3.4" fill="#00E07A"/>
        <!-- Sweeping tail -->
        <path d="M-10 4 L-24 14 L-16 17 L-2 12 Z" fill="#2176FF"/>
        <!-- Tall upright neck + angled body -->
        <path d="M-4 -18 C2 -18 5 -14 5 -8 L10 6 C12 14 -2 17 -10 10 L-4 -6 Z" fill="#3A86FF"/>
        <!-- Vibrant lime wing -->
        <path d="M-12 2 C-10 12 4 15 8 7 C4 -1 -6 -3 -12 2 Z" fill="#7CFF6B"/>
        <!-- Eye & beak -->
        <circle cx="2" cy="-13" r="2.8" fill="#FFFFFF"/>
        <polygon points="5,-14 12,-12 5,-10" fill="#FFB800"/>
        ${renderProp(prop, 1, -26)}
      `;

    // 6. Tall Scarlet Crane / Striped-Neck Bird (Row 5, #2)
    case 'crane':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Upright body & tall slender neck -->
        <path d="M-18 11 L-12 3 C-8 -2 0 -4 1 -10 L1 -22 C1 -26 9 -26 9 -22 L9 4 C9 14 -6 16 -18 11 Z" fill="#FF3D5A"/>
        <!-- Golden neck stripes -->
        <rect x="1" y="-14" width="8" height="2.6" fill="#FFB800"/>
        <rect x="1" y="-9" width="8" height="2.6" fill="#FFB800"/>
        <!-- Golden wing -->
        <path d="M-10 4 C-8 12 4 12 6 3 C2 -2 -6 -2 -10 4 Z" fill="#FFB800"/>
        <!-- Eye & tiny crest + beak -->
        <polygon points="2,-25 5,-30 8,-25" fill="#FF8C42"/>
        <circle cx="5.5" cy="-20" r="2.5" fill="#FFFFFF"/>
        <polygon points="9,-21 15,-19.5 9,-18" fill="#FFE066"/>
        ${renderProp(prop, 5, -30)}
      `;

    // 7. Super Plump Golden Chick (Row 4, #3)
    case 'chick':
      return `
        ${feet('#FF6B2B', 14, 4.5)}
        <!-- Plump teardrop body -->
        <path d="M-15 4 C-16 16 12 18 14 4 C16 -8 10 -16 3 -16 C-4 -16 -6 -8 -8 -6 C-13 -6 -15 -1 -15 4 Z" fill="#FFC800"/>
        <!-- Warm orange wing -->
        <path d="M-12 2 C-10 11 2 11 4 2 C1 -3 -8 -3 -12 2 Z" fill="#FF6B2B"/>
        <!-- Tiny tuft -->
        <path d="M1 -16 L-2 -21 L4 -17 Z" fill="#FF6B2B"/>
        <!-- Eye & beak -->
        <circle cx="6.5" cy="-9" r="3" fill="#FFFFFF"/>
        <polygon points="11,-10 17,-8 11,-6" fill="#FF6B2B"/>
        ${renderProp(prop, 4, -22)}
      `;

    // 8. Emerald Fan-Tail Bird with Huge Coral Tail (Row 7, #4)
    case 'fantail':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- Giant Fanned Coral Tail -->
        <path d="M-8 4 L-24 -8 C-26 -14 -18 -16 -14 -10 L-18 -16 C-14 -20 -8 -16 -8 -10 L-4 -16 C0 -14 -2 -4 -8 4 Z" fill="#FF6B9D"/>
        <!-- Emerald upright body -->
        <path d="M-10 6 C-10 16 10 16 11 4 L11 -12 C11 -18 1 -18 1 -12 L1 0 C-5 0 -10 2 -10 6 Z" fill="#00C875"/>
        <!-- Teal wing -->
        <path d="M-7 4 C-6 12 6 12 8 4 C5 0 -4 0 -7 4 Z" fill="#00F5D4"/>
        <!-- Eye & beak -->
        <circle cx="7" cy="-11" r="2.8" fill="#FFFFFF"/>
        <polygon points="11,-12 17,-10 11,-8" fill="#FFB800"/>
        ${renderProp(prop, 6, -22)}
      `;

    // 9. Sleek Crimson Cardinal with Swept-Back Crest (Row 4, #2)
    case 'cardinal':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Swept-back sharp crest -->
        <polygon points="-2,-12 -10,-22 5,-14" fill="#FF4D79"/>
        <!-- Tilted cardinal body -->
        <path d="M-18 8 L-6 -10 C2 -16 12 -10 12 0 C12 12 0 16 -12 14 Z" fill="#D90429"/>
        <!-- Bright coral raised wing -->
        <path d="M-14 -2 C-10 -10 0 -8 4 0 C-2 6 -10 6 -14 -2 Z" fill="#FF5D8F"/>
        <!-- Eye & bold beak -->
        <circle cx="6.5" cy="-5" r="3.4" fill="#FFFFFF"/>
        <polygon points="11.5,-6 19,-3 11.5,0.5" fill="#FF8C42"/>
        ${renderProp(prop, 3, -22)}
      `;

    // 10. Excited Flapping Sunny Bird (Row 5, #1)
    case 'flapping':
      return `
        ${feet('#FF6B2B', 14, 4)}
        <!-- Twin raised mint wings flapping -->
        <path class="kz-wing-flap" d="M-4 -4 L-18 -18 C-12 -22 -2 -18 2 -6 Z" fill="#00E5B8"/>
        <path class="kz-wing-flap-alt" d="M0 -4 L-8 -20 C-2 -22 6 -16 6 -4 Z" fill="#72EFDD"/>
        <!-- Cheerful body -->
        <path d="M-14 0 C-14 14 6 18 14 6 C18 0 14 -8 6 -8 C0 -8 -6 -2 -14 0 Z" fill="#FFC800"/>
        <!-- Tiny tuft, eye & beak -->
        <polygon points="8,-8 12,-14 13,-6" fill="#FF8C42"/>
        <circle cx="9.5" cy="-2" r="3" fill="#FFFFFF"/>
        <polygon points="14,-2 21,1 14,3.5" fill="#FF6B2B"/>
        ${renderProp(prop, 8, -18)}
      `;

    // 11. Noble Navy Bird with Elizabethan Ruff & Feathered Cap (Row 6, #2)
    case 'noble':
      return `
        ${feet('#FF6B2B', 15, 4.5)}
        <!-- Deep navy rounded body -->
        <path d="M-14 2 C-14 16 10 17 11 3 L11 -12 C11 -18 0 -18 0 -12 L0 0 C-6 0 -14 0 -14 2 Z" fill="#1B2A4A"/>
        <!-- White ruffled collar -->
        <rect x="-3" y="-4" width="16" height="6" rx="3" fill="#FFFFFF"/>
        <!-- Jaunty pink cap & feather -->
        <path d="M-1 -15 C0 -23 11 -23 12 -15 Z" fill="#FF4D79"/>
        <line x1="2" y1="-19" x2="-8" y2="-24" stroke="#FFF3D1" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Eye & coral beak -->
        <circle cx="7" cy="-10" r="2.8" fill="#FFFFFF"/>
        <rect x="11" y="-11" width="6.5" height="4.5" rx="2.2" fill="#FF4D79"/>
        ${renderProp(prop, 6, -26)}
      `;

    // 12. Hooded Indigo-Crimson Owl / Explorer Bird (Row 7, #3)
    case 'owl':
    default:
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Tail -->
        <path d="M-12 6 L-22 14 L-12 15 Z" fill="#3A0CA3"/>
        <!-- Upright indigo body -->
        <path d="M-12 4 C-12 16 10 16 11 4 L11 -10 C11 -18 -1 -18 -1 -10 L-1 0 C-7 0 -12 2 -12 4 Z" fill="${bodyColor || '#4361EE'}"/>
        <!-- Crimson hood -->
        <path d="M-2 -10 C-2 -19 12 -19 12 -10 C12 -6 -2 -6 -2 -10 Z" fill="#E63946"/>
        <!-- Coral folded wing -->
        <path class="kz-wing-flutter" d="M-10 2 C-8 11 4 11 6 2 C3 -3 -6 -3 -10 2 Z" fill="${wingColor || '#FF4D79'}"/>
        <!-- Eye & beak -->
        <circle cx="6.5" cy="-11" r="2.8" fill="#FFFFFF"/>
        <polygon points="11,-12 17,-10 11,-8" fill="${beakColor}"/>
        ${renderProp(prop, 5, -22)}
      `;
  }
}
