// Detailed Kurzgesagt-style cantering horse (#019 Domestication of the Horse)
// Flat vector shapes with cel shading, a rim light along the back, layered mane & tail,
// and jointed legs (shoulder/hip + knee/hock) animated with a real canter sequence.
// Every animated <g> sits inside a separate positioning <g>; joint pivots are the local
// origin (transform-box: view-box; transform-origin: 0 0) so nothing jitters.

const COAT = '#C9713A';
const COAT_LIGHT = '#EE9F5E';
const COAT_SHADE = '#9C4E24';
const COAT_DEEP = '#6E3318';
const FAR_COAT = '#9A4D25';
const FAR_SHADE = '#7A3A1C';
const MANE = '#3B1A10';
const MANE_MID = '#5E2C18';
const MANE_HI = '#8F5230';
const HOOF = '#2A1610';
const MUZZLE = '#E9B48A';
const SOCK = '#F6E7D2';

// One jointed leg. `hind` uses a backward-pointing hock and a beefier thigh.
function leg(px, py, { far = false, hind = false, delay = 0, sock = false }) {
  const fill = far ? FAR_COAT : COAT;
  const shade = far ? FAR_SHADE : COAT_SHADE;
  const upper = hind
    ? `<path d="M-11 -4 C-13 8 -10 18 -6 26 L6 26 C9 16 11 6 10 -4 Z" fill="${fill}"/>
       <path d="M3 -2 C7 6 7 16 5 26 L1 26 C3 16 3 8 1 0 Z" fill="${shade}" opacity="0.55"/>`
    : `<path d="M-8 -2 C-9 8 -7 18 -5 26 L5 26 C6.5 18 8.5 8 8 -2 Z" fill="${fill}"/>
       <path d="M3 0 C5 8 5 18 4 26 L1 26 C2 18 2.5 8 1 0 Z" fill="${shade}" opacity="0.5"/>`;
  const lower = `
      <circle cx="0" cy="0" r="${hind ? 5.6 : 5}" fill="${fill}"/>
      <path d="M-4.2 0 C-3.8 8 -3.6 14 -4 19 L4 19 C3.6 14 3.8 8 4.2 0 Z" fill="${fill}"/>
      <path d="M1.6 1 C2.4 8 2.4 14 2 19 L4 19 C3.6 14 3.8 8 4.2 0 Z" fill="${shade}" opacity="0.5"/>
      ${sock ? `<path d="M-4.1 12 C-1.4 10.6 1.4 10.6 4.1 12 L4.3 21 L-4.3 21 Z" fill="${SOCK}"/>` : ''}
      <ellipse cx="0" cy="20" rx="5" ry="3.4" fill="${sock ? SOCK : fill}"/>
      <path d="M-5 21 L5 21 C6 23.4 6.4 25.6 6 27.6 L-6 27.6 C-6.4 25.6 -6 23.4 -5 21 Z" fill="${HOOF}"/>
      <path d="M-4.4 22.4 L1 22.4" stroke="#5A3626" stroke-width="1.2" stroke-linecap="round"/>`;
  const kind = hind ? 'hind' : 'front';
  return `
    <g transform="translate(${px}, ${py})">
      <g class="kz-horse-leg kz-horse-${kind}-upper" style="animation-delay:${delay}s">
        ${upper}
        <g transform="translate(0, 26)">
          <g class="kz-horse-leg kz-horse-${kind}-lower" style="animation-delay:${delay}s">
            ${lower}
          </g>
        </g>
      </g>
    </g>`;
}

export function kzHorse(x, y, accent = '#00D4E6') {
  return `
  <g transform="translate(${x}, ${y})">
    <!-- Soft contact shadow that breathes with the canter -->
    <g transform="translate(0, 58)">
      <ellipse class="kz-horse-shadow" cx="0" cy="0" rx="62" ry="5.5" fill="#050B18" opacity="0.3"/>
    </g>
    <!-- Kicked-up dust puffs behind the hind hooves -->
    <g transform="translate(-58, 54)">
      <circle class="kz-horse-dust" cx="0" cy="0" r="5" fill="#E9C9A0" opacity="0"/>
      <circle class="kz-horse-dust" style="animation-delay:-0.3s" cx="-9" cy="-3" r="3.6" fill="#F3DDBE" opacity="0"/>
      <circle class="kz-horse-dust" style="animation-delay:-0.6s" cx="-16" cy="1" r="2.8" fill="#E9C9A0" opacity="0"/>
    </g>

    <g class="kz-horse-bob">
      <!-- Far-side legs (darker, behind the body) -->
      ${leg(-30, 2, { far: true, hind: true, delay: -0.08 })}
      ${leg(26, 4, { far: true, delay: -0.5 })}

      <!-- Flowing layered tail -->
      <g transform="translate(-46, -20)">
        <g class="kz-horse-tail">
          <path d="M0 -2 C-14 -8 -28 -2 -32 12 C-36 26 -32 40 -24 48 C-26 36 -22 26 -16 20 C-18 30 -14 38 -8 42 C-10 30 -8 18 -2 10 C0 6 2 2 0 -2 Z" fill="${MANE}"/>
          <path d="M-4 0 C-16 0 -24 10 -26 24 C-27 32 -26 38 -24 44" stroke="${MANE_MID}" stroke-width="3" stroke-linecap="round" fill="none"/>
          <path d="M-6 2 C-14 6 -18 14 -19 24" stroke="${MANE_HI}" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.75"/>
          <path d="M-4 8 C-8 14 -10 22 -9 30" stroke="${MANE_MID}" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        </g>
      </g>

      <!-- Barrel, haunch & chest -->
      <path d="M-50 -10 C-52 -28 -36 -36 -18 -32 C0 -29 18 -32 32 -30 C46 -28 53 -14 49 0 C46 12 36 18 22 18 L-22 18 C-38 18 -50 8 -50 -10 Z" fill="${COAT}"/>
      <!-- Cel-shaded belly -->
      <path d="M-47 4 C-40 16 -26 19 -10 19 L22 19 C34 19 44 12 48 2 C38 12 20 13 0 12 C-20 11 -37 10 -47 4 Z" fill="${COAT_SHADE}"/>
      <!-- Muscle definition: haunch & shoulder -->
      <path d="M-44 -14 C-40 -24 -28 -26 -22 -18 C-18 -12 -20 -2 -26 4" stroke="${COAT_SHADE}" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
      <path d="M30 -22 C24 -10 25 2 31 10" stroke="${COAT_SHADE}" stroke-width="2.2" stroke-linecap="round" fill="none" opacity="0.5"/>
      <!-- Sunlit rim along the back -->
      <path d="M-46 -20 C-40 -31 -22 -32 -6 -30 C10 -29 22 -31 32 -30" stroke="${COAT_LIGHT}" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.85"/>
      <path d="M-46 -12 C-44 -18 -38 -24 -32 -25" stroke="#FFD3A1" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.6"/>

      <!-- Woven saddle blanket with girth strap & tassels -->
      <path d="M2 -6 L2 18" stroke="${MANE_MID}" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M-14 -32 C-4 -33.5 8 -33.5 17 -32 C18.5 -24 19 -14 18 -6 C6 -2.5 -6 -2.5 -16 -6 C-16.5 -14 -16 -24 -14 -32 Z" fill="${accent}"/>
      <path d="M4 -33 C9 -33 13 -32.6 17 -32 C18.5 -24 19 -14 18 -6 C14 -4.6 10 -3.8 6 -3.4 C8 -12 7 -24 4 -33 Z" fill="#071021" opacity="0.16"/>
      <path d="M-15 -24 C-4 -25.5 8 -25.5 18.4 -24" stroke="#FFE066" stroke-width="2.6" stroke-linecap="round" fill="none"/>
      <path d="M-15.6 -15 C-4 -16.5 8 -16.5 18.8 -15" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/>
      <path d="M-12 -20 L-8 -18 L-4 -20 L0 -18 L4 -20 L8 -18 L12 -20" stroke="#FF4D79" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      ${[-12, -6, 0, 6, 12].map((tx) => `<circle cx="${tx}" cy="${-3.4 + Math.abs(tx) * 0.06}" r="1.9" fill="#FFE066"/>`).join('')}

      <!-- Arched neck -->
      <path d="M20 -28 C25 -46 37 -62 51 -71 C60 -74 67 -67 65 -58 C61 -46 53 -30 47 -10 C41 -3 30 -5 25 -12 Z" fill="${COAT}"/>
      <path d="M65 -58 C61 -46 53 -30 47 -10 C45 -21 49 -40 59 -56 Z" fill="${COAT_SHADE}" opacity="0.6"/>
      <path d="M40 -52 C36 -42 34 -30 34 -18" stroke="${COAT_SHADE}" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.4"/>

      <!-- Head (nods gently with the stride) -->
      <g transform="translate(56, -62)">
        <g class="kz-horse-head">
          <g transform="translate(-56, 62)">
            <!-- Far ear -->
            <path d="M53 -75 C51 -85 53 -91 57 -93 C59.5 -87 59.5 -81 57.5 -75 Z" fill="${COAT_SHADE}"/>
            <!-- Skull & long tapered face -->
            <path d="M49 -70 C53 -80 66 -83 74 -75 C80 -69 88 -57 92.5 -49 C95.5 -43 92.5 -36 86 -36 C80 -36 74 -40 68 -46 C60 -54 51 -60 49 -70 Z" fill="${COAT}"/>
            <path d="M74 -75 C80 -69 88 -57 92.5 -49 C90 -52 84 -60 76 -68 C72 -72 66 -76 60 -77 C64 -79 70 -78 74 -75 Z" fill="${COAT_LIGHT}" opacity="0.7"/>
            <!-- Jaw / cheek shading -->
            <path d="M55 -58 C60 -50 68 -45 75 -45 C70 -48 64 -53 60 -60 Z" fill="${COAT_SHADE}" opacity="0.55"/>
            <circle cx="62" cy="-60" r="6.5" fill="${COAT_SHADE}" opacity="0.28"/>
            <!-- White blaze down the face -->
            <path d="M68 -74 C72 -68 78 -60 84 -52 C82 -51 80 -51 79 -52 C74 -59 70 -66 66 -72 Z" fill="${SOCK}" opacity="0.92"/>
            <!-- Soft muzzle -->
            <path d="M80 -52 C86 -54.5 93.5 -50.5 93.5 -44 C93.5 -38 88.5 -35 84 -36 C79 -37 76 -42 77 -47 C77.6 -49.6 78.6 -51 80 -52 Z" fill="${MUZZLE}"/>
            <ellipse cx="88.6" cy="-46" rx="1.7" ry="2.6" fill="${COAT_DEEP}" transform="rotate(-24 88.6 -46)"/>
            <path d="M82 -38.4 Q86 -39.6 89.6 -38.6" stroke="${COAT_DEEP}" stroke-width="1.4" stroke-linecap="round" fill="none"/>
            <!-- Halter (accent) with brass ring & lead rope -->
            <path d="M61 -77 C63 -69 67 -62 74 -57.6" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74 -57.6 C79 -52 84.6 -50.4 91 -52.4" stroke="${accent}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M74 -57.6 C72 -53 71 -49 72 -45" stroke="${accent}" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <circle cx="74.6" cy="-56.8" r="2.4" fill="#FFE066" stroke="#C98A00" stroke-width="0.8"/>
            <path d="M72.4 -45 C70 -36 66 -28 58 -24 C54 -22 50 -23 48 -26" stroke="#E9C46A" stroke-width="2" stroke-linecap="round" fill="none"/>
            <!-- Expressive eye with lid & catchlight -->
            <ellipse cx="65.6" cy="-67.6" rx="3.5" ry="3.9" fill="#1A0E0A"/>
            <circle cx="66.9" cy="-69" r="1.3" fill="#FFFFFF"/>
            <circle cx="64.6" cy="-66.2" r="0.6" fill="#FFFFFF" opacity="0.7"/>
            <path d="M61.4 -71.6 Q65.6 -74.6 69.8 -71.4" stroke="${COAT_DEEP}" stroke-width="1.3" stroke-linecap="round" fill="none"/>
            <!-- Near ear with inner shading -->
            <path d="M57.5 -76 C57.5 -88 61.5 -94.5 66 -96.5 C67 -88 66 -82 63 -75 Z" fill="${COAT}"/>
            <path d="M60.2 -78 C60.8 -86 62.8 -90.5 64.6 -92.4 C65 -86.4 64 -82 62.4 -78 Z" fill="${COAT_DEEP}" opacity="0.55"/>
            <!-- Forelock -->
            <path d="M58 -79 C64 -80 70 -77 71 -71 C68 -73.6 64 -74 61 -72 C62 -75 60 -77 58 -79 Z" fill="${MANE}"/>
          </g>
        </g>
      </g>

      <!-- Layered flowing mane along the crest -->
      <g transform="translate(56, -78)">
        <g class="kz-horse-mane">
          <g transform="translate(-56, 78)">
            <path d="M57 -79 C45 -75 35 -63 29 -49 C25 -41 20 -35 13 -29 C19 -26.5 25 -28 29.5 -32 C27.5 -26 29.5 -22 34 -19.5 C34 -27.5 37.5 -35.5 40 -41.5 C40 -35.5 43.5 -31.5 48 -31.5 C46 -41.5 48 -53.5 54 -61.5 C54 -57.5 57.5 -55.5 60.5 -55.5 C58.5 -63.5 60.5 -72 57 -79 Z" fill="${MANE}"/>
            <path d="M53 -73 C43 -65 35 -53 31 -41" stroke="${MANE_MID}" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path d="M51 -71 C45 -65 41 -59 38 -51" stroke="${MANE_HI}" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.8"/>
            <path d="M55 -66 C51 -60 49 -54 48.5 -46" stroke="${MANE_MID}" stroke-width="2" stroke-linecap="round" fill="none"/>
          </g>
        </g>
      </g>

      <!-- Near-side legs (in front of the body) -->
      ${leg(-38, 4, { hind: true, delay: -0.18, sock: true })}
      ${leg(32, 6, { delay: -0.6 })}
    </g>
  </g>`;
}
