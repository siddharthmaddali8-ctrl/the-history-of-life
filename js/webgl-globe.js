// Real-Time Raymarched 3D WebGL Earth for the Opening Intro Sequence
// Procedural continents, swirling cloud layer, crisp day/night terminator,
// glowing golden city lights on the night side, and Fresnel atmospheric rim glow.

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
varying vec2 vUv;

uniform float uTime;
uniform vec2 uTilt;
uniform float uDive;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
        mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
        mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 4; i++) {
    v += a * noise3(p);
    p = p * 2.06 + vec3(1.3, 2.7, 0.9);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);

  // Outer Fresnel atmospheric halo
  float outerGlow = exp(-max(0.0, r - 0.68) * 7.5) * 0.72;
  vec3 haloCol = vec3(0.24, 0.76, 0.98) * outerGlow;

  if (r > 0.70) {
    float a = clamp(outerGlow * 1.15, 0.0, 1.0);
    gl_FragColor = vec4(haloCol, a);
    return;
  }

  // Exact sphere surface normal
  vec2 sp = p / 0.70;
  float z = sqrt(max(0.0, 1.0 - dot(sp, sp)));
  vec3 n = normalize(vec3(sp.x, sp.y, z));

  // Rotate Earth smoothly + respond to pointer tilt
  float rotY = uTime * 0.24 + uTilt.x * 0.55;
  float rotX = uTilt.y * 0.35;
  float cy = cos(rotY), sy = sin(rotY);
  float cx = cos(rotX), sx = sin(rotX);
  vec3 rn = vec3(n.x * cy + n.z * sy, n.y, -n.x * sy + n.z * cy);
  rn = vec3(rn.x, rn.y * cx - rn.z * sx, rn.y * sx + rn.z * cx);

  // Procedural continents + ocean specular + polar ice
  float landNoise = fbm3(rn * 2.45);
  float landMask = smoothstep(0.49, 0.53, landNoise);
  float polar = smoothstep(0.74, 0.86, abs(rn.y) + (landNoise - 0.5) * 0.2);

  vec3 oceanCol = mix(vec3(0.04, 0.19, 0.44), vec3(0.11, 0.48, 0.78), smoothstep(0.25, 0.52, landNoise));
  vec3 landCol = mix(vec3(0.16, 0.56, 0.36), vec3(0.76, 0.64, 0.36), smoothstep(0.56, 0.78, landNoise));
  vec3 baseCol = mix(oceanCol, landCol, landMask);
  baseCol = mix(baseCol, vec3(0.92, 0.97, 1.0), polar);

  // Swirling high-altitude Kurzgesagt-crisp clouds
  float cRot = uTime * 0.34;
  vec3 cn = vec3(rn.x * cos(cRot) + rn.z * sin(cRot), rn.y, -rn.x * sin(cRot) + rn.z * cos(cRot));
  float clouds = smoothstep(0.54, 0.74, fbm3(cn * 3.6 + vec3(4.2)));

  // Key solar light from upper-left
  vec3 lightDir = normalize(vec3(-0.62, 0.36, 0.69));
  float ndl = dot(n, lightDir);
  float day = smoothstep(-0.14, 0.28, ndl);
  float spec = pow(max(0.0, dot(reflect(-lightDir, n), vec3(0.0, 0.0, 1.0))), 22.0) * (1.0 - landMask) * (1.0 - clouds) * 0.55;

  // Lit day side
  vec3 col = baseCol * (0.12 + 0.98 * max(0.0, ndl)) + vec3(0.65, 0.90, 1.0) * spec;
  col = mix(col, vec3(0.96, 0.98, 1.0) * (0.20 + 0.90 * max(0.0, ndl)), clouds * 0.62);

  // Glowing golden city lights on the night side!
  float nightMask = smoothstep(0.08, -0.22, ndl) * landMask * (1.0 - polar);
  float cityNoise = smoothstep(0.64, 0.76, fbm3(rn * 14.0));
  col += vec3(1.0, 0.78, 0.34) * cityNoise * nightMask * 1.15;

  // Vivid Fresnel atmospheric rim glow
  float fresnel = pow(1.0 - max(0.0, n.z), 3.0);
  col += vec3(0.32, 0.84, 1.0) * fresnel * (0.55 + 0.65 * day);

  // Dive atmospheric bloom
  col += vec3(0.45, 0.88, 1.0) * uDive * 0.55;

  gl_FragColor = vec4(col, 1.0);
}
`;

export function createWebGLGlobe(canvas) {
  const noop = { setTilt: () => {}, setDive: () => {}, destroy: () => {} };
  if (!canvas) return noop;

  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true })
    || canvas.getContext('webgl', { antialias: true, alpha: true });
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

  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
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

  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uTilt = gl.getUniformLocation(prog, 'uTilt');
  const uDive = gl.getUniformLocation(prog, 'uDive');

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(380 * dpr);
  canvas.height = Math.floor(380 * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);

  let tSec = 0;
  let lastMs = 0;
  let tiltX = 0;
  let tiltY = 0;
  let diveAmt = 0;
  let diving = false;
  let rafId = null;

  function tick(now) {
    rafId = requestAnimationFrame(tick);
    if (!lastMs) lastMs = now;
    const dt = Math.min((now - lastMs) / 1000, 0.05);
    lastMs = now;
    tSec += dt;
    if (diving) diveAmt = Math.min(1, diveAmt + dt * 2.2);

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniform1f(uTime, tSec);
    gl.uniform2f(uTilt, tiltX, tiltY);
    gl.uniform1f(uDive, diveAmt);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  rafId = requestAnimationFrame(tick);

  return {
    setTilt(x, y) {
      tiltX = x;
      tiltY = y;
    },
    setDive() {
      diving = true;
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
