// Point-cloud targets the particle field morphs between.
// Every generator fills exactly `n` xyz positions so particles map 1:1 across shapes.

type Rng = () => number;

function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gauss = (r: Rng) => {
  const u = Math.max(r(), 1e-9);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
};

export const EEG_CHANNELS = 9;

/** 0 — stacked EEG channels. Wave motion is added in the shader, so these are flat lines. */
function eeg(n: number, r: Rng, out: Float32Array, rand: Float32Array) {
  for (let i = 0; i < n; i++) {
    const ch = i % EEG_CHANNELS;
    const x = (r() * 2 - 1) * 3.7;
    const y = (ch - (EEG_CHANNELS - 1) / 2) * 0.58;
    out[i * 3] = x;
    out[i * 3 + 1] = y + gauss(r) * 0.012;
    out[i * 3 + 2] = (ch % 3) * 0.15 - 0.15 + gauss(r) * 0.02;
    rand[i * 4 + 3] = ch / EEG_CHANNELS; // channel id, used by the shader for phase
  }
}

/** 1 — a community network: clustered nodes joined by particle-dotted edges. */
function network(n: number, r: Rng, out: Float32Array) {
  const K = 44;
  const nodes: [number, number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < K; k++) {
    const y = 1 - (k / (K - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * k;
    const R = 2.6 + gauss(r) * 0.22;
    const size = k % 7 === 0 ? 0.2 : 0.06 + r() * 0.06;
    nodes.push([Math.cos(th) * rad * R, y * R * 0.92, Math.sin(th) * rad * R, size]);
  }
  const edges: [number, number][] = [];
  for (let a = 0; a < K; a++) {
    const d = nodes
      .map((p, b) => [b, (p[0] - nodes[a][0]) ** 2 + (p[1] - nodes[a][1]) ** 2 + (p[2] - nodes[a][2]) ** 2])
      .filter(([b]) => b !== a)
      .sort((p, q) => p[1] - q[1]);
    for (let j = 0; j < 3; j++) if (a < d[j][0]) edges.push([a, d[j][0]]);
  }
  for (let i = 0; i < n; i++) {
    if (r() < 0.38) {
      const [x, y, z, s] = nodes[Math.floor(r() * K)];
      out[i * 3] = x + gauss(r) * s;
      out[i * 3 + 1] = y + gauss(r) * s;
      out[i * 3 + 2] = z + gauss(r) * s;
    } else {
      const [a, b] = edges[Math.floor(r() * edges.length)];
      const t = r();
      const A = nodes[a];
      const B = nodes[b];
      out[i * 3] = A[0] + (B[0] - A[0]) * t + gauss(r) * 0.01;
      out[i * 3 + 1] = A[1] + (B[1] - A[1]) * t + gauss(r) * 0.01;
      out[i * 3 + 2] = A[2] + (B[2] - A[2]) * t + gauss(r) * 0.01;
    }
  }
}

/** 2 — a speech waveform clip rendered as amplitude bars. */
function voice(n: number, r: Rng, out: Float32Array) {
  const bursts: [number, number, number][] = [];
  let c = -3.0;
  while (c < 3.0) {
    bursts.push([c, 0.5 + r() * 1.5, 0.18 + r() * 0.35]);
    c += 0.45 + r() * 0.75;
  }
  const bar = 0.07;
  const env = (x: number) => {
    let a = 0.06;
    for (const [bc, amp, w] of bursts) a += amp * Math.exp(-(((x - bc) / w) ** 2));
    a *= 0.65 + 0.35 * Math.abs(Math.sin(x * 11.0));
    const edge = Math.min(1, (3.6 - Math.abs(x)) / 0.6);
    return Math.min(2.3, a) * Math.max(edge, 0);
  };
  for (let i = 0; i < n; i++) {
    const x = Math.round(((r() * 2 - 1) * 3.6) / bar) * bar;
    const A = env(x);
    out[i * 3] = x + gauss(r) * 0.006;
    out[i * 3 + 1] = (r() * 2 - 1) * A;
    out[i * 3 + 2] = gauss(r) * 0.05;
  }
}

// lon/lat of places connected to the Hub and its work; weight = visual prominence.
const CITIES: [string, number, number, number][] = [
  ['Lahore', 74.34, 31.55, 1.0],
  ['Karachi', 67.0, 24.86, 0.8],
  ['Islamabad', 73.05, 33.69, 0.7],
  ['Quetta', 66.99, 30.18, 0.55],
  ['Peshawar', 71.52, 34.0, 0.4],
  ['Multan', 71.47, 30.2, 0.3],
  ['Faisalabad', 73.08, 31.42, 0.3],
  ['Hyderabad', 68.37, 25.4, 0.25],
  ['Sukkur', 68.86, 27.7, 0.2],
  ['Bahawalpur', 71.68, 29.39, 0.18],
  ['Gwadar', 62.33, 25.13, 0.14],
  ['Sialkot', 74.53, 32.49, 0.14],
];
const ARCS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [2, 4],
];
// The Indus, roughly, from Besham to the delta.
const INDUS: [number, number][] = [
  [72.9, 34.9], [72.7, 34.1], [72.25, 33.9], [71.5, 32.95], [70.9, 31.85], [70.6, 30.5],
  [70.45, 28.95], [69.6, 28.2], [68.86, 27.7], [68.2, 26.5], [68.37, 25.4], [67.6, 24.3],
];

export const MAP_TILT = -0.42;
const S = 0.54;
const geo = (lon: number, lat: number): [number, number] => [(lon - 68.6) * S, (lat - 29.8) * S];
export const projectCity = (name: string) => {
  const c = CITIES.find((k) => k[0] === name)!;
  return geo(c[1], c[2]);
};

/** 3 — Hub constellation: city glows, partner arcs and the Indus. Deliberately borderless. */
function hubMap(n: number, r: Rng, out: Float32Array) {
  const total = CITIES.reduce((s, c) => s + c[3], 0);
  const pickCity = () => {
    let t = r() * total;
    for (const c of CITIES) if ((t -= c[3]) <= 0) return c;
    return CITIES[0];
  };
  const tilt = MAP_TILT;
  const put = (i: number, x: number, y: number, z: number) => {
    out[i * 3] = x;
    out[i * 3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt);
    out[i * 3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt);
  };
  for (let i = 0; i < n; i++) {
    const p = r();
    if (p < 0.36) {
      const c = pickCity();
      const [x, y] = geo(c[1], c[2]);
      const s = 0.05 + c[3] * 0.09;
      put(i, x + gauss(r) * s, y + gauss(r) * s, Math.abs(gauss(r)) * s * 0.6);
    } else if (p < 0.56) {
      const c = pickCity();
      const [x, y] = geo(c[1], c[2]);
      const s = 0.35 + c[3] * 0.55;
      put(i, x + gauss(r) * s, y + gauss(r) * s, gauss(r) * 0.03);
    } else if (p < 0.82) {
      const [a, b] = ARCS[Math.floor(r() * ARCS.length)];
      const A = geo(CITIES[a][1], CITIES[a][2]);
      const B = geo(CITIES[b][1], CITIES[b][2]);
      const t = r();
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const lift = Math.sin(Math.PI * t) * len * 0.32;
      put(i, A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, lift);
    } else {
      const seg = Math.floor(r() * (INDUS.length - 1));
      const t = r();
      const A = geo(...INDUS[seg]);
      const B = geo(...INDUS[seg + 1]);
      put(i, A[0] + (B[0] - A[0]) * t + gauss(r) * 0.03, A[1] + (B[1] - A[1]) * t + gauss(r) * 0.03, 0);
    }
  }
}

/** 4 — quiet ambient dust behind the reading sections. */
function dust(n: number, r: Rng, out: Float32Array) {
  for (let i = 0; i < n; i++) {
    out[i * 3] = (r() * 2 - 1) * 10;
    out[i * 3 + 1] = (r() * 2 - 1) * 6;
    out[i * 3 + 2] = -r() * 8 + 1.5;
  }
}

export function buildShapes(n: number) {
  const r = mulberry32(20260316);
  const rand = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    rand[i * 4] = r();
    rand[i * 4 + 1] = r();
    rand[i * 4 + 2] = r();
  }
  const s = Array.from({ length: 5 }, () => new Float32Array(n * 3));
  eeg(n, r, s[0], rand);
  network(n, r, s[1]);
  voice(n, r, s[2]);
  hubMap(n, r, s[3]);
  dust(n, r, s[4]);
  return { shapes: s, rand };
}
