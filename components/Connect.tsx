import { socials } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';
import Icon from './Icon';

export default function Connect() {
  return <section id="connect" className="panel">
    <div className="wrap section">
      <div className="label">{sectionLabel('connect')}</div>
      <h2>Let every voice <em>be heard.</em></h2>
      <p>Speech therapists, young people who stammer, parents, event hosts, partners and investors. I’d love to hear from you.</p>
      <ul className="social">{socials.map(s=>
        <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">
          <Icon name={s.icon}/><span>{s.name}<small>{s.handle}</small></span>↗
        </a></li>)}</ul>
      <a className="textlink" href="#top">Back to top ↑</a>
    </div>
  </section>;
}
