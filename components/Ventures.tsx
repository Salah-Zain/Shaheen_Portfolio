import Image from 'next/image';
import { ventures } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';

export default function Ventures() {
  return <section id="ventures" className="panel"><div className="wrap section">
    <div className="label">{sectionLabel('ventures')}</div>
    <h2>What I’ve<br/>helped <em>build.</em></h2>
    {ventures.map(v=><article key={v.name}>
      <div className="venture-art">
        <Image src={v.photo} alt={v.alt} fill style={{objectPosition:v.position}}
          sizes="(max-width: 760px) 88vw, (max-width: 1000px) 30vw, (max-width: 1655px) 35vw, 576px" />
      </div>
      <div className="identity">
        <small>{v.role}</small><h3>{v.name}</h3><p>{v.text}</p>
        <a className="textlink" href={v.url} target="_blank" rel="noopener noreferrer">{v.link} ↗</a>
      </div>
    </article>)}
  </div></section>;
}
