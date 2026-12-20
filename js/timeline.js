// Seamless Horizontal Kurzgesagt Panoramic Timeline Renderer
// Zero boxes, zero hard edges — overlapping feathered dioramas flowing atop a
// continuous full-era landscape backdrop and a bumpy, terrain-adapted era ribbon.

import { renderEventSVG } from './illustrations.js?v=47';
import { getEraForEvent } from './data/events.js?v=7';
import { ERAS, CIVILIZATION_BARS } from './data/eras.js?v=6';
import { buildEventPinSpec } from './pin-styles.js?v=6';

const NODE_WIDTH = 340;
const NODE_OVERLAP = 68;

// Era-specific ground/backdrop tones so the unbroken terrain harmonizes with each era's dioramas
const ERA_TERRAIN_PALETTE = {
  'fire-dawn':     { far: '#2B1538', mid: '#4D243D', glow: '#FF6B2B', style: 'volcanic' },
  'neolithic':     { far: '#173836', mid: '#235947', glow: '#00E07A', style: 'meadow' },
  'bronze-age':    { far: '#3B2820', mid: '#69442A', glow: '#FFB800', style: 'dunes' },
  'classical':     { far: '#2E1B3E', mid: '#4E2A4A', glow: '#FF4D79', style: 'waves' },
  'medieval':      { far: '#231942', mid: '#3B2866', glow: '#9B5CFF', style: 'highland' },
  'renaissance':   { far: '#112E4A', mid: '#174C6B', glow: '#00D4E6', style: 'ocean' },
  'industrial':    { far: '#2E2028', mid: '#54332C', glow: '#FF8C42', style: 'industrial' },
  'atomic-flight': { far: '#2D1633', mid: '#521F3E', glow: '#FF3D68', style: 'aero' },
  'space-digital': { far: '#10204A', mid: '#1B3A75', glow: '#3A86FF', style: 'lunar' },
  'hypermodern':   { far: '#0C2B3E', mid: '#124D5C', glow: '#00F5D4', style: 'cyber' }
};

function hashNoise(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

// Continuous unbroken landscape backdrop spanning the entire era segment behind all dioramas
function renderEraLandscapeSVG(era, nextEra, widthPx, segIdx) {
  const pal = ERA_TERRAIN_PALETTE[era.id] || ERA_TERRAIN_PALETTE.neolithic;
  const nextPal = (nextEra && ERA_TERRAIN_PALETTE[nextEra.id]) || pal;
  const uid = `el-${era.id}-${segIdx}`;
  const H = 150;

  // Build unbroken distant horizon curve with soft, organic, slightly imperfect curves (never sharp/pointy!)
  const stepFar = 104;
  const farPts = [];
  for (let x = 0; x <= widthPx; x += stepFar) {
    const isEdge = x === 0 || x + stepFar > widthPx;
    const n = hashNoise(segIdx * 97 + x * 0.03);
    const nWob = hashNoise(segIdx * 193 + x * 0.09 + 5) - 0.5;
    let y = 118;
    if (!isEdge) {
      if (pal.style === 'volcanic' || pal.style === 'cyber') {
        y = 64 + Math.round(n * 38 + nWob * 8);
      } else if (pal.style === 'dunes' || pal.style === 'meadow') {
        y = 74 + Math.round(n * 30 + nWob * 7);
      } else if (pal.style === 'lunar') {
        y = 82 + Math.round(n * 24 + nWob * 6);
      } else {
        y = 68 + Math.round(n * 34 + nWob * 8);
      }
    }
    farPts.push([Math.min(x, widthPx), y]);
  }
  if (farPts[farPts.length - 1][0] < widthPx) farPts.push([widthPx, 118]);

  let farPath = `M 0 ${H} L 0 ${farPts[0][1]}`;
  for (let i = 1; i < farPts.length; i++) {
    const [x0, y0] = farPts[i - 1];
    const [x1, y1] = farPts[i];
    // Asymmetric organic Bezier control points so curves have natural minor discrepancies
    const skew = 0.36 + hashNoise(segIdx * 71 + i * 19) * 0.28;
    const dip = Math.round((hashNoise(segIdx * 43 + i * 23) - 0.5) * 14);
    const c1x = Math.round(x0 + (x1 - x0) * skew);
    const c2x = Math.round(x0 + (x1 - x0) * (1 - skew * 0.65));
    farPath += ` C ${c1x} ${y0 + dip}, ${c2x} ${y1 - Math.round(dip * 0.6)}, ${x1} ${y1}`;
  }
  farPath += ` L ${widthPx} ${H} Z`;

  // Build unbroken midground rolling terrain (starts & ends at y=126 for seamless era handoff)
  const stepMid = 84;
  const midPts = [];
  for (let x = 0; x <= widthPx; x += stepMid) {
    const isEdge = x === 0 || x + stepMid > widthPx;
    const n = hashNoise(segIdx * 173 + x * 0.05 + 19);
    const y = isEdge ? 126 : 102 + Math.round(n * 22);
    midPts.push([Math.min(x, widthPx), y]);
  }
  if (midPts[midPts.length - 1][0] < widthPx) midPts.push([widthPx, 126]);

  let midPath = `M 0 ${H} L 0 ${midPts[0][1]}`;
  for (let i = 1; i < midPts.length; i++) {
    const [x0, y0] = midPts[i - 1];
    const [x1, y1] = midPts[i];
    const cx = Math.round((x0 + x1) / 2);
    midPath += ` Q ${cx} ${Math.min(y0, y1) - 6}, ${x1} ${y1}`;
  }
  midPath += ` L ${widthPx} ${H} Z`;

  // Build unbroken foreground ground plane + bridging bushes/rocks/crests so zero gaps exist between dioramas!
  const stepFore = 68;
  const forePts = [];
  const bridgeProps = [];
  for (let x = 0; x <= widthPx; x += stepFore) {
    const isEdge = x === 0 || x + stepFore > widthPx;
    const n = hashNoise(segIdx * 241 + x * 0.07 + 7);
    const y = isEdge ? 136 : 124 + Math.round(n * 14);
    forePts.push([Math.min(x, widthPx), y]);
    if (!isEdge && n > 0.42) {
      const rx = Math.round(10 + n * 12);
      const ry = Math.round(5 + n * 5);
      bridgeProps.push(`<ellipse cx="${x}" cy="${y + 3}" rx="${rx}" ry="${ry}" fill="${pal.mid}" opacity="0.92"/>`);
      bridgeProps.push(`<ellipse cx="${x - 3}" cy="${y + 1}" rx="${Math.round(rx * 0.65)}" ry="${Math.round(ry * 0.6)}" fill="${pal.glow}" opacity="0.22"/>`);
    }
  }
  if (forePts[forePts.length - 1][0] < widthPx) forePts.push([widthPx, 136]);

  let forePath = `M 0 ${H} L 0 ${forePts[0][1]}`;
  for (let i = 1; i < forePts.length; i++) {
    const [x0, y0] = forePts[i - 1];
    const [x1, y1] = forePts[i];
    const cx = Math.round((x0 + x1) / 2);
    forePath += ` Q ${cx} ${Math.min(y0, y1) - 4}, ${x1} ${y1}`;
  }
  forePath += ` L ${widthPx} ${H} Z`;

  // Build a continuous shimmering horizon river / lava / ocean / circuit band meandering across the era
  let streamPath = `M 0 132`;
  const streamStep = 140;
  for (let sx = streamStep; sx <= widthPx + streamStep; sx += streamStep) {
    const endX = Math.min(sx, widthPx);
    const midX = Math.round((sx - streamStep + endX) / 2);
    const waveY = 122 + Math.round((hashNoise(segIdx * 131 + sx * 0.02) - 0.5) * 14);
    streamPath += ` Q ${midX} ${waveY}, ${endX} ${endX === widthPx ? 132 : 128}`;
  }

  return `
    <svg class="era-landscape-svg" viewBox="0 0 ${widthPx} ${H}" width="${widthPx}" height="${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-horizon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0"/>
          <stop offset="68%" stop-color="${pal.glow}" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="${pal.glow}" stop-opacity="0.3"/>
        </linearGradient>
        <linearGradient id="${uid}-far" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${pal.far}" stop-opacity="0.78"/>
          <stop offset="82%" stop-color="${pal.far}" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="${nextPal.far}" stop-opacity="0.78"/>
        </linearGradient>
        <linearGradient id="${uid}-mid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${pal.mid}" stop-opacity="0.92"/>
          <stop offset="82%" stop-color="${pal.mid}" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="${nextPal.mid}" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="${uid}-fore" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${era.color}" stop-opacity="0.34"/>
          <stop offset="82%" stop-color="${era.color}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="${nextEra ? nextEra.color : era.color}" stop-opacity="0.34"/>
        </linearGradient>
        <linearGradient id="${uid}-groundfog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0"/>
          <stop offset="65%" stop-color="${era.color}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${era.color}" stop-opacity="0.34"/>
        </linearGradient>
      </defs>
      <!-- Luminous Kurzgesagt horizon atmospheric wash -->
      <rect x="0" y="28" width="${widthPx}" height="${H - 28}" fill="url(#${uid}-horizon)"/>
      <path d="${farPath}" fill="url(#${uid}-far)"/>
      <!-- Soft sunlit rim along distant hills -->
      <path d="${midPath}" fill="url(#${uid}-mid)"/>
      <path d="${midPath}" fill="none" stroke="${pal.glow}" stroke-width="1.6" opacity="0.26"/>
      <!-- Shimmering continuous winding valley stream / lava / circuit line -->
      <path d="${streamPath}" fill="none" stroke="${pal.glow}" stroke-width="4" stroke-linecap="round" opacity="0.34"/>
      <path class="era-stream-shimmer" d="${streamPath}" fill="none" stroke="#FFF7DC" stroke-width="1.4" stroke-linecap="round" opacity="0.42"/>
      <path d="${forePath}" fill="url(#${uid}-mid)"/>
      <path d="${forePath}" fill="url(#${uid}-fore)"/>
      <!-- Soft ground-fog blend melting hills into the sculpted era ribbon -->
      <rect x="0" y="106" width="${widthPx}" height="${H - 106}" fill="url(#${uid}-groundfog)"/>
      ${bridgeProps.join('')}
    </svg>
  `;
}

// Bumpy, organic, era-terrain-adapted Timeline Ribbon SVG!
// Every era gets its own sculpted top/bottom contour, strata texture & micro-details,
// while locking start/end edge heights (y=22 top, y=60 bottom) so eras connect seamlessly.
function renderEraRibbonSVG(era, nextEra, widthPx, segIdx) {
  const pal = ERA_TERRAIN_PALETTE[era.id] || ERA_TERRAIN_PALETTE.neolithic;
  const nextColor = nextEra ? nextEra.color : era.accent || era.color;
  const accent = era.accent || era.color;
  const uid = `rb-${era.id}-${segIdx}`;
  const H = 68;
  const BASE_TOP = 22;
  const BASE_BOT = 60;

  const step = pal.style === 'volcanic' || pal.style === 'cyber' ? 46 : pal.style === 'lunar' ? 68 : 56;
  const topSegments = [];
  const details = [];

  let x = 0;
  let i = 0;
  let topPath = `M 0 ${BASE_TOP}`;
  let highlightPath = `M 0 ${BASE_TOP}`;

  while (x < widthPx) {
    const jitter = Math.round((hashNoise(segIdx * 41 + i * 31) - 0.5) * 14);
    const nx = Math.min(x + Math.max(36, step + jitter), widthPx);
    const span = nx - x;
    const isLast = nx >= widthPx;
    const n1 = hashNoise(segIdx * 53 + i * 17 + 3);
    const n2 = hashNoise(segIdx * 89 + i * 29 + 11);
    const n3 = hashNoise(segIdx * 67 + i * 37 + 7);
    const endY = isLast ? BASE_TOP : BASE_TOP + Math.round((n2 - 0.5) * 11);
    // Asymmetric organic control points so no two curves look mathematically identical
    const asym1 = 0.24 + n3 * 0.24;
    const asym2 = 0.56 + (1 - n1) * 0.24;

    if (pal.style === 'volcanic') {
      // Softly rounded, organically bumpy basalt hills + glowing lava veins (no sharp spikes!)
      const peakX = Math.round(x + span * (0.36 + n1 * 0.28));
      const peakY = Math.round(8 + n1 * 12);
      const seg = ` C ${Math.round(x + span * asym1)} ${peakY - 2}, ${Math.round(x + span * asym2)} ${peakY + Math.round((n3 - 0.5) * 6)}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${x + 12} ${40 + (i % 3) * 4} Q ${peakX} ${35 + (i % 2) * 5} ${nx - 8} ${44}" stroke="#FFE066" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.45"/>`);
      }
    } else if (pal.style === 'meadow') {
      // Lush rolling Neolithic hills with subtle organic discrepancies + grass tufts & pebbles
      const c1x = Math.round(x + span * asym1);
      const c2x = Math.round(x + span * asym2);
      const bumpY = Math.round(7 + n1 * 13);
      const wobble = Math.round((n3 - 0.5) * 7);
      const seg = ` C ${c1x} ${bumpY + wobble}, ${c2x} ${bumpY - Math.round(wobble * 0.6) + 3}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        const gx = Math.round(x + span * 0.5);
        details.push(`<path d="M ${gx - 5} ${bumpY + 8} Q ${gx - 7} ${bumpY} ${gx - 1} ${bumpY + 4} M ${gx + 1} ${bumpY + 7} Q ${gx + 4} ${bumpY - 1} ${gx + 7} ${bumpY + 5}" stroke="#B7FF9E" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>`);
      }
      if (!isLast && i % 3 === 1) {
        details.push(`<ellipse cx="${Math.round(x + span * 0.5)}" cy="${44 + (i % 3) * 3}" rx="6" ry="2.6" fill="#071021" opacity="0.18"/>`);
      }
    } else if (pal.style === 'dunes') {
      // Sweeping golden sand dunes with softly curved crests & organic asymmetry
      const crestX = Math.round(x + span * (0.52 + n3 * 0.18));
      const crestY = Math.round(8 + n1 * 11);
      const seg = ` C ${Math.round(x + span * asym1)} ${crestY - 2}, ${crestX} ${crestY + 2}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast) {
        details.push(`<path d="M ${x + 8} ${39 + (i % 2) * 5} Q ${crestX} ${33 + (i % 3) * 3} ${nx - 6} ${42}" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.38"/>`);
      }
    } else if (pal.style === 'waves' || pal.style === 'ocean') {
      // Softly rolling coastal / oceanic swells with organic wave variation
      const peakX = Math.round(x + span * (0.44 + n3 * 0.18));
      const peakY = Math.round(8 + n1 * 11);
      const seg = ` C ${Math.round(x + span * asym1)} ${peakY + 7}, ${peakX} ${peakY - 2}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${peakX - 10} ${peakY + 12} Q ${peakX} ${peakY + 7} ${peakX + 12} ${peakY + 12}" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.4"/>`);
      }
    } else if (pal.style === 'industrial') {
      // Softly rounded embankment hills + iron rivet dots (no sharp corners!)
      const bumpY = Math.round(10 + n1 * 10);
      const seg = ` C ${Math.round(x + span * asym1)} ${bumpY}, ${Math.round(x + span * asym2)} ${bumpY + Math.round((n3 - 0.5) * 6)}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast) {
        details.push(`<circle cx="${Math.round(x + span * 0.5)}" cy="42" r="2.4" fill="#071021" opacity="0.28"/>`);
      }
    } else if (pal.style === 'lunar') {
      // Softly cratered moon surface: rounded rims dipping into smooth organic craters
      const rim1 = Math.round(x + span * (0.2 + n3 * 0.08));
      const midC = Math.round(x + span * (0.48 + (n2 - 0.5) * 0.1));
      const rim2 = Math.round(x + span * (0.76 + (n1 - 0.5) * 0.08));
      const rimY = Math.round(10 + n1 * 6);
      const dipY = rimY + 8 + Math.round(n3 * 4);
      const seg = ` Q ${rim1} ${rimY - 2}, ${rim1 + 6} ${rimY + 1} Q ${midC} ${dipY}, ${rim2 - 6} ${rimY + 1} Q ${rim2} ${rimY - 2}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<ellipse cx="${midC}" cy="${43 + (i % 2) * 4}" rx="10" ry="3.2" fill="#071021" opacity="0.22"/>`);
      }
    } else if (pal.style === 'cyber') {
      // Softly curved futuristic wave-hills + rounded glowing circuit traces (no sharp points!)
      const p1 = Math.round(x + span * asym1);
      const p2 = Math.round(x + span * asym2);
      const peakY = Math.round(8 + n1 * 11);
      const seg = ` C ${p1} ${peakY - 2}, ${p2} ${peakY + 4 + Math.round((n3 - 0.5) * 5)}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${x + 6} 44 Q ${p1} 37 ${p2} 44" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" fill="none" opacity="0.45"/><circle cx="${p1}" cy="39" r="2.4" fill="#FFFFFF" opacity="0.72"/>`);
      }
    } else {
      // Organic highland / aero rolling bumps with minor hand-drawn discrepancies
      const c1x = Math.round(x + span * asym1);
      const c2x = Math.round(x + span * asym2);
      const bumpY = Math.round(8 + n1 * 12);
      const wob = Math.round((n3 - 0.5) * 6);
      const seg = ` C ${c1x} ${bumpY + wob}, ${c2x} ${bumpY - wob + 3}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 1) {
        details.push(`<path d="M ${x + 10} 42 Q ${Math.round(x + span * 0.5)} 36 ${nx - 10} 42" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" fill="none" opacity="0.28"/>`);
      }
    }

    topSegments.push(nx);
    x = nx;
    i++;
  }

  // Gently undulating underside contour (also anchored at BASE_BOT on both ends for seamless joins)
  let botPath = `L ${widthPx} ${BASE_BOT}`;
  const botSteps = Math.max(4, Math.round(widthPx / 90));
  for (let b = botSteps - 1; b >= 0; b--) {
    const bx = Math.round((b / botSteps) * widthPx);
    const nextBx = Math.round(((b + 1) / botSteps) * widthPx);
    const midBx = Math.round((bx + nextBx) / 2);
    const sag = b === 0 ? BASE_BOT : BASE_BOT + Math.round((hashNoise(segIdx * 31 + b * 13) - 0.35) * 8);
    botPath += ` Q ${midBx} ${BASE_BOT + 4}, ${bx} ${sag}`;
  }
  botPath += ' Z';

  // Inner darker geological strata ribbons along the lower half + subtle pebble stipples
  const strataPath = `M 0 38 Q ${Math.round(widthPx * 0.25)} 32, ${Math.round(widthPx * 0.5)} 39 T ${widthPx} 38 L ${widthPx} ${BASE_BOT} L 0 ${BASE_BOT} Z`;
  const deepStrataPath = `M 0 50 Q ${Math.round(widthPx * 0.3)} 45, ${Math.round(widthPx * 0.6)} 51 T ${widthPx} 49 L ${widthPx} ${BASE_BOT} L 0 ${BASE_BOT} Z`;

  return `
    <svg class="era-ribbon-svg" viewBox="0 0 ${widthPx} ${H}" width="${widthPx}" height="${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${era.color}"/>
          <stop offset="68%" stop-color="${era.color}"/>
          <stop offset="100%" stop-color="${nextColor}"/>
        </linearGradient>
        <linearGradient id="${uid}-vert" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.24"/>
          <stop offset="32%" stop-color="#FFF7DC" stop-opacity="0"/>
          <stop offset="100%" stop-color="#050D26" stop-opacity="0.34"/>
        </linearGradient>
        <linearGradient id="${uid}-hi" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="70%" stop-color="#FFF7DC"/>
          <stop offset="100%" stop-color="${nextColor}"/>
        </linearGradient>
        <pattern id="${uid}-grain" width="44" height="22" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="7" r="1.4" fill="#FFF7DC" opacity="0.16"/>
          <circle cx="24" cy="14" r="1.8" fill="#050D26" opacity="0.16"/>
          <ellipse cx="36" cy="10" rx="3.2" ry="1.3" fill="#050D26" opacity="0.12"/>
        </pattern>
        <clipPath id="${uid}-clip">
          <path d="${topPath} ${botPath}"/>
        </clipPath>
      </defs>
      <!-- Main bumpy terrain-adapted ribbon body -->
      <path d="${topPath} ${botPath}" fill="url(#${uid}-fill)"/>
      <!-- Vertical cel-shading depth gradient (sunlit top crust -> deep shaded underside) -->
      <path d="${topPath} ${botPath}" fill="url(#${uid}-vert)"/>
      <!-- Tactile Kurzgesagt geological pebble/grain texture -->
      <rect x="0" y="0" width="${widthPx}" height="${H}" fill="url(#${uid}-grain)" clip-path="url(#${uid}-clip)"/>
      <!-- Two layered geological strata bands -->
      <path d="${strataPath}" fill="#071021" opacity="0.18" clip-path="url(#${uid}-clip)"/>
      <path d="${deepStrataPath}" fill="#040A1A" opacity="0.24" clip-path="url(#${uid}-clip)"/>
      <!-- Era-specific surface micro-details -->
      <g clip-path="url(#${uid}-clip)">
        ${details.join('')}
      </g>
      <!-- Luminous top rim highlight following every bump -->
      <path d="${highlightPath}" fill="none" stroke="url(#${uid}-hi)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.72"/>
    </svg>
  `;
}

// Bespoke Kurzgesagt Geometric Era Emblem SVGs for Sculptural Era Gateways
function renderEraGatewayEmblem(eraId, color, accent) {
  const c = color || '#4DC7EB';
  const a = accent || '#FFE066';
  const icons = {
    'fire-dawn':        `<path d="M24 9 C31 18 34 25 32 32 C30 37 26 39 24 39 C20 39 16 35 16 29 C16 23 20 17 24 9 Z" fill="${c}"/><path d="M24 20 C27 24 28 29 26 33 C25 35 23 35 22 33 C20 30 21 25 24 20 Z" fill="${a}"/>`,
    'neolithic':        `<path d="M24 38 L24 20" stroke="${a}" stroke-width="2.6" stroke-linecap="round"/><path d="M24 26 C15 26 12 18 16 14 C21 14 24 19 24 26 Z" fill="${c}"/><path d="M24 22 C33 22 36 14 32 10 C27 10 24 15 24 22 Z" fill="${a}"/>`,
    'bronze-age':       `<polygon points="24,11 38,36 10,36" fill="${c}"/><polygon points="24,11 31,36 24,36" fill="${a}" opacity="0.72"/><circle cx="24" cy="11" r="2.8" fill="#FFF7DC"/>`,
    'classical':        `<rect x="13" y="13" width="22" height="4" rx="2" fill="${a}"/><rect x="16" y="18" width="4" height="15" rx="1.5" fill="${c}"/><rect x="22" y="18" width="4" height="15" rx="1.5" fill="${c}"/><rect x="28" y="18" width="4" height="15" rx="1.5" fill="${c}"/><rect x="12" y="34" width="24" height="4" rx="2" fill="${a}"/>`,
    'medieval':         `<path d="M14 37 L14 23 C14 14 34 14 34 23 L34 37 Z" fill="${c}" opacity="0.88"/><circle cx="24" cy="22" r="5" fill="none" stroke="${a}" stroke-width="2"/><circle cx="24" cy="22" r="2" fill="#FFF7DC"/>`,
    'renaissance':      `<circle cx="24" cy="24" r="12" fill="none" stroke="${c}" stroke-width="2.4"/><polygon points="24,11 27,21 37,24 27,27 24,37 21,27 11,24 21,21" fill="${a}"/><circle cx="24" cy="24" r="2.6" fill="#071021"/>`,
    'industrial':       `<circle cx="24" cy="24" r="9" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="4 3"/><circle cx="24" cy="24" r="4.5" fill="${a}"/><circle cx="24" cy="24" r="2" fill="#071021"/>`,
    'atomic-flight':    `<ellipse cx="24" cy="24" rx="14" ry="5.5" transform="rotate(30 24 24)" fill="none" stroke="${c}" stroke-width="1.8"/><ellipse cx="24" cy="24" rx="14" ry="5.5" transform="rotate(-30 24 24)" fill="none" stroke="${a}" stroke-width="1.8"/><circle cx="24" cy="24" r="3.4" fill="#FFF7DC"/>`,
    'space-digital':    `<path d="M24 10 C29 16 30 24 28 32 L20 32 C18 24 19 16 24 10 Z" fill="${c}"/><circle cx="24" cy="21" r="3" fill="#FFF7DC"/><path d="M20 27 L14 33 L20 32 Z M28 27 L34 33 L28 32 Z" fill="${a}"/>`,
    'hypermodern':      `<polygon points="24,10 36,17 36,31 24,38 12,31 12,17" fill="none" stroke="${c}" stroke-width="2.2"/><circle cx="24" cy="24" r="5" fill="${a}"/><circle cx="24" cy="24" r="2.2" fill="#FFFFFF"/>`,
    'cosmic-origin':    `<circle cx="24" cy="24" r="6" fill="${a}"/><circle cx="24" cy="24" r="12" fill="none" stroke="${c}" stroke-width="1.8" stroke-dasharray="3 4"/>`,
    'primordial-life':  `<circle cx="24" cy="24" r="11" fill="${c}" opacity="0.35" stroke="${c}" stroke-width="2"/><circle cx="21" cy="22" r="4" fill="${a}"/><circle cx="28" cy="27" r="2.4" fill="#FFF7DC"/>`,
    'age-of-giants':    `<path d="M13 34 C15 20 26 14 35 16 C31 23 27 29 26 34 Z" fill="${c}"/><circle cx="29" cy="20" r="2" fill="${a}"/>`,
    'unwritten-future': `<circle cx="24" cy="24" r="10" fill="none" stroke="${c}" stroke-width="2"/><ellipse cx="24" cy="24" rx="16" ry="5" transform="rotate(-22 24 24)" fill="none" stroke="${a}" stroke-width="2"/><circle cx="24" cy="24" r="3" fill="#FFF7DC"/>`,
    'deep-future':      `<path d="M24 10 Q27 21 38 24 Q27 27 24 38 Q21 27 10 24 Q21 21 24 10 Z" fill="${c}"/><circle cx="24" cy="24" r="3.4" fill="${a}"/>`
  };
  const body = icons[eraId] || icons['renaissance'];
  return `<svg class="era-gateway-emblem" viewBox="0 0 48 48" width="38" height="38" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="rgba(7,13,34,0.88)" stroke="${c}" stroke-width="1.6"/>${body}</svg>`;
}

export function renderPanoramicTimeline(container, events, exploredSet, onSelectEvent) {
  container.innerHTML = '';
  if (!events.length) return;

  // Group consecutive events by Era so each Era gets a seamless colored ribbon segment
  const segments = [];
  events.forEach((ev) => {
    const era = getEraForEvent(ev);
    const prev = segments[segments.length - 1];
    if (prev && prev.era.id === era.id) {
      prev.events.push(ev);
    } else {
      segments.push({ era, events: [ev] });
    }
  });

  const track = document.createElement('div');
  track.className = 'panorama-track';

  const firstEra = segments[0]?.era || ERAS[0];
  const lastEra = segments[segments.length - 1]?.era || ERAS[ERAS.length - 1];

  // Seamless tapered landscape + bumpy ribbon lead-in / lead-out so start & end caps never cut off sharply
  function renderCapLandscapeSVG(era, side, w = 260) {
    const H = 150;
    const pal = ERA_TERRAIN_PALETTE[era.id] || ERA_TERRAIN_PALETTE['fire-dawn'];
    const isStart = side === 'start';
    const uid = `cap-land-${side}-${era.id}`;
    return `
      <svg class="era-landscape-svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-fade" x1="${isStart ? '0' : '1'}" y1="0" x2="${isStart ? '1' : '0'}" y2="0">
            <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
            <stop offset="22%" stop-color="#FFFFFF" stop-opacity="0.38"/>
            <stop offset="68%" stop-color="#FFFFFF" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="1"/>
          </linearGradient>
          <mask id="${uid}-mask">
            <rect x="0" y="0" width="${w}" height="${H}" fill="url(#${uid}-fade)"/>
          </mask>
          <linearGradient id="${uid}-horizon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0"/>
            <stop offset="68%" stop-color="${pal.glow}" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="${pal.glow}" stop-opacity="0.3"/>
          </linearGradient>
        </defs>
        <g mask="url(#${uid}-mask)" transform="${isStart ? '' : `translate(${w}, 0) scale(-1, 1)`}">
          <rect x="0" y="34" width="${w}" height="${H - 34}" fill="url(#${uid}-horizon)"/>
          <path d="M 18 ${H} C 78 142, 136 116, 194 114 C 224 112, 244 117, ${w} 118 L ${w} ${H} Z" fill="${pal.far}" opacity="0.78"/>
          <path d="M 34 ${H} C 96 144, 154 128, 208 124 C 232 122, 248 125, ${w} 126 L ${w} ${H} Z" fill="${pal.mid}" opacity="0.92"/>
          <path d="M 52 146 Q 134 134, 204 131 Q 236 130, ${w} 132" fill="none" stroke="${pal.glow}" stroke-width="3.6" stroke-linecap="round" opacity="0.34"/>
          <path d="M 52 146 Q 134 134, 204 131 Q 236 130, ${w} 132" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.35"/>
          <path d="M 48 ${H} C 110 148, 174 136, ${w} 136 L ${w} ${H} Z" fill="${pal.mid}" opacity="0.92"/>
          <path d="M 48 ${H} C 110 148, 174 136, ${w} 136 L ${w} ${H} Z" fill="${era.color}" opacity="0.34"/>
          <circle cx="52" cy="144" r="3.5" fill="${pal.glow}" opacity="0.9"/>
        </g>
      </svg>
    `;
  }

  function renderCapRibbonSVG(era, side, w = 260) {
    const H = 68;
    const pal = ERA_TERRAIN_PALETTE[era.id] || ERA_TERRAIN_PALETTE['fire-dawn'];
    const accent = era.accent || '#FFE066';
    const isStart = side === 'start';
    const uid = `cap-rib-${side}-${era.id}`;
    // Organic bumpy top edge rising smoothly from the cosmic spark at (28, 41) into exact edge y=22
    const topCurve = `M 28 41 C 62 36, 92 31, 124 27 C 144 21, 166 20, 186 24 C 206 16, 232 15, ${w} 22`;
    const bodyPath = `${topCurve} L ${w} 60 C 234 61, 206 62, 174 58 C 122 53, 68 46, 28 41 Z`;
    const strataPath = `M 28 41 C 92 43, 168 41, ${w} 42 L ${w} 60 C 234 61, 206 62, 174 58 C 122 53, 68 46, 28 41 Z`;
    return `
      <svg class="era-ribbon-svg" viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-fill" x1="${isStart ? '0' : '1'}" y1="0" x2="${isStart ? '1' : '0'}" y2="0">
            <stop offset="0%" stop-color="${era.color}" stop-opacity="0"/>
            <stop offset="28%" stop-color="${era.color}" stop-opacity="0.52"/>
            <stop offset="72%" stop-color="${era.color}" stop-opacity="0.98"/>
            <stop offset="100%" stop-color="${era.color}" stop-opacity="1"/>
          </linearGradient>
          <linearGradient id="${uid}-strata" x1="${isStart ? '0' : '1'}" y1="0" x2="${isStart ? '1' : '0'}" y2="0">
            <stop offset="0%" stop-color="#071021" stop-opacity="0"/>
            <stop offset="55%" stop-color="#071021" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#071021" stop-opacity="0.18"/>
          </linearGradient>
          <linearGradient id="${uid}-rim" x1="${isStart ? '0' : '1'}" y1="0" x2="${isStart ? '1' : '0'}" y2="0">
            <stop offset="0%" stop-color="${accent}" stop-opacity="0"/>
            <stop offset="40%" stop-color="${accent}" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="${accent}" stop-opacity="0.65"/>
          </linearGradient>
          <clipPath id="${uid}-clip">
            <path d="${bodyPath}"/>
          </clipPath>
        </defs>
        <g transform="${isStart ? '' : `translate(${w}, 0) scale(-1, 1)`}">
          <path d="${bodyPath}" fill="url(#${uid}-fill)"/>
          <!-- Matching lower geological strata band so two-tone shading flows seamlessly across the join -->
          <path d="${strataPath}" fill="url(#${uid}-strata)" clip-path="url(#${uid}-clip)"/>
          <path d="${topCurve}" fill="none" stroke="url(#${uid}-rim)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="30" cy="41" r="4.2" fill="${pal.glow}" opacity="0.88"/>
          <circle cx="30" cy="41" r="1.9" fill="#FFFFFF" opacity="0.9"/>
        </g>
      </svg>
    `;
  }

  // Leading cosmic dawn cap seamlessly flowing into the first era (#5 Bespoke Kurzgesagt Start Monument)
  const startCap = document.createElement('div');
  startCap.className = 'panorama-cap panorama-cap-start';
  startCap.style.setProperty('--era-color', firstEra.color);
  startCap.innerHTML = `
    <div class="cap-stage">
      <div class="cap-copy cap-copy-minimal cap-monument-start">
        <svg class="cap-compass-svg" viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="rgba(7,12,28,0.62)" stroke="${firstEra.color}" stroke-width="1.3" stroke-dasharray="14 6 8 6"/>
          <path d="M17 24 L31 24 M26 19 L31 24 L26 29" fill="none" stroke="#FCF4E9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <div class="cap-hint">GLIDE RIGHT</div>
      </div>
      <div class="era-landscape-backdrop">${renderCapLandscapeSVG(firstEra, 'start', 260)}</div>
    </div>
    <div class="cap-ribbon">${renderCapRibbonSVG(firstEra, 'start', 260)}</div>
  `;
  track.appendChild(startCap);

  let globalIndex = 0;

  segments.forEach((seg, segIdx) => {
    const nextSeg = segments[segIdx + 1];
    const nextEra = nextSeg ? nextSeg.era : null;
    const nextColor = nextEra ? nextEra.color : seg.era.accent || seg.era.color;
    const segWidth = Math.max(NODE_WIDTH, NODE_WIDTH + (seg.events.length - 1) * (NODE_WIDTH - NODE_OVERLAP));

    const segEl = document.createElement('section');
    segEl.className = `era-segment era-style-${seg.era.id}`;
    segEl.dataset.eraId = seg.era.id;
    segEl.style.setProperty('--era-color', seg.era.color);
    segEl.style.setProperty('--era-accent', seg.era.accent || seg.era.color);
    segEl.style.setProperty('--era-next-color', nextColor);

    // Soft atmospheric crossfade mist + Sculptural Kurzgesagt Era Gateway Monument at every era boundary
    if (segIdx > 0) {
      const mist = document.createElement('div');
      mist.className = 'era-transition-mist';
      mist.setAttribute('aria-hidden', 'true');
      segEl.appendChild(mist);

      const portal = document.createElement('div');
      portal.className = 'era-portal-gate era-gateway-monument';
      portal.dataset.eraGateway = seg.era.id;
      portal.style.setProperty('--portal-color', seg.era.color);
      portal.style.setProperty('--portal-accent', seg.era.accent || seg.era.color);
      portal.setAttribute('aria-hidden', 'true');
      const emblemSvg = renderEraGatewayEmblem(seg.era.id, seg.era.color, seg.era.accent);
      portal.innerHTML = `
        <div class="era-gateway-spire"></div>
        <div class="era-gateway-card">
          ${emblemSvg}
          <span class="era-gateway-sep" aria-hidden="true"></span>
          <div class="era-gateway-meta">
            <span class="era-gateway-chapter">CHAPTER ${String(segIdx + 1).padStart(2, '0')}</span>
            <strong class="era-gateway-title">${seg.era.shortName || seg.era.name}</strong>
            <span class="era-gateway-span">${seg.era.range}</span>
          </div>
        </div>
      `;
      segEl.appendChild(portal);
    }

    // Continuous overlapping illustrated scenes row with unbroken background terrain
    const scenesRow = document.createElement('div');
    scenesRow.className = 'era-scenes';

    const backdropWrap = document.createElement('div');
    backdropWrap.className = 'era-landscape-backdrop';
    backdropWrap.innerHTML = renderEraLandscapeSVG(seg.era, nextEra, segWidth, segIdx);
    scenesRow.appendChild(backdropWrap);

    // Subtle Kurzgesagt editorial date-range watermark floating in the deep sky behind each era
    const watermark = document.createElement('div');
    watermark.className = 'era-sky-watermark';
    watermark.setAttribute('aria-hidden', 'true');
    watermark.textContent = seg.era.range;
    segEl.appendChild(watermark);

    const LANDMARK_HERO_IDS = new Set([1, 12, 23, 27, 33, 46, 60, 70, 86, 87, 96, 98, 103, 104, 108, 110]);
    seg.events.forEach((ev, evSegIdx) => {
      const isExplored = exploredSet.has(ev.id);
      const isLandmark = LANDMARK_HERO_IDS.has(ev.id) || evSegIdx === 0;
      const pinTier = globalIndex % 3; // 0 = high, 1 = mid, 2 = low (staggered like Kurzgesagt poster)
      const tierClass = pinTier === 0 ? 'pin-high' : pinTier === 1 ? 'pin-mid' : 'pin-low';
      const numLabel = `#${String(events.length >= 100 ? globalIndex + 1 : ev.id).padStart(3, '0')}`;
      const pin = buildEventPinSpec(ev, seg.era.color);

      const node = document.createElement('article');
      node.className = `pano-node ${tierClass}${isExplored ? ' explored' : ''}${isLandmark ? ' is-landmark-hero' : ''}`;
      node.dataset.eventId = String(ev.id);
      node.dataset.eraId = seg.era.id;
      node.style.setProperty('--node-color', seg.era.color);
      node.style.setProperty('--pin-c1', pin.c1);
      node.style.setProperty('--pin-c2', pin.c2);
      node.style.setProperty('--pin-c3', pin.c3);
      node.style.setProperty('--pin-tilt', `${pin.tilt}deg`);
      node.style.setProperty('--pin-radius', pin.radius);
      node.style.zIndex = String(10 + (globalIndex % 2));
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      node.setAttribute('aria-label', `${ev.title}, ${ev.date}. Click to explore in detail.`);

      node.innerHTML = `
        <div class="pano-pin plaque-${pin.theme}">
          <div class="pano-pin-meta">
            ${pin.emblemSVG}
            <span class="pano-num">${numLabel}</span>
            <span class="pano-date">${ev.date}</span>
            ${isExplored ? '<span class="pano-check" title="Explored">&#10003;</span>' : ''}
          </div>
          <h3 class="pano-title">${ev.title}</h3>
          ${pin.locationShort ? `<div class="pano-loc">${pin.locationShort}</div>` : ''}
          <span class="pano-hover-pill">Explore &rarr;</span>
        </div>
        <div class="pano-stem" aria-hidden="true"></div>
        <div class="pano-art">
          ${renderEventSVG(ev, 'panorama')}
        </div>
        <div class="pano-ground-tick" aria-hidden="true"><span>${String(events.length >= 100 ? globalIndex + 1 : ev.id).padStart(3, '0')}</span></div>
        <p class="pano-caption">${ev.brief}</p>
      `;

      const openHandler = () => onSelectEvent(ev.id);
      node.addEventListener('click', (e) => {
        // Ignore click if user was actively dragging to pan
        if (container.dataset.dragging === 'true') return;
        e.stopPropagation();
        openHandler();
      });
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      scenesRow.appendChild(node);
      globalIndex++;
    });

    // Sculpted Geological Underground Strata Ribbon (no flat text strip stamped over the dirt!)
    const ribbon = document.createElement('div');
    ribbon.className = 'era-ribbon-bar';
    ribbon.innerHTML = `${renderEraRibbonSVG(seg.era, nextEra, segWidth, segIdx)}`;

    segEl.appendChild(scenesRow);
    segEl.appendChild(ribbon);
    track.appendChild(segEl);
  });

  // Trailing cosmic present cap seamlessly tapering out of the final era (#5 Horizon Monument + Future CTA)
  const endCap = document.createElement('div');
  endCap.className = 'panorama-cap panorama-cap-end';
  endCap.style.setProperty('--era-color', lastEra.color);
  endCap.innerHTML = `
    <div class="cap-stage">
      <div class="cap-copy cap-monument-end">
        <svg class="cap-horizon-svg" viewBox="0 0 64 42" width="56" height="36" aria-hidden="true">
          <path d="M6 34 A26 26 0 0 1 58 34" fill="none" stroke="${lastEra.color}" stroke-width="1.6" stroke-dasharray="6 5"/>
          <circle cx="32" cy="22" r="5" fill="#FCF4E9"/>
          <circle cx="32" cy="22" r="10" fill="none" stroke="#FFE066" stroke-width="1.1" opacity="0.65"/>
        </svg>
        <div class="cap-badge">TO BE CONTINUED</div>
        <div class="cap-year">THE FUTURE</div>
        <button type="button" class="cap-future-cta" data-jump-future="1">Explore Future Scale &rarr;</button>
      </div>
      <div class="era-landscape-backdrop">${renderCapLandscapeSVG(lastEra, 'end', 260)}</div>
    </div>
    <div class="cap-ribbon">${renderCapRibbonSVG(lastEra, 'end', 260)}</div>
  `;
  track.appendChild(endCap);

  container.appendChild(track);
}

export function renderMinimap(container, events, eras = ERAS) {
  if (!container) return;
  const total = Math.max(events.length, 1);

  // Build proportional rainbow segments for each era present
  const counts = new Map();
  events.forEach((ev) => {
    counts.set(ev.era, (counts.get(ev.era) || 0) + 1);
  });

  const segmentsHtml = eras.filter((era) => counts.has(era.id))
    .map((era) => {
      const pct = ((counts.get(era.id) / total) * 100).toFixed(2);
      const safeName = String(era.name).replace(/&/g, '&amp;');
      const safeRange = String(era.range).replace(/&/g, '&amp;');
      return `<div class="minimap-seg" style="width:${pct}%;background:${era.color}" title="${safeName} (${safeRange})" data-era="${era.id}" data-era-name="${safeName}" data-era-range="${safeRange}"></div>`;
    })
    .join('');

  container.innerHTML = `
    <div class="minimap-track-bg">${segmentsHtml}</div>
    <div class="minimap-thumb" id="minimap-thumb"></div>
  `;
}

export function renderCivilizationChart(container) {
  if (!container) return;
  container.innerHTML = CIVILIZATION_BARS.map((row) => `
    <div class="civ-row">
      <div class="civ-region">${row.region}</div>
      <div class="civ-track">
        ${row.spans.map((span) => `
          <div
            class="civ-bar"
            title="${row.region}: ${span.label}"
            style="left:${span.start}%;width:${Math.max(span.end - span.start, 4)}%;background:${row.color};"
          >
            ${span.label}
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}
