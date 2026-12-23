'use client';

import { useEffect, useRef, useState } from 'react';
import { sections } from '@/lib/sections';


export default function SectionNav() {
  const [active, setActive] = useState(sections[0]);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const targets = sections.map(({id}) => document.getElementById(id)!);
    // Update on section boundaries, including when jumping backwards via a link.
    const sync = () => {
      const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.findLastIndex(el => el.getBoundingClientRect().top <= innerHeight * .4);
      setActive(atEnd ? sections[sections.length - 1] : sections[Math.max(0, current)]);
    };
    let observer: IntersectionObserver;
    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(sync, {
        rootMargin: `0px 0px -${window.innerHeight * .6}px 0px`,
      });
      targets.forEach(el => observer.observe(el));
      sync();
    };
    observe();
    window.addEventListener('scrollend', sync);
    window.addEventListener('resize', observe);
    return () => {
      observer.disconnect();
      window.removeEventListener('scrollend', sync);
      window.removeEventListener('resize', observe);
    };
  }, []);

  return <>
    <nav aria-label="Section progress" className="section-track">
      {sections.map(({id,label})=>
        <a key={id} href={'#'+id} aria-label={label} aria-current={active.id===id?'location':undefined}>
          <span>{label}</span>
        </a>)}
    </nav>
    {active.id!=='top' && <div className="section-tag">({active.number}) {active.label}</div>}
    <div className="menu-dock" data-home={active.id==='top'}>
      <a href="#top" aria-label="Return to top">SK.</a>
      <span>({active.number}) {active.label}</span>
      <button className="float-menu" aria-label="Open section menu"
        aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>
        <span/><span/>
      </button>
    </div>
    <dialog className="index-sheet" ref={dialog} aria-label="Portfolio sections"
      onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close();}}>
      <div>
        <div className="index-head"><span>Menu</span><button onClick={()=>dialog.current?.close()}>Close ×</button></div>
        {sections.map(({id,label,number},i)=>
          <a key={id} href={'#'+id} aria-current={active.id===id?'location':undefined}
            style={{animationDelay: i*38+'ms'}} onClick={()=>dialog.current?.close()}>
            <small>{number}</small>{label}<span aria-hidden="true">↗</span>
          </a>)}
      </div>
    </dialog>
  </>;
}

