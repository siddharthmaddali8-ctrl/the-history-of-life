// Real-Time GPU WebGL Fragment Shader Sky Dome
// Renders fluid FBM cosmic nebulae, volumetric god-rays, era-adaptive color grading,
// relativistic black-hole accretion glow (Deep Future), and mouse-reactive light ripples.
// Zero build tools, capped at DPR 1.5, auto-pauses on document.hidden & reduced-motion.

const ERA_SHADER_PALETTES = {
  'fire-dawn':        { a: [0.09, 0.03, 0.09], b: [0.68, 0.22, 0.12], c: [1.00, 0.56, 0.24], mode: 1 },
  neolithic:          { a: [0.03, 0.09, 0.13], b: [0.10, 0.44, 0.34], c: [0.46, 0.88, 0.54], mode: 0 },
  'bronze-age':       { a: [0.08, 0.05, 0.12], b: [0.58, 0.34, 0.12], c: [0.98, 0.78, 0.34], mode: 1 },
  classical:          { a: [0.06, 0.06, 0.18], b: [0.48, 0.18, 0.36], c: [1.00, 0.42, 0.54], mode: 0 },
  medieval:           { a: [0.05, 0.04, 0.16], b: [0.24, 0.14, 0.48], c: [0.64, 0.42, 0.98], mode: 0 },
  renaissance:        { a: [0.04, 0.09, 0.19], b: [0.10, 0.40, 0.52], c: [0.34, 0.82, 0.96], mode: 0 },
  industrial:         { a: [0.07, 0.05, 0.09], b: [0.42, 0.22, 0.14], c: [0.96, 0.62, 0.26], mode: 1 },
  'atomic-flight':    { a: [0.06, 0.05, 0.18], b: [0.44, 0.14, 0.34], c: [0.32, 0.76, 0.96], mode: 0 },
  'space-digital':    { a: [0.02, 0.05, 0.14], b: [0.08, 0.24, 0.56], c: [0.24, 0.78, 0.98], mode: 2 },
  hypermodern:        { a: [0.03, 0.04, 0.15], b: [0.22, 0.14, 0.52], c: [0.00, 0.92, 0.84], mode: 2 },
  'cosmic-origin':    { a: [0.04, 0.02, 0.12], b: [0.44, 0.14, 0.58], c: [1.00, 0.82, 0.36], mode: 3 },
  'primordial-life':  { a: [0.02, 0.08, 0.14], b: [0.06, 0.42, 0.44], c: [0.00, 0.94, 0.82], mode: 0 },
  'age-of-giants':    { a: [0.08, 0.05, 0.09], b: [0.52, 0.24, 0.12], c: [0.98, 0.66, 0.24], mode: 1 },
  'unwritten-future': { a: [0.03, 0.03, 0.14], b: [0.32, 0.14, 0.58], c: [0.00, 0.95, 0.84], mode: 3 },
  'deep-future':      { a: [0.02, 0.02, 0.09], b: [0.38, 0.10, 0.46], c: [0.96, 0.36, 0.72], mode: 3 }
};

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
varying vec2 vUv;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uMouse;
uniform float uVortex;
uniform vec2 uVortexPos;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;
uniform float uMode;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.02 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(1.0, uRes.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

  // Subtle gravitational lens distortion when holding click vortex or moving mouse
  vec2 mPos = (uMouse - 0.5) * vec2(aspect, 1.0);
  vec2 md = p - mPos;
  float mDist = length(md);
  p += normalize(md + 0.0001) * (0.012 * exp(-mDist * 4.5));

  if (uVortex > 0.01) {
    vec2 vPos = (uVortexPos - 0.5) * vec2(aspect, 1.0);
    vec2 vd = p - vPos;
    float vDist = length(vd);
    float swirl = uVortex * 0.42 * exp(-vDist * 3.2);
    float s = sin(swirl);
    float c = cos(swirl);
    p = vPos + mat2(c, -s, s, c) * vd;
  }

  // Domain-warped fluid cosmic nebula
  vec2 flow = p * 1.45 + vec2(uScroll * 0.00028 + uTime * 0.022, -uTime * 0.014);
  float n1 = fbm(flow);
  float n2 = fbm(flow + vec2(n1 * 1.35, -n1 * 0.95) + uTime * 0.018);
  float nebula = smoothstep(0.18, 0.86, n2);

  // Deep atmospheric vertical gradient
  vec3 col = mix(uColA * 0.65, uColA * 1.35, smoothstep(0.0, 0.72, uv.y));
  col = mix(col, uColB, nebula * 0.58 * smoothstep(0.08, 0.88, uv.y));
  col += uColC * pow(nebula, 2.8) * 0.30 * smoothstep(0.15, 0.95, uv.y);

  // Volumetric god-rays from arcing upper light source
  vec2 sunPos = vec2(sin(uScroll * 0.00035 + 0.4) * 0.55 * aspect, 0.28);
  vec2 toSun = p - sunPos;
  float sunDist = length(toSun);
  float ang = atan(toSun.y, toSun.x);
  float rays = pow(0.5 + 0.5 * sin(ang * 7.0 + uTime * 0.25 + n1 * 2.2), 3.0);
  float rayMask = exp(-sunDist * 1.55) * smoothstep(-0.32, 0.45, p.y);
  col += uColC * rays * rayMask * 0.24;
  col += mix(vec3(1.0, 0.96, 0.88), uColC, 0.55) * exp(-sunDist * 4.2) * 0.36;

  // Era-specific dramatic shader biomes
  if (uMode > 0.5 && uMode < 1.5) {
    // Warm volcanic hearth / golden horizon uplight
    float uplight = exp(-uv.y * 4.2) * (0.55 + 0.45 * sin(uTime * 1.8 + n1 * 4.0));
    col += uColC * uplight * 0.22;
  } else if (uMode > 1.5 && uMode < 2.5) {
    // Orbital space horizon luminous blue-cyan curvature
    float arcY = 0.14 - pow(p.x * 0.58, 2.0) * 0.32;
    float rim = exp(-abs(uv.y - arcY) * 28.0);
    col += uColC * rim * 0.48;
  } else if (uMode > 2.5) {
    // Deep Future / Cosmic Origin relativistic accretion ring in upper distance
    vec2 bhPos = vec2(0.0, 0.16);
    vec2 bhd = (p - bhPos) * vec2(1.0, 2.2);
    float bhr = length(bhd);
    float ring = exp(-abs(bhr - 0.22) * 24.0) * (0.65 + 0.35 * sin(atan(bhd.y, bhd.x) * 4.0 - uTime * 1.6));
    col += mix(uColC, vec3(1.0, 0.94, 0.84), 0.45) * ring * 0.52;
    col *= smoothstep(0.075, 0.13, length(p - bhPos));
  }

  // Luminous cursor shimmer & gravitational vortex ring
  col += uColC * exp(-mDist * 6.5) * 0.11;
  if (uVortex > 0.01) {
    vec2 vPos = (uVortexPos - 0.5) * vec2(aspect, 1.0);
    float vr = length(p - vPos);
    float vRing = exp(-abs(vr - 0.12 * uVortex) * 32.0);
    col += vec3(1.0, 0.92, 0.72) * vRing * uVortex * 0.65;
  }

  // Soft cinematic edge vignette
  float vig = smoothstep(1.38, 0.35, length(p * vec2(0.75, 1.05)));
  col *= mix(0.68, 1.04, vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createWebGLSky(canvas) {
  const noop = {
    setEra: () => {},
    onScroll: () => {},
    setVortex: () => {},
    destroy: () => {}
  };
  if (!canvas) return noop;

  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    || canvas.getContext('webgl', { antialias: false, alpha: false });
  if (!gl) return noop;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return noop;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return noop;

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'aPos');
  gl.useProgram(prog);
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uScroll = gl.getUniformLocation(prog, 'uScroll');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uVortex = gl.getUniformLocation(prog, 'uVortex');
  const uVortexPos = gl.getUniformLocation(prog, 'uVortexPos');
  const uColA = gl.getUniformLocation(prog, 'uColA');
  const uColB = gl.getUniformLocation(prog, 'uColB');
  const uColC = gl.getUniformLocation(prog, 'uColC');
  const uMode = gl.getUniformLocation(prog, 'uMode');

  let target = ERA_SHADER_PALETTES['fire-dawn'];
  const curA = [...target.a];
  const curB = [...target.b];
  const curC = [...target.c];
  let curMode = target.mode;

  let scrollX = 0;
  let mouseX = 0.5;
  let mouseY = 0.5;
  let targetMouseX = 0.5;
  let targetMouseY = 0.5;
  let vortexStrength = 0;
  let targetVortex = 0;
  let vortexX = 0.5;
  let vortexY = 0.5;
  let tSec = 0;
  let lastMs = 0;
  let rafId = null;

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.floor(window.innerWidth * dpr));
    const h = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  }

  function render() {
    gl.useProgram(prog);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, tSec);
    gl.uniform1f(uScroll, scrollX);
    gl.uniform2f(uMouse, mouseX, 1.0 - mouseY);
    gl.uniform1f(uVortex, vortexStrength);
    gl.uniform2f(uVortexPos, vortexX, 1.0 - vortexY);
    gl.uniform3f(uColA, curA[0], curA[1], curA[2]);
    gl.uniform3f(uColB, curB[0], curB[1], curB[2]);
    gl.uniform3f(uColC, curC[0], curC[1], curC[2]);
    gl.uniform1f(uMode, curMode);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (document.hidden) {
      lastMs = now;
      return;
    }
    if (!lastMs) lastMs = now;
    const dt = Math.min((now - lastMs) / 1000, 0.05);
    lastMs = now;
    tSec += dt;

    // Snappy smooth era color interpolation so sky shifts dramatically across eras
    const lerp = Math.min(1, dt * 4.5);
    for (let i = 0; i < 3; i++) {
      curA[i] += (target.a[i] - curA[i]) * lerp;
      curB[i] += (target.b[i] - curB[i]) * lerp;
      curC[i] += (target.c[i] - curC[i]) * lerp;
    }
    curMode = target.mode;

    mouseX += (targetMouseX - mouseX) * 0.08;
    mouseY += (targetMouseY - mouseY) * 0.08;
    vortexStrength += (targetVortex - vortexStrength) * 0.14;

    render();
  }

  const onPointerMove = (e) => {
    targetMouseX = e.clientX / Math.max(1, window.innerWidth);
    targetMouseY = e.clientY / Math.max(1, window.innerHeight);
  };

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  render();

  if (!reducedMotion) {
    rafId = requestAnimationFrame(tick);
  }

  return {
    setEra(eraId) {
      if (ERA_SHADER_PALETTES[eraId]) {
        target = ERA_SHADER_PALETTES[eraId];
        if (reducedMotion) {
          for (let i = 0; i < 3; i++) {
            curA[i] = target.a[i];
            curB[i] = target.b[i];
            curC[i] = target.c[i];
          }
          curMode = target.mode;
          render();
        }
      }
    },
    onScroll(x) {
      scrollX = x;
    },
    setVortex(active, nx = 0.5, ny = 0.5) {
      targetVortex = active ? 1.0 : 0.0;
      if (active) {
        vortexX = nx;
        vortexY = ny;
      }
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    }
  };
}
