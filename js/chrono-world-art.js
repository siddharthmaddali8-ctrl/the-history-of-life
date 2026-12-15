// Kurzgesagt Studio-Grade World Art, Cel-Shaded Landmarks, Shrines, Platforms & Hazards
// 100% outlineless flat-vector aesthetic with directional cel-shading, multi-stop gradients,
// atmospheric depth haze, additive radial blooms, and subtle cached film grain.

import { CHRONO_CHAPTERS } from './chrono-quest-data.js?v=2';

let grainPattern = null;
function getGrainPattern(ctx) {
  if (grainPattern) return grainPattern;
  try {
    const gc = document.createElement('canvas');
    gc.width = 96;
    gc.height = 96;
    const gctx = gc.getContext('2d');
    const img = gctx.createImageData(96, 96);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 9; // ~3.5% tactile grain
    }
    gctx.putImageData(img, 0, 0);
    grainPattern = ctx.createPattern(gc, 'repeat');
  } catch {
    grainPattern = null;
  }
  return grainPattern;
}

export function drawFilmGrain(ctx, W, H) {
  const pat = getGrainPattern(ctx);
  if (!pat) return;
  ctx.save();
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// ============================================================================
// CHRONO-POD VEHICLE (CRASHED & RESTORED)
// ============================================================================
export function drawChronoPodVehicle(c, x, y, rot, damaged, t) {
  c.save();
  c.translate(x, y);
  c.rotate(rot);

  if (damaged) {
    // Volumetric curling smoke plumes
    for (let s = 0; s < 4; s++) {
      const sp = ((t * 0.65 + s * 0.25) % 1);
      const sx = -10 + Math.sin(t * 2.2 + s * 1.6) * (10 + sp * 14);
      const sy = -22 - sp * 58;
      c.fillStyle = `rgba(185, 200, 232, ${(1 - sp) * 0.32})`;
      c.beginPath();
      c.arc(sx, sy, 8 + sp * 18, 0, Math.PI * 2);
      c.fill();
    }
  } else {
    // Glowing cyan hover thruster exhaust
    const hg = c.createRadialGradient(0, 26, 2, 0, 26, 36);
    hg.addColorStop(0, 'rgba(0, 245, 212, 0.72)');
    hg.addColorStop(1, 'rgba(0, 245, 212, 0)');
    c.fillStyle = hg;
    c.beginPath();
    c.ellipse(0, 26, 34, 12, 0, 0, Math.PI * 2);
    c.fill();
  }

  // Swept dual-tone cel-shaded thruster fins
  c.fillStyle = '#D93654';
  c.beginPath();
  c.moveTo(-34, -14); c.lineTo(-50, -32); c.lineTo(-18, -19); c.closePath();
  c.fill();
  c.fillStyle = '#FF5E7E';
  c.beginPath();
  c.moveTo(-34, -14); c.lineTo(-47, -29); c.lineTo(-24, -17); c.closePath();
  c.fill();

  c.fillStyle = '#B82542';
  c.beginPath();
  c.moveTo(-34, 14); c.lineTo(-48, 30); c.lineTo(-18, 19); c.closePath();
  c.fill();

  // Rear dark titanium thruster bell
  c.fillStyle = '#1C2B54';
  c.beginPath();
  c.roundRect(-44, -11, 14, 22, 5);
  c.fill();
  c.fillStyle = '#334C8A';
  c.beginPath();
  c.roundRect(-44, -11, 14, 9, [5, 5, 0, 0]);
  c.fill();

  // Sculpted egg-shaped cel-shaded Chrono-Pod hull
  const hullGrad = c.createLinearGradient(0, -26, 0, 26);
  hullGrad.addColorStop(0, '#FFFDF5');
  hullGrad.addColorStop(0.55, '#F2E8D0');
  hullGrad.addColorStop(1, '#9CBBD9');
  c.fillStyle = hullGrad;
  c.beginPath();
  c.ellipse(0, 0, 40, 26, 0, 0, Math.PI * 2);
  c.fill();

  // Deep underside cel-shadow crescent
  c.fillStyle = 'rgba(22, 42, 86, 0.24)';
  c.beginPath();
  c.ellipse(0, 7, 37, 19, 0, 0.12, Math.PI - 0.12);
  c.fill();

  // Decorative teal-and-gold equatorial stripe
  c.fillStyle = '#4DC7EB';
  c.beginPath();
  c.roundRect(-24, -4, 16, 8, 4);
  c.fill();

  // Brass viewport bezel + sunlit highlight
  c.fillStyle = '#E09F24';
  c.beginPath();
  c.arc(8, -2, 16.5, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#FFE066';
  c.beginPath();
  c.arc(7, -3, 15.2, Math.PI * 1.05, Math.PI * 1.95);
  c.fill();

  // Cockpit glass dome
  const glassGrad = c.createRadialGradient(4, -7, 2, 8, -2, 13);
  if (damaged) {
    glassGrad.addColorStop(0, '#4E7396');
    glassGrad.addColorStop(1, '#1A2942');
  } else {
    glassGrad.addColorStop(0, '#B8FFFF');
    glassGrad.addColorStop(0.55, '#00D9C0');
    glassGrad.addColorStop(1, '#0E5B8A');
  }
  c.fillStyle = glassGrad;
  c.beginPath();
  c.arc(8, -2, 12.6, 0, Math.PI * 2);
  c.fill();

  // Crisp curved glass specular reflection
  c.fillStyle = 'rgba(255, 255, 255, 0.72)';
  c.beginPath();
  c.ellipse(3.5, -7.2, 4.6, 2.4, -0.55, 0, Math.PI * 2);
  c.fill();

  if (damaged) {
    // Scorch smudges + crackling short-circuit spark
    c.fillStyle = 'rgba(26, 11, 34, 0.55)';
    c.beginPath();
    c.ellipse(-15, 8, 12, 6, 0.25, 0, Math.PI * 2);
    c.fill();
    if (Math.sin(t * 17) > 0.55) {
      c.strokeStyle = '#7CF7FF';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(4, -2); c.lineTo(9, -6); c.lineTo(13, 1);
      c.stroke();
    }
  }
  c.restore();
}

// ============================================================================
// MULTI-LAYER KURZGESAGT BACKDROP, CELESTIALS, PARALLAX HILLS & GEOLOGICAL STRATA
// ============================================================================
export function drawWorldBackdrop(ctx, ch, camX, t, W, H, GROUND_Y) {
  const pal = ch.palette;

  // 1. Rich 3-stop vertical sky gradient + warm horizon atmospheric glow
  const sg = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  sg.addColorStop(0, pal.skyTop);
  sg.addColorStop(0.68, pal.skyBot);
  sg.addColorStop(1, pal.rim + '55');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, GROUND_Y);

  // Subtle diagonal cosmic/sunset light wash
  const wash = ctx.createRadialGradient(740 - camX * 0.04, 96, 20, 740 - camX * 0.04, 96, 460);
  wash.addColorStop(0, `${pal.orbRim}28`);
  wash.addColorStop(0.5, `${pal.orb}12`);
  wash.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, W, GROUND_Y);

  // 2. Twinkling Starfield + Classical Constellations
  for (let i = 0; i < 36; i++) {
    const sx = ((i * 97 - camX * 0.045) % W + W) % W;
    const sy = 14 + (i * 43) % 165;
    const tw = 0.45 + 0.55 * Math.sin(t * 2.2 + i * 1.3);
    const r = 0.9 + (i % 3) * 0.65;
    ctx.fillStyle = `rgba(255, 247, 220, ${tw * 0.75})`;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
    if (i % 7 === 0) {
      // 4-point Kurzgesagt diamond star twinkle
      ctx.fillStyle = `rgba(255, 247, 220, ${tw * 0.45})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy, r * 3.2, r * 0.65, 0, 0, Math.PI * 2);
      ctx.ellipse(sx, sy, r * 0.65, r * 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (ch.id === 'classical') {
    // Delicate golden Aegean constellation lines
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(160, 62); ctx.lineTo(225, 44); ctx.lineTo(278, 72); ctx.lineTo(340, 56);
    ctx.stroke();
  }

  // 3. Bespoke Cel-Shaded Era Celestial Body
  const orbX = 740 - camX * 0.04;
  const orbY = 92;
  // Soft multi-stop radial bloom
  const glow = ctx.createRadialGradient(orbX, orbY, 14, orbX, orbY, 138);
  glow.addColorStop(0, `${pal.orbRim}99`);
  glow.addColorStop(0.4, `${pal.orb}36`);
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(orbX, orbY, 138, 0, Math.PI * 2);
  ctx.fill();

  if (ch.id === 'bronze-age') {
    // Subtle rotating golden sun rays
    ctx.save();
    ctx.translate(orbX, orbY);
    ctx.rotate(t * 0.06);
    ctx.fillStyle = 'rgba(255, 241, 173, 0.08)';
    for (let r = 0; r < 12; r++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(-12, -135); ctx.lineTo(12, -135); ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Main celestial sphere with offset radial gradient (directional light)
  const sphereG = ctx.createRadialGradient(orbX - 12, orbY - 12, 4, orbX, orbY, 38);
  sphereG.addColorStop(0, pal.orbRim);
  sphereG.addColorStop(0.65, pal.orb);
  sphereG.addColorStop(1, pal.skyBot);
  ctx.fillStyle = sphereG;
  ctx.beginPath();
  ctx.arc(orbX, orbY, 36, 0, Math.PI * 2);
  ctx.fill();

  if (ch.id === 'fire-dawn' || ch.id === 'classical') {
    // Sculpted Kurzgesagt craters on moon/sun
    ctx.fillStyle = 'rgba(20, 8, 36, 0.16)';
    ctx.beginPath();
    ctx.arc(orbX - 11, orbY - 6, 8, 0, Math.PI * 2);
    ctx.arc(orbX + 12, orbY + 8, 11, 0, Math.PI * 2);
    ctx.arc(orbX + 4, orbY - 14, 5, 0, Math.PI * 2);
    ctx.fill();
  } else if (ch.id === 'unwritten-future') {
    // Healed Earthrise + Dyson Ring!
    ctx.save();
    ctx.beginPath();
    ctx.arc(orbX, orbY, 36, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#38D996';
    ctx.beginPath();
    ctx.ellipse(orbX - 10, orbY + 4, 18, 11, -0.3, 0, Math.PI * 2);
    ctx.ellipse(orbX + 16, orbY - 8, 14, 9, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath();
    ctx.roundRect(orbX - 28, orbY - 15, 32, 6, 3);
    ctx.roundRect(orbX - 4, orbY + 12, 28, 5, 2.5);
    ctx.fill();
    ctx.restore();
    // Glowing segmented Dyson ring
    ctx.strokeStyle = 'rgba(124, 247, 255, 0.85)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(orbX, orbY, 60, 16, -0.26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 200, 87, 0.7)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(orbX, orbY, 70, 20, -0.26, 0.3, Math.PI * 1.4);
    ctx.stroke();
  }

  // 4. Dual-Shaded Kurzgesagt Layered Clouds (lit top + shaded base)
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 255 - camX * 0.11 + t * 4) % (W + 190) + (W + 190)) % (W + 190) - 95;
    const cy = 54 + (i % 3) * 34;
    // Shaded underside
    ctx.fillStyle = 'rgba(12, 18, 48, 0.26)';
    ctx.beginPath();
    ctx.roundRect(cx, cy + 5, 96, 16, 8);
    ctx.fill();
    // Lit upper cloud puffs
    ctx.fillStyle = 'rgba(255, 247, 220, 0.17)';
    ctx.beginPath();
    ctx.roundRect(cx, cy, 96, 16, 8);
    ctx.arc(cx + 26, cy, 14, 0, Math.PI * 2);
    ctx.arc(cx + 52, cy - 4, 18, 0, Math.PI * 2);
    ctx.arc(cx + 75, cy + 1, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Layer 1: Far Cel-Shaded Mountain Peaks / Era Skylines (0.16x parallax)
  ctx.save();
  for (let i = -1; i < 7; i++) {
    const px = i * 210 - ((camX * 0.16) % 210);
    const peakH = 115 + ((i * 53 + 17) % 55);
    const peakW = 165;
    // Left sunlit facet
    ctx.fillStyle = pal.far;
    ctx.beginPath();
    ctx.moveTo(px - peakW, GROUND_Y);
    ctx.lineTo(px, GROUND_Y - peakH);
    ctx.lineTo(px, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    // Right sunlit-edge / shaded facet contrast
    ctx.fillStyle = `${pal.skyBot}CC`;
    ctx.beginPath();
    ctx.moveTo(px, GROUND_Y - peakH);
    ctx.lineTo(px + peakW, GROUND_Y);
    ctx.lineTo(px, GROUND_Y);
    ctx.closePath();
    ctx.fill();
    // Rim highlight edge catching the celestial orb
    ctx.strokeStyle = `${pal.orbRim}28`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, GROUND_Y - peakH);
    ctx.lineTo(px + peakW * 0.65, GROUND_Y - peakH * 0.35);
    ctx.stroke();
  }
  ctx.restore();

  // Atmospheric mist band separating Far Mountains from Midground Hills
  const mist = ctx.createLinearGradient(0, GROUND_Y - 125, 0, GROUND_Y);
  mist.addColorStop(0, 'rgba(0,0,0,0)');
  mist.addColorStop(1, `${pal.skyBot}AA`);
  ctx.fillStyle = mist;
  ctx.fillRect(0, GROUND_Y - 125, W, 125);

  // 6. Layer 2: Midground Sculpted Rolling Hills with Sunlit Crest Rim (0.36x parallax)
  const hillGrad = ctx.createLinearGradient(0, GROUND_Y - 90, 0, GROUND_Y);
  hillGrad.addColorStop(0, pal.mid);
  hillGrad.addColorStop(1, pal.far);
  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= W + 24; x += 24) {
    const wx = x + camX * 0.36;
    const y = GROUND_Y - 46 - Math.sin(wx * 0.009) * 24 - Math.cos(wx * 0.019) * 9;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Thin sunlit rim along midground hill crest
  ctx.strokeStyle = `${pal.rim}38`;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let x = 0; x <= W + 24; x += 24) {
    const wx = x + camX * 0.36;
    const y = GROUND_Y - 46 - Math.sin(wx * 0.009) * 24 - Math.cos(wx * 0.019) * 9;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // 7. Layer 2.5: Detailed Cel-Shaded Midground Era Flora & Architecture (0.44x parallax)
  drawMidgroundProps(ctx, ch, camX, t, W, GROUND_Y);

  // 8. Layer 3: Sculpted Multi-Strata Geological Ground
  const grGrad = ctx.createLinearGradient(0, GROUND_Y, 0, H);
  grGrad.addColorStop(0, pal.ground);
  grGrad.addColorStop(0.55, pal.groundShadow);
  grGrad.addColorStop(1, '#09071A');
  ctx.fillStyle = grGrad;
  ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);

  // Wavy sub-surface geological strata ribbon
  ctx.fillStyle = 'rgba(255, 247, 220, 0.07)';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y + 34);
  for (let x = 0; x <= W + 40; x += 40) {
    const wx = x + camX;
    ctx.lineTo(x, GROUND_Y + 34 + Math.sin(wx * 0.016) * 5);
  }
  ctx.lineTo(W, GROUND_Y + 50);
  ctx.lineTo(0, GROUND_Y + 50);
  ctx.closePath();
  ctx.fill();

  // Top sunlit turf / sandstone / marble / iron / crystal crust with cast overhang shadow
  ctx.fillStyle = 'rgba(5, 8, 24, 0.32)';
  ctx.fillRect(0, GROUND_Y + 7, W, 5);
  ctx.fillStyle = pal.rim;
  ctx.fillRect(0, GROUND_Y, W, 7);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.fillRect(0, GROUND_Y, W, 2);

  // Detailed surface stones, fossils, rivets, or light-conduits
  for (let i = 0; i < 24; i++) {
    const px = ((i * 64 - camX) % (W + 50) + (W + 50)) % (W + 50) - 25;
    const py = GROUND_Y + 19 + (i % 3) * 16;
    if (ch.id === 'industrial') {
      // Riveted iron plate bolts
      ctx.fillStyle = 'rgba(255, 212, 168, 0.32)';
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (ch.id === 'unwritten-future') {
      // Glowing cyan glass circuit line
      ctx.fillStyle = 'rgba(0, 245, 212, 0.28)';
      ctx.beginPath();
      ctx.roundRect(px - 10, py - 2, 20, 4, 2);
      ctx.fill();
    } else {
      // Cel-shaded rounded pebbles (shadow + sunlit top)
      const rx = 6 + (i % 4) * 2.2;
      ctx.fillStyle = 'rgba(8, 10, 28, 0.28)';
      ctx.beginPath();
      ctx.ellipse(px, py + 2, rx, 3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 247, 220, 0.24)';
      ctx.beginPath();
      ctx.ellipse(px - 1, py, rx * 0.88, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawMidgroundProps(ctx, ch, camX, t, W, GROUND_Y) {
  const pal = ch.palette;
  for (let i = 0; i < 10; i++) {
    const sx = ((i * 195 - camX * 0.44) % (W + 180) + (W + 180)) % (W + 180) - 90;
    const by = GROUND_Y - 12;

    if (ch.id === 'fire-dawn') {
      // Cel-shaded prehistoric fern-palm & smoking basalt boulder
      ctx.fillStyle = '#331228';
      ctx.beginPath();
      ctx.roundRect(sx - 4, by - 46, 8, 48, 3);
      ctx.fill();
      ctx.fillStyle = '#52203A';
      ctx.beginPath();
      ctx.ellipse(sx, by - 48, 24, 9, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#732D48';
      ctx.beginPath();
      ctx.ellipse(sx - 3, by - 54, 15, 7, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Tiny glowing ground ember fissure
      if (i % 2 === 0) {
        ctx.fillStyle = 'rgba(255, 123, 58, 0.55)';
        ctx.beginPath();
        ctx.ellipse(sx + 54, GROUND_Y - 2, 12, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (ch.id === 'bronze-age') {
      // Dual-tone distant Giza pyramid + desert palm tuft
      ctx.fillStyle = '#9C5B2B';
      ctx.beginPath();
      ctx.moveTo(sx - 38, by + 12); ctx.lineTo(sx, by - 48); ctx.lineTo(sx, by + 12); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#6B3A1D';
      ctx.beginPath();
      ctx.moveTo(sx, by - 48); ctx.lineTo(sx + 38, by + 12); ctx.lineTo(sx, by + 12); ctx.closePath();
      ctx.fill();
    } else if (ch.id === 'classical') {
      // Sculpted dual-tone cypress trees + ruined column
      ctx.fillStyle = '#361F54';
      ctx.beginPath();
      ctx.ellipse(sx, by - 38, 10, 38, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5E3887';
      ctx.beginPath();
      ctx.ellipse(sx - 2.5, by - 39, 6, 33, 0, 0, Math.PI * 2);
      ctx.fill();
      if (i % 2 === 1) {
        ctx.fillStyle = 'rgba(255, 224, 238, 0.24)';
        ctx.fillRect(sx + 40, by - 36, 10, 40);
        ctx.fillRect(sx + 37, by - 39, 16, 4);
      }
    } else if (ch.id === 'renaissance') {
      // Arched Tuscan aqueduct / villa silhouette with glowing amber windows
      ctx.fillStyle = '#124266';
      ctx.beginPath();
      ctx.roundRect(sx - 24, by - 46, 48, 52, [6, 6, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#B85432';
      ctx.beginPath();
      ctx.moveTo(sx - 29, by - 45); ctx.lineTo(sx, by - 64); ctx.lineTo(sx + 29, by - 45); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.fillRect(sx - 10, by - 32, 6, 9);
      ctx.fillRect(sx + 4, by - 32, 6, 9);
    } else if (ch.id === 'industrial') {
      // Victorian brick chimney + glowing window factory block
      ctx.fillStyle = '#3D2024';
      ctx.fillRect(sx - 24, by - 44, 48, 50);
      ctx.fillRect(sx + 10, by - 78, 12, 38);
      ctx.fillStyle = 'rgba(255, 200, 120, 0.55)';
      ctx.fillRect(sx - 16, by - 32, 8, 10);
      ctx.fillRect(sx - 2, by - 32, 8, 10);
      // Soft rising smoke puffs
      ctx.fillStyle = 'rgba(255, 212, 168, 0.16)';
      const drift = Math.sin(t * 1.4 + i) * 6;
      ctx.beginPath();
      ctx.arc(sx + 18 + drift, by - 88, 10, 0, Math.PI * 2);
      ctx.arc(sx + 30 + drift, by - 98, 13, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Year 3026 glowing glass arcology tower with cyan light-veins
      ctx.fillStyle = '#122E6E';
      ctx.beginPath();
      ctx.roundRect(sx - 15, by - 76, 30, 82, [15, 15, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#1D479E';
      ctx.beginPath();
      ctx.roundRect(sx - 15, by - 76, 13, 82, [15, 0, 0, 0]);
      ctx.fill();
      ctx.fillStyle = 'rgba(0, 245, 212, 0.55)';
      ctx.fillRect(sx - 2, by - 62, 4, 48);
    }
  }
}

// ============================================================================
// HANDCRAFTED CEL-SHADED ERA LANDMARKS
// ============================================================================
export function drawWorldLandmark(ctx, lm, camX, t, W, GROUND_Y, drawDetailedBird) {
  const sx = lm.x - camX;
  if (sx < -320 || sx > W + 320) return;
  ctx.save();

  if (lm.kind === 'crashedPod') {
    // Glowing scorched impact crater + scattered rocks
    const cg = ctx.createRadialGradient(sx, GROUND_Y, 8, sx, GROUND_Y, 72);
    cg.addColorStop(0, 'rgba(255, 107, 43, 0.45)');
    cg.addColorStop(1, 'rgba(255, 107, 43, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(sx, GROUND_Y + 2, 72, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#240A16';
    ctx.beginPath();
    ctx.ellipse(sx, GROUND_Y + 3, 58, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    drawChronoPodVehicle(ctx, sx, GROUND_Y - 19, -0.32, true, t);
    // Foreground crater dirt lip overlapping pod base
    ctx.fillStyle = '#5E2328';
    ctx.beginPath();
    ctx.ellipse(sx + 8, GROUND_Y + 5, 42, 7, 0, 0, Math.PI);
    ctx.fill();
  } else if (lm.kind === 'caveArt') {
    // Sculpted layered basalt monolith with recessed cave-art alcove
    ctx.fillStyle = '#4B1F32';
    ctx.beginPath();
    ctx.roundRect(sx - 56, GROUND_Y - 92, 112, 92, [36, 40, 0, 0]);
    ctx.fill();
    // Sunlit top-left rock rim
    ctx.fillStyle = '#6E2E44';
    ctx.beginPath();
    ctx.roundRect(sx - 56, GROUND_Y - 92, 54, 92, [36, 0, 0, 0]);
    ctx.fill();
    // Recessed dark stone canvas
    ctx.fillStyle = '#2B101E';
    ctx.beginPath();
    ctx.roundRect(sx - 40, GROUND_Y - 76, 80, 68, [22, 22, 6, 6]);
    ctx.fill();
    // Ochre cave art: glowing sun + stick birds + handprints!
    ctx.strokeStyle = '#FF9E5E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 52, 11, 0, Math.PI * 2);
    ctx.stroke();
    for (let r = 0; r < 8; r++) {
      const a = r * (Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(sx + Math.cos(a) * 14, GROUND_Y - 52 + Math.sin(a) * 14);
      ctx.lineTo(sx + Math.cos(a) * 19, GROUND_Y - 52 + Math.sin(a) * 19);
      ctx.stroke();
    }
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(sx - 20, GROUND_Y - 28, 5.5, 0, Math.PI * 2);
    ctx.arc(sx + 20, GROUND_Y - 28, 5.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (lm.kind === 'volcano') {
    const vx = lm.x - camX * 0.65;
    // Left sunlit flank + right shadow flank
    ctx.fillStyle = '#441733';
    ctx.beginPath();
    ctx.moveTo(vx - 165, GROUND_Y); ctx.lineTo(vx - 30, GROUND_Y - 205); ctx.lineTo(vx, GROUND_Y); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#270C24';
    ctx.beginPath();
    ctx.moveTo(vx - 30, GROUND_Y - 205); ctx.lineTo(vx + 30, GROUND_Y - 205); ctx.lineTo(vx + 165, GROUND_Y); ctx.lineTo(vx, GROUND_Y); ctx.closePath();
    ctx.fill();
    // Incandescent caldera glow + lava trickle!
    const vg = ctx.createRadialGradient(vx, GROUND_Y - 205, 6, vx, GROUND_Y - 205, 72);
    vg.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
    vg.addColorStop(0.5, 'rgba(255, 107, 43, 0.35)');
    vg.addColorStop(1, 'rgba(255, 107, 43, 0)');
    ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.arc(vx, GROUND_Y - 205, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF6B2B';
    ctx.beginPath();
    ctx.ellipse(vx, GROUND_Y - 205, 30, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FF8F4A';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(vx - 10, GROUND_Y - 200);
    ctx.quadraticCurveTo(vx - 26, GROUND_Y - 140, vx - 46, GROUND_Y - 90);
    ctx.stroke();
  } else if (lm.kind === 'totemRocks') {
    // Balanced dolmen monolith arch with glowing ochre runes
    ctx.fillStyle = '#4A2034';
    ctx.beginPath();
    ctx.roundRect(sx - 34, GROUND_Y - 76, 18, 76, 6);
    ctx.roundRect(sx + 16, GROUND_Y - 76, 18, 76, 6);
    ctx.roundRect(sx - 44, GROUND_Y - 92, 88, 20, 9);
    ctx.fill();
    ctx.fillStyle = '#FF8F4A';
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 82, 4, 0, Math.PI * 2);
    ctx.fill();
  } else if (lm.kind === 'palmOasis') {
    // Shimmering turquoise pool with concentric rings
    ctx.fillStyle = '#0096C7';
    ctx.beginPath();
    ctx.ellipse(sx, GROUND_Y + 3, 66, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#48CAE4';
    ctx.beginPath();
    ctx.ellipse(sx - 4, GROUND_Y + 2, 46, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#B8F6FF';
    ctx.beginPath();
    ctx.ellipse(sx - 12 + Math.sin(t * 2) * 4, GROUND_Y + 1, 18, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Segmented cel-shaded curved palm trunk
    ctx.strokeStyle = '#7A3E1E';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - 20, GROUND_Y);
    ctx.quadraticCurveTo(sx - 34, GROUND_Y - 52, sx - 12, GROUND_Y - 102);
    ctx.stroke();
    ctx.strokeStyle = '#B86B35';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(sx - 22, GROUND_Y - 2);
    ctx.quadraticCurveTo(sx - 36, GROUND_Y - 52, sx - 14, GROUND_Y - 102);
    ctx.stroke();
    // Coconuts + dual-tone cel-shaded fronds
    ctx.fillStyle = '#5C2C16';
    ctx.beginPath();
    ctx.arc(sx - 16, GROUND_Y - 97, 4.5, 0, Math.PI * 2);
    ctx.arc(sx - 8, GROUND_Y - 96, 4.5, 0, Math.PI * 2);
    ctx.fill();
    for (let f = 0; f < 6; f++) {
      const ang = -2.6 + f * 0.65;
      ctx.save();
      ctx.translate(sx - 12, GROUND_Y - 102);
      ctx.rotate(ang + Math.sin(t * 1.8 + f) * 0.04);
      ctx.fillStyle = f % 2 === 0 ? '#2A9D68' : '#4AD68A';
      ctx.beginPath();
      ctx.ellipse(22, 0, 24, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (lm.kind === 'greatPyramid') {
    const px = lm.x - camX * 0.72;
    // Left sunlit limestone face + right shadow face
    ctx.fillStyle = '#F7B733';
    ctx.beginPath();
    ctx.moveTo(px - 185, GROUND_Y); ctx.lineTo(px, GROUND_Y - 225); ctx.lineTo(px, GROUND_Y); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#BA6F16';
    ctx.beginPath();
    ctx.moveTo(px, GROUND_Y - 225); ctx.lineTo(px + 185, GROUND_Y); ctx.lineTo(px, GROUND_Y); ctx.closePath();
    ctx.fill();
    // Subtle horizontal masonry limestone courses
    ctx.strokeStyle = 'rgba(255, 247, 220, 0.14)';
    ctx.lineWidth = 1.5;
    for (let row = 1; row < 7; row++) {
      const ry = GROUND_Y - row * 28;
      const halfW = 185 * (1 - (row * 28) / 225);
      ctx.beginPath();
      ctx.moveTo(px - halfW, ry); ctx.lineTo(px + halfW, ry);
      ctx.stroke();
    }
    // Gleaming golden electrum pyramidion capstone
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.moveTo(px - 24, GROUND_Y - 196); ctx.lineTo(px, GROUND_Y - 225); ctx.lineTo(px, GROUND_Y - 196); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(px, GROUND_Y - 225); ctx.lineTo(px + 24, GROUND_Y - 196); ctx.lineTo(px, GROUND_Y - 196); ctx.closePath();
    ctx.fill();
  } else if (lm.kind === 'sphinxBird') {
    // Sculpted Sandstone Kurzgesagt Bird-Sphinx!
    ctx.fillStyle = '#E6A340';
    ctx.beginPath();
    ctx.roundRect(sx - 44, GROUND_Y - 34, 88, 34, [16, 16, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#C27E23';
    ctx.beginPath();
    ctx.roundRect(sx, GROUND_Y - 34, 44, 34, [0, 16, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#F4BE5E';
    ctx.beginPath();
    ctx.arc(sx - 24, GROUND_Y - 46, 18, 0, Math.PI * 2);
    ctx.fill();
    // Nemes stripes
    ctx.fillStyle = '#1D3587';
    ctx.fillRect(sx - 40, GROUND_Y - 56, 28, 4);
    ctx.fillRect(sx - 42, GROUND_Y - 49, 30, 4);
  } else if (lm.kind === 'amphitheater') {
    // Tiered cel-shaded marble Greek amphitheater
    for (let step = 3; step >= 0; step--) {
      const rw = 64 + step * 18;
      const rh = 14 + step * 13;
      ctx.fillStyle = step % 2 === 0 ? '#F2DCE8' : '#CFA8C4';
      ctx.beginPath();
      ctx.roundRect(sx - rw, GROUND_Y - rh, rw * 2, rh, [14, 14, 0, 0]);
      ctx.fill();
    }
  } else if (lm.kind === 'parthenon') {
    const px = lm.x - camX * 0.74;
    // Stepped marble stylobate
    ctx.fillStyle = '#DFC4D8';
    ctx.fillRect(px - 130, GROUND_Y - 14, 260, 14);
    ctx.fillStyle = '#F7EBF4';
    ctx.fillRect(px - 122, GROUND_Y - 24, 244, 10);
    // 6 Cel-shaded fluted Doric columns
    for (let c = 0; c < 6; c++) {
      const cx = px - 102 + c * 38;
      ctx.fillStyle = '#FAF2F8';
      ctx.fillRect(cx, GROUND_Y - 134, 9, 110);
      ctx.fillStyle = '#B896BA';
      ctx.fillRect(cx + 9, GROUND_Y - 134, 7, 110);
      ctx.fillStyle = '#FFF7DC';
      ctx.fillRect(cx - 3, GROUND_Y - 140, 22, 6);
    }
    // Architrave + golden frieze + triangular pediment
    ctx.fillStyle = '#E8D0E2';
    ctx.fillRect(px - 118, GROUND_Y - 154, 236, 14);
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(px - 112, GROUND_Y - 149, 224, 4);
    ctx.fillStyle = '#FAF2F8';
    ctx.beginPath();
    ctx.moveTo(px - 128, GROUND_Y - 154); ctx.lineTo(px, GROUND_Y - 196); ctx.lineTo(px + 128, GROUND_Y - 154); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#C99EC2';
    ctx.beginPath();
    ctx.moveTo(px - 96, GROUND_Y - 158); ctx.lineTo(px, GROUND_Y - 186); ctx.lineTo(px + 96, GROUND_Y - 158); ctx.closePath();
    ctx.fill();
  } else if (lm.kind === 'oliveGrove') {
    ctx.fillStyle = '#6B4226';
    ctx.beginPath();
    ctx.roundRect(sx - 6, GROUND_Y - 56, 12, 56, 5);
    ctx.fill();
    ctx.fillStyle = '#3B7A68';
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 66, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#64B59A';
    ctx.beginPath();
    ctx.arc(sx - 9, GROUND_Y - 73, 18, 0, Math.PI * 2);
    ctx.fill();
  } else if (lm.kind === 'easelStudio') {
    // Wooden Da Vinci Easel with Vitruvian Bird Blueprint!
    ctx.strokeStyle = '#8C5230';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - 20, GROUND_Y); ctx.lineTo(sx, GROUND_Y - 82); ctx.lineTo(sx + 20, GROUND_Y);
    ctx.stroke();
    ctx.fillStyle = '#FFF3D6';
    ctx.beginPath();
    ctx.roundRect(sx - 26, GROUND_Y - 76, 52, 42, 4);
    ctx.fill();
    // Blueprint circle & bird sketch
    ctx.strokeStyle = '#0096C7';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 55, 13, 0, Math.PI * 2);
    ctx.moveTo(sx - 16, GROUND_Y - 55); ctx.lineTo(sx + 16, GROUND_Y - 55);
    ctx.stroke();
  } else if (lm.kind === 'duomoDome') {
    const px = lm.x - camX * 0.72;
    // Brunelleschi ribbed terracotta dome
    ctx.fillStyle = '#D9643A';
    ctx.beginPath();
    ctx.arc(px, GROUND_Y - 78, 86, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#A84222';
    ctx.beginPath();
    ctx.arc(px, GROUND_Y - 78, 86, -Math.PI * 0.45, 0);
    ctx.lineTo(px, GROUND_Y - 78);
    ctx.closePath();
    ctx.fill();
    // White marble dome ribs
    ctx.strokeStyle = '#FFF7DC';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(px, GROUND_Y - 164); ctx.lineTo(px, GROUND_Y - 78);
    ctx.moveTo(px, GROUND_Y - 164); ctx.quadraticCurveTo(px - 44, GROUND_Y - 135, px - 52, GROUND_Y - 78);
    ctx.moveTo(px, GROUND_Y - 164); ctx.quadraticCurveTo(px + 44, GROUND_Y - 135, px + 52, GROUND_Y - 78);
    ctx.stroke();
    // Marble lantern & cathedral facade
    ctx.fillStyle = '#FFF3DC';
    ctx.fillRect(px - 12, GROUND_Y - 190, 24, 28);
    ctx.fillRect(px - 88, GROUND_Y - 78, 176, 78);
    ctx.fillStyle = '#00A8C6';
    ctx.beginPath();
    ctx.arc(px, GROUND_Y - 40, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (lm.kind === 'bellTower') {
    ctx.fillStyle = '#F5E9D3';
    ctx.fillRect(sx - 28, GROUND_Y - 142, 56, 142);
    ctx.fillStyle = '#C9B396';
    ctx.fillRect(sx + 4, GROUND_Y - 142, 24, 142);
    // Rotating clock face
    ctx.fillStyle = '#14244B';
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 96, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(sx, GROUND_Y - 96);
    ctx.lineTo(sx + Math.cos(t * 2) * 10, GROUND_Y - 96 + Math.sin(t * 2) * 10);
    ctx.stroke();
  } else if (lm.kind === 'factoryPipes') {
    ctx.fillStyle = '#752E28';
    ctx.beginPath();
    ctx.roundRect(sx - 44, GROUND_Y - 82, 88, 82, [6, 6, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#4A1A1A';
    ctx.fillRect(sx + 8, GROUND_Y - 82, 36, 82);
    // Glowing amber factory windows
    ctx.fillStyle = '#FFE066';
    for (let w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.roundRect(sx - 32 + w * 24, GROUND_Y - 56, 14, 24, [7, 7, 0, 0]);
      ctx.fill();
    }
  } else if (lm.kind === 'ironBridge') {
    const px = lm.x - camX * 0.78;
    ctx.strokeStyle = 'rgba(255, 190, 140, 0.34)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(px - 115, GROUND_Y, 110, Math.PI, 0);
    ctx.arc(px + 115, GROUND_Y, 110, Math.PI, 0);
    ctx.stroke();
    // Suspension cables
    ctx.lineWidth = 2;
    for (let k = -4; k <= 4; k++) {
      ctx.beginPath();
      ctx.moveTo(px - 115 + k * 22, GROUND_Y);
      ctx.lineTo(px - 115 + k * 22, GROUND_Y - Math.sqrt(Math.max(0, 110 * 110 - (k * 22) * (k * 22))));
      ctx.stroke();
    }
  } else if (lm.kind === 'zeppelinSky') {
    const zx = lm.x - camX * 0.5 + Math.sin(t * 0.5) * 35;
    const zy = 86;
    // Cel-shaded dirigible hull
    const zg = ctx.createLinearGradient(zx, zy - 24, zx, zy + 24);
    zg.addColorStop(0, '#FF8F5A');
    zg.addColorStop(0.55, '#C94E34');
    zg.addColorStop(1, '#6E2326');
    ctx.fillStyle = zg;
    ctx.beginPath();
    ctx.ellipse(zx, zy, 74, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.fillRect(zx - 68, zy - 3, 136, 5);
    // Brass gondola
    ctx.fillStyle = '#2B2240';
    ctx.beginPath();
    ctx.roundRect(zx - 22, zy + 23, 44, 11, 5);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.arc(zx - 10, zy + 28, 2.5, 0, Math.PI * 2);
    ctx.arc(zx, zy + 28, 2.5, 0, Math.PI * 2);
    ctx.arc(zx + 10, zy + 28, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (lm.kind === 'holoStatues') {
    const friends = CHRONO_CHAPTERS.slice(0, 5);
    friends.forEach((fr, idx) => {
      const hx = sx + idx * 215;
      if (hx < -90 || hx > W + 90) return;
      ctx.fillStyle = '#18347A';
      ctx.beginPath();
      ctx.roundRect(hx - 30, GROUND_Y - 20, 60, 20, [7, 7, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#00F5D4';
      ctx.fillRect(hx - 24, GROUND_Y - 22, 48, 3);
      const bg = ctx.createLinearGradient(hx, GROUND_Y - 22, hx, GROUND_Y - 104);
      bg.addColorStop(0, 'rgba(0, 245, 212, 0.36)');
      bg.addColorStop(1, 'rgba(0, 245, 212, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(hx - 24, GROUND_Y - 22);
      ctx.lineTo(hx - 36, GROUND_Y - 104);
      ctx.lineTo(hx + 36, GROUND_Y - 104);
      ctx.lineTo(hx + 24, GROUND_Y - 22);
      ctx.closePath();
      ctx.fill();
      ctx.save();
      ctx.globalAlpha = 0.78;
      drawDetailedBird(ctx, {
        x: hx, y: GROUND_Y - 50, scale: 0.9, facing: 1, t,
        isHero: false, onGround: true,
        colors: { body: '#00F5D4', shadow: '#0096C7', belly: '#E0FBF9', wing: '#48CAE4', accent: '#7CF7FF' },
        outfit: fr.npc.outfit
      });
      ctx.restore();
      ctx.fillStyle = '#B8F6FF';
      ctx.font = 'bold 10px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(fr.npc.name, hx, GROUND_Y - 7);
    });
  } else if (lm.kind === 'biodome') {
    const px = lm.x - camX * 0.75;
    ctx.fillStyle = 'rgba(0, 245, 212, 0.14)';
    ctx.beginPath();
    ctx.arc(px, GROUND_Y, 96, Math.PI, 0);
    ctx.fill();
    // Lush trees glowing inside biodome
    ctx.fillStyle = '#2EC4B6';
    ctx.beginPath();
    ctx.arc(px - 28, GROUND_Y - 28, 24, 0, Math.PI * 2);
    ctx.arc(px + 22, GROUND_Y - 34, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(184, 246, 255, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px, GROUND_Y, 96, Math.PI, 0);
    ctx.stroke();
  } else if (lm.kind === 'chronoPodRestored') {
    // Glowing anti-grav pad + hovering restored pod
    ctx.fillStyle = '#1B3A8A';
    ctx.beginPath();
    ctx.roundRect(sx - 46, GROUND_Y - 8, 92, 8, 4);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(sx - 34, GROUND_Y - 10, 68, 3);
    drawChronoPodVehicle(ctx, sx, GROUND_Y - 34 + Math.sin(t * 3) * 4, 0, false, t);
  }

  ctx.restore();
}

// ============================================================================
// CEL-SHADED PLATFORMS, SHRINES, PORTALS, ITEMS & HAZARDS
// ============================================================================
export function drawWorldPlatform(ctx, pf, ch, camX, t, W) {
  const sx = pf.x - camX;
  if (sx + pf.w < -40 || sx > W + 40) return;
  const pal = ch.palette;

  // Soft cast drop shadow underneath floating platform
  ctx.fillStyle = 'rgba(5, 8, 24, 0.34)';
  ctx.beginPath();
  ctx.roundRect(sx + 4, pf.y + 6, pf.w - 4, 18, 9);
  ctx.fill();

  // Main cel-shaded slab
  const pg = ctx.createLinearGradient(sx, pf.y, sx, pf.y + 20);
  pg.addColorStop(0, pal.ground);
  pg.addColorStop(1, pal.groundShadow);
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.roundRect(sx, pf.y, pf.w, 20, 10);
  ctx.fill();

  // Sunlit top bevel crust
  ctx.fillStyle = pal.rim;
  ctx.beginPath();
  ctx.roundRect(sx + 3, pf.y, pf.w - 6, 5.5, 3);
  ctx.fill();

  // Era-specific platform craftsmanship details!
  if (pf.kind === 'basalt') {
    // Glowing magma crack underside
    ctx.fillStyle = 'rgba(255, 123, 58, 0.55)';
    ctx.beginPath();
    ctx.roundRect(sx + 18, pf.y + 14, pf.w - 36, 3, 1.5);
    ctx.fill();
  } else if (pf.kind === 'marble') {
    // Decorative Doric corner brackets
    ctx.fillStyle = '#FFF7DC';
    ctx.fillRect(sx + 10, pf.y + 18, 10, 6);
    ctx.fillRect(sx + pf.w - 20, pf.y + 18, 10, 6);
  } else if (pf.kind === 'clockwork') {
    // Mini spinning brass gears on ends
    for (const gx of [sx + 10, sx + pf.w - 10]) {
      ctx.save();
      ctx.translate(gx, pf.y + 11);
      ctx.rotate(t * 2.4);
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#14244B';
      ctx.beginPath();
      ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (pf.kind === 'iron') {
    // Rivet bolt heads
    ctx.fillStyle = '#FFD2A6';
    for (let rx = sx + 14; rx < sx + pf.w - 10; rx += 24) {
      ctx.beginPath();
      ctx.arc(rx, pf.y + 12, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (pf.kind === 'crystal') {
    // Glowing cyan anti-grav thruster glow below pad
    const ag = ctx.createLinearGradient(sx, pf.y + 18, sx, pf.y + 34);
    ag.addColorStop(0, 'rgba(0, 245, 212, 0.55)');
    ag.addColorStop(1, 'rgba(0, 245, 212, 0)');
    ctx.fillStyle = ag;
    ctx.fillRect(sx + 14, pf.y + 18, pf.w - 28, 16);
  }
}

export function drawWorldShrine(ctx, ch, sx, activated, shrineLaunchAnim, t, W, GROUND_Y) {
  if (sx < -160 || sx > W + 160) return;
  ctx.save();
  const kind = ch.shrineMeta.kind;

  if (kind === 'hearth') {
    // Charred firewood logs + cel-shaded stone ring
    ctx.fillStyle = '#4A241D';
    ctx.beginPath();
    ctx.roundRect(sx - 20, GROUND_Y - 14, 40, 8, 4);
    ctx.fill();
    for (let i = -2; i <= 2; i++) {
      const rx = sx + i * 12;
      ctx.fillStyle = i % 2 === 0 ? '#3E2236' : '#5E344D';
      ctx.beginPath();
      ctx.ellipse(rx, GROUND_Y - 5, 11, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 200, 150, 0.22)';
      ctx.beginPath();
      ctx.ellipse(rx - 2, GROUND_Y - 8, 6, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (activated) {
      const fl = Math.sin(t * 16) * 5;
      const fg = ctx.createRadialGradient(sx, GROUND_Y - 36, 8, sx, GROUND_Y - 36, 82);
      fg.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
      fg.addColorStop(0.5, 'rgba(255, 107, 43, 0.35)');
      fg.addColorStop(1, 'rgba(255, 107, 43, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(sx, GROUND_Y - 36, 82, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FF4D36';
      ctx.beginPath();
      ctx.moveTo(sx - 22, GROUND_Y - 8);
      ctx.quadraticCurveTo(sx, GROUND_Y - 84 - fl, sx + 22, GROUND_Y - 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FF9E3D';
      ctx.beginPath();
      ctx.moveTo(sx - 15, GROUND_Y - 8);
      ctx.quadraticCurveTo(sx, GROUND_Y - 64 + fl * 0.6, sx + 15, GROUND_Y - 8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.moveTo(sx - 8, GROUND_Y - 8);
      ctx.quadraticCurveTo(sx, GROUND_Y - 40 - fl * 0.4, sx + 8, GROUND_Y - 8);
      ctx.closePath();
      ctx.fill();
    }
  } else if (kind === 'obeliskAltar') {
    // Dual-tone cel-shaded Golden Obelisk + solar prism beam
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(sx - 20, GROUND_Y); ctx.lineTo(sx - 11, GROUND_Y - 88); ctx.lineTo(sx, GROUND_Y - 108); ctx.lineTo(sx, GROUND_Y); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#C47D1A';
    ctx.beginPath();
    ctx.moveTo(sx, GROUND_Y - 108); ctx.lineTo(sx + 11, GROUND_Y - 88); ctx.lineTo(sx + 20, GROUND_Y); ctx.lineTo(sx, GROUND_Y); ctx.closePath();
    ctx.fill();
    // Glowing solar gem
    ctx.fillStyle = activated ? '#00F5D4' : '#7A4918';
    ctx.beginPath();
    ctx.arc(sx, GROUND_Y - 82, 8.5, 0, Math.PI * 2);
    ctx.fill();
    if (activated) {
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.35)';
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(sx, GROUND_Y - 82); ctx.lineTo(W + 40, GROUND_Y - 82); ctx.stroke();
      ctx.strokeStyle = '#FFF7DC';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(sx, GROUND_Y - 82); ctx.lineTo(W + 40, GROUND_Y - 82); ctx.stroke();
    }
  } else if (kind === 'ornithopter') {
    ctx.fillStyle = '#7A4424';
    ctx.beginPath();
    ctx.roundRect(sx - 28, GROUND_Y - 16, 56, 16, [5, 5, 0, 0]);
    ctx.fill();
    const liftY = activated ? Math.min(138, shrineLaunchAnim * 55) + Math.sin(t * 3) * 8 : 0;
    const oy = GROUND_Y - 28 - liftY;
    const flap = activated ? Math.sin(t * 14) * 20 : 5;
    // Ribbed Da Vinci canvas wings
    ctx.fillStyle = '#F7DFB2';
    ctx.beginPath();
    ctx.moveTo(sx, oy); ctx.quadraticCurveTo(sx - 28, oy - 22 - flap, sx - 52, oy - flap); ctx.lineTo(sx - 12, oy + 6); ctx.closePath();
    ctx.moveTo(sx, oy); ctx.quadraticCurveTo(sx + 28, oy - 22 - flap, sx + 52, oy - flap); ctx.lineTo(sx + 12, oy + 6); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#B85D3B';
    ctx.beginPath();
    ctx.ellipse(sx, oy + 2, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(sx, oy + 1, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'tesla') {
    for (const dx of [-20, 20]) {
      ctx.fillStyle = '#25344F';
      ctx.beginPath();
      ctx.roundRect(sx + dx - 11, GROUND_Y - 24, 22, 24, [5, 5, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#D97736';
      ctx.fillRect(sx + dx - 7, GROUND_Y - 72, 14, 48);
      // Copper coil rings
      ctx.fillStyle = '#FFE066';
      for (let r = 0; r < 4; r++) ctx.fillRect(sx + dx - 9, GROUND_Y - 64 + r * 10, 18, 2.5);
      // Torus sphere top
      ctx.fillStyle = activated ? '#00F5D4' : '#94A3B8';
      ctx.beginPath();
      ctx.arc(sx + dx, GROUND_Y - 78, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(sx + dx - 3, GROUND_Y - 81, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (activated) {
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.45)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(sx - 20, GROUND_Y - 78);
      ctx.lineTo(sx - 4, GROUND_Y - 92 + Math.sin(t * 42) * 10);
      ctx.lineTo(sx + 6, GROUND_Y - 72 + Math.cos(t * 38) * 9);
      ctx.lineTo(sx + 20, GROUND_Y - 78);
      ctx.stroke();
      ctx.strokeStyle = '#FFF7DC';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  } else {
    // Astrolabe / Grand Citadel Quantum Cradle
    ctx.fillStyle = '#223378';
    ctx.beginPath();
    ctx.roundRect(sx - 24, GROUND_Y - 40, 48, 40, [10, 10, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#3B56B8';
    ctx.beginPath();
    ctx.roundRect(sx - 24, GROUND_Y - 40, 20, 40, [10, 0, 0, 0]);
    ctx.fill();
    ctx.save();
    ctx.translate(sx, GROUND_Y - 68);
    ctx.rotate(activated ? t * 2.2 : 0.35);
    ctx.strokeStyle = activated ? '#00F5D4' : '#FFC857';
    ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 8, 0.6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawWorldPortal(ctx, px, open, t, W, GROUND_Y) {
  if (px < -140 || px > W + 140) return;
  ctx.save();

  // Cel-shaded carved Temporal Archway
  ctx.fillStyle = '#182047';
  ctx.beginPath();
  ctx.roundRect(px - 42, GROUND_Y - 114, 16, 114, [8, 8, 0, 0]);
  ctx.roundRect(px + 26, GROUND_Y - 114, 16, 114, [8, 8, 0, 0]);
  ctx.roundRect(px - 48, GROUND_Y - 126, 96, 18, 9);
  ctx.fill();
  // Sunlit left bevel on monolith pillars
  ctx.fillStyle = '#2E3D7A';
  ctx.fillRect(px - 42, GROUND_Y - 112, 6, 112);
  ctx.fillRect(px + 26, GROUND_Y - 112, 6, 112);

  if (open) {
    const cy = GROUND_Y - 58;
    // Ground glow reflection
    const fg = ctx.createRadialGradient(px, GROUND_Y, 4, px, GROUND_Y, 64);
    fg.addColorStop(0, 'rgba(0, 245, 212, 0.55)');
    fg.addColorStop(1, 'rgba(0, 245, 212, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(px, GROUND_Y + 2, 64, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Multi-stop swirling cosmic vortex
    const rg = ctx.createRadialGradient(px, cy, 4, px, cy, 62);
    rg.addColorStop(0, '#FFFDF5');
    rg.addColorStop(0.3, '#00F5D4');
    rg.addColorStop(0.7, '#7C4DFF');
    rg.addColorStop(1, 'rgba(124, 77, 255, 0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(px, cy, 34, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 247, 220, 0.85)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(px, cy, 18 + Math.sin(t * 6) * 3, 34, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.beginPath();
    ctx.ellipse(px, GROUND_Y - 58, 22, 36, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawWorldMissionItem(ctx, it, ch, camX, t, W) {
  if (it.collected) return;
  const sx = it.x - camX;
  if (sx < -60 || sx > W + 60) return;
  const sy = it.y + Math.sin(t * 4.5 + it.x * 0.02) * 5;

  // Additive radial aura
  const glow = ctx.createRadialGradient(sx, sy, 3, sx, sy, 32);
  glow.addColorStop(0, `${ch.itemMeta.color}BB`);
  glow.addColorStop(0.55, `${ch.itemMeta.color}33`);
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(sx, sy, 32, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(sx, sy);
  const kind = ch.itemMeta.kind;
  if (kind === 'tablet' || kind === 'scroll') {
    ctx.fillStyle = ch.itemMeta.color;
    ctx.beginPath();
    ctx.roundRect(-11, -14, 22, 28, 6);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.roundRect(-11, -14, 9, 28, [6, 0, 0, 6]);
    ctx.fill();
    ctx.fillStyle = ch.itemMeta.core;
    ctx.fillRect(-6, -6, 12, 3);
    ctx.fillRect(-6, 0, 12, 3);
    ctx.fillRect(-6, 6, 8, 3);
  } else if (kind === 'gear') {
    ctx.rotate(t * 2.4);
    ctx.fillStyle = '#FFC857';
    for (let g = 0; g < 6; g++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.roundRect(-3.5, -15, 7, 30, 3);
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#14244B';
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
  } else {
    // Faceted glowing Ember / Dynamo Coil / Quantum Core
    ctx.fillStyle = ch.itemMeta.color;
    ctx.beginPath();
    ctx.moveTo(0, -15); ctx.lineTo(12, 0); ctx.lineTo(0, 15); ctx.lineTo(-12, 0); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = ch.itemMeta.core;
    ctx.beginPath();
    ctx.moveTo(0, -10); ctx.lineTo(6, 0); ctx.lineTo(0, 10); ctx.lineTo(-6, 0); ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawWorldHazard(ctx, hz, camX, t, W, GROUND_Y) {
  const sx = hz.curX - camX;
  if (sx < -80 || sx > W + 80) return;
  ctx.save();

  if (hz.kind === 'geyser') {
    const pulse = (Math.sin(t * 3.2 + (hz.phase || 0)) + 1) * 0.5;
    const activeH = 12 + pulse * hz.h;
    hz._activeH = activeH;
    // Outer jet
    ctx.fillStyle = hz.subtype === 'steam' ? 'rgba(216, 243, 255, 0.78)' : '#FF4D36';
    ctx.beginPath();
    ctx.roundRect(sx, GROUND_Y - activeH, hz.w, activeH, [14, 14, 0, 0]);
    ctx.fill();
    // Bright core
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.roundRect(sx + 8, GROUND_Y - activeH + 6, hz.w - 16, Math.max(4, activeH - 12), 7);
    ctx.fill();
    // Sculpted basalt/iron vent collar
    ctx.fillStyle = '#2B1426';
    ctx.beginPath();
    ctx.roundRect(sx - 5, GROUND_Y - 10, hz.w + 10, 10, [5, 5, 0, 0]);
    ctx.fill();
  } else if (hz.kind === 'gearSaw') {
    ctx.translate(sx + hz.w / 2, GROUND_Y - hz.h * 0.35);
    ctx.rotate(-t * 4.5);
    ctx.fillStyle = '#FF4D79';
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.roundRect(-4.5, -hz.h * 0.52, 9, hz.h * 1.04, 3);
      ctx.fill();
    }
    ctx.fillStyle = '#C92A54';
    ctx.beginPath(); ctx.arc(0, 0, hz.h * 0.36, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.arc(0, 0, hz.h * 0.14, 0, Math.PI * 2); ctx.fill();
  } else if (hz.kind === 'spike') {
    // Dual-tone cel-shaded hazard crystal/obelisk spike
    ctx.fillStyle = '#FF5E7E';
    ctx.beginPath();
    ctx.moveTo(sx, GROUND_Y); ctx.lineTo(sx + hz.w * 0.5, GROUND_Y - hz.h); ctx.lineTo(sx + hz.w * 0.5, GROUND_Y); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#A81742';
    ctx.beginPath();
    ctx.moveTo(sx + hz.w * 0.5, GROUND_Y - hz.h); ctx.lineTo(sx + hz.w, GROUND_Y); ctx.lineTo(sx + hz.w * 0.5, GROUND_Y); ctx.closePath();
    ctx.fill();
  } else if (hz.kind === 'patrol') {
    // Detailed cel-shaded Scarab / Cinder-Beetle / Shield-Bot / Spark-Bot
    const legBob = Math.sin(t * 22) * 3;
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(sx - 10, hz.curY + 6); ctx.lineTo(sx - 12 + legBob, hz.curY + 13);
    ctx.moveTo(sx, hz.curY + 6); ctx.lineTo(sx - legBob, hz.curY + 13);
    ctx.moveTo(sx + 10, hz.curY + 6); ctx.lineTo(sx + 12 + legBob, hz.curY + 13);
    ctx.stroke();

    ctx.fillStyle = '#FF3D68';
    ctx.beginPath();
    ctx.arc(sx, hz.curY + 2, 15.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath();
    ctx.ellipse(sx - 4, hz.curY - 6, 7, 3.2, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7A1032';
    ctx.beginPath();
    ctx.roundRect(sx - 16, hz.curY + 1, 32, 7, 3);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.arc(sx + hz.dir * 7, hz.curY - 4, 3.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (hz.kind === 'aerial') {
    // Cel-shaded orbiting Paradox / Glider / Prism drone with glowing ring
    ctx.fillStyle = '#FF4D79';
    ctx.beginPath();
    ctx.ellipse(sx, hz.curY, 18, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF8FA3';
    ctx.beginPath();
    ctx.ellipse(sx - 4, hz.curY - 4, 9, 4, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.arc(sx, hz.curY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(sx, hz.curY, 24, 6.5, Math.sin(t * 3) * 0.25, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

// ============================================================================
// KURZGESAGT BOSS CHARACTERS (4 BESPOKE OUTLINELESS CEL-SHADED BOSSES)
// ============================================================================
export function drawBossEntity(ctx, boss, camX, t, W) {
  if (!boss || boss.defeated) return;
  const sx = boss.x - camX;
  const sy = boss.y;
  if (sx < -160 || sx > W + 160) return;

  ctx.save();
  ctx.translate(sx, sy);

  // Flash bright when hit
  if (boss.hitFlash > 0 && Math.floor(t * 28) % 2 === 0) {
    ctx.globalAlpha = 0.72;
  }

  // Boss ominous radial aura (turns golden-cyan when stunned!)
  const auraR = boss.id === 'temporis' ? 88 : 66;
  const aura = ctx.createRadialGradient(0, 0, 12, 0, 0, auraR);
  if (boss.stunTimer > 0) {
    aura.addColorStop(0, 'rgba(255, 224, 102, 0.62)');
    aura.addColorStop(1, 'rgba(255, 224, 102, 0)');
  } else {
    aura.addColorStop(0, `${boss.color}66`);
    aura.addColorStop(0.6, `${boss.color}22`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
  }
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, auraR, 0, Math.PI * 2);
  ctx.fill();

  const facing = boss.facing || -1;
  ctx.scale(facing, 1);

  if (boss.id === 'anubis') {
    // 1. ANUBIS-CLAW: Obsidian & Gold Jackal-Masked Cult Siphon-Lord
    // Swirling desert-violet cloak
    ctx.fillStyle = '#3C1466';
    ctx.beginPath();
    ctx.moveTo(-26, -8);
    ctx.quadraticCurveTo(-48, 22 + Math.sin(t * 6) * 5, -34, 44);
    ctx.lineTo(24, 40);
    ctx.lineTo(24, -8);
    ctx.closePath();
    ctx.fill();

    // Tall pointed Anubis jackal ears
    ctx.fillStyle = '#1D1838';
    ctx.beginPath();
    ctx.moveTo(-16, -24); ctx.lineTo(-22, -56); ctx.lineTo(-4, -28); ctx.closePath();
    ctx.moveTo(4, -26); ctx.lineTo(14, -56); ctx.lineTo(18, -22); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(-14, -27); ctx.lineTo(-18, -46); ctx.lineTo(-8, -29); ctx.closePath();
    ctx.moveTo(7, -27); ctx.lineTo(13, -46); ctx.lineTo(15, -25); ctx.closePath();
    ctx.fill();

    // Sculpted obsidian-gold cel-shaded torso
    ctx.fillStyle = '#1E1A3D';
    ctx.beginPath();
    ctx.ellipse(0, 4, 28, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#352C6B';
    ctx.beginPath();
    ctx.ellipse(-6, -2, 18, 26, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Gold Pharaoh collar + Cracked Violet Hourglass Chest Sigil
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.ellipse(0, 2, 26, 10, 0, 0.05, Math.PI - 0.05);
    ctx.fill();
    // Hourglass crystal
    ctx.fillStyle = '#C77DFF';
    ctx.beginPath();
    ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.lineTo(0, 18); ctx.lineTo(8, 28); ctx.lineTo(-8, 28); ctx.lineTo(0, 18); ctx.closePath();
    ctx.fill();

    // Glowing violet jackal eyes & gold beak-snout
    ctx.fillStyle = '#FF5E7E';
    ctx.beginPath();
    ctx.ellipse(10, -10, 6.5, 4.2, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.arc(11.5, -10, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(22, -8); ctx.lineTo(39, -2); ctx.lineTo(22, 6); ctx.closePath();
    ctx.fill();

    // Floating Golden Crook-Staff
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(32, -26 + Math.sin(t * 5) * 4);
    ctx.lineTo(32, 34 + Math.sin(t * 5) * 4);
    ctx.stroke();
    ctx.fillStyle = '#9B5CFF';
    ctx.beginPath();
    ctx.arc(32, -30 + Math.sin(t * 5) * 4, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (boss.id === 'inquisitor') {
    // 2. CLOCKWORK INQUISITOR: Winged Brass & Obsidian Renaissance Dreadnought Bird
    const flap = Math.sin(t * 10) * 16;
    // Giant articulated brass-gear wings
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.fillStyle = '#B86B24';
      ctx.beginPath();
      ctx.moveTo(14, -4);
      ctx.quadraticCurveTo(46, -34 - flap, 68, -8 - flap * 0.6);
      ctx.lineTo(42, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.moveTo(16, -2);
      ctx.quadraticCurveTo(42, -24 - flap, 58, -6 - flap * 0.6);
      ctx.lineTo(34, 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    // Armored obsidian-crimson hull
    ctx.fillStyle = '#2A183B';
    ctx.beginPath();
    ctx.ellipse(0, 4, 30, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D93654';
    ctx.beginPath();
    ctx.ellipse(2, -2, 23, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    // Spinning exposed golden mainspring gear on chest
    ctx.save();
    ctx.translate(2, 12);
    ctx.rotate(t * 4.5);
    ctx.fillStyle = '#FFC857';
    for (let g = 0; g < 6; g++) {
      ctx.rotate(Math.PI / 3);
      ctx.fillRect(-3.5, -15, 7, 30);
    }
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Brass inquisitor helm + glowing crimson monocle-visor
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(0, -20, 22, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.arc(10, -10, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath();
    ctx.arc(11.5, -10, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(22, -6); ctx.lineTo(38, 1); ctx.lineTo(22, 8); ctx.closePath();
    ctx.fill();
  } else if (boss.id === 'voltwraith') {
    // 3. BARON VOLT-WRAITH: Electrified Victorian Cult Phantom in Tesla Exosuit
    // Crackling copper shoulder coils
    for (const dx of [-32, 32]) {
      ctx.fillStyle = '#C9662B';
      ctx.beginPath();
      ctx.roundRect(dx - 7, -14, 14, 24, 5);
      ctx.fill();
      ctx.fillStyle = '#00F5D4';
      ctx.beginPath();
      ctx.arc(dx, -18, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    // Spectral iron-violet torso
    ctx.fillStyle = '#1D294D';
    ctx.beginPath();
    ctx.ellipse(0, 4, 28, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#334C8A';
    ctx.beginPath();
    ctx.ellipse(-5, 0, 20, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    // Glowing cyan AC reactor core
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.arc(4, 12, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.arc(4, 12, 5.5, 0, Math.PI * 2);
    ctx.fill();
    // Tall Tesla-Coil Victorian Top Hat!
    ctx.fillStyle = '#14122B';
    ctx.beginPath();
    ctx.roundRect(-24, -28, 48, 6, 3);
    ctx.roundRect(-16, -56, 32, 30, [5, 5, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(-16, -34, 32, 4);
    ctx.beginPath();
    ctx.arc(0, -60, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // Glowing cyan visor eye + iron beak
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.arc(10, -10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF9F5A';
    ctx.beginPath();
    ctx.moveTo(22, -6); ctx.lineTo(36, 1); ctx.lineTo(22, 8); ctx.closePath();
    ctx.fill();
  } else {
    // 4. FINAL BOSS — LORD TEMPORIS, THE HOLLOW HOURGLASS!
    const wingBeat = Math.sin(t * 7) * 14;
    // 6 Seraphic Glowing Cosmic Time-Wings
    for (let w = 0; w < 3; w++) {
      const ang = -0.55 + w * 0.45;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(ang + wingBeat * 0.012);
        ctx.fillStyle = w === 1 ? '#FFC857' : '#7C4DFF';
        ctx.beginPath();
        ctx.ellipse(46, -4 + w * 8, 34, 9, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 247, 220, 0.55)';
        ctx.beginPath();
        ctx.ellipse(48, -6 + w * 8, 22, 4, 0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Cosmic Sovereign Cloak & Starry Void Body
    ctx.fillStyle = '#18093B';
    ctx.beginPath();
    ctx.ellipse(0, 6, 34, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4B1D9E';
    ctx.beginPath();
    ctx.ellipse(-6, 0, 24, 32, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Giant Floating Cracked Golden Hourglass Crown above head!
    ctx.save();
    ctx.translate(0, -54 + Math.sin(t * 4) * 4);
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.roundRect(-16, -18, 32, 5, 2.5);
    ctx.roundRect(-16, 13, 32, 5, 2.5);
    ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.moveTo(-12, -13); ctx.lineTo(12, -13); ctx.lineTo(0, 0); ctx.lineTo(12, 13); ctx.lineTo(-12, 13); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Golden Owl-Sovereign Mask & Glowing Twin Eyes
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.ellipse(4, -12, 22, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#14082E';
    ctx.beginPath();
    ctx.ellipse(6, -12, 17, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath();
    ctx.arc(0, -12, 4.5, 0, Math.PI * 2);
    ctx.arc(14, -12, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.arc(1, -13, 1.8, 0, Math.PI * 2);
    ctx.arc(15, -13, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Swirling Golden Chrono-Scythe in front
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(36, 4, 24, -Math.PI * 0.7, Math.PI * 0.55);
    ctx.stroke();
  }

  // Stunned spinning stars around Boss's head when vulnerable!
  if (boss.stunTimer > 0) {
    ctx.fillStyle = '#FFE066';
    for (let s = 0; s < 3; s++) {
      const a = t * 7 + s * (Math.PI * 2 / 3);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 26, -42 + Math.sin(a) * 7, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawBossHud(ctx, boss, W) {
  if (!boss || !boss.active || boss.defeated) return;
  const barW = 420;
  const x = W / 2 - barW / 2;
  const y = 16;

  ctx.save();
  ctx.fillStyle = 'rgba(8, 12, 34, 0.88)';
  ctx.beginPath();
  ctx.roundRect(x - 16, y - 6, barW + 32, 46, 16);
  ctx.fill();
  ctx.strokeStyle = `${boss.accent}88`;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const phaseTag = boss.isFinalBoss
    ? (boss.hp <= 3 ? ' · PHASE III: HISTORY OVERDRIVE' : boss.hp <= 6 ? ' · PHASE II: ECHOES AWAKEN' : ' · PHASE I')
    : (boss.hp <= Math.ceil(boss.maxHp / 2) ? ' · ENRAGED' : '');

  ctx.fillStyle = '#FFF7DC';
  ctx.font = 'bold 12px Fredoka, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`⚔️ ${boss.name} — ${boss.title}${phaseTag}`, x, y + 10);

  // Health bar track
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.beginPath();
  ctx.roundRect(x, y + 17, barW, 13, 6.5);
  ctx.fill();

  const ratio = Math.max(0, boss.hp / boss.maxHp);
  const hpGrad = ctx.createLinearGradient(x, 0, x + barW, 0);
  hpGrad.addColorStop(0, '#FF3D68');
  hpGrad.addColorStop(0.55, '#FF8F4A');
  hpGrad.addColorStop(1, '#FFC857');
  ctx.fillStyle = hpGrad;
  ctx.beginPath();
  ctx.roundRect(x, y + 17, barW * ratio, 13, 6.5);
  ctx.fill();

  // HP segments
  ctx.fillStyle = 'rgba(8, 12, 34, 0.45)';
  for (let i = 1; i < boss.maxHp; i++) {
    ctx.fillRect(x + (barW / boss.maxHp) * i - 1, y + 17, 2, 13);
  }
  ctx.restore();
}

// ============================================================================
// INTERACTIVE MISSION PROPS: BRAZIERS, STASIS SCHOLARS, PYLONS & PROJECTILES
// ============================================================================
export function drawBrazier(ctx, br, camX, t, W) {
  const sx = br.x - camX;
  if (sx < -60 || sx > W + 60) return;
  const sy = br.y;

  ctx.save();
  // Carved basalt bowl pedestal
  ctx.fillStyle = '#3B1A2D';
  ctx.beginPath();
  ctx.roundRect(sx - 16, sy - 22, 32, 22, [4, 4, 8, 8]);
  ctx.fill();
  ctx.fillStyle = '#5E2B42';
  ctx.beginPath();
  ctx.roundRect(sx - 20, sy - 28, 40, 9, 4);
  ctx.fill();

  if (br.lit) {
    const fl = Math.sin(t * 16 + br.x) * 4;
    const fg = ctx.createRadialGradient(sx, sy - 42, 4, sx, sy - 42, 46);
    fg.addColorStop(0, 'rgba(255, 224, 102, 0.72)');
    fg.addColorStop(1, 'rgba(255, 107, 43, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath(); ctx.arc(sx, sy - 42, 46, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#FF5E36';
    ctx.beginPath();
    ctx.moveTo(sx - 14, sy - 26); ctx.quadraticCurveTo(sx, sy - 66 - fl, sx + 14, sy - 26); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.moveTo(sx - 8, sy - 26); ctx.quadraticCurveTo(sx, sy - 48 + fl * 0.5, sx + 8, sy - 26); ctx.closePath();
    ctx.fill();
  } else {
    // Purple Cult frost crystal sealing unlit brazier
    ctx.fillStyle = 'rgba(155, 92, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(sx, sy - 34, 10 + Math.sin(t * 5) * 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawStasisSuspect(ctx, sus, camX, t, W, drawDetailedBird) {
  const sx = sus.x - camX;
  if (sx < -80 || sx > W + 80) return;
  const sy = sus.y - 24;

  if (sus.resolved && sus.isSpy) return; // Cult spy fled in a puff of smoke!

  drawDetailedBird(ctx, {
    x: sx,
    y: sy,
    scale: 1.0,
    facing: -1,
    t: sus.resolved ? t : 0, // Frozen in time until interrogated!
    onGround: true,
    isHero: false,
    colors: sus.colors,
    outfit: sus.outfit
  });

  if (!sus.resolved) {
    // Glowing Violet Cult Stasis Bubble!
    ctx.save();
    const bg = ctx.createRadialGradient(sx - 8, sy - 8, 4, sx, sy, 34);
    bg.addColorStop(0, 'rgba(224, 170, 255, 0.35)');
    bg.addColorStop(0.7, 'rgba(124, 77, 255, 0.28)');
    bg.addColorStop(1, 'rgba(155, 92, 255, 0.65)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(sx, sy, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#E0AAFF';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  // Nameplate
  ctx.fillStyle = 'rgba(10, 16, 44, 0.8)';
  ctx.beginPath();
  ctx.roundRect(sx - 54, sy - 54, 108, 17, 8.5);
  ctx.fill();
  ctx.fillStyle = sus.resolved ? '#00F5D4' : '#E0AAFF';
  ctx.font = 'bold 10px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(sus.resolved ? `✓ ${sus.name}` : `❄️ ${sus.name}`, sx, sy - 42);
}

export function drawArenaPylon(ctx, py, camX, t, W) {
  const sx = py.x - camX;
  if (sx < -60 || sx > W + 60) return;
  const sy = py.y;
  const ready = py.cooldown <= 0;

  ctx.save();
  ctx.fillStyle = '#1E2C5E';
  ctx.beginPath();
  ctx.roundRect(sx - 12, sy - 36, 24, 36, [6, 6, 0, 0]);
  ctx.fill();

  const orbColor = py.kind === 'solarMirror' ? '#FFC857' : py.kind === 'teslaSwitch' ? '#00F5D4' : '#FF5E7E';
  if (ready) {
    const g = ctx.createRadialGradient(sx, sy - 44, 3, sx, sy - 44, 28);
    g.addColorStop(0, `${orbColor}AA`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(sx, sy - 44, 28, 0, Math.PI * 2); ctx.fill();
  }

  ctx.fillStyle = ready ? orbColor : '#475569';
  ctx.beginPath();
  ctx.arc(sx, sy - 44, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF7DC';
  ctx.beginPath();
  ctx.arc(sx - 3, sy - 47, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawProjectile(ctx, pr, camX, W) {
  const sx = pr.x - camX;
  if (sx < -40 || sx > W + 40) return;
  ctx.save();
  const g = ctx.createRadialGradient(sx, pr.y, 2, sx, pr.y, pr.r * 2.4);
  g.addColorStop(0, '#FFF7DC');
  g.addColorStop(0.45, pr.color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(sx, pr.y, pr.r * 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#FFF7DC';
  ctx.beginPath();
  ctx.arc(sx, pr.y, pr.r * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
