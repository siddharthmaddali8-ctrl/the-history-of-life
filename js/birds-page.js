import { BIRD_CATALOG } from './data/bird-catalog.js?v=8';
import { BIRD_SPECIES, renderBirdSpecies } from './scenes/birds.js?v=21';
import { createCosmicEffects } from './effects.js?v=22';
import { createBirdAI } from './bird-ai.js?v=21';

const els = {
  fxCanvas: document.getElementById('cosmic-fx-canvas'),
  searchInput: document.getElementById('bird-search-input'),
  speciesPills: document.getElementById('bird-species-pills'),
  grid: document.getElementById('birds-grid'),
  countVisible: document.getElementById('bird-count-visible'),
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
  modalVisit: document.getElementById('bird-modal-visit')
};

const state = {
  species: 'all',
  query: ''
};

createCosmicEffects(els.fxCanvas);
const birdAI = createBirdAI(null, { modalFollowCursor: true });

function renderPortraitSVG(bird, scale = 2.15) {
  const [c1, c2, c3] = bird.colors;
  const inner = renderBirdSpecies(bird.species, c1, c2, c3, bird.prop);
  const mode = bird.species === 'flapping' || bird.species === 'owl' ? 'perch' : 'ground';
  return `
    <svg class="bird-portrait-svg" viewBox="-52 -56 104 94" aria-hidden="true">
      <g transform="translate(0, 6) scale(${scale})">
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
  birdAI.refreshModal(els.modalStage);
}

function closeBirdModal() {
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

els.searchInput.addEventListener('input', (e) => {
  state.query = e.target.value;
  renderGrid();
});

els.modalClose.addEventListener('click', closeBirdModal);
els.modal.addEventListener('click', (e) => {
  if (e.target === els.modal) closeBirdModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !els.modal.hidden) closeBirdModal();
});

renderSpeciesPills();
renderGrid();
