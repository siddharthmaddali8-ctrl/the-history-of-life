// Kurzgesagt-Style Procedural Animated Panoramic SVG Scene Engine (v3.0)
// Checks dedicated event-specific monument & landmark scenes first, then routes to modular era renderers.
// Wraps all 108 dioramas in a global Kurzgesagt directional depth, rim-light, grounded-shadow & ambient-mote pipeline.

import { renderMonumentScene } from './scenes/monuments.js?v=17';
import { renderLandmarkScene } from './scenes/landmarks.js?v=17';
import { renderUniqueEarlyScene } from './scenes/unique-early.js?v=17';
import { renderUniqueMidScene } from './scenes/unique-mid.js?v=17';
import { renderUniqueModernScene } from './scenes/unique-modern.js?v=17';
import { renderPrehistoryScene } from './scenes/prehistory.js?v=17';
import { renderAncientScene } from './scenes/ancient.js?v=17';
import { renderMedievalScene } from './scenes/medieval.js?v=17';
import { renderModernScene } from './scenes/modern.js?v=17';
import { seeded, signedJitter, setCurrentBirdContext } from './scenes/helpers.js?v=17';
import { kzCelestialBackdrop, kzRichClouds, kzHorizonScenery } from './scenes/textures.js?v=6';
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
  // Transparent sky so the hero diorama blends seamlessly into the full-bleed modal space backdrop (no rectangular box!)
  return `
    <circle cx="52" cy="36" r="2" fill="#FFFFFF" opacity="0.7"/>
    <circle cx="118" cy="24" r="1.6" fill="#6BF0FF" opacity="0.75"/>
    <circle cx="212" cy="32" r="2.2" fill="#FFE066" opacity="0.75"/>
    <circle cx="294" cy="44" r="1.8" fill="#FFFFFF" opacity="0.65"/>
    <circle cx="38" cy="94" r="1.4" fill="#FF99C8" opacity="0.65"/>
    <circle cx="308" cy="96" r="1.6" fill="#00F5D4" opacity="0.7"/>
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

  const shCx = +(170 + signedJitter(event.id * 29, 6)).toFixed(1);
  const shRx = +(108 + signedJitter(event.id * 31, 8)).toFixed(1);

  const seamMaskDefs = isHero ? '' : `
        <!-- Seamless horizontal + bottom edge-feathering masks so overlapping dioramas cross-dissolve with zero hard cuts -->
        <linearGradient id="${uid}-fade-x" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#000000"/>
          <stop offset="15%" stop-color="#FFFFFF"/>
          <stop offset="85%" stop-color="#FFFFFF"/>
          <stop offset="100%" stop-color="#000000"/>
        </linearGradient>
        <linearGradient id="${uid}-fade-y" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="88%" stop-color="#FFFFFF"/>
          <stop offset="96%" stop-color="#B8B8B8"/>
          <stop offset="100%" stop-color="#000000"/>
        </linearGradient>
        <mask id="${uid}-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="260">
          <rect x="0" y="0" width="340" height="260" fill="url(#${uid}-fade-x)"/>
        </mask>
        <mask id="${uid}-mask-xy" maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="260">
          <rect x="0" y="0" width="340" height="260" fill="url(#${uid}-fade-y)" mask="url(#${uid}-mask-x)"/>
        </mask>`;

  const wrapStart = isHero ? '' : `<g mask="url(#${uid}-mask-xy)">`;
  const wrapEnd = isHero ? '' : `</g>`;

  return `
    <svg
      class="kz-svg ${isHero ? 'kz-svg-hero' : 'kz-svg-panorama'}"
      viewBox="0 0 340 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${event.title} Kurzgesagt-style animated illustration"
    >
      <defs>
        ${seamMaskDefs}
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#081D2C"/>
          <stop offset="62%" stop-color="#102348"/>
          <stop offset="100%" stop-color="#1A3A6E"/>
        </linearGradient>
        <!-- Continuous horizon-hugging atmospheric wash (zero circular dome edges!) -->
        <linearGradient id="${uid}-horizon-wash" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0"/>
          <stop offset="52%" stop-color="${c1}" stop-opacity="0.11"/>
          <stop offset="82%" stop-color="${c2}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
        </linearGradient>
        <!-- Soft centered radial halo (used ONLY in standalone hero modal, never as repeating panorama domes) -->
        <radialGradient id="${uid}-hero-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${c2}" stop-opacity="0.28"/>
          <stop offset="48%" stop-color="${c1}" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
        </radialGradient>
        <!-- Grounded ambient-occlusion + era bounce-light shadow gradient -->
        <radialGradient id="${uid}-ao" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#030816" stop-opacity="0.52"/>
          <stop offset="60%" stop-color="#061436" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#061436" stop-opacity="0"/>
        </radialGradient>
        <!-- True 3D Kurzgesagt cel-shading rig: warm top-left rim + cool deep-indigo terminator + soft 3D depth -->
        <filter id="${uid}-depth" x="-14%" y="-14%" width="128%" height="130%" color-interpolation-filters="sRGB">
          <!-- 1. Sunlit upper-left warm rim highlight -->
          <feOffset in="SourceAlpha" dx="1.8" dy="2.6" result="shiftDown"/>
          <feComposite in="SourceAlpha" in2="shiftDown" operator="out" result="upperRim"/>
          <feFlood flood-color="#FFF7DC" flood-opacity="0.24" result="rimColor"/>
          <feComposite in="rimColor" in2="upperRim" operator="in" result="celRim"/>

          <!-- 2. Cool deep-indigo right/bottom terminator shade (strictly inside silhouette, zero dark outline!) -->
          <feOffset in="SourceAlpha" dx="-2.4" dy="-2.0" result="shiftUp"/>
          <feComposite in="SourceAlpha" in2="shiftUp" operator="out" result="lowerShade"/>
          <feFlood flood-color="#061436" flood-opacity="0.22" result="shadeColor"/>
          <feComposite in="shadeColor" in2="lowerShade" operator="in" result="celShade"/>

          <!-- 3. Merge volumetric cel-shading over crisp flat-vector art -->
          <feMerge result="shaded">
            <feMergeNode in="SourceGraphic"/>
            <feMergeNode in="celShade"/>
            <feMergeNode in="celRim"/>
          </feMerge>

          <!-- 4. Soft grounded 3D elevation shadow (feathered cleanly by outer seam mask in panorama mode) -->
          <feDropShadow in="shaded" dx="2" dy="4" stdDeviation="3.4" flood-color="#040A18" flood-opacity="0.38"/>
        </filter>
      </defs>
      ${isHero ? renderHeroBackdrop(uid, c1, c2) : ''}
      ${wrapStart}
      <!-- Plane 0: Seamless horizon-hugging atmospheric wash (or centered radial halo in standalone hero modal) -->
      <g class="kz-plane kz-plane-far">
        ${isHero
          ? `<circle cx="170" cy="146" r="145" fill="url(#${uid}-hero-halo)"/>`
          : `<rect x="0" y="96" width="340" height="164" fill="url(#${uid}-horizon-wash)"/>`
        }
        <!-- Plane 1: Celestial accents & stylized Kurzgesagt pill-clouds -->
        ${kzCelestialBackdrop(event.era || 'neolithic', uid, event.id, palette)}
        ${kzRichClouds(event.id, '#D8F3FF', c1)}
      </g>
      <!-- Plane 2: Distant miniature Kurzgesagt landscape valley / rivers / islands / mesas -->
      <g class="kz-plane kz-plane-mid">
        ${kzHorizonScenery(event.era || 'neolithic', uid, event.id, palette)}
      </g>
      <!-- Grounded 3D ambient-occlusion contact shadow + subtle era bounce glow -->
      <g class="kz-plane kz-plane-shadow">
        <ellipse cx="${shCx}" cy="248" rx="${(shRx * 1.18).toFixed(1)}" ry="11" fill="url(#${uid}-ao)"/>
        <ellipse cx="${shCx}" cy="248" rx="${(shRx * 0.68).toFixed(1)}" ry="5.5" fill="#030816" opacity="0.34"/>
        <ellipse cx="${(shCx - 12).toFixed(1)}" cy="246" rx="${(shRx * 0.5).toFixed(1)}" ry="3.5" fill="${c1}" opacity="0.16"/>
      </g>
      <!-- Plane 3: Main cel-shaded 3D hero diorama (flat-seated so ground never tilts into a jagged corner) -->
      <g class="kz-plane kz-plane-hero" filter="url(#${uid}-depth)">
        ${inner}
      </g>
      <!-- Plane 4: Floating atmospheric motes & hidden Easter egg -->
      <g class="kz-plane kz-plane-fore">
        ${renderAmbientMotes(event.id, c1, c2)}
        ${renderDioramaEasterEgg(event.id)}
      </g>
      ${wrapEnd}
    </svg>
  `;
}
