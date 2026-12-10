// Kurzgesagt Feature Suite:
// 1) Dynamic Era Sky Morph Palettes
// 2) True Time Scale Perspective (Linear vs Logarithmic 1.5M-Year View)
// 3) Butterfly-Effect Causal Connections ("Built On" <- -> "Led To")
// 4) Interactive "Guess the Era" Timeline Quiz + Golden Owl Unlock
// 5) High-Res 1200x675 Kurzgesagt Milestone Postcard PNG Exporter

const QUIZ_STORAGE_KEY = 'history_of_life_quiz_v1';

// Dynamic Era Sky Morph Palettes (keeps deep Kurzgesagt navy base, shifts upper/lower atmosphere smoothly)
export const ERA_SKY_PALETTES = {
  'fire-dawn':     { top: '#18132B', mid: '#26183A', bot: '#120C22' },
  'neolithic':     { top: '#0A212B', mid: '#12313F', bot: '#071722' },
  'bronze-age':    { top: '#1A1B2F', mid: '#2B243E', bot: '#0E1226' },
  'classical':     { top: '#161435', mid: '#241B4D', bot: '#0B0E26' },
  'medieval':      { top: '#131336', mid: '#1E1B52', bot: '#090C24' },
  'renaissance':   { top: '#081F36', mid: '#103159', bot: '#061529' },
  'industrial':    { top: '#19192C', mid: '#27233B', bot: '#0D1020' },
  'atomic-flight': { top: '#1B1330', mid: '#291944', bot: '#0C0D22' },
  'space-digital': { top: '#061530', mid: '#0D2657', bot: '#040C20' },
  'hypermodern':   { top: '#061D2E', mid: '#0C314D', bot: '#041222' }
};

export function applyEraSky(eraId) {
  const sky = ERA_SKY_PALETTES[eraId] || ERA_SKY_PALETTES['fire-dawn'];
  const root = document.documentElement;
  root.style.setProperty('--sky-top', sky.top);
  root.style.setProperty('--sky-mid', sky.mid);
  root.style.setProperty('--sky-bot', sky.bot);
}

// Curated Butterfly-Effect Causal Links (eventId -> { prev: [...], next: [...] })
const CURATED_LINKS = {
  1:  { prev: [], next: [2, 10, 18] },           // Fire -> Spears, Pottery, Bronze
  12: { prev: [1, 9], next: [15, 16, 17] },      // Neolithic Farming -> Cities, Wheel, Writing
  17: { prev: [12, 10], next: [25, 48, 88] },    // Writing -> Library/Scrolls, Printing Press, Internet
  48: { prev: [17, 40], next: [52, 58, 88] },    // Printing Press -> Scientific Rev, Steam, Internet
  58: { prev: [16, 48], next: [65, 70, 82] },    // Steam Engine -> Railways, Electricity, Flight
  70: { prev: [58], next: [84, 88, 106] },       // Electricity -> Computers, Internet, AI
  84: { prev: [70, 48], next: [88, 96, 106] },   // Computers -> Internet, Smartphones, AI
  88: { prev: [17, 48, 84], next: [96, 106] }    // Internet -> Smartphones, AI
};

export function getCausalConnections(event, allEvents) {
  const byId = new Map(allEvents.map((e) => [e.id, e]));
  const idx = allEvents.findIndex((e) => e.id === event.id);
  const curated = CURATED_LINKS[event.id];

  let prev = [];
  let next = [];

  if (curated) {
    prev = curated.prev.map((id) => byId.get(id)).filter(Boolean);
    next = curated.next.map((id) => byId.get(id)).filter(Boolean);
  }

  // Fill up to 2 "Built On" and 2 "Led To" links using shared scene/theme or chronological neighbors
  if (prev.length < 2 && idx > 0) {
    const sameScenePrev = allEvents
      .slice(0, idx)
      .reverse()
      .find((e) => e.scene === event.scene && !prev.some((p) => p.id === e.id));
    if (sameScenePrev) prev.push(sameScenePrev);
    if (prev.length < 2) {
      const immediate = allEvents[idx - 1];
      if (immediate && !prev.some((p) => p.id === immediate.id)) prev.push(immediate);
    }
  }

  if (next.length < 2 && idx < allEvents.length - 1) {
    const sameSceneNext = allEvents
      .slice(idx + 1)
      .find((e) => e.scene === event.scene && !next.some((n) => n.id === e.id));
    if (sameSceneNext) next.push(sameSceneNext);
    if (next.length < 2) {
      const immediate = allEvents[idx + 1];
      if (immediate && !next.some((n) => n.id === immediate.id)) next.push(immediate);
    }
  }

  return { prev: prev.slice(0, 2), next: next.slice(0, 2) };
}

// True Time Scale Perspective Bar (Linear 1.5M Years vs Logarithmic Scale)
const ERA_YEARS_AGO = {
  'fire-dawn':     { start: 1500000, end: 12000, label: '1.5M – 12k yrs ago', pctLinear: 99.2 },
  'neolithic':     { start: 12000,   end: 5300,  label: '12k – 5.3k yrs ago', pctLinear: 0.45 },
  'bronze-age':    { start: 5300,    end: 3200,  label: '5.3k – 3.2k yrs ago', pctLinear: 0.14 },
  'classical':     { start: 3200,    end: 1550,  label: '3.2k – 1.5k yrs ago', pctLinear: 0.11 },
  'medieval':      { start: 1550,    end: 575,   label: '1.5k – 575 yrs ago', pctLinear: 0.065 },
  'renaissance':   { start: 575,     end: 265,   label: '575 – 265 yrs ago', pctLinear: 0.021 },
  'industrial':    { start: 265,     end: 112,   label: '265 – 112 yrs ago', pctLinear: 0.010 },
  'atomic-flight': { start: 112,     end: 70,    label: '112 – 70 yrs ago', pctLinear: 0.003 },
  'space-digital': { start: 70,      end: 26,    label: '70 – 26 yrs ago', pctLinear: 0.003 },
  'hypermodern':   { start: 26,      end: 0,     label: 'Last 26 years', pctLinear: 0.002 }
};

const BIRTH_YEAR_KEY = 'history_of_life_birth_year_v1';

// Parse approximate numeric year from event.date (negative for BCE, positive for CE)
export function parseEventYear(dateStr) {
  const s = String(dateStr || '').replace(/,/g, '');
  const m = s.match(/(\d+(?:\.\d+)?)/);
  if (!m) return 0;
  let num = parseFloat(m[1]);
  if (/million/i.test(s)) num *= 1000000;
  if (/bce|bc\b/i.test(s)) return -Math.round(num);
  return Math.round(num);
}

export function renderTimeScalePanel(container, eras, mode = 'log', onJumpEra, allEvents = []) {
  if (!container) return;
  const isLinear = mode === 'linear';

  let savedBirth = '';
  try {
    savedBirth = localStorage.getItem(BIRTH_YEAR_KEY) || '';
  } catch {
    savedBirth = '';
  }

  const segmentsHTML = eras.map((era, i) => {
    const meta = ERA_YEARS_AGO[era.id] || { label: era.range, pctLinear: 1 };
    const widthPct = isLinear
      ? Math.max(meta.pctLinear, i === 0 ? 94 : 0.65)
      : 10;
    return `
      <button
        type="button"
        class="ts-seg"
        data-era-id="${era.id}"
        style="flex: 0 0 ${widthPct}%; background: ${era.color};"
        title="${era.name} (${meta.label}) — Click to jump"
      >
        <span class="ts-seg-label">${widthPct >= 8 ? era.shortName : ''}</span>
      </button>
    `;
  }).join('');

  const buildLifeFact = (yr) => {
    const y = Number(yr);
    if (!y || y < 1900 || y > 2026) {
      return 'Enter your birth year to see your sliver of the 1.5-million-year human story.';
    }
    const age = Math.max(1, 2026 - y);
    const pct = ((age / 1502026) * 100).toFixed(4);
    const inLifetime = allEvents.filter((e) => parseEventYear(e.date) >= y);
    const highlights = inLifetime.slice(-3).map((e) => e.title).join(', ');
    return `You've lived through <strong>${pct}%</strong> of human history (${age} yrs) — yet witnessed <strong>${inLifetime.length}</strong> major milestones${highlights ? ` including ${highlights}` : ''}!`;
  };

  container.innerHTML = `
    <div class="ts-header">
      <div class="ts-title-wrap">
        <span class="ts-badge">&#9203; KURZGESAGT TIME PERSPECTIVE</span>
        <span class="ts-fact">
          ${isLinear
            ? '<strong>99.2%</strong> of human history was Prehistory — all of recorded civilization fits inside that tiny glowing sliver on the right!'
            : '<strong>Logarithmic Scale</strong> stretches recent centuries so you can click and jump to any chapter of our 1.5-million-year story.'}
        </span>
      </div>
      <div class="ts-mode-pills">
        <button type="button" class="ts-mode-btn ${!isLinear ? 'is-active' : ''}" data-ts-mode="log">Log Scale</button>
        <button type="button" class="ts-mode-btn ${isLinear ? 'is-active' : ''}" data-ts-mode="linear">Real 1.5M Yr Scale</button>
      </div>
    </div>
    <div class="ts-track">${segmentsHTML}</div>
    <div class="ts-life-row">
      <label class="ts-life-label" for="ts-birth-input">&#128205; Your Life on the Timeline:</label>
      <input id="ts-birth-input" class="ts-birth-input" type="number" min="1900" max="2026" placeholder="Birth year (e.g. 2004)" value="${savedBirth}" />
      <span id="ts-life-output" class="ts-life-output">${buildLifeFact(savedBirth)}</span>
    </div>
  `;

  container.querySelectorAll('.ts-seg').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (onJumpEra) onJumpEra(btn.dataset.eraId);
    });
  });

  container.querySelectorAll('.ts-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderTimeScalePanel(container, eras, btn.dataset.tsMode, onJumpEra, allEvents);
    });
  });

  const birthInput = container.querySelector('#ts-birth-input');
  const lifeOutput = container.querySelector('#ts-life-output');
  if (birthInput && lifeOutput) {
    birthInput.addEventListener('input', () => {
      const val = birthInput.value.trim();
      try {
        localStorage.setItem(BIRTH_YEAR_KEY, val);
      } catch {
        // Ignore storage errors
      }
      lifeOutput.innerHTML = buildLifeFact(val);
    });
  }
}

// Interactive "Guess the Era" Kurzgesagt Timeline Quiz
export function createTimelineQuiz({ modalEl, eras, allEvents, renderEventSVG, audio, onJumpToEvent }) {
  if (!modalEl) return { open: () => {}, close: () => {} };

  let stats = { bestStreak: 0, owlUnlocked: false };
  try {
    const saved = JSON.parse(localStorage.getItem(QUIZ_STORAGE_KEY) || '{}');
    stats = { bestStreak: saved.bestStreak || 0, owlUnlocked: Boolean(saved.owlUnlocked) };
  } catch {
    // Ignore storage errors
  }

  let currentStreak = 0;
  let currentEvent = null;
  let answered = false;

  const saveStats = () => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage errors
    }
  };

  function pickQuestion() {
    answered = false;
    currentEvent = allEvents[Math.floor(Math.random() * allEvents.length)];
    const correctEra = eras.find((e) => e.id === currentEvent.era) || eras[0];
    const distractors = eras
      .filter((e) => e.id !== correctEra.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [correctEra, ...distractors].sort(() => Math.random() - 0.5);

    const artEl = modalEl.querySelector('#quiz-art');
    const clueEl = modalEl.querySelector('#quiz-clue');
    const optsEl = modalEl.querySelector('#quiz-options');
    const feedbackEl = modalEl.querySelector('#quiz-feedback');
    const nextBtn = modalEl.querySelector('#quiz-next-btn');
    const streakEl = modalEl.querySelector('#quiz-streak');
    const owlBadge = modalEl.querySelector('#quiz-owl-badge');

    if (artEl) artEl.innerHTML = renderEventSVG(currentEvent, 'hero');
    if (clueEl) clueEl.textContent = currentEvent.brief;
    if (feedbackEl) {
      feedbackEl.textContent = 'Which historical era does this diorama belong to?';
      feedbackEl.className = 'quiz-feedback';
    }
    if (nextBtn) nextBtn.hidden = true;
    if (streakEl) streakEl.textContent = `Streak: ${currentStreak}  •  Best: ${stats.bestStreak}`;
    if (owlBadge) owlBadge.hidden = !stats.owlUnlocked;

    if (optsEl) {
      optsEl.innerHTML = options.map((era) => `
        <button type="button" class="quiz-opt-btn" data-era-id="${era.id}" style="--era-c:${era.color}">
          <span class="quiz-opt-dot" style="background:${era.color}"></span>
          <span class="quiz-opt-name">${era.name}</span>
          <span class="quiz-opt-range">${era.range}</span>
        </button>
      `).join('');

      optsEl.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const isCorrect = btn.dataset.eraId === correctEra.id;

          optsEl.querySelectorAll('.quiz-opt-btn').forEach((b) => {
            b.disabled = true;
            if (b.dataset.eraId === correctEra.id) b.classList.add('is-correct');
            else if (b === btn && !isCorrect) b.classList.add('is-wrong');
          });

          if (isCorrect) {
            currentStreak += 1;
            if (currentStreak > stats.bestStreak) stats.bestStreak = currentStreak;
            if (currentStreak >= 5) stats.owlUnlocked = true;
            saveStats();
            if (audio) audio.playQuizCorrect();
            if (feedbackEl) {
              feedbackEl.innerHTML = `&#10024; Spot on! <strong>${currentEvent.title}</strong> (${currentEvent.date})${currentStreak === 5 ? ' — &#129417; Golden Kurzgesagt Owl Unlocked!' : ''}`;
              feedbackEl.className = 'quiz-feedback is-good';
            }
          } else {
            currentStreak = 0;
            if (audio) audio.playQuizWrong();
            if (feedbackEl) {
              feedbackEl.innerHTML = `Not quite! That was <strong>${currentEvent.title}</strong> (${currentEvent.date}) in <strong>${correctEra.name}</strong>.`;
              feedbackEl.className = 'quiz-feedback is-bad';
            }
          }

          if (streakEl) streakEl.textContent = `Streak: ${currentStreak}  •  Best: ${stats.bestStreak}`;
          if (owlBadge) owlBadge.hidden = !stats.owlUnlocked;
          if (nextBtn) nextBtn.hidden = false;
        });
      });
    }
  }

  const closeBtn = modalEl.querySelector('#quiz-close');
  const nextBtn = modalEl.querySelector('#quiz-next-btn');
  const jumpBtn = modalEl.querySelector('#quiz-jump-btn');

  const close = () => {
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (audio) audio.playModalClose();
  };

  if (closeBtn) closeBtn.addEventListener('click', close);
  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) close();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (audio) audio.playClick();
    pickQuestion();
  });
  if (jumpBtn) jumpBtn.addEventListener('click', () => {
    if (!currentEvent) return;
    const id = currentEvent.id;
    close();
    if (onJumpToEvent) onJumpToEvent(id);
  });

  return {
    open() {
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      if (audio) audio.playModalOpen();
      pickQuestion();
    },
    close
  };
}

// High-Res 1200x675 Shareable Kurzgesagt Milestone Postcard PNG Exporter
export async function exportMilestonePostcard(event, era, svgEl) {
  const W = 1200;
  const H = 675;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Deep Kurzgesagt cosmic background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#081D2C');
  bg.addColorStop(0.6, '#102348');
  bg.addColorStop(1, '#061326');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // 2. Soft era-colored radial bloom behind illustration
  const glow = ctx.createRadialGradient(340, 330, 30, 340, 330, 340);
  glow.addColorStop(0, `${era.color}44`);
  glow.addColorStop(1, 'rgba(8, 29, 44, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // 3. Scattered Kurzgesagt stars
  const starColors = ['#F1F8FF', '#4DC7EB', '#FFC857', '#FF5E7E'];
  for (let i = 0; i < 65; i++) {
    const sx = ((Math.sin(i * 127.1 + event.id) * 43758.5453) % 1 + 1) % 1 * W;
    const sy = ((Math.sin(i * 311.7 + event.id) * 43758.5453) % 1 + 1) % 1 * H;
    const r = 1.2 + (i % 3) * 0.9;
    ctx.fillStyle = starColors[i % starColors.length];
    ctx.globalAlpha = 0.35 + (i % 4) * 0.15;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 4. Serialize & draw the diorama SVG on the left half
  if (svgEl) {
    try {
      const clone = svgEl.cloneNode(true);
      clone.setAttribute('width', '540');
      clone.setAttribute('height', '413');
      const xml = new XMLSerializer().serializeToString(clone);
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 58, 125, 540, 413);
          URL.revokeObjectURL(url);
          resolve();
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        img.src = url;
      });
    } catch {
      // Proceed cleanly even if SVG serialization fails
    }
  }

  // 5. Right-side Kurzgesagt poster typography
  const rx = 640;
  const maxW = 500;

  // Era pill
  ctx.fillStyle = era.color;
  ctx.beginPath();
  ctx.roundRect(rx, 118, 220, 34, 17);
  ctx.fill();
  ctx.fillStyle = '#081D2C';
  ctx.font = '700 15px Fredoka, system-ui, sans-serif';
  ctx.fillText(era.name.toUpperCase(), rx + 18, 140);

  // Date & Location
  ctx.fillStyle = '#4DC7EB';
  ctx.font = '700 22px Fredoka, system-ui, sans-serif';
  ctx.fillText(`${event.date}  •  ${event.location}`, rx, 192);

  // Title (wrapped)
  ctx.fillStyle = '#F1F8FF';
  ctx.font = '700 42px Fredoka, system-ui, sans-serif';
  const wrapText = (text, x, y, width, lineHeight, maxLines = 4) => {
    const words = String(text || '').split(' ');
    let line = '';
    let cy = y;
    let lines = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > width && line) {
        ctx.fillText(line, x, cy);
        line = words[i];
        cy += lineHeight;
        lines++;
        if (lines >= maxLines - 1) break;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, cy);
    return cy + lineHeight;
  };

  const afterTitleY = wrapText(event.title, rx, 248, maxW, 50, 3);

  // "In a Nutshell" box
  const boxY = Math.max(afterTitleY + 18, 340);
  ctx.fillStyle = 'rgba(6, 20, 40, 0.72)';
  ctx.beginPath();
  ctx.roundRect(rx, boxY, maxW, 185, 22);
  ctx.fill();

  ctx.fillStyle = '#FFC857';
  ctx.font = '700 14px Fredoka, system-ui, sans-serif';
  ctx.fillText('IN A NUTSHELL', rx + 22, boxY + 32);

  ctx.fillStyle = '#C0D2F2';
  ctx.font = '600 19px Nunito, system-ui, sans-serif';
  wrapText(event.details?.kurzgesagtNote || event.brief, rx + 22, boxY + 64, maxW - 44, 28, 4);

  // Bottom era ribbon stripe + branding
  ctx.fillStyle = era.color;
  ctx.fillRect(0, H - 14, W, 14);
  ctx.fillStyle = 'rgba(241, 248, 255, 0.55)';
  ctx.font = '700 15px Fredoka, system-ui, sans-serif';
  ctx.fillText('THE HISTORY OF LIFE  •  1.5 MILLION YEARS IN A NUTSHELL', 58, H - 36);

  // Download PNG
  const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const link = document.createElement('a');
  link.download = `history-of-life-${String(event.id).padStart(3, '0')}-${slug}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
