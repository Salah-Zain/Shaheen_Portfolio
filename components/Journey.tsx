import { journey } from '@/lib/content';
import HorizontalPin from './HorizontalPin';

export default function Journey() {
  return (
    <HorizontalPin id="journey" kicker="The journey" title="From one idea to a team." lead="Keep scrolling. The road moves sideways.">
      {journey.map((s, i) => (
        <article key={i} className={`jc${s.key ? ' key' : ''}`}>
          <div className="yr">{s.when}</div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </article>
      ))}
    </HorizontalPin>
  );
}
