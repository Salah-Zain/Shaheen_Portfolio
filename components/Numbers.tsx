'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from './useMotion';
import { numbers } from '@/lib/content';

const format = new Intl.NumberFormat('en-IN');

export default function Numbers() {
  const enabled = useMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !ref.current) return;

    const counters = Array.from(ref.current.querySelectorAll<HTMLElement>('[data-count]'));
    const running = new Map<HTMLElement, number>();
    let frame = 0;

    function render(el: HTMLElement, progress: number) {
      const value = Math.round(Number(el.dataset.count) * progress);
      const text = format.format(value) + (el.dataset.suf ?? '');
      if (el.textContent !== text) el.textContent = text;
    }

    function tick(now: number) {
      frame = 0;
      running.forEach((start, el) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1200));
        render(el, 1 - (1 - t) ** 2);
        if (t === 1) running.delete(el);
      });
      if (running.size) frame = requestAnimationFrame(tick);
    }

    // Re-arm only after a full exit so small scroll reversals don't restart a count.
    const observer = new IntersectionObserver(entries => {
      const start = performance.now();
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        if (entry.isIntersecting) running.set(el, start);
        else running.delete(el);
        render(el, entry.isIntersecting ? 0 : 1);
      }
      if (running.size && !frame) frame = requestAnimationFrame(tick);
    });

    counters.forEach(el => observer.observe(el));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      counters.forEach(el => render(el, 1));
    };
  }, [enabled]);

  return (
    <section className="section" id="proof">
      <div className="wrap">
        <div className="label">03 &nbsp; / &nbsp; Impact</div>
        <h2 className="sr">Reach in numbers.</h2>
        <div className="nums" ref={ref}>
          {numbers.map(({ value, suffix, label }) => (
            <div key={label}>
              <b data-count={value} data-suf={suffix}>{format.format(value)}{suffix}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
