import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { buildShapes } from './shapes';
import { vertexShader, fragmentShader } from './shaders';
import { sceneStore, ndcToWorld, CAMERA_FOV, CAMERA_Z } from './store';

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function ParticleField() {
  const { size, camera, gl } = useThree();
  const group = useRef<THREE.Group>(null);
  const smooth = useRef({ morph: sceneStore.morph, offsetX: sceneStore.offsetX, mouse: 0, level: 0, mic: 0 });

  const count = size.width < 768 ? 9000 : 18000;

  const geometry = useMemo(() => {
    const { shapes, rand } = buildShapes(count);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
    g.setAttribute('aP1', new THREE.BufferAttribute(shapes[1], 3));
    g.setAttribute('aP2', new THREE.BufferAttribute(shapes[2], 3));
    g.setAttribute('aP3', new THREE.BufferAttribute(shapes[3], 3));
    g.setAttribute('aP4', new THREE.BufferAttribute(shapes[4], 3));
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
    return g;
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uMorph: { value: sceneStore.morph },
          uLevel: { value: 0 },
          uMic: { value: 0 },
          uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
          uSize: { value: 2.6 },
          uDim: { value: 1 },
          uCalm: { value: prefersReducedMotion ? 1 : 0 },
          uMouse: { value: new THREE.Vector3(99, 99, 0) },
          uPulse: { value: new THREE.Vector3(0, 0, 100) },
          uC0: { value: new THREE.Color('#5fd3c4') },
          uC1: { value: new THREE.Color('#8fb3ff') },
          uC2: { value: new THREE.Color('#f4b562') },
          uC3: { value: new THREE.Color('#ff9474') },
          uC4: { value: new THREE.Color('#7d8da3') },
        },
      }),
    [gl],
  );

  useFrame((state, dt) => {
    const u = material.uniforms;
    const s = smooth.current;
    const k = 1 - Math.exp(-dt * 3.2);
    const time = state.clock.elapsedTime * (prefersReducedMotion ? 0.15 : 1);

    s.morph += (sceneStore.morph - s.morph) * k;
    s.offsetX += (sceneStore.offsetX - s.offsetX) * k;
    s.mouse += ((sceneStore.pointer.active && !prefersReducedMotion ? 1 : 0) - s.mouse) * k;
    s.level += (sceneStore.level - s.level) * (1 - Math.exp(-dt * 12));
    s.mic += ((sceneStore.micOn ? 1 : 0) - s.mic) * k;

    const aspect = size.width / size.height;
    const narrow = aspect < 0.9;
    // Centre the figure in the half of the screen opposite the text, and scale it to fit there.
    const halfW = Math.tan((CAMERA_FOV / 2) * (Math.PI / 180)) * CAMERA_Z * aspect;
    const half = halfW * 0.5;
    const scale = narrow ? 0.62 : Math.min(1, Math.max(0.55, (half * 0.98) / 3.7));

    sceneStore.time = time;
    u.uTime.value = time;
    u.uMorph.value = s.morph;
    u.uLevel.value = s.level;
    u.uMic.value = s.mic;
    u.uDim.value = narrow ? 0.5 : 1;

    const [mx, my] = ndcToWorld(sceneStore.pointer.x, sceneStore.pointer.y);
    u.uMouse.value.set(mx, my, s.mouse);
    u.uPulse.value.set(sceneStore.pulse.x, sceneStore.pulse.y, time - sceneStore.pulse.t);

    if (group.current) {
      group.current.position.x = narrow ? 0 : s.offsetX * half;
      group.current.scale.setScalar(scale);
      sceneStore.groupX = group.current.position.x;
      sceneStore.groupScale = scale;
    }

    if (!prefersReducedMotion) {
      camera.position.x += (sceneStore.pointer.x * 0.45 - camera.position.x) * k;
      camera.position.y += (sceneStore.pointer.y * 0.3 - camera.position.y) * k;
      camera.lookAt(0, 0, 0);
    }
  });

  return (
    <group ref={group}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}

