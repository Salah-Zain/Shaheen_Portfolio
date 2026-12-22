'use client';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { gallery } from '@/lib/content';
import { motion } from '@/lib/motion';
import HorizontalPin from './HorizontalPin';
import Photo from './Photo';

type VTDoc = Document & { startViewTransition?: (cb: () => void) => unknown };

export default function Gallery() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [source, setSource] = useState<number | null>(null);

  const vt = (fn: () => void) => {
    const d = document as VTDoc;
    if (d.startViewTransition && !motion.reduce) d.startViewTransition(() => flushSync(fn));
    else fn();
  };
  const show = (i: number) => {
    flushSync(() => setSource(i));
    vt(() => { setSource(null); setOpen(i); dlg.current?.showModal(); });
  };
  const close = () => {
    const i = open;
    vt(() => { setOpen(null); dlg.current?.close(); setSource(i); });
    setTimeout(() => setSource(null), 600);
  };

  return (
    <>
      <HorizontalPin id="gallery" kicker="Moments" title="The build, in pictures." lead="Keep scrolling to move through. Tap a photo to open it." tilt>
        {gallery.map((g, i) => (
          <figure key={g.label} className="gi">
            <button type="button" onClick={() => show(i)} aria-label={`Open ${g.label}`} style={{ viewTransitionName: source === i ? 'shot' : undefined }}>
              <Photo slot={g} sizes="320px" />
            </button>
            <figcaption>{g.label}</figcaption>
          </figure>
        ))}
      </HorizontalPin>
      <dialog ref={dlg} className="lb" aria-label="Photo" onClick={(e) => { if (e.target === dlg.current) close(); }} onCancel={(e) => { e.preventDefault(); close(); }}>
        {open !== null && (
          <>
            <div className="lbimg" style={{ viewTransitionName: 'shot' }}><Photo slot={gallery[open]} sizes="560px" /></div>
            <div className="row"><span>{gallery[open].label}</span><button type="button" onClick={close}>Close</button></div>
          </>
        )}
      </dialog>
    </>
  );
}
