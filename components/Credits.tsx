'use client';

import { useRef, useState } from 'react';
import { recognition, stages } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';
import './credits.css';

const groups = [
  { name: 'On Stage', items: stages },
  { name: 'Recognition', items: recognition },
] as const;

export default function Credits() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState(stages[0]);
  const dialog = useRef<HTMLDialogElement>(null);


  return <section id="credits" className="wrap credits" aria-label="Speaking and recognition">
    <div className="label">{sectionLabel('credits')}</div>
    <div role="tablist" aria-label="Highlights" className="credit-tabs">
      {groups.map(({ name, items }, i) =>
        <button key={name} role="tab" id={`credit-tab-${i}`} aria-controls={`credit-panel-${i}`}
          aria-selected={active === i} tabIndex={active === i ? 0 : -1}
          onClick={() => setActive(i)}
          onKeyDown={e => {
            const next = { ArrowRight: 1-i, ArrowLeft: 1-i, Home: 0, End: 1 }[e.key];
            if (next === undefined) return;
            e.preventDefault();
            setActive(next);
            document.getElementById(`credit-tab-${next}`)?.focus();
          }}>
          {name}<sup>{String(items.length).padStart(2,'0')}</sup>
        </button>)}
    </div>
    {groups.map(({name, items}, i) =>
      <div key={name} role="tabpanel" id={`credit-panel-${i}`} aria-labelledby={`credit-tab-${i}`} hidden={i !== active}>
        <ol>{items.map((item, j) =>
          <li key={item.photo}>
            <button className="credit-row" aria-haspopup="dialog" onClick={() => {
              setSelected(item);
              dialog.current?.showModal();
            }}>
              <small aria-hidden="true">{String(j+1).padStart(2,'0')}</small>
              <span>{item.label}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 20 20 4M5 4h15v15"/>
              </svg>
              <span className="credit-preview" data-full={item.fullPreview} aria-hidden="true">
                <img src={item.photo} loading="lazy" alt="" />
              </span>
            </button>
          </li>)}</ol>
      </div>)}
    <dialog ref={dialog} aria-labelledby="credit-title" className="credit-detail"
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <div>
        <img src={selected.photo} loading="lazy" alt="" />
        <h3 id="credit-title">{selected.label}</h3>
        <button onClick={() => dialog.current?.close()}>Close</button>
      </div>
    </dialog>
  </section>;
}
