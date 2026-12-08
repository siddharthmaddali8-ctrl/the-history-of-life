// Organic Kurzgesagt Bird AI Engine (v1.0)
// Drives realistic, non-monotonous bird behavior: curious glances, ground pecking,
// gravity-arc hops with squash & stretch, brisk walks with pattering feet,
// playful flutter-jumps, and gliding/flapping aerial swoops — viewport-culled for 60fps.

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function pickWeighted(options) {
  let total = 0;
  for (const [, w] of options) total += w;
  let r = Math.random() * total;
  for (const [val, w] of options) {
    r -= w;
    if (r <= 0) return val;
  }
  return options[0][0];
}

function createBirdAgent(el) {
  const mode = el.dataset.birdMode || 'ground';
  const initDir = Number(el.dataset.birdDir) === -1 ? -1 : 1;
  const shadow = el.previousElementSibling && el.previousElementSibling.classList.contains('kz-bird-shadow')
    ? el.previousElementSibling
    : null;

  const maxRange = mode === 'fly' ? 56 : mode === 'perch' ? 18 : 42;
  const agent = {
    el,
    shadow,
    mode,
    maxRange,
    x: mode === 'fly' ? rand(-24, 24) : rand(-maxRange * 0.35, maxRange * 0.35),
    y: mode === 'fly' ? rand(-36, -12) : 0,
    vx: 0,
    vy: 0,
    dir: initDir,
    tilt: 0,
    sx: 1,
    sy: 1,
    state: mode === 'fly' ? 'soar' : 'idle',
    stateTime: 0,
    stateDur: rand(0.4, 2.2),
    startX: 0,
    targetX: 0,
    targetY: mode === 'fly' ? rand(-44, -12) : 0,
    hopCount: 1,
    hopHeight: 11,
    peckCount: 2,
    flapCycle: rand(0, 6.28),
    gliding: false,
    breathPhase: rand(0, 6.28),
    walking: false,
    flying: mode === 'fly'
  };

  if (mode === 'fly') {
    agent.targetX = rand(-maxRange, maxRange);
    agent.targetY = rand(-46, -10);
    el.classList.add('is-flying');
  }

  return agent;
}

function chooseNextState(b) {
  b.stateTime = 0;
  b.startX = b.x;

  if (b.mode === 'fly') {
    b.state = 'soar';
    b.stateDur = rand(1.6, 3.8);
    b.targetX = rand(-b.maxRange, b.maxRange);
    b.targetY = rand(-48, -8);
    b.gliding = Math.random() < 0.35;
    return;
  }

  const weights = b.mode === 'perch'
    ? [
        ['idle', 30],
        ['look', 25],
        ['peck', 20],
        ['hop', 18],
        ['flutter', 7]
      ]
    : [
        ['idle', 24],
        ['look', 18],
        ['peck', 18],
        ['hop', 18],
        ['walk', 15],
        ['flutter', 7]
      ];

  const next = pickWeighted(weights);
  b.state = next;

  if (next === 'idle') {
    b.stateDur = rand(1.0, 3.4);
  } else if (next === 'look') {
    b.stateDur = rand(0.55, 1.45);
    b.dir = -b.dir;
    b.sx = 0.94;
    b.sy = 1.07;
  } else if (next === 'peck') {
    b.peckCount = Math.floor(rand(2, 5));
    b.stateDur = b.peckCount * rand(0.32, 0.44);
  } else if (next === 'hop') {
    const step = rand(12, Math.min(34, b.maxRange * 1.1));
    const preferDir = b.x > b.maxRange * 0.55 ? -1 : b.x < -b.maxRange * 0.55 ? 1 : (Math.random() < 0.5 ? 1 : -1);
    b.targetX = clamp(b.x + preferDir * step, -b.maxRange, b.maxRange);
    b.dir = b.targetX >= b.x ? 1 : -1;
    b.hopCount = Math.abs(b.targetX - b.x) > 22 ? 2 : 1;
    b.hopHeight = rand(9, 15);
    b.stateDur = b.hopCount * rand(0.42, 0.56);
  } else if (next === 'walk') {
    const step = rand(16, b.maxRange * 1.3);
    const preferDir = b.x > b.maxRange * 0.5 ? -1 : b.x < -b.maxRange * 0.5 ? 1 : (Math.random() < 0.5 ? 1 : -1);
    b.targetX = clamp(b.x + preferDir * step, -b.maxRange, b.maxRange);
    b.dir = b.targetX >= b.x ? 1 : -1;
    b.stateDur = clamp(Math.abs(b.targetX - b.x) / rand(22, 34), 0.65, 2.1);
  } else if (next === 'flutter') {
    const step = rand(8, b.maxRange * 0.85);
    const preferDir = b.x > 0 ? -1 : 1;
    b.targetX = clamp(b.x + preferDir * step, -b.maxRange, b.maxRange);
    b.dir = b.targetX >= b.x ? 1 : -1;
    b.hopHeight = rand(20, 34);
    b.stateDur = rand(0.85, 1.3);
  }
}

function updateBird(b, dt) {
  b.stateTime += dt;
  b.breathPhase += dt * 3.1;

  // Smoothly relax squash & stretch back to (1, 1)
  b.sx += (1 - b.sx) * Math.min(1, dt * 10);
  b.sy += (1 - b.sy) * Math.min(1, dt * 10);

  let wantWalk = false;
  let wantFly = false;

  if (b.mode === 'fly') {
    const dx = b.targetX - b.x;
    const dy = b.targetY - b.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 6 || b.stateTime >= b.stateDur) {
      chooseNextState(b);
    }

    const desiredVx = clamp(dx * 1.45, -42, 42);
    const desiredVy = clamp(dy * 1.45, -28, 28);
    b.vx += (desiredVx - b.vx) * Math.min(1, dt * 3.2);
    b.vy += (desiredVy - b.vy) * Math.min(1, dt * 3.2);

    b.x += b.vx * dt;
    b.y += b.vy * dt + Math.sin(b.breathPhase * 1.6) * 0.18;

    if (Math.abs(b.vx) > 2.5) {
      b.dir = b.vx >= 0 ? 1 : -1;
    }
    b.tilt = clamp((b.vy / 28) * 14 * b.dir, -16, 16);

    b.flapCycle += dt;
    wantFly = !b.gliding || b.vy < -2 || (Math.sin(b.flapCycle * 2.2) > -0.2);
  } else {
    const t = clamp(b.stateTime / Math.max(b.stateDur, 0.01), 0, 1);

    if (b.state === 'idle') {
      b.y = 0;
      b.tilt = Math.sin(b.breathPhase * 0.7) * 1.6;
      b.sy = 1 + Math.sin(b.breathPhase) * 0.025;
      b.sx = 1 - Math.sin(b.breathPhase) * 0.018;
    } else if (b.state === 'look') {
      b.y = 0;
      b.tilt = Math.sin(t * Math.PI) * -5;
    } else if (b.state === 'peck') {
      const cycle = (t * b.peckCount) % 1;
      // Sharp dip down, quick snap back up
      const dip = cycle < 0.45 ? Math.sin((cycle / 0.45) * Math.PI) : 0;
      b.y = dip * 3.2;
      b.tilt = dip * 26;
    } else if (b.state === 'hop') {
      const hopPhase = (t * b.hopCount) % 1;
      const easeX = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      b.x = b.startX + (b.targetX - b.startX) * easeX;
      // True parabolic gravity arc
      const arc = 4 * hopPhase * (1 - hopPhase);
      b.y = -arc * b.hopHeight;
      b.tilt = (0.5 - hopPhase) * 14;
      if (hopPhase > 0.9 || hopPhase < 0.08) {
        b.sx = 1.07;
        b.sy = 0.92;
      }
    } else if (b.state === 'walk') {
      wantWalk = true;
      b.x = b.startX + (b.targetX - b.startX) * t;
      b.y = -Math.abs(Math.sin(t * Math.PI * Math.max(3, Math.round(b.stateDur * 4.5)))) * 2.4;
      b.tilt = 3.5 + Math.sin(b.stateTime * 15) * 2.5;
    } else if (b.state === 'flutter') {
      wantFly = true;
      b.x = b.startX + (b.targetX - b.startX) * t;
      const arc = Math.sin(t * Math.PI);
      b.y = -arc * b.hopHeight;
      b.tilt = (0.5 - t) * 18;
    }

    if (b.stateTime >= b.stateDur) {
      b.y = 0;
      b.tilt = 0;
      chooseNextState(b);
    }
  }

  if (wantWalk !== b.walking) {
    b.walking = wantWalk;
    b.el.classList.toggle('is-walking', wantWalk);
  }
  if (wantFly !== b.flying) {
    b.flying = wantFly;
    b.el.classList.toggle('is-flying', wantFly);
  }

  // Apply organic SVG transform strictly to the inner actor <g>
  const tx = b.x.toFixed(2);
  const ty = b.y.toFixed(2);
  const sx = (b.dir * b.sx).toFixed(3);
  const sy = b.sy.toFixed(3);
  const rot = b.tilt.toFixed(1);
  b.el.setAttribute('transform', `translate(${tx}, ${ty}) scale(${sx}, ${sy}) rotate(${rot})`);

  // Sync ground contact shadow dynamically with horizontal position & altitude!
  if (b.shadow) {
    const alt = Math.max(0, -b.y);
    const shrink = clamp(1 - alt / 68, 0.38, 1);
    b.shadow.setAttribute('cx', tx);
    b.shadow.setAttribute('rx', (13 * shrink).toFixed(1));
    b.shadow.setAttribute('opacity', ((b.mode === 'fly' ? 0.16 : 0.32) * shrink).toFixed(2));
  }
}

export function createBirdAI(viewportEl) {
  let agents = [];
  const activeNodes = new Set();
  let observer = null;
  let rafId = null;
  let lastTime = performance.now();

  function setupObserver(rootContainer) {
    if (observer) observer.disconnect();
    activeNodes.clear();

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              activeNodes.add(entry.target);
            } else {
              activeNodes.delete(entry.target);
            }
          }
        },
        {
          root: viewportEl || null,
          rootMargin: '0px 320px 0px 320px',
          threshold: 0
        }
      );

      rootContainer.querySelectorAll('.pano-node').forEach((node) => observer.observe(node));
    }
  }

  function refresh(rootContainer) {
    if (!rootContainer) return;
    setupObserver(rootContainer);
    const list = [];
    rootContainer.querySelectorAll('.kz-bird-actor').forEach((el) => {
      const node = el.closest('.pano-node');
      list.push({
        agent: createBirdAgent(el),
        node
      });
    });
    agents = list;
  }

  // Optional modal birds (always active while modal is open)
  let modalAgents = [];
  function refreshModal(modalContainer) {
    if (!modalContainer) {
      modalAgents = [];
      return;
    }
    const list = [];
    modalContainer.querySelectorAll('.kz-bird-actor').forEach((el) => {
      list.push(createBirdAgent(el));
    });
    modalAgents = list;
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    for (let i = 0; i < agents.length; i++) {
      const item = agents[i];
      if (!item.node || !observer || activeNodes.has(item.node)) {
        updateBird(item.agent, dt);
      }
    }

    for (let i = 0; i < modalAgents.length; i++) {
      updateBird(modalAgents[i], dt);
    }

    rafId = requestAnimationFrame(tick);
  }

  rafId = requestAnimationFrame(tick);

  return {
    refresh,
    refreshModal,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    }
  };
}
