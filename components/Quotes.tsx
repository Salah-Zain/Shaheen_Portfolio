'use client';
import { useState } from 'react';
import { quotes } from '@/lib/content';

export default function Quotes() {
  const [i, set] = useState(0);
  return <section className="light"><div className="wrap section quotes" aria-label="In my own words">
    <div aria-live="polite"><div className="label">{quotes[i].note}</div>
    <blockquote key={i}>“{quotes[i].text}”</blockquote></div>
    <button aria-label="Previous quote" onClick={()=>set((i+quotes.length-1)%quotes.length)}>←</button>
    <span>{i+1} / {quotes.length}</span>
    <button aria-label="Next quote" onClick={()=>set((i+1)%quotes.length)}>→</button>
  </div></section>;
}

