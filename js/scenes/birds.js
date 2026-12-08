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
  if (prop === 'soldier') {
    return `
      <!-- Bold WWI Brodie steel dish helmet -->
      <path d="M${x - 10},${y + 7} A11 10 0 0 1 ${x + 12},${y + 7} Z" fill="#4A6B4F"/>
      <ellipse cx="${x + 1}" cy="${y + 7}" rx="15" ry="3.2" fill="#6C8F6A"/>
      <path d="M${x - 5},${y + 1} Q${x + 1},${y - 2} ${x + 7},${y + 1}" stroke="#B7E4C7" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.75"/>
      <!-- Bold flat-geometric WWI rifle held forward with walnut stock, steel barrel & bayonet -->
      <g transform="translate(${x + 10}, ${y + 20}) rotate(-14)">
        <rect x="-12" y="-2.5" width="18" height="5.4" rx="2.4" fill="#8C4227"/>
        <rect x="4" y="-2" width="22" height="3.6" rx="1.6" fill="#1E293B"/>
        <rect x="7" y="-2.6" width="3.5" height="5" rx="1.2" fill="#FFB800"/>
        <polygon points="26,-2 33,-0.5 26,1.2" fill="#CBD5E1"/>
      </g>
    `;
  }
  if (prop === 'pilot') {
    return `
      <!-- WWII leather aviator cap + bright cyan/gold goggles + fluttering scarf -->
      <path d="M${x - 9},${y + 9} A10 10 0 0 1 ${x + 11},${y + 9} L${x + 11},${y + 13} L${x - 9},${y + 13} Z" fill="#6B3A24"/>
      <rect x="${x - 8}" y="${y + 4}" width="18" height="4.2" rx="2.1" fill="#3B1E12"/>
      <circle cx="${x + 5}" cy="${y + 6}" r="3.6" fill="#6BF0FF" stroke="#FFB800" stroke-width="1.6"/>
      <circle cx="${x + 6}" cy="${y + 5}" r="1.1" fill="#FFFFFF" opacity="0.85"/>
      <!-- Trailing aviator scarf -->
      <path d="M${x - 7},${y + 17} C${x - 16},${y + 15} ${x - 21},${y + 21} ${x - 27},${y + 18}" stroke="#FF4D79" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      <path d="M${x - 8},${y + 19} C${x - 15},${y + 20} ${x - 19},${y + 24} ${x - 24},${y + 23}" stroke="#FFE066" stroke-width="2.2" stroke-linecap="round" fill="none"/>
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

// Expressive Kurzgesagt eye with pupil + bright specular catchlight
function birdEye(cx, cy, r = 2.8) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>
    <circle cx="${(cx + r * 0.25).toFixed(1)}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="#071021"/>
    <circle cx="${(cx + r * 0.1).toFixed(1)}" cy="${(cy - r * 0.28).toFixed(1)}" r="${(r * 0.22).toFixed(1)}" fill="#FFFFFF"/>
  `;
}

export function renderBirdSpecies(species, bodyColor, wingColor, beakColor = '#FFB800', prop = 'none') {
  switch (species) {
    // 1. Sleek Upright Teal Pigeon with Neck Collar Stripe & Cel-Shading
    case 'pigeon':
      return `
        ${feet('#FFB800', 14, 5)}
        <!-- Tail -->
        <path d="M-12 6 L-22 10 L-16 14 L-6 12 Z" fill="#006652"/>
        <!-- Plump body + upright neck -->
        <path d="M-14 4 C-14 16 10 18 12 4 L12 -14 C12 -21 0 -21 0 -14 L0 -2 C-8 -2 -14 0 -14 4 Z" fill="#00A884"/>
        <!-- Cel-shaded belly shadow + sunlit top rim -->
        <path d="M-13 8 C-10 16 8 17 11 7 C4 13 -7 12 -13 8 Z" fill="#006E58" opacity="0.5"/>
        <path d="M2 -16 C4 -19 9 -19 10 -15" stroke="#72EFDD" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Light mint neck collar -->
        <rect x="0" y="-11" width="12" height="3.2" rx="1.5" fill="#72EFDD"/>
        <!-- Rounded wing with feather highlight -->
        <g class="kz-wing-flutter">
          <path d="M-12 2 C-12 12 4 12 6 2 C2 -2 -8 -2 -12 2 Z" fill="#00E6B8"/>
          <path d="M-9 5 C-4 9 2 8 4 3" stroke="#008F72" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.5"/>
        </g>
        <!-- Eye & shaded beak -->
        ${birdEye(7.5, -14.5, 2.7)}
        <polygon points="12,-15.5 18,-13.5 12,-11.5" fill="#FFB800"/>
        <polygon points="12,-13.5 18,-13.5 12,-11.5" fill="#E07A00" opacity="0.45"/>
        ${renderProp(prop, 6, -24)}
      `;

    // 2. Round Chubby Turquoise Parrot with Big Curved Beak & Cel-Shading
    case 'parrot':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Split tail -->
        <path d="M-15 2 L-24 -3 L-20 3 L-24 8 L-15 6 Z" fill="#FFB800"/>
        <path d="M-15 4 L-23 8 L-15 6 Z" fill="#E07A00" opacity="0.5"/>
        <!-- Spherical body with cel-shading -->
        <circle cx="0" cy="1" r="15" fill="#00E5B8"/>
        <path d="M-11 10 C-4 17 11 16 14 4 C10 11 -3 13 -11 10 Z" fill="#009E7E" opacity="0.55"/>
        <path d="M-8 -9 C-3 -13 5 -13 9 -8" stroke="#A6FFF0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <!-- Curved Parrot Beak -->
        <path d="M13 -6 C22 -5 23 6 15 9 L13 4 Z" fill="#FFB800"/>
        <path d="M13 3 C18 4 19 8 15 9 Z" fill="#FF6B2B"/>
        <!-- Compact yellow wing -->
        <path class="kz-wing-flutter" d="M-8 1 C-6 10 5 10 7 2 Z" fill="#FFE066"/>
        <!-- Crisp eye -->
        ${birdEye(6.5, -4, 3.4)}
        ${renderProp(prop, 2, -18)}
      `;

    // 3. Spiky-Crested Round Golden Bird with Bright Blue Wing
    case 'spiky':
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Spiky turquoise mohawk triangles -->
        <polygon points="-9,-11 -6,-19 -2,-13 2,-20 6,-13 10,-18 11,-10" fill="#00B4D8"/>
        <polygon points="-2,-13 2,-20 6,-13" fill="#48CAE4"/>
        <!-- Round sunny body with warm shading -->
        <circle cx="0" cy="1" r="14.5" fill="#FFC800"/>
        <path d="M-12 7 C-4 16 10 15 13 4 C8 11 -4 12 -12 7 Z" fill="#E88D00" opacity="0.55"/>
        <path d="M-7 -9 C-2 -13 5 -12 8 -8" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Bold blue teardrop wing -->
        <path class="kz-wing-flutter" d="M-14 -1 C-14 10 3 10 4 0 C1 -4 -10 -4 -14 -1 Z" fill="#0096C7"/>
        <!-- Eye & stubby orange beak -->
        ${birdEye(7, -3, 3.5)}
        <rect x="13" y="-3.5" width="7" height="5.5" rx="2.7" fill="#FF8C42"/>
        ${renderProp(prop, 1, -22)}
      `;

    // 4. Dramatic Fanned-Crest Coral Hoopoe
    case 'hoopoe':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- 3-feather tipped punk crest -->
        <g>
          <rect x="-3" y="-22" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(-24 0 -10)"/>
          <circle cx="-6" cy="-19" r="2.2" fill="#800F2F"/>
          <rect x="0" y="-24" width="5" height="15" rx="2.5" fill="#FF4D6D"/>
          <circle cx="2.5" cy="-22" r="2.2" fill="#800F2F"/>
          <rect x="4" y="-21" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(24 6 -10)"/>
          <circle cx="10" cy="-18" r="2.2" fill="#800F2F"/>
        </g>
        <!-- Sleek horizontal body & tail with cel-shading -->
        <path d="M-24 10 L-12 0 C-6 -8 10 -10 13 0 C15 10 4 15 -14 14 Z" fill="#FF4D6D"/>
        <path d="M-18 11 C-4 15 9 12 12 4 C8 10 -4 11 -18 11 Z" fill="#A4133C" opacity="0.5"/>
        <!-- Dark crimson folded wing -->
        <path class="kz-wing-flutter" d="M-14 4 C-12 -4 2 -4 6 4 C2 10 -10 10 -14 4 Z" fill="#C9184A"/>
        <!-- Eye & sharp beak -->
        ${birdEye(7.5, -1.5, 3.2)}
        <polygon points="12.5,-2.5 21,-0.5 12.5,2" fill="#FFB800"/>
        ${renderProp(prop, 4, -24)}
      `;

    // 5. Royal Blue Peacock with Emerald Crown & Lime Wing
    case 'peacock':
      return `
        ${feet('#FF9F1C', 15, 4.5)}
        <!-- Emerald 3-lobe crown -->
        <circle cx="-4" cy="-21" r="3.4" fill="#00E07A"/>
        <circle cx="1" cy="-23" r="3.8" fill="#7CFF6B"/>
        <circle cx="6" cy="-21" r="3.4" fill="#00E07A"/>
        <!-- Sweeping tail -->
        <path d="M-10 4 L-24 14 L-16 17 L-2 12 Z" fill="#185ADB"/>
        <!-- Tall upright neck + angled body -->
        <path d="M-4 -18 C2 -18 5 -14 5 -8 L10 6 C12 14 -2 17 -10 10 L-4 -6 Z" fill="#3A86FF"/>
        <path d="M-9 9 C-2 16 9 14 10 6 C4 12 -3 12 -9 9 Z" fill="#1B4DB8" opacity="0.5"/>
        <!-- Vibrant lime wing -->
        <path class="kz-wing-flutter" d="M-12 2 C-10 12 4 15 8 7 C4 -1 -6 -3 -12 2 Z" fill="#7CFF6B"/>
        <!-- Eye & beak -->
        ${birdEye(2, -13, 2.8)}
        <polygon points="5,-14 12,-12 5,-10" fill="#FFB800"/>
        ${renderProp(prop, 1, -26)}
      `;

    // 6. Tall Scarlet Crane / Striped-Neck Bird
    case 'crane':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Upright body & tall slender neck -->
        <path d="M-18 11 L-12 3 C-8 -2 0 -4 1 -10 L1 -22 C1 -26 9 -26 9 -22 L9 4 C9 14 -6 16 -18 11 Z" fill="#FF3D5A"/>
        <path d="M-15 11 C-4 15 8 13 9 4 C4 11 -5 12 -15 11 Z" fill="#B5173B" opacity="0.48"/>
        <!-- Golden neck stripes -->
        <rect x="1" y="-14" width="8" height="2.6" fill="#FFB800"/>
        <rect x="1" y="-9" width="8" height="2.6" fill="#FFB800"/>
        <!-- Golden wing -->
        <path class="kz-wing-flutter" d="M-10 4 C-8 12 4 12 6 3 C2 -2 -6 -2 -10 4 Z" fill="#FFB800"/>
        <!-- Eye & tiny crest + beak -->
        <polygon points="2,-25 5,-30 8,-25" fill="#FF8C42"/>
        ${birdEye(5.5, -20, 2.6)}
        <polygon points="9,-21 15,-19.5 9,-18" fill="#FFE066"/>
        ${renderProp(prop, 5, -30)}
      `;

    // 7. Super Plump Golden Chick
    case 'chick':
      return `
        ${feet('#FF6B2B', 14, 4.5)}
        <!-- Plump teardrop body -->
        <path d="M-15 4 C-16 16 12 18 14 4 C16 -8 10 -16 3 -16 C-4 -16 -6 -8 -8 -6 C-13 -6 -15 -1 -15 4 Z" fill="#FFC800"/>
        <path d="M-14 8 C-10 16 10 17 13 6 C7 13 -6 13 -14 8 Z" fill="#E88D00" opacity="0.5"/>
        <!-- Warm orange wing -->
        <path class="kz-wing-flutter" d="M-12 2 C-10 11 2 11 4 2 C1 -3 -8 -3 -12 2 Z" fill="#FF6B2B"/>
        <!-- Tiny tuft -->
        <path d="M1 -16 L-2 -21 L4 -17 Z" fill="#FF6B2B"/>
        <!-- Eye & beak -->
        ${birdEye(6.5, -9, 3)}
        <polygon points="11,-10 17,-8 11,-6" fill="#FF6B2B"/>
        ${renderProp(prop, 4, -22)}
      `;

    // 8. Emerald Fan-Tail Bird with Huge Coral Tail
    case 'fantail':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- Giant Fanned Coral Tail -->
        <path d="M-8 4 L-24 -8 C-26 -14 -18 -16 -14 -10 L-18 -16 C-14 -20 -8 -16 -8 -10 L-4 -16 C0 -14 -2 -4 -8 4 Z" fill="#FF6B9D"/>
        <!-- Emerald upright body -->
        <path d="M-10 6 C-10 16 10 16 11 4 L11 -12 C11 -18 1 -18 1 -12 L1 0 C-5 0 -10 2 -10 6 Z" fill="#00C875"/>
        <path d="M-9 9 C-5 15 8 15 10 6 C4 12 -4 12 -9 9 Z" fill="#00854E" opacity="0.48"/>
        <!-- Teal wing -->
        <path class="kz-wing-flutter" d="M-7 4 C-6 12 6 12 8 4 C5 0 -4 0 -7 4 Z" fill="#00F5D4"/>
        <!-- Eye & beak -->
        ${birdEye(7, -11, 2.8)}
        <polygon points="11,-12 17,-10 11,-8" fill="#FFB800"/>
        ${renderProp(prop, 6, -22)}
      `;

    // 9. Sleek Crimson Cardinal with Swept-Back Crest
    case 'cardinal':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Swept-back sharp crest -->
        <polygon points="-2,-12 -10,-22 5,-14" fill="#FF4D79"/>
        <!-- Tilted cardinal body -->
        <path d="M-18 8 L-6 -10 C2 -16 12 -10 12 0 C12 12 0 16 -12 14 Z" fill="#D90429"/>
        <path d="M-14 11 C-2 15 10 11 11 2 C7 10 -3 12 -14 11 Z" fill="#8D021B" opacity="0.5"/>
        <!-- Bright coral raised wing -->
        <path class="kz-wing-flutter" d="M-14 -2 C-10 -10 0 -8 4 0 C-2 6 -10 6 -14 -2 Z" fill="#FF5D8F"/>
        <!-- Eye & bold beak -->
        ${birdEye(6.5, -5, 3.4)}
        <polygon points="11.5,-6 19,-3 11.5,0.5" fill="#FF8C42"/>
        ${renderProp(prop, 3, -22)}
      `;

    // 10. Excited Flapping Sunny Bird
    case 'flapping':
      return `
        ${feet('#FF6B2B', 14, 4)}
        <!-- Twin raised mint wings flapping -->
        <path class="kz-wing-flap" d="M-4 -4 L-18 -18 C-12 -22 -2 -18 2 -6 Z" fill="#00E5B8"/>
        <path class="kz-wing-flap-alt" d="M0 -4 L-8 -20 C-2 -22 6 -16 6 -4 Z" fill="#72EFDD"/>
        <!-- Cheerful body -->
        <path d="M-14 0 C-14 14 6 18 14 6 C18 0 14 -8 6 -8 C0 -8 -6 -2 -14 0 Z" fill="#FFC800"/>
        <path d="M-12 6 C-6 16 8 16 13 6 C6 12 -5 12 -12 6 Z" fill="#E88D00" opacity="0.48"/>
        <!-- Tiny tuft, eye & beak -->
        <polygon points="8,-8 12,-14 13,-6" fill="#FF8C42"/>
        ${birdEye(9.5, -2, 3)}
        <polygon points="14,-2 21,1 14,3.5" fill="#FF6B2B"/>
        ${renderProp(prop, 8, -18)}
      `;

    // 11. Noble Navy Bird with Elizabethan Ruff & Feathered Cap
    case 'noble':
      return `
        ${feet('#FF6B2B', 15, 4.5)}
        <!-- Deep navy rounded body -->
        <path d="M-14 2 C-14 16 10 17 11 3 L11 -12 C11 -18 0 -18 0 -12 L0 0 C-6 0 -14 0 -14 2 Z" fill="#1B2A4A"/>
        <path d="M-12 8 C-7 15 8 15 10 6 C4 12 -6 12 -12 8 Z" fill="#0D1629" opacity="0.55"/>
        <!-- White ruffled collar -->
        <rect x="-3" y="-4" width="16" height="6" rx="3" fill="#FFFFFF"/>
        <!-- Jaunty pink cap & feather -->
        <path d="M-1 -15 C0 -23 11 -23 12 -15 Z" fill="#FF4D79"/>
        <line x1="2" y1="-19" x2="-8" y2="-24" stroke="#FFF3D1" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Eye & coral beak -->
        ${birdEye(7, -10, 2.8)}
        <rect x="11" y="-11" width="6.5" height="4.5" rx="2.2" fill="#FF4D79"/>
        ${renderProp(prop, 6, -26)}
      `;

    // 12. Hooded Indigo-Crimson Owl / Explorer Bird
    case 'owl':
    default:
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Tail -->
        <path d="M-12 6 L-22 14 L-12 15 Z" fill="#3A0CA3"/>
        <!-- Upright indigo body -->
        <path d="M-12 4 C-12 16 10 16 11 4 L11 -10 C11 -18 -1 -18 -1 -10 L-1 0 C-7 0 -12 2 -12 4 Z" fill="${bodyColor || '#4361EE'}"/>
        <path d="M-10 9 C-5 15 8 15 10 6 C4 12 -4 12 -10 9 Z" fill="#1B2A7A" opacity="0.48"/>
        <!-- Crimson hood -->
        <path d="M-2 -10 C-2 -19 12 -19 12 -10 C12 -6 -2 -6 -2 -10 Z" fill="#E63946"/>
        <!-- Coral folded wing -->
        <path class="kz-wing-flutter" d="M-10 2 C-8 11 4 11 6 2 C3 -3 -6 -3 -10 2 Z" fill="${wingColor || '#FF4D79'}"/>
        <!-- Eye & beak -->
        ${birdEye(6.5, -11, 2.9)}
        <polygon points="11,-12 17,-10 11,-8" fill="${beakColor}"/>
        ${renderProp(prop, 5, -22)}
      `;
  }
}
