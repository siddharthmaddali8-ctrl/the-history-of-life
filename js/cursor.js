// Real Native SVG Custom Cursors + User Cursor Picker
// Replaces the OS cursor directly using crisp 32x32 Kurzgesagt SVG data-URI cursors
// (zero lag, zero trailing DOM elements) and lets users switch styles anytime.

const CURSOR_STORAGE_KEY = 'history_of_life_cursor_style_v1';

function svgToCursorUrl(svg, hx = 2, hy = 2) {
  const encoded = encodeURIComponent(svg.trim().replace(/\s+/g, ' '));
  return `url("data:image/svg+xml,${encoded}") ${hx} ${hy}`;
}

export const CURSOR_THEMES = [
  {
    id: 'rocket',
    label: '🚀 Rocket',
    defaultCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 3 L24 10 L16 15 L11 23 Z" fill="#FFF7DC" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <path d="M3 3 L14 14 L11 23 Z" fill="#4DC7EB" opacity="0.85"/>
        <circle cx="13" cy="13" r="2.6" fill="#FF5E7E"/>
        <path d="M18 18 L26 26 L21 27 L17 22 Z" fill="#FFC857"/>
      </svg>`,
      3, 3
    ),
    pointerCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 3 L25 10 L17 15 L12 24 Z" fill="#FFC857" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <path d="M3 3 L14 14 L12 24 Z" fill="#FF5E7E"/>
        <circle cx="13" cy="13" r="2.6" fill="#FFF7DC"/>
        <path d="M19 19 L28 28 L22 29 L17 23 Z" fill="#00F5D4"/>
      </svg>`,
      3, 3
    )
  },
  {
    id: 'bird',
    label: '🐦 Bird',
    defaultCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 5 L12 8 L9 14 Z" fill="#FFC857" stroke="#140A33" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="17" cy="15" r="9.5" fill="#4DC7EB" stroke="#140A33" stroke-width="2"/>
        <ellipse cx="20" cy="17" rx="5" ry="3.5" fill="#1896A0"/>
        <circle cx="14" cy="12" r="2.8" fill="#FFFFFF"/>
        <circle cx="13.5" cy="12" r="1.4" fill="#081428"/>
      </svg>`,
      3, 5
    ),
    pointerCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 5 L12 8 L9 14 Z" fill="#FF5E7E" stroke="#140A33" stroke-width="1.6" stroke-linejoin="round"/>
        <circle cx="17" cy="15" r="9.5" fill="#FFC857" stroke="#140A33" stroke-width="2"/>
        <ellipse cx="20" cy="17" rx="5" ry="3.5" fill="#FF8F4A"/>
        <circle cx="14" cy="12" r="2.8" fill="#FFFFFF"/>
        <circle cx="13.5" cy="12" r="1.4" fill="#081428"/>
      </svg>`,
      3, 5
    )
  },
  {
    id: 'star',
    label: '✨ Star',
    defaultCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M4 4 L15 9 L26 6 L18 16 L24 27 L13 20 L6 26 L10 15 Z" fill="#FFC857" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="14" cy="15" r="3" fill="#FFF7DC"/>
      </svg>`,
      4, 4
    ),
    pointerCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M4 4 L15 9 L26 6 L18 16 L24 27 L13 20 L6 26 L10 15 Z" fill="#00F5D4" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="14" cy="15" r="3" fill="#FFF7DC"/>
      </svg>`,
      4, 4
    )
  },
  {
    id: 'orb',
    label: '🪐 Orbit',
    defaultCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 3 L19 11 L12 13 L10 20 Z" fill="#FFF7DC" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="20" cy="20" r="6" fill="#9B5CFF" stroke="#140A33" stroke-width="1.6"/>
        <ellipse cx="20" cy="20" rx="10" ry="3.2" fill="none" stroke="#4DC7EB" stroke-width="1.8" transform="rotate(-20 20 20)"/>
      </svg>`,
      3, 3
    ),
    pointerCursor: svgToCursorUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">
        <path d="M3 3 L19 11 L12 13 L10 20 Z" fill="#FF5E7E" stroke="#140A33" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="20" cy="20" r="6" fill="#FFC857" stroke="#140A33" stroke-width="1.6"/>
        <ellipse cx="20" cy="20" rx="10" ry="3.2" fill="none" stroke="#00F5D4" stroke-width="1.8" transform="rotate(-20 20 20)"/>
      </svg>`,
      3, 3
    )
  },
  {
    id: 'system',
    label: '🖱️ Default',
    defaultCursor: '',
    pointerCursor: ''
  }
];

function applyCursorTheme(themeId) {
  let styleEl = document.getElementById('kz-native-cursor-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'kz-native-cursor-style';
    document.head.appendChild(styleEl);
  }

  const theme = CURSOR_THEMES.find((t) => t.id === themeId) || CURSOR_THEMES[0];
  if (theme.id === 'system') {
    styleEl.textContent = '';
    return theme.id;
  }

  styleEl.textContent = `
    html, body, .panorama-stage, .era-segment, .minimap-hud, .civ-chart-section, .site-footer {
      cursor: ${theme.defaultCursor}, auto !important;
    }
    a, button, [role="button"], .pano-node, .pano-pin, .era-pill, .minimap-scrubber, .kz-wm-pin, .kz-wm-svg, label[for] {
      cursor: ${theme.pointerCursor}, pointer !important;
    }
    input, textarea, select {
      cursor: text !important;
    }
  `;
  return theme.id;
}

export function initCustomCursor(pickerHostEl = null) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  let activeId = 'rocket';
  try {
    const saved = localStorage.getItem(CURSOR_STORAGE_KEY);
    if (saved && CURSOR_THEMES.some((t) => t.id === saved)) activeId = saved;
  } catch {}

  applyCursorTheme(activeId);

  function setCursor(id) {
    activeId = applyCursorTheme(id);
    try {
      localStorage.setItem(CURSOR_STORAGE_KEY, activeId);
    } catch {}
    if (pickerHostEl) renderPicker();
  }

  function renderPicker() {
    if (!pickerHostEl) return;
    pickerHostEl.innerHTML = `
      <div class="kz-cur-picker-label">🖱️ Cursor Style</div>
      <div class="kz-cur-picker-row">
        ${CURSOR_THEMES.map((t) => `
          <button type="button" class="kz-cur-opt ${t.id === activeId ? 'is-active' : ''}" data-cursor-id="${t.id}">
            ${t.label}
          </button>
        `).join('')}
      </div>
    `;
    pickerHostEl.querySelectorAll('[data-cursor-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setCursor(btn.getAttribute('data-cursor-id'));
      });
    });
  }

  if (pickerHostEl && !document.getElementById('kz-cur-picker-styles')) {
    const st = document.createElement('style');
    st.id = 'kz-cur-picker-styles';
    st.textContent = `
      .kz-cur-picker-wrap {
        padding: 8px 10px 4px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        margin-top: 4px;
      }
      .kz-cur-picker-label {
        font-size: 0.7rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #7dd3fc;
        margin-bottom: 6px;
      }
      .kz-cur-picker-row {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
      }
      .kz-cur-opt {
        border: 0;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        color: #e4eeff;
        font-family: var(--font-display, 'Fredoka', sans-serif);
        font-size: 0.72rem;
        font-weight: 600;
      }
      .kz-cur-opt:hover { background: rgba(255, 255, 255, 0.18); }
      .kz-cur-opt.is-active {
        background: #ffc857;
        color: #160c36;
      }
    `;
    document.head.appendChild(st);
  }

  renderPicker();
  return { setCursor, getCursor: () => activeId };
}
