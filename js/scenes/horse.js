// True Kurzgesagt-style flat-geometric Horse (#019 Domestication of the Horse)
// Built strictly from clean geometric primitives (circles, pills, arches, flat color blocks),
// crisp two-tone flat shading, scalloped geometric mane/tail, and the signature deadpan-cute
// white-circle + dark-dot Kurzgesagt eye — zero realistic muscle strokes, eyebrows, or mouths.

const COAT = '#E8743B';       // vibrant warm Kurzgesagt chestnut-orange
const COAT_HI = '#FF9F5A';    // crisp sunlit top edge
const COAT_SHADE = '#C25325'; // flat underside/rump shadow
const FAR_COAT = '#9E3E1C';   // far-side legs & far ear
const MUZZLE = '#FFD7B5';     // clean geometric cream snout cap
const MUZZLE_SHADE = '#F0B68A';
const MANE = '#3B182C';       // deep Kurzgesagt plum-brown
const MANE_ALT = '#612543';   // layered flat mane band
const HOOF = '#1F1329';       // dark cosmic-navy hoof
const SOCK = '#FFF3E0';       // crisp white ankle band

function kzLeg(px, py, { far = false, hind = false, delay = 0, sock = false }) {
  const fill = far ? FAR_COAT : COAT;
  const shade = far ? '#7D2E14' : COAT_SHADE;
  const kind = hind ? 'hind' : 'front';
  const w = hind ? 11 : 9.5;
  const hw = w / 2;

  return `
    <g transform="translate(${px}, ${py})">
      <g class="kz-horse-leg kz-horse-${kind}-upper" style="animation-delay:${delay}s">
        <!-- Clean geometric pill upper leg -->
        <rect x="${-hw}" y="-4" width="${w}" height="28" rx="${hw}" fill="${fill}"/>
        <rect x="${hw - 3}" y="-2" width="3" height="24" rx="1.5" fill="${shade}" opacity="0.45"/>
        <g transform="translate(0, 21)">
          <g class="kz-horse-leg kz-horse-${kind}-lower" style="animation-delay:${delay}s">
            <!-- Clean geometric pill lower leg + flat hoof block -->
            <rect x="-4.2" y="-3" width="8.4" height="24" rx="4.2" fill="${fill}"/>
            ${sock ? `<rect x="-4.3" y="10" width="8.6" height="9" rx="2" fill="${SOCK}"/>` : ''}
            <path d="M-4.8 18.5 L4.8 18.5 L5.6 25.5 C5.6 26.8 4.6 27.6 3.2 27.6 L-3.6 27.6 C-4.8 27.6 -5.4 26.8 -5.2 25.5 Z" fill="${HOOF}"/>
          </g>
        </g>
      </g>
    </g>`;
}

export function kzHorse(x, y, accent = '#00D4E6') {
  return `
  <g transform="translate(${x}, ${y})">
    <!-- Ground contact shadow -->
    <g transform="translate(0, 56)">
      <ellipse class="kz-horse-shadow" cx="0" cy="0" rx="54" ry="5.5" fill="#050B18" opacity="0.32"/>
    </g>
    <!-- Crisp Kurzgesagt circular dust puffs -->
    <g transform="translate(-56, 52)">
      <circle class="kz-horse-dust" cx="0" cy="0" r="5" fill="#FFE0A3" opacity="0"/>
      <circle class="kz-horse-dust" style="animation-delay:-0.3s" cx="-10" cy="-3" r="3.5" fill="#FFF3D1" opacity="0"/>
      <circle class="kz-horse-dust" style="animation-delay:-0.6s" cx="-18" cy="1" r="2.6" fill="#FFE0A3" opacity="0"/>
    </g>

    <g class="kz-horse-bob">
      <!-- Far-side legs -->
      ${kzLeg(-28, 6, { far: true, hind: true, delay: -0.08 })}
      ${kzLeg(26, 6, { far: true, delay: -0.48 })}

      <!-- Geometric scalloped Kurzgesagt tail (overlapping circles/pills) -->
      <g transform="translate(-44, -14)">
        <g class="kz-horse-tail">
          <path d="M2 -4 C-18 -10 -34 2 -32 22 C-31 32 -24 38 -16 36 C-20 26 -16 14 -6 8 C-2 5 2 2 2 -4 Z" fill="${MANE}"/>
          <circle cx="-24" cy="24" r="9.5" fill="${MANE}"/>
          <circle cx="-18" cy="12" r="8" fill="${MANE_ALT}"/>
          <circle cx="-23" cy="24" r="4.5" fill="${MANE_ALT}"/>
        </g>
      </g>

      <!-- Clean geometric stadium/pill barrel -->
      <rect x="-46" y="-26" width="90" height="44" rx="22" fill="${COAT}"/>
      <!-- Crisp flat cel-shaded lower crescent -->
      <path d="M-41 4 C-32 15 -14 18 0 18 L22 18 C34 18 42 11 44 0 C34 10 18 11 0 11 C-18 11 -33 10 -41 4 Z" fill="${COAT_SHADE}"/>
      <!-- Crisp flat sunlit top pill band -->
      <rect x="-32" y="-24" width="54" height="5.5" rx="2.75" fill="${COAT_HI}" opacity="0.72"/>
      <!-- Subtle organic rump dapple patches (breaks mathematical symmetry) -->
      <ellipse cx="-29" cy="-11" rx="8.5" ry="6.8" fill="${COAT_HI}" opacity="0.24" transform="rotate(-12 -29 -11)"/>
      <circle cx="-18" cy="-4" r="3.4" fill="${COAT_HI}" opacity="0.2"/>

      <!-- Geometric Kurzgesagt saddle blanket & girth (slight natural drape tilt) -->
      <rect x="-2" y="-6" width="6" height="24" rx="3" fill="${MANE}"/>
      <g transform="rotate(-1.8 0 -14)">
        <rect x="-18" y="-28" width="38" height="28" rx="9" fill="${accent}"/>
        <!-- Crisp right-half shadow on blanket -->
        <path d="M2 -28 L11 -28 C16 -28 20 -24 20 -19 L20 -9 C20 -4 16 0 11 0 L2 0 Z" fill="#071021" opacity="0.16"/>
        <!-- Geometric stripe + subtly varied dot pattern -->
        <rect x="-18" y="-19" width="38" height="5" fill="#FFE066"/>
        <rect x="-18" y="-10" width="38" height="3.2" fill="#FF4D79"/>
        <circle cx="-11.4" cy="-3.2" r="2.3" fill="#FFE066"/>
        <circle cx="-3.1" cy="-3.8" r="2.0" fill="#FFFFFF"/>
        <circle cx="4.3" cy="-3.3" r="2.2" fill="#FFE066"/>
        <circle cx="11.8" cy="-3.9" r="2.1" fill="#FFFFFF"/>
      </g>

      <!-- Clean angled column neck -->
      <path d="M20 -22 L38 -64 C41 -71 50 -73 56 -69 C62 -65 63 -56 59 -49 L44 -10 C40 0 24 0 20 -10 Z" fill="${COAT}"/>
      <!-- Flat shadow strip along front of neck -->
      <path d="M56 -69 C62 -65 63 -56 59 -49 L44 -10 C41 -4 36 -2 33 -3 L50 -52 C53 -59 54 -65 56 -69 Z" fill="${COAT_SHADE}" opacity="0.45"/>

      <!-- Geometric scalloped mane (row of smooth rounded pills along the neck crest) -->
      <g transform="translate(46, -66)">
        <g class="kz-horse-mane">
          <g transform="translate(-46, 66)">
            <circle cx="44.5" cy="-68.5" r="8.6" fill="${MANE}"/>
            <circle cx="37.5" cy="-57.5" r="10.2" fill="${MANE}"/>
            <circle cx="32.4" cy="-46.5" r="9.1" fill="${MANE}"/>
            <circle cx="25.5" cy="-36.5" r="9.6" fill="${MANE}"/>
            <circle cx="21.4" cy="-25.5" r="7.4" fill="${MANE}"/>
            <!-- Inner flat plum highlight pills -->
            <circle cx="41.5" cy="-64" r="4.2" fill="${MANE_ALT}"/>
            <circle cx="35.6" cy="-51.5" r="5.1" fill="${MANE_ALT}"/>
            <circle cx="27.5" cy="-39.5" r="4.3" fill="${MANE_ALT}"/>
          </g>
        </g>
      </g>

      <!-- Cute geometric head (clean rounded pill snout + signature Kurzgesagt circle eye) -->
      <g transform="translate(50, -60)">
        <g class="kz-horse-head">
          <g transform="translate(-50, 60)">
            <!-- Far ear slightly cocked back for natural asymmetry -->
            <path d="M45 -72 C41 -83 45 -89 50 -83 L54 -70 Z" fill="${FAR_COAT}"/>
            <!-- Main rounded geometric head capsule tilted gently downward -->
            <g transform="translate(62, -56) rotate(24)">
              <!-- Head body pill -->
              <rect x="-22" y="-14" width="44" height="26" rx="13" fill="${COAT}"/>
              <!-- Sunlit forehead strip -->
              <rect x="-14" y="-12.5" width="24" height="4.5" rx="2.25" fill="${COAT_HI}" opacity="0.7"/>
              <!-- Clean geometric cream muzzle cap -->
              <path d="M7 -14 L10 -14 C16.8 -14 22 -8.2 22 -1 C22 6.2 16.8 12 10 12 L7 12 C4.5 12 3 6.2 3 -1 C3 -8.2 4.5 -14 7 -14 Z" fill="${MUZZLE}"/>
              <!-- Subtle flat chin shade on muzzle -->
              <path d="M5 6 L19 6 C17 10 13.5 12 10 12 L7 12 C5.8 12 5 9.5 5 6 Z" fill="${MUZZLE_SHADE}" opacity="0.65"/>
              <!-- Cute tiny dot nostril (zero mouth!) -->
              <circle cx="15" cy="-3" r="2.1" fill="${MANE}"/>
              <!-- Simple flat geometric halter band + gold button -->
              <rect x="2" y="-14.5" width="4.2" height="27" rx="2.1" fill="${accent}"/>
              <circle cx="4.1" cy="2" r="3" fill="#FFE066"/>
              <!-- Signature Kurzgesagt deadpan-cute eye: crisp white circle + solid dark dot -->
              <circle cx="-6" cy="-4.5" r="5.4" fill="#FFFFFF"/>
              <circle cx="-4.6" cy="-4.5" r="2.5" fill="#0B132B"/>
            </g>
            <!-- Near ear (clean rounded triangle with flat dark inner triangle) -->
            <path d="M51 -71 C51 -84 57 -89 61 -81 L60 -68 Z" fill="${COAT}"/>
            <path d="M54 -73 C54.5 -80 57 -83 58.5 -79 L58 -71 Z" fill="${MANE}" opacity="0.55"/>
            <!-- Cute rounded geometric forelock tuft -->
            <circle cx="52" cy="-71" r="5.5" fill="${MANE}"/>
            <circle cx="57" cy="-70" r="4.2" fill="${MANE_ALT}"/>
          </g>
        </g>
      </g>

      <!-- Near-side legs -->
      ${kzLeg(-34, 8, { hind: true, delay: -0.2, sock: true })}
      ${kzLeg(32, 8, { delay: -0.6 })}
    </g>
  </g>`;
}
