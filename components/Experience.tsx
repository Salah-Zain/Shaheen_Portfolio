'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from './useMotion';

export default function Experience() {
  const enabled = useMotion();
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const layer = field.current!;
    const story = document.getElementById('story')!;
    const ventures = document.getElementById('ventures')!;
    let start = 0, end = 0, height = 0, pending = 0;
    let last = -1, previousTime = 0, day = false;
    const update = (time: number) => {
      pending = 0;
      const middle = scrollY + height * .5;
      const distance = Math.min(middle - start, end - middle);
      // Begin just before the boundary enters the screen. Keep the middle of
      // the fade nearly linear so it doesn't rush through the grey tones.
      const range = Math.min(height * 1.35, end - start);
      const progress = Math.min(1, Math.max(0, distance / range + .5));
      const target = progress - Math.sin(2 * Math.PI * progress) * .35 / (2 * Math.PI);
      if (last === target) {
        previousTime = 0;
        return;
      }
      // Smooth opacity only. Wheel steps and anchor jumps never move the page
      // programmatically, including when reduced motion is enabled.
      const dt = previousTime ? Math.min(40, time - previousTime) : 16;
      previousTime = time;
      const smooth = last >= 0 && Math.abs(target - last) > .002;
      const amount = smooth ? target + (last - target) * Math.exp(-dt / 190) : target;
      if (smooth) schedule();
      else previousTime = 0;
      last = amount;
      layer.style.opacity = String(amount);
      // Avoid toggling text back and forth on tiny scroll reversals.
      day = amount >= (day ? .44 : .46);
      root.classList.toggle('day', day);
      root.classList.toggle('crossing', amount > .18 && amount < .78);
    };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(update); };
    const measure = () => {
      height = innerHeight;
      start = story.getBoundingClientRect().top + scrollY;
      end = ventures.getBoundingClientRect().top + scrollY;
      schedule();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    resize.observe(document.getElementById('well-wishers')!);
    resize.observe(story);
    resize.observe(document.getElementById('me')!);
    measure();
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', measure);
    return () => {
      resize.disconnect();
      removeEventListener('scroll', schedule);
      removeEventListener('resize', measure);
      cancelAnimationFrame(pending);
      root.classList.remove('day','crossing');
    };
  }, []);

  useEffect(() => {
    if (!enabled || !matchMedia('(pointer:fine) and (hover:hover)').matches) return;
    const dot = document.createElement('div');
    dot.className = 'pointer';
    dot.hidden = true;
    document.body.appendChild(dot);
    let pending = 0;
    let magnet: HTMLElement | null = null;
    let event: PointerEvent;
    const draw = () => {
      pending = 0;
      const { target, clientX, clientY } = event;
      if (!(target instanceof Element)) return;
      const next = target.closest<HTMLElement>('.pill,.float-menu');
      const rect = next?.getBoundingClientRect();
      if (magnet && next !== magnet) magnet.style.translate = '';
      magnet = next;
      if (magnet && rect) {
        magnet.style.translate = (clientX-rect.left-rect.width/2)*.16+'px '+(clientY-rect.top-rect.height/2)*.18+'px';
      }
      dot.style.translate = clientX+'px '+clientY+'px';
      dot.classList.toggle('over', !!target.closest('a,button,summary'));
      dot.hidden = false;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      event = e;
      if (!pending) pending = requestAnimationFrame(draw);
    };
    const hide = () => {
      cancelAnimationFrame(pending);
      pending = 0;
      dot.hidden = true;
      if (magnet) magnet.style.translate = '';
      magnet = null;
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      dot.remove();
    };
  }, [enabled]);
  return <div className="field" ref={field} aria-hidden="true" />;
}
