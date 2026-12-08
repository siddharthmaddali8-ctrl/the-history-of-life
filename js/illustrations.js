// Kurzgesagt-Style Procedural Animated Panoramic SVG Scene Engine (v3.0)
// Checks dedicated event-specific monument & landmark scenes first, then routes to modular era renderers.
// Wraps all 108 dioramas in a global Kurzgesagt directional depth, rim-light, grounded-shadow & ambient-mote pipeline.

import { renderMonumentScene } from './scenes/monuments.js?v=11';
import { renderLandmarkScene } from './scenes/landmarks.js?v=11';
import { renderUniqueEarlyScene } from './scenes/unique-early.js?v=13';
import { renderUniqueMidScene } from './scenes/unique-mid.js?v=11';
import { renderUniqueModernScene } from './scenes/unique-modern.js?v=13';
import { renderPrehistoryScene } from './scenes/prehistory.js?v=13';
import { renderAncientScene } from './scenes/ancient.js?v=11';
import { renderMedievalScene } from './scenes/medieval.js?v=11';
import { renderModernScene } from './scenes/modern.js?v=13';
import { seeded, signedJitter, setCurrentBirdContext } from './scenes/helpers.js?v=11';
import { kzCelestialBackdrop, kzRichClouds, kzHorizonScenery, kzForegroundFlora } from './scenes/textures.js?v=6';
import { renderDioramaEasterEgg } from './easter-eggs.js?v=6';

let uidCounter = 0;

const PREHISTORY_SCENES = new Set([
  'fire', 'tools', 'cave-art', 'migration', 'farming', 'temple', 'pottery', 'wheel', 'writing'
]);
const ANCIENT_SCENES = new Set([
  'pyramid', 'city', 'scroll', 'ship', 'war-empire', 'culture'
]);
const MEDIEVAL_SCENES = new Set([
  'compass', 'printing', 'telescope', 'microscope'
]);

function renderHeroBackdrop(uid, c1, c2) {
  return `
    <rect width="340" height="260" fill="url(#${uid}-sky)"/>
    <circle cx="52" cy="36" r="2" fill="#FFFFFF" opacity="0.7"/>
    <circle cx="118" cy="24" r="1.6" fill="#6BF0FF" opacity="0.75"/>
    <circle cx="212" cy="32" r="2.2" fill="#FFE066" opacity="0.75"/>
    <circle cx="294" cy="44" r="1.8" fill="#FFFFFF" opacity="0.65"/>
    <circle cx="38" cy="94" r="1.4" fill="#FF99C8" opacity="0.65"/>
    <circle cx="308" cy="96" r="1.6" fill="#00F5D4" opacity="0.7"/>
    <ellipse cx="170" cy="252" rx="180" ry="38" fill="${c1}" opacity="0.16"/>
    <ellipse cx="170" cy="256" rx="120" ry="22" fill="${c2}" opacity="0.14"/>
  `;
}

// Delicate atmospheric drifting motes (fireflies / pollen / dust / starlight) for all 108 dioramas
function renderAmbientMotes(seed, c1, c2) {
  const spots = [
    [68, 198, 2.2],
    [136, 174, 1.8],
    [206, 188, 2.4],
    [272, 172, 1.7]
  ];
  return spots.map(([bx, by, r], i) => {
    const x = bx + (seeded(seed * 13 + i * 19, 28) - 14);
    const y = by + (seeded(seed * 29 + i * 11, 24) - 12);
    const col = i % 2 === 0 ? c2 : c1;
    const delay = ((seeded(seed + i * 7, 30) / 10)).toFixed(2);
    return `<circle class="kz-float-up" style="animation-delay:${delay}s" cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="0.68"/>`;
  }).join('');
}

export function renderEventSVG(event, variant = 'panorama') {
  const uid = `kz${++uidCounter}`;
  const palette = event.palette || ['#00D4E6', '#FFB800', '#FF4D79'];
  const [c1, c2] = palette;
  const scene = event.scene || 'science';
  const isHero = variant === 'hero';

  setCurrentBirdContext(event);
  let inner =
    renderMonumentScene(event, uid, palette) ||
    renderLandmarkScene(event, uid, palette) ||
    renderUniqueEarlyScene(event, uid, palette) ||
    renderUniqueMidScene(event, uid, palette) ||
    renderUniqueModernScene(event, uid, palette);

  if (!inner) {
    if (PREHISTORY_SCENES.has(scene)) {
      inner = renderPrehistoryScene(scene, event, uid, palette);
    } else if (ANCIENT_SCENES.has(scene)) {
      inner = renderAncientScene(scene, event, uid, palette);
    } else if (MEDIEVAL_SCENES.has(scene)) {
      inner = renderMedievalScene(scene, event, uid, palette);
    } else {
      inner = renderModernScene(scene, event, uid, palette);
    }
  }

  // Subtle deterministic hand-placed organic imperfections per diorama so nothing feels 100% mathematically mirrored
  const dDx = signedJitter(event.id * 11 + 3, 4.2);
  const dDy = signedJitter(event.id * 13 + 7, 1.4);
  const dRot = signedJitter(event.id * 17 + 5, 1.35);
  const dSx = +(1 + signedJitter(event.id * 19 + 9, 0.024)).toFixed(3);
  const dSy = +(1 + signedJitter(event.id * 23 + 11, 0.022)).toFixed(3);
  const shCx = +(170 + signedJitter(event.id * 29, 7.5)).toFixed(1);
  const shRx = +(112 + signedJitter(event.id * 31, 9)).toFixed(1);
  const shRot = signedJitter(event.id * 37, 1.4);

  return `
    <svg
      class="kz-svg ${isHero ? 'kz-svg-hero' : 'kz-svg-panorama'}"
      viewBox="0 0 340 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${event.title} Kurzgesagt-style animated illustration"
    >
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0B1730"/>
          <stop offset="65%" stop-color="#142A54"/>
          <stop offset="100%" stop-color="#1B366B"/>
        </linearGradient>
        <filter id="${uid}-depth" x="-12%" y="-12%" width="124%" height="128%" color-interpolation-filters="sRGB">
          <!-- Crisp Kurzgesagt lower-undertone cel-shading (two-step darker bottom band clipped strictly inside every diorama silhouette!) -->
          <feOffset in="SourceAlpha" dx="-1.6" dy="-5.5" result="shiftUp1"/>
          <feComposite in="SourceAlpha" in2="shiftUp1" operator="out" result="lowerBand1"/>
          <feFlood flood-color="#071021" flood-opacity="0.26" result="shadeColor1"/>
          <feComposite in="shadeColor1" in2="lowerBand1" operator="in" result="celShade1"/>

          <feOffset in="SourceAlpha" dx="-2.2" dy="-12" result="shiftUp2"/>
          <feComposite in="SourceAlpha" in2="shiftUp2" operator="out" result="lowerBand2"/>
          <feFlood flood-color="#071021" flood-opacity="0.13" result="shadeColor2"/>
          <feComposite in="shadeColor2" in2="lowerBand2" operator="in" result="celShade2"/>

          <!-- Subtle sunlit top-left Kurzgesagt rim highlight -->
          <feOffset in="SourceAlpha" dx="1.2" dy="2.5" result="shiftDown"/>
          <feComposite in="SourceAlpha" in2="shiftDown" operator="out" result="upperRim"/>
          <feFlood flood-color="#FFF8E7" flood-opacity="0.14" result="rimColor"/>
          <feComposite in="rimColor" in2="upperRim" operator="in" result="celRim"/>

          <feMerge result="shaded">
            <feMergeNode in="SourceGraphic"/>
            <feMergeNode in="celShade2"/>
            <feMergeNode in="celShade1"/>
            <feMergeNode in="celRim"/>
          </feMerge>
          <feDropShadow in="shaded" dx="1.5" dy="3.5" stdDeviation="2.2" flood-color="#050B18" flood-opacity="0.34"/>
        </filter>
      </defs>
      ${isHero ? renderHeroBackdrop(uid, c1, c2) : ''}
      <!-- Plane 1: Celestial accents & stylized Kurzgesagt pill-clouds -->
      ${kzCelestialBackdrop(event.era || 'neolithic', uid, event.id, palette)}
      ${kzRichClouds(event.id, '#D8F3FF', c1)}
      <!-- Plane 2: Distant miniature Kurzgesagt landscape valley / rivers / islands / mesas -->
      ${kzHorizonScenery(event.era || 'neolithic', uid, event.id, palette)}
      <!-- Grounded ambient-occlusion contact shadow -->
      <ellipse cx="${shCx}" cy="252" rx="${shRx}" ry="9" fill="#040A18" opacity="0.3" transform="rotate(${shRot} ${shCx} 252)"/>
      <!-- Plane 3: Main cel-shaded hero diorama with crisp Kurzgesagt layered depth shadow & subtle organic hand-crafted tilt -->
      <g filter="url(#${uid}-depth)">
        <g transform="translate(${170 + dDx}, ${232 + dDy}) rotate(${dRot}) scale(${dSx}, ${dSy}) translate(-170, -232)">
          ${inner}
        </g>
      </g>
      <!-- Plane 4: Lush deep-toned Kurzgesagt foreground silhouette framing flora, motes & hidden Easter egg -->
      ${kzForegroundFlora(event.era || 'neolithic', event.id, palette)}
      ${renderAmbientMotes(event.id, c1, c2)}
      ${renderDioramaEasterEgg(event.id)}
    </svg>
  `;
}
