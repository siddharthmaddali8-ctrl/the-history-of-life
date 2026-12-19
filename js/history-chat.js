// "History Group Chat" — Live Banter Across 1.5 Million Years
// A playful Kurzgesagt chat drawer where figures from different eras roast each other,
// with quick emoji reactions and a "Drop New Message" button to keep the banter flowing!

const CHAT_THREADS = [
  { who: 'Ogg (Fire Inventor)', era: '1,500,000 BCE', color: '#FF6B2B', avatar: '🔥', text: 'yo I literally struck two rocks together and gave you guys cooked food. you’re welcome.' },
  { who: 'Imhotep', era: '2650 BCE', color: '#FFB800', avatar: '🔺', text: 'cute campfire bro. I stacked 2.3 million limestone blocks and they’re STILL standing.' },
  { who: 'Socrates', era: '420 BCE', color: '#FF4D79', avatar: '🏛️', text: 'but WHY did you stack them? Define "limestone."' },
  { who: 'Johannes Gutenberg', era: '1440 CE', color: '#00D4E6', avatar: '📖', text: 'Socrates if you don’t stop asking questions I’m printing 10,000 copies of your Ls.' },
  { who: 'Leonardo da Vinci', era: '1490 CE', color: '#38BDF8', avatar: '🎨', text: 'hold on guys I just sketched a helicopter, a tank, and a robot before lunch. might delete later.' },
  { who: 'Isaac Newton', era: '1687 CE', color: '#9B5CFF', avatar: '🍎', text: 'an apple hit my head and now you all have to learn calculus. sorry not sorry.' },
  { who: 'James Watt', era: '1776 CE', color: '#FF8C42', avatar: '🚂', text: 'bro your math is cool and all but my steam engine just replaced 40 horses.' },
  { who: 'Ada Lovelace', era: '1843 CE', color: '#F472B6', avatar: '💻', text: 'I literally wrote the first computer algorithm before computers even existed 💀' },
  { who: 'Wright Brothers', era: '1903 CE', color: '#FF3D68', avatar: '✈️', text: '@Leonardo we actually built the flying thing. 12 seconds in the air, zero crashes.' },
  { who: 'Alan Turing', era: '1936 CE', color: '#3A86FF', avatar: '🧠', text: 'you guys are arguing in meatspace while I just invented the theoretical blueprint for every phone on Earth.' },
  { who: 'Apollo 11', era: '1969 CE', color: '#4DC7EB', avatar: '🚀', text: 'sent from the Moon. signal is kinda laggy up here tbh.' },
  { who: '2075 Mars Bird', era: '2075 CE', color: '#00F5D4', avatar: '🐦', text: 'reading this whole chat from a glass dome on Mars. Ogg still carried the team though 🔥' }
];

function injectHistoryChatStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-hchat-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-hchat-styles';
  style.textContent = `
    .kz-hchat-drawer {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 1265;
      width: min(390px, calc(100vw - 24px));
      max-height: min(620px, calc(100vh - 36px));
      display: flex;
      flex-direction: column;
      border-radius: 22px;
      background: linear-gradient(160deg, rgba(22, 16, 66, 0.96), rgba(9, 18, 44, 0.98));
      box-shadow: inset 0 1px 0 rgba(255, 247, 220, 0.22), 0 24px 60px rgba(0, 0, 0, 0.68);
      color: #f1f8ff;
      font-family: var(--font-body, 'Nunito', sans-serif);
      overflow: hidden;
    }
    .kz-hchat-drawer[hidden] { display: none; }
    .kz-hchat-head {
      padding: 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      background: rgba(255, 255, 255, 0.05);
    }
    .kz-hchat-title {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-size: 1rem;
      color: #fff7dc;
    }
    .kz-hchat-sub {
      font-size: 0.74rem;
      color: #7dd3fc;
    }
    .kz-hchat-feed {
      flex: 1;
      overflow-y: auto;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .kz-hchat-msg {
      display: flex;
      gap: 9px;
      align-items: flex-start;
    }
    .kz-hchat-ava {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
      background: color-mix(in srgb, var(--hc, #4dc7eb) 25%, rgba(8, 16, 36, 0.9));
      border: 1.5px solid var(--hc, #4dc7eb);
    }
    .kz-hchat-bubble {
      flex: 1;
      padding: 9px 12px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.07);
    }
    .kz-hchat-meta {
      display: flex;
      justify-content: space-between;
      gap: 6px;
      font-size: 0.72rem;
      margin-bottom: 3px;
    }
    .kz-hchat-who {
      font-family: var(--font-display, 'Fredoka', sans-serif);
      font-weight: 700;
      color: var(--hc, #ffc857);
    }
    .kz-hchat-era {
      color: #8fa6d4;
    }
    .kz-hchat-text {
      margin: 0;
      font-size: 0.84rem;
      color: #f1f8ff;
      line-height: 1.4;
    }
    .kz-hchat-foot {
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      background: rgba(4, 10, 26, 0.72);
    }
    .kz-hchat-reacts {
      display: flex;
      gap: 6px;
    }
    .kz-hchat-react-btn {
      border: 0;
      cursor: pointer;
      padding: 5px 9px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.09);
      color: #fff7dc;
      font-size: 0.82rem;
      transition: transform 0.14s ease;
    }
    .kz-hchat-react-btn:hover { transform: scale(1.12); background: rgba(255, 255, 255, 0.18); }
    .kz-hchat-ask {
      display: flex;
      gap: 6px;
      padding: 8px 12px;
      background: rgba(6, 12, 30, 0.85);
      border-top: 1px solid rgba(255, 248, 231, 0.08);
    }
    .kz-hchat-input {
      flex: 1;
      border: 1px solid rgba(255, 248, 231, 0.16);
      background: rgba(14, 22, 48, 0.86);
      color: #fffaf0;
      border-radius: 999px;
      padding: 7px 12px;
      font-size: 0.78rem;
      outline: none;
    }
    .kz-hchat-input:focus { border-color: #4dc7eb; }
    .kz-hchat-send {
      border: 0;
      border-radius: 999px;
      padding: 7px 13px;
      background: linear-gradient(135deg, #4dc7eb, #00f5d4);
      color: #071226;
      font-weight: 800;
      font-size: 0.75rem;
      cursor: pointer;
    }
    .kz-hchat-send:disabled { opacity: 0.5; cursor: wait; }
    .kz-hchat-prompts {
      display: flex;
      gap: 5px;
      flex-wrap: wrap;
      padding: 6px 12px 2px;
      background: rgba(6, 12, 30, 0.65);
    }
    .kz-hchat-chip {
      border: 1px solid rgba(255, 248, 231, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: #cfe3ff;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 0.68rem;
      cursor: pointer;
    }
    .kz-hchat-chip:hover { border-color: #4dc7eb; color: #fffaf0; }
    .kz-hchat-badge {
      display: inline-block;
      margin-left: 6px;
      padding: 2px 7px;
      border-radius: 999px;
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      background: rgba(0, 245, 212, 0.16);
      color: #00f5d4;
      border: 1px solid rgba(0, 245, 212, 0.35);
      vertical-align: middle;
    }
    .kz-hchat-typing {
      font-size: 0.74rem;
      color: #ffe066;
      padding: 4px 8px;
      font-style: italic;
    }
  `;
  document.head.appendChild(style);
}

export function createHistoryGroupChat({ audio = null } = {}) {
  injectHistoryChatStyles();

  let visibleCount = 6;
  let isDebating = false;
  let liveMode = false;
  const userReplies = [];

  const DEBATE_STARTERS = [
    'Would AI amaze Da Vinci?',
    'Fire vs. Internet: bigger leap?',
    'Should humans colonize Mars?'
  ];

  async function askDebate(question) {
    const q = String(question || '').trim();
    if (!q || isDebating) return;
    isDebating = true;
    userReplies.push({
      who: 'You (Moderator)',
      era: 'Live Debate',
      color: '#FFC857',
      avatar: '🎙️',
      text: q
    });
    if (audio?.playClick) audio.playClick();
    render();

    let replies = null;
    try {
      const resp = await fetch('/api/history-debate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (Array.isArray(data?.replies) && data.replies.length) {
          liveMode = Boolean(data.live);
          replies = data.replies;
        }
      }
    } catch {
      // Offline / local static server fallback
    }

    if (!replies) {
      replies = [
        { who: 'Albert Einstein', era: '1915 CE', color: '#4DC7EB', avatar: '⚛️', text: `On "${q}"—curiosity bends the arc of physics more than certainty ever could.` },
        { who: 'Cleopatra VII', era: '48 BCE', color: '#FFB800', avatar: '👑', text: `Bold claim, Albert—yet history remembers who turned "${q}" into power, alliances, and legend.` },
        { who: 'Leonardo da Vinci', era: '1503 CE', color: '#00F5D4', avatar: '🎨', text: `Give me fresh vellum and a compass; I'll sketch three working machines for "${q}" before sunset.` },
        { who: 'Ada Lovelace', era: '1843 CE', color: '#F472B6', avatar: '💻', text: `Sketch away, Leonardo—I've already designed the symbolic engine to compute "${q}" at scale.` }
      ];
    }

    isDebating = false;
    for (const r of replies) {
      userReplies.push(r);
    }
    if (audio?.playHover) audio.playHover();
    render();
  }

  const drawer = document.createElement('aside');
  drawer.className = 'kz-hchat-drawer';
  drawer.hidden = true;
  drawer.setAttribute('aria-label', 'History Group Chat');
  document.body.appendChild(drawer);

  function render() {
    const msgs = [...CHAT_THREADS.slice(0, visibleCount), ...userReplies];
    const hasMore = visibleCount < CHAT_THREADS.length;

    drawer.innerHTML = `
      <div class="kz-hchat-head">
        <div>
          <div class="kz-hchat-title">💬 History Debate Arena <span class="kz-hchat-badge">${liveMode ? 'GEMINI LIVE' : 'AI ARENA'}</span></div>
          <div class="kz-hchat-sub">Einstein, Cleopatra, Da Vinci &amp; Ada • Ask anything</div>
        </div>
        <button type="button" class="kz-pass-btn is-close" id="kz-hc-close">✕</button>
      </div>
      <div class="kz-hchat-feed" id="kz-hc-feed">
        ${msgs.map((m) => `
          <div class="kz-hchat-msg" style="--hc:${m.color}">
            <div class="kz-hchat-ava">${m.avatar}</div>
            <div class="kz-hchat-bubble">
              <div class="kz-hchat-meta">
                <span class="kz-hchat-who">${m.who}</span>
                <span class="kz-hchat-era">${m.era}</span>
              </div>
              <p class="kz-hchat-text">${m.text}</p>
            </div>
          </div>
        `).join('')}
        ${isDebating ? '<div class="kz-hchat-typing">Einstein, Cleopatra, Da Vinci &amp; Ada are debating…</div>' : ''}
      </div>
      <div class="kz-hchat-prompts">
        ${DEBATE_STARTERS.map((s) => `<button type="button" class="kz-hchat-chip" data-hc-prompt="${s}">${s}</button>`).join('')}
      </div>
      <form class="kz-hchat-ask" id="kz-hc-form">
        <input type="text" class="kz-hchat-input" id="kz-hc-input" placeholder="Ask Einstein, Cleopatra, Da Vinci & Ada..." maxlength="200" ${isDebating ? 'disabled' : ''} />
        <button type="submit" class="kz-hchat-send" ${isDebating ? 'disabled' : ''}>Debate</button>
      </form>
      <div class="kz-hchat-foot">
        <div class="kz-hchat-reacts">
          <button type="button" class="kz-hchat-react-btn" data-hc-react="🔥">🔥</button>
          <button type="button" class="kz-hchat-react-btn" data-hc-react="💀">💀</button>
          <button type="button" class="kz-hchat-react-btn" data-hc-react="🧠">🧠</button>
          <button type="button" class="kz-hchat-react-btn" data-hc-react="🚀">🚀</button>
        </div>
        <button type="button" class="kz-pass-btn is-primary" id="kz-hc-next">
          ${hasMore ? 'Next Message →' : '↻ Replay Chat'}
        </button>
      </div>
    `;

    const feed = drawer.querySelector('#kz-hc-feed');
    if (feed) feed.scrollTop = feed.scrollHeight;

    drawer.querySelector('#kz-hc-close').addEventListener('click', close);
    drawer.querySelector('#kz-hc-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = drawer.querySelector('#kz-hc-input');
      if (inp && inp.value.trim()) askDebate(inp.value.trim());
    });
    drawer.querySelectorAll('[data-hc-prompt]').forEach((chip) => {
      chip.addEventListener('click', () => askDebate(chip.getAttribute('data-hc-prompt')));
    });
    drawer.querySelector('#kz-hc-next').addEventListener('click', () => {
      if (visibleCount < CHAT_THREADS.length) {
        visibleCount++;
      } else {
        visibleCount = 4;
        userReplies.length = 0;
      }
      if (audio?.playClick) audio.playClick();
      render();
    });
    drawer.querySelectorAll('[data-hc-react]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const emoji = btn.getAttribute('data-hc-react');
        userReplies.push({
          who: 'You (Time Traveler)',
          era: 'Now',
          color: '#FFC857',
          avatar: '✨',
          text: `reacted ${emoji} to the timeline`
        });
        if (audio?.playHover) audio.playHover();
        render();
      });
    });
  }

  function open() {
    render();
    drawer.hidden = false;
    if (audio?.playModalOpen) audio.playModalOpen();
  }

  function close() {
    drawer.hidden = true;
    if (audio?.playModalClose) audio.playModalClose();
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) close(); });

  return { open, close };
}
