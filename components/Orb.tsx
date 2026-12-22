'use client';
import { useEffect, useRef } from 'react';
import { motion, clamp } from '@/lib/motion';

type Pt = { s: [number, number, number]; w: [number, number]; r: [number, number, number]; k: number };

/**
 * The living dot orb. As the page scrolls it morphs:
 * sphere (top) -> voice wave -> ring -> one champagne gold dot at the contact section.
 * Holding the "hold to speak" button makes it ripple.
 */
export default function Orb() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const cx = cv.getContext('2d')!;
    let W = 0, H = 0, P: Pt[] = [], raf = 0;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

    const build = () => {
      const N = innerWidth < 700 ? 650 : 1300, ga = Math.PI * (3 - Math.sqrt(5)), rows = Math.ceil(N / 46);
      P = [];
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i, u = i / N;
        const a = u * Math.PI * 2 * 7, R = 1.15, rr = 0.28;
        P.push({
          s: [Math.cos(th) * r, y, Math.sin(th) * r],
          w: [((i % 46) / 45) * 3.4 - 1.7, (Math.floor(i / 46) / rows) * 1.2 - 0.6],
          r: [(R + rr * Math.cos(a * 3.1)) * Math.cos(u * Math.PI * 2), rr * Math.sin(a * 3.1), (R + rr * Math.cos(a * 3.1)) * Math.sin(u * Math.PI * 2)],
          k: Math.random(),
        });
      }
    };
    const size = () => {
      const D = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D; cx.setTransform(D, 0, 0, D, 0, 0); build();
    };
    size();
    addEventListener('resize', size);

    let hold = 0;
    const frame = (t: number) => {
      const T = motion.reduce ? 0 : t / 1000;
      hold += ((motion.hold) - hold) * 0.08;
      const max = document.documentElement.scrollHeight - H, f = max > 0 ? scrollY / max : 0;
      const a = ease(clamp(f / 0.16)), b = ease(clamp((f - 0.34) / 0.2)), c = ease(clamp((f - 0.88) / 0.1)), mob = W < 900;
      const ox = mob ? W * 0.5 : W * (0.74 - 0.24 * a), oy = mob ? H * (0.34 + 0.16 * a) : H * 0.5;
      const S = Math.min(W, H) * (mob ? 0.3 : 0.34) * (1 + 0.15 * a);
      cx.clearRect(0, 0, W, H);
      const ry = T * 0.18 + motion.nx * 0.8 + motion.vel * 0.004, rx = -0.25 + motion.ny * 0.5 + b * 0.5;
      const cy = Math.cos(ry), sy = Math.sin(ry), cr = Math.cos(rx), sr = Math.sin(rx);
      const base = 0.9 - 0.45 * a + 0.2 * b + hold * 0.3, jit = clamp(Math.abs(motion.vel) * 0.004, 0, 0.25);
      for (const p of P) {
        const rip = 1 + hold * 0.22 * Math.sin(T * 9 - p.s[1] * 6 + p.k * 2);
        let x = p.s[0] * (1 + jit * Math.sin(p.k * 40 + T * 6)) * rip, y = p.s[1] * rip, z = p.s[2] * rip;
        const wy = Math.sin(p.w[0] * 3 + T * 1.6) * 0.32 * Math.cos(p.w[1] * 2.4) * (0.6 + 0.4 * Math.sin(T + p.w[0]));
        x += (p.w[0] - x) * a; y += (wy - y) * a; z += (p.w[1] - z) * a;
        x += (p.r[0] - x) * b; y += (p.r[1] - y) * b; z += (p.r[2] - z) * b;
        const sh = (1 - c) * (1 - c); x *= sh; y *= sh; z *= sh;
        const X = x * cy - z * sy; let Z = x * sy + z * cy; const Y = y * cr - Z * sr; Z = y * sr + Z * cr;
        const per = 2.6 / (2.6 + Z), d = (1 - Z) / 2, s = (1 + d * 1.6) * (p.k > 0.92 ? 1.6 : 1);
        cx.globalAlpha = clamp((0.25 + d * 0.75) * base * (1 - c * 0.9), 0.05, 1);
        cx.fillStyle = p.k > 0.9 ? '#F8F7F4' : p.k > 0.55 ? '#E5D1A4' : '#C9A96E';
        cx.fillRect(ox + X * S * per - s / 2, oy + Y * S * per - s / 2, s, s);
      }
      if (c > 0) {
        const R = 6 + 18 * c, g = cx.createRadialGradient(ox, oy, 0, ox, oy, R * 3);
        g.addColorStop(0, 'rgba(229,209,164,.9)'); g.addColorStop(1, 'rgba(201,169,110,0)');
        cx.globalAlpha = c; cx.fillStyle = g; cx.beginPath(); cx.arc(ox, oy, R * 3, 0, 7); cx.fill();
        cx.fillStyle = '#C9A96E'; cx.beginPath(); cx.arc(ox, oy, R, 0, 7); cx.fill();
      }
      cx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);

  return <canvas id="orb" ref={ref} aria-hidden="true" />;
}
