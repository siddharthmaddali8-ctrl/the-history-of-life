// Bespoke Kurzgesagt Collector-Grade Micro-Storytelling & Environmental Detail Layer
// Enriches all 130 dioramas (Human, Cosmic & Life, Deep Future) with scene-authentic
// flat-vector secondary props, atmospheric rim accents, and living ambient details.
// All coordinates stay strictly inside x:[32..308], y:[26..246] for zero neighbor overlap.

export function renderDioramaRichDetails(event, uid, [c1, c2, c3]) {
  const scene = event.scene || 'science';
  const era = event.era || 'neolithic';
  const id = event.id || 1;

  // Skip scenes already hand-enriched in prehistory.js / monuments.js / Batch 1
  if (id >= 1 && id <= 5) return '';

  // Cosmic & Life + Deep Future bespoke collector details
  if (era === 'cosmic-origin') {
    return `
      <g pointer-events="none" opacity="0.92">
        <circle class="kz-pulse-soft" cx="170" cy="138" r="88" fill="none" stroke="${c2}" stroke-width="1.2" stroke-dasharray="4 9" opacity="0.48"/>
        <ellipse cx="170" cy="138" rx="112" ry="34" transform="rotate(-14 170 138)" fill="none" stroke="${c1}" stroke-width="1.3" stroke-dasharray="6 10" opacity="0.42"/>
        <circle class="kz-twinkle" cx="62" cy="108" r="3.4" fill="#FFF7DC"/>
        <circle class="kz-twinkle" style="animation-delay:0.7s" cx="278" cy="166" r="3.2" fill="${c2}"/>
      </g>`;
  }
  if (era === 'primordial-life') {
    return `
      <g pointer-events="none" opacity="0.9">
        <!-- Rising primordial ocean bubbles & glowing bioluminescent marine snow -->
        <circle class="kz-float-up" cx="68" cy="196" r="5" fill="none" stroke="#7CF7FF" stroke-width="1.6" opacity="0.72"/>
        <circle class="kz-float-up" style="animation-delay:0.6s" cx="272" cy="184" r="4.2" fill="none" stroke="#00F5D4" stroke-width="1.5" opacity="0.68"/>
        <circle class="kz-float-up" style="animation-delay:1.2s" cx="114" cy="216" r="3.2" fill="#7CFF6B" opacity="0.65"/>
        <path d="M46 244 Q64 224 58 206 M294 244 Q276 226 282 208" stroke="#00E07A" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.62"/>
      </g>`;
  }
  if (era === 'age-of-giants') {
    return `
      <g pointer-events="none" opacity="0.9">
        <!-- Prehistoric giant cycad fronds & warm Mesozoic volcanic ash motes -->
        <g transform="translate(56, 240)">
          <path d="M0 0 Q-14 -16 -24 -12 Q-12 -6 -4 0 Z" fill="#00B86B"/>
          <path d="M0 0 Q4 -20 18 -18 Q8 -8 2 0 Z" fill="#7CFF6B"/>
        </g>
        <g transform="translate(286, 240)">
          <path d="M0 0 Q-16 -18 -22 -10 Q-10 -6 -2 0 Z" fill="#009E60"/>
          <path d="M0 0 Q10 -18 22 -14 Q12 -6 2 0 Z" fill="#00E07A"/>
        </g>
        <circle class="kz-float-up" cx="84" cy="154" r="2.6" fill="#FFE066" opacity="0.75"/>
      </g>`;
  }
  if (era === 'unwritten-future' || era === 'deep-future') {
    return `
      <g pointer-events="none" opacity="0.9">
        <!-- Holographic telemetry arcs, Dyson relay nodes & quantum lattice -->
        <path d="M44 196 Q170 144 296 196" fill="none" stroke="${c1}" stroke-width="1.3" stroke-dasharray="5 8" opacity="0.45"/>
        <g transform="translate(58, 188)">
          <polygon points="0,-7 6,0 0,7 -6,0" fill="#00F5D4" opacity="0.82"/>
          <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
        </g>
        <g transform="translate(282, 188)">
          <polygon points="0,-7 6,0 0,7 -6,0" fill="#F15BB5" opacity="0.82"/>
          <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
        </g>
      </g>`;
  }

  switch (scene) {
    case 'culture':
      return `
        <g pointer-events="none">
          <!-- Floating harmonic music/art ribbons, ochre drum & glowing brush sparks -->
          <path class="kz-pulse-soft" d="M56 118 Q94 94 128 112 M212 108 Q250 88 286 114" stroke="${c2}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.58"/>
          <g transform="translate(56, 232)">
            <ellipse cx="0" cy="8" rx="14" ry="4" fill="#140C28" opacity="0.45"/>
            <rect x="-11" y="-6" width="22" height="14" rx="4" fill="#9E4F2F"/>
            <ellipse cx="0" cy="-6" rx="11" ry="3.5" fill="#FFF3D1"/>
            <path d="M-9 0 L-3 -4 L3 0 L9 -4" stroke="${c2}" stroke-width="1.5" fill="none"/>
          </g>
          <circle class="kz-twinkle" cx="278" cy="124" r="3" fill="#FFE066"/>
        </g>`;

    case 'pyramid':
    case 'city':
      return `
        <g pointer-events="none">
          <!-- Ancient stone obelisk beacon, amphorae & golden sun-ray accent -->
          <g transform="translate(54, 224)">
            <polygon points="0,-24 5,-16 6,18 -6,18 -5,-16" fill="#C9965B"/>
            <polygon points="0,-24 5,-16 0,-14 -5,-16" fill="#FFE066"/>
          </g>
          <g transform="translate(284, 232)">
            <path d="M-7 -4 C-9 4 -5 9 0 9 C5 9 9 4 7 -4 Z" fill="${c1}"/>
            <rect x="-5" y="-7" width="10" height="3" rx="1.5" fill="#FFF7DC"/>
          </g>
        </g>`;

    case 'scroll':
    case 'printing':
      return `
        <g pointer-events="none">
          <!-- Stacked bound manuscripts, inkwell with quill & floating golden glyphs -->
          <g transform="translate(54, 230)">
            <rect x="-16" y="2" width="32" height="8" rx="2.5" fill="#7D3B24"/>
            <rect x="-14" y="-5" width="28" height="7" rx="2.5" fill="${c1}"/>
            <rect x="-12" y="-3" width="24" height="2" rx="1" fill="#FFF7DC" opacity="0.7"/>
          </g>
          <g transform="translate(284, 230)">
            <rect x="-7" y="0" width="14" height="10" rx="3" fill="#2A3B66"/>
            <rect x="-5" y="-3" width="10" height="3" rx="1.5" fill="#FFE066"/>
            <path d="M2 -2 Q12 -18 18 -24 Q10 -14 4 -1 Z" fill="#FFF7DC"/>
          </g>
          <circle class="kz-float-up" cx="84" cy="118" r="2.6" fill="#FFE066" opacity="0.72"/>
          <circle class="kz-float-up" style="animation-delay:0.8s" cx="258" cy="112" r="2.4" fill="${c2}" opacity="0.72"/>
        </g>`;

    case 'ship':
    case 'compass':
      return `
        <g pointer-events="none">
          <!-- Shimmering sea foam swells, distant lighthouse beam & brass compass rose -->
          <path d="M36 244 Q96 238 156 244 T296 244" stroke="#6BF0FF" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="0.58"/>
          <g transform="translate(284, 92)" opacity="0.72">
            <circle cx="0" cy="0" r="12" fill="none" stroke="#FFE066" stroke-width="1.3" stroke-dasharray="3 4"/>
            <polygon points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill="#FFF7DC"/>
          </g>
        </g>`;

    case 'war-empire':
      return `
        <g pointer-events="none">
          <!-- Ceremonial standard banner, marble column capital & ember sparks -->
          <g transform="translate(52, 214)">
            <line x1="0" y1="26" x2="0" y2="-16" stroke="#FFE066" stroke-width="2.4"/>
            <polygon points="0,-16 18,-10 0,-4" fill="${c1}"/>
            <circle cx="0" cy="-18" r="3" fill="#FFF7DC"/>
          </g>
          <circle class="kz-float-up" cx="272" cy="156" r="2.6" fill="#FF6B2B" opacity="0.75"/>
        </g>`;

    case 'telescope':
    case 'microscope':
    case 'science':
      return `
        <g pointer-events="none">
          <!-- Glowing geometric astrolabe ring, glass Erlenmeyer flask & starlight measurements -->
          <g transform="translate(280, 228)">
            <path d="M-4 -10 L4 -10 L10 10 C11 12 9 14 7 14 L-7 14 C-9 14 -11 12 -10 10 Z" fill="#6BF0FF" opacity="0.38"/>
            <path d="M-7 2 L7 2 L10 10 C11 12 9 14 7 14 L-7 14 C-9 14 -11 12 -10 10 Z" fill="${c2}" opacity="0.88"/>
            <rect x="-5" y="-12" width="10" height="3" rx="1.5" fill="#FFF7DC"/>
            <circle class="kz-float-up" cx="0" cy="-16" r="2.2" fill="#00F5D4"/>
          </g>
          <circle cx="64" cy="94" r="14" fill="none" stroke="${c1}" stroke-width="1.2" stroke-dasharray="3 5" opacity="0.5"/>
          <circle cx="64" cy="94" r="3" fill="#FFE066"/>
        </g>`;

    case 'steam':
    case 'electricity':
      return `
        <g pointer-events="none">
          <!-- Brass pressure gear, rising steam wisps & crackling electric arc -->
          <g transform="translate(56, 228)">
            <circle cx="0" cy="0" r="12" fill="none" stroke="#FFB800" stroke-width="3.2" stroke-dasharray="4 3.5"/>
            <circle cx="0" cy="0" r="6" fill="#C98A2C"/>
            <circle cx="0" cy="0" r="2.4" fill="#FFF7DC"/>
          </g>
          <g transform="translate(282, 114)" class="kz-pulse-soft">
            <polyline points="-6,-10 2,-2 -4,2 6,12" fill="none" stroke="#FFE066" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </g>`;

    case 'flight':
      return `
        <g pointer-events="none">
          <!-- Sweeping aerodynamic slipstream ribbons & windsock beacon -->
          <path d="M36 104 Q112 88 188 100" stroke="#FFF7DC" stroke-width="1.8" stroke-dasharray="8 8" fill="none" opacity="0.45"/>
          <g transform="translate(286, 218)">
            <line x1="0" y1="22" x2="0" y2="-16" stroke="#D4E8FF" stroke-width="2.2"/>
            <polygon points="0,-16 18,-12 18,-6 0,-4" fill="#FF5E7E"/>
            <rect x="6" y="-13" width="4" height="7" fill="#FFF7DC"/>
          </g>
        </g>`;

    case 'medicine':
    case 'dna':
      return `
        <g pointer-events="none">
          <!-- Glowing bioluminescent cell capsules & rising helical energy motes -->
          <g transform="translate(54, 228)">
            <rect x="-10" y="-4" width="20" height="9" rx="4.5" fill="#00F5D4" transform="rotate(-24)"/>
            <rect x="0" y="-4" width="10" height="9" rx="4.5" fill="#FF5E7E" transform="rotate(-24)"/>
          </g>
          <circle class="kz-float-up" cx="280" cy="148" r="4" fill="#00F5D4" opacity="0.65"/>
          <circle class="kz-float-up" style="animation-delay:0.9s" cx="268" cy="168" r="3" fill="#FF85A1" opacity="0.7"/>
        </g>`;

    case 'atom':
    case 'space':
    case 'computer':
    case 'internet':
    case 'ai':
      return `
        <g pointer-events="none">
          <!-- Glowing orbital telemetry dish, floating data packets & micro-constellation grid -->
          <g transform="translate(54, 230)">
            <rect x="-6" y="4" width="12" height="8" rx="2" fill="#2A447D"/>
            <path d="M-12 -4 Q0 8 12 -4 Z" fill="#6BF0FF"/>
            <line x1="0" y1="0" x2="0" y2="-10" stroke="#FFF7DC" stroke-width="1.8"/>
            <circle class="kz-pulse-soft" cx="0" cy="-11" r="2.6" fill="#00F5D4"/>
          </g>
          <g transform="translate(278, 102)" opacity="0.78">
            <rect x="-12" y="-6" width="24" height="12" rx="6" fill="#0D1F4A" stroke="${c1}" stroke-width="1.2"/>
            <circle cx="-5" cy="0" r="2" fill="#00F5D4"/>
            <circle cx="1" cy="0" r="2" fill="#FFE066"/>
            <circle cx="7" cy="0" r="2" fill="#FF5E7E"/>
          </g>
        </g>`;

    default:
      return `
        <g pointer-events="none" opacity="0.82">
          <circle class="kz-twinkle" cx="62" cy="112" r="3" fill="${c2}"/>
          <circle class="kz-twinkle" style="animation-delay:0.8s" cx="278" cy="118" r="2.8" fill="${c1}"/>
        </g>`;
  }
}
