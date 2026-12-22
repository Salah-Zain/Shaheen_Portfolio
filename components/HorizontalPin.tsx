'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { motion, clamp } from '@/lib/motion';

/**
 * Pins a section to the screen while vertical scrolling moves its row of cards fully left.
 * Once the last card is in view, the page carries on scrolling down.
 */
export default function HorizontalPin({ id, kicker, title, lead, children, tilt = false }: {
  id: string; kicker: string; title: string; lead: string; children: ReactNode; tilt?: boolean;
}) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sec.current!, tr = track.current!;
    let dist = 0, raf = 0, v = 0, last = 0;
    const size = () => {
      const flat = motion.reduce || innerHeight < 520;
      el.classList.toggle('flat', flat);
      if (flat) { el.style.height = ''; tr.style.transform = ''; return; }
      dist = Math.max(0, tr.scrollWidth - innerWidth);
      el.style.height = `${innerHeight + dist * 1.15}px`;
    };
    const loop = () => {
      if (!el.classList.contains('flat')) {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          const p = clamp(-r.top / Math.max(1, dist * 1.15)), x = -p * dist;
          v = v * 0.8 + (x - last) * 0.2; last = x;
          tr.style.transform = `translate3d(${x}px,0,0)`;
          bar.current?.style.setProperty('--jp', String(p));
          if (tilt) {
            const c = innerWidth / 2;
            [...tr.children].forEach((it) => {
              const rr = it.getBoundingClientRect(), o = clamp((rr.left + rr.width / 2 - c) / innerWidth, -1.4, 1.4);
              const h = it as HTMLElement;
              h.style.setProperty('--ry', `${-o * 30}deg`); h.style.setProperty('--sc', (1 - Math.abs(o) * 0.12).toFixed(3));
              h.style.setProperty('--sk', `${clamp(v * 0.3, -8, 8)}deg`);
            });
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    size();
    addEventListener('resize', size);
    document.fonts?.ready.then(size);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, [tilt]);

  return (
    <section className="hz" id={id} ref={sec} aria-label={title}>
      <div className="pin">
        <div className="top">
          <div><div className="kick">{kicker}</div><h2>{title}</h2></div>
          <p className="lead" style={{ maxWidth: '34ch' }}>{lead}</p>
        </div>
        <div className={`track${tilt ? ' gtrack' : ''}`} ref={track}>{children}</div>
        <div className="jbar"><i ref={bar} /></div>
      </div>
    </section>
  );
}
