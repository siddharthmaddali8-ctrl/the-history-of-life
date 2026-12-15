// "Chrono-Bird: Odyssey Through Time" — Story-Driven Kurzgesagt Time-Travel Adventure
// Replaces the endless runner with a 6-chapter narrative platforming & exploration odyssey:
// - Animated Canvas cutscenes (Prologue crash-landing, Inter-era wormhole warps, Year 3026 Epilogue)
// - Ultra-detailed outlineless Kurzgesagt hero avatar (Chrono-Pip) with trailing physics scarf,
//   brass-and-cyan chrono-goggles, plasma jetpack, multi-feather articulated wings, tracking eyes & beak
// - 6 fully voiced/illustrated side characters with RPG dialogue boxes, portraits, lore choices & riddles
// - Handcrafted 2260px side-scrolling era dioramas, landmarks, shrines, hazards & mission trackers

import { CHRONO_CUTSCENES, CHRONO_CHAPTERS } from './chrono-quest-data.js?v=1';

const HIGH_SCORE_KEY = 'history_of_life_runner_best_v2';
const SAVE_STATE_KEY = 'history_of_life_chrono_save_v1';

function loadSaveState() {
  const fallback = {
    unlockedChapter: 0,
    currentChapter: 0,
    completedChapters: [],
    aetherGlide: false,
    seenIntro: false,
    score: 0
  };
  try {
    const raw = localStorage.getItem(SAVE_STATE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      unlockedChapter: Math.max(0, Math.min(CHRONO_CHAPTERS.length - 1, Number(parsed.unlockedChapter || 0))),
      currentChapter: Math.max(0, Math.min(CHRONO_CHAPTERS.length - 1, Number(parsed.currentChapter || 0))),
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      aetherGlide: Boolean(parsed.aetherGlide),
      seenIntro: Boolean(parsed.seenIntro),
      score: Math.max(0, Number(parsed.score || 0))
    };
  } catch {
    return fallback;
  }
}

function injectChronoStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-chrono-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-chrono-styles';
  style.textContent = `
    .kz-runner-modal {
      position: fixed;
      inset: 0;
      z-index: 1270;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      background: rgba(4, 8, 22, 0.9);
      backdrop-filter: blur(14px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-runner-modal[hidden] { display: none; }
    .kz-chrono-card {
      width: min(1020px, 100%);
      max-height: 96vh;
      overflow-y: auto;
      padding: 13px 18px 14px;
      border-radius: 24px;
      background: linear-gradient(160deg, #15103d 0%, #0a1633 58%, #060e22 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.22), 0 30px 85px rgba(0, 0, 0, 0.78);
    }
    .kz-chrono-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: nowrap;
    }
    .kz-chrono-title {
      margin: 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.28rem;
      color: #fff7dc;
    }
    .kz-chrono-sub {
      margin: 2px 0 0;
      font-size: 0.8rem;
      color: #b7ccf2;
    }
    .kz-chrono-close {
      border: 0;
      border-radius: 999px;
      padding: 6px 14px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.8rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.12);
      color: #fff7dc;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.15s ease;
    }
    .kz-chrono-close:hover {
      background: rgba(255, 94, 126, 0.35);
      transform: translateY(-1px);
    }
    .kz-chrono-chapters {
      display: flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
      margin-top: 8px;
      padding-bottom: 7px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.09);
    }
    .kz-chap-btn {
      border: 0;
      border-radius: 999px;
      padding: 5px 11px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.76rem;
      font-weight: 600;
      background: rgba(255, 255, 255, 0.07);
      color: #b7ccf2;
      cursor: pointer;
      transition: transform 0.16s ease, background 0.16s ease;
    }
    .kz-chap-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.16);
      transform: translateY(-1px);
    }
    .kz-chap-btn.is-active {
      background: linear-gradient(135deg, #ffc857, #ff8f4a);
      color: #160c36;
      font-weight: 700;
    }
    .kz-chap-btn.is-done:not(.is-active) {
      background: rgba(0, 245, 212, 0.16);
      color: #7cf7ff;
    }
    .kz-chap-btn:disabled {
      opacity: 0.36;
      cursor: not-allowed;
    }
    .kz-chrono-hud {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 9px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
    }
    .kz-runner-pills {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .kz-runner-pill {
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      font-size: 0.8rem;
      color: #fff6df;
      font-variant-numeric: tabular-nums;
    }
    .kz-runner-pill.is-mission {
      background: linear-gradient(135deg, rgba(77, 199, 235, 0.24), rgba(0, 245, 212, 0.18));
      color: #b8f6ff;
      box-shadow: inset 0 0 0 1px rgba(124, 247, 255, 0.28);
    }
    .kz-chrono-stage {
      position: relative;
      border-radius: 20px;
      overflow: hidden;
      background: #080f28;
      margin: 10px 0 10px;
      box-shadow: inset 0 0 0 1px rgba(255, 247, 220, 0.14), 0 18px 44px rgba(0, 0, 0, 0.55);
      user-select: none;
      touch-action: none;
    }
    .kz-chrono-canvas {
      display: block;
      width: 100%;
      height: auto;
    }
    /* RPG Dialogue Drawer */
    .kz-dlg-box {
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 14px;
      z-index: 8;
      display: flex;
      gap: 14px;
      align-items: stretch;
      padding: 13px 16px;
      border-radius: 18px;
      background: linear-gradient(155deg, rgba(11, 18, 48, 0.94), rgba(7, 11, 30, 0.96));
      backdrop-filter: blur(10px);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.25), 0 16px 38px rgba(0, 0, 0, 0.65);
    }
    .kz-dlg-box[hidden] { display: none; }
    .kz-dlg-portrait {
      width: 74px;
      height: 74px;
      border-radius: 16px;
      background: radial-gradient(circle at 35% 28%, rgba(77, 199, 235, 0.35), rgba(16, 24, 62, 0.9));
      flex-shrink: 0;
      box-shadow: inset 0 0 0 1.5px rgba(255, 247, 220, 0.22);
    }
    .kz-dlg-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 8px;
    }
    .kz-dlg-speaker {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.92rem;
      font-weight: 700;
      color: #ffc857;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .kz-dlg-role {
      font-size: 0.74rem;
      font-weight: 600;
      color: #7dd3fc;
    }
    .kz-dlg-text {
      margin: 0;
      font-size: 0.92rem;
      line-height: 1.42;
      color: #f4f8ff;
    }
    .kz-dlg-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      justify-content: flex-end;
    }
    .kz-dlg-btn {
      border: 0;
      border-radius: 999px;
      padding: 6px 14px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.8rem;
      font-weight: 700;
      background: linear-gradient(135deg, #ffc857, #ff8f4a);
      color: #160c36;
      cursor: pointer;
      transition: transform 0.14s ease, filter 0.14s ease;
    }
    .kz-dlg-btn:hover {
      transform: translateY(-1px);
      filter: brightness(1.07);
    }
    .kz-dlg-btn.is-secondary {
      background: rgba(255, 255, 255, 0.12);
      color: #e6f1ff;
    }
    /* Cutscene Controls Bar */
    .kz-cut-bar {
      position: absolute;
      left: 18px;
      right: 18px;
      bottom: 12px;
      z-index: 9;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      padding: 12px 16px;
      border-radius: 16px;
      background: rgba(7, 11, 29, 0.88);
      backdrop-filter: blur(8px);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.18);
    }
    .kz-cut-bar[hidden] { display: none; }
    .kz-cut-caption {
      flex: 1;
      min-width: 0;
    }
    .kz-cut-speaker {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #00f5d4;
      margin-bottom: 3px;
    }
    .kz-cut-text {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.38;
      color: #fff8e7;
    }
    /* Controls Footer + Touch Pad */
    .kz-chrono-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }
    .kz-touch-pad {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .kz-ctrl-btn {
      border: 0;
      border-radius: 12px;
      padding: 7px 13px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.82rem;
      font-weight: 700;
      background: rgba(255, 255, 255, 0.1);
      color: #fff7dc;
      cursor: pointer;
      user-select: none;
      touch-action: manipulation;
    }
    .kz-ctrl-btn:active, .kz-ctrl-btn.is-pressed {
      background: #4dc7eb;
      color: #081428;
    }
    .kz-ctrl-btn.is-action {
      background: linear-gradient(135deg, #00f5d4, #4dc7eb);
      color: #071529;
    }
    .kz-ctrl-btn.is-action[disabled] {
      opacity: 0.4;
      background: rgba(255, 255, 255, 0.08);
      color: #9bb3de;
    }
    .kz-runner-keys {
      font-size: 0.77rem;
      color: #9bb3de;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }
    .kz-runner-keys kbd {
      background: rgba(255, 255, 255, 0.11);
      padding: 2px 7px;
      border-radius: 6px;
      color: #fff6df;
      font-family: var(--font-display, 'Fredoka', sans-serif);
    }
    @media (max-width: 700px) {
      .kz-dlg-box { padding: 10px 12px; gap: 10px; left: 8px; right: 8px; bottom: 8px; }
      .kz-dlg-portrait { width: 56px; height: 56px; }
      .kz-dlg-text { font-size: 0.83rem; }
    }
  `;
  document.head.appendChild(style);
}

// ============================================================================
// DETAILED OUTLINELESS KURZGESAGT BIRD & SIDE-CHARACTER AVATAR RENDERER
// ============================================================================
function drawDetailedBird(ctx, opts) {
  const {
    x = 0,
    y = 0,
    scale = 1,
    facing = 1,
    t = 0,
    vx = 0,
    vy = 0,
    onGround = true,
    isHero = true,
    talking = false,
    jetting = false,
    gliding = false,
    hurtFlash = false,
    scarfNodes = null,
    colors = null,
    outfit = 'chrono'
  } = opts;

  if (hurtFlash && Math.floor(t * 18) % 2 === 0) return;

  const pal = isHero
    ? {
        body: '#32BAE8',
        bodyLit: '#6CE0FF',
        shadow: '#136D94',
        belly: '#FFF6DB',
        wing: '#1687AD',
        wingLit: '#48CAE4',
        wingTip: '#90E0EF',
        accent: '#FFC857'
      }
    : {
        body: colors?.body || '#4DC7EB',
        bodyLit: colors?.accent || '#7CF7FF',
        shadow: colors?.shadow || '#15617D',
        belly: colors?.belly || '#FFF6DB',
        wing: colors?.wing || '#1A7F9C',
        wingLit: colors?.body || '#4DC7EB',
        wingTip: colors?.belly || '#FFF7DC',
        accent: colors?.accent || '#FFC857'
      };

  // Draw physics scarf in world space BEFORE flipping if scarfNodes provided
  if (isHero && Array.isArray(scarfNodes) && scarfNodes.length > 1) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Shadow ribbon
    ctx.strokeStyle = '#B51F48';
    ctx.lineWidth = 8.5 * scale;
    ctx.beginPath();
    ctx.moveTo(scarfNodes[0].x, scarfNodes[0].y + 2);
    for (let i = 1; i < scarfNodes.length; i++) ctx.lineTo(scarfNodes[i].x, scarfNodes[i].y + 2);
    ctx.stroke();
    // Lit coral Kurzgesagt scarf
    ctx.strokeStyle = '#FF5E7E';
    ctx.lineWidth = 6.2 * scale;
    ctx.beginPath();
    ctx.moveTo(scarfNodes[0].x, scarfNodes[0].y);
    for (let i = 1; i < scarfNodes.length; i++) ctx.lineTo(scarfNodes[i].x, scarfNodes[i].y);
    ctx.stroke();
    // Golden tail tip on scarf
    const last = scarfNodes[scarfNodes.length - 1];
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(last.x, last.y, 3.2 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);

  const speedNorm = Math.min(1, Math.abs(vx) / 230);
  const walkPhase = t * 15;
  const breathe = Math.sin(t * 3.4) * 0.9;
  const tilt = isHero
    ? (onGround ? speedNorm * 0.08 : Math.max(-0.28, Math.min(0.28, vy * 0.00045)))
    : Math.sin(t * 2.1) * 0.03;
  ctx.rotate(tilt);

  // Future Commander Cape / Elder Leaf Cloak (back layer)
  if (outfit === 'future') {
    ctx.fillStyle = '#311B92';
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.quadraticCurveTo(-30, 8 + Math.sin(t * 3) * 3, -26, 23);
    ctx.lineTo(-4, 18);
    ctx.closePath();
    ctx.fill();
  }

  // Hero Chrono-Jetpack on back
  if (isHero) {
    ctx.save();
    ctx.translate(-15, -1);
    // Thruster flame when double-jumping or gliding
    if (jetting || gliding) {
      const fLen = jetting ? 22 + Math.sin(t * 45) * 5 : 14 + Math.sin(t * 35) * 3;
      const fg = ctx.createLinearGradient(0, 12, 0, 12 + fLen);
      fg.addColorStop(0, '#FFF7DC');
      fg.addColorStop(0.45, '#00F5D4');
      fg.addColorStop(1, 'rgba(0, 245, 212, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(-4.5, 11);
      ctx.lineTo(0, 12 + fLen);
      ctx.lineTo(4.5, 11);
      ctx.closePath();
      ctx.fill();
    }
    // Jetpack capsule casing (outlineless cel-shaded)
    ctx.fillStyle = '#18244D';
    ctx.beginPath();
    ctx.roundRect(-6, -10, 12, 21, 5);
    ctx.fill();
    ctx.fillStyle = '#2E4585';
    ctx.beginPath();
    ctx.roundRect(-6, -10, 5.5, 21, [5, 0, 0, 5]);
    ctx.fill();
    // Brass nozzle & top cap
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.roundRect(-4, 10, 8, 3.5, 1.5);
    ctx.roundRect(-3.5, -12, 7, 3, 1.5);
    ctx.fill();
    // Glowing Quantum Core window
    ctx.fillStyle = gliding ? '#FFC857' : '#00F5D4';
    ctx.beginPath();
    ctx.arc(0, 0, 3.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-1, -1, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 3-Feather Layered Tail Fan
  const tailWag = onGround ? Math.sin(walkPhase) * 0.12 * speedNorm : -0.18;
  ctx.save();
  ctx.translate(-15, 7);
  ctx.rotate(tailWag);
  const tailColors = [pal.shadow, pal.wing, pal.body];
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate(-0.32 + i * 0.24);
    ctx.fillStyle = tailColors[i];
    ctx.beginPath();
    ctx.ellipse(-8, 0, 9.5, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Articulated 2-Jointed Legs & 3-Toed Feet
  const strideA = onGround ? Math.sin(walkPhase) * 8 * speedNorm : -4;
  const strideB = onGround ? -Math.sin(walkPhase) * 8 * speedNorm : 3;
  const liftA = onGround ? Math.max(0, -Math.cos(walkPhase)) * 4 * speedNorm : 4;
  const liftB = onGround ? Math.max(0, Math.cos(walkPhase)) * 4 * speedNorm : 2;

  function drawLeg(hipX, footDX, footLift, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const footX = hipX + footDX;
    const footY = 26 - footLift;
    const kneeX = (hipX + footX) * 0.5 + 2.2;
    const kneeY = (14 + footY) * 0.5;
    ctx.beginPath();
    ctx.moveTo(hipX, 14);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(footX, footY);
    ctx.stroke();
    // Forward & back toes
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(footX - 3.5, footY);
    ctx.lineTo(footX + 5.5, footY);
    ctx.stroke();
  }
  drawLeg(-3, strideB, liftB, '#D98A26');
  drawLeg(4, strideA, liftA, '#FFC857');

  // Sculpted Plump Kurzgesagt Torso + Head Silhouette
  ctx.save();
  ctx.translate(0, breathe);

  // Base torso
  ctx.fillStyle = pal.body;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17.5, 20, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Deep crescent cel-shadow along back & underside
  ctx.fillStyle = pal.shadow;
  ctx.beginPath();
  ctx.ellipse(-4.5, 2.5, 14.5, 17.5, -0.1, Math.PI * 0.42, Math.PI * 1.48);
  ctx.fill();

  // Re-cut clean lit center
  ctx.fillStyle = pal.body;
  ctx.beginPath();
  ctx.ellipse(2, -1.5, 14.2, 16.8, -0.06, 0, Math.PI * 2);
  ctx.fill();

  // Warm sunlit cream belly patch
  ctx.fillStyle = pal.belly;
  ctx.beginPath();
  ctx.ellipse(6.5, 4.5, 9.5, 12, 0.14, 0, Math.PI * 2);
  ctx.fill();

  // Top-left solar highlight sheen on forehead/shoulder
  ctx.fillStyle = 'rgba(255, 250, 230, 0.28)';
  ctx.beginPath();
  ctx.ellipse(-2, -11, 8.5, 5.2, -0.35, 0, Math.PI * 2);
  ctx.fill();

  // Era Outfit Mid-Body Details (Toga, Smock, Waistcoat, Collar, Leaf Cloak)
  if (outfit === 'elder') {
    // Stitched fern-leaf shoulder mantle + bone necklace
    ctx.fillStyle = '#3A9D62';
    ctx.beginPath();
    ctx.ellipse(-2, 0, 15.5, 8.5, 0.15, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#FFF7DC';
    for (let b = -1; b <= 2; b++) {
      ctx.beginPath();
      ctx.arc(2 + b * 4.2, 1.5 + Math.abs(b) * 0.6, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (outfit === 'pharaoh') {
    // Golden Egyptian pectoral collar with lapis stripes
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.ellipse(2, 1, 14, 6.5, 0.08, 0.05, Math.PI - 0.05);
    ctx.fill();
    ctx.fillStyle = '#1D3587';
    ctx.beginPath();
    ctx.ellipse(2, 1, 11, 4.2, 0.08, 0.1, Math.PI - 0.1);
    ctx.fill();
  } else if (outfit === 'philosopher') {
    // Owl facial disc + draped white Greek toga sash
    ctx.fillStyle = 'rgba(255, 247, 220, 0.22)';
    ctx.beginPath();
    ctx.arc(7, -6, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F7F3FF';
    ctx.beginPath();
    ctx.moveTo(-12, 2);
    ctx.quadraticCurveTo(2, -1, 15, 11);
    ctx.lineTo(8, 18);
    ctx.quadraticCurveTo(-5, 16, -13, 9);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-10, 7, 21, 2.2);
  } else if (outfit === 'renaissance') {
    // Painter smock with cyan & gold paint splashes
    ctx.fillStyle = '#FFF3DC';
    ctx.beginPath();
    ctx.ellipse(4, 8, 11.5, 9.5, 0.1, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#00C4DE';
    ctx.beginPath();
    ctx.arc(6, 11, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(10, 9, 1.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfit === 'industrial') {
    // Copper Victorian waistcoat + brass buttons
    ctx.fillStyle = '#B85228';
    ctx.beginPath();
    ctx.ellipse(3, 6, 12.5, 11, 0.05, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle = '#FFE066';
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.arc(9.5, 3 + k * 4, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (isHero) {
    // Snug coral scarf collar around neck
    ctx.fillStyle = '#FF5E7E';
    ctx.beginPath();
    ctx.roundRect(-12, -3.5, 23, 5.5, 3);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(7, -0.8, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expressive Head Plume Crest (Hero & Elder)
  if (isHero || outfit === 'elder') {
    const crestSway = Math.sin(t * 6 + speedNorm * 2) * 0.14;
    ctx.save();
    ctx.translate(-2, -18.5);
    ctx.rotate(crestSway);
    const c1 = outfit === 'elder' ? '#FF6B2B' : '#00F5D4';
    const c2 = outfit === 'elder' ? '#FFC857' : '#4DC7EB';
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(-4, -4, 3.2, 7.2, -0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.ellipse(1, -5.5, 3.4, 8.2, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Cheek Blush
  ctx.fillStyle = 'rgba(255, 94, 126, 0.38)';
  ctx.beginPath();
  ctx.ellipse(5.5, -1.5, 3.6, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layered Expressive Kurzgesagt Eye (with natural periodic blink)
  const blinkCycle = (t + (isHero ? 0 : 1.7)) % 3.8;
  const isBlinking = blinkCycle > 3.66;
  const eyeX = 7.2;
  const eyeY = -7.2;
  if (isBlinking) {
    ctx.strokeStyle = '#081428';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(eyeX - 4.5, eyeY);
    ctx.quadraticCurveTo(eyeX, eyeY + 2.2, eyeX + 4.5, eyeY);
    ctx.stroke();
  } else {
    const eyeR = outfit === 'philosopher' ? 6.1 : 5.3;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, eyeR, 0, Math.PI * 2);
    ctx.fill();
    // Iris ring
    ctx.fillStyle = outfit === 'philosopher' ? '#FFB703' : (isHero ? '#00B4D8' : pal.accent);
    ctx.beginPath();
    ctx.arc(eyeX + 1.1, eyeY, eyeR * 0.64, 0, Math.PI * 2);
    ctx.fill();
    // Deep pupil
    ctx.fillStyle = '#071124';
    ctx.beginPath();
    ctx.arc(eyeX + 1.4, eyeY, eyeR * 0.42, 0, Math.PI * 2);
    ctx.fill();
    // Dual specular catchlights
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(eyeX + 0.2, eyeY - 1.6, 1.5, 0, Math.PI * 2);
    ctx.arc(eyeX + 2.5, eyeY + 1.2, 0.75, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dual-Mandible Animated Beak (opens dynamically when speaking!)
  const talkOpen = talking ? Math.abs(Math.sin(t * 20)) * 0.34 : 0;
  // Upper beak
  ctx.save();
  ctx.translate(14.5, -5.2);
  ctx.rotate(-talkOpen);
  ctx.fillStyle = '#FFD166';
  ctx.beginPath();
  ctx.moveTo(0, -2.8);
  ctx.quadraticCurveTo(8, -2.2, 12.5, 1.6);
  ctx.lineTo(0, 2.2);
  ctx.closePath();
  ctx.fill();
  // Specular ridge on upper beak
  ctx.fillStyle = '#FFF7DC';
  ctx.beginPath();
  ctx.moveTo(1, -2.1);
  ctx.quadraticCurveTo(6.5, -1.7, 9.5, 0.4);
  ctx.lineTo(1, -0.3);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Lower mandible
  ctx.save();
  ctx.translate(14.2, -3.0);
  ctx.rotate(talkOpen * 1.15);
  ctx.fillStyle = '#E08E26';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(9.8, 0.4);
  ctx.quadraticCurveTo(5.5, 4.2, 0, 3.6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Headgear & Accessories!
  if (isHero) {
    // Brass & Cyan Time-Traveler Goggles perched on forehead
    ctx.fillStyle = '#5C331E';
    ctx.beginPath();
    ctx.roundRect(-13.5, -15.5, 24, 3.6, 1.8);
    ctx.fill();
    // Brass goggle rim
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(6.5, -14.5, 5.4, 0, Math.PI * 2);
    ctx.fill();
    // Glowing cyan chrono-lens
    ctx.fillStyle = '#00F5D4';
    ctx.beginPath();
    ctx.arc(6.5, -14.5, 3.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(5.3, -15.6, 1.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfit === 'pharaoh') {
    // Nemes Headdress + Golden Uraeus Cobra
    ctx.fillStyle = '#1D3587';
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.quadraticCurveTo(-15, -24, 2, -23);
    ctx.quadraticCurveTo(13, -22, 13, -13);
    ctx.lineTo(-4, -12);
    ctx.lineTo(-8, 4);
    ctx.lineTo(-15, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.fillRect(-13, -18, 22, 2.4);
    ctx.fillRect(-14, -13, 25, 2.4);
    ctx.beginPath();
    ctx.arc(12.5, -16.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfit === 'philosopher') {
    // Golden Olive-Leaf Laurel Wreath
    ctx.fillStyle = '#FFC857';
    for (let leaf = 0; leaf < 5; leaf++) {
      ctx.beginPath();
      ctx.ellipse(-7 + leaf * 4.2, -16.5 - Math.sin(leaf) * 1.5, 3.6, 1.9, -0.35 + leaf * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (outfit === 'renaissance') {
    // Plush Florentine Beret + Monocle
    ctx.fillStyle = '#7B1E4A';
    ctx.beginPath();
    ctx.ellipse(-1, -18.5, 14.5, 5.5, -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.ellipse(-10, -23, 6.5, 2.4, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 6.6, 0, Math.PI * 2);
    ctx.stroke();
  } else if (outfit === 'industrial') {
    // Tall Victorian Top Hat + Glowing Cyan Goggles
    ctx.fillStyle = '#191733';
    ctx.beginPath();
    ctx.roundRect(-14, -18, 26, 3.6, 1.8);
    ctx.roundRect(-9.5, -35, 17, 18, [4, 4, 0, 0]);
    ctx.fill();
    ctx.fillStyle = '#FF8F4A';
    ctx.fillRect(-9.5, -21.5, 17, 3.2);
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY, 6.2, 0, Math.PI * 2);
    ctx.stroke();
  } else if (outfit === 'future') {
    // Translucent Holographic Visor + Floating Quantum Halo
    ctx.fillStyle = 'rgba(0, 245, 212, 0.38)';
    ctx.beginPath();
    ctx.roundRect(0, -12, 16, 8, 4);
    ctx.fill();
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -23 + Math.sin(t * 4) * 1.5, 10, 2.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Multi-Feather Articulated Foreground Wing
  const wingAngle = !onGround
    ? Math.sin(t * (gliding ? 28 : 20)) * 0.62 - 0.25
    : Math.sin(walkPhase) * 0.22 * speedNorm + 0.12;
  ctx.save();
  ctx.translate(-3, 2);
  ctx.rotate(wingAngle);
  // Base primary wing
  ctx.fillStyle = pal.wing;
  ctx.beginPath();
  ctx.ellipse(-2, 4, 11.5, 6.8, 0.18, 0, Math.PI * 2);
  ctx.fill();
  // Upper sunlit covert layer
  ctx.fillStyle = pal.wingLit;
  ctx.beginPath();
  ctx.ellipse(-1, 2.2, 8.8, 4.6, 0.14, 0, Math.PI * 2);
  ctx.fill();
  // Distinct primary feather tips
  ctx.fillStyle = pal.wingTip;
  for (let f = 0; f < 3; f++) {
    ctx.beginPath();
    ctx.ellipse(-10.5 + f * 2.2, 4.5 + f * 1.6, 3.8, 1.7, 0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Character Hand Props (NPCs)
  if (!isHero) {
    if (outfit === 'elder') {
      // Charred wooden staff with glowing ember tip
      ctx.fillStyle = '#6E412A';
      ctx.beginPath();
      ctx.roundRect(15, -18, 3.5, 42, 1.8);
      ctx.fill();
      ctx.fillStyle = '#FF7B3A';
      ctx.beginPath();
      ctx.arc(16.7, -19, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(16.7, -19, 2, 0, Math.PI * 2);
      ctx.fill();
    } else if (outfit === 'industrial') {
      // Brass Tesla lightning cane
      ctx.fillStyle = '#D98A2B';
      ctx.fillRect(15, -10, 2.8, 34);
      ctx.fillStyle = '#00F5D4';
      ctx.beginPath();
      ctx.arc(16.4, -12, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore(); // torso breathe
  ctx.restore(); // main bird transform
}

function renderSpeakerPortrait(portraitCanvas, speakerName, chapter, t) {
  if (!portraitCanvas) return;
  const pctx = portraitCanvas.getContext('2d');
  const pw = portraitCanvas.width;
  const ph = portraitCanvas.height;
  pctx.clearRect(0, 0, pw, ph);

  const bg = pctx.createRadialGradient(pw * 0.4, ph * 0.35, 6, pw * 0.5, ph * 0.5, pw * 0.65);
  bg.addColorStop(0, `${chapter.palette.accent}55`);
  bg.addColorStop(1, '#0B1333');
  pctx.fillStyle = bg;
  pctx.fillRect(0, 0, pw, ph);

  if (speakerName.includes('Pod') || speakerName.includes('Scanner')) {
    // Sleek Chrono-Pod AI Core Hologram icon
    pctx.fillStyle = '#1A2D66';
    pctx.beginPath();
    pctx.arc(pw / 2, ph / 2, 22, 0, Math.PI * 2);
    pctx.fill();
    pctx.strokeStyle = '#00F5D4';
    pctx.lineWidth = 3;
    pctx.beginPath();
    pctx.arc(pw / 2, ph / 2, 16, 0, Math.PI * 2);
    pctx.stroke();
    pctx.fillStyle = '#FFF7DC';
    pctx.beginPath();
    pctx.arc(pw / 2, ph / 2, 7, 0, Math.PI * 2);
    pctx.fill();
    return;
  }

  const isPip = speakerName.startsWith('Chrono-Pip');
  drawDetailedBird(pctx, {
    x: pw * 0.46,
    y: ph * 0.62,
    scale: 1.32,
    facing: 1,
    t,
    vx: 0,
    vy: 0,
    onGround: true,
    isHero: isPip,
    talking: true,
    colors: isPip ? null : chapter.npc.colors,
    outfit: isPip ? 'chrono' : chapter.npc.outfit
  });
}

// ============================================================================
// MAIN CHRONO-BIRD STORY GAME CONTROLLER
// ============================================================================
export function createBirdRunnerGame({ audio = null } = {}) {
  injectChronoStyles();

  const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

  let save = loadSaveState();
  let bestScore = save.score;
  try {
    bestScore = Math.max(bestScore, Number(localStorage.getItem(HIGH_SCORE_KEY) || 0) || 0);
  } catch {}

  function persistSave() {
    try {
      localStorage.setItem(SAVE_STATE_KEY, JSON.stringify(save));
      if (save.score > bestScore) bestScore = save.score;
      localStorage.setItem(HIGH_SCORE_KEY, String(bestScore));
    } catch {}
  }

  const modal = document.createElement('div');
  modal.className = 'kz-runner-modal';
  modal.hidden = true;
  modal.innerHTML = `
    <div class="kz-chrono-card" role="dialog" aria-modal="true" aria-label="Chrono-Bird: Odyssey Through Time">
      <div class="kz-chrono-top">
        <div style="min-width:0">
          <h2 class="kz-chrono-title">⏳ Chrono-Bird: Odyssey Through Time</h2>
          <p class="kz-chrono-sub">Stranded in 1,500,000 BCE! Befriend history’s pioneers, complete era missions &amp; rebuild your Chrono-Pod back to Year 3026.</p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-shrink:0">
          <button type="button" class="kz-chap-btn" id="kz-chrono-replay-intro" title="Replay Prologue Crash Cutscene">🎬 Prologue</button>
          <button type="button" class="kz-chrono-close" id="kz-run-close">✕ Close</button>
        </div>
      </div>

      <div class="kz-chrono-chapters" id="kz-chrono-chapters"></div>

      <div class="kz-chrono-hud">
        <div class="kz-runner-pills">
          <span class="kz-runner-pill" id="kz-run-hearts">❤️❤️❤️❤️</span>
          <span class="kz-runner-pill" id="kz-run-era">Chapter I · Dawn of Fire</span>
          <span class="kz-runner-pill is-mission" id="kz-run-mission">📜 Talk to Ignis by the Hearth</span>
        </div>
        <div class="kz-runner-pills">
          <span class="kz-runner-pill" id="kz-run-glide-badge" hidden>🪶 Aether Glide</span>
          <span class="kz-runner-pill">Chrono-Score: <strong id="kz-run-score">0</strong></span>
        </div>
      </div>

      <div class="kz-chrono-stage">
        <canvas class="kz-chrono-canvas" id="kz-run-canvas" width="960" height="460"></canvas>

        <div class="kz-dlg-box" id="kz-dlg-box" hidden>
          <canvas class="kz-dlg-portrait" id="kz-dlg-portrait" width="74" height="74"></canvas>
          <div class="kz-dlg-body">
            <div class="kz-dlg-speaker">
              <span id="kz-dlg-name">Ignis</span>
              <span class="kz-dlg-role" id="kz-dlg-role">Elder Ember-Beak</span>
            </div>
            <p class="kz-dlg-text" id="kz-dlg-text"></p>
            <div class="kz-dlg-actions" id="kz-dlg-actions"></div>
          </div>
        </div>

        <div class="kz-cut-bar" id="kz-cut-bar" hidden>
          <div class="kz-cut-caption">
            <div class="kz-cut-speaker" id="kz-cut-speaker">PROLOGUE</div>
            <p class="kz-cut-text" id="kz-cut-text"></p>
          </div>
          <div style="display:flex;gap:8px;flex-shrink:0">
            <button type="button" class="kz-dlg-btn" id="kz-cut-next">Next ▶</button>
            <button type="button" class="kz-dlg-btn is-secondary" id="kz-cut-skip">Skip ⏭</button>
          </div>
        </div>
      </div>

      <div class="kz-chrono-controls">
        <div class="kz-touch-pad">
          <button type="button" class="kz-ctrl-btn" id="kz-btn-left">◀ Left</button>
          <button type="button" class="kz-ctrl-btn" id="kz-btn-right">Right ▶</button>
          <button type="button" class="kz-ctrl-btn" id="kz-btn-jump">▲ Jump / Jet</button>
          <button type="button" class="kz-ctrl-btn is-action" id="kz-btn-act" disabled>✨ Interact [E]</button>
        </div>
        <div class="kz-runner-keys">
          <span><kbd>A</kbd><kbd>D</kbd> / <kbd>←</kbd><kbd>→</kbd> Move</span>
          <span><kbd>Space</kbd> / <kbd>W</kbd> / <kbd>↑</kbd> Jump, Double-Jump &amp; Hold to Glide</span>
          <span><kbd>E</kbd> / <kbd>Enter</kbd> Talk &amp; Interact</span>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#kz-run-canvas');
  const ctx = canvas.getContext('2d');
  const W = 960;
  const H = 460;
  const GROUND_Y = 384;

  const chaptersBar = modal.querySelector('#kz-chrono-chapters');
  const heartsEl = modal.querySelector('#kz-run-hearts');
  const eraEl = modal.querySelector('#kz-run-era');
  const missionEl = modal.querySelector('#kz-run-mission');
  const scoreEl = modal.querySelector('#kz-run-score');
  const glideBadgeEl = modal.querySelector('#kz-run-glide-badge');

  const dlgBox = modal.querySelector('#kz-dlg-box');
  const dlgPortrait = modal.querySelector('#kz-dlg-portrait');
  const dlgName = modal.querySelector('#kz-dlg-name');
  const dlgRole = modal.querySelector('#kz-dlg-role');
  const dlgText = modal.querySelector('#kz-dlg-text');
  const dlgActions = modal.querySelector('#kz-dlg-actions');

  const cutBar = modal.querySelector('#kz-cut-bar');
  const cutSpeaker = modal.querySelector('#kz-cut-speaker');
  const cutText = modal.querySelector('#kz-cut-text');
  const actBtn = modal.querySelector('#kz-btn-act');

  // Input state
  const keys = { left: false, right: false, jumpHeld: false };
  let active = false;
  let rafId = 0;
  let lastTs = 0;

  // Mode: 'play' | 'dialogue' | 'cutscene'
  let mode = 'play';

  // Active Cutscene State
  let cutscene = null; // { def, beatIdx, beatTimer, onDone }

  // Active Dialogue State
  let dialogue = null; // { lines, idx, choices, onFinish, speakerSpeaking }

  // Active Chapter World State
  let chapter = CHRONO_CHAPTERS[0];
  let questStage = 'talk_npc'; // 'talk_npc' | 'collect' | 'activate_shrine' | 'enter_portal'
  let items = [];
  let motes = [];
  let hazards = [];
  let particles = [];
  let floatTexts = [];
  let ambientMotes = [];
  let cameraX = 0;
  let bannerText = '';
  let bannerTimer = 0;
  let shakeTimer = 0;
  let shrineLaunchAnim = 0; // For Ornithopter flight / Beam / Bonfire

  const player = {
    x: 210,
    y: GROUND_Y - 26,
    vx: 0,
    vy: 0,
    facing: 1,
    onGround: true,
    coyote: 0,
    jumps: 0,
    jetBurstTimer: 0,
    gliding: false,
    hearts: 4,
    invuln: 0,
    scarf: []
  };

  function resetScarf() {
    player.scarf = [];
    for (let i = 0; i < 6; i++) {
      player.scarf.push({ x: player.x - i * 6 * player.facing, y: player.y - 2 });
    }
  }

  function updateScarf(dt, t) {
    if (!player.scarf.length) resetScarf();
    player.scarf[0].x = player.x - player.facing * 8;
    player.scarf[0].y = player.y - 1;
    const wind = -player.facing * (45 + Math.abs(player.vx) * 0.25);
    for (let i = 1; i < player.scarf.length; i++) {
      const prev = player.scarf[i - 1];
      const cur = player.scarf[i];
      const targetX = prev.x + (wind * 0.13);
      const flutter = reducedMotion ? 0 : Math.sin(t * 14 - i * 1.1) * (1.8 + Math.abs(player.vx) * 0.012);
      const targetY = prev.y + 1.4 + flutter - player.vy * 0.006;
      const follow = Math.min(1, dt * 20);
      cur.x += (targetX - cur.x) * follow;
      cur.y += (targetY - cur.y) * follow;
      // Constrain segment length
      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      const d = Math.hypot(dx, dy) || 1;
      const maxLen = 6.2;
      if (d > maxLen) {
        cur.x = prev.x + (dx / d) * maxLen;
        cur.y = prev.y + (dy / d) * maxLen;
      }
    }
  }

  function spawnParticles(x, y, color, count = 10, spd = 140) {
    if (reducedMotion) count = Math.min(4, count);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const m = (0.3 + Math.random() * 0.8) * spd;
      particles.push({
        x, y,
        vx: Math.cos(a) * m,
        vy: Math.sin(a) * m - 35,
        r: 2.2 + Math.random() * 3.8,
        color,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7
      });
    }
  }

  function addFloatText(x, y, text, color = '#FFF7DC') {
    floatTexts.push({ x, y, text, color, life: 1.05 });
  }

  function renderChaptersBar() {
    chaptersBar.innerHTML = CHRONO_CHAPTERS.map((ch) => {
      const unlocked = ch.index <= save.unlockedChapter;
      const isDone = save.completedChapters.includes(ch.id);
      const isCur = ch.index === chapter.index && mode !== 'cutscene';
      return `
        <button type="button"
          class="kz-chap-btn ${isCur ? 'is-active' : ''} ${isDone ? 'is-done' : ''}"
          data-chap-idx="${ch.index}"
          ${unlocked ? '' : 'disabled'}>
          ${isDone ? '✓ ' : (unlocked ? '' : '🔒 ')}${ch.chapterLabel.replace(' · Finale', '')}: ${ch.name}
        </button>
      `;
    }).join('');

    chaptersBar.querySelectorAll('[data-chap-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-chap-idx'));
        if (idx <= save.unlockedChapter) {
          closeDialogue();
          stopCutscene();
          loadChapter(idx);
        }
      });
    });
  }

  function getCollectedCount() {
    return items.filter((it) => it.collected).length;
  }

  function getMissionText() {
    const got = getCollectedCount();
    const total = items.length;
    if (questStage === 'talk_npc') return `💬 Talk to ${chapter.npc.name} (${chapter.npc.role})`;
    if (questStage === 'collect') return `✨ Collect ${chapter.itemMeta.plural} (${got}/${total})`;
    if (questStage === 'activate_shrine') return `⚡ Return to ${chapter.npc.name} at the ${chapter.shrineMeta.name}`;
    return `🌀 Enter the glowing Temporal Rift to the East →`;
  }

  function updateHUD() {
    heartsEl.textContent = '❤️'.repeat(Math.max(0, player.hearts)) + '🖤'.repeat(Math.max(0, 4 - player.hearts));
    eraEl.textContent = `${chapter.chapterLabel} · ${chapter.name} (${chapter.year})`;
    missionEl.textContent = getMissionText();
    scoreEl.textContent = String(Math.floor(save.score));
    glideBadgeEl.hidden = !save.aetherGlide;
  }

  function loadChapter(idx) {
    chapter = CHRONO_CHAPTERS[Math.max(0, Math.min(CHRONO_CHAPTERS.length - 1, idx))];
    save.currentChapter = chapter.index;
    if (chapter.index >= 4) save.aetherGlide = true;
    persistSave();

    if (audio?.setEra) audio.setEra(chapter.eraAudio);

    const alreadyCompleted = save.completedChapters.includes(chapter.id);
    questStage = 'talk_npc';
    shrineLaunchAnim = alreadyCompleted ? 1 : 0;

    player.x = 225;
    player.y = GROUND_Y - 26;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.onGround = true;
    player.jumps = 0;
    player.hearts = 4;
    player.invuln = 0;
    resetScarf();

    cameraX = 0;
    items = chapter.items.map((it) => ({ ...it, collected: false }));
    hazards = chapter.hazards.map((hz) => ({
      ...hz,
      curX: hz.x,
      curY: hz.y || hz.baseY || GROUND_Y - 20,
      dir: 1
    }));

    // Bonus golden Chrono-Motes along platforms for joyful traversal
    motes = [];
    chapter.platforms.forEach((pf, pIdx) => {
      motes.push({ x: pf.x + pf.w * 0.3, y: pf.y - 24, collected: false });
      motes.push({ x: pf.x + pf.w * 0.7, y: pf.y - 24, collected: false });
      if (pIdx % 2 === 0) motes.push({ x: pf.x + pf.w * 0.5, y: pf.y - 44, collected: false });
    });

    ambientMotes = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 113) % W,
      y: (i * 67) % (GROUND_Y - 20),
      r: 1.5 + (i % 3) * 1.1,
      spd: 12 + (i % 4) * 8
    }));

    particles = [];
    floatTexts = [];
    bannerText = `${chapter.chapterLabel.toUpperCase()} — ${chapter.name.toUpperCase()} (${chapter.year})`;
    bannerTimer = 2.6;

    mode = 'play';
    cutBar.hidden = true;
    dlgBox.hidden = true;
    renderChaptersBar();
    updateHUD();
  }

  // ==========================================================================
  // CUTSCENE ENGINE
  // ==========================================================================
  function startCutscene(def, onDone) {
    mode = 'cutscene';
    dlgBox.hidden = true;
    cutBar.hidden = false;
    cutscene = { def, beatIdx: 0, beatTimer: 0, onDone };
    if (def.eraId && audio?.setEra) audio.setEra(def.eraId);
    syncCutsceneBeat();
    renderChaptersBar();
  }

  function syncCutsceneBeat() {
    if (!cutscene) return;
    const beat = cutscene.def.beats[cutscene.beatIdx];
    cutSpeaker.textContent = `${cutscene.def.title}  •  ${beat.speaker}`;
    cutText.textContent = beat.text;
    if (audio?.playClick) audio.playClick();
  }

  function advanceCutscene() {
    if (!cutscene) return;
    cutscene.beatIdx++;
    cutscene.beatTimer = 0;
    if (cutscene.beatIdx >= cutscene.def.beats.length) {
      const done = cutscene.onDone;
      stopCutscene();
      if (done) done();
    } else {
      syncCutsceneBeat();
    }
  }

  function stopCutscene() {
    cutscene = null;
    cutBar.hidden = true;
    if (mode === 'cutscene') mode = 'play';
  }

  function drawCutsceneFrame(t, dt) {
    if (!cutscene) return;
    const beat = cutscene.def.beats[cutscene.beatIdx];
    cutscene.beatTimer += dt;
    if (cutscene.beatTimer >= (beat.duration || 5.2)) {
      advanceCutscene();
      return;
    }

    const p = Math.min(1, cutscene.beatTimer / (beat.duration || 5.2));
    const shot = beat.shot || 'wormhole';

    if (shot === 'orbit') {
      // Year 3026 Orbital Nexus cruise before red paradox lightning strikes
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#04091E');
      g.addColorStop(1, '#15317A');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Stars
      ctx.fillStyle = '#FFF7DC';
      for (let i = 0; i < 40; i++) {
        ctx.beginPath();
        ctx.arc((i * 89) % W, (i * 53) % (H - 80), 1.2 + (i % 3) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Lush Earth horizon below
      ctx.fillStyle = '#1B8AE6';
      ctx.beginPath();
      ctx.arc(W * 0.5, H + 260, 430, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#43D98C';
      ctx.beginPath();
      ctx.ellipse(W * 0.44, H - 95, 130, 32, -0.12, 0, Math.PI * 2);
      ctx.fill();
      // Dyson ring halo
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.45)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.ellipse(W * 0.5, H + 180, 500, 140, -0.08, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();

      // Sleek Chrono-Pod flying across
      const podX = 210 + p * 360;
      const podY = 185 + Math.sin(t * 4) * 8;
      drawChronoPodVehicle(ctx, podX, podY, 0.04, false, t);

      // Red Paradox Anomaly Rift opening ahead!
      if (p > 0.35) {
        const rp = (p - 0.35) / 0.65;
        const rx = 680;
        const ry = 185;
        const rg = ctx.createRadialGradient(rx, ry, 6, rx, ry, 110 * rp);
        rg.addColorStop(0, '#FFF7DC');
        rg.addColorStop(0.35, '#FF3D68');
        rg.addColorStop(0.75, '#7C4DFF');
        rg.addColorStop(1, 'rgba(124,77,255,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(rx, ry, 110 * rp, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (shot === 'plunge') {
      // Fiery meteor plunge into 1,500,000 BCE Dawn of Fire sky!
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#140626');
      g.addColorStop(0.65, '#4F1836');
      g.addColorStop(1, '#FF6B2B');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Rift tear at top-left
      const rg = ctx.createRadialGradient(160, 85, 8, 160, 85, 90);
      rg.addColorStop(0, '#00F5D4');
      rg.addColorStop(0.5, '#9B5CFF');
      rg.addColorStop(1, 'rgba(155,92,255,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(160, 85, 90, 0, Math.PI * 2);
      ctx.fill();

      // Volcanic silhouette mountains
      ctx.fillStyle = '#240B29';
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, 320);
      ctx.lineTo(240, 220);
      ctx.lineTo(460, 330);
      ctx.lineTo(720, 190);
      ctx.lineTo(W, 310);
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // Tumbling smoking Chrono-Pod + scattering 5 Quantum Shards!
      const px = 170 + p * 520;
      const py = 92 + p * 235;
      // Plasma entry streak
      const tg = ctx.createLinearGradient(160, 85, px, py);
      tg.addColorStop(0, 'rgba(0, 245, 212, 0)');
      tg.addColorStop(0.6, 'rgba(255, 143, 74, 0.55)');
      tg.addColorStop(1, '#FFE066');
      ctx.strokeStyle = tg;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(160, 85);
      ctx.lineTo(px, py);
      ctx.stroke();

      // 5 Scattering Quantum Shards flying across eras!
      const shardColors = ['#FF7B3A', '#FFD166', '#FF5E7E', '#4DC7EB', '#00F5D4'];
      shardColors.forEach((sc, idx) => {
        const ang = -0.6 + idx * 0.34;
        const dist = 40 + p * (150 + idx * 35);
        const sx = px + Math.cos(ang) * dist;
        const sy = py + Math.sin(ang) * dist * 0.6 - 30;
        ctx.fillStyle = sc;
        ctx.beginPath();
        ctx.arc(sx, sy, 6.5, 0, Math.PI * 2);
        ctx.fill();
      });

      drawChronoPodVehicle(ctx, px, py, 0.55 + p * 2.4, true, t);
    } else if (shot === 'crater') {
      // Crashed pod in Dawn of Fire valley — Pip hops out & sees Ignis!
      const ch0 = CHRONO_CHAPTERS[0];
      drawBackdrop(ch0, 0, t);
      drawLandmark({ kind: 'crashedPod', x: 250 }, 0, t);
      drawShrine(ch0, 680, false, t);
      drawDetailedBird(ctx, {
        x: 345, y: GROUND_Y - 26, scale: 1.15, facing: 1, t,
        isHero: true, talking: true, onGround: true
      });
      drawDetailedBird(ctx, {
        x: 615, y: GROUND_Y - 26, scale: 1.15, facing: -1, t,
        isHero: false, talking: false, onGround: true,
        colors: ch0.npc.colors, outfit: ch0.npc.outfit
      });
    } else if (shot === 'wormhole') {
      // Inter-era cosmic wormhole spiral tunnel!
      const g = ctx.createRadialGradient(W / 2, H / 2 - 20, 12, W / 2, H / 2 - 20, 480);
      g.addColorStop(0, '#FFF7DC');
      g.addColorStop(0.22, '#00F5D4');
      g.addColorStop(0.55, '#5B2CC9');
      g.addColorStop(1, '#060A24');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      for (let r = 0; r < 7; r++) {
        const rad = ((r * 68 + (reducedMotion ? 0 : t * 140)) % 460) + 18;
        ctx.strokeStyle = r % 2 === 0 ? 'rgba(0, 245, 212, 0.34)' : 'rgba(255, 200, 87, 0.3)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2 - 20, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawDetailedBird(ctx, {
        x: W / 2,
        y: H / 2 - 18 + Math.sin(t * 6) * 10,
        scale: 1.45,
        facing: 1,
        t,
        vy: -120,
        onGround: false,
        isHero: true,
        jetting: true,
        gliding: true
      });
    } else {
      // Epilogue Finale in Year 3026: Citadel + All 5 Ancestor Constellations!
      const chF = CHRONO_CHAPTERS[5];
      drawBackdrop(chF, 260, t);
      // Glowing Constellation Medallions in the sky for all 5 historical friends!
      const friends = CHRONO_CHAPTERS.slice(0, 5);
      friends.forEach((fr, idx) => {
        const cx = 170 + idx * 155;
        const cy = 128 + Math.sin(t * 2 + idx) * 6;
        const hg = ctx.createRadialGradient(cx, cy, 8, cx, cy, 52);
        hg.addColorStop(0, 'rgba(0, 245, 212, 0.42)');
        hg.addColorStop(1, 'rgba(0, 245, 212, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(cx, cy, 52, 0, Math.PI * 2);
        ctx.fill();
        drawDetailedBird(ctx, {
          x: cx, y: cy + 8, scale: 0.92, facing: 1, t,
          isHero: false, onGround: true,
          colors: fr.npc.colors, outfit: fr.npc.outfit
        });
        ctx.fillStyle = '#B8F6FF';
        ctx.font = 'bold 11px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(fr.npc.name, cx, cy + 46);
      });

      drawChronoPodVehicle(ctx, 310, GROUND_Y - 34, 0, false, t);
      drawDetailedBird(ctx, {
        x: 430, y: GROUND_Y - 26, scale: 1.2, facing: 1, t,
        isHero: true, talking: beat.speaker.includes('Pip'), onGround: true
      });
      drawDetailedBird(ctx, {
        x: 545, y: GROUND_Y - 26, scale: 1.2, facing: -1, t,
        isHero: false, talking: beat.speaker.includes('Astra'), onGround: true,
        colors: chF.npc.colors, outfit: chF.npc.outfit
      });
    }

    // Cinema letterbox bars
    ctx.fillStyle = 'rgba(3, 6, 18, 0.78)';
    ctx.fillRect(0, 0, W, 38);
    ctx.fillRect(0, H - 84, W, 84);
    ctx.fillStyle = '#FFC857';
    ctx.font = 'bold 13px Fredoka, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`🎬 ${cutscene.def.title}`, 20, 24);
  }

  // ==========================================================================
  // DIALOGUE & RIDDLE ENGINE
  // ==========================================================================
  function openDialogue(lines, { choices = null, onFinish = null } = {}) {
    mode = 'dialogue';
    keys.left = false;
    keys.right = false;
    dialogue = { lines, idx: 0, choices, onFinish };
    dlgBox.hidden = false;
    renderDialogueStep();
  }

  function renderDialogueStep() {
    if (!dialogue) return;
    const line = dialogue.lines[dialogue.idx];
    const isPip = line.speaker.startsWith('Chrono-Pip');
    dlgName.textContent = line.speaker;
    dlgRole.textContent = isPip ? 'Time-Traveler Cadet · Year 3026' : `${chapter.npc.role} · ${chapter.year}`;
    dlgText.textContent = line.text;

    if (audio?.playHover) audio.playHover();
    renderSpeakerPortrait(dlgPortrait, line.speaker, chapter, performance.now() / 1000);

    dlgActions.innerHTML = '';
    const isLast = dialogue.idx >= dialogue.lines.length - 1;

    if (isLast && Array.isArray(dialogue.choices) && dialogue.choices.length > 0) {
      dialogue.choices.forEach((ch, cIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `kz-dlg-btn ${cIdx > 0 ? 'is-secondary' : ''}`;
        btn.textContent = ch.label;
        btn.addEventListener('click', () => ch.onSelect());
        dlgActions.appendChild(btn);
      });
    } else {
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'kz-dlg-btn';
      nextBtn.textContent = isLast ? 'Done ✓ [E]' : 'Continue ▶ [E]';
      nextBtn.addEventListener('click', advanceDialogue);
      dlgActions.appendChild(nextBtn);
    }
  }

  function advanceDialogue() {
    if (!dialogue) return;
    const isLast = dialogue.idx >= dialogue.lines.length - 1;
    if (!isLast) {
      dialogue.idx++;
      if (audio?.playClick) audio.playClick();
      renderDialogueStep();
      return;
    }
    if (Array.isArray(dialogue.choices) && dialogue.choices.length > 0) {
      // Pick primary action when pressing E on choice screen
      dialogue.choices[0].onSelect();
      return;
    }
    const cb = dialogue.onFinish;
    closeDialogue();
    if (cb) cb();
  }

  function closeDialogue() {
    dialogue = null;
    dlgBox.hidden = true;
    if (mode === 'dialogue') mode = 'play';
  }

  // ==========================================================================
  // NPC, SHRINE & PORTAL INTERACTIONS
  // ==========================================================================
  function getNearbyInteraction() {
    if (mode !== 'play') return null;
    const npcDist = Math.abs(player.x - chapter.npc.x);
    const shrineDist = Math.abs(player.x - chapter.shrineMeta.x);
    const portalDist = Math.abs(player.x - chapter.portalX);

    if (questStage === 'enter_portal' && portalDist < 78) {
      return {
        type: 'portal',
        x: chapter.portalX,
        y: GROUND_Y - 128,
        label: chapter.index === CHRONO_CHAPTERS.length - 1
          ? '🌟 [E] Enter Starlight Nexus (Finale)'
          : '🌀 [E] Leap Into Temporal Rift →'
      };
    }
    if (questStage === 'activate_shrine' && (shrineDist < 85 || npcDist < 75)) {
      return {
        type: 'shrine',
        x: chapter.shrineMeta.x,
        y: GROUND_Y - 115,
        label: `⚡ [E] ${chapter.shrineMeta.actionVerb}`
      };
    }
    if (npcDist < 75) {
      return {
        type: 'npc',
        x: chapter.npc.x,
        y: GROUND_Y - 82,
        label: `💬 [E] Talk to ${chapter.npc.name}`
      };
    }
    if (shrineDist < 72 && questStage === 'collect') {
      return {
        type: 'shrine_hint',
        x: chapter.shrineMeta.x,
        y: GROUND_Y - 110,
        label: `🔒 Need ${items.length - getCollectedCount()} more ${chapter.itemMeta.plural}`
      };
    }
    return null;
  }

  function triggerInteraction() {
    if (mode === 'cutscene') {
      advanceCutscene();
      return;
    }
    if (mode === 'dialogue') {
      advanceDialogue();
      return;
    }

    const inter = getNearbyInteraction();
    if (!inter) return;

    if (inter.type === 'npc') {
      const d = chapter.npc.dialogues;
      if (questStage === 'talk_npc') {
        const buildChoices = () => d.choices.map((c) => ({
          label: c.label,
          onSelect: () => {
            if (c.action === 'lore') {
              openDialogue(d.loreReply, {
                onFinish: () => {
                  questStage = 'collect';
                  save.score += 50;
                  persistSave();
                  addFloatText(player.x, player.y - 44, '📜 MISSION STARTED! +50', '#00F5D4');
                  if (audio?.playQuizCorrect) audio.playQuizCorrect();
                  updateHUD();
                }
              });
            } else {
              closeDialogue();
              questStage = 'collect';
              save.score += 50;
              persistSave();
              addFloatText(player.x, player.y - 44, '📜 MISSION STARTED! +50', '#00F5D4');
              if (audio?.playQuizCorrect) audio.playQuizCorrect();
              updateHUD();
            }
          }
        }));
        openDialogue(d.intro, { choices: buildChoices() });
      } else if (questStage === 'collect') {
        openDialogue(d.active);
      } else if (questStage === 'activate_shrine') {
        completeShrineMission();
      } else {
        openDialogue(d.after);
      }
    } else if (inter.type === 'shrine') {
      completeShrineMission();
    } else if (inter.type === 'shrine_hint') {
      addFloatText(chapter.shrineMeta.x, GROUND_Y - 88, `Collect all 3 ${chapter.itemMeta.plural} first!`, '#FFC857');
    } else if (inter.type === 'portal') {
      enterTemporalRift();
    }
  }

  function completeShrineMission() {
    // Special interactive Riddle check in Chapter III (Owl-crates)!
    if (chapter.npc.riddle && !chapter._riddleSolved) {
      const r = chapter.npc.riddle;
      openDialogue([{ speaker: chapter.npc.name, text: r.prompt }], {
        choices: r.options.map((opt) => ({
          label: opt.label,
          onSelect: () => {
            if (opt.correct) {
              chapter._riddleSolved = true;
              if (audio?.playEggFound) audio.playEggFound();
              finishShrineDelivery();
            } else {
              if (audio?.playQuizWrong) audio.playQuizWrong();
              openDialogue([{ speaker: chapter.npc.name, text: opt.quip }], {
                onFinish: () => completeShrineMission()
              });
            }
          }
        }))
      });
      return;
    }
    finishShrineDelivery();
  }

  function finishShrineDelivery() {
    openDialogue(chapter.npc.dialogues.deliver, {
      onFinish: () => {
        questStage = 'enter_portal';
        shrineLaunchAnim = 0.01;
        if (chapter.id === 'renaissance') save.aetherGlide = true;
        save.score += 250;
        if (!save.completedChapters.includes(chapter.id)) {
          save.completedChapters.push(chapter.id);
        }
        if (chapter.index + 1 < CHRONO_CHAPTERS.length) {
          save.unlockedChapter = Math.max(save.unlockedChapter, chapter.index + 1);
        }
        persistSave();
        spawnParticles(chapter.shrineMeta.x, GROUND_Y - 46, '#00F5D4', 28, 220);
        spawnParticles(chapter.shrineMeta.x, GROUND_Y - 46, '#FFC857', 22, 180);
        addFloatText(chapter.shrineMeta.x, GROUND_Y - 90, '✨ TEMPORAL RIFT OPEN! +250', '#00F5D4');
        if (audio?.playEggFound) audio.playEggFound();
        renderChaptersBar();
        updateHUD();
      }
    });
  }

  function enterTemporalRift() {
    if (audio?.playPassportStamp) audio.playPassportStamp();
    save.score += 200;
    persistSave();

    if (chapter.index < CHRONO_CHAPTERS.length - 1) {
      const nextIdx = chapter.index + 1;
      save.unlockedChapter = Math.max(save.unlockedChapter, nextIdx);
      persistSave();
      const warpInfo = CHRONO_CUTSCENES.warp[chapter.index];
      startCutscene(
        {
          id: `warp-${chapter.index}`,
          title: warpInfo.title,
          eraId: CHRONO_CHAPTERS[nextIdx].eraAudio,
          beats: [{ shot: 'wormhole', duration: 4.4, speaker: warpInfo.speaker, text: warpInfo.text }]
        },
        () => loadChapter(nextIdx)
      );
    } else {
      // Grand Finale Epilogue Cutscene!
      startCutscene(CHRONO_CUTSCENES.finale, () => {
        loadChapter(5);
        questStage = 'enter_portal';
        shrineLaunchAnim = 1;
        bannerText = '🏆 ODYSSEY COMPLETE — TIMELINE RESTORED!';
        bannerTimer = 4.0;
        updateHUD();
      });
    }
  }

  // ==========================================================================
  // KURZGESAGT DIORAMA, LANDMARK, SHRINE & PROP RENDERERS
  // ==========================================================================
  function drawChronoPodVehicle(c, x, y, rot, damaged, t) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);

    if (damaged) {
      // Rising cartoon smoke puffs
      for (let s = 0; s < 3; s++) {
        const sp = ((t * 0.9 + s * 0.33) % 1);
        c.fillStyle = `rgba(200, 210, 235, ${(1 - sp) * 0.36})`;
        c.beginPath();
        c.arc(-8 + Math.sin(t * 2 + s) * 10, -24 - sp * 42, 8 + sp * 14, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Rear thruster fins
    c.fillStyle = '#FF5E7E';
    c.beginPath();
    c.moveTo(-36, -18);
    c.lineTo(-48, -30);
    c.lineTo(-22, -20);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-36, 18);
    c.lineTo(-48, 30);
    c.lineTo(-22, 20);
    c.closePath();
    c.fill();

    // Egg-shaped cel-shaded Kurzgesagt Chrono-Pod hull
    c.fillStyle = '#FFF7DC';
    c.beginPath();
    c.ellipse(0, 0, 38, 25, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#B8D4EC';
    c.beginPath();
    c.ellipse(0, 4, 36, 21, 0, 0.15, Math.PI - 0.15);
    c.fill();

    // Brass collar ring & cyan cockpit dome
    c.fillStyle = '#FFC857';
    c.beginPath();
    c.arc(6, -3, 15.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = damaged ? '#3A506B' : '#00F5D4';
    c.beginPath();
    c.arc(6, -3, 12.2, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.65)';
    c.beginPath();
    c.arc(2, -7, 4, 0, Math.PI * 2);
    c.fill();

    if (damaged) {
      //Scorch mark & flickering spark
      c.fillStyle = 'rgba(30, 14, 38, 0.5)';
      c.beginPath();
      c.ellipse(-14, 7, 11, 6, 0.3, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawBackdrop(ch, camX, t) {
    const pal = ch.palette;
    const sg = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    sg.addColorStop(0, pal.skyTop);
    sg.addColorStop(1, pal.skyBot);
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, GROUND_Y);

    // Stars
    ctx.fillStyle = 'rgba(255, 247, 220, 0.55)';
    for (let i = 0; i < 28; i++) {
      const sx = ((i * 97 - camX * 0.05) % W + W) % W;
      const sy = 16 + (i * 43) % 150;
      ctx.beginPath();
      ctx.arc(sx, sy, 1 + (i % 3) * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    // Celestial Sun / Moon / Year 3026 Dyson Ring
    const orbX = 735 - camX * 0.04;
    const orbY = 92;
    const glow = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, 115);
    glow.addColorStop(0, `${pal.orbRim}88`);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 115, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.orb;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 34, 0, Math.PI * 2);
    ctx.fill();

    if (ch.id === 'unwritten-future') {
      // Orbital Dyson Halo around Earthrise
      ctx.fillStyle = '#3DDC97';
      ctx.beginPath();
      ctx.ellipse(orbX - 8, orbY + 5, 16, 9, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#7CF7FF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(orbX, orbY, 56, 15, -0.28, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Soft Kurzgesagt capsule clouds
    ctx.fillStyle = 'rgba(255, 247, 220, 0.12)';
    for (let i = 0; i < 5; i++) {
      const cx = ((i * 240 - camX * 0.12) % (W + 160) + (W + 160)) % (W + 160) - 80;
      const cy = 58 + (i % 3) * 34;
      ctx.beginPath();
      ctx.roundRect(cx, cy, 88, 18, 9);
      ctx.arc(cx + 28, cy - 1, 14, 0, Math.PI * 2);
      ctx.arc(cx + 56, cy - 3, 17, 0, Math.PI * 2);
      ctx.fill();
    }

    // Layer 1: Far parallax range
    ctx.fillStyle = pal.far;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= W + 40; x += 40) {
      const wx = x + camX * 0.18;
      const y = GROUND_Y - 92 - Math.sin(wx * 0.0055) * 38 - Math.cos(wx * 0.013) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Layer 2: Midground rolling hills + Era silhouette props
    ctx.fillStyle = pal.mid;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= W + 30; x += 30) {
      const wx = x + camX * 0.4;
      const y = GROUND_Y - 38 - Math.sin(wx * 0.011) * 20;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    //Repeating midground Kurzgesagt flora & skyline silhouettes
    ctx.fillStyle = pal.mid;
    for (let i = 0; i < 9; i++) {
      const sx = ((i * 210 - camX * 0.4) % (W + 180) + (W + 180)) % (W + 180) - 90;
      const baseH = GROUND_Y - 36;
      if (ch.id === 'fire-dawn') {
        // Prehistoric cycad / fern tree silhouettes
        ctx.fillRect(sx - 3, baseH - 36, 6, 36);
        ctx.beginPath();
        ctx.ellipse(sx, baseH - 40, 22, 9, 0, 0, Math.PI * 2);
        ctx.ellipse(sx, baseH - 48, 14, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (ch.id === 'bronze-age') {
        // Distant mini pyramid & desert palm
        ctx.beginPath();
        ctx.moveTo(sx - 34, baseH + 8);
        ctx.lineTo(sx, baseH - 44);
        ctx.lineTo(sx + 34, baseH + 8);
        ctx.closePath();
        ctx.fill();
      } else if (ch.id === 'classical' || ch.id === 'renaissance') {
        // Tall Mediterranean cypress trees
        ctx.beginPath();
        ctx.ellipse(sx, baseH - 34, 9, 34, 0, 0, Math.PI * 2);
        ctx.ellipse(sx + 26, baseH - 24, 7, 24, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (ch.id === 'industrial') {
        // Distant factory chimney stack
        ctx.fillRect(sx - 7, baseH - 58, 14, 62);
        ctx.beginPath();
        ctx.arc(sx + 10, baseH - 68, 10, 0, Math.PI * 2);
        ctx.arc(sx + 24, baseH - 76, 13, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Year 3026 glowing arcology spire
        ctx.beginPath();
        ctx.roundRect(sx - 10, baseH - 64, 20, 68, [10, 10, 0, 0]);
        ctx.fill();
      }
    }

    // Geological Ground Strata
    ctx.fillStyle = pal.ground;
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.fillStyle = pal.groundShadow;
    ctx.fillRect(0, GROUND_Y + 34, W, H - GROUND_Y - 34);
    ctx.fillStyle = pal.rim;
    ctx.fillRect(0, GROUND_Y, W, 6);

    // Ground pebbles
    ctx.fillStyle = 'rgba(255, 247, 220, 0.2)';
    for (let i = 0; i < 20; i++) {
      const px = ((i * 68 - camX) % (W + 40) + (W + 40)) % (W + 40) - 20;
      const py = GROUND_Y + 18 + (i % 3) * 16;
      ctx.beginPath();
      ctx.ellipse(px, py, 7 + (i % 4) * 2, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawLandmark(lm, camX, t) {
    const sx = lm.x - camX;
    if (sx < -280 || sx > W + 280) return;
    ctx.save();

    if (lm.kind === 'crashedPod') {
      // Glowing impact crater + tilted smoking Chrono-Pod
      ctx.fillStyle = '#2B0D18';
      ctx.beginPath();
      ctx.ellipse(sx, GROUND_Y + 3, 62, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      drawChronoPodVehicle(ctx, sx, GROUND_Y - 18, -0.32, true, t);
    } else if (lm.kind === 'caveArt') {
      ctx.fillStyle = '#3B1726';
      ctx.beginPath();
      ctx.roundRect(sx - 48, GROUND_Y - 82, 96, 82, [28, 34, 0, 0]);
      ctx.fill();
      // Ochre painted sun & stick-birds
      ctx.strokeStyle = '#FF9E5E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(sx, GROUND_Y - 48, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.arc(sx - 22, GROUND_Y - 30, 5, 0, Math.PI * 2);
      ctx.arc(sx + 22, GROUND_Y - 30, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (lm.kind === 'volcano') {
      const vx = lm.x - camX * 0.65;
      ctx.fillStyle = '#331129';
      ctx.beginPath();
      ctx.moveTo(vx - 150, GROUND_Y);
      ctx.lineTo(vx - 28, GROUND_Y - 195);
      ctx.lineTo(vx + 28, GROUND_Y - 195);
      ctx.lineTo(vx + 150, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FF6B2B';
      ctx.beginPath();
      ctx.ellipse(vx, GROUND_Y - 195, 28, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (lm.kind === 'palmOasis') {
      ctx.fillStyle = '#00C4DE';
      ctx.beginPath();
      ctx.ellipse(sx, GROUND_Y + 3, 55, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8C4A27';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx - 18, GROUND_Y);
      ctx.quadraticCurveTo(sx - 28, GROUND_Y - 52, sx - 10, GROUND_Y - 92);
      ctx.stroke();
      ctx.fillStyle = '#3BB273';
      for (let f = 0; f < 5; f++) {
        ctx.beginPath();
        ctx.ellipse(sx - 10 + Math.cos(f * 1.2) * 20, GROUND_Y - 92 + Math.sin(f * 1.2) * 8, 22, 6, f * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (lm.kind === 'greatPyramid') {
      const px = lm.x - camX * 0.72;
      ctx.fillStyle = '#F5B041';
      ctx.beginPath();
      ctx.moveTo(px - 170, GROUND_Y);
      ctx.lineTo(px, GROUND_Y - 210);
      ctx.lineTo(px, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#B96F18';
      ctx.beginPath();
      ctx.moveTo(px, GROUND_Y - 210);
      ctx.lineTo(px + 170, GROUND_Y);
      ctx.lineTo(px, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      // Gleaming gold capstone
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.moveTo(px - 22, GROUND_Y - 183);
      ctx.lineTo(px, GROUND_Y - 210);
      ctx.lineTo(px + 22, GROUND_Y - 183);
      ctx.closePath();
      ctx.fill();
    } else if (lm.kind === 'parthenon') {
      const px = lm.x - camX * 0.75;
      ctx.fillStyle = 'rgba(255, 240, 248, 0.26)';
      ctx.fillRect(px - 110, GROUND_Y - 135, 220, 12);
      for (let c = 0; c < 6; c++) {
        ctx.fillRect(px - 95 + c * 36, GROUND_Y - 123, 14, 123);
      }
      ctx.beginPath();
      ctx.moveTo(px - 118, GROUND_Y - 135);
      ctx.lineTo(px, GROUND_Y - 178);
      ctx.lineTo(px + 118, GROUND_Y - 135);
      ctx.closePath();
      ctx.fill();
    } else if (lm.kind === 'duomoDome') {
      const px = lm.x - camX * 0.72;
      ctx.fillStyle = '#C85A32';
      ctx.beginPath();
      ctx.arc(px, GROUND_Y - 75, 85, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#E8DFCA';
      ctx.fillRect(px - 85, GROUND_Y - 75, 170, 75);
      ctx.fillRect(px - 12, GROUND_Y - 182, 24, 24);
    } else if (lm.kind === 'ironBridge') {
      const px = lm.x - camX * 0.78;
      ctx.strokeStyle = 'rgba(255, 175, 120, 0.25)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(px - 110, GROUND_Y, 105, Math.PI, 0);
      ctx.arc(px + 110, GROUND_Y, 105, Math.PI, 0);
      ctx.stroke();
    } else if (lm.kind === 'zeppelinSky') {
      const zx = lm.x - camX * 0.5 + Math.sin(t * 0.5) * 35;
      const zy = 88;
      ctx.fillStyle = '#C95B3C';
      ctx.beginPath();
      ctx.ellipse(zx, zy, 68, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.fillRect(zx - 18, zy + 21, 36, 8);
    } else if (lm.kind === 'holoStatues') {
      // 5 Glowing Ancestor Hologram Monuments in Year 3026!
      const friends = CHRONO_CHAPTERS.slice(0, 5);
      friends.forEach((fr, idx) => {
        const hx = sx + idx * 215;
        if (hx < -80 || hx > W + 80) return;
        // Pedestal
        ctx.fillStyle = '#19357A';
        ctx.beginPath();
        ctx.roundRect(hx - 26, GROUND_Y - 18, 52, 18, [6, 6, 0, 0]);
        ctx.fill();
        // Holo beam
        const bg = ctx.createLinearGradient(hx, GROUND_Y - 18, hx, GROUND_Y - 95);
        bg.addColorStop(0, 'rgba(0, 245, 212, 0.34)');
        bg.addColorStop(1, 'rgba(0, 245, 212, 0)');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(hx - 22, GROUND_Y - 18);
        ctx.lineTo(hx - 32, GROUND_Y - 95);
        ctx.lineTo(hx + 32, GROUND_Y - 95);
        ctx.lineTo(hx + 22, GROUND_Y - 18);
        ctx.closePath();
        ctx.fill();
        ctx.save();
        ctx.globalAlpha = 0.72;
        drawDetailedBird(ctx, {
          x: hx, y: GROUND_Y - 46, scale: 0.85, facing: 1, t,
          isHero: false, onGround: true,
          colors: { body: '#00F5D4', shadow: '#0096C7', belly: '#E0FBF9', wing: '#48CAE4', accent: '#7CF7FF' },
          outfit: fr.npc.outfit
        });
        ctx.restore();
      });
    } else if (lm.kind === 'chronoPodRestored') {
      drawChronoPodVehicle(ctx, sx, GROUND_Y - 26 + Math.sin(t * 3) * 4, 0, false, t);
    }

    ctx.restore();
  }

  function drawShrine(ch, sx, activated, t) {
    if (sx < -140 || sx > W + 140) return;
    ctx.save();
    const kind = ch.shrineMeta.kind;

    if (kind === 'hearth') {
      // Ring of basalt stones + roaring First Flame when lit!
      for (let i = -2; i <= 2; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#3E273B' : '#573852';
        ctx.beginPath();
        ctx.ellipse(sx + i * 11, GROUND_Y - 5, 10, 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (activated) {
        const flicker = Math.sin(t * 16) * 5;
        const fg = ctx.createRadialGradient(sx, GROUND_Y - 34, 6, sx, GROUND_Y - 34, 64);
        fg.addColorStop(0, 'rgba(255, 224, 102, 0.65)');
        fg.addColorStop(1, 'rgba(255, 107, 43, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(sx, GROUND_Y - 34, 64, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FF6B2B';
        ctx.beginPath();
        ctx.moveTo(sx - 20, GROUND_Y - 8);
        ctx.quadraticCurveTo(sx, GROUND_Y - 76 - flicker, sx + 20, GROUND_Y - 8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        ctx.moveTo(sx - 11, GROUND_Y - 8);
        ctx.quadraticCurveTo(sx, GROUND_Y - 52 + flicker * 0.5, sx + 11, GROUND_Y - 8);
        ctx.closePath();
        ctx.fill();
      }
    } else if (kind === 'obeliskAltar') {
      ctx.fillStyle = '#F4B942';
      ctx.beginPath();
      ctx.moveTo(sx - 18, GROUND_Y);
      ctx.lineTo(sx - 10, GROUND_Y - 82);
      ctx.lineTo(sx, GROUND_Y - 98);
      ctx.lineTo(sx + 10, GROUND_Y - 82);
      ctx.lineTo(sx + 18, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = activated ? '#00F5D4' : '#7A4918';
      ctx.beginPath();
      ctx.arc(sx, GROUND_Y - 78, 7, 0, Math.PI * 2);
      ctx.fill();
      if (activated) {
        ctx.strokeStyle = 'rgba(0, 245, 212, 0.65)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(sx, GROUND_Y - 78);
        ctx.lineTo(W + 40, GROUND_Y - 78);
        ctx.stroke();
      }
    } else if (kind === 'ornithopter') {
      // Wooden Da Vinci Launch Stand + Ornithopter that lifts into the sky when repaired!
      ctx.fillStyle = '#8C5230';
      ctx.fillRect(sx - 26, GROUND_Y - 14, 52, 14);
      const liftY = activated ? Math.min(130, shrineLaunchAnim * 55) + Math.sin(t * 3) * 8 : 0;
      const oy = GROUND_Y - 26 - liftY;
      const flap = activated ? Math.sin(t * 14) * 18 : 4;
      ctx.strokeStyle = '#FFE5B4';
      ctx.fillStyle = '#E8C58E';
      ctx.lineWidth = 3;
      // Flapping Da Vinci wings
      ctx.beginPath();
      ctx.moveTo(sx, oy);
      ctx.quadraticCurveTo(sx - 26, oy - 18 - flap, sx - 46, oy - flap);
      ctx.lineTo(sx - 12, oy + 4);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(sx, oy);
      ctx.quadraticCurveTo(sx + 26, oy - 18 - flap, sx + 46, oy - flap);
      ctx.lineTo(sx + 12, oy + 4);
      ctx.closePath();
      ctx.fill();
      // Fuselage hull
      ctx.fillStyle = '#B85D3B';
      ctx.beginPath();
      ctx.ellipse(sx, oy + 2, 18, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === 'tesla') {
      // Twin Copper Tesla Coils
      for (const dx of [-18, 18]) {
        ctx.fillStyle = '#2B3A55';
        ctx.fillRect(sx + dx - 9, GROUND_Y - 22, 18, 22);
        ctx.fillStyle = '#D97736';
        ctx.fillRect(sx + dx - 6, GROUND_Y - 68, 12, 46);
        ctx.fillStyle = activated ? '#00F5D4' : '#94A3B8';
        ctx.beginPath();
        ctx.arc(sx + dx, GROUND_Y - 72, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      if (activated) {
        ctx.strokeStyle = '#7CF7FF';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(sx - 18, GROUND_Y - 72);
        ctx.lineTo(sx, GROUND_Y - 82 + Math.sin(t * 40) * 9);
        ctx.lineTo(sx + 18, GROUND_Y - 72);
        ctx.stroke();
      }
    } else {
      // Astrolabe / Citadel Core Pedestal
      ctx.fillStyle = '#2A397E';
      ctx.beginPath();
      ctx.roundRect(sx - 20, GROUND_Y - 38, 40, 38, [8, 8, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = activated ? '#00F5D4' : '#FFC857';
      ctx.lineWidth = 3;
      ctx.save();
      ctx.translate(sx, GROUND_Y - 62);
      ctx.rotate(activated ? t * 2.2 : 0.3);
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 7, 0.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawPortal(px, open, t) {
    if (px < -120 || px > W + 120) return;
    ctx.save();
    // Ancient / Future Monolith Arch
    ctx.fillStyle = '#1B224B';
    ctx.beginPath();
    ctx.roundRect(px - 38, GROUND_Y - 108, 14, 108, [7, 7, 0, 0]);
    ctx.roundRect(px + 24, GROUND_Y - 108, 14, 108, [7, 7, 0, 0]);
    ctx.roundRect(px - 44, GROUND_Y - 118, 88, 16, 8);
    ctx.fill();

    if (open) {
      const cy = GROUND_Y - 56;
      const rg = ctx.createRadialGradient(px, cy, 6, px, cy, 56);
      rg.addColorStop(0, '#FFF7DC');
      rg.addColorStop(0.35, '#00F5D4');
      rg.addColorStop(0.75, '#7C4DFF');
      rg.addColorStop(1, 'rgba(124, 77, 255, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.ellipse(px, cy, 32, 48, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#FFF7DC';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(px, cy, 18 + Math.sin(t * 6) * 3, 32, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.beginPath();
      ctx.ellipse(px, GROUND_Y - 56, 20, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPlatform(pf, camX) {
    const sx = pf.x - camX;
    if (sx + pf.w < -40 || sx > W + 40) return;
    ctx.fillStyle = chapter.palette.ground;
    ctx.beginPath();
    ctx.roundRect(sx, pf.y, pf.w, 18, 9);
    ctx.fill();
    ctx.fillStyle = chapter.palette.groundShadow;
    ctx.beginPath();
    ctx.roundRect(sx + 2, pf.y + 10, pf.w - 4, 8, [0, 0, 8, 8]);
    ctx.fill();
    ctx.fillStyle = chapter.palette.rim;
    ctx.beginPath();
    ctx.roundRect(sx + 3, pf.y, pf.w - 6, 4.5, 3);
    ctx.fill();
  }

  function drawMissionItem(it, camX, t) {
    if (it.collected) return;
    const sx = it.x - camX;
    if (sx < -60 || sx > W + 60) return;
    const bob = Math.sin(t * 4.5 + it.x * 0.02) * 5;
    const sy = it.y + bob;

    const glow = ctx.createRadialGradient(sx, sy, 4, sx, sy, 28);
    glow.addColorStop(0, `${chapter.itemMeta.color}AA`);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, sy, 28, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = chapter.itemMeta.color;
    if (chapter.itemMeta.kind === 'tablet' || chapter.itemMeta.kind === 'scroll') {
      ctx.beginPath();
      ctx.roundRect(sx - 10, sy - 13, 20, 26, 6);
      ctx.fill();
      ctx.fillStyle = chapter.itemMeta.core;
      ctx.fillRect(sx - 6, sy - 6, 12, 3);
      ctx.fillRect(sx - 6, sy + 1, 12, 3);
    } else if (chapter.itemMeta.kind === 'gear') {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(t * 2.5);
      for (let g = 0; g < 6; g++) {
        ctx.rotate(Math.PI / 3);
        ctx.fillRect(-3, -14, 6, 28);
      }
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0B1333';
      ctx.beginPath();
      ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(sx, sy, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = chapter.itemMeta.core;
      ctx.beginPath();
      ctx.arc(sx - 2, sy - 2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawHazardEntity(hz, camX, t) {
    const sx = hz.curX - camX;
    if (sx < -80 || sx > W + 80) return;
    ctx.save();

    if (hz.kind === 'geyser') {
      const pulse = (Math.sin(t * 3.2 + (hz.phase || 0)) + 1) * 0.5;
      const activeH = 12 + pulse * hz.h;
      hz._activeH = activeH;
      ctx.fillStyle = hz.subtype === 'steam' ? 'rgba(216, 243, 255, 0.78)' : '#FF5E36';
      ctx.beginPath();
      ctx.roundRect(sx, GROUND_Y - activeH, hz.w, activeH, [12, 12, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.roundRect(sx + 7, GROUND_Y - activeH + 6, hz.w - 14, Math.max(4, activeH - 10), 6);
      ctx.fill();
    } else if (hz.kind === 'gearSaw') {
      ctx.translate(sx + hz.w / 2, GROUND_Y - hz.h * 0.35);
      ctx.rotate(-t * 4.5);
      ctx.fillStyle = '#FF4D79';
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-4, -hz.h * 0.5, 8, hz.h);
      }
      ctx.beginPath();
      ctx.arc(0, 0, hz.h * 0.36, 0, Math.PI * 2);
      ctx.fill();
    } else if (hz.kind === 'spike') {
      ctx.fillStyle = '#FF4D79';
      ctx.beginPath();
      ctx.moveTo(sx, GROUND_Y);
      ctx.lineTo(sx + hz.w * 0.5, GROUND_Y - hz.h);
      ctx.lineTo(sx + hz.w, GROUND_Y);
      ctx.closePath();
      ctx.fill();
    } else if (hz.kind === 'patrol') {
      // Cute animated Kurzgesagt Scarab / Cinder / Shield-Sentry / Spark-Bot
      ctx.fillStyle = '#FF3D68';
      ctx.beginPath();
      ctx.arc(sx, hz.curY, 15, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#9E143B';
      ctx.fillRect(sx - 15, hz.curY, 30, 8);
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(sx + hz.dir * 6, hz.curY - 5, 3.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (hz.kind === 'aerial') {
      ctx.fillStyle = '#FF4D79';
      ctx.beginPath();
      ctx.ellipse(sx, hz.curY, 17, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#00F5D4';
      ctx.beginPath();
      ctx.arc(sx, hz.curY, 5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function hurtPlayer(knockDir) {
    if (player.invuln > 0) return;
    player.hearts--;
    player.invuln = 1.3;
    shakeTimer = reducedMotion ? 0 : 0.28;
    player.vy = -340;
    player.vx = knockDir * 210;
    spawnParticles(player.x, player.y, '#FF4D79', 16, 180);
    addFloatText(player.x, player.y - 34, '-1 ❤️', '#FF5E7E');
    if (audio?.playQuizWrong) audio.playQuizWrong();

    if (player.hearts <= 0) {
      // Forgiving checkpoint respawn beside NPC camp (keep collected artifacts!)
      player.hearts = 4;
      player.x = 240;
      player.y = GROUND_Y - 26;
      player.vx = 0;
      player.vy = 0;
      resetScarf();
      addFloatText(player.x, player.y - 44, '🛡️ Respawned at Camp!', '#4DC7EB');
    }
    updateHUD();
  }

  // ==========================================================================
  // MAIN GAME LOOP
  // ==========================================================================
  function jumpPress() {
    if (mode === 'cutscene') {
      advanceCutscene();
      return;
    }
    if (mode === 'dialogue') {
      advanceDialogue();
      return;
    }
    if (player.onGround || player.coyote > 0) {
      player.vy = -545;
      player.onGround = false;
      player.coyote = 0;
      player.jumps = 1;
      spawnParticles(player.x, player.y + 22, chapter.palette.rim, 7, 100);
      if (audio?.playClick) audio.playClick();
    } else if (player.jumps < 2) {
      player.vy = -495;
      player.jumps = 2;
      player.jetBurstTimer = 0.28;
      spawnParticles(player.x - player.facing * 12, player.y + 10, '#00F5D4', 12, 140);
      if (audio?.playClick) audio.playClick();
    }
  }

  function loop(ts) {
    if (!active) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const t = ts / 1000;

    if (mode === 'cutscene') {
      drawCutsceneFrame(t, dt);
      rafId = requestAnimationFrame(loop);
      return;
    }

    // Update world timers
    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.jetBurstTimer > 0) player.jetBurstTimer = Math.max(0, player.jetBurstTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    if (bannerTimer > 0) bannerTimer = Math.max(0, bannerTimer - dt);
    if (shrineLaunchAnim > 0) shrineLaunchAnim += dt;

    if (mode === 'play') {
      // Horizontal movement with crisp acceleration
      const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      const targetVx = moveDir * 255;
      player.vx += (targetVx - player.vx) * Math.min(1, dt * 15);
      if (Math.abs(player.vx) < 2) player.vx = 0;
      if (moveDir !== 0) player.facing = moveDir;

      // Gravity + Aether Glide when holding jump while descending
      player.gliding = keys.jumpHeld && !player.onGround && player.vy > 0;
      const grav = player.gliding ? (save.aetherGlide ? 340 : 680) : 1380;
      player.vy += grav * dt;
      if (player.gliding) {
        player.vy = Math.min(player.vy, save.aetherGlide ? 95 : 175);
      }

      const prevBottom = player.y + 26;
      player.x = Math.max(40, Math.min(chapter.worldWidth - 40, player.x + player.vx * dt));
      player.y += player.vy * dt;

      // Platform & Ground one-way collisions
      let landed = false;
      if (player.vy >= 0) {
        for (const pf of chapter.platforms) {
          if (player.x + 12 > pf.x && player.x - 12 < pf.x + pf.w) {
            if (prevBottom <= pf.y + 10 && player.y + 26 >= pf.y) {
              player.y = pf.y - 26;
              player.vy = 0;
              landed = true;
              break;
            }
          }
        }
      }
      if (player.y >= GROUND_Y - 26) {
        player.y = GROUND_Y - 26;
        player.vy = 0;
        landed = true;
      }

      if (landed) {
        player.onGround = true;
        player.coyote = 0.11;
        player.jumps = 0;
        player.gliding = false;
      } else {
        player.onGround = false;
        player.coyote = Math.max(0, player.coyote - dt);
      }

      // Collect Primary Mission Artifacts
      for (const it of items) {
        if (it.collected) continue;
        if (Math.hypot(player.x - it.x, player.y - it.y) < 34) {
          it.collected = true;
          save.score += 100;
          persistSave();
          spawnParticles(it.x, it.y, chapter.itemMeta.color, 18, 170);
          const got = getCollectedCount();
          if (got >= items.length) {
            if (questStage === 'talk_npc' || questStage === 'collect') {
              questStage = 'activate_shrine';
            }
            addFloatText(it.x, it.y - 18, `ALL 3 ${chapter.itemMeta.plural.toUpperCase()}! Return to ${chapter.npc.name}!`, '#00F5D4');
            if (audio?.playEggFound) audio.playEggFound();
          } else {
            if (questStage === 'talk_npc') questStage = 'collect';
            addFloatText(it.x, it.y - 18, `${chapter.itemMeta.name} (${got}/${items.length}) +100`, '#FFC857');
            if (audio?.playQuizCorrect) audio.playQuizCorrect();
          }
          updateHUD();
        }
      }

      // Collect Golden Chrono-Motes
      for (const m of motes) {
        if (m.collected) continue;
        if (Math.hypot(player.x - m.x, player.y - m.y) < 26) {
          m.collected = true;
          save.score += 20;
          persistSave();
          spawnParticles(m.x, m.y, '#FFC857', 6, 90);
          addFloatText(m.x, m.y - 12, '+20', '#FFE066');
          scoreEl.textContent = String(Math.floor(save.score));
        }
      }

      // Update & Check Hazards
      for (const hz of hazards) {
        if (hz.kind === 'patrol') {
          hz.curX += hz.dir * hz.spd * dt;
          if (hz.curX > hz.maxX) { hz.curX = hz.maxX; hz.dir = -1; }
          if (hz.curX < hz.minX) { hz.curX = hz.minX; hz.dir = 1; }
          if (Math.abs(player.x - hz.curX) < 24 && Math.abs((player.y + 12) - hz.curY) < 24) {
            hurtPlayer(player.x < hz.curX ? -1 : 1);
          }
        } else if (hz.kind === 'aerial') {
          hz.curY = hz.baseY + Math.sin(t * hz.spd) * hz.amp;
          if (Math.hypot(player.x - hz.curX, player.y - hz.curY) < 26) {
            hurtPlayer(player.x < hz.curX ? -1 : 1);
          }
        } else if (hz.kind === 'geyser') {
          const ah = hz._activeH || 20;
          if (ah > 26 && player.x + 10 > hz.x && player.x - 10 < hz.x + hz.w && player.y + 22 > GROUND_Y - ah) {
            hurtPlayer(player.x < hz.x + hz.w / 2 ? -1 : 1);
          }
        } else if (hz.kind === 'gearSaw' || hz.kind === 'spike') {
          const cx = hz.x + hz.w / 2;
          const cy = GROUND_Y - hz.h * 0.45;
          if (Math.hypot(player.x - cx, player.y - cy) < 25) {
            hurtPlayer(player.x < cx ? -1 : 1);
          }
        }
      }
    } else if (mode === 'dialogue' && dialogue) {
      const line = dialogue.lines[dialogue.idx];
      renderSpeakerPortrait(dlgPortrait, line.speaker, chapter, t);
    }

    updateScarf(dt, t);

    // Smooth camera follow with look-ahead
    const targetCam = Math.max(0, Math.min(chapter.worldWidth - W, player.x - W * 0.38 + player.facing * 55));
    cameraX += (targetCam - cameraX) * Math.min(1, dt * 8);

    // ========================================================================
    // RENDER WORLD SCENE
    // ========================================================================
    ctx.save();
    if (shakeTimer > 0) {
      const mag = shakeTimer * 20;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    drawBackdrop(chapter, cameraX, t);

    // Era Landmarks
    chapter.landmarks.forEach((lm) => drawLandmark(lm, cameraX, t));

    // Platforms
    chapter.platforms.forEach((pf) => drawPlatform(pf, cameraX));

    // Shrine & Temporal Rift Portal
    drawShrine(chapter, chapter.shrineMeta.x - cameraX, questStage === 'enter_portal', t);
    drawPortal(chapter.portalX - cameraX, questStage === 'enter_portal', t);

    // Golden Chrono-Motes
    for (const m of motes) {
      if (m.collected) continue;
      const mx = m.x - cameraX;
      if (mx < -20 || mx > W + 20) continue;
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.arc(mx, m.y + Math.sin(t * 5 + m.x) * 2.5, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(mx - 1.5, m.y - 1.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Primary Mission Artifacts
    items.forEach((it) => drawMissionItem(it, cameraX, t));

    // Hazards
    hazards.forEach((hz) => drawHazardEntity(hz, cameraX, t));

    // Side Character NPC
    const npcScreenX = chapter.npc.x - cameraX;
    if (npcScreenX > -90 && npcScreenX < W + 90) {
      const npcFacing = player.x < chapter.npc.x ? -1 : 1;
      const npcTalking = mode === 'dialogue' && dialogue && !dialogue.lines[dialogue.idx].speaker.startsWith('Chrono-Pip');
      drawDetailedBird(ctx, {
        x: npcScreenX,
        y: GROUND_Y - 26,
        scale: 1.12,
        facing: npcFacing,
        t,
        onGround: true,
        isHero: false,
        talking: npcTalking,
        colors: chapter.npc.colors,
        outfit: chapter.npc.outfit
      });
      // NPC nameplate pill
      ctx.fillStyle = 'rgba(8, 15, 38, 0.75)';
      ctx.beginPath();
      ctx.roundRect(npcScreenX - 46, GROUND_Y - 72, 92, 18, 9);
      ctx.fill();
      ctx.fillStyle = '#FFC857';
      ctx.font = 'bold 10.5px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(chapter.npc.name, npcScreenX, GROUND_Y - 59);
    }

    // Hero Bird: Chrono-Pip!
    const pipTalking = mode === 'dialogue' && dialogue && dialogue.lines[dialogue.idx].speaker.startsWith('Chrono-Pip');
    const screenScarf = player.scarf.map((n) => ({ x: n.x - cameraX, y: n.y }));
    drawDetailedBird(ctx, {
      x: player.x - cameraX,
      y: player.y,
      scale: 1.08,
      facing: player.facing,
      t,
      vx: player.vx,
      vy: player.vy,
      onGround: player.onGround,
      isHero: true,
      talking: pipTalking,
      jetting: player.jetBurstTimer > 0,
      gliding: player.gliding,
      hurtFlash: player.invuln > 0,
      scarfNodes: screenScarf
    });

    // Ambient era atmospheric motes
    ctx.fillStyle = `${chapter.palette.mote}55`;
    for (const am of ambientMotes) {
      const ax = ((am.x - cameraX * 0.65 + (reducedMotion ? 0 : t * am.spd)) % W + W) % W;
      const ay = ((am.y - (reducedMotion ? 0 : t * 8)) % GROUND_Y + GROUND_Y) % GROUND_Y;
      ctx.beginPath();
      ctx.arc(ax, ay, am.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Burst Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 380 * dt;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x - cameraX, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating Feedback Labels
    ctx.font = 'bold 14px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
      ft.y -= 38 * dt;
      ctx.globalAlpha = Math.min(1, ft.life * 1.5);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x - cameraX, ft.y);
    }
    ctx.globalAlpha = 1;

    // Interactive Prompt Pill & On-Screen Action Button Sync
    const inter = getNearbyInteraction();
    if (inter) {
      actBtn.disabled = inter.type === 'shrine_hint';
      actBtn.textContent = inter.label.replace('[E] ', '');
      const ix = Math.max(95, Math.min(W - 95, inter.x - cameraX));
      const iy = inter.y + Math.sin(t * 5) * 3;
      ctx.font = 'bold 12.5px Fredoka, sans-serif';
      const tw = ctx.measureText(inter.label).width + 26;
      ctx.fillStyle = 'rgba(7, 14, 36, 0.9)';
      ctx.beginPath();
      ctx.roundRect(ix - tw / 2, iy - 15, tw, 28, 14);
      ctx.fill();
      ctx.strokeStyle = '#00F5D4';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#FFF7DC';
      ctx.textAlign = 'center';
      ctx.fillText(inter.label, ix, iy + 3);
    } else {
      actBtn.disabled = mode !== 'dialogue';
      actBtn.textContent = mode === 'dialogue' ? '▶ Continue [E]' : '✨ Interact [E]';
    }

    // Waypoint Compass Pill (guides player toward next target if off-screen)
    if (mode === 'play') {
      let targetX = chapter.npc.x;
      let targetName = chapter.npc.name;
      if (questStage === 'collect') {
        const nextIt = items.find((i) => !i.collected);
        if (nextIt) { targetX = nextIt.x; targetName = chapter.itemMeta.name; }
      } else if (questStage === 'activate_shrine') {
        targetX = chapter.shrineMeta.x;
        targetName = chapter.shrineMeta.name;
      } else if (questStage === 'enter_portal') {
        targetX = chapter.portalX;
        targetName = 'Temporal Rift';
      }
      const screenTX = targetX - cameraX;
      if (screenTX < 30 || screenTX > W - 30) {
        const isRight = screenTX > W - 30;
        const wx = isRight ? W - 118 : 118;
        const label = isRight ? `${targetName} →` : `← ${targetName}`;
        ctx.fillStyle = 'rgba(10, 18, 46, 0.82)';
        ctx.beginPath();
        ctx.roundRect(wx - 92, 16, 184, 26, 13);
        ctx.fill();
        ctx.fillStyle = '#7CF7FF';
        ctx.font = 'bold 11.5px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(label, wx, 33);
      }
    }

    // Chapter Title Banner
    if (bannerTimer > 0) {
      ctx.globalAlpha = Math.min(1, bannerTimer * 1.3);
      ctx.fillStyle = 'rgba(9, 15, 40, 0.88)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 230, 18, 460, 38, 19);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.font = 'bold 14.5px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, W / 2, 42);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    rafId = requestAnimationFrame(loop);
  }

  // ==========================================================================
  // INPUT & BUTTON WIRING
  // ==========================================================================
  function bindHoldButton(btn, keyName) {
    const down = (e) => {
      e.preventDefault();
      keys[keyName] = true;
      btn.classList.add('is-pressed');
      if (keyName === 'jumpHeld') jumpPress();
    };
    const up = () => {
      keys[keyName] = false;
      btn.classList.remove('is-pressed');
    };
    btn.addEventListener('pointerdown', down);
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointerleave', up);
    btn.addEventListener('pointercancel', up);
  }

  bindHoldButton(modal.querySelector('#kz-btn-left'), 'left');
  bindHoldButton(modal.querySelector('#kz-btn-right'), 'right');
  bindHoldButton(modal.querySelector('#kz-btn-jump'), 'jumpHeld');
  actBtn.addEventListener('click', triggerInteraction);

  canvas.addEventListener('pointerdown', (e) => {
    if (mode === 'cutscene' || mode === 'dialogue') {
      triggerInteraction();
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * W + cameraX;
    if (Math.abs(clickX - chapter.npc.x) < 65 && Math.abs(player.x - chapter.npc.x) < 280) {
      player.x = chapter.npc.x - 52;
      player.facing = 1;
      triggerInteraction();
      return;
    }
    if (getNearbyInteraction() && Math.abs(clickX - player.x) < 160) {
      triggerInteraction();
    } else {
      jumpPress();
    }
  });

  modal.querySelector('#kz-cut-next').addEventListener('click', advanceCutscene);
  modal.querySelector('#kz-cut-skip').addEventListener('click', () => {
    if (!cutscene) return;
    const done = cutscene.onDone;
    stopCutscene();
    if (done) done();
  });

  modal.querySelector('#kz-chrono-replay-intro').addEventListener('click', () => {
    startCutscene(CHRONO_CUTSCENES.intro, () => loadChapter(0));
  });

  modal.querySelector('#kz-run-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') {
      close();
      return;
    }
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = true;
    if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      if (!e.repeat) jumpPress();
      keys.jumpHeld = true;
    }
    if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && !e.repeat) {
      e.preventDefault();
      triggerInteraction();
    }
  });

  document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.right = false;
    if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.jumpHeld = false;
  });

  function open() {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (audio?.playModalOpen) audio.playModalOpen();

    active = true;
    lastTs = performance.now();
    loadChapter(save.currentChapter || 0);

    if (!save.seenIntro) {
      save.seenIntro = true;
      persistSave();
      startCutscene(CHRONO_CUTSCENES.intro, () => loadChapter(0));
    }

    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  }

  function close() {
    active = false;
    keys.left = false;
    keys.right = false;
    keys.jumpHeld = false;
    if (rafId) cancelAnimationFrame(rafId);
    modal.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  return { open, close };
}
