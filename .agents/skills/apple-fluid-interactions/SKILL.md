---
name: apple-fluid-interactions
description: >-
  Use this skill when building Apple-grade fluid web interfaces with interruptible
  gestures, rubber-banding, scroll-linked depth/parallax, sticky storytelling sections,
  glassmorphic surfaces, and tactile micro-interactions.
---

# Apple-Style Fluid Interactions

Design interfaces that feel physically continuous, interruptible, and directly manipulated—where scrolling, dragging, and hovering respond immediately with realistic momentum and depth.

## Core Patterns

### 1. Interruptible Physics & Gestures
- Use spring-driven motion values (`useMotionValue`, `useSpring`) rather than fixed-duration keyframes for draggable sheets, cards, magnetic controls, and hover lifts.
- Support **rubber-banding** past drag boundaries (`dragElastic={0.18}`) and velocity-aware snap points so flicking a drawer or carousel respects gesture momentum.
- Never lock user input during a transition; any ongoing animation must redirect smoothly when the user scrolls or taps again.

### 2. Scroll-Linked Storytelling & Depth
- Pair **Lenis** smooth scroll with **GSAP + ScrollTrigger** (`scrub: true` or `scrub: 0.6`) or Motion's `useScroll` + `useTransform` for sticky product-reveal chapters.
- Layer foreground, midground, and background planes with subtle differential scale (`1.0 -> 1.06`), opacity, and translateY—avoid excessive parallax that causes motion sickness.
- Pin hero/storytelling stages cleanly with `ScrollTrigger.create({ pin: true, anticipatePin: 1 })` and explicit vertical scroll budgets (`+=200%`).

### 3. Tactile Surfaces & Visual Polish
- Combine crisp `1px` inner highlights (`ring-1 ring-white/15`), subtle translucent blur (`backdrop-blur-xl`), and smooth specular hover sheen tracking pointer coordinates via CSS custom properties (`--mx`, `--my`).
- Keep typography tight and high-contrast; animate headline reveals with masked line-clipping (`overflow: hidden` + `translateY(100%) -> 0%`) staggered by `40–60ms`.

### 4. Performance & Accessibility
- Sync Lenis's `raf` loop cleanly with GSAP's ticker (`gsap.ticker.add`) and disable `gsap.ticker.lagSmoothing(0)` when driving ScrollTrigger.
- Under `prefers-reduced-motion: reduce`, disable Lenis smooth-scroll hijacking, unpin scroll-scrubbed animations into clean static sections, and keep all content immediately readable.

## Verification Checklist

- [ ] Smooth scroll never fights native touchpad/trackpad momentum or keyboard/anchor navigation
- [ ] All gestures and hover states are mid-flight interruptible
- [ ] Sticky/pinned sections recalculate cleanly on viewport resize (`ScrollTrigger.refresh()`)
- [ ] `prefers-reduced-motion` yields a clean, fully readable static layout
