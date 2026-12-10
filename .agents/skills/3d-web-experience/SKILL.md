---
name: 3d-web-experience
description: >-
  Use this skill when building interactive 3D web experiences, WebGL/WebGPU hero scenes,
  scroll-driven 3D camera choreography, custom GLSL shaders, or Spline embeds using
  Three.js, React Three Fiber (R3F), Drei, and GSAP ScrollTrigger.
---

# 3D Web Experience Engineering

Build responsive, 60fps interactive 3D web experiences with Three.js, React Three Fiber (R3F), `@react-three/drei`, and Spline while maintaining fast load times and graceful degradation.

## When to Use

- Interactive 3D product showcases, spatial hero sections, and WebGL backgrounds
- Scroll-linked 3D camera paths, object reveals, and morphing geometry
- Custom GLSL vertex/fragment shaders (noise fields, gradients, glass/refraction, particles)
- Embedding and controlling Spline scenes from React state or scroll progress

## Architecture & Best Practices

### 1. Stack Selection
- **React Three Fiber (`three`, `@react-three/fiber`, `@react-three/drei`)**: Default for custom 3D scenes, procedural geometry, shaders, and tight React/GSAP integration.
- **Spline (`@splinetool/react-spline`)**: Use when importing designer-authored `.splinecode` scenes; lazy-load the runtime and bind events/camera targets via `onLoad`.
- **Vanilla Three.js**: Use in zero-build or non-React projects with a dedicated canvas lifecycle (`requestAnimationFrame`, resize observer, and explicit `.dispose()`).

### 2. Performance & Frame Budget (60fps)
- Cap pixel ratio: `<Canvas dpr={[1, 2]}>` (avoid `dpr > 2` on high-DPI mobile).
- Use `frameloop="demand"` for static or interaction-only scenes; pause `useFrame` updates when offscreen (`IntersectionObserver`).
- Compress models with Draco/Meshopt (`glTF` / `.glb`) and textures with KTX2/WebP; preload with `useGLTF.preload(url)`.
- Prefer instancing (`<Instances>` / `InstancedMesh`) for repeated objects and baked lighting/environment maps (`<Environment>`) over multiple real-time shadow-casting lights.
- Dispose geometries, materials, textures, and render targets on unmount.

### 3. Camera & Scroll Choreography
- Drive camera position/lookAt along a `THREE.CatmullRomCurve3` or interpolate via damped vectors (`THREE.MathUtils.damp`) inside `useFrame` rather than snapping directly to raw scroll values.
- Sync with Lenis + GSAP `ScrollTrigger` using a mutable ref (`scrollProgressRef.current`) so scroll updates never trigger React re-renders.

### 4. Accessibility & Fallback
- Respect `prefers-reduced-motion: reduce`: freeze continuous camera/shader motion or swap to a crisp static hero frame.
- Provide a styled CSS gradient/poster fallback while WebGL initializes or if WebGL context creation fails.

## Verification Checklist

- [ ] No React state updates inside `useFrame` (mutate refs directly)
- [ ] Canvas pauses or degrades cleanly when offscreen or under `prefers-reduced-motion`
- [ ] All `.glb` assets and heavy 3D bundles are lazy-loaded (`React.lazy` / `Suspense`)
- [ ] Zero console errors or WebGL context-loss warnings on resize and unmount
