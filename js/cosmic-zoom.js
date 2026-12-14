// "Zoom Out to the Big Bang" — Kurzgesagt Cosmic Scale Perspective Modal
// Shrinks the entire 1.5-million-year human panorama down into a tiny glowing spark
// inside Dinosaurs (230M yrs) -> First Life (3.8B yrs) -> Earth (4.5B yrs) -> Big Bang (13.8B yrs).

const COSMIC_STAGES = [
  {
    id: 'human',
    label: 'Human History',
    spanText: '1,500,000 Years',
    years: 1_500_000,
    color: '#FF6B2B',
    humanPct: 100,
    fact: 'Everything on this entire website—from Control of Fire to Pyramids, Shakespeare, Apollo 11, and AI—fills 100% of this bar.'
  },
  {
    id: 'mammals',
    label: 'Age of Mammals',
    spanText: '66,000,000 Years',
    years: 66_000_000,
    color: '#00E07A',
    humanPct: 2.27,
    fact: 'After the Chicxulub asteroid wiped out non-avian dinosaurs, mammals inherited Earth. All of human history shrinks to just 2.27%.'
  },
  {
    id: 'dinosaurs',
    label: 'Age of Dinosaurs',
    spanText: '230,000,000 Years',
    years: 230_000_000,
    color: '#FFB800',
    humanPct: 0.65,
    fact: 'Dinosaurs ruled Earth for 165 million years—more than 100× longer than our entire 115-milestone panorama (now just 0.65%!).'
  },
  {
    id: 'complex',
    label: 'Cambrian Explosion',
    spanText: '540,000,000 Years',
    years: 540_000_000,
    color: '#4DC7EB',
    humanPct: 0.28,
    fact: 'When eyes, shells, and multicellular predators burst into Earth’s oceans. Humanity is now a 0.28% sliver at the right edge.'
  },
  {
    id: 'earth',
    label: 'Birth of Planet Earth',
    spanText: '4,540,000,000 Years',
    years: 4_540_000_000,
    color: '#9B5CFF',
    humanPct: 0.033,
    fact: 'For billions of years, Earth belonged solely to microbes. All 1.5 million years of human history is 0.033% of Earth’s life.'
  },
  {
    id: 'bigbang',
    label: 'The Big Bang',
    spanText: '13,800,000,000 Years',
    years: 13_800_000_000,
    color: '#FF4D79',
    humanPct: 0.011,
    fact: 'If the universe’s 13.8-billion-year story were a single 24-hour day, all of human history happens in the final 9 seconds before midnight.'
  }
];

function injectCosmicZoomStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-czoom-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-czoom-styles';
  style.textContent = `
    .kz-czoom-modal {
      position: fixed;
      inset: 0;
      z-index: 1275;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(4, 8, 22, 0.88);
      backdrop-filter: blur(12px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-czoom-modal[hidden] { display: none; }
    .kz-czoom-card {
      width: min(860px, 100%);
      padding: 22px 26px;
      border-radius: 24px;
      background: linear-gradient(158deg, #160c40 0%, #091330 60%, #050b1d 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 28px 75px rgba(0, 0, 0, 0.7);
    }
    .kz-czoom-stage {
      margin: 18px 0;
      padding: 24px 20px;
      border-radius: 20px;
      background: linear-gradient(180deg, rgba(16, 22, 62, 0.8), rgba(7, 12, 32, 0.92));
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.14);
    }
    .kz-czoom-meta {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 14px;
    }
    .kz-czoom-span {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1.55rem;
      color: #fff7dc;
    }
    .kz-czoom-pct {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.92rem;
      color: #ffc857;
    }
    .kz-czoom-bar-track {
      position: relative;
      height: 44px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.07);
      overflow: hidden;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      margin-bottom: 14px;
    }
    .kz-czoom-era-bg {
      position: absolute;
      inset: 0;
      opacity: 0.3;
      transition: background 0.45s ease;
    }
    .kz-czoom-human-sliver {
      position: relative;
      z-index: 2;
      height: 100%;
      min-width: 4px;
      background: linear-gradient(90deg, #ff6b2b, #ffc857, #00f5d4);
      box-shadow: 0 0 18px rgba(255, 200, 87, 0.7);
      transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .kz-czoom-fact {
      margin: 0;
      font-size: 0.94rem;
      color: #d4e3fc;
      line-height: 1.5;
    }
    .kz-czoom-steps {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 16px;
    }
    .kz-czoom-step-btn {
      border: 0;
      cursor: pointer;
      padding: 7px 12px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      color: #d4e3fc;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.8rem;
      font-weight: 700;
      transition: transform 0.15s ease, background 0.15s ease;
    }
    .kz-czoom-step-btn:hover { transform: translateY(-1px); background: rgba(255, 255, 255, 0.16); }
    .kz-czoom-step-btn.is-active { background: #ffc857; color: #160c36; }
  `;
  document.head.appendChild(style);
}

export function createCosmicZoomModal({ audio = null } = {}) {
  injectCosmicZoomStyles();

  let stageIdx = 0;
  let autoTimer = null;

  const modal = document.createElement('div');
  modal.className = 'kz-czoom-modal';
  modal.hidden = true;
  document.body.appendChild(modal);

  function render() {
    const st = COSMIC_STAGES[stageIdx] || COSMIC_STAGES[0];
    modal.innerHTML = `
      <div class="kz-czoom-card" role="dialog" aria-modal="true" aria-label="Zoom Out to the Big Bang">
        <div class="kz-pass-head">
          <div>
            <h2 class="kz-pass-title">🌌 Zoom Out to the Big Bang</h2>
            <p class="kz-pass-sub">Watch our entire 1.5-million-year panorama shrink inside cosmic time.</p>
          </div>
          <div class="kz-pass-actions">
            <button type="button" class="kz-pass-btn is-primary" id="kz-cz-play">${autoTimer ? '⏸ Stop Auto-Zoom' : '▶ Auto-Zoom Out'}</button>
            <button type="button" class="kz-pass-btn is-close" id="kz-cz-close">Close</button>
          </div>
        </div>

        <div class="kz-czoom-stage">
          <div class="kz-czoom-meta">
            <span class="kz-czoom-span" style="color:${st.color}">${st.label} — ${st.spanText}</span>
            <span class="kz-czoom-pct">Human History = ${st.humanPct}%</span>
          </div>
          <div class="kz-czoom-bar-track">
            <div class="kz-czoom-era-bg" style="background:linear-gradient(90deg, ${st.color}, #140a33)"></div>
            <div class="kz-czoom-human-sliver" style="width:${st.humanPct}%"></div>
          </div>
          <p class="kz-czoom-fact">${st.fact}</p>
        </div>

        <div class="kz-czoom-steps">
          ${COSMIC_STAGES.map((item, i) => `
            <button type="button" class="kz-czoom-step-btn ${i === stageIdx ? 'is-active' : ''}" data-cz-idx="${i}">
              ${i + 1}. ${item.label}
            </button>
          `).join('')}
        </div>
      </div>
    `;

    modal.querySelector('#kz-cz-close').addEventListener('click', close);
    modal.querySelector('#kz-cz-play').addEventListener('click', () => {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
        render();
        return;
      }
      stageIdx = 0;
      render();
      autoTimer = setInterval(() => {
        if (stageIdx < COSMIC_STAGES.length - 1) {
          stageIdx++;
          if (audio?.playClick) audio.playClick();
          render();
        } else {
          clearInterval(autoTimer);
          autoTimer = null;
          render();
        }
      }, 1700);
    });

    modal.querySelectorAll('[data-cz-idx]').forEach((b) => {
      b.addEventListener('click', () => {
        if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
        stageIdx = Number(b.getAttribute('data-cz-idx'));
        if (audio?.playClick) audio.playClick();
        render();
      });
    });
  }

  function open() {
    stageIdx = 0;
    render();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    modal.hidden = true;
    document.body.style.overflow = '';
    if (audio?.playModalClose) audio.playModalClose();
  }

  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  return { open, close };
}
