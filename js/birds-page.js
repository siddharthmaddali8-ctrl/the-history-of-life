import { BIRD_CATALOG } from './data/bird-catalog.js?v=8';
import { BIRD_SPECIES, renderBirdSpecies } from './scenes/birds.js?v=21';
import { createCosmicEffects } from './effects.js?v=22';
import { createBirdAI } from './bird-ai.js?v=23';
import { createKurzgesagtAudio } from './audio.js?v=1';

const els = {
  fxCanvas: document.getElementById('cosmic-fx-canvas'),
  searchInput: document.getElementById('bird-search-input'),
  speciesPills: document.getElementById('bird-species-pills'),
  grid: document.getElementById('birds-grid'),
  countVisible: document.getElementById('bird-count-visible'),
  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  openStudioBtn: document.getElementById('open-studio-btn'),
  modal: document.getElementById('bird-modal'),
  modalClose: document.getElementById('bird-modal-close'),
  modalStage: document.getElementById('bird-modal-stage'),
  modalBadges: document.getElementById('bird-modal-badges'),
  modalName: document.getElementById('bird-modal-name'),
  modalRole: document.getElementById('bird-modal-role'),
  modalDesc: document.getElementById('bird-modal-desc'),
  modalFact: document.getElementById('bird-modal-fact'),
  modalPersonality: document.getElementById('bird-modal-personality'),
  modalMilestone: document.getElementById('bird-modal-milestone'),
  modalChirp: document.getElementById('bird-modal-chirp'),
  modalVisit: document.getElementById('bird-modal-visit'),
  studioModal: document.getElementById('studio-modal'),
  studioClose: document.getElementById('studio-modal-close'),
  studioPreviewStage: document.getElementById('studio-preview-stage'),
  studioPreviewBird: document.getElementById('studio-preview-bird'),
  studioBgPills: document.getElementById('studio-bg-pills'),
  studioChirpBtn: document.getElementById('studio-chirp-btn'),
  studioRandomBtn: document.getElementById('studio-random-btn'),
  studioBirdName: document.getElementById('studio-bird-name'),
  studioDownloadBtn: document.getElementById('studio-download-btn'),
  studioSpeciesGrid: document.getElementById('studio-species-grid'),
  studioPalettes: document.getElementById('studio-palettes'),
  studioColorBody: document.getElementById('studio-color-body'),
  studioColorWing: document.getElementById('studio-color-wing'),
  studioColorBeak: document.getElementById('studio-color-beak'),
  studioPropsGrid: document.getElementById('studio-props-grid'),
  studioPropActive: document.getElementById('studio-prop-active')
};

const state = {
  species: 'all',
  query: '',
  activeModalBird: null
};

const studioState = {
  species: 'pigeon',
  bodyColor: '#00A884',
  wingColor: '#00E6B8',
  beakColor: '#FFB800',
  prop: 'astronaut',
  bgTheme: 'space',
  name: ''
};

createCosmicEffects(els.fxCanvas);
const birdAI = createBirdAI(null, { modalFollowCursor: true });
const kzAudio = createKurzgesagtAudio();

// ---------------------------------------------------------------------------
// Kurzgesagt Soundscape & Species-Tailored Web Audio Bird Chirps
// ---------------------------------------------------------------------------
let chirpCtx = null;
let lastChirpMs = 0;

function getChirpContext() {
  if (!chirpCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    chirpCtx = new AudioCtx();
  }
  if (chirpCtx.state === 'suspended') {
    chirpCtx.resume().catch(() => {});
  }
  return chirpCtx;
}

const SPECIES_CHIRPS = {
  chick:    [{ f1: 1580, f2: 2240, d: 0.08, t: 'sine' }, { f1: 1720, f2: 2480, d: 0.09, t: 'sine', delay: 0.09 }],
  pigeon:   [{ f1: 540,  f2: 680,  d: 0.14, t: 'sine' }, { f1: 620,  f2: 490,  d: 0.18, t: 'sine', delay: 0.14 }],
  parrot:   [{ f1: 980,  f2: 1620, d: 0.11, t: 'triangle' }, { f1: 1420, f2: 1120, d: 0.12, t: 'triangle', delay: 0.11 }],
  spiky:    [{ f1: 1280, f2: 1860, d: 0.09, t: 'triangle' }, { f1: 1560, f2: 2040, d: 0.1, t: 'sine', delay: 0.09 }],
  hoopoe:   [{ f1: 720,  f2: 920,  d: 0.1,  t: 'sine' }, { f1: 720,  f2: 960,  d: 0.1, t: 'sine', delay: 0.11 }, { f1: 760, f2: 1020, d: 0.11, t: 'sine', delay: 0.22 }],
  peacock:  [{ f1: 880,  f2: 1380, d: 0.15, t: 'triangle' }, { f1: 1180, f2: 1640, d: 0.16, t: 'sine', delay: 0.13 }],
  crane:    [{ f1: 660,  f2: 990,  d: 0.18, t: 'sine' }, { f1: 880,  f2: 1120, d: 0.16, t: 'sine', delay: 0.16 }],
  fantail:  [{ f1: 1120, f2: 1680, d: 0.1,  t: 'sine' }, { f1: 1340, f2: 1890, d: 0.12, t: 'triangle', delay: 0.1 }],
  cardinal: [{ f1: 1480, f2: 960,  d: 0.12, t: 'sine' }, { f1: 1640, f2: 1180, d: 0.13, t: 'sine', delay: 0.12 }],
  flapping: [{ f1: 1320, f2: 1960, d: 0.08, t: 'triangle' }, { f1: 1580, f2: 2180, d: 0.09, t: 'triangle', delay: 0.08 }, { f1: 1840, f2: 2420, d: 0.1, t: 'sine', delay: 0.17 }],
  noble:    [{ f1: 780,  f2: 1170, d: 0.14, t: 'triangle' }, { f1: 980,  f2: 1318, d: 0.16, t: 'sine', delay: 0.13 }],
  owl:      [{ f1: 360,  f2: 310,  d: 0.22, t: 'sine' }, { f1: 390,  f2: 290,  d: 0.28, t: 'sine', delay: 0.24 }]
};

function playBirdChirp(species, { force = false } = {}) {
  if (!force && !kzAudio.isEnabled()) return;
  const nowMs = performance.now();
  if (!force && nowMs - lastChirpMs < 140) return;
  lastChirpMs = nowMs;

  const ctx = getChirpContext();
  if (!ctx) return;
  const notes = SPECIES_CHIRPS[species] || SPECIES_CHIRPS.pigeon;
  const baseTime = ctx.currentTime;

  notes.forEach((n) => {
    const start = baseTime + (n.delay || 0);
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = n.t || 'sine';
    osc.frequency.setValueAtTime(n.f1, start);
    osc.frequency.exponentialRampToValueAtTime(n.f2, start + n.d);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(force ? 0.12 : 0.065, start + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, start + n.d);

    osc.connect(env);
    env.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + n.d + 0.03);
  });
}

function bindSoundControls() {
  const syncSoundUI = () => {
    if (!els.soundToggleBtn) return;
    const on = kzAudio.isEnabled();
    els.soundToggleBtn.setAttribute('aria-pressed', String(on));
    els.soundToggleBtn.classList.toggle('is-on', on);
    els.soundToggleBtn.innerHTML = on ? '&#128266; Sound' : '&#128263; Sound';
  };
  syncSoundUI();

  if (els.soundToggleBtn) {
    els.soundToggleBtn.addEventListener('click', () => {
      kzAudio.toggle();
      syncSoundUI();
    });
  }
  window.addEventListener('pointerdown', () => kzAudio.unlockIfEnabled(), { once: true });
}

// ---------------------------------------------------------------------------
// 60fps 3D Perspective Tilt & Specular Light Tracking (matching index.html)
// ---------------------------------------------------------------------------
function bind3DBirdTilt() {
  const prefersReduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeCard = null;

  function resetTarget(el) {
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tx', '0px');
    el.style.setProperty('--ty', '0px');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '30%');
    el.classList.remove('is-tilting');
  }

  function applyTilt(el, clientX, clientY, maxDeg = 8.5) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;
    el.style.setProperty('--rx', `${(-ny * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(nx * maxDeg).toFixed(2)}deg`);
    el.style.setProperty('--tx', `${(nx * 10).toFixed(2)}px`);
    el.style.setProperty('--ty', `${(ny * 7).toFixed(2)}px`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.classList.add('is-tilting');
  }

  if (els.grid) {
    els.grid.addEventListener('pointermove', (e) => {
      if (prefersReduced()) {
        if (activeCard) {
          resetTarget(activeCard);
          activeCard = null;
        }
        return;
      }
      const card = e.target.closest('.bird-card');
      if (card !== activeCard) {
        resetTarget(activeCard);
        activeCard = card;
        if (card) {
          const bird = BIRD_CATALOG.find((b) => b.id === card.dataset.birdId);
          if (bird) playBirdChirp(bird.species);
        }
      }
      if (card) applyTilt(card, e.clientX, e.clientY, 8.5);
    }, { passive: true });

    els.grid.addEventListener('pointerleave', () => {
      resetTarget(activeCard);
      activeCard = null;
    });
  }

  [els.modalStage, els.studioPreviewStage].forEach((stage) => {
    if (!stage) return;
    stage.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      applyTilt(stage, e.clientX, e.clientY, 7.0);
    }, { passive: true });
    stage.addEventListener('pointerleave', () => {
      resetTarget(stage);
    });
  });
}

// ---------------------------------------------------------------------------
// Bird Collection Grid & Detail Modal
// ---------------------------------------------------------------------------
function renderPortraitSVG(bird, scale = 2.15) {
  const [c1, c2, c3] = bird.colors;
  const inner = renderBirdSpecies(bird.species, c1, c2, c3, bird.prop);
  const mode = 'perch';
  return `
    <svg class="bird-portrait-svg" viewBox="-64 -62 128 106" aria-hidden="true">
      <g transform="translate(0, 10) scale(${scale})">
        <ellipse class="kz-bird-shadow" cx="0" cy="24" rx="13" ry="3.2" fill="#050B18" opacity="0.32"/>
        <g class="kz-bird-actor" data-bird-mode="${mode}" data-bird-dir="1" data-bird-seed="${bird.eventId}" transform="scale(1, 1)">
          ${inner}
        </g>
      </g>
    </svg>
  `;
}

function renderSpeciesPills() {
  const options = ['all', ...BIRD_SPECIES];
  els.speciesPills.innerHTML = options
    .map((sp) => {
      const label = sp === 'all' ? 'All 12 Species' : sp.charAt(0).toUpperCase() + sp.slice(1);
      const active = state.species === sp ? ' active' : '';
      return `<button type="button" class="era-pill${active}" data-species="${sp}">${label}</button>`;
    })
    .join('');

  els.speciesPills.querySelectorAll('.era-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.species = btn.dataset.species;
      kzAudio.playClick();
      renderSpeciesPills();
      renderGrid();
    });
  });
}

function getFilteredBirds() {
  const q = state.query.trim().toLowerCase();
  return BIRD_CATALOG.filter((b) => {
    if (state.species !== 'all' && b.species !== state.species) return false;
    if (!q) return true;
    const hay = `${b.name} ${b.title} ${b.species} ${b.prop} ${b.era} ${b.milestone} ${b.description} ${b.personality}`.toLowerCase();
    return hay.includes(q);
  });
}

function openBirdModal(bird) {
  state.activeModalBird = bird;
  els.modalStage.innerHTML = renderPortraitSVG(bird, 2.55);
  els.modalBadges.innerHTML = `
    <span class="bird-badge-pill">${bird.species}</span>
    <span class="bird-badge-pill">${bird.era}</span>
  `;
  els.modalName.textContent = bird.name;
  els.modalRole.textContent = bird.title;
  els.modalDesc.textContent = bird.description;
  els.modalFact.textContent = bird.funFact;
  els.modalPersonality.textContent = bird.personality;
  els.modalMilestone.textContent = bird.milestone;
  els.modalVisit.href = `./index.html?event=${bird.eventId}`;

  els.modal.hidden = false;
  els.modal.classList.add('open');
  els.modal.setAttribute('aria-hidden', 'false');
  kzAudio.playModalOpen();
  playBirdChirp(bird.species);
  birdAI.refreshModal(els.modalStage);
}

function closeBirdModal() {
  if (!els.modal.hidden) kzAudio.playModalClose();
  state.activeModalBird = null;
  els.modal.classList.remove('open');
  els.modal.hidden = true;
  els.modal.setAttribute('aria-hidden', 'true');
  birdAI.refreshModal(null);
}

function renderGrid() {
  const list = getFilteredBirds();
  els.countVisible.textContent = String(list.length);

  if (!list.length) {
    els.grid.innerHTML = `<div class="birds-empty">No birds match "${state.query}". Try searching "Pharaoh", "Pilot", "Soldier", or "Owl"!</div>`;
    birdAI.refresh(els.grid);
    return;
  }

  els.grid.innerHTML = list
    .map((bird, idx) => {
      const [c1, c2] = bird.colors;
      const tilt = ((idx % 5) - 2) * 0.45;
      const num = `#${String(idx + 1).padStart(2, '0')}`;
      return `
        <article
          class="bird-card"
          tabindex="0"
          role="button"
          data-bird-id="${bird.id}"
          style="--bird-c1:${c1};--bird-c2:${c2};--card-tilt:${tilt.toFixed(2)}deg"
          aria-label="${bird.name}, ${bird.title}. Click for field notes."
        >
          <div class="bird-card-stage">
            <span class="bird-card-num">${num}</span>
            <span class="bird-card-species">${bird.species}</span>
            ${renderPortraitSVG(bird, 1.95)}
          </div>
          <div class="bird-card-body">
            <h2 class="bird-card-name">${bird.name}</h2>
            <p class="bird-card-role">${bird.title}</p>
            <p class="bird-card-desc">${bird.description}</p>
            <div class="bird-card-footer">
              <span class="bird-card-era">${bird.era}</span>
              <span class="bird-card-cta">Field Note &rarr;</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  els.grid.querySelectorAll('.bird-card').forEach((card) => {
    const bird = BIRD_CATALOG.find((b) => b.id === card.dataset.birdId);
    if (!bird) return;
    card.addEventListener('click', () => openBirdModal(bird));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openBirdModal(bird);
      }
    });
  });

  birdAI.refresh(els.grid);
}

// ---------------------------------------------------------------------------
// "Build Your Own Kurzgesagt Bird" Avatar Studio
// ---------------------------------------------------------------------------
const STUDIO_PALETTES = [
  { name: 'Cosmic Teal',   body: '#00A884', wing: '#00E6B8', beak: '#FFB800' },
  { name: 'Solar Flare',   body: '#FF6B2B', wing: '#FFE066', beak: '#FF4D79' },
  { name: 'Nebula Berry',  body: '#9B5CFF', wing: '#FF4D79', beak: '#FFE066' },
  { name: 'Emerald Sky',   body: '#00C875', wing: '#6BF0FF', beak: '#FFB800' },
  { name: 'Royal Gold',    body: '#3A86FF', wing: '#FFB800', beak: '#FF8C42' },
  { name: 'Crimson Dusk',  body: '#D90429', wing: '#FF758F', beak: '#FFE066' }
];

const STUDIO_BACKGROUNDS = [
  { id: 'space',       label: 'Space' },
  { id: 'sunset',      label: 'Sunset' },
  { id: 'jungle',      label: 'Jungle' },
  { id: 'gold',        label: 'Solar' },
  { id: 'transparent', label: 'Clear PNG' }
];

const STUDIO_PROPS = [
  { id: 'none',      label: 'None' },
  { id: 'crown',     label: 'Crown' },
  { id: 'astronaut', label: 'Astronaut' },
  { id: 'pharaoh',   label: 'Pharaoh' },
  { id: 'laurel',    label: 'Laurel' },
  { id: 'helmet',    label: 'Spartan' },
  { id: 'soldier',   label: 'WWI Soldier' },
  { id: 'pilot',     label: 'WWII Pilot' },
  { id: 'torch',     label: 'Torch' },
  { id: 'spear',     label: 'Spear' },
  { id: 'axe',       label: 'Stone Axe' },
  { id: 'paintbrush',label: 'Artist' },
  { id: 'farmer',    label: 'Farmer' },
  { id: 'pottery',   label: 'Potter' },
  { id: 'hammer',    label: 'Blacksmith' },
  { id: 'builder',   label: 'Builder' },
  { id: 'scroll',    label: 'Scroll' },
  { id: 'tablet',    label: 'Clay Tablet' },
  { id: 'scales',    label: 'Scales' },
  { id: 'captain',   label: 'Captain' },
  { id: 'compass',   label: 'Compass' },
  { id: 'sword',     label: 'Knight' },
  { id: 'lyre',      label: 'Lyre' },
  { id: 'book',      label: 'Scholar' },
  { id: 'telescope', label: 'Telescope' },
  { id: 'flask',     label: 'Alchemist' },
  { id: 'doctor',    label: 'Medic' },
  { id: 'wrench',    label: 'Engineer' },
  { id: 'bulb',      label: 'Inventor' },
  { id: 'glasses',   label: 'Glasses' },
  { id: 'laptop',    label: 'Coder' },
  { id: 'phone',     label: 'Smartphone' },
  { id: 'vr',        label: 'VR Visor' },
  { id: 'dna-wand',  label: 'DNA Wand' },
  { id: 'atom-orb',  label: 'Atom Orb' },
  { id: 'flag',      label: 'Moon Flag' },
  { id: 'backpack',  label: 'Explorer' },
  { id: 'mug',       label: 'Coffee Mug' },
  { id: 'cowboy',    label: 'Cowboy' }
];

// Exact signature hex tokens per species from js/scenes/birds.js so user color choices apply cleanly to all 12 species
const SPECIES_COLOR_MAP = {
  pigeon:   { body: ['#00A884'], bodyShade: ['#006E58', '#006652', '#004D3D'], bodyHi: ['#72EFDD'], wing: ['#00E6B8'], wingShade: ['#008F72'], wingHi: ['#B8FFF2'], beak: ['#FFB800'], beakShade: ['#D97706'] },
  parrot:   { body: ['#00E5B8'], bodyShade: ['#009E7E'], bodyHi: ['#A6FFF0'], wing: ['#FFE066', '#FFB800'], wingShade: ['#E09F00', '#FF9F1C', '#E07A00'], wingHi: ['#FFF8D6'], beak: ['#FFB800'], beakShade: ['#FF6B2B'] },
  spiky:    { body: ['#FFC800'], bodyShade: ['#E88D00'], bodyHi: ['#FFF3B0'], wing: ['#0096C7', '#00B4D8', '#48CAE4'], wingShade: ['#005F8A'], wingHi: ['#90E0EF'], beak: ['#FF8C42'], beakShade: ['#D95D18'] },
  hoopoe:   { body: ['#FF4D6D'], bodyShade: ['#A4133C', '#800F2F'], bodyHi: ['#FF99AC'], wing: ['#C9184A'], wingShade: ['#800F2F'], wingHi: ['#FF758F'], beak: ['#FFB800'], beakShade: ['#D97706'] },
  peacock:  { body: ['#3A86FF'], bodyShade: ['#1B4DB8', '#185ADB', '#0E388F'], bodyHi: ['#7CFF6B'], wing: ['#7CFF6B', '#00E07A'], wingShade: ['#00A859'], wingHi: ['#D9FFD1'], beak: ['#FFB800', '#FF9F1C'], beakShade: ['#D97706'] },
  crane:    { body: ['#FF3D5A'], bodyShade: ['#B5173B'], bodyHi: ['#FF8C42'], wing: ['#FFB800'], wingShade: ['#D97706'], wingHi: ['#FFF3B0'], beak: ['#FFE066', '#FFB800'], beakShade: ['#E09F00'] },
  chick:    { body: ['#FFC800'], bodyShade: ['#E88D00'], bodyHi: ['#FFF3B0'], wing: ['#FF6B2B'], wingShade: ['#C94414'], wingHi: ['#FFB88C'], beak: ['#FF6B2B'], beakShade: ['#C94414'] },
  fantail:  { body: ['#00C875'], bodyShade: ['#00854E'], bodyHi: ['#C4FFFF'], wing: ['#00F5D4', '#FF4D79', '#FF6B9D'], wingShade: ['#00A896'], wingHi: ['#C4FFFF', '#FF85A1'], beak: ['#FFB800'], beakShade: ['#D97706'] },
  cardinal: { body: ['#D90429'], bodyShade: ['#8D021B'], bodyHi: ['#FF758F'], wing: ['#FF5D8F', '#FF4D79'], wingShade: ['#C9184A'], wingHi: ['#FFB3C6'], beak: ['#FF8C42', '#FFB800'], beakShade: ['#D95D18'] },
  flapping: { body: ['#FFC800'], bodyShade: ['#E88D00'], bodyHi: ['#FFF3B0'], wing: ['#00E5B8', '#72EFDD'], wingShade: ['#009E7E', '#00B4A0'], wingHi: ['#FF8C42'], beak: ['#FF6B2B'], beakShade: ['#C94414'] },
  noble:    { body: ['#1B2A4A'], bodyShade: ['#0D1629'], bodyHi: ['#7A99D6'], wing: ['#2E4370', '#FF4D79'], wingShade: ['#121E38'], wingHi: ['#7A99D6'], beak: ['#FF4D79', '#FF6B2B'], beakShade: ['#C9184A'] },
  owl:      { body: ['#4361EE'], bodyShade: ['#1B2A7A', '#3A0CA3'], bodyHi: ['#E63946'], wing: ['#FF4D79'], wingShade: ['#800F2F'], wingHi: ['#FFB3C6'], beak: ['#FFB800', '#FF8C42'], beakShade: ['#D97706'] }
};

function adjustHex(hex, amount) {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 0xff) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
}

function buildCustomBirdInner(cfg) {
  const baseBodyOnly = renderBirdSpecies(cfg.species, cfg.bodyColor, cfg.wingColor, cfg.beakColor, 'none');
  const fullWithProp = renderBirdSpecies(cfg.species, cfg.bodyColor, cfg.wingColor, cfg.beakColor, cfg.prop);

  // Extract the trailing prop markup so historical prop colors remain authentic
  const propMarkup = cfg.prop !== 'none' && fullWithProp.length > baseBodyOnly.length
    ? fullWithProp.slice(baseBodyOnly.length)
    : '';

  const tokens = SPECIES_COLOR_MAP[cfg.species];
  let remappedBody = baseBodyOnly;

  if (tokens) {
    const replacements = new Map();
    const bodyShade = adjustHex(cfg.bodyColor, -48);
    const bodyHi = adjustHex(cfg.bodyColor, 58);
    const wingShade = adjustHex(cfg.wingColor, -46);
    const wingHi = adjustHex(cfg.wingColor, 62);
    const beakShade = adjustHex(cfg.beakColor, -42);

    tokens.body.forEach((c) => replacements.set(c.toUpperCase(), cfg.bodyColor));
    tokens.bodyShade.forEach((c) => replacements.set(c.toUpperCase(), bodyShade));
    tokens.bodyHi.forEach((c) => replacements.set(c.toUpperCase(), bodyHi));
    tokens.wing.forEach((c) => replacements.set(c.toUpperCase(), cfg.wingColor));
    tokens.wingShade.forEach((c) => replacements.set(c.toUpperCase(), wingShade));
    tokens.wingHi.forEach((c) => replacements.set(c.toUpperCase(), wingHi));
    tokens.beak.forEach((c) => replacements.set(c.toUpperCase(), cfg.beakColor));
    tokens.beakShade.forEach((c) => replacements.set(c.toUpperCase(), beakShade));

    remappedBody = baseBodyOnly.replace(/#[0-9a-fA-F]{6}\b/g, (match) => {
      return replacements.get(match.toUpperCase()) || match;
    });
  }

  return remappedBody + propMarkup;
}

function renderCustomBirdSVG(cfg, scale = 2.65) {
  const inner = buildCustomBirdInner(cfg);
  const mode = 'perch';
  return `
    <svg class="bird-portrait-svg" viewBox="-64 -62 128 106" aria-hidden="true">
      <g transform="translate(0, 10) scale(${scale})">
        <ellipse class="kz-bird-shadow" cx="0" cy="24" rx="13" ry="3.2" fill="#050B18" opacity="0.32"/>
        <g class="kz-bird-actor" data-bird-mode="${mode}" data-bird-dir="1" data-bird-seed="studio" transform="scale(1, 1)">
          ${inner}
        </g>
      </g>
    </svg>
  `;
}

function renderStudioControls() {
  // Background pills
  els.studioBgPills.innerHTML = STUDIO_BACKGROUNDS.map((bg) => `
    <button type="button" class="studio-bg-pill${studioState.bgTheme === bg.id ? ' active' : ''}" data-bg="${bg.id}">
      ${bg.label}
    </button>
  `).join('');

  els.studioBgPills.querySelectorAll('.studio-bg-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.bgTheme = btn.dataset.bg;
      els.studioPreviewStage.dataset.bg = studioState.bgTheme;
      kzAudio.playClick();
      renderStudioControls();
    });
  });

  // Species grid
  els.studioSpeciesGrid.innerHTML = BIRD_SPECIES.map((sp) => `
    <button type="button" class="studio-choice-btn${studioState.species === sp ? ' active' : ''}" data-species="${sp}">
      ${sp}
    </button>
  `).join('');

  els.studioSpeciesGrid.querySelectorAll('.studio-choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.species = btn.dataset.species;
      kzAudio.playClick();
      playBirdChirp(studioState.species);
      renderStudioControls();
      renderStudioPreview();
    });
  });

  // Color palettes
  els.studioPalettes.innerHTML = STUDIO_PALETTES.map((p, idx) => `
    <button type="button" class="studio-palette-btn" data-palette-idx="${idx}">
      <span class="palette-dots">
        <i style="background:${p.body}"></i>
        <i style="background:${p.wing}"></i>
        <i style="background:${p.beak}"></i>
      </span>
      <span>${p.name}</span>
    </button>
  `).join('');

  els.studioPalettes.querySelectorAll('.studio-palette-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = STUDIO_PALETTES[Number(btn.dataset.paletteIdx)];
      if (!p) return;
      studioState.bodyColor = p.body;
      studioState.wingColor = p.wing;
      studioState.beakColor = p.beak;
      els.studioColorBody.value = p.body;
      els.studioColorWing.value = p.wing;
      els.studioColorBeak.value = p.beak;
      kzAudio.playClick();
      renderStudioPreview();
    });
  });

  // Props grid
  els.studioPropsGrid.innerHTML = STUDIO_PROPS.map((pr) => `
    <button type="button" class="studio-choice-btn${studioState.prop === pr.id ? ' active' : ''}" data-prop="${pr.id}">
      ${pr.label}
    </button>
  `).join('');

  const activePropObj = STUDIO_PROPS.find((p) => p.id === studioState.prop);
  els.studioPropActive.textContent = activePropObj ? activePropObj.label : 'None';

  els.studioPropsGrid.querySelectorAll('.studio-choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      studioState.prop = btn.dataset.prop;
      kzAudio.playClick();
      renderStudioControls();
      renderStudioPreview();
    });
  });
}

function renderStudioPreview() {
  els.studioPreviewStage.dataset.bg = studioState.bgTheme;
  els.studioPreviewBird.innerHTML = renderCustomBirdSVG(studioState, 2.75);
  birdAI.refreshModal(els.studioPreviewBird);
}

function openStudioModal() {
  els.studioColorBody.value = studioState.bodyColor;
  els.studioColorWing.value = studioState.wingColor;
  els.studioColorBeak.value = studioState.beakColor;
  renderStudioControls();
  renderStudioPreview();

  els.studioModal.hidden = false;
  els.studioModal.classList.add('open');
  els.studioModal.setAttribute('aria-hidden', 'false');
  kzAudio.playModalOpen();
}

function closeStudioModal() {
  if (!els.studioModal.hidden) kzAudio.playModalClose();
  els.studioModal.classList.remove('open');
  els.studioModal.hidden = true;
  els.studioModal.setAttribute('aria-hidden', 'true');
  birdAI.refreshModal(null);
}

function randomizeStudioBird() {
  studioState.species = BIRD_SPECIES[Math.floor(Math.random() * BIRD_SPECIES.length)];
  const pal = STUDIO_PALETTES[Math.floor(Math.random() * STUDIO_PALETTES.length)];
  studioState.bodyColor = pal.body;
  studioState.wingColor = pal.wing;
  studioState.beakColor = pal.beak;
  const nonEmptyProps = STUDIO_PROPS.filter((p) => p.id !== 'none');
  studioState.prop = nonEmptyProps[Math.floor(Math.random() * nonEmptyProps.length)].id;
  els.studioColorBody.value = studioState.bodyColor;
  els.studioColorWing.value = studioState.wingColor;
  els.studioColorBeak.value = studioState.beakColor;

  playBirdChirp(studioState.species, { force: true });
  renderStudioControls();
  renderStudioPreview();
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function downloadStudioPNG() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Background theme
  if (studioState.bgTheme !== 'transparent') {
    const bgGrads = {
      space:  ['#1B3B7A', '#071126'],
      sunset: ['#FF6B2B', '#9B5CFF', '#181B4B'],
      jungle: ['#00A884', '#0E4D64', '#071929'],
      gold:   ['#FFB800', '#FF4D79', '#2B1042']
    };
    const stops = bgGrads[studioState.bgTheme] || bgGrads.space;
    const grad = ctx.createLinearGradient(0, 0, size, size);
    stops.forEach((col, i) => grad.addColorStop(i / (stops.length - 1), col));

    drawRoundedRectPath(ctx, 24, 24, size - 48, size - 48, 160);
    ctx.fillStyle = grad;
    ctx.fill();

    // Top-left sunlit volumetric glow
    const sun = ctx.createRadialGradient(size * 0.28, size * 0.22, 20, size * 0.28, size * 0.22, size * 0.6);
    sun.addColorStop(0, 'rgba(255, 247, 220, 0.24)');
    sun.addColorStop(1, 'rgba(255, 247, 220, 0)');
    ctx.fillStyle = sun;
    ctx.fill();

    // Subtle Kurzgesagt starlight dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    const stars = [
      [190, 210, 4], [810, 180, 5], [760, 320, 3], [240, 740, 3.5],
      [830, 760, 4.5], [160, 480, 2.5], [870, 510, 3]
    ];
    stars.forEach(([sx, sy, sr]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    });

    // Rim highlight
    ctx.strokeStyle = 'rgba(255, 247, 220, 0.28)';
    ctx.lineWidth = 6;
    ctx.stroke();
  }

  // 2. Clean standalone SVG string for crisp rasterization
  const inner = buildCustomBirdInner(studioState);
  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" width="840" height="840" viewBox="-52 -56 104 94">
      <g transform="translate(0, 8) scale(2.35)">
        <ellipse cx="0" cy="24" rx="13" ry="3.2" fill="#050B18" opacity="0.32"/>
        ${inner}
      </g>
    </svg>
  `.trim();

  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });

    ctx.drawImage(img, 92, 68, 840, 840);

    // Optional bird name pill at bottom
    const customName = studioState.name.trim();
    if (customName) {
      ctx.font = '700 42px Fredoka, Nunito, sans-serif';
      const textWidth = ctx.measureText(customName).width;
      const pillW = Math.min(size - 140, textWidth + 72);
      const pillX = (size - pillW) / 2;
      const pillY = size - 118;

      drawRoundedRectPath(ctx, pillX, pillY, pillW, 66, 33);
      ctx.fillStyle = 'rgba(7, 16, 33, 0.78)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 245, 212, 0.55)';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(customName, size / 2, pillY + 34, pillW - 36);
    }

    const slug = (customName || studioState.species)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `kurzgesagt-bird-${slug || 'avatar'}.png`;
    link.href = pngUrl;
    document.body.appendChild(link);
    link.click();
    link.remove();

    kzAudio.playEggFound();
    playBirdChirp(studioState.species, { force: true });
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ---------------------------------------------------------------------------
// Event Wiring & Boot
// ---------------------------------------------------------------------------
els.searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderGrid();
});

els.modalClose.addEventListener('click', closeBirdModal);
els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) closeBirdModal();
});

if (els.modalChirp) {
  els.modalChirp.addEventListener('click', () => {
    if (state.activeModalBird) {
      playBirdChirp(state.activeModalBird.species, { force: true });
    }
  });
}

if (els.openStudioBtn) {
  els.openStudioBtn.addEventListener('click', openStudioModal);
}
if (els.studioClose) {
  els.studioClose.addEventListener('click', closeStudioModal);
}
if (els.studioModal) {
  els.studioModal.addEventListener('click', (e) => {
    if (e.target === els.studioModal) closeStudioModal();
  });
}
if (els.studioChirpBtn) {
  els.studioChirpBtn.addEventListener('click', () => {
    playBirdChirp(studioState.species, { force: true });
  });
}
if (els.studioRandomBtn) {
  els.studioRandomBtn.addEventListener('click', randomizeStudioBird);
}
if (els.studioColorBody) {
  els.studioColorBody.addEventListener('input', (e) => {
    studioState.bodyColor = e.target.value;
    renderStudioPreview();
  });
}
if (els.studioColorWing) {
  els.studioColorWing.addEventListener('input', (e) => {
    studioState.wingColor = e.target.value;
    renderStudioPreview();
  });
}
if (els.studioColorBeak) {
  els.studioColorBeak.addEventListener('input', (e) => {
    studioState.beakColor = e.target.value;
    renderStudioPreview();
  });
}
if (els.studioBirdName) {
  els.studioBirdName.addEventListener('input', (e) => {
    studioState.name = e.target.value;
  });
}
if (els.studioDownloadBtn) {
  els.studioDownloadBtn.addEventListener('click', downloadStudioPNG);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!els.studioModal.hidden) closeStudioModal();
    else if (!els.modal.hidden) closeBirdModal();
  }
});

bindSoundControls();
bind3DBirdTilt();
renderSpeciesPills();
renderGrid();
