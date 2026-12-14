// "Add Your Own Milestone" — Rich Shareable Custom 116th Kurzgesagt Diorama Composer
// Supports 12 landmarks, 6 sky backdrops, 6 terrain styles, 6 bird costumes, and toggleable props,
// all encoded into a shareable ?custom= URL and rendered through the 3-light cel-shading pipeline.

const CUSTOM_STORAGE_KEY = 'history_of_life_custom_milestone_v2';

const LANDMARKS = [
  { id: 'rocket',    label: '🚀 Rocket',    svg: (c1, c2) => `<path d="M170 68 C190 98 194 142 188 186 L152 186 C146 142 150 98 170 68 Z" fill="#F1F8FF"/><path d="M170 68 C181 86 186 102 189 116 L151 116 C154 102 159 86 170 68 Z" fill="${c1}"/><circle cx="170" cy="138" r="12" fill="#0B1C36"/><circle cx="170" cy="138" r="7.5" fill="${c2}"/><path d="M152 164 L132 198 L152 188 Z M188 164 L208 198 L188 188 Z" fill="${c1}"/><path d="M156 188 C164 224 176 224 184 188 Z" fill="#FFC857"/>` },
  { id: 'campfire',  label: '🔥 Campfire',  svg: (c1, c2) => `<ellipse cx="170" cy="204" rx="44" ry="12" fill="#5E2C1A"/><rect x="136" y="196" width="68" height="10" rx="5" fill="#7C3F23" transform="rotate(10 170 201)"/><rect x="136" y="196" width="68" height="10" rx="5" fill="#9E522B" transform="rotate(-10 170 201)"/><path d="M170 96 C206 138 206 196 170 204 C134 196 134 138 170 96 Z" fill="${c1}"/><path d="M170 126 C194 154 192 196 170 202 C148 196 146 154 170 126 Z" fill="${c2}"/><path d="M170 156 C182 174 182 196 170 200 C158 196 158 174 170 156 Z" fill="#FFF7DC"/>` },
  { id: 'pyramid',   label: '🔺 Pyramids',  svg: (c1, c2) => `<polygon points="108,212 164,104 220,212" fill="${c2}"/><polygon points="164,104 220,212 176,212" fill="${c1}" opacity="0.72"/><polygon points="184,212 224,136 264,212" fill="${c2}" opacity="0.9"/><polygon points="224,136 264,212 232,212" fill="${c1}" opacity="0.65"/>` },
  { id: 'castle',    label: '🏰 Citadel',   svg: (c1, c2) => `<rect x="128" y="132" width="84" height="78" rx="8" fill="${c1}"/><rect x="118" y="106" width="26" height="104" rx="6" fill="${c2}"/><rect x="196" y="106" width="26" height="104" rx="6" fill="${c2}"/><rect x="156" y="92" width="28" height="44" rx="6" fill="#F1F8FF"/><path d="M114 108 L131 78 L148 108 Z M192 108 L209 78 L226 108 Z M152 94 L170 66 L188 94 Z" fill="#FF5E7E"/><path d="M158 210 L158 176 A12 12 0 0 1 182 176 L182 210 Z" fill="#0B1C36"/>` },
  { id: 'tree',      label: '🌳 Bio-Tree',  svg: (c1, c2) => `<rect x="162" y="148" width="16" height="66" rx="6" fill="#6D3B27"/><circle cx="170" cy="116" r="40" fill="${c1}"/><circle cx="140" cy="134" r="28" fill="${c2}"/><circle cx="200" cy="134" r="28" fill="${c2}"/><circle cx="170" cy="108" r="14" fill="#FFF7DC" opacity="0.5"/>` },
  { id: 'planet',    label: '🪐 Planet',    svg: (c1, c2) => `<circle cx="170" cy="140" r="44" fill="${c1}"/><path d="M132 130 Q170 112 208 130" fill="none" stroke="${c2}" stroke-width="10" opacity="0.6"/><ellipse cx="170" cy="142" rx="78" ry="18" fill="none" stroke="${c2}" stroke-width="8" transform="rotate(-16 170 142)"/>` },
  { id: 'ship',      label: '⛵ Galleon',   svg: (c1, c2) => `<path d="M118 182 L222 182 L204 208 L136 208 Z" fill="#7C3F23"/><rect x="166" y="102" width="7" height="82" rx="3" fill="#FFF7DC"/><path d="M173 108 C206 120 206 156 173 168 Z" fill="${c1}"/><path d="M166 116 C140 128 140 156 166 166 Z" fill="${c2}"/><path d="M170 102 L192 94 L170 86 Z" fill="#FF5E7E"/>` },
  { id: 'brain',     label: '🧠 AI Core',   svg: (c1, c2) => `<circle cx="170" cy="138" r="42" fill="${c1}" opacity="0.24"/><circle cx="170" cy="138" r="30" fill="${c1}"/><circle cx="158" cy="130" r="8" fill="${c2}"/><circle cx="182" cy="130" r="8" fill="${c2}"/><circle cx="170" cy="150" r="9" fill="#FFF7DC"/><path d="M158 130 L182 130 L170 150 Z" fill="none" stroke="#FFF7DC" stroke-width="3"/>` },
  { id: 'dna',       label: '🧬 DNA Helix', svg: (c1, c2) => `<path d="M148 86 C192 108 148 134 192 156 C148 178 192 198 148 214" fill="none" stroke="${c1}" stroke-width="8" stroke-linecap="round"/><path d="M192 86 C148 108 192 134 148 156 C192 178 148 198 192 214" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/><line x1="154" y1="106" x2="186" y2="106" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round"/><line x1="154" y1="146" x2="186" y2="146" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round"/><line x1="154" y1="186" x2="186" y2="186" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round"/>` },
  { id: 'telescope', label: '🔭 Telescope', svg: (c1, c2) => `<line x1="170" y1="156" x2="144" y2="210" stroke="#A9BDE6" stroke-width="6" stroke-linecap="round"/><line x1="170" y1="156" x2="196" y2="210" stroke="#A9BDE6" stroke-width="6" stroke-linecap="round"/><g transform="translate(170,140) rotate(-26)"><rect x="-44" y="-12" width="88" height="24" rx="10" fill="${c1}"/><rect x="34" y="-15" width="14" height="30" rx="5" fill="${c2}"/></g>` },
  { id: 'trophy',    label: '🏆 Trophy',    svg: (c1, c2) => `<path d="M138 102 L202 102 L194 152 C190 172 150 172 146 152 Z" fill="${c2}"/><path d="M138 112 C118 112 118 146 146 146 M202 112 C222 112 222 146 194 146" fill="none" stroke="${c1}" stroke-width="7" stroke-linecap="round"/><rect x="163" y="166" width="14" height="32" rx="4" fill="${c1}"/><rect x="142" y="196" width="56" height="14" rx="6" fill="${c2}"/>` },
  { id: 'coffee',    label: '☕ Café',      svg: (c1, c2) => `<rect x="136" y="128" width="68" height="76" rx="14" fill="${c1}"/><path d="M204 144 C226 144 226 184 204 184" fill="none" stroke="${c2}" stroke-width="8" stroke-linecap="round"/><rect x="142" y="134" width="56" height="12" rx="6" fill="#4A2511"/><path d="M156 116 Q150 100 160 86 M174 114 Q168 96 178 82 M190 116 Q184 100 194 88" fill="none" stroke="#FFF7DC" stroke-width="4" stroke-linecap="round" opacity="0.85"/>` }
];

const SKIES = [
  { id: 'aurora',  label: '🌌 Aurora',   svg: (c1, c2) => `<path d="M16 96 C96 42 226 112 324 54" fill="none" stroke="${c1}" stroke-width="20" opacity="0.22" stroke-linecap="round"/><path d="M28 92 C108 46 226 106 312 58" fill="none" stroke="${c2}" stroke-width="7" opacity="0.42" stroke-linecap="round"/>` },
  { id: 'sunset',  label: '🌅 Twin Suns',svg: (c1, c2) => `<circle cx="96" cy="76" r="28" fill="${c2}" opacity="0.45"/><circle cx="96" cy="76" r="16" fill="#FFF7DC" opacity="0.72"/><circle cx="246" cy="64" r="16" fill="${c1}" opacity="0.42"/>` },
  { id: 'moon',    label: '🌙 Crescent', svg: () => `<path d="M254 44 A22 22 0 1 0 254 88 A16 16 0 1 1 254 44 Z" fill="#FFF3D1" opacity="0.82"/>` },
  { id: 'nebula',  label: '🌀 Nebula',   svg: (c1, c2, c3) => `<ellipse cx="170" cy="82" rx="110" ry="38" fill="${c3}" opacity="0.16"/><ellipse cx="170" cy="82" rx="72" ry="22" fill="${c1}" opacity="0.2"/>` },
  { id: 'rainbow', label: '🌈 Arc',      svg: (c1, c2, c3) => `<path d="M52 212 A118 118 0 0 1 288 212" fill="none" stroke="${c3}" stroke-width="10" opacity="0.32"/><path d="M64 212 A106 106 0 0 1 276 212" fill="none" stroke="${c2}" stroke-width="8" opacity="0.32"/><path d="M76 212 A94 94 0 0 1 264 212" fill="none" stroke="${c1}" stroke-width="8" opacity="0.32"/>` },
  { id: 'clear',   label: '✨ Starry',   svg: () => `<circle cx="62" cy="54" r="2.6" fill="#FFF7DC"/><circle cx="128" cy="40" r="2" fill="#4DC7EB"/><circle cx="226" cy="46" r="2.8" fill="#FFC857"/><circle cx="286" cy="68" r="2.2" fill="#FF5E7E"/>` }
];

const TERRAINS = [
  { id: 'hills',  label: '🌿 Hills',   svg: (c1, c2) => `<path d="M18 248 Q112 198 206 232 T326 248 Z" fill="${c1}" opacity="0.58"/><path d="M58 248 Q170 212 284 248 Z" fill="${c2}" opacity="0.36"/>` },
  { id: 'dunes',  label: '🏜️ Dunes',   svg: () => `<path d="M18 248 Q118 202 222 234 T326 248 Z" fill="#FFA31A" opacity="0.62"/><path d="M76 248 Q182 216 300 248 Z" fill="#E66810" opacity="0.52"/>` },
  { id: 'lava',   label: '🌋 Basalt',  svg: () => `<path d="M22 248 L88 214 L170 232 L252 212 L322 248 Z" fill="#3C1E42" opacity="0.88"/><path d="M54 242 Q170 226 286 242" fill="none" stroke="#FF6B2B" stroke-width="5" stroke-linecap="round"/>` },
  { id: 'lunar',  label: '🌑 Lunar',   svg: () => `<path d="M20 248 Q170 206 320 248 Z" fill="#6F86B8" opacity="0.72"/><ellipse cx="116" cy="236" rx="18" ry="5" fill="#3B4D7A" opacity="0.65"/><ellipse cx="228" cy="234" rx="14" ry="4" fill="#3B4D7A" opacity="0.65"/>` },
  { id: 'ocean',  label: '🌊 Waves',   svg: () => `<path d="M16 234 Q68 218 120 234 T224 234 T326 234 L326 250 L16 250 Z" fill="#1896A0" opacity="0.75"/><path d="M26 242 Q78 228 130 242 T234 242 T318 242" fill="none" stroke="#6BF0FF" stroke-width="3.5" stroke-linecap="round"/>` },
  { id: 'cyber',  label: '⚡ Cyber',   svg: (c1) => `<polygon points="24,248 76,220 264,220 316,248" fill="#13224D" opacity="0.88"/><line x1="76" y1="220" x2="264" y2="220" stroke="${c1}" stroke-width="3"/><line x1="120" y1="220" x2="96" y2="248" stroke="${c1}" stroke-width="2" opacity="0.6"/><line x1="220" y1="220" x2="244" y2="248" stroke="${c1}" stroke-width="2" opacity="0.6"/>` }
];

const BIRDS = [
  { id: 'explorer', label: '🎒 Explorer', hat: () => `<path d="M-12 -10 L12 -10 L6 -20 L-6 -20 Z" fill="#FFC857"/><rect x="-15" y="-11" width="30" height="4" rx="2" fill="#E67312"/>` },
  { id: 'astro',    label: '👩‍🚀 Astro',    hat: () => `<circle cx="0" cy="2" r="18" fill="#B8EEFF" opacity="0.28" stroke="#FFFFFF" stroke-width="2"/>` },
  { id: 'wizard',   label: '🧙 Wizard',   hat: () => `<polygon points="-14,-8 14,-8 0,-30" fill="#8B5CF6"/><circle cx="0" cy="-18" r="2.5" fill="#FFC857"/>` },
  { id: 'royal',    label: '👑 Royal',    hat: () => `<polygon points="-10,-10 -12,-22 -4,-15 0,-24 4,-15 12,-22 10,-10" fill="#FFC857"/>` },
  { id: 'cool',     label: '😎 Shades',   hat: () => `<rect x="-12" y="-3" width="12" height="6" rx="2" fill="#081428"/><rect x="1" y="-3" width="10" height="6" rx="2" fill="#081428"/><line x1="-12" y1="0" x2="11" y2="0" stroke="#4DC7EB" stroke-width="1.5"/>` },
  { id: 'none',     label: '🐦 Classic',  hat: () => '' }
];

const EXTRA_PROPS = [
  { id: 'clouds',    label: '☁️ Clouds',    svg: () => `<g opacity="0.45"><rect x="34" y="64" width="54" height="14" rx="7" fill="#D8F3FF"/><circle cx="52" cy="60" r="10" fill="#D8F3FF"/><rect x="242" y="84" width="48" height="12" rx="6" fill="#D8F3FF"/><circle cx="264" cy="80" r="9" fill="#D8F3FF"/></g>` },
  { id: 'trees',     label: '🌲 Mini Trees',svg: (c1) => `<g><rect x="74" y="210" width="6" height="22" rx="2" fill="#6D3B27"/><polygon points="77,178 60,214 94,214" fill="#00E07A"/><rect x="266" y="212" width="6" height="20" rx="2" fill="#6D3B27"/><circle cx="269" cy="202" r="14" fill="${c1}"/></g>` },
  { id: 'fireflies', label: '✨ Fireflies', svg: (c1, c2) => `<g><circle cx="64" cy="164" r="3.5" fill="${c2}" opacity="0.9"/><circle cx="106" cy="140" r="2.6" fill="#FFF7DC" opacity="0.85"/><circle cx="246" cy="152" r="3.4" fill="${c1}" opacity="0.9"/><circle cx="288" cy="176" r="2.8" fill="${c2}" opacity="0.85"/></g>` },
  { id: 'ufo',       label: '🛸 Tiny UFO',  svg: (c1) => `<g transform="translate(88,104) rotate(-8)"><ellipse cx="0" cy="0" rx="18" ry="6" fill="#A9BDE6"/><path d="M-9 -2 A9 8 0 0 1 9 -2 Z" fill="${c1}"/><polygon points="-6,6 6,6 14,32 -14,32" fill="#00F5D4" opacity="0.22"/></g>` }
];

const PALETTES = [
  { id: 'cosmic',  label: 'Cosmic Cyan',   colors: ['#4DC7EB', '#FFC857', '#FF5E7E'] },
  { id: 'solar',   label: 'Solar Coral',   colors: ['#FF6B2B', '#FFC857', '#FF4D79'] },
  { id: 'emerald', label: 'Lush Emerald',  colors: ['#00E07A', '#7CFF6B', '#4DC7EB'] },
  { id: 'violet',  label: 'Nebula Violet', colors: ['#A855F7', '#F472B6', '#38BDF8'] }
];

export function renderCustomDioramaInner(customData) {
  const landmark = LANDMARKS.find((l) => l.id === customData.landmark) || LANDMARKS[0];
  const sky = SKIES.find((s) => s.id === customData.sky) || SKIES[0];
  const terrain = TERRAINS.find((t) => t.id === customData.terrain) || TERRAINS[0];
  const bird = BIRDS.find((b) => b.id === customData.bird) || BIRDS[0];
  const props = Array.isArray(customData.props) ? customData.props : ['clouds', 'fireflies'];
  const [c1, c2, c3] = customData.palette || PALETTES[0].colors;

  const propsHTML = props
    .map((pid) => EXTRA_PROPS.find((p) => p.id === pid))
    .filter(Boolean)
    .map((p) => p.svg(c1, c2, c3))
    .join('');

  return `
    ${sky.svg(c1, c2, c3)}
    ${propsHTML}
    ${terrain.svg(c1, c2, c3)}
    ${landmark.svg(c1, c2, c3)}
    <!-- Customizable Kurzgesagt Companion Bird -->
    <g transform="translate(232, 202)">
      <ellipse cx="0" cy="16" rx="16" ry="18" fill="${c3}"/>
      <circle cx="0" cy="2" r="13" fill="${c3}"/>
      <circle cx="-4" cy="0" r="4.2" fill="#FFFFFF"/>
      <circle cx="-4" cy="0" r="2.2" fill="#081428"/>
      <polygon points="-13,3 -22,6 -13,10" fill="#FFC857"/>
      ${bird.hat()}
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
      s: data.sky,
      r: data.terrain,
      c: data.bird,
      x: data.props,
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
      facts: ['Crafted in the Kurzgesagt Custom Milestone Studio', 'Shareable via direct ?custom= timeline link'],
      scene: 'custom',
      landmark: obj.k || 'rocket',
      sky: obj.s || 'aurora',
      terrain: obj.r || 'hills',
      bird: obj.c || 'explorer',
      props: Array.isArray(obj.x) ? obj.x : ['clouds', 'fireflies'],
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
      width: min(920px, 100%);
      max-height: 92vh;
      overflow-y: auto;
      padding: 20px 24px;
      border-radius: 24px;
      background: linear-gradient(158deg, #161042 0%, #0b1634 60%, #071024 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.2), 0 28px 70px rgba(0, 0, 0, 0.65);
    }
    .kz-custom-grid {
      display: grid;
      grid-template-columns: 1fr 300px;
      gap: 18px;
      margin-top: 12px;
    }
    @media (max-width: 780px) {
      .kz-custom-grid { grid-template-columns: 1fr; }
    }
    .kz-custom-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-bottom: 10px;
    }
    .kz-custom-field label {
      font-size: 0.74rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #7dd3fc;
    }
    .kz-custom-field input,
    .kz-custom-field textarea {
      border: 1px solid rgba(160, 195, 255, 0.2);
      border-radius: 10px;
      padding: 8px 12px;
      background: rgba(6, 12, 32, 0.78);
      color: #fff7dc;
      font-family: inherit;
      font-size: 0.88rem;
    }
    .kz-custom-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .kz-custom-chip {
      border: 0;
      cursor: pointer;
      padding: 5px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      color: #e4eeff;
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 0.76rem;
      font-weight: 600;
      transition: transform 0.14s ease, background 0.14s ease;
    }
    .kz-custom-chip:hover { background: rgba(255, 255, 255, 0.16); }
    .kz-custom-chip.is-active {
      background: #ffc857;
      color: #160c36;
    }
    .kz-custom-preview {
      border-radius: 18px;
      padding: 14px;
      background: linear-gradient(180deg, #16184e 0%, #0a1432 100%);
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.16);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .kz-custom-preview svg {
      width: 100%;
      max-width: 276px;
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
    sky: 'aurora',
    terrain: 'hills',
    bird: 'astro',
    props: ['clouds', 'fireflies', 'trees'],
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
            <h2 class="kz-pass-title">✨ Custom Kurzgesagt Diorama Studio</h2>
            <p class="kz-pass-sub">Pick a landmark, sky, terrain, bird costume &amp; props—then add it live to the timeline!</p>
          </div>
          <div class="kz-pass-actions">
            <button type="button" class="kz-pass-btn" id="kz-cust-rand">🎲 Randomize</button>
            <button type="button" class="kz-pass-btn is-close" id="kz-cust-close">Close</button>
          </div>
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
              <label>Landmark</label>
              <div class="kz-custom-chips">
                ${LANDMARKS.map((l) => `<button type="button" class="kz-custom-chip ${state.landmark === l.id ? 'is-active' : ''}" data-cust-land="${l.id}">${l.label}</button>`).join('')}
              </div>
            </div>
            <div class="kz-custom-field">
              <label>Sky Backdrop</label>
              <div class="kz-custom-chips">
                ${SKIES.map((s) => `<button type="button" class="kz-custom-chip ${state.sky === s.id ? 'is-active' : ''}" data-cust-sky="${s.id}">${s.label}</button>`).join('')}
              </div>
            </div>
            <div class="kz-custom-field">
              <label>Terrain Ground</label>
              <div class="kz-custom-chips">
                ${TERRAINS.map((t) => `<button type="button" class="kz-custom-chip ${state.terrain === t.id ? 'is-active' : ''}" data-cust-ter="${t.id}">${t.label}</button>`).join('')}
              </div>
            </div>
            <div class="kz-custom-field">
              <label>Companion Bird &amp; Extra Props</label>
              <div class="kz-custom-chips" style="margin-bottom:6px">
                ${BIRDS.map((b) => `<button type="button" class="kz-custom-chip ${state.bird === b.id ? 'is-active' : ''}" data-cust-bird="${b.id}">${b.label}</button>`).join('')}
              </div>
              <div class="kz-custom-chips">
                ${EXTRA_PROPS.map((p) => `<button type="button" class="kz-custom-chip ${state.props.includes(p.id) ? 'is-active' : ''}" data-cust-prop="${p.id}">${p.label}</button>`).join('')}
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
              ${renderCustomDioramaInner({ ...state, palette: pal.colors })}
            </svg>
            <strong style="font-family:Fredoka,sans-serif;color:#fff7dc;text-align:center;font-size:1.02rem">${state.title || 'Untitled'}</strong>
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

    const bindChip = (attr, key) => {
      modal.querySelectorAll(`[${attr}]`).forEach((b) => {
        b.addEventListener('click', () => {
          state[key] = b.getAttribute(attr);
          if (audio?.playClick) audio.playClick();
          render();
        });
      });
    };
    bindChip('data-cust-land', 'landmark');
    bindChip('data-cust-sky', 'sky');
    bindChip('data-cust-ter', 'terrain');
    bindChip('data-cust-bird', 'bird');
    bindChip('data-cust-pal', 'paletteId');

    modal.querySelectorAll('[data-cust-prop]').forEach((b) => {
      b.addEventListener('click', () => {
        const pid = b.getAttribute('data-cust-prop');
        state.props = state.props.includes(pid)
          ? state.props.filter((x) => x !== pid)
          : [...state.props, pid];
        if (audio?.playClick) audio.playClick();
        render();
      });
    });

    modal.querySelector('#kz-cust-rand').addEventListener('click', () => {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)].id;
      state.landmark = pick(LANDMARKS);
      state.sky = pick(SKIES);
      state.terrain = pick(TERRAINS);
      state.bird = pick(BIRDS);
      state.paletteId = pick(PALETTES);
      state.props = EXTRA_PROPS.filter(() => Math.random() > 0.4).map((p) => p.id);
      if (audio?.playClick) audio.playClick();
      render();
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
