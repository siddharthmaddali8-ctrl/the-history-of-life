---
name: remotion-motion-graphics
description: >-
  Use this skill when creating programmatic React motion graphics, deterministic
  frame-based video compositions, animated hero loops, product explainers, or
  renderable MP4/WebM assets using Remotion.
---

# Remotion Programmatic Motion Graphics

Build deterministic, frame-accurate motion graphics and animated hero video loops in React using Remotion (`remotion`, `@remotion/player`).

## When to Use

- Programmatic marketing videos, feature demos, social teasers, and data-driven explainers
- Deterministic, seamlessly looping hero animations embedded via `@remotion/player` or rendered to MP4/WebM/GIF
- Typography choreography, kinetic titles, UI mockups, and synchronized audio-visual timelines

## Core Patterns

### 1. Frame-Driven Determinism (Never Wall-Clock)
- Drive **all** motion from `useCurrentFrame()` and `useVideoConfig()` (`fps`, `durationInFrames`, `width`, `height`).
- Never use `CSS transitions`, `CSS @keyframes`, `setTimeout`, or `Math.random()` (use `random(seed)` from `remotion`) inside a Remotion composition—otherwise frame-by-frame rendering will drift or flicker.

### 2. Timing, Springs & Interpolation
- Use `spring({ frame, fps, config: { damping: 200 } })` for clean, bounce-free UI reveals, or `{ damping: 14, stiffness: 180 }` for lively kinetic emphasis.
- Use `interpolate(frame, [start, end], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1) })` for precise timeline tracks.
- Structure scenes cleanly with `<Sequence from={...} durationInFrames={...}>` and `<Series>` so every beat is modular and easy to re-time.

### 3. Seamless Hero Loops & Web Embedding
- For website hero loops, either:
  - Render to optimized **MP4 (H.264)** + **WebM (VP9)** with `autoPlay muted loop playsInline` and a static `poster` image, OR
  - Embed interactively with `@remotion/player` when live user props/data drive the composition.
- Ensure loop continuity by returning animated parameters to their exact `frame === 0` state at `frame === durationInFrames` (e.g., periodic `Math.sin(2 * Math.PI * t)`).

### 4. Accessibility
- Respect `prefers-reduced-motion: reduce`: pause looping hero videos/players on initial load and show a clean static poster frame with an optional play toggle.

## Useful Commands

```bash
# Scaffold a new Remotion studio project
npx create-video@latest

# Preview in Remotion Studio
npx remotion studio

# Render a composition to MP4
npx remotion render src/index.ts MainComp out/hero.mp4 --codec=h264
```

## Verification Checklist

- [ ] Zero CSS transitions/keyframes or unseeded randomness inside compositions
- [ ] All `interpolate()` calls clamp extrapolation bounds
- [ ] Loop start and end frames match seamlessly when building hero loops
- [ ] Web embeds provide a poster frame and respect `prefers-reduced-motion`
