---
description: Default frontend stack, 60fps motion engineering, 3D workflow, and accessibility rules for landing pages and web apps in this workspace.
---

# Workspace Frontend, Motion & 3D Engineering Rules

## 1. Default Web & Motion Stack

When scaffolding or building new landing pages, marketing sites, or interactive web applications, default to:

- **Framework & Styling**: React + Tailwind CSS
- **UI & Component Motion**: Motion (`motion` / Framer Motion) for springs, layout transitions (`layoutId`), and interruptible gestures
- **Scroll Choreography & Timelines**: GSAP (`gsap` + `ScrollTrigger`) paired with **Lenis** (`lenis`) for smooth scrolling and pinned/scrubbed storytelling
- **3D & Spatial Web (when 3D is requested)**: Three.js (`three`), React Three Fiber (`@react-three/fiber`, `@react-three/drei`), or Spline (`@splinetool/react-spline`)

> **Existing Project Note**: If working inside an existing zero-build vanilla HTML/CSS/JS site (such as the current *The History of Life* static panorama), preserve its existing architecture unless the user explicitly asks to migrate to React + Tailwind.

## 2. 60fps Motion & Performance Guardrails

- Animate **GPU-composited properties only** (`transform`, `opacity`, `clip-path`). Avoid animating layout-triggering properties (`width`, `height`, `top`, `left`, `margin`).
- Keep functional UI micro-interactions crisp (**120–250ms**, strong ease-out or spring physics) and always mid-flight interruptible.
- Sync Lenis cleanly with GSAP's ticker (`gsap.ticker.add`) and never trigger React re-renders inside `requestAnimationFrame` or `useFrame` loops (mutate refs/motion values directly).
- Cap WebGL/Canvas device pixel ratio at `2` (`dpr={[1, 2]}`), lazy-load heavy 3D assets, and pause offscreen/background animations via `IntersectionObserver` and `document.hidden`.

## 3. Accessibility (`prefers-reduced-motion`)

- **Always** respect `prefers-reduced-motion: reduce`:
  - Disable Lenis smooth-scroll hijacking and pinned scroll-scrubbed parallax.
  - Replace spatial translations/rotations with subtle opacity crossfades or instant state changes.
  - Pause continuous 3D camera movement, canvas loops, and background videos with a crisp static fallback/poster.

## 4. Available Local Motion & 3D Skills

Activate the matching skill under `.agents/skills/` when relevant:

- `3d-web-experience`: Three.js, React Three Fiber, Spline, camera-driven 3D scenes & shaders
- `emil-kowalski-motion`: Purposeful UI motion, spring physics, custom easing, accessible state transitions
- `apple-fluid-interactions`: Interruptible gestures, scroll-linked depth, tactile micro-interactions
- `remotion-motion-graphics`: Programmatic React motion graphics & animated hero loops
- `code-film`: Lightweight 10–30s HTML, SVG, and Canvas animations
