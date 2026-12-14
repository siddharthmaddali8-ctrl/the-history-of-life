// "Add Your Own Milestone" — Shareable Custom 116th Kurzgesagt Diorama Composer
// Saves custom milestones to localStorage AND encodes them into a shareable ?custom= URL
// so friends see your personal Kurzgesagt diorama live on the timeline!

const CUSTOM_STORAGE_KEY = 'history_of_life_custom_milestone_v1';

const LANDMARKS = [
  { id: 'rocket',  label: '🚀 Rocket',  svg: (c1, c2) => `<path d="M170 74 C188 102 192 142 186 184 L154 184 C148 142 152 102 170 74 Z" fill="#F1F8FF"/><path d="M170 74 C180 92 185 106 187 118 L153 118 C155 106 160 92 170 74 Z" fill="${c1}"/><circle cx="170" cy="140" r="11" fill="#0B1C36"/><circle cx="170" cy="140" r="7" fill="${c2}"/><path d="M154 166 L136 196 L154 188 Z M186 166 L204 196 L186 188 Z" fill="${c1}"/><path d="M158 186 C164 218 176 218 182 186 Z" fill="#FFC857"/>` },
  { id: 'trophy',  label: '🏆 Trophy',  svg: (c1, c2) => `<path d="M140 104 L200 104 L192 152 C188 170 152 170 148 152 Z" fill="${c2}"/><path d="M140 112 C122 112 122 144 146 144 M200 112 C218 112 218 144 194 144" fill="none" stroke="${c1}" stroke-width="7" stroke-linecap="round"/><rect x="163" y="164" width="14" height="32" rx="4" fill="${c1}"/><rect x="144" y="194" width="52" height="14" rx="6" fill="${c2}"/>` },
  { id: 'coffee',  label: '☕ Café',    svg: (c1, c2) => `<rect x="136" y="128" width="68" height="74" rx="14" fill="${c1}"/><path d="M204 144 C224 144 224 182 204 182" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/><rect x="142" y="134" width="56" height="12" rx="6" fill="#4A2511"/><path d="M156 116 Q150 100 160 88 M174 114 Q168 96 178 84 M190 116 Q184 100 194 90" fill="none" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" opacity="0.8"/>` },
  { id: 'planet',  label: '🪐 Planet',  svg: (c1, c2) => `<circle cx="170" cy="144" r="44" fill="${c1}"/><path d="M132 134 Q170 116 208 134" fill="none" stroke="${c2}" stroke-width="10" opacity="0.6"/><ellipse cx="170" cy="146" rx="76" ry="18" fill="none" stroke="${c2}" stroke-width="8" transform="rotate(-16 170 146)"/>` },
  { id: 'castle',  label: '🏰 Citadel', svg: (c1, c2) => `<rect x="130" y="132" width="80" height="76" rx="8" fill="${c1}"/><rect x="122" y="108" width="24" height="100" rx="6" fill="${c2}"/><rect x="194" y="108" width="24" height="100" rx="6" fill="${c2}"/><path d="M118 110 L134 84 L150 110 Z M190 110 L206 84 L222 110 Z" fill="#FF5E7E"/><path d="M158 208 L158 176 A12 12 0 0 1 182 176 L182 208 Z" fill="#0B1C36"/>` },
  { id: 'spark',   label: '✨ Idea',    svg: (c1, c2) => `<circle cx="170" cy="132" r="38" fill="${c2}"/><circle cx="170" cy="132" r="24" fill="#FFF7DC"/><rect x="156" y="172" width="28" height="22" rx="6" fill="${c1}"/><path d="M170 68 L170 84 M112 132 L126 132 M214 132 L228 132 M128 90 L138 100 M212 90 L202 100" stroke="#FFF7DC" stroke-width="5" stroke-linecap="round"/>` }
];

const PALETTES = [
  { id: 'cosmic', label: 'Cosmic Cyan', colors: ['#4DC7EB', '#FFC857', '#FF5E7E'] },
  { id: 'solar',  label: 'Solar Coral', colors: ['#FF6B2B', '#FFC857', '#FF4D79'] },
  { id: 'emerald',label: 'Lush Emerald',colors: ['#00E07A', '#7CFF6B', '#4DC7EB'] },
  { id: 'violet', label: 'Nebula Violet',colors: ['#A855F7', '#F472B6', '#38BDF8'] }
];

export function renderCustomDioramaInner(customData) {
  const landmark = LANDMARKS.find((l) => l.id === customData.landmark) || LANDMARKS[0];
  const [c1, c2, c3] = customData.palette || PALETTES[0].colors;
  return `
    <!-- Ground Hill -->
    <path d="M36 244 Q170 206 304 244 Z" fill="${c1}" opacity="0.55"/>
    <path d="M74 246 Q170 218 266 246 Z" fill="${c2}" opacity="0.35"/>
    <!-- Custom Landmark -->
    ${landmark.svg(c1, c2)}
    <!-- Cute Kurzgesagt Companion Bird -->
    <g transform="translate(232, 204)">
      <ellipse cx="0" cy="16" rx="16" ry="18" fill="${c3}"/>
      <circle cx="0" cy="2" r="13" fill="${c3}"/>
      <circle cx="-4" cy="0" r="4.2" fill="#FFFFFF"/>
      <circle cx="-4" cy="0" r="2.2" fill="#081428"/>
      <polygon points="-13,3 -22,6 -13,10" fill="#FFC857"/>
      <line x1="-4" y1="33" x2="-4" y2="42" stroke="#FFC857" stroke-width="3" stroke-linecap="round"/>
      <line x1="5" y1="33" x2="5" y2="42" stroke="#FFC857" stroke-width="3" stroke-linecap="round"/>
    </g>
  `;
}

export function encodeCustomMilestone(data) {
  try {
    const json = JSON.stringify({
      t: data.title,
      d: data.date,
      l: data.location,
      b: data.brief,
      k: data.landmark,
      p: data.paletteId
    });
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return '';
  }
}

export function decodeCustomMilestone(token) {
  try {
    const b64 = token.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(escape(atob(b64)));
    const obj = JSON.parse(json);
    const pal = PALETTES.find((p) => p.id === obj.p) || PALETTES[0];
    return {
      id: 901,
      era: 'hypermodern',
      date: String(obj.d || '2026 CE').slice(0, 24),
      title: String(obj.t || 'My Custom Milestone').slice(0, 60),
      location: String(obj.l || 'Planet Earth').slice(0, 40),
      brief: String(obj.b || 'A personal moment added to The History of Life.').slice(0, 180),
      nutshell: String(obj.b || 'Every human story is part of the panorama.').slice(0, 180),
      facts: ['Created with the Kurzgesagt Custom Milestone Composer', 'Shared via direct timeline link'],
      scene: 'custom',
      landmark: obj.k || 'rocket',
      paletteId: pal.id,
      palette: pal.colors,
      isCustom: true
    };
  } catch {
    return null;
  }
}

export function loadInitialCustomMilestone() {
  try {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('custom');
    if (token) {
      const decoded = decodeCustomMilestone(token);
      if (decoded) return { milestone: decoded, fromUrl: true };
    }
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY);
    if (raw) {
      const decoded = decodeCustomMilestone(raw);
      if (decoded) return { milestone: decoded, fromUrl: false };
    }
  } catch {
    // Ignore
  }
  return { milestone: null, fromUrl: false };
}

function injectCustomStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-custom-ms-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-custom-ms-styles';
  style.textContent = `
    .kz-custom-modal {
      position: fixed;
      inset: 0;
      z-index: 1260;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
      background: rgba(5, 10, 26, 0.85);
      backdrop-filter: blur(10px);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
    }
    .kz-custom-modal[hidden] { display: none; }
    .kz-custom-card {
      width: min(780px, 100%);
      max-height: 92vh;
      overflow-y: auto;
      padding: 22px 24px;
      border-radius: 24px;
      background: linear-gradient(158deg, #161042 0%, #0b1634 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 28px 70px rgba(0, 0, 0, 0.65);
    }
    .kz-custom-grid {
      display: grid;
      grid-template-columns: 1fr 270px;
      gap: 18px;
      margin-top: 14px;
    }
    @media (max-width: 720px) {
      .kz-custom-grid { grid-template-columns: 1fr; }
    }
    .kz-custom-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 10px;
    }
    .kz-custom-field label {
      font-size: 0.76rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #7dd3fc;
    }
    .kz-custom-field input,
    .kz-custom-field textarea {
      border: 1px solid rgba(160, 195, 255, 0.2);
      border-radius: 10px;
      padding: 9px 12px;
      background: rgba(6, 12, 32, 0.78);
      color: #fff7dc;
      font-family: inherit;
      font-size: 0.9rem;
    }
    .kz-custom-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .kz-custom-chip {
      border: 0;
      cursor: pointer;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      color: #e4eeff;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.78rem;
      font-weight: 600;
    }
    .kz-custom-chip.is-active {
      background: #ffc857;
      color: #160c36;
    }
    .kz-custom-preview {
      border-radius: 18px;
      padding: 12px;
      background: linear-gradient(180deg, #131c48, #08122b);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .kz-custom-preview svg {
      width: 100%;
      max-width: 246px;
      height: auto;
    }
    .kz-custom-footer {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
      justify-content: flex-end;
    }
  `;
  document.head.appendChild(style);
}

export function createCustomMilestoneComposer({ onSave = null, audio = null } = {}) {
  injectCustomStyles();

  const state = {
    title: 'My Own Moment in History',
    date: '2026 CE',
    location: 'Planet Earth',
    brief: 'Built and shared a custom diorama on The History of Life!',
    landmark: 'rocket',
    paletteId: 'cosmic'
  };

  const modal = document.createElement('div');
  modal.className = 'kz-custom-modal';
  modal.hidden = true;
  document.body.appendChild(modal);

  function render() {
    const pal = PALETTES.find((p) => p.id === state.paletteId) || PALETTES[0];
    modal.innerHTML = `
      <div class="kz-custom-card" role="dialog" aria-modal="true" aria-label="Add Your Own Milestone">
        <div class="kz-pass-head">
          <div>
            <h2 class="kz-pass-title">✨ Add Your Own Milestone</h2>
            <p class="kz-pass-sub">Create a custom 116th Kurzgesagt diorama and share a link with friends!</p>
          </div>
          <button type="button" class="kz-pass-btn is-close" id="kz-cust-close">Close</button>
        </div>

        <div class="kz-custom-grid">
          <div>
            <div class="kz-custom-field">
              <label for="kz-cust-title">Milestone Title</label>
              <input id="kz-cust-title" type="text" maxlength="60" value="${state.title.replace(/"/g, '&quot;')}" />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div class="kz-custom-field">
                <label for="kz-cust-date">Year / Date</label>
                <input id="kz-cust-date" type="text" maxlength="24" value="${state.date.replace(/"/g, '&quot;')}" />
              </div>
              <div class="kz-custom-field">
                <label for="kz-cust-loc">Location</label>
                <input id="kz-cust-loc" type="text" maxlength="40" value="${state.location.replace(/"/g, '&quot;')}" />
              </div>
            </div>
            <div class="kz-custom-field">
              <label for="kz-cust-brief">One-Line Story</label>
              <textarea id="kz-cust-brief" rows="2" maxlength="180">${state.brief}</textarea>
            </div>
            <div class="kz-custom-field">
              <label>Landmark Icon</label>
              <div class="kz-custom-chips">
                ${LANDMARKS.map((l) => `<button type="button" class="kz-custom-chip ${state.landmark === l.id ? 'is-active' : ''}" data-cust-land="${l.id}">${l.label}</button>`).join('')}
              </div>
            </div>
            <div class="kz-custom-field">
              <label>Color Palette</label>
              <div class="kz-custom-chips">
                ${PALETTES.map((p) => `<button type="button" class="kz-custom-chip ${state.paletteId === p.id ? 'is-active' : ''}" data-cust-pal="${p.id}">${p.label}</button>`).join('')}
              </div>
            </div>
          </div>

          <div class="kz-custom-preview">
            <svg viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg">
              ${renderCustomDioramaInner({ landmark: state.landmark, palette: pal.colors })}
            </svg>
            <strong style="font-family:Fredoka,sans-serif;color:#fff7dc;text-align:center">${state.title || 'Untitled'}</strong>
            <span style="font-size:0.78rem;color:#7dd3fc">${state.date} • ${state.location}</span>
          </div>
        </div>

        <div class="kz-custom-footer">
          <button type="button" class="kz-pass-btn" id="kz-cust-copy">🔗 Save &amp; Copy Share Link</button>
          <button type="button" class="kz-pass-btn is-primary" id="kz-cust-save">✨ Add to Timeline</button>
        </div>
      </div>
    `;

    const bindInput = (id, key) => {
      const el = modal.querySelector(id);
      if (el) {
        el.addEventListener('input', () => {
          state[key] = el.value;
          const strong = modal.querySelector('.kz-custom-preview strong');
          const sub = modal.querySelector('.kz-custom-preview span');
          if (strong) strong.textContent = state.title || 'Untitled';
          if (sub) sub.textContent = `${state.date} • ${state.location}`;
        });
      }
    };
    bindInput('#kz-cust-title', 'title');
    bindInput('#kz-cust-date', 'date');
    bindInput('#kz-cust-loc', 'location');
    bindInput('#kz-cust-brief', 'brief');

    modal.querySelectorAll('[data-cust-land]').forEach((b) => {
      b.addEventListener('click', () => {
        state.landmark = b.getAttribute('data-cust-land');
        render();
      });
    });
    modal.querySelectorAll('[data-cust-pal]').forEach((b) => {
      b.addEventListener('click', () => {
        state.paletteId = b.getAttribute('data-cust-pal');
        render();
      });
    });

    const commitMilestone = (copyLink) => {
      const token = encodeCustomMilestone(state);
      try {
        localStorage.setItem(CUSTOM_STORAGE_KEY, token);
      } catch {
        // Ignore
      }
      const milestone = decodeCustomMilestone(token);
      if (typeof onSave === 'function' && milestone) onSave(milestone);
      if (copyLink && token) {
        const shareUrl = `${window.location.origin}${window.location.pathname}?custom=${token}`;
        navigator.clipboard?.writeText(shareUrl).catch(() => {});
        const copyBtn = modal.querySelector('#kz-cust-copy');
        if (copyBtn) copyBtn.textContent = '✓ Share Link Copied!';
      } else {
        close();
      }
      if (audio?.playEggFound) audio.playEggFound();
    };

    modal.querySelector('#kz-cust-save').addEventListener('click', () => commitMilestone(false));
    modal.querySelector('#kz-cust-copy').addEventListener('click', () => commitMilestone(true));
    modal.querySelector('#kz-cust-close').addEventListener('click', close);
  }

  function open() {
    render();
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

  return { open, close };
}
