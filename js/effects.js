// Scroll-Reactive Cosmic Effects Engine (Meteors, Parallax Stars, Nebulae & Era Particles)
// Renders a live 60fps Kurzgesagt-inspired atmospheric canvas behind the horizontal panorama.

const ERA_THEMES = {
  'fire-dawn': {
    nebula1: 'rgba(255, 107, 43, 0.16)',
    nebula2: 'rgba(255, 184, 0, 0.12)',
    meteorColors: ['#FFB800', '#FF6B2B', '#FF3D68'],
    particleColor: '#FF8C42',
    particleMode: 'embers'
  },
  neolithic: {
    nebula1: 'rgba(0, 224, 122, 0.14)',
    nebula2: 'rgba(124, 255, 107, 0.10)',
    meteorColors: ['#7CFF6B', '#00E07A', '#FFB800'],
    particleColor: '#7CFF6B',
    particleMode: 'fireflies'
  },
  'bronze-age': {
    nebula1: 'rgba(255, 184, 0, 0.15)',
    nebula2: 'rgba(255, 110, 64, 0.11)',
    meteorColors: ['#FFE066', '#FFB800', '#FF6B2B'],
    particleColor: '#FFE066',
    particleMode: 'dust'
  },
  classical: {
    nebula1: 'rgba(255, 77, 121, 0.15)',
    nebula2: 'rgba(155, 92, 255, 0.12)',
    meteorColors: ['#FF4D79', '#FFB800', '#6BF0FF'],
    particleColor: '#FF85A1',
    particleMode: 'fireflies'
  },
  medieval: {
    nebula1: 'rgba(155, 92, 255, 0.16)',
    nebula2: 'rgba(58, 134, 255, 0.12)',
    meteorColors: ['#C49BFF', '#9B5CFF', '#00F5D4'],
    particleColor: '#C49BFF',
    particleMode: 'sparkles'
  },
  renaissance: {
    nebula1: 'rgba(0, 212, 230, 0.15)',
    nebula2: 'rgba(107, 240, 255, 0.10)',
    meteorColors: ['#6BF0FF', '#00D4E6', '#FFB800'],
    particleColor: '#6BF0FF',
    particleMode: 'sparkles'
  },
  industrial: {
    nebula1: 'rgba(255, 140, 66, 0.15)',
    nebula2: 'rgba(255, 209, 102, 0.10)',
    meteorColors: ['#FFD166', '#FF8C42', '#00D4E6'],
    particleColor: '#FFD166',
    particleMode: 'embers'
  },
  'atomic-flight': {
    nebula1: 'rgba(255, 61, 104, 0.16)',
    nebula2: 'rgba(0, 212, 230, 0.12)',
    meteorColors: ['#FF3D68', '#00F5D4', '#FFE066'],
    particleColor: '#FF7B9C',
    particleMode: 'warp'
  },
  'space-digital': {
    nebula1: 'rgba(58, 134, 255, 0.17)',
    nebula2: 'rgba(114, 239, 221, 0.12)',
    meteorColors: ['#72EFDD', '#3A86FF', '#F15BB5'],
    particleColor: '#72EFDD',
    particleMode: 'warp'
  },
  hypermodern: {
    nebula1: 'rgba(0, 245, 212, 0.16)',
    nebula2: 'rgba(241, 91, 181, 0.14)',
    meteorColors: ['#00F5D4', '#F15BB5', '#FFB800'],
    particleColor: '#00F5D4',
    particleMode: 'warp'
  }
};

export function createCosmicEffects(canvas) {
  if (!canvas) {
    return {
      onScroll: () => {},
      setEra: () => {},
      spawnBurst: () => {},
      setEnabled: () => {},
      destroy: () => {}
    };
  }

  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let enabled = true;
  let rafId = null;
  let currentEra = 'fire-dawn';
  let scrollX = 0;
  let scrollVelocity = 0;
  let lastAmbientMeteor = 0;

  // Parallax stars (3 depth layers)
  const stars = [];
  // Floating distant Kurzgesagt planets / moons
  const celestialBodies = [];
  // Active falling meteors / shooting stars
  const meteors = [];
  // Impact / trail sparks
  const sparks = [];
  // Ambient era-specific floating particles
  const ambientParticles = [];

  function initEntities() {
    stars.length = 0;
    const starColors = ['#FFFFFF', '#B8EEFF', '#FFE6A7', '#FF99C8', '#A8FFDB'];
    for (let i = 0; i < 160; i++) {
      const layer = i < 70 ? 0 : i < 125 ? 1 : 2;
      stars.push({
        x: Math.random() * 2400,
        y: Math.random() * 0.78,
        r: layer === 0 ? 0.9 + Math.random() * 0.9 : layer === 1 ? 1.4 + Math.random() * 1.1 : 2.1 + Math.random() * 1.3,
        parallax: layer === 0 ? 0.04 : layer === 1 ? 0.11 : 0.22,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.025,
        color: starColors[i % starColors.length]
      });
    }

    celestialBodies.length = 0;
    const bodySpecs = [
      { x: 320, y: 0.22, r: 34, c1: '#FF6B2B', c2: '#9B2226', ring: false, p: 0.06 },
      { x: 960, y: 0.18, r: 44, c1: '#3A86FF', c2: '#1D3557', ring: true, ringColor: '#00F5D4', p: 0.08 },
      { x: 1620, y: 0.25, r: 28, c1: '#FF4D79', c2: '#7209B7', ring: false, p: 0.05 },
      { x: 2280, y: 0.16, r: 52, c1: '#FFB800', c2: '#E76F51', ring: true, ringColor: '#FFE066', p: 0.07 },
      { x: 2950, y: 0.24, r: 32, c1: '#00F5D4', c2: '#0077B6', ring: false, p: 0.09 }
    ];
    bodySpecs.forEach((b) => celestialBodies.push(b));

    ambientParticles.length = 0;
    for (let i = 0; i < 42; i++) {
      ambientParticles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.25 - Math.random() * 0.55,
        r: 1.4 + Math.random() * 2.8,
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnMeteor(boost = 0, dirBias = 0) {
    if (!enabled || meteors.length > 26) return;
    const theme = ERA_THEMES[currentEra] || ERA_THEMES['fire-dawn'];
    const color = theme.meteorColors[Math.floor(Math.random() * theme.meteorColors.length)];

    // Meteors streak diagonally down-left or down-right depending on scroll direction
    const goingLeft = dirBias === 0 ? Math.random() > 0.35 : dirBias > 0;
    const startX = goingLeft
      ? width * (0.25 + Math.random() * 0.85)
      : width * (-0.1 + Math.random() * 0.85);
    const startY = -20 + Math.random() * (height * 0.35);

    const speed = 7 + Math.random() * 6 + Math.min(boost * 0.14, 12);
    const angle = goingLeft
      ? (Math.PI * 0.62) + (Math.random() - 0.5) * 0.22
      : (Math.PI * 0.38) + (Math.random() - 0.5) * 0.22;

    const isBigFireball = Math.random() < 0.24 + Math.min(boost * 0.008, 0.25);

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      length: isBigFireball ? 120 + Math.random() * 90 : 65 + Math.random() * 65,
      size: isBigFireball ? 4.2 + Math.random() * 2.2 : 2.1 + Math.random() * 1.4,
      color,
      life: 1.0,
      decay: 0.012 + Math.random() * 0.01,
      isBig: isBigFireball
    });
  }

  function spawnSpark(x, y, color, count = 4) {
    for (let i = 0; i < count; i++) {
      if (sparks.length > 140) break;
      const a = Math.random() * Math.PI * 2;
      const sp = 0.8 + Math.random() * 2.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 1.2 + Math.random() * 2.2,
        color,
        life: 1.0,
        decay: 0.025 + Math.random() * 0.03
      });
    }
  }

  function drawNebulae(theme) {
    const shift1 = -((scrollX * 0.05) % (width * 1.4));
    const shift2 = -((scrollX * 0.09) % (width * 1.6));

    const drawBlob = (cx, cy, radius, color) => {
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, radius);
      grad.addColorStop(0, color);
      grad.addColorStop(1, 'rgba(9, 19, 36, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    drawBlob(((shift1 + width * 0.3) % (width * 1.4) + width * 1.4) % (width * 1.4) - width * 0.2, height * 0.24, Math.max(width * 0.34, 280), theme.nebula1);
    drawBlob(((shift2 + width * 0.85) % (width * 1.6) + width * 1.6) % (width * 1.6) - width * 0.2, height * 0.36, Math.max(width * 0.3, 240), theme.nebula2);
  }

  function drawCelestialBodies() {
    const wrapW = 3400;
    for (const b of celestialBodies) {
      const sx = (((b.x - scrollX * b.p) % wrapW) + wrapW) % wrapW - 120;
      if (sx < -120 || sx > width + 120) continue;
      const sy = b.y * height;

      ctx.save();
      ctx.globalAlpha = 0.28;

      if (b.ring) {
        ctx.strokeStyle = b.ringColor;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(sx, sy, b.r * 1.85, b.r * 0.45, -0.24, 0, Math.PI * 2);
        ctx.stroke();
      }

      const g = ctx.createLinearGradient(sx - b.r, sy - b.r, sx + b.r, sy + b.r);
      g.addColorStop(0, b.c1);
      g.addColorStop(1, b.c2);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, b.r, 0, Math.PI * 2);
      ctx.fill();

      // Subtle crescent highlight
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.beginPath();
      ctx.arc(sx - b.r * 0.25, sy - b.r * 0.25, b.r * 0.52, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function drawStars(now) {
    const wrapW = 2400;
    const warpStretch = Math.min(Math.abs(scrollVelocity) * 0.45, 28);

    for (const s of stars) {
      const sx = (((s.x - scrollX * s.parallax) % wrapW) + wrapW) % wrapW;
      if (sx > width + 30) continue;
      const sy = s.y * height;
      const twinkle = 0.42 + 0.58 * Math.sin(now * 0.002 * s.speed * 60 + s.phase);

      ctx.save();
      ctx.globalAlpha = twinkle * 0.85;
      ctx.fillStyle = s.color;

      if (warpStretch > 3 && s.parallax > 0.1) {
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.r * 0.9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + (scrollVelocity > 0 ? warpStretch : -warpStretch), sy);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawAmbientParticles(theme, now) {
    const mode = theme.particleMode;
    for (const p of ambientParticles) {
      // Shift slightly opposite to scroll velocity for depth
      p.x += (p.vx - scrollVelocity * 0.018) / Math.max(width, 600);
      p.y += p.vy / Math.max(height, 600);

      if (p.y < -0.04) {
        p.y = 1.04;
        p.x = Math.random();
      }
      if (p.x < -0.04) p.x = 1.04;
      if (p.x > 1.04) p.x = -0.04;

      const px = p.x * width;
      const py = p.y * height;
      const pulse = 0.55 + 0.45 * Math.sin(now * 0.003 + p.phase);

      ctx.save();
      ctx.globalAlpha = p.alpha * pulse;
      ctx.fillStyle = theme.particleColor;

      if (mode === 'embers' || mode === 'fireflies') {
        ctx.shadowColor = theme.particleColor;
        ctx.shadowBlur = 10;
      }

      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function updateAndDrawMeteors() {
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.life -= m.decay;

      // Shed tiny Kurzgesagt embers along meteor trail
      if (m.isBig && Math.random() < 0.45) {
        spawnSpark(m.x, m.y, m.color, 1);
      }

      if (m.life <= 0 || m.y > height + 100 || m.x < -200 || m.x > width + 200) {
        if (m.isBig && m.y < height * 0.88) {
          spawnSpark(m.x, m.y, m.color, 6);
        }
        meteors.splice(i, 1);
        continue;
      }

      const speed = Math.hypot(m.vx, m.vy) || 1;
      const tx = m.x - (m.vx / speed) * m.length;
      const ty = m.y - (m.vy / speed) * m.length;

      ctx.save();
      ctx.globalAlpha = Math.max(0, m.life);

      // Glowing tapered gradient tail
      const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.22, m.color);
      grad.addColorStop(1, 'rgba(9, 19, 36, 0)');

      ctx.strokeStyle = grad;
      ctx.lineWidth = m.size * 1.45;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(m.x, m.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      // Bright meteor head glow
      ctx.shadowColor = m.color;
      ctx.shadowBlur = m.isBig ? 18 : 10;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.size * 0.85, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function updateAndDrawSparks() {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.03;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    ctx.clearRect(0, 0, width, height);

    if (!enabled) return;

    const theme = ERA_THEMES[currentEra] || ERA_THEMES['fire-dawn'];
    drawNebulae(theme);
    drawCelestialBodies();
    drawStars(now);
    drawAmbientParticles(theme, now);
    updateAndDrawMeteors();
    updateAndDrawSparks();

    // Gentle ambient meteor every ~2.2 seconds
    if (now - lastAmbientMeteor > 2100 + Math.random() * 1400) {
      lastAmbientMeteor = now;
      spawnMeteor(2, 0);
    }

    // Smoothly decay scroll velocity
    scrollVelocity *= 0.9;
    if (Math.abs(scrollVelocity) < 0.05) scrollVelocity = 0;
  }

  resize();
  initEntities();
  window.addEventListener('resize', resize);
  rafId = requestAnimationFrame(tick);

  // Trigger a welcoming opening meteor pair
  setTimeout(() => {
    spawnMeteor(8, 1);
    setTimeout(() => spawnMeteor(5, 1), 350);
  }, 400);

  return {
    onScroll(newScrollX, deltaX) {
      scrollX = newScrollX;
      scrollVelocity = deltaX;
      const speed = Math.abs(deltaX);
      // Spawn reactive falling meteors when scrolling side-to-side!
      if (enabled && speed > 4 && Math.random() < Math.min(0.18 + speed * 0.015, 0.75)) {
        spawnMeteor(speed, deltaX);
      }
    },
    setEra(eraId) {
      if (eraId && eraId !== currentEra) {
        currentEra = eraId;
        // Celebrate entering a new era with a dramatic meteor streak!
        if (enabled) {
          spawnMeteor(14, 1);
          setTimeout(() => spawnMeteor(10, 1), 160);
        }
      }
    },
    spawnBurst(count = 4) {
      if (!enabled) return;
      for (let i = 0; i < count; i++) {
        setTimeout(() => spawnMeteor(16, 1), i * 110);
      }
    },
    setEnabled(val) {
      enabled = Boolean(val);
      if (!enabled) {
        meteors.length = 0;
        sparks.length = 0;
        ctx.clearRect(0, 0, width, height);
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}
