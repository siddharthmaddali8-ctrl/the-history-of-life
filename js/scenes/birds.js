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
  if (prop === 'spear') {
    return `
      <rect x="${x - 8}" y="${y + 4}" width="17" height="3.2" rx="1.6" fill="#FF6B2B"/>
      <g transform="translate(${x + 14}, ${y + 18}) rotate(14)">
        <rect x="-1.6" y="-14" width="3.2" height="28" rx="1.6" fill="#8C4227"/>
        <path d="M0 -22 L4.5 -12 L-4.5 -12 Z" fill="#CBD5E1"/>
      </g>
    `;
  }
  if (prop === 'axe') {
    return `
      <g transform="translate(${x + 14}, ${y + 18}) rotate(18)">
        <rect x="-1.8" y="-10" width="3.6" height="22" rx="1.8" fill="#8C4227"/>
        <path d="M-2 -10 L8 -13 C10 -8 10 -4 8 -1 L-2 -3 Z" fill="#94A3B8"/>
      </g>
    `;
  }
  if (prop === 'paintbrush') {
    return `
      <!-- Cute artist beret -->
      <ellipse cx="${x + 1}" cy="${y + 4}" rx="10.5" ry="4.5" fill="#FF4D79" transform="rotate(-12 ${x + 1} ${y + 4})"/>
      <circle cx="${x}" cy="${y - 0.5}" r="2" fill="#FF4D79"/>
      <!-- Paintbrush with glowing paint tip -->
      <g transform="translate(${x + 15}, ${y + 18}) rotate(22)">
        <rect x="-1.5" y="-10" width="3" height="20" rx="1.5" fill="#D48C5E"/>
        <rect x="-2" y="-12" width="4" height="3.5" rx="1" fill="#CBD5E1"/>
        <path d="M-2.2 -12 C-2.5 -18 2.5 -18 2.2 -12 Z" fill="#00F5D4"/>
      </g>
    `;
  }
  if (prop === 'farmer') {
    return `
      <!-- Woven straw sun-hat -->
      <path d="M${x - 8},${y + 6} A8.5 7 0 0 1 ${x + 10},${y + 6} Z" fill="#FFB800"/>
      <ellipse cx="${x + 1}" cy="${y + 6.5}" rx="14" ry="2.6" fill="#FFE066"/>
      <rect x="${x - 7}" y="${y + 3.5}" width="16" height="2.4" rx="1.2" fill="#FF4D79"/>
      <!-- Golden wheat stalk -->
      <g transform="translate(${x + 14}, ${y + 18}) rotate(14)">
        <line x1="0" y1="10" x2="0" y2="-10" stroke="#7CFF6B" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="-2.8" cy="-4" rx="2.2" ry="4" fill="#FFB800" transform="rotate(-22 -2.8 -4)"/>
        <ellipse cx="2.8" cy="-7" rx="2.2" ry="4" fill="#FFE066" transform="rotate(22 2.8 -7)"/>
      </g>
    `;
  }
  if (prop === 'pottery') {
    return `
      <g transform="translate(${x + 15}, ${y + 20})">
        <ellipse cx="0" cy="2" rx="6.5" ry="7.5" fill="#C9643B"/>
        <rect x="-3.5" y="-7.5" width="7" height="3.5" rx="1.5" fill="#E88B5A"/>
        <line x1="-5.5" y1="2" x2="5.5" y2="2" stroke="#FFE066" stroke-width="2"/>
      </g>
    `;
  }
  if (prop === 'hammer') {
    return `
      <!-- Blacksmith goggles + forging hammer -->
      <rect x="${x - 7}" y="${y + 4}" width="16" height="3.5" rx="1.7" fill="#334155"/>
      <circle cx="${x + 5}" cy="${y + 5.8}" r="3" fill="#FFB800" stroke="#1E293B" stroke-width="1.2"/>
      <g transform="translate(${x + 15}, ${y + 17}) rotate(20)">
        <rect x="-1.6" y="-8" width="3.2" height="19" rx="1.6" fill="#8C4227"/>
        <rect x="-6" y="-12" width="12" height="6.5" rx="2.5" fill="#475569"/>
      </g>
    `;
  }
  if (prop === 'builder') {
    return `
      <!-- Mason headband + wooden mallet -->
      <rect x="${x - 8}" y="${y + 4}" width="17" height="3.2" rx="1.6" fill="#00D4E6"/>
      <g transform="translate(${x + 15}, ${y + 17}) rotate(18)">
        <rect x="-1.5" y="-7" width="3" height="18" rx="1.5" fill="#A65E38"/>
        <rect x="-5.5" y="-11" width="11" height="6" rx="2.2" fill="#E9C46A"/>
      </g>
    `;
  }
  if (prop === 'pharaoh') {
    return `
      <!-- Striped Egyptian Nemes headdress + gold uraeus -->
      <path d="M${x - 10},${y + 14} C${x - 11},${y + 1} ${x - 4},${y - 3} ${x + 2},${y - 3} C${x + 9},${y - 3} ${x + 12},${y + 3} ${x + 11},${y + 12} L${x + 7},${y + 12} L${x + 7},${y + 5} L${x - 4},${y + 5} L${x - 5},${y + 14} Z" fill="#1D4ED8"/>
      <line x1="${x - 8}" y1="${y + 2}" x2="${x + 10}" y2="${y + 2}" stroke="#FFB800" stroke-width="2"/>
      <line x1="${x - 9}" y1="${y + 7}" x2="${x - 4}" y2="${y + 7}" stroke="#FFB800" stroke-width="2"/>
      <circle cx="${x + 4}" cy="${y - 2}" r="2.2" fill="#FFE066"/>
    `;
  }
  if (prop === 'scroll') {
    return `
      <g transform="translate(${x + 15}, ${y + 18}) rotate(-12)">
        <rect x="-5" y="-8" width="10" height="16" rx="2" fill="#FFF3D1"/>
        <rect x="-6.5" y="-9.5" width="13" height="3" rx="1.5" fill="#D48C5E"/>
        <rect x="-6.5" y="6.5" width="13" height="3" rx="1.5" fill="#D48C5E"/>
        <line x1="-2.5" y1="-3" x2="2.5" y2="-3" stroke="#8C4227" stroke-width="1.3"/>
        <line x1="-2.5" y1="1" x2="2.5" y2="1" stroke="#8C4227" stroke-width="1.3"/>
      </g>
    `;
  }
  if (prop === 'tablet') {
    return `
      <g transform="translate(${x + 15}, ${y + 18}) rotate(8)">
        <rect x="-5.5" y="-7.5" width="11" height="15" rx="3" fill="#C98A5B"/>
        <line x1="-3" y1="-3" x2="3" y2="-3" stroke="#5C2D1E" stroke-width="1.4"/>
        <line x1="-3" y1="0.5" x2="3" y2="0.5" stroke="#5C2D1E" stroke-width="1.4"/>
        <line x1="-3" y1="4" x2="2" y2="4" stroke="#5C2D1E" stroke-width="1.4"/>
      </g>
    `;
  }
  if (prop === 'scales') {
    return `
      <g transform="translate(${x + 15}, ${y + 17})">
        <line x1="0" y1="10" x2="0" y2="-7" stroke="#FFB800" stroke-width="2"/>
        <line x1="-7" y1="-6" x2="7" y2="-6" stroke="#FFB800" stroke-width="2"/>
        <path d="M-9.5 -1 Q-7 2.5 -4.5 -1 Z" fill="#FFE066"/>
        <path d="M4.5 -1 Q7 2.5 9.5 -1 Z" fill="#FFE066"/>
      </g>
    `;
  }
  if (prop === 'captain') {
    return `
      <!-- Naval tricorn / captain hat + brass spyglass -->
      <path d="M${x - 11},${y + 6} C${x - 8},${y - 3} ${x + 9},${y - 3} ${x + 12},${y + 6} Z" fill="#1E293B"/>
      <path d="M${x - 11},${y + 6} Q${x + 1},${y + 2} ${x + 12},${y + 6}" stroke="#FFB800" stroke-width="2" fill="none"/>
      <circle cx="${x + 1}" cy="${y + 1.5}" r="2" fill="#FFE066"/>
      <g transform="translate(${x + 14}, ${y + 15}) rotate(-18)">
        <rect x="-5" y="-2.2" width="14" height="4.4" rx="2" fill="#FFB800"/>
        <rect x="6" y="-2.8" width="4.5" height="5.6" rx="1.5" fill="#6BF0FF"/>
      </g>
    `;
  }
  if (prop === 'compass') {
    return `
      <g transform="translate(${x + 15}, ${y + 18})">
        <circle cx="0" cy="0" r="6.5" fill="#1E293B" stroke="#FFB800" stroke-width="2"/>
        <polygon points="0,-4.5 2,0 0,4.5 -2,0" fill="#FF4D79"/>
        <circle cx="0" cy="0" r="1.4" fill="#FFFFFF"/>
      </g>
    `;
  }
  if (prop === 'sword') {
    return `
      <path d="M${x - 9},${y + 7} A10 9 0 0 1 ${x + 11},${y + 7} Z" fill="#64748B"/>
      <g transform="translate(${x + 15}, ${y + 17}) rotate(18)">
        <rect x="-1.5" y="-14" width="3" height="20" rx="1.5" fill="#E2E8F0"/>
        <rect x="-5" y="4" width="10" height="2.6" rx="1.3" fill="#FFB800"/>
        <rect x="-1.5" y="6" width="3" height="5" rx="1.2" fill="#8C4227"/>
      </g>
    `;
  }
  if (prop === 'lyre') {
    return `
      <g transform="translate(${x + 15}, ${y + 18})">
        <path d="M-5 -6 C-7 3 -4 7 0 7 C4 7 7 3 5 -6" fill="none" stroke="#FFB800" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="-5" y1="-5" x2="5" y2="-5" stroke="#FFE066" stroke-width="2"/>
        <line x1="-2" y1="-5" x2="-2" y2="6" stroke="#FFF3B0" stroke-width="1"/>
        <line x1="2" y1="-5" x2="2" y2="6" stroke="#FFF3B0" stroke-width="1"/>
      </g>
    `;
  }
  if (prop === 'book') {
    return `
      <!-- Scholar cap + open book -->
      <polygon points="${x - 10},${y + 3} ${x + 1},${y - 2} ${x + 12},${y + 3} ${x + 1},${y + 7}" fill="#1E293B"/>
      <line x1="${x + 10}" y1="${y + 3}" x2="${x + 11}" y2="${y + 9}" stroke="#FFB800" stroke-width="1.6"/>
      <g transform="translate(${x + 15}, ${y + 19})">
        <path d="M-7 -4 Q-3.5 -6 0 -4 Q3.5 -6 7 -4 L7 5 Q3.5 3 0 5 Q-3.5 3 -7 5 Z" fill="#FFF8E7" stroke="#3A86FF" stroke-width="1.5"/>
        <line x1="0" y1="-4" x2="0" y2="5" stroke="#3A86FF" stroke-width="1.2"/>
      </g>
    `;
  }
  if (prop === 'telescope') {
    return `
      <g transform="translate(${x + 15}, ${y + 14}) rotate(-28)">
        <rect x="-6" y="-2.5" width="16" height="5" rx="2.5" fill="#FFB800"/>
        <rect x="7" y="-3.2" width="5" height="6.4" rx="2" fill="#00F5D4"/>
      </g>
    `;
  }
  if (prop === 'flask') {
    return `
      <g transform="translate(${x + 15}, ${y + 18})">
        <path d="M-2.5 -8 L2.5 -8 L2.5 -3 L7 6 C7.5 7.5 6.5 8.5 5 8.5 L-5 8.5 C-6.5 8.5 -7.5 7.5 -7 6 L-2.5 -3 Z" fill="rgba(184,238,255,0.35)" stroke="#B8EEFF" stroke-width="1.5"/>
        <path d="M-5.2 2 L5.2 2 L6.5 6.5 C6.8 7.5 6 8 4.8 8 L-4.8 8 C-6 8 -6.8 7.5 -6.5 6.5 Z" fill="#00F5D4"/>
        <circle cx="-1" cy="-11" r="1.8" fill="#7CFF6B"/>
      </g>
    `;
  }
  if (prop === 'doctor') {
    return `
      <!-- Doctor head-mirror + medical cross badge -->
      <rect x="${x - 8}" y="${y + 4}" width="17" height="3" rx="1.5" fill="#E2E8F0"/>
      <circle cx="${x + 5}" cy="${y + 5.5}" r="3.8" fill="#B8EEFF" stroke="#FFFFFF" stroke-width="1.4"/>
      <g transform="translate(${x + 15}, ${y + 19})">
        <rect x="-5.5" y="-5.5" width="11" height="11" rx="3" fill="#FFFFFF"/>
        <rect x="-1.4" y="-3.6" width="2.8" height="7.2" rx="1" fill="#FF3D5A"/>
        <rect x="-3.6" y="-1.4" width="7.2" height="2.8" rx="1" fill="#FF3D5A"/>
      </g>
    `;
  }
  if (prop === 'wrench') {
    return `
      <!-- Engineer cap + brass wrench -->
      <path d="M${x - 9},${y + 7} A10 8 0 0 1 ${x + 10},${y + 7} L${x + 14},${y + 7} L${x - 9},${y + 7} Z" fill="#334155"/>
      <g transform="translate(${x + 15}, ${y + 18}) rotate(24)">
        <rect x="-2" y="-7" width="4" height="18" rx="2" fill="#CBD5E1"/>
        <circle cx="0" cy="-9" r="4.5" fill="#CBD5E1"/>
        <rect x="-1.8" y="-13" width="3.6" height="4.5" fill="#0B1730"/>
      </g>
    `;
  }
  if (prop === 'bulb') {
    return `
      <g transform="translate(${x + 15}, ${y + 16})">
        <circle cx="0" cy="-2" r="5.5" fill="#FFE066"/>
        <circle cx="-1.5" cy="-3.5" r="2" fill="#FFFFFF" opacity="0.8"/>
        <rect x="-2.8" y="3.5" width="5.6" height="3.5" rx="1.4" fill="#64748B"/>
      </g>
    `;
  }
  if (prop === 'laptop') {
    return `
      <g transform="translate(${x + 16}, ${y + 20})">
        <rect x="-6.5" y="-7" width="13" height="9" rx="2" fill="#1E293B" stroke="#00F5D4" stroke-width="1.3"/>
        <rect x="-4.5" y="-5" width="9" height="5" rx="1" fill="#00D4E6"/>
        <rect x="-8" y="2" width="16" height="2.6" rx="1.3" fill="#94A3B8"/>
      </g>
    `;
  }
  if (prop === 'vr') {
    return `
      <!-- Neon cyber VR visor -->
      <rect x="${x - 3}" y="${y + 6.5}" width="14" height="6" rx="3" fill="#0F172A" stroke="#00F5D4" stroke-width="1.5"/>
      <rect x="${x}" y="${y + 8.2}" width="9" height="2.6" rx="1.3" fill="#F15BB5"/>
    `;
  }
  if (prop === 'dna-wand') {
    return `
      <g transform="translate(${x + 15}, ${y + 18})">
        <path d="M-3 -8 C4 -4 -4 4 3 8" stroke="#00F5D4" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M3 -8 C-4 -4 4 4 -3 8" stroke="#FF4D79" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </g>
    `;
  }
  if (prop === 'flag') {
    return `
      <g transform="translate(${x + 14}, ${y + 16})">
        <line x1="0" y1="12" x2="0" y2="-11" stroke="#E2E8F0" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M0 -11 L13 -7.5 L0 -3 Z" fill="#FF4D79"/>
      </g>
    `;
  }
  if (prop === 'backpack') {
    return `
      <!-- Explorer backpack + walking staff -->
      <rect x="${x - 16}" y="${y + 16}" width="8" height="12" rx="3.5" fill="#FF6B2B"/>
      <rect x="${x - 16}" y="${y + 19}" width="8" height="2.5" fill="#FFE066"/>
      <line x1="${x + 14}" y1="${y + 28}" x2="${x + 17}" y2="${y + 8}" stroke="#8C4227" stroke-width="2.6" stroke-linecap="round"/>
    `;
  }
  if (prop === 'mug') {
    return `
      <g transform="translate(${x + 15}, ${y + 19})">
        <rect x="-4.5" y="-4" width="9" height="10" rx="2.5" fill="#FFB800"/>
        <circle cx="-2" cy="-5" r="3" fill="#FFF8E7"/>
        <circle cx="2" cy="-5.5" r="3.2" fill="#FFFFFF"/>
      </g>
    `;
  }
  if (prop === 'cowboy') {
    return `
      <!-- Steppe rider hat -->
      <path d="M${x - 8},${y + 6} C${x - 7},${y - 2} ${x + 9},${y - 2} ${x + 10},${y + 6} Z" fill="#8C4227"/>
      <ellipse cx="${x + 1}" cy="${y + 6.5}" rx="14" ry="2.6" fill="#A65332"/>
      <rect x="${x - 7}" y="${y + 3.5}" width="16" height="2.2" rx="1" fill="#00D4E6"/>
    `;
  }
  if (prop === 'atom-orb') {
    return `
      <g transform="translate(${x + 15}, ${y + 18})">
        <ellipse cx="0" cy="0" rx="7" ry="3.2" fill="none" stroke="#00F5D4" stroke-width="1.4" transform="rotate(35)"/>
        <ellipse cx="0" cy="0" rx="7" ry="3.2" fill="none" stroke="#FF4D79" stroke-width="1.4" transform="rotate(-35)"/>
        <circle cx="0" cy="0" r="2.2" fill="#FFE066"/>
      </g>
    `;
  }
  return '';
}

function feet(c = '#FFB800', y = 16, spread = 5) {
  return `
    <g transform="translate(${-spread}, ${y})">
      <g class="kz-leg-l" data-leg-x="${-spread}" data-leg-y="${y}">
        <path class="kz-leg-shaft" d="M0 0 Q-1.2 4 0 8" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" opacity="0.78"/>
        <g class="kz-foot" transform="translate(0, 8)">
          <line x1="-3.4" y1="0" x2="4.4" y2="0" stroke="${c}" stroke-width="2.4" stroke-linecap="round" opacity="0.78"/>
          <line x1="0.5" y1="0" x2="3.6" y2="-1.5" stroke="${c}" stroke-width="1.8" stroke-linecap="round" opacity="0.78"/>
        </g>
      </g>
    </g>
    <g transform="translate(${spread}, ${y})">
      <g class="kz-leg-r" data-leg-x="${spread}" data-leg-y="${y}">
        <path class="kz-leg-shaft" d="M0 0 Q1.2 4 0 8" fill="none" stroke="${c}" stroke-width="2.7" stroke-linecap="round"/>
        <g class="kz-foot" transform="translate(0, 8)">
          <line x1="-3.4" y1="0" x2="4.8" y2="0" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="0.6" y1="0" x2="3.9" y2="-1.5" stroke="${c}" stroke-width="1.9" stroke-linecap="round"/>
        </g>
      </g>
    </g>
  `;
}

// Chrono-Pip-grade expressive Kurzgesagt eye: sclera + colored iris ring + deep pupil + dual catchlights + cheek blush!
function birdEye(cx, cy, r = 2.8, iris = '#00B4D8') {
  const rr = +(r * 1.12).toFixed(2);
  const px = +(rr * 0.22).toFixed(2);
  const ir = +(rr * 0.64).toFixed(2);
  const pr = +(rr * 0.42).toFixed(2);
  const hx = +(rr * 0.04).toFixed(2);
  const hy = +(-rr * 0.30).toFixed(2);
  const hr = +(rr * 0.26).toFixed(2);
  const h2x = +(rr * 0.44).toFixed(2);
  const h2y = +(rr * 0.24).toFixed(2);
  const h2r = +(rr * 0.13).toFixed(2);
  return `
    <ellipse cx="${(cx - rr * 0.25).toFixed(1)}" cy="${(cy + rr * 1.18).toFixed(1)}" rx="${(rr * 0.72).toFixed(1)}" ry="${(rr * 0.42).toFixed(1)}" fill="#FF5E7E" opacity="0.34"/>
    <g transform="translate(${cx}, ${cy})">
      <g class="kz-eye-lid">
        <circle cx="0" cy="0" r="${rr}" fill="#FFFFFF"/>
        <g class="kz-eye-pupil">
          <circle cx="${px}" cy="0" r="${ir}" fill="${iris}"/>
          <circle cx="${(px * 1.15).toFixed(2)}" cy="0" r="${pr}" fill="#071124"/>
          <circle cx="${hx}" cy="${hy}" r="${hr}" fill="#FFFFFF"/>
          <circle cx="${h2x}" cy="${h2y}" r="${h2r}" fill="#FFFFFF" opacity="0.88"/>
        </g>
      </g>
    </g>
  `;
}

// Chrono-Pip-grade dual-mandible sculpted Kurzgesagt beak with sunlit ivory specular ridge & shaded lower mandible!
function softBeak(x, y, len = 6.5, h = 4.6, fill = '#FFB800', shade = '#D97706') {
  const hh = +(h / 2).toFixed(2);
  const tipX = +(x + len).toFixed(2);
  const midX = +(x + len * 0.58).toFixed(2);
  const lowTipX = +(x + len * 0.84).toFixed(2);
  return `
    <!-- Upper sculpted mandible -->
    <path d="M${x} ${y - hh} C${midX} ${y - hh * 1.04} ${tipX} ${y - hh * 0.38} ${tipX} ${y + 0.15} L${x} ${y + 0.35} Z" fill="${fill}"/>
    <!-- Crisp sunlit ivory specular ridge along top curve -->
    <path d="M${(x + 0.6).toFixed(1)} ${(y - hh * 0.72).toFixed(1)} Q${midX} ${(y - hh * 0.84).toFixed(1)} ${(tipX - 1.4).toFixed(1)} ${(y - hh * 0.18).toFixed(1)} L${(x + 0.6).toFixed(1)} ${(y - hh * 0.12).toFixed(1)} Z" fill="#FFF7DC" opacity="0.58"/>
    <!-- Shaded lower mandible -->
    <path d="M${x} ${y + 0.25} L${lowTipX} ${y + 0.35} C${(lowTipX - 1.2).toFixed(1)} ${y + hh * 1.05} ${midX} ${y + hh * 1.08} ${x} ${y + hh} Z" fill="${shade}"/>
  `;
}

// Chrono-Pip-grade multi-feather cel-shaded Kurzgesagt wing (base primary + sunlit covert + 3 primary feather tips!)
function shadedWing(cx, cy, rx, ry, rot, fill, shade, hi = '#FFFFFF', cls = 'kz-wing-flutter') {
  return `
    <g transform="translate(${cx}, ${cy}) rotate(${rot})">
      <g class="${cls}">
        <!-- Base primary wing body -->
        <ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${fill}"/>
        <!-- Deep cel-shaded underside crescent -->
        <path d="M${(-rx * 0.88).toFixed(1)} ${(ry * 0.2).toFixed(1)} C${(-rx * 0.35).toFixed(1)} ${(ry * 1.18).toFixed(1)} ${(rx * 0.5).toFixed(1)} ${(ry * 1.12).toFixed(1)} ${(rx * 0.9).toFixed(1)} ${(ry * 0.15).toFixed(1)} C${(rx * 0.38).toFixed(1)} ${(ry * 0.68).toFixed(1)} ${(-rx * 0.35).toFixed(1)} ${(ry * 0.68).toFixed(1)} ${(-rx * 0.88).toFixed(1)} ${(ry * 0.2).toFixed(1)} Z" fill="${shade}" opacity="0.62"/>
        <!-- Sunlit upper covert feather layer -->
        <ellipse cx="${(rx * 0.12).toFixed(1)}" cy="${(-ry * 0.24).toFixed(1)}" rx="${(rx * 0.72).toFixed(1)}" ry="${(ry * 0.54).toFixed(1)}" fill="${hi}" opacity="0.28"/>
        <!-- 3 Distinct sculpted primary feather tips (Pip signature detail!) -->
        <ellipse cx="${(-rx * 0.74).toFixed(1)}" cy="${(-ry * 0.12).toFixed(1)}" rx="${(rx * 0.32).toFixed(1)}" ry="${(ry * 0.22).toFixed(1)}" fill="${hi}" opacity="0.78" transform="rotate(-14 ${(-rx * 0.74).toFixed(1)} ${(-ry * 0.12).toFixed(1)})"/>
        <ellipse cx="${(-rx * 0.62).toFixed(1)}" cy="${(ry * 0.22).toFixed(1)}" rx="${(rx * 0.30).toFixed(1)}" ry="${(ry * 0.20).toFixed(1)}" fill="${hi}" opacity="0.65" transform="rotate(-6 ${(-rx * 0.62).toFixed(1)} ${(ry * 0.22).toFixed(1)})"/>
        <ellipse cx="${(-rx * 0.44).toFixed(1)}" cy="${(ry * 0.50).toFixed(1)}" rx="${(rx * 0.26).toFixed(1)}" ry="${(ry * 0.18).toFixed(1)}" fill="${hi}" opacity="0.52" transform="rotate(4 ${(-rx * 0.44).toFixed(1)} ${(ry * 0.50).toFixed(1)})"/>
        <!-- Warm sunlit top rim arc -->
        <path d="M${(-rx * 0.52).toFixed(1)} ${(-ry * 0.54).toFixed(1)} Q0 ${(-ry * 0.90).toFixed(1)} ${(rx * 0.56).toFixed(1)} ${(-ry * 0.44).toFixed(1)}" stroke="${hi}" stroke-width="1.5" stroke-linecap="round" fill="none" opacity="0.65"/>
      </g>
    </g>
  `;
}

// Chrono-Pip-grade sunlit warm belly patch + soft forehead sheen overlay
function birdBellySheen(bx, by, brx, bry, fx, fy) {
  return `
    <ellipse cx="${bx}" cy="${by}" rx="${brx}" ry="${bry}" fill="#FFF7DC" opacity="0.34"/>
    <ellipse cx="${fx}" cy="${fy}" rx="${(brx * 0.68).toFixed(1)}" ry="${(bry * 0.34).toFixed(1)}" fill="#FFFDF5" opacity="0.28" transform="rotate(-22 ${fx} ${fy})"/>
  `;
}

export function renderBirdSpecies(species, bodyColor, wingColor, beakColor = '#FFB800', prop = 'none') {
  switch (species) {
    // 1. Sleek Upright Teal Pigeon with Rounded Tail, Shaded Wing & Soft Beak
    case 'pigeon':
      return `
        ${feet('#FFB800', 14, 5)}
        <!-- Softly rounded tail feather -->
        <path d="M-10 6 C-18 6 -23 9 -21 13 C-19 16 -12 15 -6 12 Z" fill="#006652"/>
        <path d="M-11 9 C-16 10 -20 11 -20 13 C-17 15 -11 14 -7 12 Z" fill="#004D3D" opacity="0.5"/>
        <!-- Plump body + upright neck -->
        <path d="M-14 4 C-14 16 10 18 12 4 L12 -14 C12 -21 0 -21 0 -14 L0 -2 C-8 -2 -14 0 -14 4 Z" fill="#00A884"/>
        <!-- Cel-shaded belly shadow + sunlit top rim -->
        <path d="M-13 8 C-10 16 8 17 11 7 C4 13 -7 12 -13 8 Z" fill="#006E58" opacity="0.5"/>
        <path d="M2 -16 C4 -19 9 -19 10 -15" stroke="#72EFDD" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Light mint neck collar + Pip-grade belly sheen -->
        <rect x="0" y="-11" width="12" height="3.2" rx="1.6" fill="#72EFDD"/>
        ${birdBellySheen(4.5, 5, 5.2, 7.2, 4, -17)}
        <!-- Curved cel-shaded wing -->
        ${shadedWing(-3, 5, 9, 5.4, -6, '#00E6B8', '#008F72', '#B8FFF2')}
        <!-- Eye & softly rounded beak -->
        ${birdEye(7.5, -14.5, 2.8, '#00E6B8')}
        ${softBeak(11.5, -13.5, 6.2, 4.2, '#FFB800', '#D97706')}
        ${renderProp(prop, 6, -24)}
      `;

    // 2. Round Chubby Turquoise Parrot with Rounded Plume Tail & Cel-Shaded Wing
    case 'parrot':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Softly rounded twin-pill tail (zero sharp spikes!) -->
        <g transform="translate(-14, 4)">
          <rect x="-11" y="-6" width="13" height="6" rx="3" fill="#FFB800" transform="rotate(20)"/>
          <rect x="-11" y="0" width="13" height="6" rx="3" fill="#FF9F1C" transform="rotate(-18)"/>
          <rect x="-9" y="2" width="10" height="3" rx="1.5" fill="#E07A00" opacity="0.45" transform="rotate(-18)"/>
        </g>
        <!-- Spherical body with cel-shading + Pip-grade warm belly -->
        <circle cx="0" cy="1" r="15" fill="#00E5B8"/>
        ${birdBellySheen(4.5, 4.5, 7.2, 8.8, -3, -8.5)}
        <path d="M-11 10 C-4 17 11 16 14 4 C10 11 -3 13 -11 10 Z" fill="#009E7E" opacity="0.55"/>
        <path d="M-8 -9 C-3 -13 5 -13 9 -8" stroke="#A6FFF0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
        <!-- Smoothly Curved Parrot Beak -->
        <path d="M12 -6 C21 -5.5 22 4.5 16 8.5 C14.5 9.4 13 8.6 12.6 6.8 L12 3 Z" fill="#FFB800"/>
        <path d="M12.4 2.8 C17 3.5 18.5 7 15.6 8.5 C14.2 9.1 13 8.4 12.6 6.8 Z" fill="#FF6B2B"/>
        <!-- Cel-shaded yellow wing -->
        ${shadedWing(-1, 5, 8.2, 5.2, -4, '#FFE066', '#E09F00', '#FFF8D6')}
        <!-- Crisp eye -->
        ${birdEye(6.5, -4, 3.4, '#FFB800')}
        ${renderProp(prop, 2, -18)}
      `;

    // 3. Curvy-Crested Round Golden Bird with Cel-Shaded Blue Wing
    case 'spiky':
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Softly rounded turquoise tuft feathers (zero sharp triangles!) -->
        <g>
          <rect x="-8.5" y="-19" width="5.5" height="10" rx="2.75" fill="#00B4D8" transform="rotate(-18 -6 -13)"/>
          <rect x="-1.5" y="-21" width="6" height="11" rx="3" fill="#48CAE4"/>
          <rect x="5" y="-18.5" width="5.5" height="10" rx="2.75" fill="#00B4D8" transform="rotate(18 7.5 -13)"/>
        </g>
        <!-- Round sunny body with warm shading & Pip-grade belly -->
        <circle cx="0" cy="1" r="14.5" fill="#FFC800"/>
        ${birdBellySheen(4.8, 4.5, 6.8, 8.5, -3, -8.5)}
        <path d="M-12 7 C-4 16 10 15 13 4 C8 11 -4 12 -12 7 Z" fill="#E88D00" opacity="0.55"/>
        <path d="M-7 -9 C-2 -13 5 -12 8 -8" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"/>
        <!-- Cel-shaded blue curved wing -->
        ${shadedWing(-4.5, 4, 9.2, 5.6, -6, '#0096C7', '#005F8A', '#90E0EF')}
        <!-- Eye & stubby rounded orange beak -->
        ${birdEye(7, -3, 3.5, '#00B4D8')}
        ${softBeak(12.8, -1, 6.8, 5.2, '#FF8C42', '#D95D18')}
        ${renderProp(prop, 1, -22)}
      `;

    // 4. Dramatic Fanned-Crest Coral Hoopoe (curvy tail, cel-shaded wing & rounded beak)
    case 'hoopoe':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- 3-feather rounded tipped crest -->
        <g>
          <rect x="-3" y="-22" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(-24 0 -10)"/>
          <circle cx="-6" cy="-19" r="2.2" fill="#800F2F"/>
          <rect x="0" y="-24" width="5" height="15" rx="2.5" fill="#FF4D6D"/>
          <circle cx="2.5" cy="-22" r="2.2" fill="#800F2F"/>
          <rect x="4" y="-21" width="5" height="14" rx="2.5" fill="#FF4D6D" transform="rotate(24 6 -10)"/>
          <circle cx="10" cy="-18" r="2.2" fill="#800F2F"/>
        </g>
        <!-- Softly curved horizontal body & rounded tail (zero pointy corners!) -->
        <path d="M-19 10 C-22 6 -18 0 -11 -2 C-4 -8 10 -9 13 1 C15 11 4 16 -12 14 C-16 14 -18 12 -19 10 Z" fill="#FF4D6D"/>
        ${birdBellySheen(4.5, 5, 6.2, 6.8, -1, -4.5)}
        <path d="M-17 10 C-5 15 9 12 12 4 C8 10 -4 11 -17 10 Z" fill="#A4133C" opacity="0.5"/>
        <path d="M-7 -4 C-1 -7 6 -7 9 -3" stroke="#FF99AC" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.65"/>
        <!-- Cel-shaded crimson wing -->
        ${shadedWing(-3.5, 4, 9.2, 5.2, -4, '#C9184A', '#800F2F', '#FF758F')}
        <!-- Eye & softly rounded beak -->
        ${birdEye(7.5, -1.5, 3.2, '#FFC857')}
        ${softBeak(12, -0.5, 7.6, 4.4, '#FFB800', '#D97706')}
        ${renderProp(prop, 4, -24)}
      `;

    // 5. Royal Blue Peacock with Emerald Crown, Rounded Plume Tail & Cel-Shaded Lime Wing
    case 'peacock':
      return `
        ${feet('#FF9F1C', 15, 4.5)}
        <!-- Emerald 3-lobe crown -->
        <circle cx="-4" cy="-21" r="3.4" fill="#00E07A"/>
        <circle cx="1" cy="-23" r="3.8" fill="#7CFF6B"/>
        <circle cx="6" cy="-21" r="3.4" fill="#00E07A"/>
        <!-- Softly rounded sweeping tail -->
        <path d="M-8 5 C-17 6 -24 10 -22 15 C-20 18 -13 17 -4 13 Z" fill="#185ADB"/>
        <path d="M-9 9 C-16 11 -21 13 -21 15 C-18 17 -12 16 -5 13 Z" fill="#0E388F" opacity="0.5"/>
        <!-- Tall upright neck + rounded body -->
        <path d="M-4 -18 C2 -18 6 -14 6 -8 L10 5 C12 14 -2 17 -10 10 C-13 6 -10 -1 -5 -7 Z" fill="#3A86FF"/>
        ${birdBellySheen(3.5, 5.5, 5.0, 6.8, 0, -14)}
        <path d="M-9 9 C-2 16 9 14 10 6 C4 12 -3 12 -9 9 Z" fill="#1B4DB8" opacity="0.5"/>
        <!-- Cel-shaded vibrant lime wing -->
        ${shadedWing(-2, 6, 9, 5.4, 8, '#7CFF6B', '#00A859', '#D9FFD1')}
        <!-- Eye & softly rounded beak -->
        ${birdEye(2, -13, 2.8, '#00F5D4')}
        ${softBeak(5.2, -12, 6.4, 4.0, '#FFB800', '#D97706')}
        ${renderProp(prop, 1, -26)}
      `;

    // 6. Tall Scarlet Crane / Striped-Neck Bird (curvy back, rounded crest & cel-shaded wing)
    case 'crane':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Softly rounded back & tall slender neck (zero sharp corners!) -->
        <path d="M-16 10 C-19 6 -15 0 -9 -2 C-4 -3 0 -5 1 -10 L1 -22 C1 -26 9 -26 9 -22 L9 4 C9 14 -5 16 -14 13 C-16 12 -16 11 -16 10 Z" fill="#FF3D5A"/>
        <path d="M-14 10 C-4 15 8 13 9 4 C4 11 -5 12 -14 10 Z" fill="#B5173B" opacity="0.48"/>
        <!-- Golden neck stripes + Pip-grade belly sheen -->
        <rect x="1" y="-14" width="8" height="2.6" rx="1.2" fill="#FFB800"/>
        <rect x="1" y="-9" width="8" height="2.6" rx="1.2" fill="#FFB800"/>
        ${birdBellySheen(2.5, 6, 4.8, 5.5, 4, -22)}
        <!-- Cel-shaded golden wing -->
        ${shadedWing(-2.5, 5, 8.2, 5.0, -5, '#FFB800', '#D97706', '#FFF3B0')}
        <!-- Softly rounded crest tuft, eye & rounded beak -->
        <ellipse cx="5" cy="-26.5" rx="3.2" ry="3.6" fill="#FF8C42"/>
        ${birdEye(5.5, -20, 2.7, '#00F5D4')}
        ${softBeak(8.8, -19.5, 6.2, 3.6, '#FFE066', '#E09F00')}
        ${renderProp(prop, 5, -30)}
      `;

    // 7. Super Plump Golden Chick with Rounded Tuft & Cel-Shaded Orange Wing
    case 'chick':
      return `
        ${feet('#FF6B2B', 14, 4.5)}
        <!-- Plump teardrop body + Pip-grade belly sheen -->
        <path d="M-15 4 C-16 16 12 18 14 4 C16 -8 10 -16 3 -16 C-4 -16 -6 -8 -8 -6 C-13 -6 -15 -1 -15 4 Z" fill="#FFC800"/>
        ${birdBellySheen(4.5, 5.5, 6.2, 7.6, 2, -12)}
        <path d="M-14 8 C-10 16 10 17 13 6 C7 13 -6 13 -14 8 Z" fill="#E88D00" opacity="0.5"/>
        <!-- Cel-shaded warm orange wing -->
        ${shadedWing(-4, 5, 8.2, 5.2, -6, '#FF6B2B', '#C94414', '#FFB88C')}
        <!-- Soft rounded head tuft -->
        <ellipse cx="1.5" cy="-17.5" rx="2.8" ry="3.8" fill="#FF6B2B" transform="rotate(-18 1.5 -17.5)"/>
        <!-- Eye & softly rounded beak -->
        ${birdEye(6.5, -9, 3.1, '#FF6B2B')}
        ${softBeak(11, -8, 6.0, 4.2, '#FF6B2B', '#C94414')}
        ${renderProp(prop, 4, -22)}
      `;

    // 8. Emerald Fan-Tail Bird with Rounded Coral Tail & Cel-Shaded Teal Wing
    case 'fantail':
      return `
        ${feet('#FFB800', 14, 4.5)}
        <!-- Giant Softly Rounded Fanned Coral Tail -->
        <g transform="translate(-8, 2)">
          <rect x="-15" y="-12" width="7" height="16" rx="3.5" fill="#FF6B9D" transform="rotate(-42 -6 0)"/>
          <rect x="-11" y="-15" width="7" height="17" rx="3.5" fill="#FF4D79" transform="rotate(-22 -4 0)"/>
          <rect x="-6" y="-15" width="7" height="16" rx="3.5" fill="#FF85A1" transform="rotate(-4 -2 0)"/>
        </g>
        <!-- Emerald upright body + Pip-grade belly sheen -->
        <path d="M-10 6 C-10 16 10 16 11 4 L11 -12 C11 -18 1 -18 1 -12 L1 0 C-5 0 -10 2 -10 6 Z" fill="#00C875"/>
        ${birdBellySheen(4.2, 5.5, 4.8, 6.8, 4.5, -14)}
        <path d="M-9 9 C-5 15 8 15 10 6 C4 12 -4 12 -9 9 Z" fill="#00854E" opacity="0.48"/>
        <!-- Cel-shaded teal wing -->
        ${shadedWing(0.5, 5.5, 8.2, 5.0, -4, '#00F5D4', '#00A896', '#C4FFFF')}
        <!-- Eye & softly rounded beak -->
        ${birdEye(7, -11, 2.9, '#FF5E7E')}
        ${softBeak(10.8, -10, 6.0, 4.0, '#FFB800', '#D97706')}
        ${renderProp(prop, 6, -22)}
      `;

    // 9. Curvy Crimson Cardinal with Soft Swept Crest, Rounded Back & Cel-Shaded Wing
    case 'cardinal':
      return `
        ${feet('#FFB800', 14, 4)}
        <!-- Softly rounded swept-back crest feather (zero sharp spike!) -->
        <rect x="-7" y="-21" width="6.5" height="13" rx="3.25" fill="#FF4D79" transform="rotate(-38 -3 -14)"/>
        <!-- Curvy rounded cardinal body (zero sharp back corner!) -->
        <path d="M-15 8 C-18 4 -15 -3 -8 -9 C0 -16 12 -11 12 0 C12 12 0 16 -10 14 C-13 13 -14 11 -15 8 Z" fill="#D90429"/>
        ${birdBellySheen(4.5, 4, 5.8, 7.2, 0, -9)}
        <path d="M-13 10 C-2 15 10 11 11 2 C7 10 -3 12 -13 10 Z" fill="#8D021B" opacity="0.5"/>
        <path d="M-4 -9 C1 -12 7 -11 9 -7" stroke="#FF758F" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.6"/>
        <!-- Cel-shaded bright coral wing -->
        ${shadedWing(-4.5, -0.5, 8.6, 5.2, -14, '#FF5D8F', '#C9184A', '#FFB3C6')}
        <!-- Eye & softly rounded bold beak -->
        ${birdEye(6.5, -5, 3.4, '#FFC857')}
        ${softBeak(11.2, -3, 7.2, 5.4, '#FF8C42', '#D95D18')}
        ${renderProp(prop, 3, -22)}
      `;

    // 10. Excited Flapping Sunny Bird with Cel-Shaded Mint Wings & Soft Beak
    case 'flapping':
      return `
        ${feet('#FF6B2B', 14, 4)}
        <!-- Twin raised cel-shaded rounded mint wings -->
        <g class="kz-wing-flap">
          <path d="M-2 -4 C-10 -8 -18 -14 -16 -18 C-12 -22 -2 -17 3 -6 Z" fill="#00E5B8"/>
          <path d="M-4 -6 C-10 -10 -15 -14 -14 -16 C-10 -16 -4 -12 1 -6 Z" fill="#009E7E" opacity="0.45"/>
        </g>
        <g class="kz-wing-flap-alt">
          <path d="M1 -4 C-4 -10 -9 -17 -6 -20 C-1 -22 6 -15 6 -4 Z" fill="#72EFDD"/>
          <path d="M1 -6 C-2 -11 -5 -16 -4 -18 C-1 -17 3 -12 4 -5 Z" fill="#00B4A0" opacity="0.4"/>
        </g>
        <!-- Cheerful rounded body + Pip-grade belly sheen -->
        <path d="M-14 2 C-15 14 6 18 14 6 C18 0 14 -8 6 -8 C0 -8 -6 -2 -12 -1 C-14 -1 -14 0 -14 2 Z" fill="#FFC800"/>
        ${birdBellySheen(4.5, 5.5, 6.2, 6.2, 6, -5)}
        <path d="M-12 6 C-6 16 8 16 13 6 C6 12 -5 12 -12 6 Z" fill="#E88D00" opacity="0.48"/>
        <!-- Soft rounded tuft, eye & rounded beak -->
        <ellipse cx="10.5" cy="-10" rx="2.6" ry="3.8" fill="#FF8C42" transform="rotate(18 10.5 -10)"/>
        ${birdEye(9.5, -2, 3.1, '#00E5B8')}
        ${softBeak(13.8, 0.5, 6.8, 4.8, '#FF6B2B', '#C94414')}
        ${renderProp(prop, 8, -18)}
      `;

    // 11. Noble Navy Bird with Elizabethan Ruff, Feathered Cap & Cel-Shaded Wing
    case 'noble':
      return `
        ${feet('#FF6B2B', 15, 4.5)}
        <!-- Deep navy rounded body + Pip-grade belly sheen -->
        <path d="M-14 2 C-14 16 10 17 11 3 L11 -12 C11 -18 0 -18 0 -12 L0 0 C-6 0 -14 0 -14 2 Z" fill="#1B2A4A"/>
        ${birdBellySheen(4.2, 5.5, 5.2, 6.8, 3.5, -14)}
        <path d="M-12 8 C-7 15 8 15 10 6 C4 12 -6 12 -12 8 Z" fill="#0D1629" opacity="0.55"/>
        <!-- Cel-shaded royal-slate wing -->
        ${shadedWing(-3.5, 6.5, 8.2, 4.8, -6, '#2E4370', '#121E38', '#7A99D6')}
        <!-- White ruffled collar -->
        <rect x="-3" y="-4" width="16" height="6" rx="3" fill="#FFFFFF"/>
        <!-- Jaunty pink cap & curved feather -->
        <path d="M-1 -15 C0 -23 11 -23 12 -15 Z" fill="#FF4D79"/>
        <path d="M2 -19 Q-4 -23 -8 -23" stroke="#FFF3D1" stroke-width="2.8" stroke-linecap="round" fill="none"/>
        <!-- Eye & softly rounded coral beak -->
        ${birdEye(7, -10, 2.9, '#4DC7EB')}
        ${softBeak(10.8, -9, 6.2, 4.2, '#FF4D79', '#C9184A')}
        ${renderProp(prop, 6, -26)}
      `;

    // 12. Hooded Indigo-Crimson Owl / Explorer Bird (rounded tail, cel-shaded wing & soft beak)
    case 'owl':
    default:
      return `
        ${feet('#FF8C42', 14, 4.5)}
        <!-- Softly rounded tail -->
        <path d="M-10 6 C-17 7 -22 11 -20 15 C-18 17 -13 16 -9 14 Z" fill="#3A0CA3"/>
        <!-- Upright indigo body + Pip-grade belly sheen -->
        <path d="M-12 4 C-12 16 10 16 11 4 L11 -10 C11 -18 -1 -18 -1 -10 L-1 0 C-7 0 -12 2 -12 4 Z" fill="${bodyColor || '#4361EE'}"/>
        ${birdBellySheen(4.2, 5, 5.2, 7.2, 3, -14)}
        <path d="M-10 9 C-5 15 8 15 10 6 C4 12 -4 12 -10 9 Z" fill="#1B2A7A" opacity="0.48"/>
        <!-- Crimson hood -->
        <path d="M-2 -10 C-2 -19 12 -19 12 -10 C12 -6 -2 -6 -2 -10 Z" fill="#E63946"/>
        <!-- Cel-shaded folded wing -->
        ${shadedWing(-2, 5.5, 8.2, 5.2, -6, wingColor || '#FF4D79', '#800F2F', '#FFB3C6')}
        <!-- Eye & softly rounded beak -->
        ${birdEye(6.5, -11, 2.9, '#FFC857')}
        ${softBeak(10.8, -10, 6.0, 4.0, beakColor || '#FFB800', '#D97706')}
        ${renderProp(prop, 5, -22)}
      `;
  }
}
