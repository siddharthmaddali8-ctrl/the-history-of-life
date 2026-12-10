---
name: code-film
description: >-
  Use this skill when creating lightweight, self-contained 10 to 30 second
  HTML, SVG, and Canvas animations, generative motion pieces, procedural hero
  visuals, or zero-dependency interactive code films.
---

# Code Film (Lightweight 10–30s HTML / SVG / Canvas Animations)

Produce crisp, self-contained, 60fps 10–30 second animated visual stories using pure HTML, SVG, and HTML5 Canvas with minimal or zero external dependencies.

## When to Use

- Lightweight hero background visuals, animated diagrams, logo stingers, and explainer loops
- Self-contained 10–30s storyboarded motion pieces that run directly in any browser
- Procedural particle systems, kinetic SVG line-drawing, morphing shapes, and generative art

## Production Structure

### 1. Deterministic Time Clock
- Drive the entire 10–30s sequence from a single normalized clock (`t` in seconds, `0 <= t <= duration`) so the piece supports **Play / Pause / Scrub / Loop** and never drifts across frame rates:
  ```js
  const DURATION = 18; // seconds
  let elapsed = 0;
  let lastTs = null;
  function tick(ts) {
    if (lastTs !== null) elapsed = (elapsed + Math.min((ts - lastTs) / 1000, 0.05)) % DURATION;
    lastTs = ts;
    render(elapsed);
    rafId = requestAnimationFrame(tick);
  }
  ```
- Define explicit **acts/beats** (e.g., `0–4s` Setup, `4–11s` Transformation, `11–16s` Climax, `16–18s` Resolve & Loop) using clamped normalized helpers `progress(t, start, end)` and custom cubic-bezier / damped-spring easing.

### 2. Rendering Technology Choice
- **SVG**: Crisp vector illustrations, path-drawing (`stroke-dashoffset`), masked typography, and geometric iconography. Keep DOM node count lean and animate `<g>` transforms rather than mutating layout attributes.
- **HTML5 2D Canvas**: High-count particles, glow trails, fluid waves, starfields, and grain overlays. Always scale backing store by `Math.min(window.devicePixelRatio || 1, 2)` and handle `ResizeObserver`.
- **Hybrid (Canvas + SVG/HTML)**: Canvas for atmospheric background/particles + SVG/HTML for sharp foreground vector subjects and typography.

### 3. Performance & Accessibility
- Pause `requestAnimationFrame` automatically when `document.hidden` is true or the container is offscreen (`IntersectionObserver`).
- Respect `prefers-reduced-motion: reduce`: render a single composed keyframe (`t = KEYFRAME_T`) and provide an optional Play button.
- Keep asset footprint tiny: inline SVG paths, procedural gradients, and zero heavy video downloads.

## Verification Checklist

- [ ] Single deterministic timeline (`t` in seconds) with clear beat structure
- [ ] Smooth 60fps with DPR capped at `2` and offscreen/tab-hidden pausing
- [ ] Clean loop transition back to `t = 0` (or intentional hold at end)
- [ ] Static keyframe fallback under `prefers-reduced-motion: reduce`
