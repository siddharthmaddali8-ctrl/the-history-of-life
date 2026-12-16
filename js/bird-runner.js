// "Chrono-Bird: Odyssey Through Time" — Story-Driven Kurzgesagt Time-Travel Adventure
// Replaces the endless runner with a 6-chapter narrative platforming & exploration odyssey:
// - Animated Canvas cutscenes (Prologue crash-landing, Inter-era wormhole warps, Year 3026 Epilogue)
// - Ultra-detailed outlineless Kurzgesagt hero avatar (Chrono-Pip) with trailing physics scarf,
//   brass-and-cyan chrono-goggles, plasma jetpack, multi-feather articulated wings, tracking eyes & beak
// - 6 fully voiced/illustrated side characters with RPG dialogue boxes, portraits, lore choices & riddles
// - Handcrafted 2260px side-scrolling era dioramas, landmarks, shrines, hazards & mission trackers

import { CHRONO_LORE_CODEX, CHRONO_CUTSCENES, CHRONO_CHAPTERS } from './chrono-quest-data.js?v=5';
import {
  HISTORICAL_BOONS,
  SANCTUARY_UPGRADES,
  SANCTUARY_NPCS,
  pickThreeBoons,
  getUpgradeCost,
  getBossPhase2Mode,
  drawPhase2ArenaOverlay,
  computePantheonRank,
  formatSplitTime,
  drawGhostPip
} from './chrono-aaa-systems.js?v=1';
import {
  drawFilmGrain,
  drawChronoPodVehicle,
  drawWorldBackdrop,
  drawWorldLandmark,
  drawWorldPlatform,
  drawWorldShrine,
  drawWorldPortal,
  drawWorldMissionItem,
  drawWorldHazard,
  drawBossEntity,
  drawBossHud,
  drawBrazier,
  drawStasisSuspect,
  drawArenaPylon,
  drawProjectile,
  drawBouncePad,
  drawMinionEntity,
  drawHeartPickup
} from './chrono-world-art.js?v=6';

const HIGH_SCORE_KEY = 'history_of_life_runner_best_v2';
const SAVE_STATE_KEY = 'history_of_life_chrono_save_v1';

function loadSaveState() {
  const fallback = {
    unlockedChapter: 0,
    currentChapter: 0,
    completedChapters: [],
    aetherGlide: false,
    seenIntro: false,
    score: 0,
    shards: 120,
    upgrades: {},
    activeBoons: [],
    pantheonBestMs: null,
    pantheonBestRank: null,
    pantheonNoHit: false,
    pantheonGhost: []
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
      score: Math.max(0, Number(parsed.score || 0)),
      shards: Math.max(0, Number(parsed.shards ?? 120)),
      upgrades: parsed.upgrades && typeof parsed.upgrades === 'object' ? parsed.upgrades : {},
      activeBoons: Array.isArray(parsed.activeBoons) ? parsed.activeBoons : [],
      pantheonBestMs: typeof parsed.pantheonBestMs === 'number' ? parsed.pantheonBestMs : null,
      pantheonBestRank: parsed.pantheonBestRank || null,
      pantheonNoHit: Boolean(parsed.pantheonNoHit),
      pantheonGhost: Array.isArray(parsed.pantheonGhost) ? parsed.pantheonGhost : []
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
    .kz-aaa-overlay {
      position: absolute;
      inset: 12px;
      z-index: 12;
      border-radius: 18px;
      background: rgba(8, 13, 34, 0.96);
      border: 1px solid rgba(255, 247, 220, 0.18);
      padding: 16px 20px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 12px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.78);
    }
    .kz-aaa-overlay[hidden] { display: none; }
    .kz-aaa-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .kz-aaa-title { margin: 0; font-family: var(--font-display, 'Fredoka', sans-serif); font-size: 1.12rem; color: #ffe066; }
    .kz-aaa-sub { margin: 2px 0 0; font-size: 0.78rem; color: #b7ccf2; }
    .kz-aaa-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .kz-aaa-card {
      background: rgba(24, 34, 72, 0.78);
      border: 1px solid rgba(255, 247, 220, 0.14);
      border-radius: 14px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
      text-align: left;
      color: #f1f8ff;
      transition: transform 0.15s ease, border-color 0.15s ease, background 0.15s ease;
    }
    .kz-aaa-card:hover { transform: translateY(-2px); border-color: #00f5d4; background: rgba(34, 48, 98, 0.9); }
    .kz-aaa-npc-row { display: flex; gap: 8px; flex-wrap: wrap; }
    .kz-aaa-npc-pill {
      border: 1px solid rgba(255, 247, 220, 0.16);
      background: rgba(22, 32, 68, 0.8);
      color: #fff7dc;
      border-radius: 999px;
      padding: 6px 12px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.76rem;
      cursor: pointer;
    }
    .kz-aaa-npc-pill.is-active { background: rgba(255, 200, 87, 0.25); border-color: #ffc857; color: #ffe066; }
    .kz-aaa-quote {
      background: rgba(14, 22, 52, 0.86);
      border-left: 3px solid #ffc857;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 0.82rem;
      color: #e6f0ff;
    }
    @media (max-width: 720px) { .kz-aaa-grid { grid-template-columns: 1fr; } }
    .kz-chrono-chapters {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: thin;
      margin-top: 8px;
      padding-bottom: 7px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.09);
    }
    .kz-chap-btn {
      flex-shrink: 0;
      white-space: nowrap;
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
    /* Lore Codex Overlay Drawer */
    .kz-codex-overlay {
      position: absolute;
      inset: 0;
      z-index: 12;
      display: flex;
      gap: 14px;
      padding: 16px;
      background: linear-gradient(158deg, rgba(9, 12, 34, 0.96), rgba(18, 12, 46, 0.97));
      backdrop-filter: blur(10px);
    }
    .kz-codex-overlay[hidden] { display: none; }
    .kz-codex-list {
      width: 255px;
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .kz-codex-tab {
      border: 0;
      border-radius: 12px;
      padding: 9px 11px;
      text-align: left;
      background: rgba(255, 255, 255, 0.06);
      color: #c5d7f5;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      cursor: pointer;
      transition: background 0.14s ease, transform 0.14s ease;
    }
    .kz-codex-tab:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.13);
      transform: translateX(2px);
    }
    .kz-codex-tab.is-active {
      background: linear-gradient(135deg, rgba(155, 92, 255, 0.36), rgba(0, 245, 212, 0.22));
      color: #fff7dc;
      box-shadow: inset 0 0 0 1px rgba(124, 247, 255, 0.4);
    }
    .kz-codex-tab:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
    .kz-codex-reader {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 14px 18px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.04);
      box-shadow: inset 0 0 0 1px rgba(255, 247, 220, 0.1);
      overflow-y: auto;
    }
    .kz-codex-code {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.74rem;
      letter-spacing: 0.08em;
      color: #00f5d4;
      text-transform: uppercase;
    }
    .kz-codex-h3 {
      margin: 4px 0 2px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.25rem;
      color: #ffc857;
    }
    .kz-codex-sub {
      margin: 0 0 12px;
      font-size: 0.82rem;
      color: #9eb9e6;
    }
    .kz-codex-p {
      margin: 0 0 10px;
      font-size: 0.9rem;
      line-height: 1.5;
      color: #eef5ff;
    }
    @media (max-width: 700px) {
      .kz-codex-overlay { flex-direction: column; padding: 10px; }
      .kz-codex-list { width: 100%; max-height: 115px; flex-direction: row; overflow-x: auto; }
      .kz-codex-tab { min-width: 165px; }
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

  if (chapter.bossConfig && speakerName === chapter.bossConfig.name) {
    pctx.save();
    pctx.translate(pw * 0.5, ph * 0.56);
    pctx.scale(0.62, 0.62);
    drawBossEntity(pctx, { ...chapter.bossConfig, x: 0, y: 0, facing: 1, hitFlash: 0, stunTimer: 0, defeated: false }, 0, t, 400);
    pctx.restore();
    return;
  }

  const matchedSuspect = (chapter.suspects || []).find((s) => s.name === speakerName);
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
    colors: isPip ? null : (matchedSuspect ? matchedSuspect.colors : chapter.npc.colors),
    outfit: isPip ? 'chrono' : (matchedSuspect ? matchedSuspect.outfit : chapter.npc.outfit)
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
        <div style="display:flex;gap:6px;align-items:center;flex-shrink:0;flex-wrap:wrap">
          <button type="button" class="kz-chap-btn" id="kz-chrono-sanctuary-btn" title="Visit the Chrono-Pod Sanctuary Campfire & Shard Upgrades" style="background:rgba(255,200,87,0.24);color:#ffe066">🏕️ Sanctuary</button>
          <button type="button" class="kz-chap-btn" id="kz-chrono-pantheon-btn" title="Pantheon of Time: 10-Boss Rush with Split Timer & PB Ghost" style="background:rgba(255,77,121,0.26);color:#ffd6e0">🏛️ Pantheon</button>
          <button type="button" class="kz-chap-btn" id="kz-chrono-codex-btn" title="Read Classified Order of the Stolen Hour Dossiers" style="background:rgba(155,92,255,0.28);color:#e9d5ff">📖 Codex</button>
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
          <span class="kz-runner-pill" id="kz-run-boons" hidden></span>
          <span class="kz-runner-pill" id="kz-run-shards" style="color:#7cf7ff">💎 <strong id="kz-run-shards-val">120</strong></span>
          <span class="kz-runner-pill" id="kz-run-glide-badge" hidden>🪶 Aether Glide</span>
          <span class="kz-runner-pill">Score: <strong id="kz-run-score">0</strong></span>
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

        <div class="kz-codex-overlay" id="kz-codex-overlay" hidden></div>
        <div class="kz-aaa-overlay" id="kz-aaa-overlay" hidden></div>
      </div>

      <div class="kz-chrono-controls">
        <div class="kz-touch-pad">
          <button type="button" class="kz-ctrl-btn" id="kz-btn-left">◀ Left</button>
          <button type="button" class="kz-ctrl-btn" id="kz-btn-right">Right ▶</button>
          <button type="button" class="kz-ctrl-btn" id="kz-btn-jump">▲ Jump / Jet</button>
          <button type="button" class="kz-ctrl-btn" id="kz-btn-pulse" style="background:linear-gradient(135deg,#ff5e7e,#ffc857);color:#160c36">⚡ Pulse [F]</button>
          <button type="button" class="kz-ctrl-btn is-action" id="kz-btn-act" disabled>✨ Interact [E]</button>
        </div>
        <div class="kz-runner-keys">
          <span><kbd>A</kbd><kbd>D</kbd> Move</span>
          <span><kbd>Space</kbd>/<kbd>W</kbd> Jump &amp; Glide</span>
          <span><kbd>F</kbd> Chrono-Pulse Attack</span>
          <span><kbd>E</kbd> Talk &amp; Trigger</span>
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
  const codexOverlay = modal.querySelector('#kz-codex-overlay');
  const aaaOverlay = modal.querySelector('#kz-aaa-overlay');
  const boonsEl = modal.querySelector('#kz-run-boons');
  const shardsValEl = modal.querySelector('#kz-run-shards-val');
  let activeCodexId = CHRONO_LORE_CODEX[0].id;
  let activeSanctuaryNpcId = SANCTUARY_NPCS[0].id;
  let bossHitCounter = 0;

  // Pantheon of Time Boss Rush state
  const BOSS_CHAPTER_INDICES = CHRONO_CHAPTERS.filter((c) => Boolean(c.bossConfig)).map((c) => c.index);
  const pantheon = {
    active: false,
    step: 0,
    startMs: 0,
    hitsTaken: 0,
    recording: [],
    recordAcc: 0
  };

  function hasBoon(id) {
    return Array.isArray(save.activeBoons) && save.activeBoons.includes(id);
  }
  function getUpgradeLevel(id) {
    return Number((save.upgrades && save.upgrades[id]) || 0);
  }
  function awardShards(base) {
    const lensMult = 1 + getUpgradeLevel('shard-lens') * 0.4 + (hasBoon('ada-overclock') ? 0.5 : 0);
    const gained = Math.round(base * lensMult);
    save.shards = (save.shards || 0) + gained;
    if (shardsValEl) shardsValEl.textContent = String(save.shards);
    return gained;
  }

  function openBoonDraft(onDone) {
    const choices = pickThreeBoons(save.activeBoons);
    aaaOverlay.hidden = false;
    codexOverlay.hidden = true;
    aaaOverlay.innerHTML = `
      <div class="kz-aaa-head">
        <div>
          <h3 class="kz-aaa-title">✨ Historical Relic Shrine — Choose 1 of 3 Era Boons</h3>
          <p class="kz-aaa-sub">Rescued pioneers forge a relic for Chrono-Pip’s build (active across chapters!).</p>
        </div>
        <button type="button" class="kz-chrono-close" id="kz-boon-skip">Skip</button>
      </div>
      <div class="kz-aaa-grid">
        ${choices.map((b) => `
          <button type="button" class="kz-aaa-card" data-boon="${b.id}" style="border-color:${b.color}55">
            <div style="font-size:1.5rem">${b.icon}</div>
            <strong style="color:${b.color};font-family:Fredoka,sans-serif;font-size:0.95rem">${b.name}</strong>
            <span style="font-size:0.72rem;color:#9bb4e0">${b.patron}</span>
            <p style="margin:4px 0 0;font-size:0.78rem;line-height:1.4;color:#e6f0ff">${b.desc}</p>
          </button>
        `).join('')}
      </div>
    `;
    aaaOverlay.querySelectorAll('[data-boon]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.boon;
        if (!save.activeBoons.includes(id)) save.activeBoons.push(id);
        persistSave();
        aaaOverlay.hidden = true;
        const picked = HISTORICAL_BOONS.find((x) => x.id === id);
        if (picked) {
          bannerText = `${picked.icon} RELIC EQUIPPED: ${picked.name.toUpperCase()}!`;
          bannerTimer = 3.0;
        }
        if (audio?.playEggFound) audio.playEggFound();
        updateHUD();
        if (onDone) onDone();
      });
    });
    aaaOverlay.querySelector('#kz-boon-skip')?.addEventListener('click', () => {
      aaaOverlay.hidden = true;
      if (onDone) onDone();
    });
  }

  function openSanctuaryHub() {
    codexOverlay.hidden = true;
    aaaOverlay.hidden = false;
    const cleared = save.completedChapters.length;
    const npc = SANCTUARY_NPCS.find((n) => n.id === activeSanctuaryNpcId) || SANCTUARY_NPCS[0];
    const quote = npc.lines[cleared % npc.lines.length];

    aaaOverlay.innerHTML = `
      <div class="kz-aaa-head">
        <div>
          <h3 class="kz-aaa-title">🏕️ Chrono-Pod Sanctuary — Campfire &amp; Shard Forge</h3>
          <p class="kz-aaa-sub">Spend Time Shards (💎 ${save.shards}) on permanent upgrades &amp; chat with rescued pioneers.</p>
        </div>
        <button type="button" class="kz-chrono-close" id="kz-sanc-close">✕ Return to Era</button>
      </div>
      <div class="kz-aaa-npc-row">
        ${SANCTUARY_NPCS.map((n) => {
          const unlocked = cleared >= n.unlockAt || save.unlockedChapter >= n.unlockAt;
          return `<button type="button" class="kz-aaa-npc-pill ${n.id === npc.id ? 'is-active' : ''}" data-sanc-npc="${n.id}" ${unlocked ? '' : 'disabled style="opacity:0.45"'}>${unlocked ? n.icon : '🔒'} ${n.name}</button>`;
        }).join('')}
      </div>
      <div class="kz-aaa-quote">
        <strong style="color:${npc.color}">${npc.icon} ${npc.name} (${npc.era}):</strong> “${quote}”
      </div>
      <div class="kz-aaa-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
        ${SANCTUARY_UPGRADES.map((u) => {
          const lvl = getUpgradeLevel(u.id);
          const cost = getUpgradeCost(u, lvl);
          const canBuy = cost !== null && save.shards >= cost;
          return `
            <button type="button" class="kz-aaa-card" data-upg="${u.id}" ${canBuy ? '' : 'style="opacity:0.72"'}>
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="color:#fff7dc;font-family:Fredoka,sans-serif">${u.icon} ${u.name}</strong>
                <span style="font-size:0.74rem;color:#7cf7ff">Lv ${lvl}/${u.maxLevel}</span>
              </div>
              <p style="margin:2px 0;font-size:0.76rem;color:#b7ccf2">${u.desc}</p>
              <span style="font-size:0.76rem;font-weight:700;color:${cost === null ? '#00f5d4' : canBuy ? '#ffe066' : '#ff5e7e'}">
                ${cost === null ? '✓ MAXED OUT' : `💎 ${cost} Shards`}
              </span>
            </button>
          `;
        }).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:2px">
        <span style="font-size:0.76rem;color:#b7ccf2">Active Boons (${save.activeBoons.length}): ${save.activeBoons.map((id) => HISTORICAL_BOONS.find((b) => b.id === id)?.icon || '').join(' ') || 'None yet'}</span>
        <div style="display:flex;gap:8px">
          <button type="button" class="kz-dlg-btn" id="kz-sanc-boon-btn">✨ Draft Relic Boon</button>
          ${save.activeBoons.length ? '<button type="button" class="kz-dlg-btn is-secondary" id="kz-sanc-reset-boons">Reset Boons</button>' : ''}
        </div>
      </div>
    `;

    aaaOverlay.querySelector('#kz-sanc-close')?.addEventListener('click', () => { aaaOverlay.hidden = true; });
    aaaOverlay.querySelectorAll('[data-sanc-npc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSanctuaryNpcId = btn.dataset.sancNpc;
        if (audio?.playClick) audio.playClick();
        openSanctuaryHub();
      });
    });
    aaaOverlay.querySelectorAll('[data-upg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const upg = SANCTUARY_UPGRADES.find((x) => x.id === btn.dataset.upg);
        if (!upg) return;
        const lvl = getUpgradeLevel(upg.id);
        const cost = getUpgradeCost(upg, lvl);
        if (cost === null || save.shards < cost) {
          if (audio?.playQuizWrong) audio.playQuizWrong();
          return;
        }
        save.shards -= cost;
        save.upgrades[upg.id] = lvl + 1;
        player.maxHearts = 4 + getUpgradeLevel('extra-heart');
        player.hearts = player.maxHearts;
        persistSave();
        if (audio?.playEggFound) audio.playEggFound();
        updateHUD();
        openSanctuaryHub();
      });
    });
    aaaOverlay.querySelector('#kz-sanc-boon-btn')?.addEventListener('click', () => openBoonDraft());
    aaaOverlay.querySelector('#kz-sanc-reset-boons')?.addEventListener('click', () => {
      save.activeBoons = [];
      persistSave();
      updateHUD();
      openSanctuaryHub();
    });
  }

  function startPantheonRush() {
    codexOverlay.hidden = true;
    aaaOverlay.hidden = true;
    pantheon.active = true;
    pantheon.step = 0;
    pantheon.startMs = performance.now();
    pantheon.hitsTaken = 0;
    pantheon.recording = [];
    pantheon.recordAcc = 0;
    loadPantheonBoss(0);
  }

  function loadPantheonBoss(stepIdx) {
    const chIdx = BOSS_CHAPTER_INDICES[stepIdx];
    loadChapter(chIdx);
    if (boss) {
      player.x = Math.max(120, boss.arenaMinX + 40);
      cameraX = Math.max(0, player.x - 240);
      boss.active = true;
      boss._confronted = true;
      questStage = 'mission_active';
      bannerText = `🏛️ PANTHEON ${stepIdx + 1}/${BOSS_CHAPTER_INDICES.length}: ${boss.name.toUpperCase()}!`;
      bannerTimer = 2.6;
    }
    updateHUD();
  }

  function finishPantheonVictory() {
    const elapsedMs = performance.now() - pantheon.startMs;
    const rankInfo = computePantheonRank(elapsedMs, pantheon.hitsTaken);
    const isNewPB = save.pantheonBestMs === null || elapsedMs < save.pantheonBestMs;
    if (isNewPB) {
      save.pantheonBestMs = Math.round(elapsedMs);
      save.pantheonBestRank = rankInfo.rank;
      save.pantheonGhost = pantheon.recording.slice(0, 900);
    }
    if (pantheon.hitsTaken === 0) save.pantheonNoHit = true;
    const bonusShards = awardShards(300);
    pantheon.active = false;
    persistSave();
    updateHUD();

    aaaOverlay.hidden = false;
    aaaOverlay.innerHTML = `
      <div class="kz-aaa-head">
        <div>
          <h3 class="kz-aaa-title">${rankInfo.medal} PANTHEON OF TIME CONQUERED — RANK ${rankInfo.rank}!</h3>
          <p class="kz-aaa-sub">${rankInfo.label} · All 10 Cult Bosses defeated back-to-back!</p>
        </div>
        <button type="button" class="kz-chrono-close" id="kz-pan-close">✕ Close</button>
      </div>
      <div class="kz-aaa-grid">
        <div class="kz-aaa-card" style="cursor:default">
          <span style="font-size:0.74rem;color:#9bb4e0">FINAL TIME</span>
          <strong style="font-size:1.35rem;color:#00f5d4">${formatSplitTime(elapsedMs)}</strong>
          <span style="font-size:0.74rem;color:#ffe066">${isNewPB ? '★ NEW PERSONAL BEST GHOST SAVED!' : `PB: ${formatSplitTime(save.pantheonBestMs)}`}</span>
        </div>
        <div class="kz-aaa-card" style="cursor:default">
          <span style="font-size:0.74rem;color:#9bb4e0">HITS TAKEN</span>
          <strong style="font-size:1.35rem;color:${pantheon.hitsTaken === 0 ? '#ffe066' : '#ff5e7e'}">${pantheon.hitsTaken}</strong>
          <span style="font-size:0.74rem;color:#b7ccf2">${pantheon.hitsTaken === 0 ? '🪶 No-Hit Golden Feather!' : 'Zero hits unlocks S+ Feather'}</span>
        </div>
        <div class="kz-aaa-card" style="cursor:default">
          <span style="font-size:0.74rem;color:#9bb4e0">REWARD</span>
          <strong style="font-size:1.35rem;color:#7cf7ff">+${bonusShards} 💎</strong>
          <span style="font-size:0.74rem;color:#b7ccf2">Total Shards: ${save.shards}</span>
        </div>
      </div>
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="kz-dlg-btn" id="kz-pan-retry">🏛️ Run Pantheon Again</button>
        <button type="button" class="kz-dlg-btn is-secondary" id="kz-pan-sanc">🏕️ Visit Sanctuary</button>
      </div>
    `;
    aaaOverlay.querySelector('#kz-pan-close')?.addEventListener('click', () => { aaaOverlay.hidden = true; });
    aaaOverlay.querySelector('#kz-pan-retry')?.addEventListener('click', startPantheonRush);
    aaaOverlay.querySelector('#kz-pan-sanc')?.addEventListener('click', openSanctuaryHub);
  }

  function renderLoreCodex() {
    const selected = CHRONO_LORE_CODEX.find((f) => f.id === activeCodexId) || CHRONO_LORE_CODEX[0];
    codexOverlay.innerHTML = `
      <div class="kz-codex-list">
        ${CHRONO_LORE_CODEX.map((f) => {
          const unlocked = f.unlockChapter <= save.unlockedChapter || save.completedChapters.length >= f.unlockChapter;
          return `
            <button type="button" class="kz-codex-tab ${f.id === selected.id ? 'is-active' : ''}" data-codex-id="${f.id}" ${unlocked ? '' : 'disabled'}>
              <div style="font-size:0.68rem;opacity:0.78">${unlocked ? f.code : '🔒 CLASSIFIED'}</div>
              <div style="font-weight:700;margin-top:2px">${unlocked ? f.title : `Unlock in Chapter ${f.unlockChapter + 1}`}</div>
            </button>
          `;
        }).join('')}
      </div>
      <div class="kz-codex-reader">
        <div>
          <div class="kz-codex-code">${selected.code}</div>
          <h3 class="kz-codex-h3">${selected.title}</h3>
          <p class="kz-codex-sub">${selected.subtitle}</p>
          ${selected.body.map((p) => `<p class="kz-codex-p">${p}</p>`).join('')}
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:10px">
          <button type="button" class="kz-dlg-btn" id="kz-codex-close">✕ Return to Mission</button>
        </div>
      </div>
    `;
    codexOverlay.querySelectorAll('[data-codex-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCodexId = btn.getAttribute('data-codex-id');
        if (audio?.playClick) audio.playClick();
        renderLoreCodex();
      });
    });
    codexOverlay.querySelector('#kz-codex-close')?.addEventListener('click', () => {
      codexOverlay.hidden = true;
      if (audio?.playClick) audio.playClick();
    });
  }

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
  let questStage = 'talk_npc'; // 'talk_npc' | 'mission_active' | 'activate_shrine' | 'enter_portal'
  let platforms = [];
  let bouncePads = [];
  let braziers = [];
  let suspects = [];
  let boss = null;
  let pylons = [];
  let minions = [];
  let heartPickups = [];
  let projectiles = [];
  let laserBeams = [];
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
    maxHearts: 4,
    invuln: 0,
    pulseCd: 0,
    rapidPulse: false,
    carryingTorch: false,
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

  function getMissionText() {
    if (questStage === 'talk_npc') return `💬 Talk to ${chapter.npc.name} (${chapter.npc.role})`;
    if (questStage === 'enter_portal') return `🌀 Enter the glowing Temporal Rift to the East →`;
    if (questStage === 'activate_shrine') return `⚡ Return to ${chapter.npc.name} at the ${chapter.shrineMeta.name}`;
    if (chapter.missionType === 'braziers') {
      const lit = braziers.filter((b) => b.lit).length;
      return `🔥 Ignite Signal Braziers (${lit}/${braziers.length}) to burn Cult Fog`;
    }
    if (chapter.missionType === 'mystery') {
      const done = suspects.filter((s) => s.resolved).length;
      return `🕵️ Unfreeze Scholars & Unmask Cult Spy (${done}/${suspects.length})`;
    }
    if (chapter.missionType === 'boss' && boss) {
      return `⚔️ Defeat ${boss.name} (${boss.hp}/${boss.maxHp} HP) — [F] Pulse / Stomp / [E] Pylons`;
    }
    return `✨ Explore ${chapter.name}`;
  }

  function updateHUD() {
    const maxH = player.maxHearts || 4;
    heartsEl.textContent = '❤️'.repeat(Math.max(0, player.hearts)) + '🖤'.repeat(Math.max(0, maxH - player.hearts));
    eraEl.textContent = `${chapter.chapterLabel} · ${chapter.name} (${chapter.year})`;
    missionEl.textContent = getMissionText();
    scoreEl.textContent = String(Math.floor(save.score));
    if (shardsValEl) shardsValEl.textContent = String(save.shards || 0);
    if (boonsEl) {
      const icons = (save.activeBoons || []).map((id) => HISTORICAL_BOONS.find((b) => b.id === id)?.icon || '').join(' ');
      boonsEl.hidden = !icons;
      boonsEl.textContent = icons ? `Relics: ${icons}` : '';
    }
    glideBadgeEl.hidden = !save.aetherGlide;
  }

  function loadChapter(idx) {
    chapter = CHRONO_CHAPTERS[Math.max(0, Math.min(CHRONO_CHAPTERS.length - 1, idx))];
    save.currentChapter = chapter.index;
    if (chapter.index >= 6) save.aetherGlide = true;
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
    player.maxHearts = 4 + getUpgradeLevel('extra-heart');
    player.hearts = player.maxHearts;
    player.invuln = 0;
    player.mirrorTimer = 0;
    player.pulseCd = 0;
    player.rapidPulse = false;
    player.carryingTorch = false;
    bossHitCounter = 0;
    resetScarf();

    cameraX = 0;
    platforms = (chapter.platforms || []).map((pf) => ({ ...pf, baseX: pf.x, baseY: pf.y, dx: 0 }));
    bouncePads = (chapter.bouncePads || []).map((bp) => ({ ...bp }));
    braziers = (chapter.braziers || []).map((b) => ({ ...b, lit: false }));
    suspects = (chapter.suspects || []).map((s) => ({ ...s, resolved: false }));
    pylons = (chapter.bossConfig?.pylons || []).map((p) => ({ ...p, cooldown: 0 }));
    boss = chapter.bossConfig
      ? {
          ...chapter.bossConfig,
          hp: chapter.bossConfig.maxHp,
          x: chapter.bossConfig.spawnX,
          y: chapter.bossConfig.spawnY,
          vx: -95,
          vy: 0,
          facing: -1,
          active: false,
          defeated: false,
          hitFlash: 0,
          stunTimer: 0,
          attackCd: 1.5,
          summonCd: 2.8,
          attackStep: 0,
          chargeTimer: 0,
          swoopTimer: 0,
          phaseTriggered: 1
        }
      : null;

    minions = [];
    heartPickups = [];
    projectiles = [];
    laserBeams = [];
    hazards = (chapter.hazards || []).map((hz) => ({
      ...hz,
      curX: hz.x,
      curY: hz.y || hz.baseY || GROUND_Y - 20,
      dir: 1,
      dead: false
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
      const chF = CHRONO_CHAPTERS[CHRONO_CHAPTERS.length - 1];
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
    drawFilmGrain(ctx, W, H);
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
  // COMBAT, BOSS AI, BRAZIERS, STASIS MYSTERY & INTERACTIONS
  // ==========================================================================
  function fireChronoPulse() {
    if (mode !== 'play' || player.pulseCd > 0) return;
    const capLvl = getUpgradeLevel('pulse-amp');
    const baseCd = player.rapidPulse || hasBoon('ada-overclock') ? 0.18 : Math.max(0.24, 0.36 - capLvl * 0.05);
    player.pulseCd = baseCd;
    const col = hasBoon('curie-radiance') ? '#7CFF6B' : (player.rapidPulse || hasBoon('ada-overclock')) ? '#FFC857' : '#00F5D4';
    const boltR = 8.5 + capLvl * 1.8 + (hasBoon('curie-radiance') ? 1.5 : 0);
    const angles = hasBoon('curie-radiance') ? [-0.12, 0.12] : [0];
    angles.forEach((ang) => {
      projectiles.push({
        from: 'player',
        x: player.x + player.facing * 20,
        y: player.y - 4,
        vx: player.facing * Math.cos(ang) * 560,
        vy: Math.sin(ang) * 560,
        r: boltR,
        color: col,
        life: 1.4
      });
    });
    spawnParticles(player.x + player.facing * 18, player.y - 4, col, 6, 90);
    if (audio?.playClick) audio.playClick();
  }

  function igniteBrazier(br) {
    if (br.lit) return;
    br.lit = true;
    save.score += 120;
    persistSave();
    spawnParticles(br.x, br.y - 34, '#FF7B3A', 22, 190);
    spawnParticles(br.x, br.y - 34, '#FFE066', 14, 150);
    const litCount = braziers.filter((b) => b.lit).length;
    if (litCount >= braziers.length) {
      questStage = 'activate_shrine';
      addFloatText(br.x, br.y - 68, '🔥 ALL BRAZIERS LIT! Return to Ignis!', '#00F5D4');
      if (audio?.playEggFound) audio.playEggFound();
    } else {
      if (questStage === 'talk_npc') questStage = 'mission_active';
      addFloatText(br.x, br.y - 60, `🔥 Brazier Lit (${litCount}/${braziers.length}) +120`, '#FFC857');
      if (audio?.playQuizCorrect) audio.playQuizCorrect();
    }
    updateHUD();
  }

  function interrogateSuspect(sus) {
    if (sus.resolved) return;
    openDialogue([{ speaker: sus.name, text: sus.prompt }], {
      choices: sus.options.map((opt) => ({
        label: opt.label,
        onSelect: () => {
          if (opt.correct) {
            sus.resolved = true;
            save.score += 150;
            persistSave();
            spawnParticles(sus.x, sus.y - 26, sus.isSpy ? '#9B5CFF' : '#00F5D4', 24, 200);
            if (audio?.playEggFound) audio.playEggFound();
            openDialogue([{ speaker: sus.name, text: opt.reply }], {
              onFinish: () => {
                const doneCount = suspects.filter((s) => s.resolved).length;
                if (doneCount >= suspects.length) {
                  questStage = 'activate_shrine';
                  addFloatText(player.x, player.y - 48, '🕵️ CULT SPY UNMASKED! Return to Owl-crates!', '#00F5D4');
                } else {
                  if (questStage === 'talk_npc') questStage = 'mission_active';
                  addFloatText(player.x, player.y - 48, sus.isSpy ? '🕵️ SPY UNMASKED! +150' : `✓ ${sus.name} Freed! +150`, '#FFC857');
                }
                updateHUD();
              }
            });
          } else {
            if (audio?.playQuizWrong) audio.playQuizWrong();
            openDialogue([{ speaker: sus.name, text: opt.reply }], {
              onFinish: () => interrogateSuspect(sus)
            });
          }
        }
      }))
    });
  }

  function destroyMinion(idx) {
    const m = minions[idx];
    if (!m) return;
    minions.splice(idx, 1);
    save.score += hasBoon('ada-overclock') ? 115 : 75;
    awardShards(15);
    persistSave();
    spawnParticles(m.x, m.y, '#00F5D4', 16, 175);
    spawnParticles(m.x, m.y, '#E0AAFF', 10, 140);
    addFloatText(m.x, m.y - 18, '💥 MINION SHATTERED +75', '#00F5D4');
    if (audio?.playQuizCorrect) audio.playQuizCorrect();
    // Drop a glowing Healing Heart if Pip is injured or by 40% chance!
    if ((player.hearts < player.maxHearts && heartPickups.length === 0) || Math.random() < 0.4) {
      heartPickups.push({ x: m.x, y: Math.min(GROUND_Y - 26, Math.max(180, m.y)) });
    }
    scoreEl.textContent = String(Math.floor(save.score));
  }

  function damageBoss(dmg = 1, label = '⚡ DIRECT HIT!') {
    if (!boss || boss.defeated || !boss.active) return;
    bossHitCounter++;
    // Tesla's Arc Feather Boon: every 3rd boss hit surges +1 bonus damage & zaps nearest minion!
    let totalDmg = dmg;
    let displayLabel = label;
    if (hasBoon('tesla-arc') && bossHitCounter % 3 === 0) {
      totalDmg += 1;
      displayLabel = '⚡ TESLA ARC SURGE!';
      if (minions.length > 0) {
        const m = minions[0];
        laserBeams.push({ x1: boss.x, y1: boss.y, x2: m.x, y2: m.y, color: '#00F5D4', life: 0.3 });
        destroyMinion(0);
      }
    }
    // Newton's Gravity Stomp Boon: stomping clears nearby enemy bullets & minions!
    if (hasBoon('newton-stomp') && label.includes('STOMP')) {
      projectiles = projectiles.filter((p) => p.from === 'player' || Math.hypot(p.x - boss.x, p.y - boss.y) > 220);
      spawnParticles(boss.x, boss.y + 12, '#FF5E7E', 20, 240);
    }

    boss.hp = Math.max(0, boss.hp - totalDmg);
    boss.hitFlash = 0.28;
    shakeTimer = reducedMotion ? 0 : 0.22;
    spawnParticles(boss.x, boss.y, '#FFC857', 18, 210);
    spawnParticles(boss.x, boss.y, boss.color, 14, 180);
    addFloatText(boss.x, boss.y - 46, `${displayLabel} -${totalDmg}`, '#FFC857');
    if (audio?.playQuizCorrect) audio.playQuizCorrect();

    // Mid-Fight Phase 2 Arena Transformation at <= 50% HP for ALL bosses!
    if (boss.hp > 0 && boss.hp <= Math.ceil(boss.maxHp / 2) && !boss.phase2Triggered) {
      boss.phase2Triggered = true;
      const p2 = getBossPhase2Mode(boss);
      if (p2) {
        boss.phase2 = { ...p2, active: true, hazardTick: 0 };
        bannerText = p2.title;
        bannerTimer = 3.2;
        shakeTimer = reducedMotion ? 0 : 0.42;
        spawnParticles(boss.x, boss.y, p2.color, 34, 280);
        if (audio?.playTimelineGlitch) audio.playTimelineGlitch();
      }
    }

    // Lord Temporis 3-Phase Finale Escalation & Historical Ally Reinforcements!
    if (boss.isFinalBoss) {
      if (boss.hp <= 6 && boss.phaseTriggered < 2) {
        boss.phaseTriggered = 2;
        player.hearts = Math.min(player.maxHearts, player.hearts + 2);
        bannerText = '🔥 PHASE II: IGNIS & NEFER-CHEEP HEAL YOU (+2 ❤️)!';
        bannerTimer = 3.2;
        if (audio?.playEggFound) audio.playEggFound();
      } else if (boss.hp <= 3 && boss.phaseTriggered < 3) {
        boss.phaseTriggered = 3;
        player.rapidPulse = true;
        player.hearts = Math.min(player.maxHearts, player.hearts + 2);
        bannerText = '🌟 PHASE III: ALL OF HISTORY STRIKES BACK — HYPER PULSE!';
        bannerTimer = 3.5;
        if (audio?.playEggFound) audio.playEggFound();
      }
    }

    if (boss.hp <= 0) {
      boss.defeated = true;
      boss.active = false;
      projectiles = [];
      minions = [];
      heartPickups = [];
      save.score += hasBoon('ada-overclock') ? 600 : 400;
      awardShards(80);
      persistSave();
      spawnParticles(boss.x, boss.y, '#00F5D4', 36, 260);
      spawnParticles(boss.x, boss.y, '#FFC857', 30, 240);
      if (audio?.playEggFound) audio.playEggFound();
      if (pantheon.active) {
        if (pantheon.step + 1 < BOSS_CHAPTER_INDICES.length) {
          pantheon.step++;
          setTimeout(() => loadPantheonBoss(pantheon.step), 900);
        } else {
          setTimeout(() => finishPantheonVictory(), 800);
        }
      } else {
        openDialogue([{ speaker: boss.name, text: boss.defeatLine }], {
          onFinish: () => {
            finishShrineDelivery();
          }
        });
      }
    }
    updateHUD();
  }

  function activatePylon(py) {
    if (!py || py.cooldown > 0 || !boss || boss.defeated) return;
    py.cooldown = 5.5;
    if (!boss.active) boss.active = true;
    const beamColor = py.kind === 'solarMirror' ? '#FFC857' : py.kind === 'teslaSwitch' ? '#00F5D4' : '#FF5E7E';
    laserBeams.push({
      x1: py.x,
      y1: py.y - 44,
      x2: boss.x,
      y2: boss.y,
      color: beamColor,
      life: 0.45
    });
    boss.stunTimer = 2.2;
    damageBoss(1, py.kind === 'allyBeacon' ? '🌟 HISTORY STRIKE!' : '⚡ PYLON BEAM!');
  }

  function getNearbyInteraction() {
    if (mode !== 'play') return null;
    const npcDist = Math.abs(player.x - chapter.npc.x);
    const shrineDist = Math.abs(player.x - chapter.shrineMeta.x);
    const portalDist = Math.abs(player.x - chapter.portalX);

    // 1. Active Boss Arena Tactical Pylons
    if (boss && !boss.defeated) {
      for (const py of pylons) {
        if (py.cooldown <= 0 && Math.hypot(player.x - py.x, player.y - (py.y - 24)) < 68) {
          return { type: 'pylon', target: py, x: py.x, y: py.y - 76, label: `⚡ [E] ${py.label}` };
        }
      }
    }

    // 2. Unlit Signal Braziers (Chapter I)
    for (const br of braziers) {
      if (!br.lit && Math.hypot(player.x - br.x, player.y - (br.y - 20)) < 64) {
        return { type: 'brazier', target: br, x: br.x, y: br.y - 68, label: `🔥 [E] Ignite ${br.label}` };
      }
    }

    // 3. Stasis-Trapped Scholars / Spy (Chapter III)
    for (const sus of suspects) {
      if (!sus.resolved && Math.hypot(player.x - sus.x, player.y - (sus.y - 24)) < 72) {
        return { type: 'suspect', target: sus, x: sus.x, y: sus.y - 84, label: `🕵️ [E] Interrogate ${sus.name}` };
      }
    }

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
    return null;
  }

  function applyAllyBlessing(action) {
    questStage = 'mission_active';
    if (chapter.missionType === 'braziers') player.carryingTorch = true;
    if (action === 'buff_speed') {
      player.rapidPulse = true;
      addFloatText(player.x, player.y - 46, '⚡ RAPID CHRONO-PULSE ARMED!', '#FFC857');
    } else if (action === 'buff_hearts') {
      const bonus = chapter.index >= CHRONO_CHAPTERS.length - 2 ? 3 : 2;
      player.maxHearts = 4 + bonus;
      player.hearts = player.maxHearts;
      addFloatText(player.x, player.y - 46, `❤️ +${bonus} BONUS HEARTS!`, '#FF5E7E');
    } else {
      addFloatText(player.x, player.y - 46, '📜 MISSION STARTED! +50', '#00F5D4');
    }
    save.score += 50;
    persistSave();
    if (audio?.playQuizCorrect) audio.playQuizCorrect();
    updateHUD();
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

    if (inter.type === 'pylon') {
      activatePylon(inter.target);
    } else if (inter.type === 'brazier') {
      igniteBrazier(inter.target);
    } else if (inter.type === 'suspect') {
      interrogateSuspect(inter.target);
    } else if (inter.type === 'npc') {
      const d = chapter.npc.dialogues;
      if (questStage === 'talk_npc') {
        const buildChoices = () => d.choices.map((c) => ({
          label: c.label,
          onSelect: () => {
            const reply = d.buffReplies?.[c.action];
            if (reply) {
              openDialogue(reply, { onFinish: () => applyAllyBlessing(c.action) });
            } else {
              closeDialogue();
              applyAllyBlessing(c.action);
            }
          }
        }));
        openDialogue(d.intro, { choices: buildChoices() });
      } else if (questStage === 'mission_active') {
        openDialogue(d.active);
      } else if (questStage === 'activate_shrine') {
        finishShrineDelivery();
      } else {
        openDialogue(d.after);
      }
    } else if (inter.type === 'shrine') {
      finishShrineDelivery();
    } else if (inter.type === 'portal') {
      enterTemporalRift();
    }
  }

  function finishShrineDelivery() {
    openDialogue(chapter.npc.dialogues.deliver, {
      onFinish: () => {
        questStage = 'enter_portal';
        shrineLaunchAnim = 0.01;
        if (chapter.id === 'renaissance') save.aetherGlide = true;
        save.score += 250;
        awardShards(45);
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
        // Hades-style 1-of-3 Historical Relic Boon Shrine after clearing chapter!
        openBoonDraft();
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
        loadChapter(CHRONO_CHAPTERS.length - 1);
        questStage = 'enter_portal';
        shrineLaunchAnim = 1;
        bannerText = '🏆 ODYSSEY COMPLETE — TIMELINE RESTORED!';
        bannerTimer = 4.0;
        updateHUD();
      });
    }
  }

  // ==========================================================================
  // KURZGESAGT DIORAMA, LANDMARK, SHRINE & PROP RENDERERS (via chrono-world-art.js)
  // ==========================================================================
  function drawBackdrop(ch, camX, t) {
    drawWorldBackdrop(ctx, ch, camX, t, W, H, GROUND_Y);
  }
  function drawLandmark(lm, camX, t) {
    drawWorldLandmark(ctx, lm, camX, t, W, GROUND_Y, drawDetailedBird);
  }
  function drawShrine(ch, sx, activated, t) {
    drawWorldShrine(ctx, ch, sx, activated, shrineLaunchAnim, t, W, GROUND_Y);
  }
  function drawPortal(px, open, t) {
    drawWorldPortal(ctx, px, open, t, W, GROUND_Y);
  }
  function drawPlatform(pf, camX) {
    drawWorldPlatform(ctx, pf, chapter, camX, performance.now() / 1000, W);
  }
  function drawMissionItem(it, camX, t) {
    drawWorldMissionItem(ctx, it, chapter, camX, t, W);
  }
  function drawHazardEntity(hz, camX, t) {
    drawWorldHazard(ctx, hz, camX, t, W, GROUND_Y);
  }

  function hurtPlayer(knockDir) {
    if (player.invuln > 0) return;
    if (pantheon.active) pantheon.hitsTaken++;
    player.hearts--;
    player.invuln = 1.3;
    shakeTimer = reducedMotion ? 0 : 0.28;
    player.vy = -340;
    player.vx = knockDir * 210;
    spawnParticles(player.x, player.y, '#FF4D79', 16, 180);
    addFloatText(player.x, player.y - 34, '-1 ❤️', '#FF5E7E');
    if (audio?.playQuizWrong) audio.playQuizWrong();

    if (player.hearts <= 0) {
      // Forgiving checkpoint respawn beside NPC camp (keep progress!)
      player.hearts = player.maxHearts || 4;
      player.x = 240;
      player.y = GROUND_Y - 26;
      player.vx = 0;
      player.vy = 0;
      projectiles = [];
      minions = [];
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
    const maxJumps = hasBoon('davinci-wings') ? 3 : 2;
    if (player.onGround || player.coyote > 0) {
      player.vy = -545;
      player.onGround = false;
      player.coyote = 0;
      player.jumps = 1;
      spawnParticles(player.x, player.y + 22, chapter.palette.rim, 7, 100);
      if (audio?.playClick) audio.playClick();
    } else if (player.jumps < maxJumps) {
      player.vy = -495;
      player.jumps++;
      player.jetBurstTimer = 0.28;
      if (hasBoon('archimedes-mirror')) {
        player.mirrorTimer = 0.45;
        spawnParticles(player.x, player.y, '#FFC857', 10, 140);
      }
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
    if (player.pulseCd > 0) player.pulseCd = Math.max(0, player.pulseCd - dt);
    if (player.jetBurstTimer > 0) player.jetBurstTimer = Math.max(0, player.jetBurstTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    if (bannerTimer > 0) bannerTimer = Math.max(0, bannerTimer - dt);
    if (shrineLaunchAnim > 0) shrineLaunchAnim += dt;
    for (const py of pylons) if (py.cooldown > 0) py.cooldown = Math.max(0, py.cooldown - dt);
    for (let i = laserBeams.length - 1; i >= 0; i--) {
      laserBeams[i].life -= dt;
      if (laserBeams[i].life <= 0) laserBeams.splice(i, 1);
    }

    if (mode === 'play') {
      // Horizontal movement with crisp acceleration
      const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      const targetVx = moveDir * 255;
      player.vx += (targetVx - player.vx) * Math.min(1, dt * 15);
      if (Math.abs(player.vx) < 2) player.vx = 0;
      if (moveDir !== 0) player.facing = moveDir;

      // Animate Moving Platforms (horizontal & vertical)
      for (const pf of platforms) {
        const prevX = pf.x;
        if (pf.moveX) pf.x = pf.baseX + Math.sin(t * (pf.spd || 1.5) + (pf.phase || 0)) * pf.moveX;
        if (pf.moveY) pf.y = pf.baseY + Math.sin(t * (pf.spd || 1.5) + (pf.phase || 0)) * pf.moveY;
        pf.dx = pf.x - prevX;
      }

      // Gravity (supports Lunar Low-Gravity!) + Aether Glide
      const gScale = chapter.gravityScale || 1;
      player.gliding = keys.jumpHeld && !player.onGround && player.vy > 0;
      const grav = (player.gliding ? (save.aetherGlide ? 340 : 680) : 1380) * gScale;
      player.vy += grav * dt;
      if (player.gliding) {
        player.vy = Math.min(player.vy, save.aetherGlide ? 95 : 175);
      }

      const prevBottom = player.y + 26;
      player.x = Math.max(40, Math.min(chapter.worldWidth - 40, player.x + player.vx * dt));
      player.y += player.vy * dt;

      // Platform & Ground one-way collisions (carries Pip on moving platforms!)
      let landed = false;
      if (player.vy >= 0) {
        for (const pf of platforms) {
          if (player.x + 12 > pf.x && player.x - 12 < pf.x + pf.w) {
            if (prevBottom <= pf.y + 14 && player.y + 26 >= pf.y - 2) {
              player.y = pf.y - 26;
              player.x = Math.max(40, Math.min(chapter.worldWidth - 40, player.x + (pf.dx || 0)));
              player.vy = 0;
              landed = true;
              break;
            }
          }
        }
      }

      // Bounce Jump-Pads & Steam Launchers!
      for (const bp of bouncePads) {
        if (player.vy >= -40 && Math.abs(player.x - bp.x) < 28 && Math.abs((player.y + 26) - bp.y) < 18) {
          player.vy = bp.power || -710;
          player.onGround = false;
          player.jumps = 1;
          spawnParticles(bp.x, bp.y - 10, bp.color || '#00F5D4', 12, 160);
          if (audio?.playEggFound) audio.playEggFound();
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

      // Auto-ignite Signal Braziers on touch (Chapter I Torch Relay)
      for (const br of braziers) {
        if (!br.lit && Math.hypot(player.x - br.x, player.y - (br.y - 24)) < 42) {
          igniteBrazier(br);
        }
      }

      // Boss Activation & Pre-Fight Story Confrontation + Multi-Phase AI!
      if (boss && !boss.defeated) {
        if (!boss.active && player.x > boss.arenaMinX - 40) {
          boss.active = true;
          if (questStage === 'talk_npc') questStage = 'mission_active';
          if (audio?.playTimelineGlitch) audio.playTimelineGlitch();
          updateHUD();

          if (Array.isArray(boss.preFightDialogue) && !boss._confronted) {
            boss._confronted = true;
            const choices = Array.isArray(boss.preFightChoices)
              ? boss.preFightChoices.map((ch) => ({
                  label: ch.label,
                  onSelect: () => {
                    openDialogue([{ speaker: boss.name, text: ch.reply }], {
                      onFinish: () => {
                        bannerText = `⚔️ ${boss.name}: ${boss.taunt}`;
                        bannerTimer = 3.6;
                      }
                    });
                  }
                }))
              : null;
            openDialogue(boss.preFightDialogue, {
              choices,
              onFinish: () => {
                bannerText = `⚔️ ${boss.name}: ${boss.taunt}`;
                bannerTimer = 3.6;
              }
            });
          } else {
            bannerText = `⚔️ ${boss.name}: ${boss.taunt}`;
            bannerTimer = 3.8;
          }
        }
        if (boss.active) {
          if (boss.hitFlash > 0) boss.hitFlash = Math.max(0, boss.hitFlash - dt);
          boss.facing = player.x < boss.x ? -1 : 1;

          if (boss.stunTimer > 0) {
            boss.stunTimer = Math.max(0, boss.stunTimer - dt);
            boss.y += (GROUND_Y - 72 - boss.y) * Math.min(1, dt * 4);
          } else {
            const enraged = boss.hp <= Math.ceil(boss.maxHp / 2);
            const moveSpd = (boss.isFinalBoss ? 145 : 115) * (enraged ? 1.25 : 1);
            boss.x += boss.vx * (enraged ? 1.2 : 1) * dt;
            if (boss.x < boss.arenaMinX + 45) { boss.x = boss.arenaMinX + 45; boss.vx = Math.abs(moveSpd); }
            if (boss.x > boss.arenaMaxX - 45) { boss.x = boss.arenaMaxX - 45; boss.vx = -Math.abs(moveSpd); }
            boss.y = boss.spawnY + Math.sin(t * (enraged ? 3.2 : 2.1)) * 46;

            // 10 Bespoke Boss Weapon & Attack Styles!
            if (boss.chargeTimer > 0) {
              boss.chargeTimer -= dt;
              boss.x += boss.chargeDir * 390 * dt;
              boss.y += (GROUND_Y - 46 - boss.y) * Math.min(1, dt * 8);
              if (boss.x < boss.arenaMinX + 40 || boss.x > boss.arenaMaxX - 40) boss.chargeTimer = 0;
            }
            boss.attackCd -= dt;
            if (boss.attackCd <= 0 && boss.chargeTimer <= 0) {
              boss.attackStep = (boss.attackStep || 0) + 1;
              const dx = player.x - boss.x;
              const dy = player.y - boss.y;
              const baseAng = Math.atan2(dy, dx);
              const dir = dx >= 0 ? 1 : -1;
              const style = boss.attackStyle || 'sand_siphon';

              if (style === 'icicle_stomp') {
                if (boss.attackStep % 2 === 1) {
                  // Ground Frost Shockwave racing across the valley floor!
                  projectiles.push({ from: 'boss', shape: 'shockwave', x: boss.x, y: GROUND_Y - 12, vx: dir * (enraged ? 340 : 275), vy: 0, r: 16, color: '#7CF7FF', life: 2.8 });
                } else {
                  // Falling Sky Icicle Spears!
                  for (let k = -1; k <= 1; k++) {
                    projectiles.push({ from: 'boss', shape: 'icicle', x: Math.max(boss.arenaMinX, Math.min(boss.arenaMaxX, player.x + k * 95)), y: 24, vx: 0, vy: enraged ? 310 : 255, r: 11, color: '#B7FF9E', life: 2.2 });
                  }
                }
                boss.attackCd = enraged ? 1.45 : 1.95;
              } else if (style === 'sand_siphon') {
                if (boss.attackStep % 2 === 1) {
                  // Returning Golden Egyptian Khopesh Boomerang!
                  projectiles.push({ from: 'boss', shape: 'boomerang', x: boss.x, y: boss.y, vx: dir * 350, vy: (dy / (Math.abs(dx) + 1)) * 70, boomerangAx: -dir * 290, r: 13, color: '#FFC857', life: 2.5 });
                } else {
                  // Golden-Violet Desert Sand Shockwave!
                  projectiles.push({ from: 'boss', shape: 'shockwave', x: boss.x, y: GROUND_Y - 12, vx: dir * 310, vy: 0, r: 15, color: '#FFD166', life: 2.6 });
                }
                boss.attackCd = enraged ? 1.35 : 1.85;
              } else if (style === 'gladius_charge') {
                if (boss.attackStep % 2 === 1) {
                  // Fast horizontal Roman Pilum Javelins!
                  projectiles.push({ from: 'boss', shape: 'javelin', x: boss.x, y: player.y - 6, vx: dir * (enraged ? 430 : 360), vy: 0, r: 11, color: '#FFC857', life: 2.2 });
                } else {
                  // Roman Shield Bull-Rush Charge across the Colosseum!
                  boss.chargeDir = dir;
                  boss.chargeTimer = 0.85;
                  addFloatText(boss.x, boss.y - 46, '⚔️ SHIELD CHARGE!', '#FF4D6D');
                }
                boss.attackCd = enraged ? 1.4 : 1.9;
              } else if (style === 'alchemy_lob') {
                // Arcing Gravity Alchemy Vials in parabolic volleys!
                const cnt = enraged ? 3 : 2;
                for (let k = 0; k < cnt; k++) {
                  projectiles.push({ from: 'boss', shape: 'vial', x: boss.x, y: boss.y - 8, vx: dir * (160 + k * 95), vy: -330 - k * 40, gravity: 640, r: 11, color: '#C77DFF', life: 2.6 });
                }
                boss.attackCd = enraged ? 1.5 : 1.95;
              } else if (style === 'gear_barrage') {
                // Bouncing Toothed Brass Saw-Gears!
                const cnt = enraged ? 2 : 1;
                for (let k = 0; k < cnt; k++) {
                  projectiles.push({ from: 'boss', shape: 'sawgear', x: boss.x, y: boss.y, vx: dir * (220 + k * 85), vy: -140, gravity: 580, bounces: 2, r: 13, color: '#FFC857', life: 3.2 });
                }
                boss.attackCd = enraged ? 1.45 : 1.95;
              } else if (style === 'tesla_storm') {
                if (boss.attackStep % 2 === 1) {
                  // Vertical Sky Lightning Strikes over Pip!
                  for (const off of (enraged ? [-55, 55] : [0])) {
                    projectiles.push({ from: 'boss', shape: 'lightning', x: player.x + off, y: 20, vx: 0, vy: 360, r: 11, color: '#00F5D4', life: 1.8 });
                  }
                } else {
                  // Weaving Sine-Wave Tesla Bolt!
                  projectiles.push({ from: 'boss', shape: 'lightning', x: boss.x, y: boss.y, vx: dir * 290, vy: 0, waveAmp: 170, wavePhase: t * 4, r: 11, color: '#00F5D4', life: 2.5 });
                }
                boss.attackCd = enraged ? 1.3 : 1.8;
              } else if (style === 'missile_strike') {
                if (boss.attackStep % 2 === 1) {
                  // Homing Micro-Missile (shootable with [F]!)
                  projectiles.push({ from: 'boss', shape: 'missile', x: boss.x, y: boss.y + 6, vx: Math.cos(baseAng) * 210, vy: Math.sin(baseAng) * 210, homing: true, destructible: true, r: 12, color: '#FF4D6D', life: 3.1 });
                } else {
                  // Carpet Bomb Drop (arcing green fission bombs)
                  for (const vxOff of [-90, 90]) {
                    projectiles.push({ from: 'boss', shape: 'vial', x: boss.x, y: boss.y + 14, vx: vxOff, vy: -80, gravity: 520, r: 11, color: '#A3FF6B', life: 2.4 });
                  }
                }
                boss.attackCd = enraged ? 1.4 : 1.9;
              } else if (style === 'lunar_beam') {
                if (boss.attackStep % 2 === 1) {
                  // Sweeping Golden Solar Crescent Blades!
                  for (const off of (enraged ? [-0.22, 0.22] : [0])) {
                    projectiles.push({ from: 'boss', shape: 'crescent', x: boss.x, y: boss.y, vx: Math.cos(baseAng + off) * 300, vy: Math.sin(baseAng + off) * 300, r: 14, color: '#FFC857', life: 2.5 });
                  }
                } else {
                  // 5-Way Radial Lunar Starburst!
                  for (let a = 0; a < 5; a++) {
                    const ang = (a / 5) * Math.PI * 2 + t;
                    projectiles.push({ from: 'boss', shape: 'icicle', x: boss.x, y: boss.y, vx: Math.cos(ang) * 230, vy: Math.sin(ang) * 230, r: 10, color: '#7CF7FF', life: 2.3 });
                  }
                }
                boss.attackCd = enraged ? 1.4 : 1.9;
              } else if (style === 'glitch_matrix') {
                // Teleport Blink across the Neural Grid + Neon Data-Beams!
                if (boss.attackStep % 2 === 0) {
                  spawnParticles(boss.x, boss.y, '#FF5E7E', 14, 150);
                  boss.x = player.x < (boss.arenaMinX + boss.arenaMaxX) / 2 ? boss.arenaMaxX - 95 : boss.arenaMinX + 95;
                  spawnParticles(boss.x, boss.y, '#00F5D4', 14, 150);
                }
                for (const off of (enraged ? [-0.2, 0, 0.2] : [-0.12, 0.12])) {
                  projectiles.push({ from: 'boss', shape: 'laser_bar', x: boss.x, y: boss.y, vx: Math.cos(baseAng + off) * 355, vy: Math.sin(baseAng + off) * 355, r: 11, color: '#FF5E7E', life: 2.2 });
                }
                boss.attackCd = enraged ? 1.3 : 1.75;
              } else {
                // FINAL BOSS: LORD TEMPORIS — Multi-Phase Chrono-Scythes, Cosmic Shards & Clock-Hand Nova!
                if (boss.hp > 6) {
                  // Phase I: Twin Returning Chrono-Scythes!
                  projectiles.push({ from: 'boss', shape: 'scythe', x: boss.x, y: boss.y, vx: dir * 360, vy: 25, boomerangAx: -dir * 290, r: 15, color: '#00F5D4', life: 2.6 });
                } else if (boss.hp > 3) {
                  // Phase II: Scythe + Falling Cosmic Shards!
                  projectiles.push({ from: 'boss', shape: 'scythe', x: boss.x, y: boss.y, vx: dir * 360, vy: 0, boomerangAx: -dir * 270, r: 15, color: '#FFC857', life: 2.5 });
                  projectiles.push({ from: 'boss', shape: 'icicle', x: player.x, y: 20, vx: 0, vy: 320, r: 11, color: '#9B5CFF', life: 2.0 });
                } else {
                  // Phase III: 8-Way Clock-Hand Temporal Nova!
                  for (let h = 0; h < 8; h++) {
                    const ang = (h / 8) * Math.PI * 2 + t * 0.6;
                    projectiles.push({ from: 'boss', shape: 'crescent', x: boss.x, y: boss.y, vx: Math.cos(ang) * 245, vy: Math.sin(ang) * 245, r: 12, color: h % 2 === 0 ? '#FFC857' : '#00F5D4', life: 2.4 });
                  }
                }
                boss.attackCd = boss.hp <= 3 ? 1.55 : 1.7;
              }
            }

            // Boss Minion Summoning (Chapters VI - XII)!
            if (boss.minionType) {
              boss.summonCd -= dt;
              if (boss.summonCd <= 0 && minions.length < (boss.maxMinions || 2)) {
                minions.push({
                  type: boss.minionType,
                  x: boss.x + (player.x < boss.x ? -34 : 34),
                  y: boss.y + 10,
                  vx: player.x < boss.x ? -135 : 135,
                  vy: 0,
                  phase: Math.random() * 6,
                  shootCd: 2.2 + Math.random() * 1.2
                });
                spawnParticles(boss.x, boss.y, boss.color, 14, 150);
                addFloatText(boss.x, boss.y - 52, `🌀 SUMMONED ${boss.minionLabel || 'MINION'}!`, '#E0AAFF');
                if (audio?.playTimelineGlitch) audio.playTimelineGlitch();
                boss.summonCd = (boss.summonInterval || 4.5) * (enraged ? 0.85 : 1);
              }
            }
          }

          // Mario-style Jump-Stomp on Boss's head OR body collision!
          const bDist = Math.hypot(player.x - boss.x, player.y - boss.y);
          if (bDist < 48) {
            if (player.vy > 0 && player.y < boss.y - 10) {
              player.vy = -490;
              player.jumps = 1;
              boss.stunTimer = Math.max(boss.stunTimer, 1.0);
              damageBoss(1, '💥 HEAD STOMP!');
            } else if (boss.stunTimer <= 0) {
              hurtPlayer(player.x < boss.x ? -1 : 1);
            }
          }
        }
      }

      // Update Summoned Cult Minions (swoop toward Pip; blast with [F] or jump-stomp!)
      for (let i = minions.length - 1; i >= 0; i--) {
        const m = minions[i];
        if (!m) continue;
        const targetVx = player.x < m.x ? -145 : 145;
        m.vx += (targetVx - m.vx) * Math.min(1, dt * 2.8);
        m.x += m.vx * dt;
        const desiredY = Math.min(GROUND_Y - 36, Math.max(110, player.y - 18 + Math.sin(t * 4 + m.phase) * 34));
        m.y += (desiredY - m.y) * Math.min(1, dt * 2.6);

        const mDist = Math.hypot(player.x - m.x, player.y - m.y);
        if (mDist < 30) {
          if (player.vy > 0 && player.y < m.y - 4) {
            // Stomp Minion!
            player.vy = -440;
            player.jumps = 1;
            destroyMinion(i);
            continue;
          } else {
            hurtPlayer(player.x < m.x ? -1 : 1);
            if (!minions.length) break;
          }
        }
      }

      // Collect Dropped Healing Hearts
      for (let i = heartPickups.length - 1; i >= 0; i--) {
        const h = heartPickups[i];
        if (Math.hypot(player.x - h.x, player.y - h.y) < 30) {
          if (player.hearts < player.maxHearts) {
            player.hearts++;
            addFloatText(h.x, h.y - 16, '+1 ❤️ HEALED!', '#FF5E7E');
          } else {
            save.score += 50;
            addFloatText(h.x, h.y - 16, '❤️ +50 BONUS', '#FFC857');
          }
          spawnParticles(h.x, h.y, '#FF5E7E', 12, 130);
          if (audio?.playEggFound) audio.playEggFound();
          heartPickups.splice(i, 1);
          updateHUD();
        }
      }

      // Update Projectiles (Player Chrono-Pulses & 10 Bespoke Boss Weapons!)
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const pr = projectiles[i];
        if (!pr) continue;
        pr.life -= dt;
        if (pr.gravity) pr.vy += pr.gravity * dt;
        if (pr.boomerangAx) pr.vx += pr.boomerangAx * dt;
        if (pr.waveAmp) pr.vy = Math.sin(t * 10 + (pr.wavePhase || 0)) * pr.waveAmp;
        if (pr.homing) {
          const desired = Math.atan2(player.y - pr.y, player.x - pr.x);
          const curSpd = Math.hypot(pr.vx, pr.vy) || 210;
          pr.vx += (Math.cos(desired) * curSpd - pr.vx) * Math.min(1, dt * 2.2);
          pr.vy += (Math.sin(desired) * curSpd - pr.vy) * Math.min(1, dt * 2.2);
        }
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        if (pr.bounces > 0 && pr.y > GROUND_Y - pr.r) {
          pr.y = GROUND_Y - pr.r;
          pr.vy = -Math.abs(pr.vy) * 0.78;
          pr.bounces--;
          spawnParticles(pr.x, GROUND_Y, '#FFC857', 5, 90);
        }
        if (pr.life <= 0 || (pr.y > GROUND_Y + 12 && !pr.bounces)) {
          projectiles.splice(i, 1);
          continue;
        }
        if (pr.from === 'player') {
          let hit = false;
          if (boss && boss.active && !boss.defeated && Math.hypot(pr.x - boss.x, pr.y - boss.y) < 42) {
            damageBoss(1, '⚡ CHRONO-PULSE!');
            hit = true;
            if (!projectiles.length || boss.defeated) break;
          }
          if (!hit) {
            for (let mi = minions.length - 1; mi >= 0; mi--) {
              const m = minions[mi];
              if (m && Math.hypot(pr.x - m.x, pr.y - m.y) < 28) {
                destroyMinion(mi);
                hit = true;
                break;
              }
            }
          }
          if (!hit) {
            for (let mi = projectiles.length - 1; mi >= 0; mi--) {
              const other = projectiles[mi];
              if (other && other.from === 'boss' && other.destructible && Math.hypot(pr.x - other.x, pr.y - other.y) < 26) {
                spawnParticles(other.x, other.y, '#FFC857', 12, 140);
                addFloatText(other.x, other.y - 14, '💥 MISSILE SHOT DOWN!', '#00F5D4');
                projectiles.splice(mi, 1);
                hit = true;
                break;
              }
            }
          }
          if (!hit) {
            for (const hz of hazards) {
              if (!hz.dead && hz.destructible && Math.hypot(pr.x - hz.curX, pr.y - hz.curY) < 28) {
                hz.dead = true;
                save.score += 60;
                spawnParticles(hz.curX, hz.curY, '#00F5D4', 16, 170);
                addFloatText(hz.curX, hz.curY - 18, '💥 DRONE DESTROYED +60', '#00F5D4');
                if (audio?.playQuizCorrect) audio.playQuizCorrect();
                hit = true;
                break;
              }
            }
          }
          if (hit && projectiles[i] === pr) projectiles.splice(i, 1);
        } else if (pr.from === 'boss') {
          if (Math.hypot(pr.x - player.x, pr.y - player.y) < 30) {
            if (player.mirrorTimer > 0) {
              // Archimedes' Mirror Boon: reflect boss projectile back at the boss!
              pr.from = 'player';
              pr.vx = -pr.vx * 1.45 || player.facing * 520;
              pr.vy = -pr.vy * 0.6;
              pr.color = '#FFC857';
              pr.life = 1.6;
              spawnParticles(pr.x, pr.y, '#FFC857', 12, 160);
              addFloatText(player.x, player.y - 38, '🪞 REFLECTED!', '#FFC857');
              if (audio?.playQuizCorrect) audio.playQuizCorrect();
            } else if (Math.hypot(pr.x - player.x, pr.y - player.y) < 25) {
              hurtPlayer(player.x < pr.x ? -1 : 1);
              if (!projectiles.length) break;
              if (projectiles[i] === pr) projectiles.splice(i, 1);
            }
          }
        }
      }

      if (player.mirrorTimer > 0) player.mirrorTimer = Math.max(0, player.mirrorTimer - dt);

      // Phase 2 Active Arena Hazards (Quicksand, Sweeping Laser, Erupting Magma, Falling Meteors, Gravity Fracture)
      if (boss && boss.active && !boss.defeated && boss.phase2 && boss.phase2.active) {
        const p2 = boss.phase2;
        if (p2.id === 'quicksand' && player.onGround && player.y >= GROUND_Y - 30) {
          p2.hazardTick = (p2.hazardTick || 0) + dt;
          if (p2.hazardTick > 1.1) {
            p2.hazardTick = 0;
            hurtPlayer(player.facing * -1);
          }
        } else if (p2.id === 'laser-sweep') {
          const beamY = 120 + ((Math.sin(t * 1.45) + 1) * 0.5) * (GROUND_Y - 165);
          if (Math.abs(player.y - beamY) < 15) hurtPlayer(player.facing * -1);
        } else if (p2.id === 'magma') {
          const pxScreen = player.x - cameraX;
          [180, 480, 780].forEach((vx, idx) => {
            const cycle = (t * 0.85 + idx * 0.33) % 1;
            if (cycle > 0.72 && Math.abs(pxScreen - vx) < 22 && player.y > GROUND_Y - 135) {
              hurtPlayer(pxScreen < vx ? -1 : 1);
            }
          });
        } else if (p2.id === 'meteor-fall') {
          p2.hazardTick = (p2.hazardTick || 0) + dt;
          if (p2.hazardTick > 2.2) {
            p2.hazardTick = 0;
            projectiles.push({
              from: 'boss',
              shape: 'icicle',
              x: Math.max(boss.arenaMinX, Math.min(boss.arenaMaxX, player.x + (Math.random() - 0.5) * 140)),
              y: 16,
              vx: 0,
              vy: 290,
              r: 11,
              color: '#FF8F4A',
              life: 2.0
            });
          }
        } else if (p2.id === 'gravflip' && !player.onGround && player.vy > 0) {
          // Low-gravity temporal float during Temporis Phase 2
          player.vy *= 0.94;
        }
      }

      // Pantheon Ghost Pip recording (sampled every 0.15s)
      if (pantheon.active) {
        pantheon.recordAcc += dt;
        if (pantheon.recordAcc >= 0.15) {
          pantheon.recordAcc = 0;
          pantheon.recording.push({
            ms: Math.round(performance.now() - pantheon.startMs),
            ch: chapter.index,
            x: Math.round(player.x),
            y: Math.round(player.y),
            facing: player.facing
          });
        }
      }

      // Collect Golden Chrono-Motes (with Temporal Magnet Upgrade!)
      const magRange = getUpgradeLevel('magnet-aura') > 0 ? 115 : 26;
      for (const m of motes) {
        if (m.collected) continue;
        const dist = Math.hypot(player.x - m.x, player.y - m.y);
        if (dist < magRange && dist > 26) {
          m.x += (player.x - m.x) * Math.min(1, dt * 8);
          m.y += (player.y - m.y) * Math.min(1, dt * 8);
        }
        if (dist < 26) {
          m.collected = true;
          save.score += hasBoon('ada-overclock') ? 30 : 20;
          awardShards(3);
          persistSave();
          spawnParticles(m.x, m.y, '#FFC857', 6, 90);
          addFloatText(m.x, m.y - 12, '+20', '#FFE066');
          scoreEl.textContent = String(Math.floor(save.score));
        }
      }

      // Update & Check Hazards
      for (const hz of hazards) {
        if (hz.dead) continue;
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

    // Moving & Static Platforms + Bounce Jump-Pads
    platforms.forEach((pf) => drawPlatform(pf, cameraX));
    bouncePads.forEach((bp) => drawBouncePad(ctx, bp, cameraX, t, W));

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

    // Chapter I: Signal Braziers + fading purple Cult Chrono-Fog
    braziers.forEach((br) => drawBrazier(ctx, br, cameraX, t, W));
    if (chapter.missionType === 'braziers') {
      const unlitRatio = braziers.filter((b) => !b.lit).length / Math.max(1, braziers.length);
      if (unlitRatio > 0) {
        ctx.fillStyle = `rgba(124, 58, 237, ${unlitRatio * 0.14})`;
        ctx.fillRect(0, 0, W, GROUND_Y);
      }
    }

    // Chapter III: Stasis-Trapped Scholars & Cult Spy
    suspects.forEach((sus) => drawStasisSuspect(ctx, sus, cameraX, t, W, drawDetailedBird));

    // Boss Arena Tactical Pylons & Laser Beams
    pylons.forEach((py) => drawArenaPylon(ctx, py, cameraX, t, W));
    for (const lb of laserBeams) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, lb.life * 2.5);
      ctx.strokeStyle = lb.color;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lb.x1 - cameraX, lb.y1); ctx.lineTo(lb.x2 - cameraX, lb.y2); ctx.stroke();
      ctx.strokeStyle = '#FFF7DC';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }

    // Hazards (skip destroyed Cult drones)
    hazards.forEach((hz) => { if (!hz.dead) drawHazardEntity(hz, cameraX, t); });

    // Boss Character, Summoned Minions, Dropped Hearts & Projectiles
    if (boss && !boss.defeated) drawBossEntity(ctx, boss, cameraX, t, W);
    minions.forEach((m) => drawMinionEntity(ctx, m, cameraX, t, W));
    heartPickups.forEach((h) => drawHeartPickup(ctx, h, cameraX, t, W));
    projectiles.forEach((pr) => drawProjectile(ctx, pr, cameraX, W, t));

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

    // Live Floating Ember Torch beside Pip during Chapter I Torch Relay!
    if (player.carryingTorch && chapter.missionType === 'braziers') {
      const tx = player.x - cameraX + player.facing * 24;
      const ty = player.y - 12 + Math.sin(t * 10) * 3;
      const tg = ctx.createRadialGradient(tx, ty, 2, tx, ty, 22);
      tg.addColorStop(0, '#FFF7DC');
      tg.addColorStop(0.5, 'rgba(255, 123, 58, 0.8)');
      tg.addColorStop(1, 'rgba(255, 123, 58, 0)');
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.arc(tx, ty, 22, 0, Math.PI * 2); ctx.fill();
    }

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
      if (questStage === 'mission_active') {
        if (chapter.missionType === 'braziers') {
          const nextBr = braziers.find((b) => !b.lit);
          if (nextBr) { targetX = nextBr.x; targetName = nextBr.label; }
        } else if (chapter.missionType === 'mystery') {
          const nextSus = suspects.find((s) => !s.resolved);
          if (nextSus) { targetX = nextSus.x; targetName = nextSus.name; }
        } else if (boss && !boss.defeated) {
          targetX = boss.x;
          targetName = `⚔️ ${boss.name}`;
        }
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

    // Boss Health Bar HUD + Phase 2 Arena Transformation Overlay + Archimedes Mirror Halo + Pantheon Split Timer & PB Ghost!
    if (boss && boss.active && !boss.defeated) {
      if (boss.phase2 && boss.phase2.active) {
        drawPhase2ArenaOverlay(ctx, boss.phase2, t, W, H, GROUND_Y);
      }
      drawBossHud(ctx, boss, W);
    }
    if (player.mirrorTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#FFC857';
      ctx.lineWidth = 3;
      ctx.globalAlpha = Math.min(1, player.mirrorTimer * 2.5);
      ctx.beginPath();
      ctx.arc(player.x - cameraX, player.y, 29, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    if (pantheon.active) {
      const elapsed = performance.now() - pantheon.startMs;
      // Draw PB Ghost Pip if a personal best ghost exists for this boss chapter
      if (Array.isArray(save.pantheonGhost) && save.pantheonGhost.length > 0) {
        const gSample = save.pantheonGhost.find((g) => g.ch === chapter.index && g.ms >= elapsed);
        if (gSample) drawGhostPip(ctx, gSample, cameraX);
      }
      ctx.save();
      ctx.fillStyle = 'rgba(10, 16, 40, 0.88)';
      ctx.beginPath();
      ctx.roundRect(14, 14, 248, 30, 15);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 224, 102, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.font = 'bold 12px Fredoka, sans-serif';
      ctx.fillStyle = '#FFE066';
      ctx.textAlign = 'left';
      ctx.fillText(`🏛️ ${pantheon.step + 1}/${BOSS_CHAPTER_INDICES.length}  ⏱ ${formatSplitTime(elapsed)}  Hits: ${pantheon.hitsTaken}`, 26, 33);
      ctx.restore();
    }

    // Chapter Title Banner
    if (bannerTimer > 0) {
      ctx.globalAlpha = Math.min(1, bannerTimer * 1.3);
      const bY = boss && boss.active ? 66 : 18;
      ctx.fillStyle = 'rgba(9, 15, 40, 0.9)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 270, bY, 540, 36, 18);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.font = 'bold 13.5px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(bannerText, W / 2, bY + 23);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    drawFilmGrain(ctx, W, H);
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
  modal.querySelector('#kz-btn-pulse').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    fireChronoPulse();
  });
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

  modal.querySelector('#kz-chrono-sanctuary-btn').addEventListener('click', () => {
    if (aaaOverlay.hidden || !aaaOverlay.innerHTML.includes('Chrono-Pod Sanctuary')) {
      openSanctuaryHub();
    } else {
      aaaOverlay.hidden = true;
    }
    if (audio?.playClick) audio.playClick();
  });

  modal.querySelector('#kz-chrono-pantheon-btn').addEventListener('click', () => {
    startPantheonRush();
    if (audio?.playEggFound) audio.playEggFound();
  });

  modal.querySelector('#kz-chrono-codex-btn').addEventListener('click', () => {
    aaaOverlay.hidden = true;
    if (codexOverlay.hidden) {
      renderLoreCodex();
      codexOverlay.hidden = false;
    } else {
      codexOverlay.hidden = true;
    }
    if (audio?.playClick) audio.playClick();
  });

  modal.querySelector('#kz-chrono-replay-intro').addEventListener('click', () => {
    codexOverlay.hidden = true;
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
    if ((e.key === 'f' || e.key === 'F') && !e.repeat) {
      e.preventDefault();
      fireChronoPulse();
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
