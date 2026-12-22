'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gallery } from '@/lib/content';

function Artwork({index, expanded=false}: {index:number; expanded?:boolean}) {
  const item = gallery[index];
  if (item.photo) return <Image src={item.photo} alt={item.label} fill sizes={expanded?'90vw':'(max-width: 760px) 45vw, 24vw'} />;
  return <span aria-hidden="true" className="poster" style={{
    backgroundPosition: `${index%4*100/3}% ${Math.floor(index/4)*100}%`
  }} />;
}

export default function Gallery() {
  const section=useRef<HTMLElement>(null);
  useEffect(()=>{
    const node=section.current!;
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      node.dataset.ready='true';
      observer.disconnect();
    },{rootMargin:'900px 0px'});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  const dialog=useRef<HTMLDialogElement>(null);
  const [index,set]=useState(0);
  const step=(delta:number)=>set(i=>(i+delta+gallery.length)%gallery.length);
  return <section ref={section} className="section wrap" id="gallery">
    <div className="label">05 &nbsp; / &nbsp; Gallery</div><h2>Selected <em>moments.</em></h2>
    <div className="grid">{gallery.map((g,i)=>
      <button key={g.label} onClick={()=>{set(i);dialog.current?.showModal();}}>
        <span className="print"><Artwork index={i}/></span><span className="caption">{g.label}</span>
      </button>)}</div>
    <dialog ref={dialog} aria-label="Gallery" onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}
      onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);}}>
      <div key={index} className="print"><Artwork index={index} expanded /></div>
      <p aria-live="polite">{gallery[index].label}</p>
      <div className="controls">
        <button aria-label="Previous artwork" onClick={()=>step(-1)}>←</button>
        <button onClick={()=>dialog.current?.close()}>Close</button>
        <button aria-label="Next artwork" onClick={()=>step(1)}>→</button>
      </div>
    </dialog>
  </section>;
}




