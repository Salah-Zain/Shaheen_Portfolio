'use client';
import { useState, useRef } from 'react';

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <nav aria-label="Main" className="wrap" onKeyDown={e=>{
    if(e.key==='Escape'){setOpen(false); toggle.current?.focus();}
  }} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setOpen(false);}}>
    <a href="#top" className="logo" aria-label="Shaheen KP home" onClick={()=>setOpen(false)}>SK<span>.</span></a>
    <button ref={toggle} className="menu" aria-expanded={open} aria-controls="links" onClick={()=>setOpen(!open)}>{open?'Close ×':'Menu ☰'}</button>
    <div id="links" className={open?'open':''}>
      {['Story','Ventures','Journey','Gallery'].map((item,i)=>
        <a key={item} href={'#'+(i===0?'story':item.toLowerCase())} onClick={()=>setOpen(false)}>{item}</a>)}
    </div>
    <a className="contact-link" href="#connect" onClick={()=>setOpen(false)}>Get in touch <span aria-hidden="true">↗</span></a>
  </nav>;
}

