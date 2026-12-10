// Kurzgesagt Delight Suite:
// 1) Talking Kurzgesagt Birds (witty era-matched speech bubbles on .kz-bird-actor click)
// 2) Built-in Documentary Narrator (Web Speech API "Listen" inside event modals)
// 3) Explorer Achievements & Trophy Shelf (8 persisted badges + unlock toasts)

const BADGES_STORAGE_KEY = 'history_of_life_badges_v1';

const BIRD_QUIPS = {
  'fire-dawn': [
    'Cooked food just unlocked our brain upgrade!',
    'Step 1: make fire. Step 2: invent Wi-Fi.',
    'Careful, those embers are 1.5 million years fresh!'
  ],
  neolithic: [
    'We planted one wheat seed and suddenly have taxes.',
    'Domesticated dogs: objectively humanity’s best update.',
    'Pottery! Finally somewhere to store snacks.'
  ],
  'bronze-age': [
    'Copper + Tin = instant civilization boost!',
    'Pyramids: the original mega-architecture flex.',
    'Writing invented! Now no one can forget their chores.'
  ],
  classical: [
    'Democracy, philosophy, and really dramatic statues!',
    'Careful—the Library of Alexandria has strict late fees.',
    'All roads lead to... another Kurzgesagt bird!'
  ],
  medieval: [
    'Windmills, compasses, and illuminated manuscripts!',
    'Just wait until the printing press drops next era.',
    'Navigating the open ocean with a tiny spinning needle!'
  ],
  renaissance: [
    'Pointing a telescope at Jupiter changed everything!',
    'Printing presses: the 15th-century viral algorithm.',
    'Turns out the Earth orbits the Sun. Plot twist!'
  ],
  industrial: [
    'Choo-choo! Steam power just sped up history 10x.',
    'Electricity: taming lightning to power our toaster.',
    'From horse carriages to airplanes in one lifetime!'
  ],
  'atomic-flight': [
    'Splitting atoms and cracking the code of DNA!',
    'Look closely—the first computers filled entire rooms.',
    'Antibiotics just doubled the human life expectancy!'
  ],
  'space-digital': [
    'We literally walked on the Moon with less RAM than a wristwatch!',
    'Wait… did we just connect every computer on Earth?',
    'Voyager 1 is still waving from interstellar space!'
  ],
  hypermodern: [
    'Wait, we put rocks in orbit to send memes?',
    'CRISPR, James Webb, and AI—what a century to be a bird!',
    '1.5 million years of curiosity led right to this moment.'
  ]
};

// 1. Talking Kurzgesagt Birds
export function bindTalkingBirds({ timelineRoot, audio, onBirdChat }) {
  if (!timelineRoot) return;
  const quipCounters = new Map();

  timelineRoot.addEventListener('click', (e) => {
    const bird = e.target.closest('.kz-bird-actor');
    if (!bird || timelineRoot.dataset.dragging === 'true') return;

    // Chat with the bird instead of opening the event modal
    e.stopPropagation();

    const node = bird.closest('.pano-node');
    const eraId = (node && node.dataset.eraId) || 'fire-dawn';
    const list = BIRD_QUIPS[eraId] || BIRD_QUIPS['fire-dawn'];
    const idx = quipCounters.get(eraId) || 0;
    const text = list[idx % list.length];
    quipCounters.set(eraId, idx + 1);

    // Play a cute chirp
    if (audio) audio.playClick();

    // Remove any existing speech bubble
    const old = document.getElementById('kz-bird-bubble');
    if (old) old.remove();

    const rect = bird.getBoundingClientRect();
    const bubble = document.createElement('div');
    bubble.id = 'kz-bird-bubble';
    bubble.className = 'kz-bird-bubble';
    bubble.setAttribute('role', 'status');
    bubble.textContent = `🐦 ${text}`;
    const left = Math.max(120, Math.min(window.innerWidth - 120, rect.left + rect.width / 2));
    const top = Math.max(70, rect.top - 14);
    bubble.style.left = `${left}px`;
    bubble.style.top = `${top}px`;
    document.body.appendChild(bubble);

    requestAnimationFrame(() => bubble.classList.add('is-visible'));
    setTimeout(() => {
      bubble.classList.remove('is-visible');
      setTimeout(() => bubble.remove(), 260);
    }, 3400);

    if (onBirdChat) onBirdChat();
  }, true);
}

// 2. Built-In Documentary Narrator (Web Speech API)
export function createNarrator({ buttonEl }) {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  if (!buttonEl) return { bindEvent: () => {}, stop: () => {} };
  if (!supported) {
    buttonEl.hidden = true;
    return { bindEvent: () => {}, stop: () => {} };
  }

  let speaking = false;

  const setUI = (isSpeaking) => {
    speaking = isSpeaking;
    buttonEl.classList.toggle('is-speaking', isSpeaking);
    buttonEl.setAttribute('aria-pressed', String(isSpeaking));
    buttonEl.innerHTML = isSpeaking ? '&#9209; Stop' : '&#128483;&#65039; Listen';
  };

  const stop = () => {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis cancel errors
    }
    setUI(false);
  };

  return {
    stop,
    bindEvent(event) {
      stop();
      buttonEl.onclick = () => {
        if (speaking) {
          stop();
          return;
        }
        const script = `${event.title}. ${event.details?.whatHappened || event.brief} In a nutshell: ${event.details?.kurzgesagtNote || ''}`;
        const utter = new SpeechSynthesisUtterance(script);
        utter.rate = 1.02;
        utter.pitch = 1.0;
        const voices = window.speechSynthesis.getVoices();
        const preferred = voices.find((v) => /en[-_](US|GB)/i.test(v.lang) && /Google|Natural|Samantha|Aria|Daniel/i.test(v.name))
          || voices.find((v) => /^en/i.test(v.lang));
        if (preferred) utter.voice = preferred;
        utter.onend = () => setUI(false);
        utter.onerror = () => setUI(false);
        setUI(true);
        window.speechSynthesis.speak(utter);
      };
    }
  };
}

// 3. Explorer Achievements & Trophy Shelf
const BADGE_DEFS = [
  { id: 'first-spark',    icon: '🔥', title: 'First Spark',       desc: 'Explore your first historical milestone',          check: (m) => m.exploredCount >= 1 },
  { id: 'history-buff',   icon: '📚', title: 'History Buff',      desc: 'Explore 15 defining moments of human history',     check: (m) => m.exploredCount >= 15 },
  { id: 'era-hopper',     icon: '🧭', title: 'Era Hopper',        desc: 'Glide across all 10 historical eras',              check: (m) => m.visitedErasCount >= 10 },
  { id: 'secret-seeker',  icon: '🥚', title: 'Secret Seeker',     desc: 'Uncover 5 hidden Kurzgesagt Easter eggs',          check: (m) => m.eggsCount >= 5 },
  { id: 'bird-whisperer', icon: '🐦', title: 'Bird Whisperer',    desc: 'Chat with 3 Kurzgesagt birds on the timeline',     check: (m) => m.birdChats >= 3 },
  { id: 'curator',        icon: '⭐', title: 'Time Curator',      desc: 'Save 3 favorite milestones to your collection',    check: (m) => m.favoritesCount >= 3 },
  { id: 'quiz-owl',       icon: '🦉', title: 'Golden Quiz Owl',   desc: 'Hit a 5-answer streak in the Guess-the-Era Quiz',  check: (m) => m.owlUnlocked },
  { id: 'master',         icon: '👑', title: 'Master Historian',  desc: 'Explore all 110 milestones across 1.5M years',     check: (m) => m.exploredCount >= m.totalEvents }
];

export function createAchievements({ modalEl, badgeBtnEl, audio }) {
  let unlocked = new Set();
  let visitedEras = new Set(['fire-dawn']);
  let birdChats = 0;

  try {
    const raw = JSON.parse(localStorage.getItem(BADGES_STORAGE_KEY) || '{}');
    if (Array.isArray(raw.unlocked)) unlocked = new Set(raw.unlocked);
    if (Array.isArray(raw.visitedEras)) visitedEras = new Set(raw.visitedEras);
    if (typeof raw.birdChats === 'number') birdChats = raw.birdChats;
  } catch {
    // Ignore storage errors
  }

  const save = () => {
    try {
      localStorage.setItem(BADGES_STORAGE_KEY, JSON.stringify({
        unlocked: [...unlocked],
        visitedEras: [...visitedEras],
        birdChats
      }));
    } catch {
      // Ignore storage errors
    }
  };

  const syncBtn = () => {
    if (badgeBtnEl) {
      badgeBtnEl.innerHTML = `&#127942; Achievements (<strong>${unlocked.size}</strong>/${BADGE_DEFS.length})`;
    }
  };

  const showToast = (badge) => {
    let toast = document.getElementById('kz-badge-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kz-badge-toast';
      toast.className = 'kz-badge-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<span class="kz-badge-toast-icon">${badge.icon}</span><div><div class="kz-badge-toast-kicker">ACHIEVEMENT UNLOCKED</div><strong>${badge.title}</strong></div>`;
    toast.classList.add('is-visible');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  };

  const close = () => {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
    if (audio) audio.playModalClose();
  };

  if (modalEl) {
    const closeBtn = modalEl.querySelector('#badges-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) close();
    });
  }

  function renderShelf() {
    if (!modalEl) return;
    const grid = modalEl.querySelector('#badges-grid');
    const sub = modalEl.querySelector('#badges-progress');
    if (sub) sub.textContent = `${unlocked.size} / ${BADGE_DEFS.length} Badges Unlocked`;
    if (!grid) return;

    grid.innerHTML = BADGE_DEFS.map((b) => {
      const isGot = unlocked.has(b.id);
      return `
        <div class="badge-tile ${isGot ? 'is-unlocked' : 'is-locked'}">
          <div class="badge-icon">${b.icon}</div>
          <div class="badge-info">
            <div class="badge-title">${b.title}</div>
            <div class="badge-desc">${b.desc}</div>
          </div>
          <span class="badge-state">${isGot ? '&#10003;' : '&#128274;'}</span>
        </div>
      `;
    }).join('');
  }

  syncBtn();

  return {
    recordEra(eraId) {
      if (eraId && !visitedEras.has(eraId)) {
        visitedEras.add(eraId);
        save();
      }
    },
    recordBirdChat() {
      birdChats += 1;
      save();
    },
    evaluate({ exploredCount, eggsCount, favoritesCount, totalEvents }) {
      let quizOwl = false;
      try {
        const q = JSON.parse(localStorage.getItem('history_of_life_quiz_v1') || '{}');
        quizOwl = Boolean(q.owlUnlocked);
      } catch {
        // Ignore
      }
      const metrics = {
        exploredCount,
        eggsCount,
        favoritesCount,
        totalEvents,
        visitedErasCount: visitedEras.size,
        birdChats,
        owlUnlocked: quizOwl
      };

      let newlyUnlocked = null;
      for (const b of BADGE_DEFS) {
        if (!unlocked.has(b.id) && b.check(metrics)) {
          unlocked.add(b.id);
          newlyUnlocked = b;
        }
      }
      if (newlyUnlocked) {
        save();
        syncBtn();
        if (audio) audio.playEggFound();
        showToast(newlyUnlocked);
      }
    },
    open() {
      if (!modalEl) return;
      renderShelf();
      modalEl.hidden = false;
      document.body.style.overflow = 'hidden';
      if (audio) audio.playModalOpen();
    },
    close
  };
}
