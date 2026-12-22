'use client';
import { useEffect, useRef } from 'react';
import { story } from '@/lib/content';
import { motion, clamp } from '@/lib/motion';

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current!, words = [...box.querySelectorAll<HTMLElement>('.w')];
    let raf = 0;
    const loop = () => {
      const vh = innerHeight, r = box.getBoundingClientRect();
      const lit = motion.reduce ? words.length : Math.floor(clamp((vh * 0.8 - r.top) / (r.height + vh * 0.15)) * words.length);
      words.forEach((w, i) => w.style.setProperty('--o', i < lit ? '1' : '.28'));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section className="band story" id="story">
      <div className="wrap">
        <div className="stick">
          <div className="kick">The story</div>
          <h2 className="sr">Why I do what I do.</h2>
          <p className="lead" style={{ marginTop: 18 }}>Every founder has a reason. Mine shows up every time I speak.</p>
        </div>
        <div className="say" ref={ref}>
          {story.map((p, i) => (
            <p key={i} className={p.accent ? 'serif hl' : undefined}>
              {p.text.split(' ').map((w, j) => <span key={j} className="w">{w} </span>)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
