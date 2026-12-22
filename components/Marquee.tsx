'use client';
import { useEffect, useRef } from 'react';
import { motion, clamp } from '@/lib/motion';

/** A text band that drifts on its own and speeds up and leans with scroll speed. */
export default function Marquee({ items, dir = 1, variant = 'ivory' }: { items: readonly string[]; dir?: 1 | -1; variant?: 'ivory' | 'outline' | 'dark' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let off = 0, raf = 0;
    const loop = () => {
      if (!motion.reduce) {
        const w = el.scrollWidth / 4;
        off = (off + 1.1 + Math.abs(motion.vel) * 0.35) % w;
        const x = dir > 0 ? -off : -w + off;
        el.style.transform = `translate3d(${x}px,0,0) skewX(${clamp(-motion.vel * 0.4, -12, 12)}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir]);
  const row = [0, 1, 2, 3].flatMap((n) => items.map((m, i) => <span key={`${n}-${i}`}>{m}</span>));
  return (
    <div className={`vm ${variant}`} aria-hidden="true">
      <div className="vt" ref={ref}>{row}</div>
    </div>
  );
}
