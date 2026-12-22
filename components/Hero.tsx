'use client';
import { useEffect, useRef, useState } from 'react';
import { person } from '@/lib/content';
import { motion } from '@/lib/motion';
import Photo from './Photo';

function Split({ text, start }: { text: string; start: number }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="ch" aria-hidden="true" style={{ ['--i' as string]: start + i }}>{c}</span>
      ))}
    </>
  );
}

export default function Hero() {
  const ghost = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLDivElement>(null);
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    let raf = 0;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const loop = () => {
      if (!motion.reduce) {
        const y = scrollY, { nx, ny } = motion;
        ghost.current?.style.setProperty('--gx', `${-y * 0.35 + nx * -40}px`);
        ghost.current?.style.setProperty('--gy', `${y * 0.25 + ny * -30}px`);
        const p = portrait.current;
        if (p) {
          if (fine) { p.style.setProperty('--ry', `${-12 + nx * 18}deg`); p.style.setProperty('--rx', `${6 - ny * 14}deg`); }
          p.querySelectorAll<HTMLElement>('[data-depth]').forEach((c) => {
            const d = Number(c.dataset.depth); c.style.translate = `${nx * d}px ${ny * d - y * d * 0.006}px`;
          });
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const press = (on: boolean) => { motion.hold = on ? 1 : 0; setHolding(on); };

  return (
    <header className="band hero" id="top">
      <div className="ghost" ref={ghost} aria-hidden="true">VOICE</div>
      <div className="wrap hgrid">
        <div>
          <div className="kick">{person.place}</div>
          <h1 className="name" aria-label={`${person.firstName} ${person.lastName}`}>
            <span className="ln1"><Split text={person.firstName} start={0} /></span><br />
            <span className="ln2"><Split text={person.lastName} start={8} /></span>
          </h1>
          <div className="role">{person.tags.map((t) => <span key={t}>{t}</span>)}</div>
          <p className="hline">{person.heroLine} <span className="serif">{person.heroAccent}</span></p>
          <div className="btns">
            <button
              type="button"
              className={`btn lime mag hold${holding ? ' on' : ''}`}
              onPointerDown={() => press(true)} onPointerUp={() => press(false)} onPointerLeave={() => press(false)} onPointerCancel={() => press(false)}
              onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') press(true); }} onKeyUp={() => press(false)}
              onContextMenu={(e) => e.preventDefault()}
            >
              <span className="pulse" aria-hidden="true" />
              {holding ? 'Take your time. I\'m listening.' : 'Press and hold'}
            </button>
            <a className="btn mag" href="#connect">Let&apos;s talk</a>
          </div>
          <div className="hint"><i />Scroll slowly. The dots are a voice finding its shape.</div>
        </div>
        <div className="pstage">
          <div className="portrait" ref={portrait}>
            <Photo slot={person.portrait} priority />
            {person.chips.map((c, i) => (
              <div key={c.title} className={`chip c${i + 1}`} data-depth={c.depth}><b>{c.title}</b>{c.text}</div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
