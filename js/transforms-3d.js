// Layered 3D Perspective, Z-Plane Depth & Scroll-Lean Controller
// Implements shared-container perspective, isolated preserve-3d layers,
// smooth rAF-throttled pointer tilt on modal hero dioramas, and damped
// horizontal scroll-velocity 3D lean on the panorama timeline.

export function init3DTransforms({ timelineRoot, modalHeroEl, eggStageEl } = {}) {
  if (typeof window === 'undefined') return;
  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Damped Horizontal Scroll-Velocity 3D Lean on the Panorama Stage
  if (timelineRoot) {
    let lastScrollLeft = timelineRoot.scrollLeft;
    let targetLean = 0;
    let currentLean = 0;
    let rafId = 0;

    const tickLean = () => {
      if (prefersReduced()) {
        currentLean = 0;
        targetLean = 0;
        timelineRoot.style.setProperty('--scroll-lean', '0deg');
        rafId = 0;
        return;
      }
      currentLean += (targetLean - currentLean) * 0.16;
      targetLean *= 0.84;
      if (Math.abs(currentLean) < 0.04 && Math.abs(targetLean) < 0.04) {
        currentLean = 0;
        timelineRoot.style.setProperty('--scroll-lean', '0deg');
        rafId = 0;
        return;
      }
      timelineRoot.style.setProperty('--scroll-lean', `${currentLean.toFixed(2)}deg`);
      rafId = requestAnimationFrame(tickLean);
    };

    timelineRoot.addEventListener(
      'scroll',
      () => {
        if (prefersReduced()) return;
        const nowLeft = timelineRoot.scrollLeft;
        const dx = nowLeft - lastScrollLeft;
        lastScrollLeft = nowLeft;
        // Lean slightly into the direction of horizontal travel (max ±4.2deg)
        targetLean = Math.max(-4.2, Math.min(4.2, -dx * 0.085));
        if (!rafId) rafId = requestAnimationFrame(tickLean);
      },
      { passive: true }
    );
  }

  // 2. Smooth Pointer-Driven 3D Tilt on Modal Hero Diorama & Easter Egg Stage
  function bindStage3D(container, maxDeg = 7.5) {
    if (!container) return;
    let pending = null;
    let raf = 0;

    const flush = () => {
      raf = 0;
      if (!pending || prefersReduced()) return;
      const { clientX, clientY } = pending;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((clientY - rect.top) / rect.height - 0.5) * 2;
      container.style.setProperty('--m-rx', `${(-ny * maxDeg).toFixed(2)}deg`);
      container.style.setProperty('--m-ry', `${(nx * maxDeg).toFixed(2)}deg`);
    };

    container.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      pending = { clientX: e.clientX, clientY: e.clientY };
      if (!raf) raf = requestAnimationFrame(flush);
    });

    container.addEventListener('pointerleave', () => {
      pending = null;
      container.style.setProperty('--m-rx', '0deg');
      container.style.setProperty('--m-ry', '0deg');
    });
  }

  bindStage3D(modalHeroEl, 7.5);
  bindStage3D(eggStageEl, 9);
}
