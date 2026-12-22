import { person } from '@/lib/content';
import Portrait from './Portrait';
import Location from './Location';


export default function Hero() {
  return <header id="top">
    <nav aria-label="Main" className="mast">
      <a className="wordmark" href="#top" aria-label="Shaheen KP, home">
        <span>Shaheen KP</span><span aria-hidden="true">Shaheen KP</span>
      </a>
      <span className="occupation">{person.title} · Speaker</span>
      <a className="availability" href="#connect"><i/>Get in touch</a>
      <div className="nav-links">
        <a href="#story">About</a><a href="#ventures">Ventures</a><a href="#connect">Contact</a>
      </div>
    </nav>
    <Portrait />
    <Location />
    <div className="intro">
      <h1><span>Every voice</span> <span>deserves to</span> <span><em>be heard.
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength="1" d="M2 17 Q155 -8 298 13" />
        </svg>
      </em></span></h1>
      <p>I’m Shaheen, founder of ZLAQA AI. I build tools and communities for people who stammer.</p>
      <div className="actions">
        <a href="#connect" className="pill">Let’s talk</a>
        <a href="#ventures" className="work-link">See ventures <span aria-hidden="true">↘</span></a>
      </div>
    </div>
  </header>;
}
