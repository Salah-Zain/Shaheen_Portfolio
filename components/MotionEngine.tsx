'use client';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, clamp } from '@/lib/motion';

/** Smooth scrolling, scroll velocity, pointer position, top progress bar and the custom cursor. */
export default function MotionEngine() {
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    motion.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let lenis: Lenis | null = null;
    if (!motion.reduce) lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });

    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, last = scrollY, raf = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      motion.nx = mx / innerWidth - 0.5; motion.ny = my / innerHeight - 0.5;
    };
    addEventListener('pointermove', onMove, { passive: true });

    // magnetic buttons and tilt cards
    const cleanups: (() => void)[] = [];
    if (fine && !motion.reduce) {
      document.querySelectorAll<HTMLElement>('.mag').forEach((el) => {
        const m = (e: PointerEvent) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.28}px,${(e.clientY - r.top - r.height / 2) * 0.38}px)`; };
        const l = () => { el.style.transform = ''; };
        el.addEventListener('pointermove', m); el.addEventListener('pointerleave', l);
        cleanups.push(() => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l); });
      });
      document.querySelectorAll<HTMLElement>('.tilt').forEach((el) => {
        const m = (e: PointerEvent) => {
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`); el.style.setProperty('--rx', `${-(y - 0.5) * 8}deg`);
          el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
        };
        const l = () => { el.style.removeProperty('--ry'); el.style.removeProperty('--rx'); };
        el.addEventListener('pointermove', m); el.addEventListener('pointerleave', l);
        cleanups.push(() => { el.removeEventListener('pointermove', m); el.removeEventListener('pointerleave', l); });
      });
      const big = (on: boolean) => () => ring.current?.classList.toggle('big', on);
      document.querySelectorAll<HTMLElement>('a,button').forEach((el) => {
        const a = big(true), b = big(false);
        el.addEventListener('pointerenter', a); el.addEventListener('pointerleave', b);
        cleanups.push(() => { el.removeEventListener('pointerenter', a); el.removeEventListener('pointerleave', b); });
      });
    }

    const loop = (t: number) => {
      lenis?.raf(t);
      const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
      motion.vel = motion.vel * 0.85 + (y - last) * 0.15; last = y;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? clamp(y / max) : 0})`;
      if (fine && ring.current && dot.current) {
        cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
        ring.current.style.transform = `translate(${cx}px,${cy}px)`;
        dot.current.style.transform = `translate(${mx}px,${my}px)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); lenis?.destroy(); cleanups.forEach((c) => c()); };
  }, []);

  return (
    <>
      <div id="bar" ref={bar} />
      <div className="cur" ref={ring} aria-hidden="true" />
      <div className="cdot" ref={dot} aria-hidden="true" />
    </>
  );
}
