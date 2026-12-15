// "Outrun History" v2 — Studio-Grade Kurzgesagt Arcade Runner
// Multi-layer parallax eras, era-specific drawn ground & aerial hazards, 3-heart shield system,
// variable jump + double-jump + fast-fall dive, squash-and-stretch bird with evolving era hats,
// Knowledge Fever 2x streak mode, particle bursts, screen-shake, and high-score leaderboard!

const HIGH_SCORE_KEY = 'history_of_life_runner_best_v2';

const RUNNER_ERAS = [
  { name: 'Dawn of Fire',  skyTop: '#160B2E', skyBot: '#3D1942', hillFar: '#2B1238', hillNear: '#4D213B', ground: '#FF6B2B', rim: '#FFE066', accent: '#FF8F4A', hat: 'leaf',   hazard: 'lava',     aerial: 'meteor' },
  { name: 'Neolithic',     skyTop: '#0A2229', skyBot: '#194A44', hillFar: '#103234', hillNear: '#1E5447', ground: '#00C96D', rim: '#B7FF9E', accent: '#00F5D4', hat: 'leaf',   hazard: 'totem',    aerial: 'hawk' },
  { name: 'Bronze Age',    skyTop: '#241418', skyBot: '#5C3422', hillFar: '#3B221C', hillNear: '#6B3E26', ground: '#F5A623', rim: '#FFF3B0', accent: '#FFD166', hat: 'crown',  hazard: 'obelisk',  aerial: 'scarab' },
  { name: 'Classical',     skyTop: '#1C0E32', skyBot: '#46214D', hillFar: '#2C1642', hillNear: '#542958', ground: '#FF4D79', rim: '#FFC4D6', accent: '#FF7597', hat: 'laurel', hazard: 'column',   aerial: 'arrow' },
  { name: 'Medieval',      skyTop: '#130D30', skyBot: '#2F1F5C', hillFar: '#1F1545', hillNear: '#3B2870', ground: '#8B5CF6', rim: '#DDD6FE', accent: '#A78BFA', hat: 'knight', hazard: 'turret',   aerial: 'dragon' },
  { name: 'Renaissance',   skyTop: '#081D36', skyBot: '#13466E', hillFar: '#0D2C4D', hillNear: '#19527A', ground: '#00C4DE', rim: '#B8F3FF', accent: '#4DC7EB', hat: 'beret',  hazard: 'gear',     aerial: 'glider' },
  { name: 'Industrial',    skyTop: '#1D131D', skyBot: '#47282A', hillFar: '#2B1B24', hillNear: '#54322E', ground: '#FF7B38', rim: '#FFD2A6', accent: '#FF9F68', hat: 'tophat', hazard: 'chimney',  aerial: 'zeppelin' },
  { name: 'Space & Future',skyTop: '#060D28', skyBot: '#142B66', hillFar: '#0C1B47', hillNear: '#19357A', ground: '#3B82F6', rim: '#93C5FD', accent: '#00F5D4', hat: 'astro',  hazard: 'pylon',    aerial: 'drone' }
];

function getCivRank(score) {
  if (score >= 2500) return '🌌 Type III Galactic Civilization';
  if (score >= 1600) return '🛸 Type II Dyson Architect';
  if (score >= 1000) return '🚀 Orbital Explorer';
  if (score >= 600)  return '🎨 Renaissance Polymath';
  if (score >= 300)  return '🏛️ Bronze-Age Builder';
  return '🔥 Fearless Fire-Starter';
}

function injectRunnerStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-runner-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-runner-styles';
  style.textContent = `
    .kz-runner-modal {
      position: fixed;
      inset: 0;
      z-index: 1270;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(4, 8, 22, 0.88);
      backdrop-filter: blur(12px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-runner-modal[hidden] { display: none; }
    .kz-runner-card {
      width: min(920px, 100%);
      padding: 18px 22px 20px;
      border-radius: 24px;
      background: linear-gradient(158deg, #161042 0%, #0b1634 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.22), 0 28px 75px rgba(0, 0, 0, 0.7);
    }
    .kz-runner-hud {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 8px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.92rem;
      color: #fff6df;
    }
    .kz-runner-pills {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .kz-runner-pill {
      padding: 4px 11px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      font-size: 0.82rem;
      font-variant-numeric: tabular-nums;
    }
    .kz-runner-pill.is-fever {
      background: linear-gradient(135deg, #ffc857, #ff5e7e);
      color: #160c36;
      font-weight: 700;
    }
    .kz-runner-canvas-wrap {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      background: #0b1230;
      margin: 12px 0 8px;
      box-shadow: inset 0 0 0 1px rgba(255, 247, 220, 0.12), 0 14px 36px rgba(0, 0, 0, 0.45);
      touch-action: manipulation;
    }
    .kz-runner-canvas {
      display: block;
      width: 100%;
      height: auto;
      cursor: pointer;
    }
    .kz-runner-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      background: rgba(6, 12, 30, 0.76);
      backdrop-filter: blur(4px);
      text-align: center;
      padding: 20px;
    }
    .kz-runner-overlay[hidden] { display: none; }
    .kz-runner-keys {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      font-size: 0.78rem;
      color: #9bb3de;
    }
    .kz-runner-keys kbd {
      background: rgba(255, 255, 255, 0.1);
      padding: 2px 7px;
      border-radius: 6px;
      color: #fff6df;
      font-family: var(--font-display, 'Fredoka', sans-serif);
    }
  `;
  document.head.appendChild(style);
}

export function createBirdRunnerGame({ audio = null } = {}) {
  injectRunnerStyles();

  const modal = document.createElement('div');
  modal.className = 'kz-runner-modal';
  modal.hidden = true;
  modal.innerHTML = `
    <div class="kz-runner-card" role="dialog" aria-modal="true" aria-label="Outrun History Bird Runner">
      <div class="kz-pass-head">
        <div>
          <h2 class="kz-pass-title">🐦 Outrun History</h2>
          <p class="kz-pass-sub">Sprint across 8 eras, dodge ground &amp; sky hazards, chain 5 sparks for 2× Knowledge Fever!</p>
        </div>
        <button type="button" class="kz-pass-btn is-close" id="kz-run-close">Close</button>
      </div>
      <div class="kz-runner-hud">
        <div class="kz-runner-pills">
          <span class="kz-runner-pill" id="kz-run-hearts">❤️❤️❤️</span>
          <span class="kz-runner-pill" id="kz-run-era">🔥 Dawn of Fire</span>
          <span class="kz-runner-pill" id="kz-run-fever" hidden>⚡ 2× FEVER!</span>
        </div>
        <div class="kz-runner-pills">
          <span class="kz-runner-pill">Score: <strong id="kz-run-score">0</strong></span>
          <span class="kz-runner-pill">Best: <strong id="kz-run-best">0</strong></span>
        </div>
      </div>
      <div class="kz-runner-canvas-wrap">
        <canvas class="kz-runner-canvas" id="kz-run-canvas" width="860" height="360"></canvas>
        <div class="kz-runner-overlay" id="kz-run-overlay">
          <h3 style="margin:0;font-family:Fredoka,sans-serif;font-size:1.65rem;color:#fff7dc" id="kz-run-msg">Outrun 1.5 Million Years!</h3>
          <p style="margin:0;color:#c2d4f4;font-size:0.92rem;max-width:460px" id="kz-run-rank">Double-jump over obstacles, fast-fall with ↓, grab cyan Shields &amp; chain 5 golden sparks for 2× Fever.</p>
          <button type="button" class="kz-pass-btn is-primary" id="kz-run-start" style="font-size:0.96rem;padding:10px 22px">▶ Start Run</button>
        </div>
      </div>
      <div class="kz-runner-keys">
        <span><kbd>Space</kbd> / <kbd>↑</kbd> / Tap = Jump &amp; Double-Jump</span>
        <span><kbd>↓</kbd> / <kbd>S</kbd> = Fast-Fall Dive</span>
        <span>🛡️ Cyan Orb = Shield • ✨ 5 Sparks = 2× Fever</span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#kz-run-canvas');
  const ctx = canvas.getContext('2d');
  const W = 860;
  const H = 360;
  const GROUND_Y = 296;

  const overlay = modal.querySelector('#kz-run-overlay');
  const msgEl = modal.querySelector('#kz-run-msg');
  const rankEl = modal.querySelector('#kz-run-rank');
  const scoreEl = modal.querySelector('#kz-run-score');
  const bestEl = modal.querySelector('#kz-run-best');
  const eraEl = modal.querySelector('#kz-run-era');
  const heartsEl = modal.querySelector('#kz-run-hearts');
  const feverEl = modal.querySelector('#kz-run-fever');

  let best = 0;
  try { best = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0); } catch {}
  bestEl.textContent = String(best);

  let running = false;
  let rafId = 0;
  let lastTs = 0;
  let score = 0;
  let dist = 0;
  let speed = 340;
  let lives = 3;
  let invulnTimer = 0;
  let hasShield = false;
  let streak = 0;
  let feverTimer = 0;
  let shakeTimer = 0;
  let currentEraIdx = 0;
  let eraBannerText = '';
  let eraBannerTimer = 0;
  let hazardCooldown = 1.1;
  let sparkCooldown = 0.7;
  let shieldCooldown = 10;

  let bird = { x: 132, y: GROUND_Y - 22, vy: 0, jumps: 0, sx: 1, sy: 1, rot: 0, flap: 0 };
  let hazards = [];
  let sparks = [];
  let shields = [];
  let particles = [];
  let floatTexts = [];

  function spawnParticles(x, y, color, count = 10, spd = 160) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const mag = (0.35 + Math.random() * 0.75) * spd;
      particles.push({
        x, y,
        vx: Math.cos(ang) * mag,
        vy: Math.sin(ang) * mag - 40,
        r: 2.5 + Math.random() * 4.5,
        color,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7
      });
    }
  }

  function addFloatText(x, y, text, color = '#FFF7DC') {
    floatTexts.push({ x, y, text, color, life: 0.85 });
  }

  function updateHUD(era) {
    scoreEl.textContent = String(Math.floor(score));
    eraEl.textContent = `🌍 ${era.name}`;
    heartsEl.textContent = (hasShield ? '🛡️ ' : '') + '❤️'.repeat(Math.max(0, lives)) + '🖤'.repeat(Math.max(0, 3 - lives));
    feverEl.hidden = feverTimer <= 0;
    feverEl.classList.toggle('is-fever', feverTimer > 0);
  }

  function jump() {
    if (!running) return;
    if (bird.jumps < 2) {
      const isDouble = bird.jumps === 1;
      bird.vy = isDouble ? -540 : -610;
      bird.jumps++;
      bird.sx = 0.82;
      bird.sy = 1.24;
      spawnParticles(bird.x - 6, bird.y + 18, isDouble ? '#4DC7EB' : '#FFF7DC', isDouble ? 10 : 7, 130);
      if (audio?.playClick) audio.playClick();
    }
  }

  function fastFall() {
    if (!running) return;
    if (bird.y < GROUND_Y - 24) {
      bird.vy = Math.max(bird.vy, 680);
      bird.sx = 0.85;
      bird.sy = 1.2;
    }
  }

  function resetRun() {
    score = 0;
    dist = 0;
    speed = 340;
    lives = 3;
    invulnTimer = 0;
    hasShield = false;
    streak = 0;
    feverTimer = 0;
    shakeTimer = 0;
    currentEraIdx = 0;
    eraBannerText = '🔥 ENTERING DAWN OF FIRE';
    eraBannerTimer = 1.6;
    hazardCooldown = 1.0;
    sparkCooldown = 0.5;
    shieldCooldown = 11;
    bird = { x: 132, y: GROUND_Y - 22, vy: 0, jumps: 0, sx: 1, sy: 1, rot: 0, flap: 0 };
    hazards = [];
    sparks = [];
    shields = [];
    particles = [];
    floatTexts = [];
    overlay.hidden = true;
    running = true;
    lastTs = performance.now();
    updateHUD(RUNNER_ERAS[0]);
    rafId = requestAnimationFrame(loop);
  }

  function endRun() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    const finalScore = Math.floor(score);
    if (finalScore > best) {
      best = finalScore;
      try { localStorage.setItem(HIGH_SCORE_KEY, String(best)); } catch {}
      bestEl.textContent = String(best);
    }
    msgEl.textContent = `Run Complete — ${finalScore} pts!`;
    rankEl.textContent = `${getCivRank(finalScore)} • Reached ${RUNNER_ERAS[currentEraIdx].name}`;
    modal.querySelector('#kz-run-start').textContent = '↻ Play Again';
    overlay.hidden = false;
    if (audio?.playQuizWrong) audio.playQuizWrong();
  }

  function drawSkyAndParallax(era, t) {
    // Rich Kurzgesagt sky gradient
    const sg = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
    sg.addColorStop(0, era.skyTop);
    sg.addColorStop(1, era.skyBot);
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, W, GROUND_Y);

    // Glowing Kurzgesagt sun/moon orb
    const orbX = 680;
    const orbY = 82;
    const glow = ctx.createRadialGradient(orbX, orbY, 12, orbX, orbY, 92);
    glow.addColorStop(0, `${era.rim}88`);
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 92, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = era.rim;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 28, 0, Math.PI * 2);
    ctx.fill();

    // Twinkling stars
    ctx.fillStyle = 'rgba(255, 247, 220, 0.55)';
    for (let i = 0; i < 24; i++) {
      const sx = ((i * 97 - dist * 0.06) % W + W) % W;
      const sy = 16 + (i * 41) % 135;
      const r = 1.2 + ((i % 3) * 0.6);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pill clouds (slow parallax)
    ctx.fillStyle = 'rgba(216, 243, 255, 0.18)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 250 - dist * 0.14) % (W + 140) + (W + 140)) % (W + 140) - 70;
      const cy = 54 + (i % 2) * 34;
      ctx.beginPath();
      ctx.roundRect(cx, cy, 74, 16, 8);
      ctx.arc(cx + 24, cy, 13, 0, Math.PI * 2);
      ctx.arc(cx + 46, cy - 2, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    // Far rolling Kurzgesagt hills
    ctx.fillStyle = era.hillFar;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= W + 40; x += 40) {
      const y = GROUND_Y - 58 - Math.sin((x + dist * 0.22) * 0.008) * 28 - Math.cos((x + dist * 0.22) * 0.017) * 14;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Near hills + distant silhouettes
    ctx.fillStyle = era.hillNear;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    for (let x = 0; x <= W + 30; x += 30) {
      const y = GROUND_Y - 24 - Math.sin((x + dist * 0.48) * 0.014) * 16;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, GROUND_Y);
    ctx.closePath();
    ctx.fill();

    // Sculpted Kurzgesagt ground band + strata
    ctx.fillStyle = era.ground;
    ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    ctx.fillStyle = 'rgba(5, 10, 28, 0.22)';
    ctx.fillRect(0, GROUND_Y + 26, W, H - GROUND_Y - 26);
    ctx.fillStyle = era.rim;
    ctx.fillRect(0, GROUND_Y, W, 5);

    // Scrolling ground pebbles
    ctx.fillStyle = 'rgba(255, 247, 220, 0.22)';
    for (let i = 0; i < 16; i++) {
      const px = ((i * 72 - dist) % (W + 40) + (W + 40)) % (W + 40) - 20;
      const py = GROUND_Y + 14 + (i % 3) * 14;
      ctx.beginPath();
      ctx.ellipse(px, py, 7 + (i % 4) * 2, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fever speed lines
    if (feverTimer > 0) {
      ctx.strokeStyle = 'rgba(255, 200, 87, 0.28)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        const lx = ((i * 180 - t * 900) % W + W) % W;
        const ly = 40 + i * 44;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 65, ly);
        ctx.stroke();
      }
    }
  }

  function drawHazard(hz, era, t) {
    ctx.save();
    if (hz.kind === 'aerial') {
      // Hovering glowing drone / fireball / pterodactyl orb
      const bob = Math.sin(t * 9 + hz.phase) * 5;
      const cy = hz.y + bob;
      ctx.fillStyle = '#FF3D68';
      ctx.beginPath();
      ctx.ellipse(hz.x + hz.w / 2, cy, hz.w / 2, hz.h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.beginPath();
      ctx.arc(hz.x + hz.w * 0.34, cy - 1, 5, 0, Math.PI * 2);
      ctx.fill();
      // Trail flame
      ctx.fillStyle = 'rgba(255, 143, 74, 0.65)';
      ctx.beginPath();
      ctx.moveTo(hz.x + hz.w - 2, cy - 6);
      ctx.lineTo(hz.x + hz.w + 18, cy);
      ctx.lineTo(hz.x + hz.w - 2, cy + 6);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }

    // Era-styled ground obstacle with Kurzgesagt dual-tone cel shading!
    const x = hz.x;
    const y = GROUND_Y - hz.h;
    const w = hz.w;
    const h = hz.h;

    if (era.hazard === 'lava' || era.hazard === 'obelisk') {
      // Dual-shaded volcanic spire / obelisk
      ctx.fillStyle = '#F25C2A';
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y);
      ctx.lineTo(x + w * 0.5, y);
      ctx.lineTo(x + w * 0.5, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#9E162A';
      ctx.beginPath();
      ctx.moveTo(x + w * 0.5, y);
      ctx.lineTo(x + w, GROUND_Y);
      ctx.lineTo(x + w * 0.5, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      // Glowing cap
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(x + w * 0.5, y + 6, 4.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (era.hazard === 'gear') {
      // Spinning Renaissance/Industrial gear
      const cx = x + w / 2;
      const cy = GROUND_Y - h * 0.48;
      ctx.translate(cx, cy);
      ctx.rotate(-t * 5);
      ctx.fillStyle = '#FF5E7E';
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        ctx.fillRect(-5, -h * 0.52, 10, h * 0.24);
      }
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#160C36';
      ctx.beginPath();
      ctx.arc(0, 0, h * 0.16, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Rounded cel-shaded monument / turret / plasma pylon
      ctx.fillStyle = '#FF4D79';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, [10, 10, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#A81742';
      ctx.beginPath();
      ctx.roundRect(x + w * 0.52, y, w * 0.48, h, [0, 10, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#FFE066';
      ctx.fillRect(x + 6, y + 10, w - 12, 6);
    }
    ctx.restore();
  }

  function drawBird(era, t) {
    if (invulnTimer > 0 && Math.floor(t * 16) % 2 === 0) return;
    ctx.save();
    ctx.translate(bird.x, bird.y);
    ctx.rotate(bird.rot);
    ctx.scale(bird.sx, bird.sy);

    // Fever rainbow exhaust aura
    if (feverTimer > 0) {
      ctx.fillStyle = 'rgba(255, 200, 87, 0.45)';
      ctx.beginPath();
      ctx.ellipse(-20, 4, 18, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Running legs
    const onGround = bird.y >= GROUND_Y - 23;
    const legSwing = onGround ? Math.sin(t * 24) * 7 : 4;
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 14);
    ctx.lineTo(-4 + legSwing, 23);
    ctx.moveTo(5, 14);
    ctx.lineTo(5 - legSwing, 23);
    ctx.stroke();

    // Round cel-shaded Kurzgesagt bird body
    ctx.fillStyle = feverTimer > 0 ? '#FFC857' : '#4DC7EB';
    ctx.beginPath();
    ctx.ellipse(0, 0, 17, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    // Sunlit belly highlight
    ctx.fillStyle = 'rgba(255, 247, 220, 0.34)';
    ctx.beginPath();
    ctx.ellipse(-4, -5, 9, 10, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // Flapping wing
    ctx.fillStyle = feverTimer > 0 ? '#FF6B2B' : '#1896A0';
    ctx.beginPath();
    ctx.ellipse(-5, 3, 10, 6.5, Math.sin(bird.flap) * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eye
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(6, -5, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#081428';
    ctx.beginPath();
    ctx.arc(7.5, -5, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(15, -2);
    ctx.lineTo(26, 2);
    ctx.lineTo(15, 7);
    ctx.closePath();
    ctx.fill();

    // Era-evolving hat!
    if (era.hat === 'crown') {
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.moveTo(-9, -16); ctx.lineTo(-10, -27); ctx.lineTo(-3, -21); ctx.lineTo(1, -29); ctx.lineTo(5, -21); ctx.lineTo(11, -27); ctx.lineTo(9, -16);
      ctx.closePath();
      ctx.fill();
    } else if (era.hat === 'tophat') {
      ctx.fillStyle = '#1E1B4B';
      ctx.fillRect(-13, -19, 26, 4);
      ctx.fillRect(-9, -33, 18, 15);
      ctx.fillStyle = '#FF5E7E';
      ctx.fillRect(-9, -22, 18, 3);
    } else if (era.hat === 'astro') {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fillStyle = 'rgba(184, 238, 255, 0.22)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(2, -3, 21, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Cute crest feather
      ctx.fillStyle = era.accent;
      ctx.beginPath();
      ctx.ellipse(-2, -19, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // Active Shield bubble
    if (hasShield) {
      ctx.strokeStyle = '#00F5D4';
      ctx.fillStyle = 'rgba(0, 245, 212, 0.14)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(1, 0, 27, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function loop(ts) {
    if (!running) return;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const t = ts / 1000;

    // Speed & score progression
    const mult = feverTimer > 0 ? 2 : 1;
    speed = Math.min(620, 340 + score * 0.14) * (feverTimer > 0 ? 1.12 : 1);
    dist += speed * dt;
    score += dt * 28 * mult;

    if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);
    if (feverTimer > 0) feverTimer = Math.max(0, feverTimer - dt);
    if (shakeTimer > 0) shakeTimer = Math.max(0, shakeTimer - dt);
    if (eraBannerTimer > 0) eraBannerTimer = Math.max(0, eraBannerTimer - dt);

    const nextEraIdx = Math.min(RUNNER_ERAS.length - 1, Math.floor(score / 260));
    if (nextEraIdx !== currentEraIdx) {
      currentEraIdx = nextEraIdx;
      eraBannerText = `✨ ENTERING ${RUNNER_ERAS[currentEraIdx].name.toUpperCase()}!`;
      eraBannerTimer = 2.0;
      if (audio?.playEggFound) audio.playEggFound();
    }
    const era = RUNNER_ERAS[currentEraIdx];
    updateHUD(era);

    // Bird physics + squash/stretch recovery
    const wasAir = bird.y < GROUND_Y - 22;
    bird.vy += 1780 * dt;
    bird.y += bird.vy * dt;
    bird.flap += dt * (wasAir ? 22 : 12);
    bird.sx += (1 - bird.sx) * Math.min(1, dt * 14);
    bird.sy += (1 - bird.sy) * Math.min(1, dt * 14);
    bird.rot = Math.max(-0.35, Math.min(0.32, bird.vy * 0.00055));

    if (bird.y >= GROUND_Y - 22) {
      bird.y = GROUND_Y - 22;
      if (wasAir && bird.vy > 220) {
        bird.sx = 1.24;
        bird.sy = 0.78;
        spawnParticles(bird.x, GROUND_Y - 2, era.rim, 6, 95);
      }
      bird.vy = 0;
      bird.jumps = 0;
      bird.rot = 0;
    }

    // Spawners
    hazardCooldown -= dt;
    if (hazardCooldown <= 0) {
      const canAerial = score > 160 && Math.random() < 0.34;
      if (canAerial) {
        hazards.push({
          kind: 'aerial',
          x: W + 30,
          y: GROUND_Y - 76 - Math.random() * 58,
          w: 34,
          h: 22,
          phase: Math.random() * 6
        });
      } else {
        hazards.push({
          kind: 'ground',
          x: W + 30,
          w: 28 + Math.random() * 14,
          h: 34 + Math.random() * 26
        });
      }
      hazardCooldown = Math.max(0.68, 1.38 - speed * 0.0009) * (0.85 + Math.random() * 0.35);
    }

    sparkCooldown -= dt;
    if (sparkCooldown <= 0) {
      // Spawn an inviting arc of 1-3 golden sparks
      const count = Math.random() < 0.45 ? 3 : 1;
      const baseY = GROUND_Y - 58 - Math.random() * 88;
      for (let k = 0; k < count; k++) {
        sparks.push({ x: W + 30 + k * 34, y: baseY - (k === 1 ? 16 : 0), r: 9.5 });
      }
      sparkCooldown = 1.05 + Math.random() * 0.65;
    }

    shieldCooldown -= dt;
    if (shieldCooldown <= 0 && !hasShield) {
      shields.push({ x: W + 40, y: GROUND_Y - 96 - Math.random() * 50, r: 13 });
      shieldCooldown = 15 + Math.random() * 6;
    }

    // Render frame (with micro screen-shake on hit)
    ctx.save();
    if (shakeTimer > 0) {
      const mag = shakeTimer * 24;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    drawSkyAndParallax(era, t);

    // Update & draw sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x -= speed * dt;
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(sp.x - 2, sp.y - 2, 4, 0, Math.PI * 2);
      ctx.fill();

      const dx = sp.x - bird.x;
      const dy = sp.y - bird.y;
      if (dx * dx + dy * dy < 30 * 30) {
        const pts = 40 * mult;
        score += pts;
        streak++;
        spawnParticles(sp.x, sp.y, '#FFC857', 10, 150);
        addFloatText(sp.x, sp.y - 10, `+${pts}`, '#FFC857');
        if (streak >= 5 && feverTimer <= 0) {
          feverTimer = 6.5;
          streak = 0;
          addFloatText(bird.x, bird.y - 36, '⚡ 2× FEVER!', '#FF5E7E');
          if (audio?.playEggFound) audio.playEggFound();
        } else if (audio?.playQuizCorrect) {
          audio.playQuizCorrect();
        }
        sparks.splice(i, 1);
      } else if (sp.x < -30) {
        sparks.splice(i, 1);
      }
    }

    // Update & draw shields
    for (let i = shields.length - 1; i >= 0; i--) {
      const sh = shields[i];
      sh.x -= speed * dt;
      ctx.fillStyle = 'rgba(0, 245, 212, 0.25)';
      ctx.strokeStyle = '#00F5D4';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(sh.x, sh.y, sh.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FFF7DC';
      ctx.font = 'bold 12px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🛡️', sh.x, sh.y + 4);

      const dx = sh.x - bird.x;
      const dy = sh.y - bird.y;
      if (dx * dx + dy * dy < 32 * 32) {
        hasShield = true;
        spawnParticles(sh.x, sh.y, '#00F5D4', 14, 180);
        addFloatText(sh.x, sh.y - 12, 'SHIELD ON!', '#00F5D4');
        if (audio?.playEggFound) audio.playEggFound();
        shields.splice(i, 1);
      } else if (sh.x < -30) {
        shields.splice(i, 1);
      }
    }

    // Update & draw hazards
    for (let i = hazards.length - 1; i >= 0; i--) {
      const hz = hazards[i];
      hz.x -= (hz.kind === 'aerial' ? speed * 1.18 : speed) * dt;
      drawHazard(hz, era, t);

      if (invulnTimer <= 0) {
        const hitX = bird.x + 11 > hz.x + 5 && bird.x - 11 < hz.x + hz.w - 5;
        const hitY = hz.kind === 'aerial'
          ? Math.abs(bird.y - hz.y) < 22
          : bird.y + 15 > GROUND_Y - hz.h + 6;
        if (hitX && hitY) {
          if (hasShield) {
            hasShield = false;
            invulnTimer = 1.1;
            shakeTimer = 0.22;
            spawnParticles(bird.x, bird.y, '#00F5D4', 16, 200);
            addFloatText(bird.x, bird.y - 26, 'SHIELD SAVED!', '#00F5D4');
            hazards.splice(i, 1);
            if (audio?.playTimelineGlitch) audio.playTimelineGlitch();
            continue;
          } else {
            lives--;
            streak = 0;
            invulnTimer = 1.3;
            shakeTimer = 0.35;
            spawnParticles(bird.x, bird.y, '#FF4D79', 18, 220);
            addFloatText(bird.x, bird.y - 26, '-1 ❤️', '#FF5E7E');
            hazards.splice(i, 1);
            if (lives <= 0) {
              ctx.restore();
              updateHUD(era);
              endRun();
              return;
            }
            if (audio?.playQuizWrong) audio.playQuizWrong();
            continue;
          }
        }
      }
      if (hz.x < -60) hazards.splice(i, 1);
    }

    drawBird(era, t);

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 420 * dt;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating score popups
    ctx.font = 'bold 15px Fredoka, sans-serif';
    ctx.textAlign = 'center';
    for (let i = floatTexts.length - 1; i >= 0; i--) {
      const ft = floatTexts[i];
      ft.life -= dt;
      if (ft.life <= 0) { floatTexts.splice(i, 1); continue; }
      ft.y -= 44 * dt;
      ctx.globalAlpha = Math.min(1, ft.life * 1.6);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    // Era Transition Banner
    if (eraBannerTimer > 0) {
      ctx.globalAlpha = Math.min(1, eraBannerTimer * 1.4);
      ctx.fillStyle = 'rgba(10, 16, 42, 0.82)';
      ctx.beginPath();
      ctx.roundRect(W / 2 - 175, 22, 350, 38, 19);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.font = 'bold 16px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(eraBannerText, W / 2, 46);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', jump);
  modal.querySelector('#kz-run-start').addEventListener('click', resetRun);
  modal.querySelector('#kz-run-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      if (!running) resetRun();
      else jump();
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      fastFall();
    }
  });

  function open() {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    modal.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  return { open, close };
}
