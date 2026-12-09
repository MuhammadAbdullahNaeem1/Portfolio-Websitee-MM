import { useEffect, useRef, useState } from 'react';
import { sceneStore, pulseAt, ndcToWorld } from './scene/store';

// Side of the screen the figure sits on: 1 = right half, -1 = left half, 0 = centred.
const SIDE_OFFSET = 1;

/**
 * Maps scroll position onto the particle morph. Each `[data-shape]` section holds its shape
 * for as long as it fills the viewport; the blend to the next shape happens over roughly one
 * screen height around the boundary between two sections.
 */
export function useScrollMorph() {
  useEffect(() => {
    let anchors: { a: number; b: number; shape: number; off: number }[] = [];
    const measure = () => {
      const vh = window.innerHeight;
      anchors = [...document.querySelectorAll<HTMLElement>('[data-shape]')].map((el) => {
        const r = el.getBoundingClientRect();
        const top = r.top + window.scrollY;
        const side = el.dataset.side;
        const a = top + vh * 0.35;
        return {
          a,
          b: Math.max(a, top + r.height - vh * 0.65),
          shape: Number(el.dataset.shape),
          off: side === 'left' ? SIDE_OFFSET : side === 'right' ? -SIDE_OFFSET : 0,
        };
      });
      update();
    };
    const update = () => {
      if (!anchors.length) return;
      const y = window.scrollY + window.innerHeight / 2;
      let i = 0;
      while (i < anchors.length - 1 && anchors[i + 1].a <= y) i++;
      const cur = anchors[i];
      const next = anchors[i + 1];
      let ease = 0;
      if (next && y > cur.b) {
        const t = Math.min(1, (y - cur.b) / Math.max(1, next.a - cur.b));
        ease = t * t * (3 - 2 * t);
      }
      const to = next ?? cur;
      sceneStore.morph = cur.shape + (to.shape - cur.shape) * ease;
      sceneStore.offsetX = cur.off + (to.off - cur.off) * ease;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    measure();
    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);
}

/** Pointer tracking for the particle repel, plus click ripples on empty space. */
export function usePointer() {
  useEffect(() => {
    const move = (e: PointerEvent) => {
      sceneStore.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStore.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      sceneStore.pointer.active = e.pointerType === 'mouse';
    };
    const leave = () => (sceneStore.pointer.active = false);
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a,button,input,select,textarea,label,iframe,[data-no-pulse]')) return;
      const [x, y] = ndcToWorld((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      pulseAt(x, y);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
}

/** Adds `is-in` once an element scrolls into view. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** Which nav section is currently in view. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Microphone level meter. Audio is analysed locally and never leaves the browser. */
export function useMicLevel() {
  const [state, setState] = useState<'off' | 'starting' | 'on' | 'denied' | 'unsupported'>('off');
  const stopRef = useRef<() => void>(() => {});

  const start = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setState('unsupported');
      return;
    }
    setState('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new AudioContext();
      const src = ctx.createMediaStreamSource(stream);
      const an = ctx.createAnalyser();
      an.fftSize = 1024;
      src.connect(an);
      const buf = new Float32Array(an.fftSize);
      let raf = 0;
      const tick = () => {
        an.getFloatTimeDomainData(buf);
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        sceneStore.level = Math.min(1, Math.sqrt(sum / buf.length) * 6);
        raf = requestAnimationFrame(tick);
      };
      tick();
      sceneStore.micOn = true;
      setState('on');
      stopRef.current = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        sceneStore.micOn = false;
        sceneStore.level = 0;
        setState('off');
      };
    } catch {
      setState('denied');
    }
  };

  useEffect(() => () => stopRef.current(), []);
  return { state, start, stop: () => stopRef.current() };
}
