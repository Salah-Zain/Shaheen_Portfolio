'use client';

import { useEffect, useRef, useState } from 'react';

// Each family of contours moves as a single layer. No per-frame script or canvas.
export default function Voice() {
  const figure = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    const observer = new IntersectionObserver(([entry]) => {
      entry.target.classList.toggle('offscreen', !entry.isIntersecting);
    });
    observer.observe(figure.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', sync);
    };
  }, []);
  return <figure ref={figure} className="voice" data-paused={paused}>
    <svg viewBox="0 0 600 530" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="ink" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#191919" />
          <stop offset=".46" stopColor="#666" />
          <stop offset=".8" stopColor="#ccc" />
          <stop offset="1" stopColor="#444" />
        </linearGradient>
        <radialGradient id="haze"><stop stopColor="#ddd" stopOpacity=".56"/><stop offset="1" stopColor="#ddd" stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="319" cy="265" rx="280" ry="260" fill="url(#haze)"/>
      {[0,1].map(layer=><g key={layer} stroke="url(#ink)" strokeWidth={layer ? .85 : 1.15} opacity={layer ? .55 : .96}>
        {Array.from({length:76},(_,i)=>{
          const t=(i+layer*.5)/76;
          const x=109+390*t;
          const y=266+74*Math.sin(t*6.28+.45);
          return <ellipse key={i} cx={x.toFixed(2)} cy={y.toFixed(2)}
            rx={(56+37*Math.cos(6.28*t)).toFixed(2)}
            ry={(74+143*Math.sin(Math.PI*t)).toFixed(2)}
            transform={`rotate(${(-62+138*t+26*Math.sin(t*6.28)).toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)})`}/>;
        })}
      </g>)}
    </svg>
    <figcaption><button aria-label={paused?'Play animation':'Pause animation'} onClick={()=>setPaused(!paused)}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
        <path d={paused?'M4 2L14 8 4 14Z':'M3 2h3v12H3zM10 2h3v12h-3z'}/>
      </svg>
    </button>Voice in motion</figcaption>
  </figure>;
}
