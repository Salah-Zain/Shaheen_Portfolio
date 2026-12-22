import { person, story } from '@/lib/content';

export default function Story() {
  return <section id="story" className="wrap section">
    <div className="label">01 / About</div>
    <div className="columns">
      <h2 className="sticky">I stammer.<br/>I also <em>speak.</em></h2>
      <div className="prose">
        <p>For years, my stammer decided which rooms I walked into. <em>{person.heroAccent}</em></p>
        {story.map(p=><p key={p.text}>{p.accent?<em>{p.text}</em>:p.text}</p>)}
      </div>
    </div>
  </section>;
}
