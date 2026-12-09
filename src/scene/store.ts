// Tiny mutable store shared between the DOM (scroll, pointer, mic) and the WebGL loop.
// Plain object on purpose: it is read every frame and must not trigger React renders.
export const sceneStore = {
  /** Target shape index (0 EEG, 1 network, 2 voice, 3 hub map, 4 dust); fractional while scrolling. */
  morph: 0,
  /** Which side the figure sits on, -1..1 (follows which side the text is on). */
  offsetX: 1,
  /** Pointer in normalised device coords (-1..1). */
  pointer: { x: 0, y: 0, active: false },
  /** Last ripple, in world coords, with the scene time it started. */
  pulse: { x: 0, y: 0, t: -100 },
  /** Live microphone level 0..1 (0 when mic is off). */
  level: 0,
  micOn: false,
  /** Written by the render loop. */
  time: 0,
  groupX: 0,
  groupScale: 1,
};

/** Fire a ripple at world coordinates. */
export function pulseAt(x: number, y: number) {
  sceneStore.pulse.x = x;
  sceneStore.pulse.y = y;
  sceneStore.pulse.t = sceneStore.time;
}

/** Fire a ripple at a point given in the figure's local (unscaled) coordinates, with the map tilt applied. */
export function pulseAtLocal(x: number, y: number, tilt = 0) {
  const s = sceneStore.groupScale;
  pulseAt(sceneStore.groupX + x * s, y * Math.cos(tilt) * s);
}

export const CAMERA_Z = 10;
export const CAMERA_FOV = 45;

/** Convert normalised device coords to world xy on the z = 0 plane. */
export function ndcToWorld(nx: number, ny: number): [number, number] {
  const halfH = Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180) * CAMERA_Z;
  const halfW = halfH * (window.innerWidth / window.innerHeight);
  return [nx * halfW, ny * halfH];
}
