'use client';

import { useRef, useState } from 'react';

import { sections } from '@/lib/sections';
const chapters = sections.slice(1);

export default function Chapters() {
  const [open,setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <div className="chapters" onBlur={e=>{
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }} onKeyDown={e=>{
    if(e.key==='Escape'){setOpen(false);toggle.current?.focus();}
  }}>
    <button ref={toggle} aria-expanded={open} aria-controls="chapter-list" aria-label={`Browse ${chapters.length} chapters`}
      onClick={()=>setOpen(!open)}>{chapters[0].number} / {String(chapters.length).padStart(2, '0')} <span className="rail" /></button>
    <div id="chapter-list" hidden={!open}>
      {chapters.map(({id,label,number})=><a href={'#'+id} key={id} onClick={()=>setOpen(false)}>
        <span>{number}</span> {label}
      </a>)}
    </div>
  </div>;
}
