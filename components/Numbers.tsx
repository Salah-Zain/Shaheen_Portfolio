'use client';
import { useEffect, useRef } from 'react';
import { numbers } from '@/lib/content';
import { motion, clamp } from '@/lib/motion';

export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting || motion.reduce) return;
      io.unobserve(e.target);
      const el = e.target as HTMLElement, end = Number(el.dataset.count), suf = el.dataset.suf ?? '', t0 = performance.now();
      const tick = (t: number) => {
        const k = clamp((t - t0) / 1600), v = Math.round(end * (1 - Math.pow(1 - k, 4)));
        el.textContent = v.toLocaleString('en-IN') + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    ref.current?.querySelectorAll('[data-count]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section className="band" id="proof" style={{ background: 'linear-gradient(var(--f8),var(--f9))' }}>
      <div className="wrap">
        <div className="kick">In numbers</div>
        <h2 className="sr">Rooms that listened.</h2>
        <div className="nums" ref={ref}>
          {numbers.map((n) => (
            <div key={n.label}>
              <b data-count={n.value} data-suf={n.suffix}>{n.value.toLocaleString('en-IN')}{n.suffix}</b>
              <span>{n.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
