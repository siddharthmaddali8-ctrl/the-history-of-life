// Kurzgesagt-Style Procedural Animated Panoramic SVG Scene Engine (v3.0)
// Checks dedicated event-specific monument & landmark scenes first, then routes to modular era renderers.
// Wraps all 108 dioramas in a global Kurzgesagt directional depth, rim-light, grounded-shadow & ambient-mote pipeline.

import { renderMonumentScene } from './scenes/monuments.js?v=21';
import { renderLandmarkScene } from './scenes/landmarks.js?v=21';
import { renderUniqueEarlyScene } from './scenes/unique-early.js?v=21';
import { renderUniqueMidScene } from './scenes/unique-mid.js?v=20';
import { renderUniqueModernScene } from './scenes/unique-modern.js?v=20';
import { renderPrehistoryScene } from './scenes/prehistory.js?v=22';
import { renderAncientScene } from './scenes/ancient.js?v=20';
import { renderMedievalScene } from './scenes/medieval.js?v=20';
import { renderModernScene } from './scenes/modern.js?v=20';
import { renderFutureScene } from './scenes/future.js?v=4';
import { renderCosmicScene } from './scenes/cosmic.js?v=1';
import { renderCustomDioramaInner } from './custom-milestone.js?v=2';
import { seeded, signedJitter, setCurrentBirdContext } from './scenes/helpers.js?v=20';
import { kzCelestialBackdrop, kzRichClouds, kzHorizonScenery, kzForegroundFlora } from './scenes/textures.js?v=10';
import { renderDioramaEasterEgg } from './easter-eggs.js?v=6';
import { renderDioramaRichDetails, renderFlagshipEraCraft } from './scenes/diorama-details.js?v=2';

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

// Signature Kurzgesagt Geometric Halo Orbits & Sunlit Vector Rings behind focal monuments
function renderKurzgesagtAura(seed, c1, c2, isHero) {
  const cx = +(170 + (seeded(seed * 17, 16) - 8)).toFixed(1);
  const cy = +(148 + (seeded(seed * 23, 14) - 7)).toFixed(1);
  const r1 = +(isHero ? 82 : 66 + (seeded(seed * 7, 12) - 6)).toFixed(1);
  const r2 = +(r1 + 16).toFixed(1);
  const rot = +(seeded(seed * 31, 40) - 20).toFixed(1);
  const a1 = +(cx + r1).toFixed(1);
  const a2 = +(cx - r2 * 0.72).toFixed(1);
  const b2 = +(cy - r2 * 0.68).toFixed(1);
  return `
    <g class="kz-hero-aura" pointer-events="none" opacity="${isHero ? '0.68' : '0.44'}">
      <circle cx="${cx}" cy="${cy}" r="${r1}" fill="none" stroke="${c2}" stroke-width="1" stroke-dasharray="3 8" opacity="0.55"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${r2}" ry="${(r2 * 0.36).toFixed(1)}" transform="rotate(${rot} ${cx} ${cy})" fill="none" stroke="${c1}" stroke-width="0.9" stroke-dasharray="5 9" opacity="0.45"/>
      <circle cx="${a1}" cy="${cy}" r="2.2" fill="#FFF7DC" opacity="0.88"/>
      <circle cx="${a2}" cy="${b2}" r="1.9" fill="${c2}" opacity="0.82"/>
    </g>`;
}

// Delicate atmospheric drifting motes & 4-point Kurzgesagt diamond sparkles for all 130 dioramas
function renderAmbientMotes(seed, c1, c2) {
  const spots = [
    [62, 196, 2.3],
    [122, 168, 2.0],
    [176, 152, 2.4],
    [224, 182, 2.2],
    [276, 168, 1.9],
    [94, 134, 1.8],
    [252, 126, 1.9]
  ];
  return spots.map(([bx, by, r], i) => {
    const x = +(bx + (seeded(seed * 13 + i * 19, 28) - 14)).toFixed(1);
    const y = +(by + (seeded(seed * 29 + i * 11, 24) - 12)).toFixed(1);
    const col = i % 2 === 0 ? c2 : c1;
    const delay = ((seeded(seed + i * 7, 30) / 10)).toFixed(2);
    if (i % 2 === 0) {
      const s = +(r * 2.15).toFixed(1);
      return `<g class="kz-float-up" style="animation-delay:${delay}s">
        <circle cx="${x}" cy="${y}" r="${(r * 2.8).toFixed(1)}" fill="${col}" opacity="0.18"/>
        <path d="M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z" fill="${col}" opacity="0.86"/>
        <circle cx="${x}" cy="${y}" r="${(r * 0.44).toFixed(2)}" fill="#FFFFFF" opacity="0.94"/>
      </g>`;
    }
    return `<g class="kz-float-up" style="animation-delay:${delay}s">
      <circle cx="${x}" cy="${y}" r="${(r * 2.4).toFixed(1)}" fill="${col}" opacity="0.16"/>
      <circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity="0.78"/>
    </g>`;
  }).join('');
}

export function renderEventSVG(event, variant = 'panorama') {
  const uid = `kz${++uidCounter}`;
  const palette = event.palette || ['#00D4E6', '#FFB800', '#FF4D79'];
  const [c1, c2] = palette;
  const scene = event.scene || 'science';
  const isHero = variant === 'hero';

  setCurrentBirdContext(event);
  const COSMIC_ERA_IDS = new Set(['cosmic-origin', 'primordial-life', 'age-of-giants', 'deep-future']);
  let inner =
    (event.isCustom ? renderCustomDioramaInner(event) : null) ||
    (COSMIC_ERA_IDS.has(event.era) ? renderCosmicScene(event, uid, palette) : null) ||
    (event.era === 'unwritten-future' ? renderFutureScene(event, uid, palette) : null) ||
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

  // Studio-Grade Kurzgesagt Volumetric Cel-Shading, 3D Specular Bevel & Tactile Grain Rig for ALL 115+ Dioramas:
  // Preserves 100% vibrant Kurzgesagt color saturation (zero color bleaching!) while adding:
  // 1) Crisp tactile paper/stone micro-grain clipped strictly to model silhouettes
  // 2) Subtle 3D top-left specular edge bevel lighting (highlights curved edges without washing out fills)
  // 3) Warm top-left sunlit solar rim (#FFF7DC) + cool deep-indigo terminator (#050E2C) + era bounce light (c1)
  // 4) Crisp directional 3D depth shadow behind every diorama
  const celFilterDef = `
        <filter id="${uid}-depth" x="-10%" y="-10%" width="120%" height="124%" color-interpolation-filters="sRGB">
          <!-- 1. Tactile Kurzgesagt paper/stone grain (neutral dark/light speckles, zero washout!) -->
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${(event.id || 1) % 97}" result="rawNoise"/>
          <feColorMatrix in="rawNoise" type="matrix"
            values="0.25 0 0 0 0.05
                    0 0.25 0 0 0.05
                    0 0 0.25 0 0.08
                    0 0 0 0.09 0" result="softGrain"/>
          <feComposite in="softGrain" in2="SourceAlpha" operator="in" result="clippedGrain"/>

          <!-- 2. Crisp 3D top-left specular bevel highlight (sculpts edges while keeping 100% rich Kurzgesagt colors!) -->
          <feGaussianBlur in="SourceAlpha" stdDeviation="${isHero ? '2.2' : '1.4'}" result="bumpMap"/>
          <feSpecularLighting in="bumpMap" surfaceScale="${isHero ? '3.4' : '2.2'}" specularConstant="0.34" specularExponent="22" lighting-color="#FFF7DC" result="rawSpec">
            <feDistantLight azimuth="225" elevation="48"/>
          </feSpecularLighting>
          <feComposite in="rawSpec" in2="SourceAlpha" operator="in" result="clippedSpec"/>

          <!-- 3. Sunlit upper-left warm Kurzgesagt rim highlight -->
          <feOffset in="SourceAlpha" dx="2.4" dy="3.1" result="shiftDown"/>
          <feComposite in="SourceAlpha" in2="shiftDown" operator="out" result="upperRim"/>
          <feFlood flood-color="#FFF7DC" flood-opacity="0.46" result="rimColor"/>
          <feComposite in="rimColor" in2="upperRim" operator="in" result="celRim"/>

          <!-- 4. Cool deep-indigo right/bottom terminator shade (strictly inside silhouette, zero dark outline!) -->
          <feOffset in="SourceAlpha" dx="-3.8" dy="-3.0" result="shiftUp"/>
          <feComposite in="SourceAlpha" in2="shiftUp" operator="out" result="lowerShade"/>
          <feFlood flood-color="#050E2C" flood-opacity="0.40" result="shadeColor"/>
          <feComposite in="shadeColor" in2="lowerShade" operator="in" result="celShade"/>

          <!-- 5. Era-tinted reflected bounce light along the lower edge -->
          <feOffset in="SourceAlpha" dx="0" dy="-2.4" result="shiftBounce"/>
          <feComposite in="SourceAlpha" in2="shiftBounce" operator="out" result="lowerEdge"/>
          <feFlood flood-color="${c1}" flood-opacity="0.28" result="bounceColor"/>
          <feComposite in="bounceColor" in2="lowerEdge" operator="in" result="celBounce"/>

          <!-- 6. Crisp directional depth shadow behind subject -->
          <feOffset in="SourceAlpha" dx="3.2" dy="5.4" result="offShadow"/>
          <feFlood flood-color="#030816" flood-opacity="0.46" result="shadowTint"/>
          <feComposite in="shadowTint" in2="offShadow" operator="in" result="crispShadow"/>

          <feMerge${isHero ? ' result="shaded"' : ''}>
            <feMergeNode in="crispShadow"/>
            <feMergeNode in="SourceGraphic"/>
            <feMergeNode in="clippedGrain"/>
            <feMergeNode in="clippedSpec"/>
            <feMergeNode in="celShade"/>
            <feMergeNode in="celBounce"/>
            <feMergeNode in="celRim"/>
          </feMerge>
          ${isHero ? '<feDropShadow in="shaded" dx="2" dy="5" stdDeviation="3.8" flood-color="#040A18" flood-opacity="0.48"/>' : ''}
        </filter>`;

  return `
    <svg
      class="kz-svg ${isHero ? 'kz-svg-hero' : 'kz-svg-panorama'}"
      viewBox="0 0 340 260"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="${(event.title || '').replace(/&/g, '&amp;')} Kurzgesagt-style animated illustration"
    >
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#081D2C"/>
          <stop offset="62%" stop-color="#102348"/>
          <stop offset="100%" stop-color="#1A3A6E"/>
        </linearGradient>
        <!-- Continuous horizon-hugging atmospheric wash (zero circular dome edges!) -->
        <linearGradient id="${uid}-horizon-wash" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0"/>
          <stop offset="46%" stop-color="${c1}" stop-opacity="0.14"/>
          <stop offset="80%" stop-color="${c2}" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
        </linearGradient>
        <!-- Soft centered radial halo (used ONLY in standalone hero modal, never as repeating panorama domes) -->
        <radialGradient id="${uid}-hero-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${c2}" stop-opacity="0.30"/>
          <stop offset="48%" stop-color="${c1}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#081D2C" stop-opacity="0"/>
        </radialGradient>
        <!-- Grounded ambient-occlusion + era bounce-light shadow gradient -->
        <radialGradient id="${uid}-ao" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#030816" stop-opacity="0.68"/>
          <stop offset="56%" stop-color="#061436" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="#061436" stop-opacity="0"/>
        </radialGradient>
        <!-- Soft top-left directional solar atmospheric glaze & cinema god-ray shafts -->
        <linearGradient id="${uid}-sunbeam" x1="0%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.14"/>
          <stop offset="45%" stop-color="${c2}" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#050E2C" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="${uid}-godray" x1="15%" y1="0%" x2="72%" y2="100%">
          <stop offset="0%" stop-color="#FFF7DC" stop-opacity="0.16"/>
          <stop offset="55%" stop-color="${c2}" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="${c1}" stop-opacity="0"/>
        </linearGradient>
        ${celFilterDef}
      </defs>
      ${isHero ? renderHeroBackdrop(uid, c1, c2) : ''}
      <!-- Plane 0: Seamless soft radial atmospheric wash (zero sharp x=0 rectangular tile seams!) -->
      <g class="kz-plane kz-plane-far kz-plane-bg">
        <ellipse cx="170" cy="172" rx="158" ry="118" fill="url(#${uid}-hero-halo)" opacity="${isHero ? '1' : '0.52'}"/>
        ${renderKurzgesagtAura(event.id || 1, c1, c2, isHero)}
        <!-- Subtle angled volumetric light shafts illuminating the focal centerpiece -->
        <g class="kz-godray" pointer-events="none">
          <polygon points="54,0 116,0 218,248 134,248" fill="url(#${uid}-godray)"/>
          <polygon points="142,0 182,0 274,248 228,248" fill="url(#${uid}-godray)" opacity="0.62"/>
        </g>
        <!-- Plane 1: Celestial accents & stylized Kurzgesagt pill-clouds -->
        ${kzCelestialBackdrop(event.era || 'neolithic', uid, event.id, palette)}
        ${kzRichClouds(event.id, '#D8F3FF', c1)}
      </g>
      <!-- Plane 2: Distant miniature Kurzgesagt landscape valley / rivers / islands / mesas -->
      <g class="kz-plane kz-plane-mid">
        ${kzHorizonScenery(event.era || 'neolithic', uid, event.id, palette)}
      </g>
      <!-- Grounded 3D ambient-occlusion contact shadow + luminous Kurzgesagt era bounce-light pool -->
      <g class="kz-plane kz-plane-shadow">
        <ellipse cx="${shCx}" cy="248" rx="${(shRx * 1.28).toFixed(1)}" ry="13.5" fill="url(#${uid}-ao)"/>
        <ellipse cx="${shCx}" cy="248" rx="${(shRx * 0.74).toFixed(1)}" ry="6.5" fill="#030816" opacity="0.46"/>
        <ellipse cx="${(shCx - 8).toFixed(1)}" cy="246" rx="${(shRx * 0.66).toFixed(1)}" ry="5.0" fill="${c1}" opacity="0.32"/>
        <ellipse cx="${(shCx + 6).toFixed(1)}" cy="246.5" rx="${(shRx * 0.46).toFixed(1)}" ry="3.4" fill="${c2}" opacity="0.26"/>
        <ellipse cx="${shCx}" cy="245.5" rx="${(shRx * 0.24).toFixed(1)}" ry="1.8" fill="#FFF7DC" opacity="0.22"/>
      </g>
      <!-- Plane 3: Main 3-light cel-shaded 3D hero diorama + collector-grade scene storytelling props -->
      <g class="kz-plane kz-plane-hero kz-plane-mid" filter="url(#${uid}-depth)">
        ${inner}
        ${renderDioramaRichDetails(event, uid, palette)}
        ${renderFlagshipEraCraft(event, uid, palette)}
      </g>
      <!-- Plane 4: Lush deep-toned Kurzgesagt foreground framing flora, atmospheric motes & hidden Easter egg -->
      <g class="kz-plane kz-plane-fore kz-plane-fg">
        ${kzForegroundFlora(event.era || 'neolithic', event.id, palette)}
        ${renderAmbientMotes(event.id, c1, c2)}
        ${renderDioramaEasterEgg(event.id)}
      </g>
    </svg>
  `;
}
