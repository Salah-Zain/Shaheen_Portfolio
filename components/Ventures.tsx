import { ventures } from '@/lib/content';

function Mark({ icon }: { icon: string }) {
  return <svg viewBox="0 0 320 180" fill="none" stroke="currentColor" aria-hidden="true">
    {icon==='mic' ? Array.from({length:43},(_,i)=>{
      const amplitude=4+Math.round(54*Math.sin(Math.PI*i/42)**2*(.58+.42*Math.cos(i*.58)));
      return <path key={i} d={`M${34+i*6} ${90-amplitude}v${amplitude*2}`} strokeWidth="3" strokeLinecap="round" style={{animationDelay:i*-.05+'s'}}/>;
    }) : icon==='people' ? Array.from({length:18},(_,i)=>
      <ellipse key={i} cx="160" cy="90" rx="91" ry="32" transform={`rotate(${i*10} 160 90)`}/>
    ) : Array.from({length:10},(_,i)=>
      <path key={i} d="M160 18 254 58 160 98 66 58Z" transform={`translate(0 ${i*7})`}/>
    )}
  </svg>;
}

export default function Ventures() {
  return <section id="ventures" className="panel"><div className="wrap section">
    <div className="label">03 / Selected ventures</div><h2>What I’ve<br/>helped <em>build.</em></h2>
    {ventures.map(v=><article key={v.name}>
      <div className={'venture-art '+v.icon}><Mark icon={v.icon}/></div>
      <div className="identity">
        <small>{v.role}</small><h3>{v.name}</h3><p>{v.text}</p>
        <a className="textlink" href={v.url} target="_blank" rel="noopener noreferrer">{v.link} ↗</a>
      </div>
    </article>)}
  </div></section>;
}
