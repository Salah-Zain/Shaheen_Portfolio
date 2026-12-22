'use client';
import { useEffect, useRef } from 'react';
import { quotes } from '@/lib/content';
import { motion, clamp } from '@/lib/motion';

/** Quote cards that stick and stack, each one shrinking a little as the next slides over it. */
export default function Quotes() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = [...ref.current!.querySelectorAll<HTMLElement>('.sn')];
    let raf = 0;
    const loop = () => {
      if (!motion.reduce) cards.forEach((el, i) => {
        const next = cards[i + 1]; if (!next) return;
        const k = clamp(1 - (next.getBoundingClientRect().top - 100) / (innerHeight * 0.7));
        el.style.setProperty('--s', (1 - k * 0.06).toFixed(4));
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section className="band" id="notes" style={{ background: 'var(--f9)' }}>
      <div className="wrap">
        <div className="kick">In my own words</div>
        <h2 className="sr">Things I believe.</h2>
        <div className="stack" ref={ref}>
          {quotes.map((q, i) => (
            <figure key={i} className="sn" style={{ ['--i' as string]: i }}>
              <p>{q.text}</p>
              <small>{q.note}</small>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
