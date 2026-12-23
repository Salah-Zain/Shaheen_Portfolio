'use client';

import { useEffect, useRef, useState } from 'react';
import { journey } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';

const periods = journey.map(({ when }) => when.match(/\d{4}/)?.[0] ?? when);
const years = Array.from(new Set(periods));

export default function Journey() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const period = periods[active];
  const yearIndex = years.indexOf(period);

  useEffect(() => {
    const timeline = list.current!;
    const rows = Array.from(timeline.children);
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      // A narrow viewport band follows the reading position without a scroll loop.
      const height = document.documentElement.clientHeight;
      const line = Math.round(innerWidth <= 760 ? Math.min(height * .46, 380) : height * .36);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.target === timeline) {
            // Keep the correct endpoint visible when a fast jump skips entire rows.
            if (!entry.isIntersecting) setActive(entry.boundingClientRect.top > line ? 0 : rows.length - 1);
          } else if (entry.isIntersecting) {
            setActive(rows.indexOf(entry.target));
          }
        }
      }, { rootMargin: `-${line}px 0px -${height - line - 1}px 0px` });
      observer.observe(timeline);
      rows.forEach(row => observer.observe(row));
    };
    observe();
    window.addEventListener('resize', observe);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', observe);
    };
  }, []);

  return <section className="wrap section columns" id="journey">
    <div className="sticky">
      <div className="label">{sectionLabel('journey')}</div>
      <h2>How I<br/><em>got here.
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 17 Q155 -8 298 13"/>
        </svg>
      </em></h2>
      <div className="journey-period" aria-hidden="true">
        <div className="year-window">
          <div className="year-reel" style={{transform: 'translateY(-' + yearIndex * 100 + '%)'}}>
            {years.map(year => <span key={year}>{year}</span>)}
          </div>
        </div>
        <div className="year-caption">
          <span>Milestone</span>
          <div className="journey-progress">
            <div style={{transform: `scaleX(${(active + 1) / journey.length})`}} />
          </div>
          <span><b>{String(active + 1).padStart(2, '0')}</b> / {journey.length}</span>
        </div>
      </div>
    </div>
    <ol className="timeline" ref={list}>
      {journey.map((j, i) => <li key={j.title} aria-current={active === i ? 'step' : undefined}>
        <span>{j.when}</span>
        <h3>{j.title}</h3>
        <p>{j.text}</p>
      </li>)}
    </ol>
  </section>;
}
