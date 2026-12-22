import { ventures } from '@/lib/content';
import Icon from './Icon';

export default function Ventures() {
  return (
    <section className="band" id="build" style={{ background: 'var(--f8)' }}>
      <div className="wrap">
        <div className="kick">What I build</div>
        <h2 className="sr">Work with a reason behind it.</h2>
        <p className="lead" style={{ marginTop: 18 }}>A company, a community and the software that came before them. All of it points the same way: more people heard.</p>
        <div className="vgrid">
          {ventures.map((v) => (
            <article key={v.name} className="vc">
              <div>
                <div className="ic"><Icon name={v.icon} color="#9be03c" /></div>
                <span className="tagl">{v.role}</span>
                <h3 style={{ fontSize: 26 }}>{v.name}</h3>
                <p>{v.text}</p>
                <a href={v.url} target="_blank" rel="noopener noreferrer">{v.link} &rarr;</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
