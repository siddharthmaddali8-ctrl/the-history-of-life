// Shared Kurzgesagt Flat-Vector Panoramic Primitives
// Designed for 340x260 borderless scenes that interlock seamlessly along y=260.

export function seeded(seed, mod = 100) {
  return Math.abs((seed * 2654435761) >>> 0) % mod;
}

export function kzGlow(cx, cy, r, color, opacity = 0.24) {
  return `
    <circle class="kz-pulse" cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${opacity}"/>
    <circle class="kz-pulse" style="animation-delay:0.8s" cx="${cx}" cy="${cy}" r="${(r * 0.62).toFixed(1)}" fill="${color}" opacity="${(opacity * 1.15).toFixed(2)}"/>
  `;
}

export function kzSparkles(seed, c1, c2) {
  const pts = [
    [46, 56, 3.2], [96, 36, 2.4], [174, 28, 3.4], [244, 42, 2.6],
    [296, 64, 3.0], [128, 72, 2.0], [218, 66, 2.2]
  ];
  return pts.map(([x, y, r], i) => {
    const ox = x + ((seeded(seed + i * 7, 24)) - 12);
    const oy = y + ((seeded(seed + i * 13, 18)) - 9);
    const col = i % 2 === 0 ? c1 : c2;
    const delay = ((i * 0.37) % 2.4).toFixed(2);
    if (i % 3 === 0) {
      // 4-point Kurzgesagt star sparkle
      return `<path class="kz-twinkle" style="animation-delay:${delay}s" d="M${ox} ${oy - r * 1.8} Q${ox} ${oy} ${ox + r * 1.8} ${oy} Q${ox} ${oy} ${ox} ${oy + r * 1.8} Q${ox} ${oy} ${ox - r * 1.8} ${oy} Q${ox} ${oy} ${ox} ${oy - r * 1.8} Z" fill="${col}" opacity="0.9"/>`;
    }
    return `<circle class="kz-twinkle" style="animation-delay:${delay}s" cx="${ox}" cy="${oy}" r="${r}" fill="${col}" opacity="0.82"/>`;
  }).join('');
}

export function kzCloud(x, y, scale = 1, color = '#6BF0FF', opacity = 0.22) {
  return `
    <g class="kz-sway" transform="translate(${x}, ${y}) scale(${scale})" opacity="${opacity}">
      <rect x="-34" y="-8" width="68" height="18" rx="9" fill="${color}"/>
      <circle cx="-16" cy="-10" r="13" fill="${color}"/>
      <circle cx="4" cy="-15" r="17" fill="${color}"/>
      <circle cx="22" cy="-7" r="11" fill="${color}"/>
    </g>
  `;
}

export function kzTree(x, y, scale = 1, trunk = '#6B3423', leaf1 = '#00E07A', leaf2 = '#00A878', type = 'round') {
  if (type === 'pine') {
    return `
      <g class="kz-sway" transform="translate(${x}, ${y}) scale(${scale})">
        <rect x="-3.5" y="-14" width="7" height="18" rx="3" fill="${trunk}"/>
        <polygon points="0,-62 -22,-22 22,-22" fill="${leaf2}"/>
        <polygon points="0,-62 0,-22 22,-22" fill="${leaf1}" opacity="0.65"/>
        <polygon points="0,-78 -16,-42 16,-42" fill="${leaf1}"/>
        <polygon points="0,-90 -10,-62 10,-62" fill="#7CFF6B" opacity="0.85"/>
      </g>
    `;
  }
  if (type === 'palm') {
    return `
      <g class="kz-sway" transform="translate(${x}, ${y}) scale(${scale})">
        <path d="M-3 4 Q-8 -24 2 -52 L8 -50 Q0 -22 4 4 Z" fill="${trunk}"/>
        <path d="M4 -50 Q-18 -64 -34 -46 Q-14 -50 4 -46 Z" fill="${leaf2}"/>
        <path d="M4 -50 Q-14 -76 2 -74 Q4 -60 6 -48 Z" fill="${leaf1}"/>
        <path d="M6 -50 Q26 -68 38 -48 Q20 -50 6 -46 Z" fill="${leaf1}"/>
        <path d="M6 -48 Q22 -50 28 -30 Q14 -38 4 -44 Z" fill="${leaf2}"/>
      </g>
    `;
  }
  if (type === 'cyber') {
    return `
      <g class="kz-sway" transform="translate(${x}, ${y}) scale(${scale})">
        <rect x="-3" y="-34" width="6" height="36" rx="3" fill="${trunk}"/>
        <circle cx="0" cy="-46" r="18" fill="${leaf2}" opacity="0.85"/>
        <circle cx="-11" cy="-38" r="12" fill="${leaf1}" opacity="0.9"/>
        <circle cx="12" cy="-40" r="11" fill="${leaf1}"/>
        <circle class="kz-twinkle" cx="-6" cy="-46" r="3" fill="#FFF"/>
        <circle class="kz-twinkle" style="animation-delay:0.6s" cx="7" cy="-38" r="2.5" fill="#FFF"/>
      </g>
    `;
  }
  // lush round Kurzgesagt canopy tree
  return `
    <g class="kz-sway" transform="translate(${x}, ${y}) scale(${scale})">
      <rect x="-4" y="-26" width="8" height="30" rx="4" fill="${trunk}"/>
      <circle cx="-14" cy="-34" r="15" fill="${leaf2}"/>
      <circle cx="14" cy="-32" r="14" fill="${leaf2}"/>
      <circle cx="0" cy="-46" r="20" fill="${leaf1}"/>
      <circle cx="-6" cy="-50" r="9" fill="#B7FF9E" opacity="0.35"/>
    </g>
  `;
}

export function kzBird(x, y, scale = 0.8, bodyColor = '#00D4E6', wingColor = '#3A86FF', beakColor = '#FFB800', flip = false, prop = 'none') {
  const dir = flip ? -1 : 1;
  let propSvg = '';

  if (prop === 'crown') {
    propSvg = `<polygon points="-6,-10 -4,-20 0,-14 4,-20 6,-10" fill="#FFB800"/>`;
  } else if (prop === 'astronaut') {
    propSvg = `
      <circle cx="2" cy="-2" r="14.5" fill="rgba(184,238,255,0.22)" stroke="#B8EEFF" stroke-width="2.2"/>
      <path d="M-4,-11 Q2,-15 8,-10" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.7"/>
    `;
  } else if (prop === 'laurel') {
    propSvg = `<path d="M-7,-8 Q2,-15 10,-7" stroke="#00E07A" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  } else if (prop === 'glasses') {
    propSvg = `
      <circle cx="6" cy="-1" r="5.5" fill="none" stroke="#FFE066" stroke-width="1.8"/>
      <line x1="-2" y1="-1" x2="0.5" y2="-1" stroke="#FFE066" stroke-width="1.6"/>
    `;
  } else if (prop === 'torch') {
    propSvg = `
      <rect x="14" y="-8" width="4" height="18" rx="2" fill="#7D3B24" transform="rotate(14 16 0)"/>
      <path class="kz-flame" d="M18,-22 C24,-14 23,-8 18,-7 C13,-8 12,-14 18,-22 Z" fill="#FFB800"/>
    `;
  } else if (prop === 'helmet') {
    propSvg = `
      <path d="M-11,-3 A13 13 0 0 1 13,-3 Z" fill="#FF4D79"/>
      <path d="M-2,-16 Q4,-23 10,-15" stroke="#FFB800" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    `;
  } else if (prop === 'phone') {
    propSvg = `
      <rect x="13" y="-6" width="8" height="13" rx="2" fill="#182C54" stroke="#00F5D4" stroke-width="1.3"/>
      <rect x="15" y="-3" width="4" height="7" rx="1" fill="#6BF0FF"/>
    `;
  }

  return `
    <g class="kz-bob" transform="translate(${x}, ${y}) scale(${(scale * dir).toFixed(2)}, ${scale})">
      <!-- Legs -->
      <line x1="-4" y1="14" x2="-6" y2="24" stroke="${beakColor}" stroke-width="2.8" stroke-linecap="round"/>
      <line x1="4" y1="14" x2="6" y2="24" stroke="${beakColor}" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Tail feathers -->
      <path d="M-13 2 L-25 -7 L-20 4 L-26 9 L-13 8 Z" fill="${wingColor}"/>
      <!-- Round body -->
      <ellipse cx="0" cy="4" rx="14.5" ry="13.5" fill="${bodyColor}"/>
      <!-- Belly highlight -->
      <ellipse cx="3" cy="8" rx="8" ry="6.5" fill="#FFFFFF" opacity="0.16"/>
      <!-- Head crest -->
      <path d="M-3 -10 Q1 -20 7 -11 Q11 -17 11 -8 Z" fill="${wingColor}"/>
      <!-- Wing -->
      <path d="M-10 2 Q-1 15 9 6 Q4 -2 -10 2 Z" fill="${wingColor}"/>
      <!-- Glossy eye -->
      <circle cx="6.2" cy="-1.2" r="4.5" fill="#FFFFFF"/>
      <circle cx="7.6" cy="-1.2" r="2.1" fill="#0B1528"/>
      <circle cx="8.4" cy="-2.2" r="0.8" fill="#FFFFFF"/>
      <!-- Beak -->
      <polygon points="12.5,-2.5 23,1 12.5,5.2" fill="${beakColor}"/>
      ${propSvg}
    </g>
  `;
}

// Seamless interlocking terrain base that always ends cleanly at (0, 260) and (340, 260)
// so adjacent scenes blend continuously into one unbroken mural!
export function seamlessGround(uid, c1, c2, style = 'hills', seed = 1) {
  const s = seeded(seed, 30);
  if (style === 'ocean') {
    return `
      <path d="M0 242 Q42 224 88 238 T176 234 T264 240 T340 238 L340 260 L0 260 Z" fill="${c2}" opacity="0.65"/>
      <path d="M0 248 Q56 234 114 246 T228 242 T340 248 L340 260 L0 260 Z" fill="${c1}"/>
      <path d="M30 246 Q56 240 82 246" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.45"/>
      <path d="M210 248 Q242 242 274 248" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none" opacity="0.4"/>
    `;
  }
  if (style === 'desert') {
    return `
      <path d="M0 246 Q70 ${216 + (s % 12)} 150 234 T300 226 L340 246 L340 260 L0 260 Z" fill="${c2}" opacity="0.62"/>
      <path d="M0 250 Q95 228 190 242 T340 248 L340 260 L0 260 Z" fill="${c1}"/>
    `;
  }
  if (style === 'volcanic') {
    return `
      <path d="M0 248 L38 228 L82 238 L140 218 L204 236 L266 222 L310 238 L340 248 L340 260 L0 260 Z" fill="#2A1636"/>
      <path d="M0 250 Q84 234 170 242 T340 250 L340 260 L0 260 Z" fill="${c2}" opacity="0.85"/>
      <path d="M60 252 Q140 244 210 254" stroke="${c1}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity="0.8"/>
    `;
  }
  if (style === 'city') {
    return `
      <g opacity="0.55" fill="#182F5E">
        <rect x="18" y="210" width="22" height="50" rx="2"/>
        <rect x="46" y="196" width="26" height="64" rx="2"/>
        <rect x="268" y="200" width="24" height="60" rx="2"/>
        <rect x="298" y="216" width="20" height="44" rx="2"/>
      </g>
      <path d="M0 248 Q88 232 170 240 T340 248 L340 260 L0 260 Z" fill="${c2}" opacity="0.85"/>
      <rect x="0" y="250" width="340" height="10" fill="${c1}" opacity="0.5"/>
    `;
  }
  if (style === 'cosmic') {
    return `
      <path d="M0 248 Q86 222 170 236 T340 248 L340 260 L0 260 Z" fill="#172A54" opacity="0.85"/>
      <path d="M0 252 Q110 236 220 246 T340 252 L340 260 L0 260 Z" fill="${c2}" opacity="0.65"/>
      <ellipse cx="170" cy="256" rx="130" ry="9" fill="${c1}" opacity="0.32"/>
    `;
  }
  // Lush Kurzgesagt overlapping hills + grass tufts
  const h1 = 216 + (s % 14);
  const h2 = 222 + ((s * 3) % 12);
  return `
    <path d="M0 248 Q64 ${h1} 138 234 T276 ${h2} L340 248 L340 260 L0 260 Z" fill="${c2}" opacity="0.58"/>
    <path d="M0 250 Q92 230 184 242 T340 248 L340 260 L0 260 Z" fill="${c1}" opacity="0.9"/>
    <circle cx="42" cy="248" r="9" fill="${c2}" opacity="0.75"/>
    <circle cx="54" cy="251" r="7" fill="${c1}"/>
    <circle cx="292" cy="249" r="10" fill="${c2}" opacity="0.75"/>
    <circle cx="304" cy="252" r="7" fill="${c1}"/>
  `;
}

export function kzMountainRange(x, y, cBack = '#1C3564', cFront = '#274885', snow = '#B8EEFF') {
  return `
    <g transform="translate(${x}, ${y})">
      <polygon points="0,70 52,0 104,70" fill="${cBack}"/>
      <polygon points="52,0 64,18 52,14 40,18" fill="${snow}" opacity="0.8"/>
      <polygon points="58,70 118,12 178,70" fill="${cFront}"/>
      <polygon points="118,12 132,30 118,24 104,30" fill="${snow}" opacity="0.85"/>
    </g>
  `;
}
