// Seamless Horizontal Kurzgesagt Panoramic Timeline Renderer
// Zero boxes, zero hard edges — overlapping feathered dioramas flowing atop a
// continuous full-era landscape backdrop and a bumpy, terrain-adapted era ribbon.

import { renderEventSVG } from './illustrations.js';
import { getEraForEvent } from './data/events.js';
import { ERAS, CIVILIZATION_BARS } from './data/eras.js';

const NODE_WIDTH = 340;
const NODE_OVERLAP = 62;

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

  // Build unbroken distant horizon curve (starts & ends at y=118 so era boundaries connect smoothly)
  const stepFar = 110;
  const farPts = [];
  for (let x = 0; x <= widthPx; x += stepFar) {
    const isEdge = x === 0 || x + stepFar > widthPx;
    const n = hashNoise(segIdx * 97 + x * 0.03);
    let y = 118;
    if (!isEdge) {
      if (pal.style === 'volcanic' || pal.style === 'cyber') {
        y = 58 + Math.round(n * 42);
      } else if (pal.style === 'dunes' || pal.style === 'meadow') {
        y = 74 + Math.round(n * 30);
      } else if (pal.style === 'lunar') {
        y = 82 + Math.round(n * 24);
      } else {
        y = 68 + Math.round(n * 36);
      }
    }
    farPts.push([Math.min(x, widthPx), y]);
  }
  if (farPts[farPts.length - 1][0] < widthPx) farPts.push([widthPx, 118]);

  let farPath = `M 0 ${H} L 0 ${farPts[0][1]}`;
  for (let i = 1; i < farPts.length; i++) {
    const [x0, y0] = farPts[i - 1];
    const [x1, y1] = farPts[i];
    if (pal.style === 'volcanic' || pal.style === 'cyber') {
      farPath += ` L ${x1} ${y1}`;
    } else {
      const mx = Math.round((x0 + x1) / 2);
      farPath += ` Q ${x0 + Math.round((x1 - x0) * 0.45)} ${y0}, ${mx} ${Math.round((y0 + y1) / 2)} T ${x1} ${y1}`;
    }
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
      </defs>
      <!-- Luminous Kurzgesagt horizon atmospheric wash -->
      <rect x="0" y="34" width="${widthPx}" height="${H - 34}" fill="url(#${uid}-horizon)"/>
      <path d="${farPath}" fill="url(#${uid}-far)"/>
      <path d="${midPath}" fill="url(#${uid}-mid)"/>
      <!-- Shimmering continuous winding valley stream / lava / circuit line -->
      <path d="${streamPath}" fill="none" stroke="${pal.glow}" stroke-width="4" stroke-linecap="round" opacity="0.32"/>
      <path d="${streamPath}" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.35"/>
      <path d="${forePath}" fill="url(#${uid}-mid)"/>
      <path d="${forePath}" fill="url(#${uid}-fore)"/>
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
    const nx = Math.min(x + step, widthPx);
    const span = nx - x;
    const isLast = nx >= widthPx;
    const n1 = hashNoise(segIdx * 53 + i * 17 + 3);
    const n2 = hashNoise(segIdx * 89 + i * 29 + 11);
    const endY = isLast ? BASE_TOP : BASE_TOP + Math.round((n2 - 0.5) * 10);

    if (pal.style === 'volcanic') {
      // Jagged basalt volcanic ridges + glowing lava crack dots
      const peakX = Math.round(x + span * (0.35 + n1 * 0.3));
      const peakY = Math.round(6 + n1 * 13);
      const seg = ` L ${peakX} ${peakY} L ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${x + 12} ${40 + (i % 3) * 4} Q ${peakX} ${35 + (i % 2) * 5} ${nx - 8} ${44}" stroke="#FFE066" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.45"/>`);
      }
    } else if (pal.style === 'meadow') {
      // Lush rolling Neolithic hills + cute grass tufts & pebbles
      const c1x = Math.round(x + span * 0.32);
      const c2x = Math.round(x + span * 0.68);
      const bumpY = Math.round(6 + n1 * 14);
      const seg = ` C ${c1x} ${bumpY}, ${c2x} ${bumpY + 2}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        const gx = Math.round(x + span * 0.5);
        details.push(`<path d="M ${gx - 5} ${bumpY + 7} Q ${gx - 7} ${bumpY - 2} ${gx - 1} ${bumpY + 3} M ${gx + 1} ${bumpY + 6} Q ${gx + 4} ${bumpY - 3} ${gx + 7} ${bumpY + 4}" stroke="#B7FF9E" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65"/>`);
      }
      if (!isLast && i % 3 === 1) {
        details.push(`<ellipse cx="${Math.round(x + span * 0.5)}" cy="${44 + (i % 3) * 3}" rx="6" ry="2.6" fill="#071021" opacity="0.18"/>`);
      }
    } else if (pal.style === 'dunes') {
      // Sweeping golden sand dunes with crisp crest ridges
      const crestX = Math.round(x + span * 0.62);
      const crestY = Math.round(7 + n1 * 12);
      const seg = ` Q ${Math.round(x + span * 0.28)} ${crestY - 3}, ${crestX} ${crestY} Q ${Math.round(x + span * 0.84)} ${crestY + 7}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast) {
        details.push(`<path d="M ${x + 8} ${39 + (i % 2) * 5} Q ${crestX} ${33 + (i % 3) * 3} ${nx - 6} ${42}" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.38"/>`);
      }
    } else if (pal.style === 'waves' || pal.style === 'ocean') {
      // Curling coastal / oceanic swells with white foam crests
      const peakX = Math.round(x + span * 0.5);
      const peakY = Math.round(7 + n1 * 12);
      const seg = ` Q ${Math.round(x + span * 0.25)} ${peakY + 10}, ${peakX} ${peakY} Q ${Math.round(x + span * 0.78)} ${peakY - 2}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${peakX - 10} ${peakY + 12} Q ${peakX} ${peakY + 7} ${peakX + 12} ${peakY + 12}" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.4"/>`);
      }
    } else if (pal.style === 'industrial') {
      // Stepped embankment bumps + iron rivet dots
      const midX1 = Math.round(x + span * 0.25);
      const midX2 = Math.round(x + span * 0.72);
      const bumpY = Math.round(11 + n1 * 10);
      const seg = ` L ${midX1} ${bumpY} Q ${Math.round(x + span * 0.5)} ${bumpY - 4}, ${midX2} ${bumpY} L ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast) {
        details.push(`<circle cx="${Math.round(x + span * 0.5)}" cy="42" r="2.4" fill="#071021" opacity="0.28"/>`);
      }
    } else if (pal.style === 'lunar') {
      // Cratered moon surface: raised rims dipping into smooth lunar craters!
      const rim1 = Math.round(x + span * 0.22);
      const midC = Math.round(x + span * 0.5);
      const rim2 = Math.round(x + span * 0.78);
      const rimY = Math.round(9 + n1 * 7);
      const dipY = rimY + 9;
      const seg = ` Q ${rim1} ${rimY - 3}, ${rim1 + 6} ${rimY} Q ${midC} ${dipY}, ${rim2 - 6} ${rimY} Q ${rim2} ${rimY - 3}, ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<ellipse cx="${midC}" cy="${43 + (i % 2) * 4}" rx="10" ry="3.2" fill="#071021" opacity="0.22"/>`);
      }
    } else if (pal.style === 'cyber') {
      // Faceted crystalline / digital terrain peaks + glowing circuit nodes
      const p1 = Math.round(x + span * 0.35);
      const p2 = Math.round(x + span * 0.68);
      const peakY = Math.round(7 + n1 * 12);
      const seg = ` L ${p1} ${peakY} L ${p2} ${peakY + 4} L ${nx} ${endY}`;
      topPath += seg;
      highlightPath += seg;
      if (!isLast && i % 2 === 0) {
        details.push(`<path d="M ${x + 6} 44 L ${p1} 38 L ${p2} 44" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity="0.45"/><circle cx="${p1}" cy="38" r="2.4" fill="#FFFFFF" opacity="0.72"/>`);
      }
    } else {
      // Organic highland / aero rolling bumps
      const c1x = Math.round(x + span * 0.35);
      const c2x = Math.round(x + span * 0.68);
      const bumpY = Math.round(7 + n1 * 13);
      const seg = ` C ${c1x} ${bumpY}, ${c2x} ${bumpY + 4}, ${nx} ${endY}`;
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

  // Inner darker geological strata ribbon along the lower half
  const strataPath = `M 0 42 Q ${Math.round(widthPx * 0.25)} 36, ${Math.round(widthPx * 0.5)} 43 T ${widthPx} 42 L ${widthPx} ${BASE_BOT} L 0 ${BASE_BOT} Z`;

  return `
    <svg class="era-ribbon-svg" viewBox="0 0 ${widthPx} ${H}" width="${widthPx}" height="${H}" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-fill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${era.color}"/>
          <stop offset="80%" stop-color="${era.color}"/>
          <stop offset="100%" stop-color="${nextColor}"/>
        </linearGradient>
        <linearGradient id="${uid}-hi" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${accent}"/>
          <stop offset="80%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="${nextColor}"/>
        </linearGradient>
        <clipPath id="${uid}-clip">
          <path d="${topPath} ${botPath}"/>
        </clipPath>
      </defs>
      <!-- Main bumpy terrain-adapted ribbon body -->
      <path d="${topPath} ${botPath}" fill="url(#${uid}-fill)"/>
      <!-- Subtle lower geological strata band -->
      <path d="${strataPath}" fill="#071021" opacity="0.18" clip-path="url(#${uid}-clip)"/>
      <!-- Era-specific surface micro-details -->
      <g clip-path="url(#${uid}-clip)">
        ${details.join('')}
      </g>
      <!-- Luminous top rim highlight following every bump -->
      <path d="${highlightPath}" fill="none" stroke="url(#${uid}-hi)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.65"/>
    </svg>
  `;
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

  // Leading cosmic intro cap
  const startCap = document.createElement('div');
  startCap.className = 'panorama-cap panorama-cap-start';
  startCap.innerHTML = `
    <div class="cap-badge">BEGINNING OF HUMAN HISTORY</div>
    <div class="cap-year">~1,500,000 BCE</div>
    <div class="cap-hint">Scroll or drag &rarr;</div>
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

    // Soft atmospheric crossfade mist at era transitions (no hard vertical line!)
    if (segIdx > 0) {
      const mist = document.createElement('div');
      mist.className = 'era-transition-mist';
      mist.setAttribute('aria-hidden', 'true');
      segEl.appendChild(mist);
    }

    // Continuous overlapping illustrated scenes row with unbroken background terrain
    const scenesRow = document.createElement('div');
    scenesRow.className = 'era-scenes';

    const backdropWrap = document.createElement('div');
    backdropWrap.className = 'era-landscape-backdrop';
    backdropWrap.innerHTML = renderEraLandscapeSVG(seg.era, nextEra, segWidth, segIdx);
    scenesRow.appendChild(backdropWrap);

    seg.events.forEach((ev) => {
      const isExplored = exploredSet.has(ev.id);
      const pinTier = globalIndex % 3; // 0 = high, 1 = mid, 2 = low (staggered like Kurzgesagt poster)
      const tierClass = pinTier === 0 ? 'pin-high' : pinTier === 1 ? 'pin-mid' : 'pin-low';
      const numLabel = `#${String(ev.id).padStart(3, '0')}`;

      const node = document.createElement('article');
      node.className = `pano-node ${tierClass}${isExplored ? ' explored' : ''}`;
      node.dataset.eventId = String(ev.id);
      node.dataset.eraId = seg.era.id;
      node.style.setProperty('--node-color', seg.era.color);
      node.style.zIndex = String(10 + (globalIndex % 2));
      node.setAttribute('tabindex', '0');
      node.setAttribute('role', 'button');
      node.setAttribute('aria-label', `${ev.title}, ${ev.date}. Click to explore in detail.`);

      node.innerHTML = `
        <div class="pano-pin">
          <div class="pano-pin-meta">
            <span class="pano-num">${numLabel}</span>
            <span class="pano-date">${ev.date}</span>
            ${isExplored ? '<span class="pano-check" title="Explored">&#10003;</span>' : ''}
          </div>
          <h3 class="pano-title">${ev.title}</h3>
          <span class="pano-hover-pill">Explore &rarr;</span>
        </div>
        <div class="pano-stem" aria-hidden="true"></div>
        <div class="pano-art">
          ${renderEventSVG(ev, 'panorama')}
        </div>
        <div class="pano-ribbon-dot" aria-hidden="true"></div>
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

    // Bumpy, Terrain-Adapted Organic Kurzgesagt Era Ribbon directly beneath the scenes
    const ribbon = document.createElement('div');
    ribbon.className = 'era-ribbon-bar';
    ribbon.innerHTML = `
      ${renderEraRibbonSVG(seg.era, nextEra, segWidth, segIdx)}
      <div class="era-ribbon-label">
        <span class="era-ribbon-name">${seg.era.name}</span>
        <span class="era-ribbon-range">${seg.era.range}</span>
      </div>
    `;

    segEl.appendChild(scenesRow);
    segEl.appendChild(ribbon);
    track.appendChild(segEl);
  });

  // Trailing cosmic present cap
  const endCap = document.createElement('div');
  endCap.className = 'panorama-cap panorama-cap-end';
  endCap.innerHTML = `
    <div class="cap-badge">TO BE CONTINUED...</div>
    <div class="cap-year">THE FUTURE</div>
    <div class="cap-hint">What happens next is up to us &#10024;</div>
  `;
  track.appendChild(endCap);

  container.appendChild(track);
}

export function renderMinimap(container, events) {
  if (!container) return;
  const total = Math.max(events.length, 1);

  // Build proportional rainbow segments for each era present
  const counts = new Map();
  events.forEach((ev) => {
    counts.set(ev.era, (counts.get(ev.era) || 0) + 1);
  });

  const segmentsHtml = ERAS.filter((era) => counts.has(era.id))
    .map((era) => {
      const pct = ((counts.get(era.id) / total) * 100).toFixed(2);
      return `<div class="minimap-seg" style="width:${pct}%;background:${era.color}" title="${era.name} (${era.range})" data-era="${era.id}"></div>`;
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
