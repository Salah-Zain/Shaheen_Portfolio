'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { person } from '@/lib/content';
import { useMotion } from './useMotion';

function Wave({ bars }: { bars: number }) {
  return <svg aria-hidden="true" className="voice-wave" viewBox={`0 0 ${bars} 100`} preserveAspectRatio="none">
    {Array.from({ length: bars }, (_, i) => {
      const x = i / bars;
      // Stagger a shared speech pattern so each crest travels across the portrait.
      const delay = bars === 84 ? x * 6 - 8 : x * 2 - 2;
      return <path key={i} d={`M${i+.5} 4v92`}
        style={{ animationDelay: `${delay}s` }} />;
    })}
  </svg>;
}

export default function Portrait() {
  const photo=useRef<HTMLImageElement>(null);
  const layer=useRef<HTMLCanvasElement>(null);
  const enabled=useMotion();

  useEffect(() => {
    const portrait = photo.current?.parentElement;
    const hero = portrait?.closest('header');
    if (!portrait || !hero || !enabled) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const x = (event.clientX / innerWidth - .5) * 16;
      const y = (event.clientY / innerHeight - .5) * 10;
      portrait.style.translate = `${x}px ${y}px`;
    };
    const reset = () => { portrait.style.translate = ''; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', reset);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [enabled]);

  useEffect(()=>{
    const image=photo.current!, canvas=layer.current!;
    if(!image || !canvas) return;
    let raf=0, disposed=false;
    const listeners = new AbortController();
    const finish=()=>{
      cancelAnimationFrame(raf);
      image.style.opacity='';
      canvas.style.opacity='0';
      canvas.width=canvas.height=1;
    };
    const reveal=()=>{
      if(disposed) return;
      const compact=innerWidth<760;
      const w=navigator.hardwareConcurrency<=4?54:compact?60:88, h=Math.round(w*1.25);
      const sampler=document.createElement('canvas');
      sampler.width=w;sampler.height=h;
      const sample=sampler.getContext('2d'), ctx=canvas.getContext('2d');
      if(!sample || !ctx) return;
      sample.drawImage(image,0,0,w,h);
      const pixels=sample.getImageData(0,0,w,h).data;
      const groups=Array.from({length:12},()=>[] as number[]);
      for(let i=0;i<w*h;i++){
        const l=pixels[i*4+1];
        if(l<24) continue;
        const x=i%w, y=Math.floor(i/w), a=Math.random()*Math.PI*2;
        const d=w*(.16+Math.random()*.92);
        groups[Math.floor(l*12/256)].push(x,y,Math.cos(a)*d,Math.sin(a)*d,Math.random());
      }
      canvas.width=w*9;canvas.height=h*6;
      ctx.setTransform(3,0,0,3,3*w,1.5*h);
      image.style.animation='none';
      image.style.opacity='0';
      // Keep a single set of particles so reversing the scroll retraces their paths.
      const start = performance.now();
      const playIntro = enabled && scrollY < 2 && !document.hidden;
      const portrait = image.parentElement!;
      let distance = 1;
      let last = -1;
      const frame = (now: number) => {
        raf = 0;
        const intro = playIntro ? Math.min(1, Math.max(0, (now-start)/1450)) : 1;
        const progress = enabled ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
        const exit = progress * progress * (3 - 2 * progress);
        const t = Math.min(intro, 1-exit);
        if (intro < 1) schedule();
        if (t === last) return;
        last = t;
        const fade = Math.max(0, (t-.46)/.54);
        const blend = fade * fade * (3 - 2 * fade);
        image.style.opacity = String(blend);
        canvas.style.opacity = String((1-blend)*Math.min(1,t*4));
        if (t === 1 || t === 0) return;
        ctx.clearRect(-w,-h/2,3*w,2*h);
        groups.forEach((points,k)=>{
          ctx.fillStyle='rgb(245 245 245 / '+((k+1)/12)+')';
          for(let j=0;j<points.length;j+=5){
            const v=Math.max(0,1-t*(1.1+points[j+4]*.45));
            const drift=enabled ? v*v : 0;
            ctx.fillRect(points[j]+points[j+2]*drift,points[j+1]+points[j+3]*drift,.66,.66);
          }
        });
      };
      const schedule = () => {
        if (!raf) raf = requestAnimationFrame(frame);
      };
      const measure = () => {
        distance = (portrait.offsetTop + portrait.offsetHeight) * .84;
        schedule();
      };
      const { signal } = listeners;
      window.addEventListener('scroll', schedule, { passive:true, signal });
      window.addEventListener('resize', measure, { signal });
      measure();
    };
    if (enabled) image.decode().then(reveal).catch(()=>{image.style.opacity='';});
    return ()=>{disposed=true;listeners.abort();finish();};
  },[enabled]);

  return <div className="founder-portrait">
    <Wave bars={84} />
    <Wave bars={32} />
    <Image ref={photo} src={person.portrait.photo || '/founder.webp'} alt={person.portrait.photo ? person.fullName : ''}
      fill sizes="(max-width:760px) 90vw, 42vw" unoptimized={!person.portrait.photo} preload />
    <canvas aria-hidden="true" ref={layer}/>
  </div>;
}
