// Organic Kurzgesagt Bird AI Engine (v2.0)
//
// Why v2: v1 snapped between states (instant scaleX flips, y/tilt reset to 0 at the end
// of every state), slid birds backwards while facing the other way ("moonwalking"),
// and drove legs/wings with fixed CSS loops that had nothing to do with actual movement.
//
// v2 fixes this with:
//   • An action queue per bird (anticipation → action → follow-through) instead of
//     hard state switches, so behaviours chain naturally (crouch → hop → land → settle).
//   • Springs for tilt, lean, squash & stretch: nothing ever jumps to a value.
//   • Animated turn-arounds (body narrows through profile) and birds ALWAYS turn to
//     face where they're about to move. No more moonwalking.
//   • Legs driven by distance travelled (no foot-skating), tucked while airborne.
//   • Wings driven by effort: folded on the ground, flicked on take-off, beating while
//     climbing, held out while gliding.
//   • Per-bird personality (tempo, nervousness, curiosity) and irregular rhythms.
//   • Birds react to the mouse pointer: they glance at it, and flutter away if it gets close.
//   • Viewport-culled with IntersectionObserver; only on-screen birds are simulated.

const FOOT_Y = 22; // local y of the feet: the pivot for ground behaviours
const TAU = Math.PI * 2;

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function smooth(t) {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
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

// Damped spring step (semi-implicit Euler). Returns nothing; mutates obj[key] & obj[key+'V'].
function springTo(obj, key, target, stiffness, damping, dt) {
  const vKey = key + 'V';
  const a = (target - obj[key]) * stiffness - obj[vKey] * damping;
  obj[vKey] += a * dt;
  obj[key] += obj[vKey] * dt;
}

const prefersReducedMotion = typeof window !== 'undefined'
  && window.matchMedia
  && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Shared pointer position (client coords) so birds can notice the visitor.
const pointer = { x: -9999, y: -9999, t: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.t = performance.now();
  }, { passive: true });
}

const SVG_NS = 'http://www.w3.org/2000/svg';

// Ensure each bird leg has a hip-anchored <path class="kz-leg-shaft"> and <g class="kz-foot">,
// automatically upgrading any cached legacy two-<line> leg markup in-place.
function initBirdLeg(root, idx) {
  if (!root) return { root: null, shaft: null, foot: null, hipX: idx === 0 ? -4.5 : 4.5 };

  let shaft = root.querySelector('.kz-leg-shaft');
  let foot = root.querySelector('.kz-foot');
  let hipX = Number(root.dataset.legX);
  if (!Number.isFinite(hipX)) hipX = idx === 0 ? -4.5 : 4.5;

  if (!shaft || !foot) {
    const lines = root.querySelectorAll('line');
    const shaftLine = lines[0];
    const x0 = shaftLine ? Number(shaftLine.getAttribute('x1')) || hipX : hipX;
    const y0 = shaftLine ? Number(shaftLine.getAttribute('y1')) || 14 : 14;
    const stroke = (shaftLine && shaftLine.getAttribute('stroke')) || '#FFB800';
    const strokeW = (shaftLine && shaftLine.getAttribute('stroke-width')) || '2.6';
    hipX = x0;

    root.innerHTML = '';
    const anchor = document.createElementNS(SVG_NS, 'g');
    anchor.setAttribute('transform', `translate(${x0}, ${y0})`);

    shaft = document.createElementNS(SVG_NS, 'path');
    shaft.setAttribute('class', 'kz-leg-shaft');
    shaft.setAttribute('d', 'M0 0 Q-0.4 4 0 8');
    shaft.setAttribute('fill', 'none');
    shaft.setAttribute('stroke', stroke);
    shaft.setAttribute('stroke-width', strokeW);
    shaft.setAttribute('stroke-linecap', 'round');

    foot = document.createElementNS(SVG_NS, 'g');
    foot.setAttribute('class', 'kz-foot');
    foot.setAttribute('transform', 'translate(0, 8)');

    const toe = document.createElementNS(SVG_NS, 'line');
    toe.setAttribute('x1', '-3');
    toe.setAttribute('y1', '0');
    toe.setAttribute('x2', '4');
    toe.setAttribute('y2', '0');
    toe.setAttribute('stroke', stroke);
    toe.setAttribute('stroke-width', strokeW);
    toe.setAttribute('stroke-linecap', 'round');

    foot.appendChild(toe);
    anchor.appendChild(shaft);
    anchor.appendChild(foot);
    root.appendChild(anchor);
  }

  // Subtle depth cue on the far leg so both legs stay distinct as they cross mid-stride
  if (idx === 0) root.style.opacity = '0.86';
  return { root, shaft, foot, hipX };
}

function createBirdAgent(el) {
  const mode = el.dataset.birdMode || 'ground';
  const initDir = Number(el.dataset.birdDir) === -1 ? -1 : 1;
  const shadow = el.previousElementSibling && el.previousElementSibling.classList.contains('kz-bird-shadow')
    ? el.previousElementSibling
    : null;

  // Stop the legacy CSS loops from fighting the JS rig.
  el.classList.remove('is-walking', 'is-flying');

  const legs = [
    initBirdLeg(el.querySelector('.kz-leg-l'), 0),
    initBirdLeg(el.querySelector('.kz-leg-r'), 1)
  ];

  const maxRange = mode === 'fly' ? 58 : mode === 'perch' ? 16 : 40;
  const b = {
    el,
    shadow,
    mode,
    maxRange,
    legs,
    legsAtRest: true,
    flapWings: Array.from(el.querySelectorAll('.kz-wing-flap')),
    flapAltWings: Array.from(el.querySelectorAll('.kz-wing-flap-alt')),
    flutterWings: Array.from(el.querySelectorAll('.kz-wing-flutter')),
    eyeLid: el.querySelector('.kz-eye-lid'),
    eyePupil: el.querySelector('.kz-eye-pupil'),

    // Eye life: organic blinking (with occasional double-blinks) & curious pupil glances
    nextBlink: rand(0.8, 4.6),
    blinkT: 0,
    blinkDur: 0.13,
    doubleBlink: false,
    pupilX: 0, pupilY: 0,
    pupilTX: 0, pupilTY: 0,
    nextEyeDart: rand(0.7, 2.8),

    // Personality & subtle individual proportions
    tempo: rand(0.82, 1.22),
    nervous: rand(0.2, 1),
    curious: rand(0.3, 1),
    bodySx: Number(el.dataset.birdSx) || 1,
    bodySy: Number(el.dataset.birdSy) || 1,
    baseTilt: Number(el.dataset.birdTilt) || 0,

    // Kinematics
    x: mode === 'fly' ? rand(-24, 24) : rand(-maxRange * 0.3, maxRange * 0.3),
    y: mode === 'fly' ? rand(-40, -14) : 0,
    vx: 0,
    vy: 0,
    airborne: mode === 'fly',

    // Facing & turning
    facing: initDir,
    face: initDir, // rendered horizontal scale sign, tweened through 0 when turning

    // Springs (value, velocity, target)
    tilt: 0, tiltV: 0, tiltT: 0,
    lean: 0, leanV: 0, leanT: 0,
    sx: 1, sxV: 0, sxT: 1,
    sy: 1, syV: 0, syT: 1,

    // Limbs
    walking: false,
    walkBlend: 0, walkBlendV: 0,
    stride: 0, // distance-driven walk phase (1.0 = one half-cycle = 8.4 units)
    legTuck: 0, legTuckV: 0, legTuckT: 0,
    flapPhase: rand(0, TAU),
    flapAmp: 0, flapAmpV: 0, flapAmpT: 0,
    wingSpread: 0, wingSpreadV: 0, wingSpreadT: 0,
    flapRate: 8,

    breath: rand(0, TAU),
    queue: [],
    action: null,
    nextPointerCheck: rand(0, 0.3),
    lastStartle: -10,
    time: 0,

    // Flight
    targetX: rand(-maxRange, maxRange),
    targetY: rand(-46, -12),
    retargetIn: rand(1.5, 3.5),
    flapping: true
  };
  return b;
}

/* --------------------------------------------------------------------------
   Actions: { dur, start?(b), update(b, t, dt, p), end?(b) }  (p = 0..1 progress)
   -------------------------------------------------------------------------- */

function actWait(dur, opts = {}) {
  return {
    dur,
    update(b, t) {
      // Irregular micro-life while idle: tiny head tilts, look-ups.
      if (opts.fidget && Math.random() < 0.012 * b.tempo) {
        b.tiltT = rand(-5, 4);
        b.leanT = rand(-4, 4);
      }
      if (opts.fidget && Math.random() < 0.01) {
        b.tiltT = 0;
        b.leanT = 0;
      }
    },
    end(b) {
      b.tiltT = 0;
      b.leanT = 0;
    }
  };
}

// Natural sparrow hop-turn: quick crouch → tiny hop with a clean 1-frame facing
// flip at the apex (never squashing scaleX through 0 like a paper cutout) → soft land.
function actTurn() {
  let flipped = false;
  let landed = false;
  let targetFacing = 1;
  return {
    dur: 0.26,
    start(b) {
      flipped = false;
      landed = false;
      targetFacing = -b.facing;
      b.facing = targetFacing;
      b.crouching = true;
      b.sxT = 1.11;
      b.syT = 0.87;
      b.tiltT = -5;
    },
    update(b, t, dt, p) {
      if (p < 0.26) {
        // Anticipation crouch
        return;
      }
      if (p < 0.82) {
        const hp = (p - 0.26) / 0.56;
        b.crouching = false;
        b.airborne = true;
        b.y = -Math.sin(hp * Math.PI) * 6.5;
        b.legTuckT = 0.6;
        b.wingSpreadT = 0.28;
        b.sxT = 0.93;
        b.syT = 1.09;
        b.tiltT = hp < 0.5 ? -7 : 5;
        if (!flipped && hp >= 0.45) {
          flipped = true;
          b.face = targetFacing;
        }
      } else {
        if (!landed) {
          landed = true;
          b.face = targetFacing;
          b.y = 0;
          b.airborne = false;
          b.legTuckT = 0;
          b.wingSpreadT = 0;
          b.sxT = 1;
          b.syT = 1;
          b.tiltT = 0;
          b.syV -= 5.5;
          b.sxV += 3.5;
        }
      }
    },
    end(b) {
      b.crouching = false;
      b.airborne = false;
      b.face = b.facing;
      b.y = 0;
      b.legTuckT = 0;
      b.wingSpreadT = 0;
      b.sxT = 1;
      b.syT = 1;
      b.tiltT = 0;
    }
  };
}

function actGlance(dir, dur) {
  return {
    dur,
    start(b) {
      b.leanT = dir * rand(7, 12);
      b.tiltT = rand(-7, -2);
    },
    update() {},
    end(b) {
      b.leanT = 0;
      b.tiltT = 0;
    }
  };
}

function actPeck() {
  const down = rand(0.08, 0.12);
  const hold = rand(0.03, 0.09);
  const up = rand(0.1, 0.16);
  const depth = rand(24, 34);
  return {
    dur: down + hold + up,
    update(b, t) {
      if (t < down) {
        b.tiltT = depth;
        b.leanT = 6;
      } else if (t < down + hold) {
        b.tiltT = depth;
      } else {
        b.tiltT = 2;
        b.leanT = 0;
      }
    },
    end(b) {
      b.tiltT = 0;
      b.leanT = 0;
    }
  };
}

function actSwallow() {
  return {
    dur: rand(0.25, 0.4),
    start(b) {
      b.tiltT = -10;
      b.syV += 3;
    },
    update() {},
    end(b) {
      b.tiltT = 0;
    }
  };
}

function actFluff() {
  return {
    dur: 0.42,
    start(b) {
      b.sxV += 6;
      b.syV -= 4;
      b.wingSpreadT = 0.5;
    },
    update(b, t) {
      // Rapid feather shake that dies out
      b.lean = Math.sin(t * 60) * 3 * (1 - t / 0.42);
    },
    end(b) {
      b.wingSpreadT = 0;
      b.lean = 0;
    }
  };
}

function actCrouch(dur = 0.1) {
  return {
    dur,
    start(b) {
      b.crouching = true;
      b.sxT = 1.14;
      b.syT = 0.82;
      b.tiltT = 8;
    },
    update() {},
    end(b) {
      b.crouching = false;
      b.sxT = 1;
      b.syT = 1;
    }
  };
}

// Ballistic hop: horizontal glide + gravity arc, legs tucked, wings flicked.
function actHop(dx, height, dur) {
  let x0 = 0;
  return {
    dur,
    start(b) {
      x0 = b.x;
      b.airborne = true;
      b.syV += 7; // launch stretch
      b.sxV -= 4;
      b.legTuckT = 1;
      b.wingSpreadT = 0.35;
      b.tiltT = -8;
    },
    update(b, t, dt, p) {
      b.x = x0 + dx * p;
      b.y = -4 * height * p * (1 - p);
      b.tiltT = -10 + p * 18; // nose up on the way up, down on the way down
    },
    end(b) {
      b.x = x0 + dx;
      b.y = 0;
      b.airborne = false;
      b.legTuckT = 0;
      b.wingSpreadT = 0;
      b.tiltT = 0;
      b.syV -= 9; // landing squash
      b.sxV += 6;
    }
  };
}

// Distance-driven walk: pulsed speed per step, pigeon head-bob, no foot skating.
function actWalk(dx, speed) {
  let x0 = 0;
  let travelled = 0;
  const total = Math.abs(dx);
  const dir = Math.sign(dx) || 1;
  return {
    dur: total / speed + 0.5,
    start(b) {
      x0 = b.x;
      travelled = 0;
      b.walking = true;
    },
    update(b, t, dt) {
      if (travelled >= total) return true;
      const stepPhase = b.stride * Math.PI;
      const sSin = Math.sin(stepPhase);
      const pulse = 0.68 + 0.32 * Math.abs(sSin);
      const ramp = Math.min(1, t / 0.14) * Math.min(1, (total - travelled) / 6 + 0.32);
      const step = Math.min(total - travelled, speed * pulse * ramp * dt);
      travelled += step;
      b.x = x0 + dir * travelled;
      b.stride += step / 10.0; // exact 1:1 ground lock for STEP_RADIUS = 5.0 (2 * 5.0 = 10.0)
      b.y = -(sSin * sSin) * 1.1; // gentle rise at mid-stance passing, lowest at contact
      // Smooth pigeon-like forward-back head rhythm instead of harsh step snaps
      b.leanT = Math.sin(stepPhase * 2) * 2.6 - 1.0;
      b.tiltT = 2.5;
      return travelled >= total;
    },
    end(b) {
      b.y = 0;
      b.leanT = 0;
      b.tiltT = 0;
      b.walking = false;
    }
  };
}

// Flutter: wings beating, a higher arc than a hop, glide down, soft landing.
function actFlutter(dx, height, dur) {
  let x0 = 0;
  return {
    dur,
    start(b) {
      x0 = b.x;
      b.airborne = true;
      b.syV += 8;
      b.legTuckT = 1;
      b.flapAmpT = 1;
      b.flapRate = rand(9, 12);
    },
    update(b, t, dt, p) {
      const e = p < 0.5 ? smooth(p * 2) * 0.5 : 0.5 + smooth((p - 0.5) * 2) * 0.5;
      b.x = x0 + dx * e;
      b.y = -height * Math.sin(Math.PI * Math.pow(p, 0.8));
      b.tiltT = p < 0.45 ? -12 : 6;
      b.flapAmpT = p < 0.55 ? 1 : 0.35; // glide in to land
      b.wingSpreadT = p < 0.55 ? 0 : 0.7;
    },
    end(b) {
      b.x = x0 + dx;
      b.y = 0;
      b.airborne = false;
      b.legTuckT = 0;
      b.flapAmpT = 0;
      b.wingSpreadT = 0;
      b.tiltT = 0;
      b.syV -= 8;
      b.sxV += 5;
    }
  };
}

/* --------------------------------------------------------------------------
   Behaviour planner: queues a short sequence of actions.
   -------------------------------------------------------------------------- */

function faceThen(b, dir, actions) {
  if (dir !== 0 && Math.sign(dir) !== b.facing) b.queue.push(actTurn());
  b.queue.push(...actions);
}

function chooseTarget(b, minStep, maxStep) {
  const r = b.maxRange;
  let dir;
  if (b.x > r * 0.5) dir = -1;
  else if (b.x < -r * 0.5) dir = 1;
  else dir = Math.random() < 0.62 ? b.facing : -b.facing; // mostly keep heading forward
  const step = rand(minStep, maxStep);
  const target = clamp(b.x + dir * step, -r, r);
  return target - b.x;
}

function planGround(b) {
  const tempo = b.tempo;
  if (prefersReducedMotion) {
    b.queue.push(actWait(rand(2, 4), { fidget: false }));
    return;
  }

  const options = b.mode === 'perch'
    ? [['idle', 30], ['glance', 26], ['peck', 16], ['hop', 14], ['turn', 8], ['fluff', 6]]
    : [['idle', 18], ['glance', 18], ['peck', 20], ['hop', 16], ['walk', 18], ['turn', 6], ['fluff', 5], ['flutter', 5]];
  const choice = pickWeighted(options);

  switch (choice) {
    case 'idle':
      b.queue.push(actWait(rand(0.8, 2.6) / tempo, { fidget: true }));
      break;
    case 'glance': {
      const n = Math.random() < 0.4 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        b.queue.push(actGlance(i % 2 === 0 ? 1 : -1, rand(0.35, 0.8) / tempo));
        b.queue.push(actWait(rand(0.08, 0.3), {}));
      }
      if (Math.random() < 0.3) b.queue.push(actTurn());
      break;
    }
    case 'peck': {
      const n = Math.floor(rand(1, 5));
      for (let i = 0; i < n; i++) {
        b.queue.push(actPeck());
        b.queue.push(actWait(rand(0.04, 0.35) / tempo, {}));
      }
      if (Math.random() < 0.45) b.queue.push(actSwallow());
      b.queue.push(actWait(rand(0.2, 0.7), { fidget: true }));
      break;
    }
    case 'hop': {
      const dx = chooseTarget(b, 10, Math.min(30, b.maxRange));
      const hops = Math.abs(dx) > 18 ? Math.floor(rand(2, 4)) : 1;
      const seq = [];
      for (let i = 0; i < hops; i++) {
        seq.push(actCrouch(rand(0.06, 0.1)));
        seq.push(actHop(dx / hops, rand(6, 11), rand(0.22, 0.3) / Math.sqrt(tempo)));
        seq.push(actWait(rand(0.04, 0.16), {}));
      }
      faceThen(b, dx, seq);
      b.queue.push(actWait(rand(0.3, 0.8), { fidget: true }));
      break;
    }
    case 'walk': {
      const dx = chooseTarget(b, 14, b.maxRange * 1.2);
      faceThen(b, dx, [actWalk(dx, rand(20, 30) * tempo)]);
      if (Math.random() < 0.5) b.queue.push(actPeck(), actWait(rand(0.1, 0.3), {}));
      break;
    }
    case 'turn':
      b.queue.push(actTurn(), actWait(rand(0.4, 1.2), { fidget: true }));
      break;
    case 'fluff':
      b.queue.push(actFluff(), actWait(rand(0.3, 0.8), { fidget: true }));
      break;
    case 'flutter': {
      const dx = chooseTarget(b, 12, b.maxRange * 0.9);
      faceThen(b, dx, [actCrouch(0.12), actFlutter(dx, rand(18, 30), rand(0.7, 1.05))]);
      b.queue.push(actWait(rand(0.3, 0.9), { fidget: true }));
      break;
    }
    default:
      b.queue.push(actWait(1, {}));
  }
}

// Pointer awareness: glance at a nearby cursor, flutter away if it gets too close.
function checkPointer(b) {
  if (prefersReducedMotion || b.mode === 'fly') return;
  if (performance.now() - pointer.t > 2500) return;
  const rect = b.el.getBoundingClientRect();
  if (!rect.width) return;
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = pointer.x - cx;
  const dy = pointer.y - cy;
  const dist = Math.hypot(dx, dy);
  const scale = rect.width / 40; // screen px per bird unit, roughly
  const fear = 42 + b.nervous * 30;

  if (dist < fear * Math.max(scale, 0.6) && !b.airborne && b.time - b.lastStartle > 2.2) {
    b.lastStartle = b.time;
    const away = dx > 0 ? -1 : 1;
    const room = away > 0 ? b.maxRange - b.x : b.maxRange + b.x;
    const jump = away * clamp(room, 10, 34);
    b.queue.length = 0;
    if (b.action && b.action.end) b.action.end(b);
    b.action = null;
    faceThen(b, jump, [actCrouch(0.05), actFlutter(jump, rand(22, 34), rand(0.6, 0.8))]);
    b.queue.push(actGlance(-away * b.facing, 0.6), actWait(rand(0.6, 1.2), { fidget: true }));
  } else if (dist < 220 && b.curious > 0.5 && !b.airborne && b.action && b.action.dur && Math.random() < 0.08) {
    // Curious glance toward the visitor (body + eyes!)
    const towards = Math.sign(dx) * b.facing;
    b.leanT = towards * 9;
    b.tiltT = dy < 0 ? -8 : 4;
    b.pupilTX = clamp((dx / 120) * b.facing, -0.75, 0.85);
    b.pupilTY = clamp(dy / 140, -0.7, 0.7);
  }
}

/* --------------------------------------------------------------------------
   Flight model: steering towards wandering targets, flap when climbing or slow,
   glide otherwise, bank into turns, animated turn-arounds.
   -------------------------------------------------------------------------- */

function updateFlight(b, dt) {
  b.retargetIn -= dt;
  const dxT = b.targetX - b.x;
  const dyT = b.targetY - b.y;
  if (b.retargetIn <= 0 || Math.hypot(dxT, dyT) < 6) {
    b.targetX = rand(-b.maxRange, b.maxRange);
    b.targetY = rand(-50, -10);
    b.retargetIn = rand(1.8, 4.2) / b.tempo;
  }

  const cruise = 26 * b.tempo;
  const desiredVx = clamp((b.targetX - b.x) * 0.9, -cruise, cruise);
  const desiredVy = clamp((b.targetY - b.y) * 0.9, -18, 14);
  const ax = (desiredVx - b.vx) * 1.4;
  b.vx += ax * dt;

  const climbing = desiredVy < -3;
  const slow = Math.abs(b.vx) < 9;
  b.flapping = climbing || slow || (b.flapping && Math.random() > 0.01);
  if (!climbing && !slow && Math.random() < 0.006) b.flapping = false;

  if (b.flapping) {
    b.vy += (desiredVy - b.vy) * 1.8 * dt;
  } else {
    b.vy += (Math.max(desiredVy, 3) - b.vy) * 0.9 * dt; // gentle sink while gliding
  }

  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.x = clamp(b.x, -b.maxRange - 8, b.maxRange + 8);
  b.y = clamp(b.y, -62, -4);

  // Crisp aerial bank turnaround when heading reverses (never flatten scaleX like paper)
  if (Math.abs(b.vx) > 4.5 && Math.sign(b.vx) !== b.facing) {
    b.facing = Math.sign(b.vx);
    b.face = b.facing;
    b.syV += 2.5;
    b.sxV -= 1.8;
    b.flapping = true;
  }

  b.tiltT = clamp(b.vy * 0.7, -16, 16) - ax * 0.05 * b.facing;
  b.flapAmpT = b.flapping ? (climbing ? 1 : 0.75) : 0;
  b.wingSpreadT = b.flapping ? 0 : 0.8;
  b.flapRate = climbing ? 10 : 8;
  b.legTuckT = 1;
}

// Dedicated friendly cursor-tracking mode (used ONLY on the Bird Collection page)
function updateCursorFollow(b, dt) {
  b.nextPointerCheck -= dt;
  if (b.nextPointerCheck <= 0) {
    b.nextPointerCheck = 0.05; // responsive 20Hz cursor rect check
    const hasPointer = pointer.t > 0 && performance.now() - pointer.t < 8000;
    if (hasPointer) {
      const rect = b.el.getBoundingClientRect();
      if (rect.width) {
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = pointer.x - cx;
        const dy = pointer.y - cy;
        const dist = Math.hypot(dx, dy);

        // Gently face the cursor with small deadzone so it doesn't flicker right on center
        if (Math.abs(dx) > 14) {
          const wantFacing = dx >= 0 ? 1 : -1;
          if (wantFacing !== b.facing && (!b.action || b.action.dur === 0)) {
            b.facing = wantFacing;
            b.face = wantFacing;
            b.syV += 3.2; // lively little perk-up hop when turning to look at you
            b.sxV -= 1.6;
          }
        }

        // Eyes track the cursor directly
        const normX = clamp((dx / Math.max(90, dist)) * b.facing, -0.85, 0.95);
        const normY = clamp(dy / Math.max(90, dist), -0.78, 0.78);
        b.pupilTX = normX;
        b.pupilTY = normY;

        // Subtle curious body lean & tilt toward the cursor
        b.leanT = clamp((dx / 240) * 10 * b.facing, -9, 9);
        b.tiltT = clamp((dy / 220) * 12, -11, 11);

        // Gently scoot slightly toward cursor within the card stage
        b.followTargetX = clamp((dx / 180) * 10, -10, 10);
      }
    } else {
      b.leanT = 0;
      b.tiltT = 0;
      b.followTargetX = 0;
    }
  }

  // Smoothly glide toward followTargetX + gentle idle breathing
  const tx = b.followTargetX || 0;
  const vx = (tx - b.x) * 4.2;
  b.x += vx * dt;
  b.walking = Math.abs(vx) > 2.2;
  if (b.walking) b.stride += Math.abs(vx * dt) / 10.0;
  const sSin = Math.sin(b.stride * Math.PI);
  b.y = b.walking ? -(sSin * sSin) * 1.0 : 0;
  b.syT = 1 + Math.sin(b.breath) * 0.018;
}

function updateBird(b, dt, followCursor = false) {
  b.time += dt;
  b.breath += dt * 2.6 * b.tempo;

  if (followCursor) {
    updateCursorFollow(b, dt);
  } else if (b.mode === 'fly') {
    updateFlight(b, dt);
  } else {
    b.nextPointerCheck -= dt;
    if (b.nextPointerCheck <= 0) {
      b.nextPointerCheck = 0.18;
      checkPointer(b);
    }

    if (!b.action) {
      if (!b.queue.length) planGround(b);
      b.action = b.queue.shift();
      b.action.t = 0;
      if (b.action.start) b.action.start(b);
    }
    const a = b.action;
    a.t += dt;
    const p = clamp(a.t / Math.max(a.dur, 0.001), 0, 1);
    const finished = a.update(b, a.t, dt, p) === true;
    if (finished || a.t >= a.dur) {
      if (a.end) a.end(b);
      b.action = null;
    }

    // Idle breathing when grounded and not crouching
    if (!b.airborne && !b.crouching) {
      b.syT = 1 + Math.sin(b.breath) * 0.018;
    }
  }

  // Springs: tilt & lean slightly underdamped, squash bouncy
  springTo(b, 'tilt', b.tiltT, 140, 15, dt);
  springTo(b, 'lean', b.leanT, 160, 16, dt);
  springTo(b, 'sx', b.sxT, 220, 11, dt);
  springTo(b, 'sy', b.syT, 220, 11, dt);
  springTo(b, 'legTuck', b.legTuckT, 260, 22, dt);
  springTo(b, 'flapAmp', b.flapAmpT, 120, 18, dt);
  springTo(b, 'wingSpread', b.wingSpreadT, 140, 16, dt);

  // Eye life: periodic organic blinking (with occasional quick double-blink) + curious pupil darts
  if (!prefersReducedMotion) {
    if (b.blinkT > 0) {
      b.blinkT -= dt;
      if (b.blinkT <= 0) {
        b.blinkT = 0;
        if (b.doubleBlink) {
          b.doubleBlink = false;
          b.nextBlink = rand(0.11, 0.18); // crisp second blink!
        } else {
          b.nextBlink = rand(1.8, 5.4) / b.tempo;
        }
      }
    } else {
      b.nextBlink -= dt;
      if (b.nextBlink <= 0) {
        b.blinkDur = rand(0.11, 0.15);
        b.blinkT = b.blinkDur;
        b.doubleBlink = Math.random() < 0.22;
      }
    }

    if (!followCursor) {
      b.nextEyeDart -= dt;
      if (b.nextEyeDart <= 0) {
        b.nextEyeDart = rand(0.9, 3.2) / b.tempo;
        b.pupilTX = Math.random() < 0.35 ? 0 : rand(-0.65, 0.75);
        b.pupilTY = Math.random() < 0.35 ? 0 : rand(-0.6, 0.55);
      }
    }
    b.pupilX += (b.pupilTX - b.pupilX) * Math.min(1, dt * 14);
    b.pupilY += (b.pupilTY - b.pupilY) * Math.min(1, dt * 14);
  }

  render(b, dt);
}

function render(b, dt) {
  // Body
  const flying = b.mode === 'fly';
  const pivot = flying ? 0 : FOOT_Y;
  b.flapPhase += dt * TAU * b.flapRate * (0.3 + b.flapAmp * 0.7);
  const flapBob = flying ? Math.sin(b.flapPhase) * 0.6 * b.flapAmp : 0;
  const faceX = Math.abs(b.face) < 0.08 ? 0.08 * Math.sign(b.face || 1) : b.face;

  b.el.setAttribute(
    'transform',
    `translate(${b.x.toFixed(2)}, ${(b.y + flapBob + pivot).toFixed(2)}) ` +
      `scale(${(faceX * b.sx * b.bodySx).toFixed(3)}, ${(b.sy * b.bodySy).toFixed(3)}) ` +
      `rotate(${(b.tilt + b.baseTilt).toFixed(1)}) skewX(${b.lean.toFixed(1)}) translate(0, ${-pivot})`
  );

  // Articulated avian legs: pelvis-centered symmetric left/right strides, flat planted stance
  // (zero foot-skating), crisp lifted swing with backward avian joint bend, and proper
  // backward aerodynamic tuck under the tail when hopping or flying.
  springTo(b, 'walkBlend', b.walking ? 1 : 0, 240, 22, dt);
  const wb = clamp(b.walkBlend, 0, 1);
  const tuck = clamp(b.legTuck, 0, 1);
  const LEG_LEN = 8;
  const STEP_RADIUS = 5.0;
  const LIFT_HEIGHT = 3.8;

  if (wb > 0.004 || tuck > 0.004) {
    b.legsAtRest = false;
    const basePhase = b.stride * Math.PI;
    for (let i = 0; i < 2; i++) {
      const leg = b.legs[i];
      if (!leg || !leg.shaft || !leg.foot) continue;

      // In side-profile walking, smoothly center the hip under the pelvis so left & right
      // steps are 100% symmetric instead of alternating wide-splits and narrow-crosses.
      const hipShift = -leg.hipX * wb;
      let fx = 0;
      let fy = LEG_LEN;
      let footAngle = 0;
      let lift = 0;

      if (wb > 0.004) {
        const u = ((basePhase + i * Math.PI) % TAU + TAU) % TAU;
        if (u < Math.PI) {
          // Stance phase: foot stays flat & locked on the ground moving +R -> -R
          const s = u / Math.PI;
          fx = STEP_RADIUS * (1 - 2 * s);
          fy = LEG_LEN - b.y; // counteracts gentle body bob so planted foot stays glued to floor
          footAngle = 0;
        } else {
          // Swing phase: foot lifts cleanly off the ground, avian joint bends back, toes relax
          const s = (u - Math.PI) / Math.PI;
          const e = s * s * (3 - 2 * s);
          const arc = Math.sin(s * Math.PI);
          fx = STEP_RADIUS * (-1 + 2 * e);
          lift = LIFT_HEIGHT * arc;
          fy = LEG_LEN - lift;
          footAngle = 20 * arc;
        }
      }

      // Blend walking pose with resting stance
      let hx = hipShift;
      let ax = hipShift + fx * wb;
      let ay = LEG_LEN + (fy - LEG_LEN) * wb;
      let fa = footAngle * wb;
      let bend = 0.4 + lift * 0.65 * wb;

      // Blend with proper backward airborne tuck (staggered slightly so both legs stay readable)
      if (tuck > 0.004) {
        const tuckX = i === 0 ? -4.8 : -3.4;
        const tuckY = i === 0 ? 4.5 : 5.0;
        const tuckAngle = i === 0 ? 38 : 34;
        hx = hx * (1 - tuck);
        ax = ax * (1 - tuck) + tuckX * tuck;
        ay = ay * (1 - tuck) + tuckY * tuck;
        fa = fa * (1 - tuck) + tuckAngle * tuck;
        bend = bend * (1 - tuck) + 2.2 * tuck;
      }

      const kx = (hx + ax) * 0.5 - bend;
      const ky = ay * 0.48;
      leg.shaft.setAttribute('d', `M${hx.toFixed(2)} 0 Q${kx.toFixed(2)} ${ky.toFixed(2)} ${ax.toFixed(2)} ${ay.toFixed(2)}`);
      leg.foot.setAttribute('transform', `translate(${ax.toFixed(2)}, ${ay.toFixed(2)}) rotate(${fa.toFixed(1)})`);
    }
  } else if (!b.legsAtRest) {
    b.legsAtRest = true;
    for (let i = 0; i < 2; i++) {
      const leg = b.legs[i];
      if (!leg || !leg.shaft || !leg.foot) continue;
      leg.shaft.setAttribute('d', 'M0 0 Q-0.4 4 0 8');
      leg.foot.setAttribute('transform', 'translate(0, 8)');
    }
  }

  // Wings
  const beat = Math.sin(b.flapPhase);
  const amp = b.flapAmp;
  const spread = b.wingSpread;
  const flapA = -6 - spread * 10 + beat * 26 * amp;
  const flapS = 1 - Math.max(0, beat) * 0.28 * amp;
  for (const w of b.flapWings) w.style.transform = `rotate(${flapA.toFixed(1)}deg) scaleY(${flapS.toFixed(3)})`;
  const beatAlt = Math.sin(b.flapPhase - 0.9);
  const flapAltA = -6 - spread * 10 + beatAlt * 26 * amp;
  for (const w of b.flapAltWings) w.style.transform = `rotate(${flapAltA.toFixed(1)}deg)`;
  const flutterA = -spread * 18 + beat * 18 * amp;
  for (const w of b.flutterWings) w.style.transform = `rotate(${flutterA.toFixed(1)}deg)`;

  // Animated blinking eyelid & live darting pupil
  if (b.eyeLid) {
    if (b.blinkT > 0) {
      const bp = 1 - b.blinkT / Math.max(b.blinkDur, 0.01); // 0 -> 1
      const close = Math.sin(bp * Math.PI); // 0 -> 1 -> 0
      const syEye = Math.max(0.06, 1 - close * 0.94);
      b.eyeLid.setAttribute('transform', `scale(1, ${syEye.toFixed(3)})`);
    } else if (b.eyeLid.hasAttribute('transform')) {
      b.eyeLid.removeAttribute('transform');
    }
  }
  if (b.eyePupil) {
    b.eyePupil.setAttribute('transform', `translate(${b.pupilX.toFixed(2)}, ${b.pupilY.toFixed(2)})`);
  }

  // Contact shadow follows the bird and shrinks/fades with altitude
  if (b.shadow) {
    const alt = Math.max(0, -b.y);
    const shrink = clamp(1 - alt / 70, 0.36, 1);
    b.shadow.setAttribute('cx', b.x.toFixed(2));
    b.shadow.setAttribute('rx', (13 * shrink * (0.9 + 0.1 * b.sx)).toFixed(1));
    b.shadow.setAttribute('opacity', ((flying ? 0.16 : 0.32) * shrink).toFixed(2));
  }
}

export function createBirdAI(viewportEl, options = {}) {
  const followCursor = Boolean(options.followCursor);
  const modalFollowCursor = Boolean(options.modalFollowCursor || options.followCursor);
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
            if (entry.isIntersecting) activeNodes.add(entry.target);
            else activeNodes.delete(entry.target);
          }
        },
        { root: viewportEl || null, rootMargin: '0px 320px 0px 320px', threshold: 0 }
      );
      rootContainer.querySelectorAll('.pano-node').forEach((node) => observer.observe(node));
    }
  }

  function refresh(rootContainer) {
    if (!rootContainer) return;
    setupObserver(rootContainer);
    const list = [];
    rootContainer.querySelectorAll('.kz-bird-actor').forEach((el) => {
      list.push({ agent: createBirdAgent(el), node: el.closest('.pano-node') });
    });
    agents = list;
  }

  let modalAgents = [];
  function refreshModal(modalContainer) {
    if (!modalContainer) {
      modalAgents = [];
      return;
    }
    const list = [];
    modalContainer.querySelectorAll('.kz-bird-actor').forEach((el) => list.push(createBirdAgent(el)));
    modalAgents = list;
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    for (let i = 0; i < agents.length; i++) {
      const item = agents[i];
      if (!item.node || !observer || activeNodes.has(item.node)) updateBird(item.agent, dt, followCursor);
    }
    for (let i = 0; i < modalAgents.length; i++) updateBird(modalAgents[i], dt, modalFollowCursor);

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
