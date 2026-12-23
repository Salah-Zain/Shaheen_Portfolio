import Image from 'next/image';
import { person, story } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';

export default function Story() {
  return <section id="story" className="wrap section" aria-labelledby="story-title">
    <div className="label">{sectionLabel('story')}</div>
    <div className="story-layout">
      <h2 id="story-title">I stammer.<br/>I also <em>speak.
        <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 17 Q155 -8 298 13" />
        </svg>
      </em></h2>
      <figure>
        <Image src="/photos/gallery-malabar.webp" width={1800} height={1200}
          sizes="(max-width: 760px) 88vw, (max-width: 1000px) 71vw, (max-width: 1655px) 58vw, 960px"
          alt="Shaheen speaking into a microphone at The Malabar Gathering" />
        <figcaption>
          <svg viewBox="0 0 50 24" aria-hidden="true">
            <path d="M1 10v4 M5 7v10 M9 4v16 M13 8v8 M17 10v4 M21 6v12 M25 1v22 M29 5v14 M33 9v6 M37 7v10 M41 5v14 M45 9v6 M49 11v2" />
          </svg>
          The Malabar Gathering <span>Kozhikode</span>
        </figcaption>
      </figure>
      <div className="prose">
        <p>{story.opening} {person.heroAccent}</p>
        <p>{story.personal}</p>
        <p>{story.work}</p>
        <a href="#journey">My journey <span aria-hidden="true">↘</span></a>
      </div>
    </div>
  </section>;
}
