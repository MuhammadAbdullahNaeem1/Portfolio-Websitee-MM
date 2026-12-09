export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform float uLevel;
uniform float uMic;
uniform float uPixelRatio;
uniform float uSize;
uniform float uDim;
uniform float uCalm;
uniform vec3 uMouse;   // world xy + strength
uniform vec3 uPulse;   // world xy + age (seconds)
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform vec3 uC4;

attribute vec3 aP1;
attribute vec3 aP2;
attribute vec3 aP3;
attribute vec3 aP4;
attribute vec4 aRand;

varying vec3 vColor;
varying float vAlpha;

vec3 shapePos(int i) {
  if (i == 0) return position;
  if (i == 1) return aP1;
  if (i == 2) return aP2;
  if (i == 3) return aP3;
  return aP4;
}

vec3 shapeColor(int i) {
  if (i == 0) return uC0;
  if (i == 1) return uC1;
  if (i == 2) return uC2;
  if (i == 3) return uC3;
  return uC4;
}

vec3 animate(int i, vec3 p) {
  float t = uTime;
  if (i == 0) {
    // EEG: layered rhythms per channel plus a travelling evoked spike.
    float ph = aRand.w * 17.0;
    float w = sin(p.x * 1.6 + t * 1.2 + ph) * 0.09
            + sin(p.x * 4.1 - t * 2.3 + ph * 1.9) * 0.045
            + sin(p.x * 11.0 + t * 3.7 + ph * 0.7) * 0.018;
    float sx = mod(t * 1.4 + ph * 3.1, 11.0) - 5.5;
    float dx = p.x - sx;
    w += exp(-dx * dx * 12.0) * 0.34 * sin(dx * 9.0);
    p.y += w;
  } else if (i == 1) {
    float a = t * 0.07;
    p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
    p.y += sin(t * 0.5 + aRand.x * 6.2831) * 0.02;
  } else if (i == 2) {
    float idle = 0.55 + 0.45 * sin(p.x * 0.9 - t * 2.2);
    float live = 0.12 + uLevel * 2.6 * (0.65 + 0.35 * sin(p.x * 3.0 + t * 9.0));
    p.y *= mix(idle, live, uMic);
  } else if (i == 3) {
    p.z += sin(t * 0.6 + aRand.y * 6.2831) * 0.02;
  } else {
    p.x += sin(t * 0.05 + aRand.x * 6.2831) * 0.4;
    p.y += cos(t * 0.04 + aRand.y * 6.2831) * 0.3;
  }
  return p;
}

void main() {
  float m = clamp(uMorph, 0.0, 4.0);
  int i0 = int(floor(m));
  int i1 = i0 + 1 > 4 ? 4 : i0 + 1;
  float f = m >= 4.0 ? 0.0 : fract(m);
  float delay = aRand.x * 0.35;
  float fl = smoothstep(delay, delay + 0.65, f);

  vec3 p = mix(animate(i0, shapePos(i0)), animate(i1, shapePos(i1)), fl);
  float scatter = sin(fl * 3.14159) * (1.0 - uCalm * 0.7);
  p += (aRand.xyz - 0.5) * vec3(2.6, 2.0, 2.6) * scatter;

  vec4 world = modelMatrix * vec4(p, 1.0);

  vec2 dm = world.xy - uMouse.xy;
  float dist = length(dm);
  float push = (1.0 - smoothstep(0.0, 1.5, dist)) * uMouse.z;
  world.xy += normalize(dm + 1e-4) * push * 0.55;
  world.z += push * 0.4;

  float age = uPulse.z;
  float dd = length(world.xy - uPulse.xy);
  float ring = exp(-pow((dd - age * 4.0) * 2.2, 2.0)) * exp(-age * 1.3);
  world.z += ring * 0.7;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float sz = uSize * (0.55 + aRand.z * 0.9) * (1.0 + ring * 1.6 + push * 0.7);
  gl_PointSize = sz * uPixelRatio * (10.0 / -mv.z);

  vec3 col = mix(shapeColor(i0), shapeColor(i1), fl);
  col = mix(col, vec3(1.0), aRand.y * 0.22);
  col += ring * 0.55 + push * 0.25;
  vColor = col;

  float w0 = (i0 == 0 ? 1.0 - fl : 0.0) + (i1 == 0 ? fl : 0.0);
  float w4 = (i0 == 4 ? 1.0 - fl : 0.0) + (i1 == 4 ? fl : 0.0);
  float a = 0.85;
  a *= mix(1.0, smoothstep(3.8, 2.2, abs(p.x)), w0);
  a *= mix(1.0, 0.32, w4);
  a *= 0.75 + 0.25 * sin(uTime * (0.6 + aRand.z) + aRand.x * 40.0);
  vAlpha = a * uDim;
}
`;

export const fragmentShader = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a * vAlpha);
}
`;
