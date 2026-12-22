'use client';

import { useEffect, useState } from 'react';

// A dotted orthographic globe centered over the Indian Ocean.
const coastlines = [
  [[-17,35],[7,37],[32,32],[43,12],[51,10],[42,-5],[34,-24],[20,-35],[11,-18],[8,3],[-12,6]],
  [[-9,38],[10,58],[29,71],[75,72],[128,68],[165,64],[142,51],[119,38],[109,20],[103,4],[92,23],[86,22],[76,7],[67,23],[57,25],[42,36],[29,41],[13,43]],
  [[34,31],[57,24],[51,16],[44,13]],[[115,-21],[138,-12],[154,-25],[148,-38],[116,-34]],
  [[47,-13],[50,-15],[45,-26],[43,-23]],[[98,4],[120,-6],[131,-8],[112,-9]]
];
const dots = Array<string>(11).fill('');
for(let lat=-81;lat<=81;lat+=4) {
  const phi=lat*Math.PI/180;
  for(let lon=-35;lon<=140;lon+=4/Math.cos(phi)){
    const land=coastlines.some(poly=>{
      let inside=false;
      poly.forEach(([x,y],i)=>{
        const [a,b]=poly[(i+1)%poly.length];
        if((y>lat)!==(b>lat) && lon<(a-x)*(lat-y)/(b-y)+x) inside=!inside;
      });
      return inside;
    });
    if(!land) continue;
    const theta=(lon-52)*Math.PI/180;
    const x=Math.round(50+48*Math.cos(phi)*Math.sin(theta));
    const y=Math.round(50-48*Math.sin(phi));
    dots[Math.round(10*Math.cos(theta))]+=`M${x} ${y}h.01`;
  }
}

export default function Location() {
  const [time,setTime]=useState('');
  useEffect(()=>{
    const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
    const update=()=>setTime(clock.format(new Date()));
    update();
    const timer=setInterval(update,15000);
    return ()=>clearInterval(timer);
  },[]);
  return <div className="location">
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="49" stroke="#525252" fill="none" strokeWidth=".7"/>
      {dots.map((path,i)=><path key={i} d={path} stroke="#eee" strokeWidth="2.3" strokeLinecap="round" opacity={i/10}/>)}
      <path d="M68 40v54" stroke="#aaa" strokeWidth=".9"/>
      <circle cx="68" cy="40" r="6" fill="#fff" opacity=".35"/>
      <circle cx="68" cy="40" r="3" fill="#fff"/>
    </svg>
    <div><b>Kozhikode <time>{time}</time></b><br/>Kerala, India</div>
  </div>;
}
