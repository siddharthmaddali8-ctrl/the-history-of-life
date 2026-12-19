// Kurzgesagt Studio-Grade Multi-Plane Detail, Celestial Halos, Texture & Foreground Flora Engine
// Brings 4-plane atmospheric depth (luminous celestial halos, stylized pill-clouds,
// rich distant miniature valleys/villages/rivers, cel-shaded stratified rocks,
// and lush deep-toned foreground framing flora) to all 108 dioramas!

import { seeded, signedJitter } from './helpers.js?v=20';

// Plane 1A: Game-Grade Kurzgesagt Celestial Centerpiece (radial-lit cratered orbs, sun-ray blooms, 4-point diamond stars, Earthrise Dyson rings)
export function kzCelestialBackdrop(eraId, uid, seed, [c1, c2, c3]) {
  const mode = seeded(seed * 41, 4);
  const cx = mode % 2 === 0 ? 74 + seeded(seed * 7, 36) : 230 + seeded(seed * 11, 42);
  const cy = 54 + seeded(seed * 13, 24);
  const gid = `${uid}-cel`;
  const sph = `${uid}-sph`;

  // 4-point Kurzgesagt diamond star twinkles
  const diamondStars = `
    <g fill="#FFF7DC" opacity="0.72">
      <ellipse cx="${cx - 34}" cy="${cy - 12}" rx="4.2" ry="0.9"/>
      <ellipse cx="${cx - 34}" cy="${cy - 12}" rx="0.9" ry="4.2"/>
      <ellipse cx="${cx + 38}" cy="${cy + 8}" rx="3.4" ry="0.75" fill="${c2}"/>
      <ellipse cx="${cx + 38}" cy="${cy + 8}" rx="0.75" ry="3.4" fill="${c2}"/>
    </g>
  `;

  if (eraId === 'space-digital' || eraId === 'hypermodern' || eraId === 'unwritten-future') {
    // Healed Earthrise + Double Dyson Collector Ring!
    return `
      <defs>
        <radialGradient id="${gid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#7CF7FF" stop-opacity="0.46"/>
          <stop offset="55%" stop-color="${c1}" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${sph}" cx="34%" cy="32%" r="68%">
          <stop offset="0%" stop-color="#7CF7FF"/>
          <stop offset="55%" stop-color="#2E86DE"/>
          <stop offset="100%" stop-color="#0D1F52"/>
        </radialGradient>
      </defs>
      <g opacity="0.92" pointer-events="none">
        <circle cx="${cx}" cy="${cy}" r="54" fill="url(#${gid})"/>
        <circle cx="${cx}" cy="${cy}" r="18" fill="url(#${sph})"/>
        <ellipse cx="${cx - 5}" cy="${cy + 2}" rx="8.5" ry="5" fill="#38D996" opacity="0.88" transform="rotate(-18 ${cx - 5} ${cy + 2})"/>
        <ellipse cx="${cx + 6}" cy="${cy - 4}" rx="6" ry="3.8" fill="#38D996" opacity="0.82" transform="rotate(14 ${cx + 6} ${cy - 4})"/>
        <ellipse cx="${cx}" cy="${cy}" rx="32" ry="8.5" fill="none" stroke="#7CF7FF" stroke-width="2" opacity="0.8" transform="rotate(-16 ${cx} ${cy})"/>
        <ellipse cx="${cx}" cy="${cy}" rx="38" ry="10.5" fill="none" stroke="#FFC857" stroke-width="1.2" stroke-dasharray="14 8" opacity="0.65" transform="rotate(-16 ${cx} ${cy})"/>
        ${diamondStars}
      </g>
    `;
  }

  if (mode === 0) {
    // Directional radial-lit Kurzgesagt Solar Disc with subtle rotating sun-ray wedges & crater/core bloom
    return `
      <defs>
        <radialGradient id="${gid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.5"/>
          <stop offset="45%" stop-color="${c2}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${sph}" cx="32%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FFFDF5"/>
          <stop offset="55%" stop-color="${c2}"/>
          <stop offset="100%" stop-color="${c1}"/>
        </radialGradient>
      </defs>
      <g opacity="0.92" pointer-events="none">
        <circle cx="${cx}" cy="${cy}" r="58" fill="url(#${gid})"/>
        <circle cx="${cx}" cy="${cy}" r="30" fill="none" stroke="${c2}" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.35"/>
        <circle cx="${cx}" cy="${cy}" r="16.5" fill="url(#${sph})"/>
        <circle cx="${cx - 5}" cy="${cy - 4}" r="3.6" fill="#140824" opacity="0.14"/>
        <circle cx="${cx + 5}" cy="${cy + 4}" r="4.8" fill="#140824" opacity="0.14"/>
        ${diamondStars}
      </g>
    `;
  }
  if (mode === 1) {
    // Luminous cratered crescent moon + warm atmospheric halo & diamond stars
    return `
      <defs>
        <radialGradient id="${gid}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.34"/>
          <stop offset="60%" stop-color="${c1}" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g opacity="0.88" pointer-events="none">
        <circle cx="${cx}" cy="${cy}" r="42" fill="url(#${gid})"/>
        <path d="M${cx + 4} ${cy - 15} A16 16 0 1 0 ${cx + 4} ${cy + 15} A12 12 0 1 1 ${cx + 4} ${cy - 15} Z" fill="#FFF7DC" opacity="0.85"/>
        <circle class="kz-twinkle" cx="${cx + 17}" cy="${cy - 8}" r="2.2" fill="${c2}" opacity="0.85"/>
        ${diamondStars}
      </g>
    `;
  }
  if (mode === 2) {
    // Dreamy curved Kurzgesagt aurora ribbon + diamond starlight
    return `
      <g opacity="0.54" pointer-events="none">
        <path d="M36 ${cy + 14} C106 ${cy - 22} 214 ${cy + 26} 304 ${cy - 8}" fill="none" stroke="${c1}" stroke-width="16" opacity="0.24"/>
        <path d="M44 ${cy + 12} C112 ${cy - 18} 212 ${cy + 22} 296 ${cy - 6}" fill="none" stroke="${c2}" stroke-width="5" opacity="0.52"/>
        <path d="M56 ${cy + 10} C120 ${cy - 14} 210 ${cy + 18} 284 ${cy - 4}" fill="none" stroke="#FFF7DC" stroke-width="1.6" opacity="0.65"/>
        ${diamondStars}
      </g>
    `;
  }
  // Radial-shaded ringed planet + diamond starlight
  return `
    <defs>
      <radialGradient id="${sph}" cx="32%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFF7DC"/>
        <stop offset="55%" stop-color="${c3}"/>
        <stop offset="100%" stop-color="#140A33"/>
      </radialGradient>
    </defs>
    <g opacity="0.84" pointer-events="none">
      <circle cx="${cx}" cy="${cy}" r="15" fill="url(#${sph})" opacity="0.72"/>
      <ellipse cx="${cx}" cy="${cy}" rx="30" ry="8" fill="none" stroke="${c2}" stroke-width="2.2" opacity="0.58" transform="rotate(-16 ${cx} ${cy})"/>
      ${diamondStars}
    </g>
  `;
}

// Game-Grade Dual-Shaded Kurzgesagt Layered Clouds (shaded underside + sunlit upper puffs & rim!)
export function kzRichClouds(seed, cTop = '#FFF7DC', cGlow = '#6BF0FF') {
  const shift = seeded(seed * 17, 28) - 14;
  return `
    <g opacity="0.34">
      <g transform="translate(${74 + shift}, 54)">
        <g class="kz-sway">
          <!-- Shaded deep-indigo cloud underside -->
          <rect x="-36" y="-2" width="72" height="13" rx="6.5" fill="#0B1333" opacity="0.52"/>
          <!-- Lit upper cloud puffs -->
          <rect x="-36" y="-6" width="72" height="14" rx="7" fill="${cTop}"/>
          <circle cx="-18" cy="-8" r="10.5" fill="${cTop}"/>
          <circle cx="2" cy="-12" r="13.5" fill="${cTop}"/>
          <circle cx="20" cy="-6" r="8.5" fill="${cTop}"/>
          <rect x="-32" y="2" width="64" height="5" rx="2.5" fill="${cGlow}" opacity="0.38"/>
          <circle cx="-46" cy="-4" r="4" fill="${cTop}"/>
          <circle cx="44" cy="-9" r="3.2" fill="${cTop}"/>
        </g>
      </g>
      <g transform="translate(${254 - shift}, 44) scale(0.84)">
        <g class="kz-sway" style="animation-delay:1.4s">
          <rect x="-32" y="-1" width="64" height="11" rx="5.5" fill="#0B1333" opacity="0.5"/>
          <rect x="-32" y="-5" width="64" height="12" rx="6" fill="${cTop}"/>
          <circle cx="-12" cy="-8" r="10.5" fill="${cTop}"/>
          <circle cx="8" cy="-10" r="12.5" fill="${cTop}"/>
          <circle cx="-42" cy="-2" r="3.5" fill="${cTop}"/>
          <circle cx="40" cy="-6" r="3" fill="${cTop}"/>
        </g>
      </g>
    </g>
  `;
}

// Multi-band cel-shaded Kurzgesagt geological boulder / mesa with horizontal strata & rim light
export function kzStriatedRock(x, y, w, h, cTop, cMid, cDark, cRim = '#FFE066') {
  return `
    <g transform="translate(${x}, ${y})">
      <path d="M0 ${h} C${w * 0.08} ${h * 0.28} ${w * 0.24} 0 ${w * 0.52} ${h * 0.04} C${w * 0.8} ${h * 0.08} ${w * 0.94} ${h * 0.42} ${w} ${h} Z" fill="${cDark}"/>
      <path d="M${w * 0.06} ${h} C${w * 0.14} ${h * 0.32} ${w * 0.28} ${h * 0.06} ${w * 0.54} ${h * 0.1} C${w * 0.72} ${h * 0.12} ${w * 0.82} ${h * 0.44} ${w * 0.86} ${h} Z" fill="${cMid}"/>
      <path d="M${w * 0.12} ${h * 0.56} Q${w * 0.44} ${h * 0.42} ${w * 0.76} ${h * 0.58}" stroke="${cTop}" stroke-width="3.2" stroke-linecap="round" fill="none" opacity="0.72"/>
      <path d="M${w * 0.18} ${h * 0.76} Q${w * 0.46} ${h * 0.66} ${w * 0.72} ${h * 0.78}" stroke="${cDark}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M${w * 0.2} ${h * 0.16} Q${w * 0.44} ${h * 0.04} ${w * 0.66} ${h * 0.14}" stroke="${cRim}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>
    </g>
  `;
}

// Plane 2: Distant Miniature Kurzgesagt Valley / Lake / Mesa / Skyline Horizon
// Softly feathered on left & right so it dissolves seamlessly into neighboring dioramas!
export function kzHorizonScenery(eraId, uid, seed, [c1, c2, c3]) {
  const s = seeded(seed * 23, 40);
  const maskId = `${uid}-hor-mask`;
  let body = '';

  if (eraId === 'fire-dawn') {
    // Softly curved volcanic domes, glowing magma river & rounded savanna mesas
    body = `
      <path d="M20 226 C42 204 54 186 69 185 C84 186 98 206 114 205 C136 203 154 176 173 175 C192 176 212 204 231 203 C252 201 264 184 279 184 C294 185 308 206 320 226 Z" fill="#2A1238" opacity="0.78"/>
      <path d="M56 238 Q138 216 196 226 T304 236" stroke="#FF6B2B" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.55"/>
      <path d="M74 238 Q144 220 194 228" stroke="#FFE066" stroke-width="1.4" stroke-linecap="round" fill="none" opacity="0.7"/>
      <!-- Soft distant volcanic smoke plumes -->
      <circle class="kz-float-up" cx="173" cy="166" r="6" fill="#FF8F4A" opacity="0.22"/>
      <circle class="kz-float-up" style="animation-delay:1.1s" cx="178" cy="154" r="8" fill="#FFE066" opacity="0.16"/>
    `;
  } else if (eraId === 'neolithic' || eraId === 'medieval') {
    // Lush Kurzgesagt valley with shimmering distant turquoise river, tiny green islands, distant huts & sunlit terraced hills!
    const riv = 208 + (s % 10);
    body = `
      <path d="M16 232 C68 188 126 190 176 204 C226 218 278 186 324 232 Z" fill="#0D3B40" opacity="0.82"/>
      <path d="M36 236 C86 200 142 204 190 216 C236 226 276 202 312 236 Z" fill="#176152" opacity="0.8"/>
      <!-- Terraced warm hillside glows -->
      <path d="M52 222 C76 210 108 212 130 224 Z" fill="#FF8C42" opacity="0.42"/>
      <path d="M214 224 C240 208 272 210 294 226 Z" fill="#FFB800" opacity="0.38"/>
      <!-- Shimmering distant river / lake with miniature islands & tiny groves -->
      <path d="M58 ${riv + 14} Q136 ${riv - 5} 194 ${riv + 8} T296 ${riv + 14}" stroke="#00F5D4" stroke-width="7.5" fill="none" opacity="0.5"/>
      <path d="M80 ${riv + 12} Q140 ${riv - 1} 190 ${riv + 8}" stroke="#D8FFF9" stroke-width="2" fill="none" opacity="0.72"/>
      <ellipse cx="146" cy="${riv + 4}" rx="14" ry="3.8" fill="#00E07A" opacity="0.85"/>
      <circle cx="144" cy="${riv}" r="4.5" fill="#7CFF6B" opacity="0.85"/>
      <ellipse cx="224" cy="${riv + 10}" rx="12" ry="3.4" fill="#7CFF6B" opacity="0.8"/>
      <!-- Miniature distant village silhouettes on the horizon -->
      <rect x="92" y="${riv + 6}" width="8" height="7" rx="2" fill="#E3A972" opacity="0.75"/>
      <path d="M90 ${riv + 7} Q96 ${riv + 1} 102 ${riv + 7} Z" fill="#FF4D79" opacity="0.8"/>
      <rect x="248" y="${riv + 5}" width="9" height="8" rx="2" fill="#E3A972" opacity="0.72"/>
      <path d="M246 ${riv + 6} Q252 ${riv} 259 ${riv + 6} Z" fill="#00D4E6" opacity="0.8"/>
    `;
  } else if (eraId === 'bronze-age') {
    // Golden desert oasis mesas, shimmering Nile-like river & distant warm sandstone dunes
    body = `
      <path d="M18 232 L58 196 L112 196 L138 220 L196 202 L248 202 L286 222 L322 232 Z" fill="#4A2724" opacity="0.75"/>
      <path d="M58 196 L112 196 L104 206 L52 206 Z" fill="#FFB800" opacity="0.32"/>
      <path d="M196 202 L248 202 L242 211 L190 211 Z" fill="#FF8C42" opacity="0.3"/>
      <path d="M54 234 Q146 218 216 228 T298 234" stroke="#00D4E6" stroke-width="5.5" stroke-linecap="round" fill="none" opacity="0.52"/>
      <path d="M80 232 Q148 221 206 228" stroke="#B8EEFF" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.7"/>
    `;
  } else if (eraId === 'classical' || eraId === 'renaissance') {
    // Shimmering turquoise Mediterranean / oceanic horizon with distant islands & sunlit wave streaks
    body = `
      <path d="M22 224 Q170 212 318 224 L318 248 L22 248 Z" fill="#0E4A6B" opacity="0.6"/>
      <line x1="68" y1="224" x2="128" y2="224" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      <line x1="194" y1="228" x2="262" y2="228" stroke="#6BF0FF" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
      <path d="M74 222 Q96 202 122 222 Z" fill="#235947" opacity="0.82"/>
      <path d="M226 222 Q256 196 286 222 Z" fill="#2A4D69" opacity="0.82"/>
      <path d="M236 222 Q256 204 268 222 Z" fill="#FFB800" opacity="0.25"/>
    `;
  } else if (eraId === 'industrial' || eraId === 'atomic-flight') {
    // Distant silhouetted skyline, warm horizon glow & stylized bridge/factory arches
    body = `
      <g fill="#1F1838" opacity="0.72">
        <rect x="44" y="196" width="16" height="44" rx="2"/>
        <rect x="66" y="182" width="22" height="58" rx="2"/>
        <rect x="94" y="204" width="18" height="36" rx="2"/>
        <rect x="228" y="198" width="20" height="42" rx="2"/>
        <rect x="254" y="180" width="24" height="60" rx="2"/>
        <rect x="284" y="202" width="16" height="38" rx="2"/>
      </g>
      <g fill="#FFE066" opacity="0.55">
        <rect x="71" y="190" width="4" height="4" rx="1"/>
        <rect x="79" y="190" width="4" height="4" rx="1"/>
        <rect x="71" y="200" width="4" height="4" rx="1"/>
        <rect x="260" y="188" width="4" height="4" rx="1"/>
        <rect x="268" y="188" width="4" height="4" rx="1"/>
        <rect x="260" y="198" width="4" height="4" rx="1"/>
      </g>
    `;
  } else {
    // Space & 21st Century: distant orbital horizon ring, luminous planetary arc & neon skyline spires
    body = `
      <path d="M26 244 Q170 198 314 244" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="6 6" opacity="0.42"/>
      <path d="M44 238 C110 206 230 206 296 238 Z" fill="#10254D" opacity="0.65"/>
      <path d="M72 232 L82 194 L92 232 Z" fill="#1B3A75" opacity="0.75"/>
      <path d="M248 232 L260 190 L272 232 Z" fill="#1B3A75" opacity="0.75"/>
      <circle cx="82" cy="194" r="2.2" fill="#00F5D4" opacity="0.85"/>
      <circle cx="260" cy="190" r="2.2" fill="#F15BB5" opacity="0.85"/>
    `;
  }

  // Game-grade dual-facet cel-shaded far mountain silhouette + sunlit crest rim + layered cinema mist separation
  const dualPeaks = `
    <g opacity="0.68">
      <polygon points="18,228 84,160 84,228" fill="#1C1542"/>
      <polygon points="84,160 152,228 84,228" fill="${c1}" opacity="0.28"/>
      <path d="M72 173 L84 160 L96 173 Q89 169 84 172 Q78 168 72 173 Z" fill="#FFF7DC" opacity="0.34"/>
      <line x1="84" y1="160" x2="128" y2="204" stroke="#FFF7DC" stroke-width="1.5" stroke-linecap="round" opacity="0.36"/>
      <polygon points="184,228 254,152 254,228" fill="#1C1542"/>
      <polygon points="254,152 322,228 254,228" fill="${c2}" opacity="0.26"/>
      <path d="M242 165 L254 152 L266 165 Q259 161 254 164 Q248 160 242 165 Z" fill="#FFF7DC" opacity="0.34"/>
      <line x1="254" y1="152" x2="298" y2="198" stroke="#FFF7DC" stroke-width="1.5" stroke-linecap="round" opacity="0.36"/>
    </g>
    <!-- Soft layered atmospheric depth mist separating midground from focal hero -->
    <rect x="0" y="178" width="340" height="62" fill="url(#${maskId}-mist)"/>
    <ellipse cx="170" cy="218" rx="142" ry="18" fill="${c2}" opacity="0.09"/>
  `;

  return `
    <defs>
      <linearGradient id="${maskId}-g" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000"/>
        <stop offset="18%" stop-color="#FFFFFF"/>
        <stop offset="82%" stop-color="#FFFFFF"/>
        <stop offset="100%" stop-color="#000000"/>
      </linearGradient>
      <linearGradient id="${maskId}-mist" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0"/>
        <stop offset="100%" stop-color="${c2}" stop-opacity="0.16"/>
      </linearGradient>
      <mask id="${maskId}">
        <rect x="0" y="140" width="340" height="120" fill="url(#${maskId}-g)"/>
      </mask>
    </defs>
    <g mask="url(#${maskId})">${dualPeaks}${body}</g>
  `;
}

// Plane 4: Lush Deep-Toned Kurzgesagt Foreground Silhouette Framing Flora & Props
// Wraps the bottom-left and bottom-right corners of every diorama in deep royal-purple,
// dark-emerald, and glowing accent flora/rocks/crystals ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â knitting adjacent dioramas seamlessly!
export function kzForegroundFlora(eraId, seed, [c1, c2, c3]) {
  const v = seeded(seed * 31, 3);
  // Independent left/right organic placement, lean & scale so framing flora are never mirrored twins
  const lx = +(22 + signedJitter(seed * 7 + 1, 5)).toFixed(1);
  const ly = +(248 + signedJitter(seed * 11 + 3, 3.5)).toFixed(1);
  const lr = signedJitter(seed * 13 + 5, 4.2);
  const lsx = +(1 + signedJitter(seed * 17 + 7, 0.1)).toFixed(3);
  const lsy = +(1 + signedJitter(seed * 19 + 9, 0.1)).toFixed(3);
  const rx = +(314 + signedJitter(seed * 23 + 2, 5)).toFixed(1);
  const ry = +(248 + signedJitter(seed * 29 + 4, 3.5)).toFixed(1);
  const rr = signedJitter(seed * 31 + 6, 4.2);
  const rsx = +(1 + signedJitter(seed * 37 + 8, 0.1)).toFixed(3);
  const rsy = +(1 + signedJitter(seed * 41 + 10, 0.1)).toFixed(3);
  const L = `translate(${lx}, ${ly}) rotate(${lr}) scale(${lsx}, ${lsy})`;
  const R = `translate(${rx}, ${ry}) rotate(${rr}) scale(${rsx}, ${rsy})`;

  if (eraId === 'fire-dawn' || eraId === 'bronze-age') {
    // Deep violet/crimson foreground rocks + glowing amber/coral desert/savanna plants with sunlit rims
    return `
      <g pointer-events="none">
        <!-- Left foreground layered rock & warm swaying fern cluster -->
        <g transform="${L}">
          <circle cx="0" cy="6" r="19" fill="#2A1238"/>
          <circle cx="18" cy="10" r="15" fill="#3F1A4B"/>
          <path d="M-10 -4 Q2 -12 14 -2" stroke="#FFF7DC" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.32"/>
          <g class="kz-sway">
            <path d="M-12 2 Q-20 -16 -4 -22 Q-1 -6 2 4 Z" fill="#FF6B2B"/>
            <path d="M-10 -4 Q-12 -14 -4 -20" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.55"/>
            <path d="M4 4 Q10 -15 24 -18 Q17 -2 10 8 Z" fill="#FFB800" opacity="0.92"/>
            <circle cx="-6" cy="-17" r="6.5" fill="#FFE066" opacity="0.22"/>
            <circle cx="-6" cy="-17" r="3.4" fill="#FFE066"/>
            <circle cx="-6.8" cy="-17.8" r="1.2" fill="#FFFFFF" opacity="0.9"/>
          </g>
        </g>
        <!-- Right foreground dark-purple mossy boulder & glowing bud -->
        <g transform="${R}">
          <circle cx="0" cy="6" r="18" fill="#2A1238"/>
          <circle cx="-18" cy="10" r="14" fill="#4D1E54"/>
          <path d="M-10 4 Q-22 -14 -6 -20 Q-1 -4 0 6 Z" fill="${c1}" opacity="0.94"/>
          <path d="M-12 -2 Q-14 -12 -6 -18" stroke="#FFF7DC" stroke-width="1.2" stroke-linecap="round" fill="none" opacity="0.5"/>
          <circle cx="-8" cy="-15" r="4.0" fill="${c2}"/>
          <circle cx="-8.8" cy="-15.8" r="1.6" fill="#FFFFFF" opacity="0.88"/>
        </g>
      </g>
    `;
  }

  if (eraId === 'neolithic' || eraId === 'medieval') {
    // Signature Kurzgesagt lush dark-teal foreground foliage + glowing purple bell-flowers & spotted mushrooms!
    return `
      <g pointer-events="none">
        <!-- Left foreground deep-teal bush cluster + glowing violet bell-flower -->
        <g transform="${L}">
          <circle cx="-4" cy="8" r="19" fill="#0A363D"/>
          <circle cx="16" cy="11" r="15" fill="#105252"/>
          <circle cx="6" cy="2" r="12" fill="#187564"/>
          <path d="M-10 -4 Q-4 -12 4 -4" stroke="#7CFF6B" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.5"/>
          <!-- Glowing swaying bell-flower / exotic sprout -->
          <g class="kz-sway">
            <path d="M10 4 Q16 -10 22 -18" stroke="#7B2CBF" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <circle cx="22" cy="-16" r="11" fill="#9B5CFF" opacity="0.22"/>
            <path d="M15 -16 C18 -24 27 -24 29 -15 C25 -12 18 -12 15 -16 Z" fill="#9B5CFF"/>
            <circle cx="20" cy="-11" r="2.2" fill="#00F5D4"/>
            <circle cx="25" cy="-10" r="2" fill="#7CFF6B"/>
          </g>
        </g>
        <!-- Right foreground layered emerald leaves + cute Kurzgesagt spotted mushroom -->
        <g transform="${R}">
          <circle cx="4" cy="8" r="19" fill="#0A363D"/>
          <circle cx="-16" cy="11" r="15" fill="#105252"/>
          <circle cx="-4" cy="3" r="11" fill="#187564"/>
          ${v === 0 ? `
            <rect x="-24" y="-6" width="5" height="14" rx="2.5" fill="#FFF3D1"/>
            <path d="M-32 -5 C-32 -16 -11 -16 -11 -5 Z" fill="#FF4D79"/>
            <circle cx="-25" cy="-10" r="2" fill="#FFE066"/>
            <circle cx="-18" cy="-8" r="1.6" fill="#FFE066"/>
          ` : `
            <path d="M-18 6 Q-26 -10 -12 -18 Q-8 -4 -8 6 Z" fill="#00E07A"/>
            <path d="M-6 4 Q-2 -14 10 -16 Q8 -2 2 6 Z" fill="#7CFF6B" opacity="0.85"/>
            <circle cx="-14" cy="-13" r="2.5" fill="#FFE066"/>
          `}
        </g>
      </g>
    `;
  }

  if (eraId === 'classical' || eraId === 'renaissance') {
    // Coastal cypress shrubs, curling turquoise wave fronds & warm terracotta/coral accents
    return `
      <g pointer-events="none">
        <g transform="${L}">
          <circle cx="-4" cy="8" r="18" fill="#102C4A"/>
          <circle cx="15" cy="11" r="14" fill="#184E77"/>
          <path d="M-10 4 Q2 -14 14 -6 Q4 -2 0 6 Z" fill="#00D4E6" opacity="0.85"/>
          <circle cx="14" cy="-6" r="2.6" fill="#B8EEFF"/>
        </g>
        <g transform="${R}">
          <circle cx="4" cy="8" r="18" fill="#102C4A"/>
          <circle cx="-15" cy="11" r="14" fill="#184E77"/>
          <path d="M-12 6 Q-22 -12 -6 -16 Q-4 -4 -2 6 Z" fill="#FF4D79" opacity="0.88"/>
          <circle cx="-8" cy="-12" r="2.6" fill="#FFE066"/>
        </g>
      </g>
    `;
  }

  if (eraId === 'industrial' || eraId === 'atomic-flight') {
    // Deep indigo industrial foreground rocks, stylized iron gear-silhouette & glowing amber lantern
    return `
      <g pointer-events="none">
        <g transform="${L}">
          <circle cx="-4" cy="6" r="17" fill="#1A1530"/>
          <circle cx="14" cy="10" r="13" fill="#2E224A"/>
          <circle cx="6" cy="-4" r="6" fill="none" stroke="#FF8C42" stroke-width="2.5" stroke-dasharray="3 2.5" opacity="0.8"/>
          <circle cx="6" cy="-4" r="2.4" fill="#FFE066"/>
        </g>
        <g transform="${R}">
          <circle cx="4" cy="6" r="17" fill="#1A1530"/>
          <circle cx="-14" cy="10" r="13" fill="#2E224A"/>
          <path d="M-10 4 Q-16 -10 -4 -14 Q0 -2 0 6 Z" fill="#FF4D79" opacity="0.85"/>
        </g>
      </g>
    `;
  }

  // Space & 21st Century: Deep cosmic-indigo boulders + softly rounded glowing neon crystal pods with specular edges!
  return `
    <g pointer-events="none">
      <g transform="${L}">
        <circle cx="-4" cy="8" r="19" fill="#0D1938"/>
        <circle cx="16" cy="11" r="15" fill="#182C5C"/>
        <circle cx="6" cy="-10" r="16" fill="#00F5D4" opacity="0.16"/>
        <path d="M-2 6 C-1 -5 2 -19 6 -20 C10 -19 13 -5 14 6 Z" fill="#00F5D4" opacity="0.92"/>
        <path d="M6 -20 C10 -19 13 -5 14 6 L6 6 Z" fill="#00A896" opacity="0.72"/>
        <line x1="3.5" y1="-15" x2="2" y2="2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.65"/>
        <path d="M10 8 C12 -2 15 -11 18 -12 C21 -11 24 -1 25 8 Z" fill="#3A86FF" opacity="0.88"/>
        <circle cx="6" cy="-18" r="2.2" fill="#FFFFFF" opacity="0.88"/>
      </g>
      <g transform="${R}">
        <circle cx="4" cy="8" r="19" fill="#0D1938"/>
        <circle cx="-16" cy="11" r="15" fill="#182C5C"/>
        <path d="M-14 6 C-13 -5 -10 -19 -6 -20 C-2 -19 1 -5 2 6 Z" fill="#F15BB5" opacity="0.92"/>
        <path d="M-6 -20 C-2 -19 1 -5 2 6 L-6 6 Z" fill="#9B5CFF" opacity="0.72"/>
        <line x1="-8.5" y1="-15" x2="-10" y2="2" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
        <circle cx="-6" cy="-18" r="2.6" fill="#FFFFFF" opacity="0.9"/>
      </g>
    </g>
  `;
}
