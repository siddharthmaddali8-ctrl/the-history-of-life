// "Compare Any Two Moments" — Kurzgesagt Time-Gap & Multiplier Studio
// Works across all 3 Atlas Scales (Cosmic & Life, Human History, Deep Future).

import {
  COMPARE_PRESETS,
  ERA_TELEMETRY,
  parseMilestoneYear,
  formatYearsGap,
  formatLifetimes,
  formatCircleEarthTime,
  formatMultiplier
} from './time-compare-data.js?v=1';
import { renderEventSVG } from './illustrations.js?v=40';

function injectTimeCompareStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-compare-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-compare-styles';
  style.textContent = `
    .kz-cmp-modal {
      position: fixed;
      inset: 0;
      z-index: 1260;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 14px;
      background: rgba(5, 9, 26, 0.88);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-cmp-modal[hidden] { display: none; }
    .kz-cmp-card {
      width: min(1060px, 100%);
      max-height: 94vh;
      overflow-y: auto;
      border-radius: 24px;
      padding: 18px 22px 22px;
      background: linear-gradient(160deg, #13123c 0%, #0a1634 55%, #070e24 100%);
      border: 1px solid rgba(255, 247, 220, 0.16);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 30px 80px rgba(0, 0, 0, 0.78);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .kz-cmp-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .kz-cmp-title {
      margin: 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.32rem;
      color: #fff7dc;
    }
    .kz-cmp-sub {
      margin: 2px 0 0;
      font-size: 0.8rem;
      color: #9bb4e0;
    }
    .kz-cmp-head-actions {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }
    .kz-cmp-btn {
      border: 1px solid rgba(255, 247, 220, 0.16);
      border-radius: 999px;
      padding: 6px 13px;
      background: rgba(24, 36, 76, 0.75);
      color: #fff7dc;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
    }
    .kz-cmp-btn:hover { background: rgba(77, 199, 235, 0.25); border-color: #4dc7eb; }
    .kz-cmp-btn.is-gold {
      background: linear-gradient(135deg, #ffc857 0%, #ff8f4a 100%);
      color: #160c36;
      border-color: transparent;
    }
    .kz-cmp-presets {
      display: flex;
      gap: 7px;
      flex-wrap: wrap;
    }
    .kz-cmp-preset {
      border: 1px solid rgba(107, 240, 255, 0.22);
      border-radius: 999px;
      padding: 5px 11px;
      background: rgba(14, 24, 56, 0.72);
      color: #d6e8ff;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.74rem;
      font-weight: 600;
      cursor: pointer;
    }
    .kz-cmp-preset:hover { background: rgba(0, 245, 212, 0.18); color: #fff7dc; border-color: #00f5d4; }
    .kz-cmp-stage {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 210px minmax(0, 1fr);
      gap: 12px;
      align-items: stretch;
    }
    .kz-cmp-side {
      background: rgba(10, 18, 44, 0.76);
      border: 1px solid rgba(255, 247, 220, 0.12);
      border-radius: 18px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .kz-cmp-select {
      width: 100%;
      padding: 7px 10px;
      border-radius: 10px;
      background: #0d193b;
      border: 1px solid rgba(107, 240, 255, 0.28);
      color: #fff7dc;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.82rem;
      font-weight: 600;
      outline: none;
    }
    .kz-cmp-diorama {
      border-radius: 14px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 45%, rgba(28, 46, 94, 0.6), rgba(7, 13, 32, 0.95));
      aspect-ratio: 340 / 220;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .kz-cmp-diorama svg { width: 100%; height: 100%; display: block; }
    .kz-cmp-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 0.76rem;
      color: #9bb4e0;
    }
    .kz-cmp-meta strong { color: #ffe066; font-family: var(--font-display, 'Fredoka', sans-serif); }
    .kz-cmp-bridge {
      background: linear-gradient(180deg, rgba(168, 85, 247, 0.18) 0%, rgba(0, 245, 212, 0.12) 100%);
      border: 1px solid rgba(168, 85, 247, 0.34);
      border-radius: 18px;
      padding: 14px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 8px;
    }
    .kz-cmp-gap-kicker {
      font-size: 0.66rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      color: #00f5d4;
      text-transform: uppercase;
    }
    .kz-cmp-gap-val {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.2rem;
      font-weight: 700;
      color: #fff7dc;
      line-height: 1.15;
    }
    .kz-cmp-gap-life {
      font-size: 0.74rem;
      font-weight: 700;
      color: #ffe066;
      background: rgba(255, 200, 87, 0.15);
      padding: 4px 9px;
      border-radius: 999px;
    }
    .kz-cmp-paradox {
      margin: 4px 0 0;
      font-size: 0.74rem;
      line-height: 1.4;
      color: #d6e4ff;
    }
    .kz-cmp-section-title {
      margin: 2px 0 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.88rem;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #4dc7eb;
    }
    .kz-cmp-bars {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .kz-cmp-metric {
      background: rgba(12, 21, 50, 0.78);
      border: 1px solid rgba(255, 247, 220, 0.1);
      border-radius: 14px;
      padding: 11px 13px;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .kz-cmp-metric-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }
    .kz-cmp-metric-label {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.84rem;
      font-weight: 700;
      color: #fff7dc;
    }
    .kz-cmp-mult-badge {
      font-size: 0.7rem;
      font-weight: 800;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(0, 245, 212, 0.16);
      color: #7cf7ff;
      white-space: nowrap;
    }
    .kz-cmp-bar-row {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .kz-cmp-bar-txt {
      display: flex;
      justify-content: space-between;
      font-size: 0.73rem;
      color: #b7ccf2;
      gap: 8px;
    }
    .kz-cmp-bar-txt strong { color: #fff7dc; }
    .kz-cmp-bar-track {
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      overflow: hidden;
    }
    .kz-cmp-bar-fill {
      height: 100%;
      border-radius: 999px;
      transition: width 320ms ease-out;
    }
    .kz-cmp-daily-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    .kz-cmp-daily-card {
      background: rgba(12, 21, 50, 0.78);
      border: 1px solid rgba(255, 247, 220, 0.1);
      border-radius: 14px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 0.78rem;
      color: #dbe8ff;
    }
    .kz-cmp-daily-card h4 {
      margin: 0 0 2px;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.88rem;
      color: #ffe066;
    }
    .kz-cmp-daily-row strong { color: #7cf7ff; }
    .kz-cmp-shock-box {
      background: linear-gradient(135deg, rgba(255, 94, 126, 0.16) 0%, rgba(255, 200, 87, 0.14) 100%);
      border: 1px solid rgba(255, 200, 87, 0.34);
      border-radius: 14px;
      padding: 11px 14px;
      font-size: 0.82rem;
      color: #fff7dc;
      line-height: 1.45;
    }
    .kz-cmp-between {
      background: rgba(10, 18, 44, 0.72);
      border: 1px solid rgba(107, 240, 255, 0.16);
      border-radius: 14px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 0.78rem;
      color: #b7ccf2;
    }
    .kz-cmp-stones {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .kz-cmp-stone {
      border: 1px solid rgba(255, 247, 220, 0.14);
      border-radius: 999px;
      padding: 4px 10px;
      background: rgba(24, 38, 82, 0.7);
      color: #fff7dc;
      font-size: 0.72rem;
      cursor: pointer;
    }
    .kz-cmp-stone:hover { background: rgba(0, 245, 212, 0.2); border-color: #00f5d4; }
    @media (max-width: 820px) {
      .kz-cmp-stage { grid-template-columns: 1fr; }
      .kz-cmp-bars, .kz-cmp-daily-grid { grid-template-columns: 1fr; }
    }
  `;
  document.head.appendChild(style);
}

function logPct(val, maxVal) {
  if (!val || val <= 0) return 4;
  const a = Math.log10(val + 1);
  const b = Math.log10(Math.max(val, maxVal) + 1);
  return Math.max(8, Math.min(100, Math.round((a / Math.max(0.01, b)) * 100)));
}

export function createTimeCompareModal({ allEvents, audio }) {
  injectTimeCompareStyles();

  const sortedEvents = [...allEvents].sort((x, y) => parseMilestoneYear(x) - parseMilestoneYear(y));
  const findById = (id) => sortedEvents.find((e) => e.id === id) || sortedEvents[0];

  let idA = 27; // Great Pyramid of Giza
  let idB = 99; // Apollo 11 Moon Landing

  const modal = document.createElement('div');
  modal.className = 'kz-cmp-modal';
  modal.hidden = true;
  modal.innerHTML = `
    <div class="kz-cmp-card" role="dialog" aria-modal="true" aria-label="Compare Any Two Moments">
      <div class="kz-cmp-head">
        <div>
          <h2 class="kz-cmp-title">⚖️ Compare Any Two Moments in Time</h2>
          <p class="kz-cmp-sub">Pit any two milestones across Cosmic, Human &amp; Future history side-by-side.</p>
        </div>
        <div class="kz-cmp-head-actions">
          <button type="button" class="kz-cmp-btn" id="kz-cmp-random">🎲 Surprise Duel</button>
          <button type="button" class="kz-cmp-btn" id="kz-cmp-swap">⇄ Swap</button>
          <button type="button" class="kz-cmp-btn is-gold" id="kz-cmp-export">📸 Download Postcard</button>
          <button type="button" class="kz-cmp-btn" id="kz-cmp-close">✕ Close</button>
        </div>
      </div>

      <div class="kz-cmp-presets" id="kz-cmp-presets">
        ${COMPARE_PRESETS.map((p, idx) => `<button type="button" class="kz-cmp-preset" data-preset="${idx}">${p.label}</button>`).join('')}
      </div>

      <div id="kz-cmp-body"></div>
    </div>
  `;
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#kz-cmp-body');

  function buildSelectOptions(selectedId) {
    const groups = [
      { label: '🌌 Cosmic & Life (13.8B – 2M YA)', items: sortedEvents.filter((e) => ['cosmic-origin', 'primordial-life', 'age-of-giants'].includes(e.era)) },
      { label: '🏛️ Human History (1.5M BCE – Present)', items: sortedEvents.filter((e) => !['cosmic-origin', 'primordial-life', 'age-of-giants', 'unwritten-future', 'deep-future'].includes(e.era)) },
      { label: '🚀 Deep Future (2035 CE – 10¹⁰⁰ YA)', items: sortedEvents.filter((e) => ['unwritten-future', 'deep-future'].includes(e.era)) }
    ];
    return groups.map((g) => `
      <optgroup label="${g.label}">
        ${g.items.map((ev) => `<option value="${ev.id}" ${ev.id === selectedId ? 'selected' : ''}>${ev.date} · ${ev.title}</option>`).join('')}
      </optgroup>
    `).join('');
  }

  function render() {
    const evA = findById(idA);
    const evB = findById(idB);
    const tA = ERA_TELEMETRY[evA.era] || ERA_TELEMETRY['fire-dawn'];
    const tB = ERA_TELEMETRY[evB.era] || ERA_TELEMETRY['hypermodern'];

    const yrA = parseMilestoneYear(evA);
    const yrB = parseMilestoneYear(evB);
    const gapYears = Math.abs(yrB - yrA);

    const matchedPreset = COMPARE_PRESETS.find((p) => (p.a === evA.id && p.b === evB.id) || (p.a === evB.id && p.b === evA.id));
    const paradoxText = matchedPreset
      ? matchedPreset.paradox
      : `Separated by ${formatYearsGap(gapYears)} — from ${tA.energySource.toLowerCase()} to ${tB.energySource.toLowerCase()}.`;

    // Stepping stones in between
    const minY = Math.min(yrA, yrB);
    const maxY = Math.max(yrA, yrB);
    const between = sortedEvents.filter((e) => {
      const y = parseMilestoneYear(e);
      return e.id !== evA.id && e.id !== evB.id && y > minY && y < maxY;
    });
    const sampleStones = between.length <= 4
      ? between
      : [0.2, 0.45, 0.7, 0.9].map((f) => between[Math.min(between.length - 1, Math.floor(between.length * f))]);

    const maxPop = Math.max(tA.pop, tB.pop, 1);
    const maxSpd = Math.max(tA.travelKmh, tB.travelKmh, 1);
    const maxLife = Math.max(tA.lifeExp, tB.lifeExp, 80);
    const maxEnergy = Math.max(tA.energyKwh, tB.energyKwh, 1);
    const msgRatio = (tA.msg1000kmSec > 0 && tB.msg1000kmSec > 0)
      ? formatMultiplier(tB.msg1000kmSec, tA.msg1000kmSec, 'faster')
      : 'Instant light-speed';

    bodyEl.innerHTML = `
      <div class="kz-cmp-stage">
        <div class="kz-cmp-side">
          <select class="kz-cmp-select" id="kz-cmp-sel-a" aria-label="Select Moment A">${buildSelectOptions(evA.id)}</select>
          <div class="kz-cmp-diorama">${renderEventSVG(evA, 'hero')}</div>
          <div class="kz-cmp-meta"><strong>${evA.date}</strong><span>${evA.location || ''}</span></div>
        </div>

        <div class="kz-cmp-bridge">
          <span class="kz-cmp-gap-kicker">TIME GAP</span>
          <div class="kz-cmp-gap-val">${formatYearsGap(gapYears)}</div>
          <span class="kz-cmp-gap-life">${formatLifetimes(gapYears)}</span>
          <p class="kz-cmp-paradox">${paradoxText}</p>
        </div>

        <div class="kz-cmp-side">
          <select class="kz-cmp-select" id="kz-cmp-sel-b" aria-label="Select Moment B">${buildSelectOptions(evB.id)}</select>
          <div class="kz-cmp-diorama">${renderEventSVG(evB, 'hero')}</div>
          <div class="kz-cmp-meta"><strong>${evB.date}</strong><span>${evB.location || ''}</span></div>
        </div>
      </div>

      <h3 class="kz-cmp-section-title">⚡ Visual Kurzgesagt Multiplier Bars</h3>
      <div class="kz-cmp-bars">
        <div class="kz-cmp-metric">
          <div class="kz-cmp-metric-head">
            <span class="kz-cmp-metric-label">🌍 World Population</span>
            <span class="kz-cmp-mult-badge">${formatMultiplier(tA.pop, tB.pop, 'more people')}</span>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evA.title}</span><strong>${tA.popLabel}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tA.pop, maxPop)}%;background:linear-gradient(90deg,#ffc857,#ff8f4a)"></div></div>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evB.title}</span><strong>${tB.popLabel}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tB.pop, maxPop)}%;background:linear-gradient(90deg,#00f5d4,#4dc7eb)"></div></div>
          </div>
        </div>

        <div class="kz-cmp-metric">
          <div class="kz-cmp-metric-head">
            <span class="kz-cmp-metric-label">🚀 Top Travel Speed (Circle Earth)</span>
            <span class="kz-cmp-mult-badge">${formatMultiplier(tA.travelKmh, tB.travelKmh, 'faster')}</span>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${tA.travelLabel}</span><strong>${formatCircleEarthTime(tA.travelKmh)}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tA.travelKmh, maxSpd)}%;background:linear-gradient(90deg,#ffc857,#ff5e7e)"></div></div>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${tB.travelLabel}</span><strong>${formatCircleEarthTime(tB.travelKmh)}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tB.travelKmh, maxSpd)}%;background:linear-gradient(90deg,#00f5d4,#a855f7)"></div></div>
          </div>
        </div>

        <div class="kz-cmp-metric">
          <div class="kz-cmp-metric-head">
            <span class="kz-cmp-metric-label">📡 Message Speed (1,000 km)</span>
            <span class="kz-cmp-mult-badge">${msgRatio}</span>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evA.date}</span><strong>${tA.msgLabel}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${Math.max(10, 100 - logPct(tA.msg1000kmSec, 1200000))}%;background:linear-gradient(90deg,#ff8f4a,#ffc857)"></div></div>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evB.date}</span><strong>${tB.msgLabel}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${Math.max(10, 100 - logPct(tB.msg1000kmSec, 1200000))}%;background:linear-gradient(90deg,#4dc7eb,#00f5d4)"></div></div>
          </div>
        </div>

        <div class="kz-cmp-metric">
          <div class="kz-cmp-metric-head">
            <span class="kz-cmp-metric-label">❤️ Life Expectancy &amp; 📚 Literacy</span>
            <span class="kz-cmp-mult-badge">${tB.lifeExp - tA.lifeExp >= 0 ? `+${tB.lifeExp - tA.lifeExp}` : tB.lifeExp - tA.lifeExp} yrs life</span>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evA.date} · Literacy ${tA.literacy}%</span><strong>${tA.lifeExp > 0 ? `~${tA.lifeExp} yrs` : 'Pre-human'}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tA.lifeExp, maxLife)}%;background:linear-gradient(90deg,#ff5e7e,#ffc857)"></div></div>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${evB.date} · Literacy ${tB.literacy}%</span><strong>${tB.lifeExp > 0 ? `~${tB.lifeExp} yrs` : 'Pre-human'}</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tB.lifeExp, maxLife)}%;background:linear-gradient(90deg,#5fc47a,#00f5d4)"></div></div>
          </div>
        </div>

        <div class="kz-cmp-metric" style="grid-column:1 / -1">
          <div class="kz-cmp-metric-head">
            <span class="kz-cmp-metric-label">⚡ Primary Energy Source &amp; Power per Person</span>
            <span class="kz-cmp-mult-badge">${formatMultiplier(tA.energyKwh, tB.energyKwh, 'more energy')}</span>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${tA.energySource}</span><strong>${tA.energyKwh} kWh/day</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tA.energyKwh, maxEnergy)}%;background:linear-gradient(90deg,#ff6b2b,#ffc857)"></div></div>
          </div>
          <div class="kz-cmp-bar-row">
            <div class="kz-cmp-bar-txt"><span>${tB.energySource}</span><strong>${tB.energyKwh.toLocaleString()} kWh/day</strong></div>
            <div class="kz-cmp-bar-track"><div class="kz-cmp-bar-fill" style="width:${logPct(tB.energyKwh, maxEnergy)}%;background:linear-gradient(90deg,#a855f7,#00f5d4)"></div></div>
          </div>
        </div>
      </div>

      <h3 class="kz-cmp-section-title">🏠 Culture Shock &amp; Daily Life Snapshot</h3>
      <div class="kz-cmp-daily-grid">
        <div class="kz-cmp-daily-card">
          <h4>${evA.date} · ${evA.title}</h4>
          <div class="kz-cmp-daily-row"><strong>🍽️ What You Ate:</strong> ${tA.ate}</div>
          <div class="kz-cmp-daily-row"><strong>🕯️ Light at Night:</strong> ${tA.light}</div>
          <div class="kz-cmp-daily-row"><strong>⚠️ Biggest Danger:</strong> ${tA.danger}</div>
          <div class="kz-cmp-daily-row"><strong>🎵 Fun &amp; Culture:</strong> ${tA.fun}</div>
        </div>
        <div class="kz-cmp-daily-card">
          <h4>${evB.date} · ${evB.title}</h4>
          <div class="kz-cmp-daily-row"><strong>🍽️ What You Ate:</strong> ${tB.ate}</div>
          <div class="kz-cmp-daily-row"><strong>🕯️ Light at Night:</strong> ${tB.light}</div>
          <div class="kz-cmp-daily-row"><strong>⚠️ Biggest Danger:</strong> ${tB.danger}</div>
          <div class="kz-cmp-daily-row"><strong>🎵 Fun &amp; Culture:</strong> ${tB.fun}</div>
        </div>
      </div>

      <div class="kz-cmp-shock-box">
        <strong>⚡ Culture Shock Takeaway:</strong> ${yrA <= yrB ? tA.shock : tB.shock}
      </div>

      <div class="kz-cmp-between">
        <span>⏳ <strong>${between.length}</strong> major milestones unfolded between these two moments:</span>
        <div class="kz-cmp-stones">
          ${sampleStones.length
            ? sampleStones.map((st) => `<button type="button" class="kz-cmp-stone" data-stone="${st.id}">${st.date} · ${st.title}</button>`).join('')
            : '<span style="color:#7cf7ff">Adjacent chapters in history!</span>'}
        </div>
      </div>
    `;

    bodyEl.querySelector('#kz-cmp-sel-a')?.addEventListener('change', (e) => {
      idA = Number(e.target.value);
      audio?.playClick?.();
      render();
    });
    bodyEl.querySelector('#kz-cmp-sel-b')?.addEventListener('change', (e) => {
      idB = Number(e.target.value);
      audio?.playClick?.();
      render();
    });
    bodyEl.querySelectorAll('[data-stone]').forEach((btn) => {
      btn.addEventListener('click', () => {
        idB = Number(btn.dataset.stone);
        audio?.playClick?.();
        render();
      });
    });
  }

  function exportPostcardPNG() {
    const evA = findById(idA);
    const evB = findById(idB);
    const tA = ERA_TELEMETRY[evA.era] || ERA_TELEMETRY['fire-dawn'];
    const tB = ERA_TELEMETRY[evB.era] || ERA_TELEMETRY['hypermodern'];
    const gapYears = Math.abs(parseMilestoneYear(evB) - parseMilestoneYear(evA));

    const c = document.createElement('canvas');
    c.width = 1200;
    c.height = 630;
    const g = c.getContext('2d');

    const bg = g.createLinearGradient(0, 0, 1200, 630);
    bg.addColorStop(0, '#120f3b');
    bg.addColorStop(0.55, '#091533');
    bg.addColorStop(1, '#060c20');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1200, 630);

    // Header
    g.fillStyle = '#00F5D4';
    g.font = 'bold 20px Fredoka, sans-serif';
    g.fillText('THE HISTORY OF LIFE · TIME COMPARE POSTCARD', 56, 56);

    g.fillStyle = '#FFF7DC';
    g.font = 'bold 42px Fredoka, sans-serif';
    g.fillText(`${evA.title}  vs.  ${evB.title}`, 56, 118);

    g.fillStyle = '#FFE066';
    g.font = 'bold 28px Fredoka, sans-serif';
    g.fillText(`⏳ ${formatYearsGap(gapYears)} apart  ·  ${formatLifetimes(gapYears)}`, 56, 166);

    // Stat cards
    const rows = [
      ['🌍 POPULATION', `${tA.popLabel}  →  ${tB.popLabel}  (${formatMultiplier(tA.pop, tB.pop, 'more')})`],
      ['🚀 TOP TRAVEL', `${tA.travelLabel}  →  ${tB.travelLabel}  (${formatMultiplier(tA.travelKmh, tB.travelKmh, 'faster')})`],
      ['📡 MESSAGE (1000km)', `${tA.msgLabel}  →  ${tB.msgLabel}`],
      ['⚡ ENERGY SOURCE', `${tA.energySource}  →  ${tB.energySource}`],
      ['❤️ LIFE EXPECTANCY', `~${tA.lifeExp} yrs (${tA.literacy}% lit.)  →  ~${tB.lifeExp} yrs (${tB.literacy}% lit.)`]
    ];
    rows.forEach(([lbl, val], i) => {
      const y = 216 + i * 68;
      g.fillStyle = 'rgba(22, 34, 76, 0.85)';
      g.beginPath();
      g.roundRect(56, y, 1088, 54, 14);
      g.fill();
      g.fillStyle = '#4DC7EB';
      g.font = 'bold 18px Fredoka, sans-serif';
      g.fillText(lbl, 78, y + 34);
      g.fillStyle = '#FFF7DC';
      g.font = '600 20px Nunito, sans-serif';
      g.fillText(val, 310, y + 34);
    });

    g.fillStyle = '#9BB4E0';
    g.font = '600 18px Nunito, sans-serif';
    g.fillText(`⚡ ${tA.shock}`, 56, 594);

    const a = document.createElement('a');
    a.download = `time-compare-${evA.id}-vs-${evB.id}.png`;
    a.href = c.toDataURL('image/png');
    a.click();
    audio?.playPassportStamp?.();
  }

  modal.querySelector('#kz-cmp-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.querySelector('#kz-cmp-swap').addEventListener('click', () => {
    [idA, idB] = [idB, idA];
    audio?.playClick?.();
    render();
  });
  modal.querySelector('#kz-cmp-random').addEventListener('click', () => {
    const a = sortedEvents[Math.floor(Math.random() * sortedEvents.length)];
    let b = sortedEvents[Math.floor(Math.random() * sortedEvents.length)];
    if (b.id === a.id) b = sortedEvents[(sortedEvents.indexOf(a) + 17) % sortedEvents.length];
    idA = a.id;
    idB = b.id;
    audio?.playEggFound?.();
    render();
  });
  modal.querySelector('#kz-cmp-export').addEventListener('click', exportPostcardPNG);
  modal.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = COMPARE_PRESETS[Number(btn.dataset.preset)];
      if (!p) return;
      idA = p.a;
      idB = p.b;
      audio?.playClick?.();
      render();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.hidden && e.key === 'Escape') close();
  });

  function open(initialA = null, initialB = null) {
    if (initialA !== null) idA = initialA;
    if (initialB !== null) idB = initialB;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    audio?.playModalOpen?.();
    render();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    audio?.playModalClose?.();
  }

  return { open, close };
}
