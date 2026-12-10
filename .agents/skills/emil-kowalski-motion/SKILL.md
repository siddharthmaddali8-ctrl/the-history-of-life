---
name: emil-kowalski-motion
description: >-
  Use this skill when designing or refining UI animations, micro-interactions,
  spring physics, custom easing curves, layout transitions, drawers, toasts, or
  accessible state transitions in React and CSS following Emil Kowalski's UI motion principles.
---

# Purposeful UI Motion (Emil Kowalski Principles)

Craft fast, restrained, tactile UI motion that clarifies state changes, feels responsive to human input, and stays out of the user's way.

## Core Principles

1. **Purpose Over Decoration**: Every animation must explain spatial continuity, confirm an action, or guide focus. Never animate static content just to add movement.
2. **Speed & Responsiveness**:
   - Frequent micro-interactions (buttons, toggles, tooltips, menus): **120–200ms**.
   - Drawers, modals, popovers, layout shifts: **200–320ms**.
   - Rarely exceed **400ms** for functional UI; sluggish transitions make apps feel broken.
3. **Strong Deceleration (Ease-Out)**:
   - Prefer `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)` for entrances and state transitions so elements arrive quickly and settle smoothly.
   - Use **springs** (`type: "spring"`, e.g. `stiffness: 420, damping: 32, mass: 0.8` or visual duration + bounce `bounce: 0.1–0.2`) for interactive/interruptible states so velocity is preserved on reversal.
4. **Origin-Aware & Subtle Scale**:
   - Animate popovers, dropdowns, and modals from their trigger origin (`transform-origin`) with a subtle scale (`0.96 -> 1`) and small translation (`4–12px`)—never `scale(0)`.
   - Use tactile press feedback (`active:scale-[0.97]`) on interactive controls.
5. **GPU-Composited Properties Only**:
   - Animate `transform`, `opacity`, and `clip-path`.
   - Avoid animating `width`, `height`, `top`, `left`, or `box-shadow` directly (use Framer Motion `layout` / `layoutId` or pseudo-element opacity instead).

## React / Motion Implementation Patterns

- Wrap shared-element transitions (tabs, pills, cards) in `<LayoutGroup>` with `layoutId`.
- Always wrap unmounting UI (modals, toasts, dropdowns) in `<AnimatePresence mode="popLayout">` or `mode="wait"` as appropriate.
- Set `initial={false}` on `<AnimatePresence>` when elements should not animate on first page paint.
- Guard all transitions with `useReducedMotion()` or CSS `@media (prefers-reduced-motion: reduce)` — swap spatial movement for instant or subtle opacity crossfades.

## Verification Checklist

- [ ] Interrupting an animation mid-flight (hover/unhover, rapid click) never snaps or glitches
- [ ] High-frequency UI transitions stay under 250ms
- [ ] Only compositor-friendly properties are animated
- [ ] `prefers-reduced-motion` reduces motion to opacity-only or instant state changes
