'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { gallery, wellWishers } from '@/lib/content';
import { sectionLabel } from '@/lib/sections';

export default function Gallery({ people = false }: { people?: boolean }) {
  const items = people ? wellWishers : gallery;
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (delta: number) => setIndex(i => (i + delta + items.length) % items.length);
  const current = items[index];

  const id = people ? 'well-wishers' : 'gallery';
  return <section className="section wrap" id={id}>
    <div className="label">{sectionLabel(id)}</div>
    <h2>{people ? <>Well <em>Wishers.</em></> : <>Selected <em>moments.</em></>}</h2>
    <div className="grid">{items.map((item, i) =>
      <button key={item.photo} aria-haspopup="dialog" onClick={() => {
        setIndex(i);
        dialog.current?.showModal();
      }}>
        <span className="print">
          <Image src={item.photo} alt="" fill
            sizes={people ? '(max-width:760px) 88vw, 44vw' : '(max-width:760px) 44vw, 18vw'} />
        </span>
        <span className="caption">{item.label}</span>
        {item.detail && <span className="person-detail">{item.detail}</span>}
      </button>)}
    </div>
    <dialog ref={dialog} aria-label={people ? 'Well Wishers' : 'Gallery'}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}>
      <div key={current.photo} className="print">
        <Image src={current.photo} fill sizes="(max-width:760px) 85vw, 640px" alt={current.label} />
      </div>
      <p aria-live="polite">{current.label}</p>
      <div className="controls">
        <button aria-label="Previous photo" onClick={() => step(-1)}>←</button>
        <button onClick={() => dialog.current?.close()}>Close</button>
        <button aria-label="Next photo" onClick={() => step(1)}>→</button>
      </div>
    </dialog>
  </section>;
}
