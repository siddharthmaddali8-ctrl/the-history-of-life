// Kurzgesagt-Style Procedural Animated Panoramic SVG Scene Engine (v2.1)
// Checks dedicated event-specific landmark scenes first, then routes to modular era renderers.
// Zero transform collisions — every animated element sits cleanly inside its positioned diorama.

import { renderMonumentScene } from './scenes/monuments.js';
import { renderLandmarkScene } from './scenes/landmarks.js';
import { renderPrehistoryScene } from './scenes/prehistory.js';
import { renderAncientScene } from './scenes/ancient.js';
import { renderMedievalScene } from './scenes/medieval.js';
import { renderModernScene } from './scenes/modern.js';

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

export function renderEventSVG(event, variant = 'panorama') {
  const uid = `kz${++uidCounter}`;
  const palette = event.palette || ['#00D4E6', '#FFB800', '#FF4D79'];
  const [c1, c2] = palette;
  const scene = event.scene || 'science';
  const isHero = variant === 'hero';

  let inner = renderMonumentScene(event, uid, palette) || renderLandmarkScene(event, uid, palette);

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
      </defs>
      ${isHero ? renderHeroBackdrop(uid, c1, c2) : ''}
      ${inner}
    </svg>
  `;
}
