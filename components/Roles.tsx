import { roles } from '@/lib/content';

export default function Roles() {
  return (
    <section className="band light" id="me">
      <div className="wrap">
        <div className="kick">What I do</div>
        <h2 className="sr">One person. Four sides.</h2>
        <p className="lead" style={{ marginTop: 18 }}>A coder who learned to ship. A founder who learned to listen. A speaker who learned the pause is part of the voice.</p>
        <div className="roles">
          {roles.map((r) => (
            <article key={r.title} className={`rc tilt${r.dark ? ' dark' : ''}`}>
              <div className="orbit" />
              <div className="big">{r.title} <span className="serif">{r.sub}</span></div>
              <p>{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
