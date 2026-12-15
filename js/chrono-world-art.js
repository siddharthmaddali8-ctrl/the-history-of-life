// Kurzgesagt Studio-Grade World Art, Cel-Shaded Landmarks, Shrines, Platforms & Hazards
// 100% outlineless flat-vector aesthetic with directional cel-shading, multi-stop gradients,
// atmospheric depth haze, additive radial blooms, and subtle cached film grain.

import { CHRONO_CHAPTERS } from './chrono-quest-data.js?v=5';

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
  if (sx < -220 || sx > W + 220) return;

  ctx.save();
  ctx.translate(sx, sy);

  if (boss.hitFlash > 0 && Math.floor(t * 28) % 2 === 0) {
    ctx.globalAlpha = 0.72;
  }

  // Dramatic multi-stop radial boss aura (shifts golden when stunned!)
  const auraR = boss.id === 'temporis' ? 115 : 88;
  const aura = ctx.createRadialGradient(0, 0, 14, 0, 0, auraR);
  if (boss.stunTimer > 0) {
    aura.addColorStop(0, 'rgba(255, 224, 102, 0.68)');
    aura.addColorStop(0.55, 'rgba(255, 143, 74, 0.22)');
    aura.addColorStop(1, 'rgba(255, 224, 102, 0)');
  } else {
    aura.addColorStop(0, `${boss.color}66`);
    aura.addColorStop(0.55, `${boss.color}24`);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
  }
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, auraR, 0, Math.PI * 2);
  ctx.fill();

  const facing = boss.facing || -1;
  ctx.scale(facing * 1.15, 1.15);

  // ==========================================================================
  // BOSS 1: ANUBIS-CLAW — CULT LIEUTENANT I · THE SAND-SIPHON
  // ==========================================================================
  if (boss.id === 'anubis') {
    // 1. Swirling golden-violet Sandstorm Vortex Funnel beneath hovering robes
    for (let r = 0; r < 4; r++) {
      const ry = 26 + r * 9;
      const rw = 30 - r * 5 + Math.sin(t * 7 + r) * 3;
      ctx.fillStyle = r % 2 === 0 ? 'rgba(255, 200, 87, 0.36)' : 'rgba(155, 92, 255, 0.38)';
      ctx.beginPath();
      ctx.ellipse(0, ry, rw, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Flowing 3-layered Obsidian & Violet Cult Cloak with Gold Trim
    const sway = Math.sin(t * 5) * 5;
    ctx.fillStyle = '#240B47';
    ctx.beginPath();
    ctx.moveTo(-18, -14);
    ctx.quadraticCurveTo(-50, 8 + sway, -38, 42);
    ctx.quadraticCurveTo(-10, 34, 18, 36);
    ctx.lineTo(18, -12);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#4B1D8C';
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.quadraticCurveTo(-40, 10 + sway * 0.7, -30, 36);
    ctx.quadraticCurveTo(-8, 30, 12, 32);
    ctx.closePath();
    ctx.fill();

    // 3. Tall Razor-Sculpted Anubis Jackal Ears (with sunlit gold filigree)
    for (const [ex, tipX, tipY] of [[-12, -23, -58], [6, 15, -58]]) {
      ctx.fillStyle = '#15122E';
      ctx.beginPath();
      ctx.moveTo(ex - 7, -20);
      ctx.quadraticCurveTo((ex + tipX) * 0.5 - 3, -40, tipX, tipY);
      ctx.quadraticCurveTo((ex + tipX) * 0.5 + 4, -38, ex + 7, -20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.moveTo(ex - 3, -24);
      ctx.lineTo(tipX * 0.9, tipY + 10);
      ctx.lineTo(ex + 3, -24);
      ctx.closePath();
      ctx.fill();
    }

    // 4. Striped Lapis & Gold Nemes Hood + Sculpted Obsidian Torso
    ctx.fillStyle = '#192252';
    ctx.beginPath();
    ctx.moveTo(-24, -12);
    ctx.quadraticCurveTo(-24, -32, 0, -32);
    ctx.quadraticCurveTo(22, -32, 22, -12);
    ctx.lineTo(26, 12);
    ctx.lineTo(-28, 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-24, -22, 46, 3);
    ctx.fillRect(-25, -14, 48, 3);
    ctx.fillRect(-26, -6, 50, 3);

    // Armored cel-shaded torso
    const bodyG = ctx.createLinearGradient(-22, -20, 24, 34);
    bodyG.addColorStop(0, '#362B6E');
    bodyG.addColorStop(0.55, '#1D173D');
    bodyG.addColorStop(1, '#0F0B24');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 6, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Layered Golden Pectoral Collar + Live Animated Violet Hourglass Chest Core
    ctx.fillStyle = '#E09A22';
    ctx.beginPath();
    ctx.ellipse(0, 1, 24, 11, 0, 0.05, Math.PI - 0.05);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.ellipse(0, 0, 21, 7.5, 0, 0.08, Math.PI - 0.08);
    ctx.fill();

    // Recessed Chest Hourglass Siphon
    ctx.fillStyle = '#130926';
    ctx.beginPath();
    ctx.roundRect(-10, 8, 20, 22, 6);
    ctx.fill();
    ctx.fillStyle = '#C77DFF';
    ctx.beginPath();
    ctx.moveTo(-7, 10); ctx.lineTo(7, 10); ctx.lineTo(0, 19); ctx.lineTo(7, 28); ctx.lineTo(-7, 28); ctx.lineTo(0, 19); ctx.closePath();
    ctx.fill();
    // Falling violet sand stream inside hourglass
    ctx.fillStyle = '#FFF7DC';
    ctx.fillRect(-1, 16, 2, 9);

    // 5. Predatory Jackal-Bird Mask: Sharp Scowling Glowing Eyes & Curved Gold Beak
    ctx.fillStyle = '#1B163A';
    ctx.beginPath();
    ctx.ellipse(3, -12, 18, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    // Glowing magenta-gold predatory eye + angry golden brow ridge
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath();
    ctx.ellipse(10, -13, 6.8, 3.8, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.arc(11.5, -13.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(2, -19); ctx.lineTo(17, -15); ctx.lineTo(16, -18); ctx.closePath();
    ctx.fill();

    // Sculpted Dual-Tone Falcon-Jackal Beak
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(19, -12);
    ctx.quadraticCurveTo(32, -10, 38, -2);
    ctx.lineTo(19, 1);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#C77D16';
    ctx.beginPath();
    ctx.moveTo(19, 1); ctx.lineTo(31, 1); ctx.quadraticCurveTo(26, 6, 19, 5); ctx.closePath();
    ctx.fill();

    // 6. Floating Ornate Ankh-Hourglass Scepter + Orbiting Violet Ring
    const sY = Math.sin(t * 4.5) * 4;
    ctx.save();
    ctx.translate(34, sY);
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.roundRect(-2.5, -24, 5, 58, 2.5);
    ctx.roundRect(-11, -14, 22, 4.5, 2);
    ctx.fill();
    // Glowing orb head + orbiting rune ring
    const og = ctx.createRadialGradient(0, -30, 2, 0, -30, 16);
    og.addColorStop(0, '#FFF7DC');
    og.addColorStop(0.45, '#9B5CFF');
    og.addColorStop(1, 'rgba(155, 92, 255, 0)');
    ctx.fillStyle = og;
    ctx.beginPath(); ctx.arc(0, -30, 16, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFE066';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -30, 13, 4.5, t * 2.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

  // ==========================================================================
  // BOSS 2: CLOCKWORK INQUISITOR — CULT LIEUTENANT II · BREAKER OF WINGS
  // ==========================================================================
  } else if (boss.id === 'inquisitor') {
    const flap = Math.sin(t * 9.5) * 0.24;

    // 1. Massive Multi-Blade Articulated Da Vinci Brass & Crimson Mechanical Wings
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.translate(16, -6);
      ctx.rotate(flap);
      // 4 layered articulated feather-blades
      for (let f = 0; f < 4; f++) {
        ctx.save();
        ctx.rotate(-0.45 + f * 0.24);
        const bladeLen = 58 - f * 7;
        ctx.fillStyle = f % 2 === 0 ? '#9E4B1E' : '#C96F28';
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.quadraticCurveTo(bladeLen * 0.55, -10, bladeLen, 0);
        ctx.quadraticCurveTo(bladeLen * 0.55, 7, 0, 5);
        ctx.closePath();
        ctx.fill();
        // Sunlit brass leading edge
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        ctx.moveTo(4, -3);
        ctx.quadraticCurveTo(bladeLen * 0.5, -8, bladeLen - 2, -1);
        ctx.lineTo(bladeLen * 0.5, -3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      // Spinning brass elbow gear at wing root
      ctx.save();
      ctx.rotate(-t * 5 * side);
      ctx.fillStyle = '#FFC857';
      ctx.beginPath(); ctx.arc(2, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2B1538';
      ctx.beginPath(); ctx.arc(2, 0, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.restore();
    }

    // 2. Dangling Mechanical Razor Talons
    ctx.fillStyle = '#E09A22';
    for (const tx of [-12, 12]) {
      ctx.beginPath();
      ctx.moveTo(tx - 4, 30); ctx.lineTo(tx - 8, 42); ctx.lineTo(tx, 36);
      ctx.lineTo(tx + 8, 42); ctx.lineTo(tx + 4, 30); ctx.closePath();
      ctx.fill();
    }

    // 3. Burnished Crimson-Lacquer & Obsidian Armored Chassis
    const chG = ctx.createLinearGradient(-26, -24, 28, 34);
    chG.addColorStop(0, '#FF5E7E');
    chG.addColorStop(0.45, '#B81D42');
    chG.addColorStop(1, '#36102B');
    ctx.fillStyle = chG;
    ctx.beginPath();
    ctx.ellipse(0, 4, 28, 33, 0, 0, Math.PI * 2);
    ctx.fill();
    // Brass shoulder pauldrons
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.ellipse(-22, -6, 10, 14, -0.35, 0, Math.PI * 2);
    ctx.ellipse(22, -6, 10, 14, 0.35, 0, Math.PI * 2);
    ctx.fill();

    // 4. Glass-Domed Clockwork Chest Reactor with 2 Counter-Rotating Gears!
    ctx.fillStyle = '#18102E';
    ctx.beginPath(); ctx.arc(2, 12, 15.5, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(-3, 12); ctx.rotate(t * 4.5);
    ctx.fillStyle = '#FFC857';
    for (let g = 0; g < 6; g++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-2.2, -9.5, 4.4, 19); }
    ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(9, 14); ctx.rotate(-t * 6.5);
    ctx.fillStyle = '#00F5D4';
    for (let g = 0; g < 6; g++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-1.8, -7, 3.6, 14); }
    ctx.beginPath(); ctx.arc(0, 0, 4.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Curved glass reflection over chest reactor
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath(); ctx.ellipse(-3, 6, 7, 3.5, -0.5, 0, Math.PI * 2); ctx.fill();

    // 5. Swept Brass Inquisitor Crest Helm + Targeting Monocle + Armored Beak
    ctx.fillStyle = '#E09A22';
    ctx.beginPath();
    ctx.arc(0, -18, 22, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.moveTo(-14, -34); ctx.quadraticCurveTo(0, -52, 18, -32); ctx.lineTo(6, -24); ctx.closePath();
    ctx.fill();
    // Targeting crimson monocle lens
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.arc(10, -11, 8.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FF2A5F';
    ctx.beginPath(); ctx.arc(10, -11, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.arc(11.5, -12.5, 2.2, 0, Math.PI * 2); ctx.fill();
    // Armored bronze eagle beak
    ctx.fillStyle = '#FFD166';
    ctx.beginPath();
    ctx.moveTo(20, -10); ctx.quadraticCurveTo(34, -8, 39, 1); ctx.lineTo(20, 4); ctx.closePath();
    ctx.fill();

  // ==========================================================================
  // BOSS 3: BARON VOLT-WRAITH — CULT LIEUTENANT III · THE DYNAMO PHANTOM
  // ==========================================================================
  } else if (boss.id === 'voltwraith') {
    // 1. Floating Spectral Plasma Coat-Tails (fading electric wraith wisps!)
    const wisp = Math.sin(t * 7) * 5;
    const wG = ctx.createLinearGradient(0, 14, 0, 52);
    wG.addColorStop(0, '#1D2D5E');
    wG.addColorStop(0.65, 'rgba(0, 245, 212, 0.55)');
    wG.addColorStop(1, 'rgba(0, 245, 212, 0)');
    ctx.fillStyle = wG;
    ctx.beginPath();
    ctx.moveTo(-24, 14);
    ctx.quadraticCurveTo(-28, 38, -16 + wisp, 52);
    ctx.lineTo(-4, 38);
    ctx.lineTo(4 - wisp, 54);
    ctx.lineTo(14, 38);
    ctx.quadraticCurveTo(26, 36, 24, 14);
    ctx.closePath();
    ctx.fill();

    // 2. Twin Ribbed Copper Shoulder Tesla Towers + Live Crackling Arcs!
    for (const dx of [-31, 31]) {
      ctx.fillStyle = '#A84B20';
      ctx.beginPath(); ctx.roundRect(dx - 8, -18, 16, 28, 5); ctx.fill();
      ctx.fillStyle = '#FF9F5A';
      for (let r = 0; r < 3; r++) ctx.fillRect(dx - 10, -14 + r * 7, 20, 3);
      // Gleaming cyan torus sphere
      ctx.fillStyle = '#00F5D4';
      ctx.beginPath(); ctx.arc(dx, -24, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(dx - 2.5, -26.5, 3, 0, Math.PI * 2); ctx.fill();
    }

    // Live crackling cyan lightning jumping from shoulder coils to top hat spire!
    ctx.strokeStyle = '#7CF7FF';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-31, -24);
    ctx.lineTo(-16, -44 + Math.sin(t * 36) * 5);
    ctx.lineTo(0, -64);
    ctx.lineTo(16, -44 + Math.cos(t * 34) * 5);
    ctx.lineTo(31, -24);
    ctx.stroke();

    // 3. Riveted Cast-Iron & Copper Boiler Breastplate + 3 Glowing Vacuum Tubes!
    const boG = ctx.createLinearGradient(-24, -18, 26, 28);
    boG.addColorStop(0, '#3D5A99');
    boG.addColorStop(0.55, '#1D2B54');
    boG.addColorStop(1, '#0E1633');
    ctx.fillStyle = boG;
    ctx.beginPath(); ctx.ellipse(0, 4, 26, 30, 0, 0, Math.PI * 2); ctx.fill();

    // 3 Glowing Cyan Vacuum-Tube Filament Ribs on chest
    for (const tx of [-9, 0, 9]) {
      ctx.fillStyle = '#09122B';
      ctx.beginPath(); ctx.roundRect(tx - 3.2, 2, 6.4, 20, 3.2); ctx.fill();
      ctx.fillStyle = '#00F5D4';
      ctx.beginPath(); ctx.roundRect(tx - 1.8, 4, 3.6, 16, 1.8); ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(tx - 0.8, 6, 1.6, 10);
    }

    // 4. Steampunk Victorian Stovepipe Top Hat + Copper Lightning Rod
    ctx.fillStyle = '#121029';
    ctx.beginPath();
    ctx.roundRect(-25, -26, 50, 7, 3.5);
    ctx.roundRect(-17, -56, 34, 32, [6, 6, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#FF8F4A';
    ctx.fillRect(-17, -33, 34, 5);
    // Lightning rod spire
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-2, -66, 4, 12);
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.arc(0, -67, 5.5, 0, Math.PI * 2); ctx.fill();

    // 5. Glowing Dual-Lens Cyan Brass Goggles + Copper Mechanical Beak
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.arc(8, -12, 8.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.arc(8, -12, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(6.5, -13.5, 2.2, 0, Math.PI * 2); ctx.fill();
    // Angry copper brow plate
    ctx.fillStyle = '#D97736';
    ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(17, -15); ctx.lineTo(15, -21); ctx.closePath(); ctx.fill();
    // Mechanical beak
    ctx.fillStyle = '#FF9F5A';
    ctx.beginPath(); ctx.moveTo(20, -9); ctx.lineTo(36, -1); ctx.lineTo(20, 6); ctx.closePath(); ctx.fill();

  // ==========================================================================
  // NEW BOSS: MAMMOTH-TUSK HARVESTER (10,000 BCE · NEOLITHIC)
  // ==========================================================================
  } else if (boss.id === 'mammoth') {
    // Frost aura icicles hovering beneath
    ctx.fillStyle = 'rgba(184, 246, 255, 0.42)';
    for (let ic = -2; ic <= 2; ic++) {
      ctx.beginPath();
      ctx.moveTo(ic * 12 - 5, 28); ctx.lineTo(ic * 12, 46 + Math.sin(t * 6 + ic) * 4); ctx.lineTo(ic * 12 + 5, 28); ctx.closePath();
      ctx.fill();
    }
    // Shaggy frost-armored mammoth-hide cloak
    const mG = ctx.createLinearGradient(-28, -24, 28, 34);
    mG.addColorStop(0, '#6290C8');
    mG.addColorStop(0.55, '#2A4C7D');
    mG.addColorStop(1, '#142447');
    ctx.fillStyle = mG;
    ctx.beginPath(); ctx.ellipse(0, 4, 30, 34, 0, 0, Math.PI * 2); ctx.fill();
    // Glowing cyan glacier frost-core on chest
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(11, 12); ctx.lineTo(0, 26); ctx.lineTo(-11, 12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(5, 12); ctx.lineTo(0, 21); ctx.lineTo(-5, 12); ctx.closePath(); ctx.fill();
    // Sweeping Twin Curved Ivory Mammoth Tusks!
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.moveTo(14, -4); ctx.quadraticCurveTo(38, -2, 42, -26); ctx.quadraticCurveTo(32, -8, 16, 4); ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    // Woolly crest helm + icy cyan eyes + bone beak
    ctx.fillStyle = '#90E0EF';
    ctx.beginPath(); ctx.ellipse(0, -24, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.ellipse(9, -12, 6, 3.6, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(34, -2); ctx.lineTo(20, 4); ctx.closePath(); ctx.fill();

  // ==========================================================================
  // NEW BOSS: CENTURION CHRONO-REX (50 BCE · IMPERIAL ROME)
  // ==========================================================================
  } else if (boss.id === 'centurion') {
    // Flowing Imperial Crimson Cape
    ctx.fillStyle = '#9E1432';
    ctx.beginPath();
    ctx.moveTo(-18, -10); ctx.quadraticCurveTo(-48, 12 + Math.sin(t * 6) * 5, -36, 42);
    ctx.lineTo(14, 34); ctx.lineTo(14, -10); ctx.closePath(); ctx.fill();
    // Gleaming Bronze Segmental Roman Breastplate
    const rG = ctx.createLinearGradient(-24, -20, 24, 34);
    rG.addColorStop(0, '#FFD166'); rG.addColorStop(0.5, '#C97B22'); rG.addColorStop(1, '#6E3912');
    ctx.fillStyle = rG;
    ctx.beginPath(); ctx.ellipse(0, 6, 26, 31, 0, 0, Math.PI * 2); ctx.fill();
    // Roman armor bands + violet hourglass emblem
    ctx.fillStyle = '#7A3E14';
    ctx.fillRect(-22, 6, 44, 3.5); ctx.fillRect(-20, 15, 40, 3.5);
    ctx.fillStyle = '#9B5CFF';
    ctx.beginPath(); ctx.arc(2, 10, 7, 0, Math.PI * 2); ctx.fill();
    // Iconic Tall Crimson Roman Galea Plume Crest!
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath();
    ctx.arc(0, -24, 24, Math.PI * 1.05, Math.PI * 1.95);
    ctx.lineTo(14, -20); ctx.lineTo(-14, -20); ctx.closePath(); ctx.fill();
    // Bronze helmet dome + scowling eye + curved beak
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.arc(0, -16, 20, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#180B2E';
    ctx.fillRect(-14, -18, 32, 10);
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath(); ctx.arc(10, -13, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(36, -2); ctx.lineTo(20, 4); ctx.closePath(); ctx.fill();
    // Floating Glowing Violet Chrono-Gladius Sword!
    ctx.save();
    ctx.translate(34, -4 + Math.sin(t * 5) * 4);
    ctx.rotate(0.25);
    ctx.fillStyle = '#E0AAFF';
    ctx.beginPath(); ctx.moveTo(-3, 8); ctx.lineTo(0, -32); ctx.lineTo(3, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-9, 8, 18, 4.5);
    ctx.restore();

  // ==========================================================================
  // NEW BOSS: PLAGUE-ALCHEMIST CORVUS (1250 CE · MEDIEVAL CITADEL)
  // ==========================================================================
  } else if (boss.id === 'corvus') {
    // Hooded Emerald & Obsidian Alchemist Robe
    const pG = ctx.createLinearGradient(0, -28, 0, 44);
    pG.addColorStop(0, '#1B4332'); pG.addColorStop(0.55, '#0F2928'); pG.addColorStop(1, '#1A0B2E');
    ctx.fillStyle = pG;
    ctx.beginPath();
    ctx.moveTo(-24, -18); ctx.quadraticCurveTo(-34, 18, -28, 42);
    ctx.quadraticCurveTo(0, 34, 28, 42); ctx.quadraticCurveTo(32, 18, 22, -18); ctx.closePath();
    ctx.fill();
    // Pointed Medieval Hood
    ctx.fillStyle = '#2D6A4F';
    ctx.beginPath();
    ctx.moveTo(-26, -12); ctx.quadraticCurveTo(-20, -44, 2, -46);
    ctx.quadraticCurveTo(22, -38, 24, -12); ctx.closePath(); ctx.fill();
    // Iconic Long Ivory Venetian Plague-Doctor Mask Beak!
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.ellipse(4, -14, 16, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, -20); ctx.quadraticCurveTo(34, -16, 44, 4);
    ctx.quadraticCurveTo(28, 4, 14, -4); ctx.closePath(); ctx.fill();
    // Glowing Violet Alchemist Glass Goggle Eye
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.arc(10, -15, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#C77DFF';
    ctx.beginPath(); ctx.arc(10, -15, 4.8, 0, Math.PI * 2); ctx.fill();
    // 3 Orbiting Glowing Alchemy Hourglass Vials!
    for (let v = 0; v < 3; v++) {
      const a = t * 2.8 + v * (Math.PI * 2 / 3);
      const vx = Math.cos(a) * 38;
      const vy = 8 + Math.sin(a) * 11;
      ctx.fillStyle = v % 2 === 0 ? '#00F5D4' : '#C77DFF';
      ctx.beginPath(); ctx.arc(vx, vy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath(); ctx.arc(vx - 1.5, vy - 2, 2.2, 0, Math.PI * 2); ctx.fill();
    }

  // ==========================================================================
  // NEW BOSS: GENERAL FALLOUT-KITE (1945 CE · ATOMIC HORIZON)
  // ==========================================================================
  } else if (boss.id === 'fallout') {
    // Swept Crimson Delta-Jet Wings with Jet Afterburners!
    for (const side of [-1, 1]) {
      ctx.save(); ctx.scale(side, 1);
      ctx.fillStyle = '#33415C';
      ctx.beginPath(); ctx.moveTo(14, -8); ctx.lineTo(64, 12); ctx.lineTo(44, 24); ctx.lineTo(14, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FF4D6D';
      ctx.beginPath(); ctx.moveTo(18, -4); ctx.lineTo(54, 12); ctx.lineTo(44, 16); ctx.closePath(); ctx.fill();
      // Twin neon-green jet plumes
      ctx.fillStyle = 'rgba(163, 255, 107, 0.72)';
      ctx.beginPath(); ctx.ellipse(26, 28 + Math.sin(t * 24) * 3, 5, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    // Brushed Steel Military Flight-Suit Chassis
    const fG = ctx.createLinearGradient(-24, -22, 24, 30);
    fG.addColorStop(0, '#64748B'); fG.addColorStop(0.55, '#334155'); fG.addColorStop(1, '#1E293B');
    ctx.fillStyle = fG;
    ctx.beginPath(); ctx.ellipse(0, 4, 26, 30, 0, 0, Math.PI * 2); ctx.fill();
    // Glowing Neon-Green Fission Core Reactor + Hazard Stripes
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.arc(2, 12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#A3FF6B';
    ctx.beginPath(); ctx.arc(2, 12, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.arc(2, 12, 3.8, 0, Math.PI * 2); ctx.fill();
    // Aviator Flight Helmet + Glowing Hazard-Yellow Visor
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(0, -16, 20, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.roundRect(-2, -20, 22, 11, 5); ctx.fill();
    ctx.fillStyle = '#FF4D6D';
    ctx.beginPath(); ctx.moveTo(20, -10); ctx.lineTo(36, -3); ctx.lineTo(20, 4); ctx.closePath(); ctx.fill();

  // ==========================================================================
  // NEW BOSS: ORBITAL ECLIPSE-OWL (1969 CE · LUNAR ORBIT)
  // ==========================================================================
  } else if (boss.id === 'eclipse') {
    // Shimmering Golden Solar-Sail Wings!
    const sBeat = Math.sin(t * 5) * 0.14;
    for (const side of [-1, 1]) {
      ctx.save(); ctx.scale(side, 1); ctx.rotate(sBeat);
      ctx.fillStyle = '#E09F24';
      ctx.beginPath(); ctx.moveTo(18, -12); ctx.lineTo(66, -24); ctx.lineTo(58, 16); ctx.lineTo(18, 14); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath(); ctx.moveTo(22, -8); ctx.lineTo(60, -18); ctx.lineTo(54, 8); ctx.lineTo(22, 8); ctx.closePath(); ctx.fill();
      // Solar panel grid lines
      ctx.strokeStyle = 'rgba(20, 30, 70, 0.35)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(38, -14); ctx.lineTo(35, 11); ctx.moveTo(50, -17); ctx.lineTo(47, 10); ctx.stroke();
      ctx.restore();
    }
    // Lunar-Silver Astronaut Owl Suit
    const eG = ctx.createLinearGradient(-26, -24, 26, 32);
    eG.addColorStop(0, '#EDF2F4'); eG.addColorStop(0.55, '#8D99AE'); eG.addColorStop(1, '#2B2D42');
    ctx.fillStyle = eG;
    ctx.beginPath(); ctx.ellipse(0, 4, 27, 32, 0, 0, Math.PI * 2); ctx.fill();
    // Crescent Eclipse Helmet Dome with Golden Corona!
    ctx.fillStyle = '#090D24';
    ctx.beginPath(); ctx.arc(2, -14, 19, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFC857'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(2, -14, 19, -Math.PI * 0.65, Math.PI * 0.65); ctx.stroke();
    // Glowing cyan owl visor eyes inside dome
    ctx.fillStyle = '#7CF7FF';
    ctx.beginPath(); ctx.arc(-4, -14, 4.2, 0, Math.PI * 2); ctx.arc(10, -14, 4.2, 0, Math.PI * 2); ctx.fill();
    // Orbiting mini-moon ring around waist
    ctx.strokeStyle = 'rgba(124, 247, 255, 0.72)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 12, 36, 9, -0.15, 0, Math.PI * 2); ctx.stroke();

  // ==========================================================================
  // NEW BOSS: NULL-POINTER SERAPH (2035 CE · HYPERMODERN NEURAL GRID)
  // ==========================================================================
  } else if (boss.id === 'nullpointer') {
    // Floating Fractal Glitch Wing-Shards (neon magenta & cyan!)
    for (const side of [-1, 1]) {
      for (let sh = 0; sh < 3; sh++) {
        const jx = Math.sin(t * 14 + sh) * 2.5;
        ctx.fillStyle = sh % 2 === 0 ? '#FF5E7E' : '#00F5D4';
        ctx.beginPath();
        ctx.roundRect(side * (26 + sh * 14) - 6 + jx, -22 + sh * 14, 12, 22, 3);
        ctx.fill();
      }
    }
    // Geometric Holographic Diamond-Seraph Core
    const nG = ctx.createLinearGradient(0, -34, 0, 38);
    nG.addColorStop(0, '#FF5E7E'); nG.addColorStop(0.5, '#7C4DFF'); nG.addColorStop(1, '#00F5D4');
    ctx.fillStyle = nG;
    ctx.beginPath();
    ctx.moveTo(0, -36); ctx.lineTo(28, 0); ctx.lineTo(0, 40); ctx.lineTo(-28, 0); ctx.closePath();
    ctx.fill();
    // Dark CRT visor face + twin glowing cyan-pink matrix eyes
    ctx.fillStyle = '#09041C';
    ctx.beginPath(); ctx.roundRect(-16, -16, 34, 16, 6); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(-10, -11, 8, 6);
    ctx.fillStyle = '#FF5E7E';
    ctx.fillRect(6, -11, 8, 6);
    // Spinning binary halo above head
    ctx.strokeStyle = '#00F5D4'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, -44 + Math.sin(t * 5) * 3, 22, 6, 0, 0, Math.PI * 2); ctx.stroke();

  // ==========================================================================
  // FINAL BOSS: LORD TEMPORIS — SOVEREIGN OF THE STOLEN HOUR
  // ==========================================================================
  } else {
    // 1. Massive Rotating Golden Astrolabe Clock-Face Halo behind Temporis!
    ctx.save();
    ctx.rotate(-t * 0.35);
    ctx.strokeStyle = 'rgba(255, 200, 87, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.32)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 58, 0, Math.PI * 2); ctx.stroke();
    // 12 Golden Hour Ticks
    ctx.fillStyle = 'rgba(255, 224, 102, 0.65)';
    for (let h = 0; h < 12; h++) {
      ctx.rotate(Math.PI / 6);
      ctx.fillRect(-1.5, -68, 3, 9);
    }
    ctx.restore();

    // 2. Six Layered Seraphic Cosmic Time-Wings (3 glowing pairs!)
    const wingPulse = Math.sin(t * 6) * 0.12;
    for (let w = 0; w < 3; w++) {
      const baseAng = -0.62 + w * 0.48;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        ctx.rotate(baseAng + wingPulse * (w === 1 ? 1.2 : 0.8));
        const wLen = w === 1 ? 66 : 54;
        // Deep violet outer pinion
        ctx.fillStyle = w === 1 ? '#FF8F4A' : '#5B2CC9';
        ctx.beginPath();
        ctx.moveTo(14, 0);
        ctx.quadraticCurveTo(wLen * 0.6, -15, wLen, -2);
        ctx.quadraticCurveTo(wLen * 0.55, 12, 14, 6);
        ctx.closePath();
        ctx.fill();
        // Luminous gold/cyan inner feather sheen
        ctx.fillStyle = w === 1 ? '#FFE066' : '#00F5D4';
        ctx.beginPath();
        ctx.moveTo(18, 0);
        ctx.quadraticCurveTo(wLen * 0.55, -8, wLen - 6, -2);
        ctx.quadraticCurveTo(wLen * 0.5, 5, 18, 3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    // 3. Starfield-Filled Sovereign Void Cloak (clipped starlight cosmos inside!)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-26, -14);
    ctx.quadraticCurveTo(-38, 22, -26, 48);
    ctx.quadraticCurveTo(0, 38, 26, 48);
    ctx.quadraticCurveTo(38, 22, 26, -14);
    ctx.closePath();
    const cloakG = ctx.createLinearGradient(0, -18, 0, 48);
    cloakG.addColorStop(0, '#2E1065');
    cloakG.addColorStop(0.55, '#12062E');
    cloakG.addColorStop(1, '#070317');
    ctx.fillStyle = cloakG;
    ctx.fill();
    ctx.clip();
    // Twinkling stars drifting inside Temporis's void cloak
    ctx.fillStyle = '#FFF7DC';
    for (let st = 0; st < 14; st++) {
      const stx = ((st * 19) % 52) - 26;
      const sty = ((st * 23 - t * 14) % 62 + 62) % 62 - 14;
      ctx.beginPath(); ctx.arc(stx, sty, 1.3 + (st % 2) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Burnished Gold High Sovereign Collar & Chest Hourglass Core
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(-26, -14); ctx.lineTo(-18, 6); ctx.lineTo(0, 14); ctx.lineTo(18, 6); ctx.lineTo(26, -14);
    ctx.lineTo(16, -2); ctx.lineTo(0, 4); ctx.lineTo(-16, -2); ctx.closePath();
    ctx.fill();

    // 4. Giant Shattered Floating Golden Hourglass Crown (sand flowing UPWARD!)
    ctx.save();
    ctx.translate(0, -56 + Math.sin(t * 4) * 4);
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.roundRect(-18, -20, 36, 5.5, 2.8);
    ctx.roundRect(-18, 14.5, 36, 5.5, 2.8);
    ctx.fill();
    // Glowing cyan-gold shattered glass bulbs
    const hg = ctx.createLinearGradient(0, -15, 0, 15);
    hg.addColorStop(0, '#00F5D4');
    hg.addColorStop(0.5, '#FFF7DC');
    hg.addColorStop(1, '#FFC857');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-13, -14); ctx.lineTo(13, -14); ctx.lineTo(0, 0); ctx.lineTo(13, 14); ctx.lineTo(-13, 14); ctx.lineTo(0, 0); ctx.closePath();
    ctx.fill();
    // Orbiting fractured gold halo shards
    for (let sh = 0; sh < 4; sh++) {
      const a = t * 3 + sh * (Math.PI / 2);
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 26, Math.sin(a) * 7, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 5. Ornate Winged-Brow Golden Owl-God Mask & Blazing Crimson-Gold Eyes
    ctx.fillStyle = '#E09A22';
    ctx.beginPath();
    ctx.ellipse(2, -14, 23, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    ctx.beginPath();
    ctx.moveTo(-22, -22); ctx.lineTo(-8, -32); ctx.lineTo(2, -22); ctx.lineTo(12, -32); ctx.lineTo(26, -22);
    ctx.lineTo(18, -10); ctx.lineTo(-14, -10); ctx.closePath();
    ctx.fill();
    // Deep void eye visor
    ctx.fillStyle = '#0C0524';
    ctx.beginPath(); ctx.ellipse(4, -14, 17, 9.5, 0, 0, Math.PI * 2); ctx.fill();
    // Blazing crimson-gold eyes
    for (const ex of [-3, 12]) {
      ctx.fillStyle = '#FF2A5F';
      ctx.beginPath(); ctx.ellipse(ex, -14, 5.2, 3.2, ex < 0 ? 0.25 : -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath(); ctx.arc(ex + 0.5, -14.5, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    // Sovereign curved golden beak
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(4, -8); ctx.lineTo(14, -2); ctx.lineTo(4, 5); ctx.lineTo(-2, -2); ctx.closePath();
    ctx.fill();

    // 6. Twin Floating Golden Chrono-Scythes with Plasma-Cyan Crescent Blades!
    for (const side of [-1, 1]) {
      const bob = Math.sin(t * 4.2 + side) * 5;
      ctx.save();
      ctx.translate(side * 44, 6 + bob);
      ctx.scale(side, 1);
      ctx.strokeStyle = '#00F5D4';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, 22, -Math.PI * 0.72, Math.PI * 0.58); ctx.stroke();
      ctx.strokeStyle = '#FFF7DC';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, 0, 22, -Math.PI * 0.72, Math.PI * 0.58); ctx.stroke();
      ctx.restore();
    }
  }

  // Stunned spinning stars around Boss's head when vulnerable!
  if (boss.stunTimer > 0) {
    ctx.fillStyle = '#FFE066';
    for (let s = 0; s < 3; s++) {
      const a = t * 7 + s * (Math.PI * 2 / 3);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 28, -50 + Math.sin(a) * 8, 4.8, 0, Math.PI * 2);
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

export function drawBouncePad(ctx, bp, camX, t, W) {
  const sx = bp.x - camX;
  if (sx < -60 || sx > W + 60) return;
  const sy = bp.y;
  const pulse = Math.sin(t * 7) * 2.5;
  ctx.save();
  // Glowing upward launch aura
  const g = ctx.createLinearGradient(sx, sy - 6, sx, sy - 38);
  g.addColorStop(0, `${bp.color || '#00F5D4'}66`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(sx - 20, sy - 38, 40, 32);

  // Base housing + springy glowing pad cap
  ctx.fillStyle = '#1B284F';
  ctx.beginPath(); ctx.roundRect(sx - 24, sy - 8, 48, 8, [4, 4, 0, 0]); ctx.fill();
  ctx.fillStyle = bp.color || '#00F5D4';
  ctx.beginPath(); ctx.roundRect(sx - 20, sy - 13 - pulse * 0.4, 40, 6, 3); ctx.fill();
  // Upward chevrons
  ctx.strokeStyle = '#FFF7DC';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(sx - 7, sy - 20 - pulse); ctx.lineTo(sx, sy - 26 - pulse); ctx.lineTo(sx + 7, sy - 20 - pulse);
  ctx.stroke();
  ctx.restore();
}

export function drawProjectile(ctx, pr, camX, W, t = 0) {
  const sx = pr.x - camX;
  if (sx < -60 || sx > W + 60) return;
  ctx.save();
  ctx.translate(sx, pr.y);
  const shape = pr.shape || 'orb';
  const ang = Math.atan2(pr.vy || 0, pr.vx || 1);

  if (shape === 'shockwave') {
    // Tall jagged Glacier Frost / Sand Shockwave racing along the ground!
    const dir = (pr.vx || 1) >= 0 ? 1 : -1;
    ctx.scale(dir, 1);
    ctx.fillStyle = pr.color || '#7CF7FF';
    ctx.beginPath();
    ctx.moveTo(-18, 12); ctx.lineTo(-6, -18); ctx.lineTo(4, -6); ctx.lineTo(14, -22); ctx.lineTo(22, 12);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath();
    ctx.moveTo(-8, 12); ctx.lineTo(0, -10); ctx.lineTo(10, -14); ctx.lineTo(14, 12);
    ctx.closePath(); ctx.fill();
  } else if (shape === 'icicle') {
    // Sharp falling cyan Ice Spear / Cosmic Shard
    ctx.rotate(ang - Math.PI / 2);
    ctx.fillStyle = pr.color || '#7CF7FF';
    ctx.beginPath(); ctx.moveTo(-7, -14); ctx.lineTo(7, -14); ctx.lineTo(0, 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.moveTo(-3, -12); ctx.lineTo(1, -12); ctx.lineTo(0, 12); ctx.closePath(); ctx.fill();
  } else if (shape === 'boomerang') {
    // Spinning Golden Egyptian Khopesh Boomerang!
    ctx.rotate(t * 14);
    ctx.strokeStyle = '#FFC857'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 14, -0.4, Math.PI * 0.95); ctx.stroke();
    ctx.strokeStyle = '#FFF7DC'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 14, -0.2, Math.PI * 0.7); ctx.stroke();
  } else if (shape === 'javelin') {
    // Fast horizontal Roman Bronze & Violet Pilum Spear!
    ctx.rotate(ang);
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-20, -2, 30, 4);
    ctx.fillStyle = '#E0AAFF';
    ctx.beginPath(); ctx.moveTo(8, -6); ctx.lineTo(22, 0); ctx.lineTo(8, 6); ctx.closePath(); ctx.fill();
  } else if (shape === 'vial') {
    // Arcing bubbling Emerald-Violet Alchemy Flask!
    ctx.rotate(t * 7);
    ctx.fillStyle = '#C77DFF';
    ctx.beginPath(); ctx.arc(0, 2, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.arc(0, 4, 6.5, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.fillRect(-3.5, -12, 7, 6);
  } else if (shape === 'sawgear') {
    // Bouncing Toothed Brass Saw-Gear!
    ctx.rotate(t * 12);
    ctx.fillStyle = '#FFC857';
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-3, -15, 6, 30);
    }
    ctx.fillStyle = '#FF4D6D';
    ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#18102E';
    ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (shape === 'lightning') {
    // Jagged crackling Cyan Tesla Bolt!
    ctx.rotate(ang);
    ctx.strokeStyle = '#00F5D4'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(-5, -7); ctx.lineTo(5, 7); ctx.lineTo(16, 0); ctx.stroke();
    ctx.strokeStyle = '#FFF7DC'; ctx.lineWidth = 2; ctx.stroke();
  } else if (shape === 'missile') {
    // Sleek Homing Crimson-Steel Rocket Missile with exhaust!
    ctx.rotate(ang);
    ctx.fillStyle = '#A3FF6B';
    ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-26, 0); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E2ECE9';
    ctx.beginPath(); ctx.roundRect(-14, -5.5, 22, 11, 4); ctx.fill();
    ctx.fillStyle = '#FF4D6D';
    ctx.beginPath(); ctx.moveTo(6, -5.5); ctx.lineTo(17, 0); ctx.lineTo(6, 5.5); ctx.closePath(); ctx.fill();
  } else if (shape === 'crescent') {
    // Sweeping Golden Solar Crescent Blade!
    ctx.rotate(ang);
    ctx.fillStyle = pr.color || '#FFC857';
    ctx.beginPath(); ctx.arc(0, 0, 16, -Math.PI * 0.55, Math.PI * 0.55);
    ctx.quadraticCurveTo(4, 0, 0, -15); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FFF7DC'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 15, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
  } else if (shape === 'laser_bar') {
    // Neon Magenta-Cyan Glitch Data-Beam!
    ctx.rotate(ang);
    ctx.fillStyle = '#FF5E7E';
    ctx.beginPath(); ctx.roundRect(-20, -5, 40, 10, 5); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.roundRect(-16, -2, 32, 4, 2); ctx.fill();
  } else if (shape === 'scythe') {
    // Giant Spinning Golden-Cyan Chrono-Scythe!
    ctx.rotate(t * 15);
    ctx.strokeStyle = '#00F5D4'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, 17, -Math.PI * 0.7, Math.PI * 0.65); ctx.stroke();
    ctx.strokeStyle = '#FFC857'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, 0, 17, -Math.PI * 0.6, Math.PI * 0.55); ctx.stroke();
  } else {
    // Player Chrono-Pulse / Default glowing orb
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, pr.r * 2.4);
    g.addColorStop(0, '#FFF7DC');
    g.addColorStop(0.45, pr.color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, pr.r * 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    ctx.beginPath(); ctx.arc(0, 0, pr.r * 0.65, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

// ============================================================================
// SUMMONED CULT MINIONS (7 BESPOKE TYPES) & HEALING HEART DROPS
// ============================================================================
export function drawMinionEntity(ctx, m, camX, t, W) {
  const sx = m.x - camX;
  const sy = m.y;
  if (sx < -60 || sx > W + 60) return;

  ctx.save();
  ctx.translate(sx, sy);
  const f = m.vx >= 0 ? 1 : -1;
  ctx.scale(f, 1);

  const flap = Math.sin(t * 18 + m.phase) * 7;

  if (m.type === 'crow' || m.type === 'acolyte') {
    // Hooded Violet-Gold Cult Chrono-Crow / Hourglass Acolyte!
    ctx.fillStyle = m.type === 'acolyte' ? '#FFC857' : '#9B5CFF';
    ctx.beginPath();
    ctx.moveTo(-4, 0); ctx.quadraticCurveTo(-18, -14 - flap, -26, -2 - flap); ctx.lineTo(-10, 8); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#1C0D38';
    ctx.beginPath(); ctx.ellipse(0, 0, 14, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = m.type === 'acolyte' ? '#00F5D4' : '#FF3D68';
    ctx.beginPath(); ctx.arc(6, -3, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.moveTo(12, -3); ctx.lineTo(22, 1); ctx.lineTo(12, 4); ctx.closePath(); ctx.fill();
  } else if (m.type === 'windup') {
    // Brass Windup Finch with spinning back key!
    ctx.fillStyle = '#FFC857';
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D93654';
    ctx.beginPath(); ctx.ellipse(-2, -2, 8, 5, flap * 0.05, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath(); ctx.arc(6, -3, 3, 0, Math.PI * 2); ctx.fill();
    // Windup key on tail
    ctx.strokeStyle = '#FFF7DC'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(-16, -2, 4.5, 0, Math.PI * 2); ctx.stroke();
  } else if (m.type === 'arcspark' || m.type === 'isotope') {
    // Crackling Arc-Spark / Neon Isotope Drone
    const col = m.type === 'isotope' ? '#A3FF6B' : '#00F5D4';
    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 20);
    g.addColorStop(0, '#FFF7DC'); g.addColorStop(0.5, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFC857'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 6, t * 5, 0, Math.PI * 2); ctx.stroke();
  } else if (m.type === 'satellite') {
    // Eclipse Cult Mini-Satellite with solar panels
    ctx.fillStyle = '#4DC7EB';
    ctx.fillRect(-20, -4, 40, 8);
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FF3D68';
    ctx.beginPath(); ctx.arc(3, 0, 3.6, 0, Math.PI * 2); ctx.fill();
  } else {
    // Glitch-Bit Pixel Wraith!
    ctx.fillStyle = '#FF5E7E';
    ctx.beginPath(); ctx.roundRect(-11, -11, 22, 22, 5); ctx.fill();
    ctx.fillStyle = '#00F5D4';
    ctx.fillRect(-6, -5, 5, 5); ctx.fillRect(3, -5, 5, 5);
  }
  ctx.restore();
}

export function drawHeartPickup(ctx, h, camX, t, W) {
  const sx = h.x - camX;
  if (sx < -40 || sx > W + 40) return;
  const sy = h.y + Math.sin(t * 6 + h.x) * 4;
  ctx.save();
  const g = ctx.createRadialGradient(sx, sy, 2, sx, sy, 20);
  g.addColorStop(0, 'rgba(255, 94, 126, 0.72)');
  g.addColorStop(1, 'rgba(255, 94, 126, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(sx, sy, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#FF4D79';
  ctx.beginPath();
  ctx.arc(sx - 4.5, sy - 2, 5.5, 0, Math.PI * 2);
  ctx.arc(sx + 4.5, sy - 2, 5.5, 0, Math.PI * 2);
  ctx.moveTo(sx - 9.5, sy); ctx.lineTo(sx, sy + 10); ctx.lineTo(sx + 9.5, sy);
  ctx.fill();
  ctx.fillStyle = '#FFF7DC';
  ctx.beginPath(); ctx.arc(sx - 5.5, sy - 3.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
