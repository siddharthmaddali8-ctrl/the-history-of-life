// "Outrun History" — Playable Kurzgesagt Bird Runner Mini-Game
// Sprint across all 10 historical eras, jump over era-specific hazards (Space / Up / Click / Tap),
// collect golden sparks of knowledge, and earn a Civilization Rank!

const HIGH_SCORE_KEY = 'history_of_life_runner_best_v1';

const RUNNER_ERAS = [
  { name: 'Prehistory',    sky: '#2A143B', ground: '#FF6B2B', hazard: 'boulder',  color: '#FF6B2B' },
  { name: 'Neolithic',     sky: '#143836', ground: '#00E07A', hazard: 'stump',    color: '#00E07A' },
  { name: 'Bronze Age',    sky: '#3A261E', ground: '#FFB800', hazard: 'pyramid',  color: '#FFB800' },
  { name: 'Classical',     sky: '#2D1A42', ground: '#FF4D79', hazard: 'column',   color: '#FF4D79' },
  { name: 'Medieval',      sky: '#1E1542', ground: '#9B5CFF', hazard: 'tower',    color: '#9B5CFF' },
  { name: 'Renaissance',   sky: '#102B4A', ground: '#00D4E6', hazard: 'gear',     color: '#00D4E6' },
  { name: 'Industrial',    sky: '#2C1D28', ground: '#FF8C42', hazard: 'chimney',  color: '#FF8C42' },
  { name: 'Space & Future',sky: '#0E1C48', ground: '#4DC7EB', hazard: 'asteroid', color: '#4DC7EB' }
];

function getCivRank(score) {
  if (score >= 1200) return '🌌 Type II Civilization';
  if (score >= 800) return '🚀 Orbital Explorer';
  if (score >= 500) return '🎨 Renaissance Polymath';
  if (score >= 250) return '🏛️ Bronze-Age Architect';
  return '🔥 Fearless Hunter-Gatherer';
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
      padding: 18px;
      background: rgba(5, 10, 26, 0.86);
      backdrop-filter: blur(10px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-runner-modal[hidden] { display: none; }
    .kz-runner-card {
      width: min(820px, 100%);
      padding: 20px 22px;
      border-radius: 24px;
      background: linear-gradient(158deg, #161042 0%, #0b1634 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 28px 70px rgba(0, 0, 0, 0.65);
    }
    .kz-runner-canvas-wrap {
      position: relative;
      border-radius: 18px;
      overflow: hidden;
      background: #0d1638;
      margin: 12px 0;
      touch-action: manipulation;
    }
    .kz-runner-canvas {
      display: block;
      width: 100%;
      height: auto;
      cursor: pointer;
    }
    .kz-runner-hud {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.9rem;
      color: #fff6df;
    }
    .kz-runner-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      background: rgba(6, 12, 30, 0.72);
      text-align: center;
      padding: 16px;
    }
    .kz-runner-overlay[hidden] { display: none; }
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
          <p class="kz-pass-sub">Press Space / Up or Tap to jump (double-jump enabled!). Collect golden sparks!</p>
        </div>
        <button type="button" class="kz-pass-btn is-close" id="kz-run-close">Close</button>
      </div>
      <div class="kz-runner-hud">
        <span id="kz-run-era">Era: Prehistory</span>
        <span>Score: <strong id="kz-run-score">0</strong> • Best: <strong id="kz-run-best">0</strong></span>
      </div>
      <div class="kz-runner-canvas-wrap">
        <canvas class="kz-runner-canvas" id="kz-run-canvas" width="760" height="300"></canvas>
        <div class="kz-runner-overlay" id="kz-run-overlay">
          <h3 style="margin:0;font-family:Fredoka,sans-serif;font-size:1.5rem;color:#fff7dc" id="kz-run-msg">Ready to Sprint Through Time?</h3>
          <p style="margin:0;color:#b8cdf2;font-size:0.9rem" id="kz-run-rank">Dodge era hazards and grab sparks of knowledge.</p>
          <button type="button" class="kz-pass-btn is-primary" id="kz-run-start">▶ Start Run</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const canvas = modal.querySelector('#kz-run-canvas');
  const ctx = canvas.getContext('2d');
  const overlay = modal.querySelector('#kz-run-overlay');
  const msgEl = modal.querySelector('#kz-run-msg');
  const rankEl = modal.querySelector('#kz-run-rank');
  const scoreEl = modal.querySelector('#kz-run-score');
  const bestEl = modal.querySelector('#kz-run-best');
  const eraEl = modal.querySelector('#kz-run-era');

  let best = 0;
  try { best = Number(localStorage.getItem(HIGH_SCORE_KEY) || 0); } catch {}
  bestEl.textContent = String(best);

  const GROUND_Y = 248;
  let running = false;
  let rafId = 0;
  let score = 0;
  let speed = 5.4;
  let frame = 0;
  let bird = { x: 112, y: GROUND_Y - 22, vy: 0, jumps: 0 };
  let hazards = [];
  let sparks = [];

  function jump() {
    if (!running) return;
    if (bird.jumps < 2) {
      bird.vy = bird.jumps === 0 ? -11.4 : -9.8;
      bird.jumps++;
      if (audio?.playClick) audio.playClick();
    }
  }

  function resetRun() {
    score = 0;
    speed = 5.4;
    frame = 0;
    bird = { x: 112, y: GROUND_Y - 22, vy: 0, jumps: 0 };
    hazards = [];
    sparks = [];
    overlay.hidden = true;
    running = true;
    loop();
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
    rankEl.textContent = `Civilization Rank: ${getCivRank(finalScore)}`;
    modal.querySelector('#kz-run-start').textContent = '↻ Play Again';
    overlay.hidden = false;
    if (audio?.playQuizWrong) audio.playQuizWrong();
  }

  function drawBird(x, y) {
    // Kurzgesagt round explorer bird
    ctx.fillStyle = '#4DC7EB';
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wing
    ctx.fillStyle = '#1896A0';
    ctx.beginPath();
    ctx.ellipse(x - 4, y + 3, 9, 6, Math.sin(frame * 0.35) * 0.35, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(x + 6, y - 5, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#081428';
    ctx.beginPath();
    ctx.arc(x + 7.2, y - 5, 2.3, 0, Math.PI * 2);
    ctx.fill();
    // Beak
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.moveTo(x + 14, y - 2);
    ctx.lineTo(x + 24, y + 2);
    ctx.lineTo(x + 14, y + 6);
    ctx.closePath();
    ctx.fill();
  }

  function loop() {
    if (!running) return;
    frame++;
    score += 0.25;
    speed = Math.min(10.5, 5.4 + score / 280);
    const eraIdx = Math.min(RUNNER_ERAS.length - 1, Math.floor(score / 150));
    const era = RUNNER_ERAS[eraIdx];

    scoreEl.textContent = String(Math.floor(score));
    eraEl.textContent = `Era: ${era.name}`;

    // Physics
    bird.vy += 0.58;
    bird.y += bird.vy;
    if (bird.y >= GROUND_Y - 18) {
      bird.y = GROUND_Y - 18;
      bird.vy = 0;
      bird.jumps = 0;
    }

    // Spawn hazards & golden sparks
    if (frame % Math.max(52, Math.floor(96 - speed * 4)) === 0) {
      const h = 28 + Math.floor(Math.random() * 24);
      hazards.push({ x: 780, w: 26, h, color: era.color });
    }
    if (frame % 75 === 0) {
      sparks.push({ x: 780, y: GROUND_Y - 56 - Math.random() * 74, r: 9 });
    }

    // Draw background
    ctx.fillStyle = era.sky;
    ctx.fillRect(0, 0, 760, 300);

    // Twinkling parallax stars
    ctx.fillStyle = 'rgba(255, 247, 220, 0.5)';
    for (let i = 0; i < 18; i++) {
      const sx = ((i * 89 - frame * 1.1) % 760 + 760) % 760;
      const sy = 22 + (i * 37) % 150;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sculpted ground band
    ctx.fillStyle = era.ground;
    ctx.fillRect(0, GROUND_Y, 760, 52);
    ctx.fillStyle = 'rgba(255, 247, 220, 0.35)';
    ctx.fillRect(0, GROUND_Y, 760, 4);

    // Update & draw sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x -= speed;
      ctx.fillStyle = '#FFC857';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF7DC';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 4, 0, Math.PI * 2);
      ctx.fill();

      const dx = sp.x - bird.x;
      const dy = sp.y - bird.y;
      if (dx * dx + dy * dy < 28 * 28) {
        score += 45;
        sparks.splice(i, 1);
        if (audio?.playQuizCorrect) audio.playQuizCorrect();
      } else if (sp.x < -20) {
        sparks.splice(i, 1);
      }
    }

    // Update & draw hazards
    for (let i = hazards.length - 1; i >= 0; i--) {
      const hz = hazards[i];
      hz.x -= speed;
      ctx.fillStyle = '#FF4D79';
      ctx.beginPath();
      ctx.moveTo(hz.x, GROUND_Y);
      ctx.lineTo(hz.x + hz.w / 2, GROUND_Y - hz.h);
      ctx.lineTo(hz.x + hz.w, GROUND_Y);
      ctx.closePath();
      ctx.fill();

      // Collision check (generous forgiving hitbox)
      if (
        bird.x + 10 > hz.x + 4 &&
        bird.x - 10 < hz.x + hz.w - 4 &&
        bird.y + 14 > GROUND_Y - hz.h + 6
      ) {
        endRun();
        return;
      }
      if (hz.x < -40) hazards.splice(i, 1);
    }

    drawBird(bird.x, bird.y);
    rafId = requestAnimationFrame(loop);
  }

  canvas.addEventListener('pointerdown', jump);
  modal.querySelector('#kz-run-start').addEventListener('click', resetRun);
  modal.querySelector('#kz-run-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

  const onKey = (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.code === 'Space' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!running) resetRun();
      else jump();
    }
  };
  document.addEventListener('keydown', onKey);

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
