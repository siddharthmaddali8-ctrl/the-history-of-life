// "Drop Me Here" Era Survival Card & Time-Traveler's Passport (with PNG Export)
// Gives every era a witty Kurzgesagt survival readout, stamps visited eras in localStorage,
// and exports a high-res Kurzgesagt Time-Traveler's Passport PNG.

const PASSPORT_STORAGE_KEY = 'history_of_life_passport_stamps_v1';

export const ERA_SURVIVAL_GUIDE = {
  'fire-dawn': {
    expectancy: '22–28 years',
    demise: 'Infected scratch or a very ambitious cave lion',
    breakfast: 'Roasted tubers, wild figs, and bone-marrow soup',
    wizardSkill: 'Striking a modern lighter makes you the undisputed Sun Chief',
    stampCode: 'FIRE',
    color: '#FF6B2B'
  },
  'neolithic': {
    expectancy: '26–32 years',
    demise: 'Bad harvest or catching a brand-new zoonotic flu from your goat',
    breakfast: 'Stone-ground einkorn porridge with wild honey',
    wizardSkill: 'Boiling drinking water cuts village mortality in half overnight',
    stampCode: 'SEED',
    color: '#00E07A'
  },
  'bronze-age': {
    expectancy: '28–35 years',
    demise: 'Chariot traffic or offending a bronze-age pharaoh',
    breakfast: 'Flatbread, dates, and thick nutritious barley beer',
    wizardSkill: 'Basic compass + compound pulleys = Royal Chief Architect',
    stampCode: 'BRONZE',
    color: '#FFB800'
  },
  'classical': {
    expectancy: '30–38 years',
    demise: 'Mediterranean fever or losing a philosophical debate too loudly',
    breakfast: 'Olives, goat cheese, figs, and watered-down wine',
    wizardSkill: 'Explaining germ theory + printing movable type fast-forwards history 1,500 years',
    stampCode: 'POLIS',
    color: '#FF4D79'
  },
  'medieval': {
    expectancy: '31–40 years',
    demise: 'Plague fleas or questionable barber-surgeon bloodletting',
    breakfast: 'Dark rye loaf, turnip pottage, and small ale',
    wizardSkill: 'Knowing soap + crop rotation + distillation gets you a castle',
    stampCode: 'KEEP',
    color: '#9B5CFF'
  },
  'renaissance': {
    expectancy: '35–42 years',
    demise: 'Lead-heavy cosmetics or sailing off the edge of an inaccurate map',
    breakfast: 'Warm bread, spiced wine, and newly imported cacao if you are rich',
    wizardSkill: 'Sketching an electric generator makes Leonardo da Vinci your intern',
    stampCode: 'LENS',
    color: '#00D4E6'
  },
  'industrial': {
    expectancy: '40–48 years',
    demise: 'Coal smog, cholera, or an unguarded steam flywheel',
    breakfast: 'Oatmeal, strong tea, and freshly baked sourdough',
    wizardSkill: 'Explaining alternating current + penicillin makes you the richest inventor alive',
    stampCode: 'STEAM',
    color: '#FF8C42'
  },
  'atomic-flight': {
    expectancy: '52–65 years',
    demise: 'Biplane turbulence or overly optimistic early X-ray machines',
    breakfast: 'Toast, eggs, and filter coffee while reading the morning broadsheet',
    wizardSkill: 'Knowing semiconductor physics starts Silicon Valley 30 years early',
    stampCode: 'AERO',
    color: '#FF3D68'
  },
  'space-digital': {
    expectancy: '66–74 years',
    demise: 'Forgetting to save your floppy disk before a power outage',
    breakfast: 'Sugary cereal and orange juice in front of a glowing CRT TV',
    wizardSkill: 'Inventing the smartphone in 1975 breaks the space-time continuum',
    stampCode: 'ORBIT',
    color: '#3A86FF'
  },
  'hypermodern': {
    expectancy: '73–82 years',
    demise: 'Doomscrolling past 3 AM and forgetting to hydrate',
    breakfast: 'Iced coffee and avocado toast while an AI summarizes your emails',
    wizardSkill: 'You already live here—touch grass and enjoy the antibiotics!',
    stampCode: 'NOW',
    color: '#00F5D4'
  },
  'unwritten-future': {
    expectancy: '140+ years',
    demise: 'Solar-sail navigation error near Europa',
    breakfast: '3D-printed spirulina croissant under a Martian glass dome',
    wizardSkill: 'Knowing how 21st-century humans actually talked makes you a celebrity historian',
    stampCode: 'FUTURE',
    color: '#B388FF'
  }
};

function loadStamps() {
  try {
    const raw = JSON.parse(localStorage.getItem(PASSPORT_STORAGE_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

function saveStamps(map) {
  try {
    localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function injectPassportStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-passport-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-passport-styles';
  style.textContent = `
    .kz-passport-modal {
      position: fixed;
      inset: 0;
      z-index: 1250;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(5, 10, 26, 0.84);
      backdrop-filter: blur(10px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-passport-modal[hidden] { display: none; }
    .kz-pass-card {
      width: min(880px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      border-radius: 24px;
      padding: 22px 24px;
      background: linear-gradient(158deg, #161042 0%, #0b1634 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 28px 70px rgba(0, 0, 0, 0.65);
    }
    .kz-pass-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 16px;
    }
    .kz-pass-title {
      margin: 0;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.45rem;
      color: #fff7dc;
    }
    .kz-pass-sub {
      margin: 2px 0 0;
      font-size: 0.86rem;
      color: #a9bde6;
    }
    .kz-pass-actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .kz-pass-btn {
      appearance: none;
      border: 0;
      cursor: pointer;
      padding: 8px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.1);
      color: #fff6df;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.84rem;
      font-weight: 700;
      transition: transform 0.15s ease, background 0.15s ease;
    }
    .kz-pass-btn:hover { transform: translateY(-1px); background: rgba(255, 255, 255, 0.18); }
    .kz-pass-btn.is-primary {
      background: linear-gradient(135deg, #ffc857, #ff8f4a);
      color: #160c36;
    }
    .kz-pass-btn.is-close {
      background: rgba(255, 94, 126, 0.22);
      color: #ff9eb1;
    }
    .kz-survival-box {
      padding: 16px 18px;
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(28, 42, 86, 0.72), rgba(10, 20, 46, 0.86));
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.18), 0 10px 24px rgba(0, 0, 0, 0.35);
      margin-bottom: 18px;
    }
    .kz-survival-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }
    .kz-survival-era {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.12rem;
      color: #fff7dc;
    }
    .kz-survival-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }
    .kz-surv-stat {
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(6, 14, 34, 0.65);
    }
    .kz-surv-label {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #7dd3fc;
      margin-bottom: 4px;
    }
    .kz-surv-val {
      font-size: 0.86rem;
      color: #f1f8ff;
      line-height: 1.35;
    }
    .kz-stamps-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
      gap: 10px;
    }
    .kz-stamp-tile {
      border: 0;
      cursor: pointer;
      padding: 12px 10px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.05);
      color: #c8d8f6;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      transition: transform 0.16s ease, background 0.16s ease;
    }
    .kz-stamp-tile:hover { transform: translateY(-2px); background: rgba(255, 255, 255, 0.1); }
    .kz-stamp-tile.is-selected {
      background: rgba(77, 199, 235, 0.18);
      box-shadow: inset 0 0 0 1.5px rgba(77, 199, 235, 0.65);
    }
    .kz-stamp-ring {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      border: 2.5px dashed rgba(255, 255, 255, 0.22);
      color: rgba(255, 255, 255, 0.35);
      transform: rotate(-8deg);
    }
    .kz-stamp-tile.is-stamped .kz-stamp-ring {
      border-style: solid;
      border-color: var(--st-col, #ffc857);
      background: color-mix(in srgb, var(--st-col, #ffc857) 22%, transparent);
      color: var(--st-col, #ffc857);
    }
    .kz-stamp-name {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.8rem;
      color: #fff6df;
    }
    .kz-stamp-date {
      font-size: 0.7rem;
      color: #8fa6d4;
    }
  `;
  document.head.appendChild(style);
}

export function createTimeTravelerPassport({ eras = [], audio = null } = {}) {
  injectPassportStyles();

  const stamps = loadStamps();
  let selectedEraId = eras[0]?.id || 'fire-dawn';

  const modal = document.createElement('div');
  modal.className = 'kz-passport-modal';
  modal.hidden = true;
  document.body.appendChild(modal);

  function stampEra(eraId) {
    if (!eraId) return;
    if (!stamps[eraId]) {
      stamps[eraId] = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      saveStamps(stamps);
      if (audio?.playPassportStamp) audio.playPassportStamp();
    }
    selectedEraId = eraId;
    render();
  }

  function exportPassportPNG() {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1200, 680);
    grad.addColorStop(0, '#180d45');
    grad.addColorStop(1, '#08152e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 680);

    // Header
    ctx.fillStyle = '#fff7dc';
    ctx.font = 'bold 42px Fredoka, sans-serif';
    ctx.fillText("TIME-TRAVELER'S PASSPORT", 56, 86);
    ctx.fillStyle = '#7dd3fc';
    ctx.font = 'bold 20px Nunito, sans-serif';
    const count = Object.keys(stamps).length;
    ctx.fillText(`THE HISTORY OF LIFE • ${count} / ${eras.length} ERAS STAMPED`, 56, 122);

    // Draw stamp circles
    eras.forEach((era, idx) => {
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      const cx = 136 + col * 186;
      const cy = 260 + row * 210;
      const guide = ERA_SURVIVAL_GUIDE[era.id] || { stampCode: 'ERA', color: era.color };
      const isStamped = Boolean(stamps[era.id]);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.12);
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fillStyle = isStamped ? `${guide.color}30` : 'rgba(255,255,255,0.04)';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.setLineDash(isStamped ? [] : [8, 6]);
      ctx.strokeStyle = isStamped ? guide.color : 'rgba(255,255,255,0.22)';
      ctx.stroke();

      ctx.fillStyle = isStamped ? guide.color : 'rgba(255,255,255,0.32)';
      ctx.font = 'bold 20px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(guide.stampCode, 0, 7);
      ctx.restore();

      ctx.fillStyle = '#fff6df';
      ctx.font = 'bold 16px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(era.shortName || era.name, cx, cy + 88);
    });

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'history-of-life-passport.png';
    a.click();
  }

  function render() {
    const era = eras.find((e) => e.id === selectedEraId) || eras[0];
    const guide = ERA_SURVIVAL_GUIDE[era?.id] || ERA_SURVIVAL_GUIDE['fire-dawn'];
    const isStamped = Boolean(stamps[era?.id]);
    const stampedCount = Object.keys(stamps).length;

    modal.innerHTML = `
      <div class="kz-pass-card" role="dialog" aria-modal="true" aria-label="Time-Traveler's Passport">
        <div class="kz-pass-head">
          <div>
            <h2 class="kz-pass-title">🛂 Time-Traveler's Passport</h2>
            <p class="kz-pass-sub">${stampedCount} of ${eras.length} eras stamped — pick any era to see if you'd survive!</p>
          </div>
          <div class="kz-pass-actions">
            <button type="button" class="kz-pass-btn is-primary" id="kz-pass-export">📸 Export PNG</button>
            <button type="button" class="kz-pass-btn is-close" id="kz-pass-close">Close</button>
          </div>
        </div>

        <div class="kz-survival-box">
          <div class="kz-survival-top">
            <div class="kz-survival-era" style="color:${guide.color}">${era?.name || 'Era'} (${era?.range || ''})</div>
            <button type="button" class="kz-pass-btn ${isStamped ? '' : 'is-primary'}" id="kz-pass-stamp-btn">
              ${isStamped ? `✓ Stamped (${stamps[era.id]})` : '🛂 Stamp This Era'}
            </button>
          </div>
          <div class="kz-survival-grid">
            <div class="kz-surv-stat">
              <div class="kz-surv-label">⏳ Life Expectancy</div>
              <div class="kz-surv-val">${guide.expectancy}</div>
            </div>
            <div class="kz-surv-stat">
              <div class="kz-surv-label">💀 Most Likely Demise</div>
              <div class="kz-surv-val">${guide.demise}</div>
            </div>
            <div class="kz-surv-stat">
              <div class="kz-surv-label">🥣 Breakfast Menu</div>
              <div class="kz-surv-val">${guide.breakfast}</div>
            </div>
            <div class="kz-surv-stat">
              <div class="kz-surv-label">✨ Wizard Flex</div>
              <div class="kz-surv-val">${guide.wizardSkill}</div>
            </div>
          </div>
        </div>

        <div class="kz-stamps-grid">
          ${eras.map((item) => {
            const g = ERA_SURVIVAL_GUIDE[item.id] || { stampCode: 'ERA', color: item.color };
            const done = Boolean(stamps[item.id]);
            return `
              <button type="button" class="kz-stamp-tile ${done ? 'is-stamped' : ''} ${item.id === selectedEraId ? 'is-selected' : ''}" data-pass-era="${item.id}" style="--st-col:${g.color}">
                <div class="kz-stamp-ring">${g.stampCode}</div>
                <div class="kz-stamp-name">${item.shortName || item.name}</div>
                <div class="kz-stamp-date">${done ? `Visited ${stamps[item.id]}` : 'Unstamped'}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    modal.querySelector('#kz-pass-close').addEventListener('click', close);
    modal.querySelector('#kz-pass-export').addEventListener('click', exportPassportPNG);
    modal.querySelector('#kz-pass-stamp-btn').addEventListener('click', () => stampEra(era.id));
    modal.querySelectorAll('[data-pass-era]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedEraId = btn.getAttribute('data-pass-era');
        if (audio?.playClick) audio.playClick();
        render();
      });
    });
  }

  function open(eraId = null, autoStamp = false) {
    if (eraId) selectedEraId = eraId;
    if (autoStamp && eraId) {
      stampEra(eraId);
    } else {
      render();
    }
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) close();
  });

  return { open, close, stampEra };
}
