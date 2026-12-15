// Kurzgesagt Celestial Custom Cursor
// 60fps GPU-composited pointer core + damped orbital ring + interactive hover morph + click spark
// Automatically disables on touch devices and respects prefers-reduced-motion.

function injectCursorStyles() {
  if (typeof document === 'undefined' || document.getElementById('kz-custom-cursor-styles')) return;
  const style = document.createElement('style');
  style.id = 'kz-custom-cursor-styles';
  style.textContent = `
    @media (hover: hover) and (pointer: fine) {
      body.kz-cursor-active,
      body.kz-cursor-active a,
      body.kz-cursor-active button,
      body.kz-cursor-active [role="button"],
      body.kz-cursor-active .pano-node,
      body.kz-cursor-active .kz-wm-pin {
        cursor: none !important;
      }
      body.kz-cursor-active input,
      body.kz-cursor-active textarea,
      body.kz-cursor-active select {
        cursor: text !important;
      }
    }

    .kz-cur-ring,
    .kz-cur-core,
    .kz-cur-pulse {
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 99999;
      opacity: 0;
      will-change: transform, opacity;
    }

    .kz-cur-ring {
      width: 34px;
      height: 34px;
      margin-left: -17px;
      margin-top: -17px;
      border-radius: 50%;
      border: 2px solid rgba(77, 199, 235, 0.78);
      box-shadow: inset 0 0 0 1px rgba(255, 247, 220, 0.16);
      transition:
        width 0.18s cubic-bezier(0.22, 1, 0.36, 1),
        height 0.18s cubic-bezier(0.22, 1, 0.36, 1),
        margin 0.18s cubic-bezier(0.22, 1, 0.36, 1),
        border-color 0.18s ease,
        background 0.18s ease,
        opacity 0.2s ease;
    }

    .kz-cur-core {
      width: 10px;
      height: 10px;
      margin-left: -5px;
      margin-top: -5px;
      border-radius: 50%;
      background: #fff7dc;
      box-shadow: 0 0 0 2px rgba(255, 200, 87, 0.85), 0 2px 8px rgba(4, 10, 28, 0.55);
      transition:
        transform 0.12s ease,
        background 0.15s ease,
        opacity 0.2s ease;
    }

    .kz-cur-pulse {
      width: 24px;
      height: 24px;
      margin-left: -12px;
      margin-top: -12px;
      border-radius: 50%;
      border: 2px solid #ffc857;
    }

    /* Interactive hover state: orbital ring expands & shifts to Kurzgesagt coral-gold */
    .kz-cur-ring.is-hover {
      width: 48px;
      height: 48px;
      margin-left: -24px;
      margin-top: -24px;
      border-color: #ff5e7e;
      background: rgba(255, 94, 126, 0.1);
    }

    .kz-cur-ring.is-diorama {
      width: 56px;
      height: 56px;
      margin-left: -28px;
      margin-top: -28px;
      border-color: #ffc857;
      border-style: dashed;
      background: rgba(255, 200, 87, 0.08);
    }

    .kz-cur-ring.is-down {
      width: 26px;
      height: 26px;
      margin-left: -13px;
      margin-top: -13px;
      border-color: #00f5d4;
    }

    .kz-cur-ring.is-text {
      opacity: 0 !important;
    }

    @media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
      .kz-cur-ring,
      .kz-cur-core,
      .kz-cur-pulse {
        display: none !important;
      }
    }
  `;
  document.head.appendChild(style);
}

export function initCustomCursor() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduced) return;

  injectCursorStyles();

  const ring = document.createElement('div');
  ring.className = 'kz-cur-ring';
  const core = document.createElement('div');
  core.className = 'kz-cur-core';
  const pulse = document.createElement('div');
  pulse.className = 'kz-cur-pulse';

  document.body.append(ring, core, pulse);
  document.body.classList.add('kz-cursor-active');

  let targetX = -100;
  let targetY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;
  let rafId = 0;

  const tick = () => {
    ringX += (targetX - ringX) * 0.24;
    ringY += (targetY - ringY) * 0.24;

    core.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

    if (Math.abs(targetX - ringX) > 0.2 || Math.abs(targetY - ringY) > 0.2) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        core.style.opacity = '1';
        ring.style.opacity = '1';
      }

      const target = e.target;
      const isText = Boolean(target?.closest?.('input, textarea, select'));
      const isDiorama = Boolean(target?.closest?.('.pano-node, .kz-wm-pin'));
      const isInteractive = Boolean(target?.closest?.('a, button, [role="button"], .era-pill, .minimap-scrubber'));

      ring.classList.toggle('is-text', isText);
      core.style.opacity = isText ? '0' : '1';
      ring.classList.toggle('is-diorama', !isText && isDiorama);
      ring.classList.toggle('is-hover', !isText && !isDiorama && isInteractive);

      if (!rafId) rafId = requestAnimationFrame(tick);
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', (e) => {
    if (!visible || (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen')) return;
    ring.classList.add('is-down');
    pulse.animate(
      [
        { transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.45)`, opacity: 0.9 },
        { transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(1.75)`, opacity: 0 }
      ],
      { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  });

  window.addEventListener('pointerup', () => {
    ring.classList.remove('is-down');
  });

  document.addEventListener('mouseleave', () => {
    visible = false;
    core.style.opacity = '0';
    ring.style.opacity = '0';
  });
}
