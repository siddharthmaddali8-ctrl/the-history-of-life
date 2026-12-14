// "60-Second History Movie" Cinematic Documentary Mode
// Dims the top HUD, glides across the entire timeline in ~60s with dramatic speed-ramps
// at iconic turning points, displays floating Kurzgesagt documentary captions, and syncs audio.

const KEY_TURNING_POINTS = new Set([1, 10, 22, 24, 37, 42, 60, 69, 90, 96, 100, 108, 112]);

function injectMovieStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-movie-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-movie-styles';
  style.textContent = `
    body.kz-movie-active .top-hud,
    body.kz-movie-active #story-trails-bar {
      opacity: 0.08;
      pointer-events: none;
      transition: opacity 0.45s ease;
    }
    .kz-movie-bar {
      position: fixed;
      left: 50%;
      bottom: 18px;
      transform: translateX(-50%);
      z-index: 1180;
      width: min(860px, calc(100vw - 24px));
      padding: 14px 18px;
      border-radius: 20px;
      background: linear-gradient(155deg, rgba(14, 16, 48, 0.94), rgba(6, 12, 30, 0.96));
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.22), 0 22px 54px rgba(0, 0, 0, 0.65);
      color: #fff7dc;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-movie-bar[hidden] { display: none; }
    .kz-movie-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
      flex-wrap: wrap;
    }
    .kz-movie-era {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffc857;
    }
    .kz-movie-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .kz-movie-btn {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 6px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      color: #fff6df;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
    }
    .kz-movie-btn:hover { background: rgba(255, 255, 255, 0.18); }
    .kz-movie-btn.is-exit { background: rgba(255, 94, 126, 0.24); color: #ff9eb1; }
    .kz-movie-caption-title {
      margin: 0 0 2px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.12rem;
      color: #fff7dc;
    }
    .kz-movie-caption-brief {
      margin: 0 0 10px;
      font-size: 0.88rem;
      color: #c2d4f4;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .kz-movie-rail {
      height: 6px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      overflow: hidden;
    }
    .kz-movie-fill {
      height: 100%;
      width: 0%;
      border-radius: 999px;
      background: linear-gradient(90deg, #ff6b2b, #ffc857, #00f5d4, #4dc7eb);
    }
  `;
  document.head.appendChild(style);
}

export function createCinematicMovieMode({
  timelineRoot = null,
  getEvents = () => [],
  getEraForEvent = null,
  audio = null,
  onSyncMinimap = null
} = {}) {
  injectMovieStyles();

  let running = false;
  let paused = false;
  let speedMult = 1;
  let rafId = 0;
  let lastTs = 0;
  let lastCaptionId = null;

  const bar = document.createElement('div');
  bar.className = 'kz-movie-bar';
  bar.hidden = true;
  bar.innerHTML = `
    <div class="kz-movie-top">
      <span class="kz-movie-era" id="kz-movie-era">🎬 60-SECOND HISTORY MOVIE</span>
      <div class="kz-movie-controls">
        <button type="button" class="kz-movie-btn" id="kz-movie-pause">⏸ Pause</button>
        <button type="button" class="kz-movie-btn" id="kz-movie-speed">1×</button>
        <button type="button" class="kz-movie-btn is-exit" id="kz-movie-exit">Exit Movie</button>
      </div>
    </div>
    <h3 class="kz-movie-caption-title" id="kz-movie-title">Beginning of Human History</h3>
    <p class="kz-movie-caption-brief" id="kz-movie-brief">Gliding from 1,500,000 BCE to the present…</p>
    <div class="kz-movie-rail"><div class="kz-movie-fill" id="kz-movie-fill"></div></div>
  `;
  document.body.appendChild(bar);

  const eraEl = bar.querySelector('#kz-movie-era');
  const titleEl = bar.querySelector('#kz-movie-title');
  const briefEl = bar.querySelector('#kz-movie-brief');
  const fillEl = bar.querySelector('#kz-movie-fill');
  const pauseBtn = bar.querySelector('#kz-movie-pause');
  const speedBtn = bar.querySelector('#kz-movie-speed');

  function updateCaption(progress) {
    const events = getEvents();
    if (!events.length) return;
    const idx = Math.min(events.length - 1, Math.max(0, Math.floor(progress * events.length)));
    const ev = events[idx];
    if (!ev || ev.id === lastCaptionId) return null;
    lastCaptionId = ev.id;
    const era = typeof getEraForEvent === 'function' ? getEraForEvent(ev) : null;
    eraEl.textContent = `🎬 ${era?.name || 'History'} • ${ev.date}`;
    titleEl.textContent = `${KEY_TURNING_POINTS.has(ev.id) ? '★ ' : ''}${ev.title}`;
    briefEl.textContent = ev.brief || ev.nutshell || '';
    return ev;
  }

  function step(ts) {
    if (!running || !timelineRoot) return;
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (!paused) {
      const maxScroll = Math.max(1, timelineRoot.scrollWidth - timelineRoot.clientWidth);
      const progress = timelineRoot.scrollLeft / maxScroll;
      const events = getEvents();
      const idx = Math.min(events.length - 1, Math.max(0, Math.floor(progress * events.length)));
      const currentEv = events[idx];
      // Dramatic speed-ramp: slow down 45% on iconic turning points!
      const ramp = currentEv && KEY_TURNING_POINTS.has(currentEv.id) ? 0.55 : 1.05;
      const pxPerSec = (maxScroll / 60) * speedMult * ramp;

      timelineRoot.scrollLeft = Math.min(maxScroll, timelineRoot.scrollLeft + pxPerSec * dt);
      const nextProgress = timelineRoot.scrollLeft / maxScroll;
      fillEl.style.width = `${(nextProgress * 100).toFixed(1)}%`;
      updateCaption(nextProgress);
      if (typeof onSyncMinimap === 'function') onSyncMinimap();

      if (timelineRoot.scrollLeft >= maxScroll - 2) {
        paused = true;
        pauseBtn.textContent = '↻ Replay';
        titleEl.textContent = '✨ And the story continues with you.';
        briefEl.textContent = 'Click Replay to watch again or Exit Movie to explore freely.';
      }
    }

    rafId = requestAnimationFrame(step);
  }

  function start() {
    if (!timelineRoot) return;
    running = true;
    paused = false;
    lastTs = 0;
    lastCaptionId = null;
    pauseBtn.textContent = '⏸ Pause';
    timelineRoot.scrollLeft = 0;
    document.body.classList.add('kz-movie-active');
    bar.hidden = false;
    if (audio && !audio.isEnabled()) {
      audio.setEnabled(true);
    }
    rafId = requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    paused = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    document.body.classList.remove('kz-movie-active');
    bar.hidden = true;
  }

  pauseBtn.addEventListener('click', () => {
    if (!running) return;
    const maxScroll = Math.max(1, timelineRoot.scrollWidth - timelineRoot.clientWidth);
    if (timelineRoot.scrollLeft >= maxScroll - 4) {
      timelineRoot.scrollLeft = 0;
      paused = false;
      pauseBtn.textContent = '⏸ Pause';
      return;
    }
    paused = !paused;
    pauseBtn.textContent = paused ? '▶ Resume' : '⏸ Pause';
  });

  speedBtn.addEventListener('click', () => {
    speedMult = speedMult === 1 ? 1.5 : speedMult === 1.5 ? 2 : 1;
    speedBtn.textContent = `${speedMult}×`;
  });

  bar.querySelector('#kz-movie-exit').addEventListener('click', stop);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && running) stop();
  });

  return { start, stop, isRunning: () => running };
}
