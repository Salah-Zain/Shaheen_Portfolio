// Shared, mutable motion state read inside requestAnimationFrame loops.
// Kept outside React state on purpose: these values change every frame.
export const motion = {
  vel: 0, // smoothed scroll velocity (px per frame)
  nx: 0, // pointer x, -0.5 .. 0.5
  ny: 0, // pointer y, -0.5 .. 0.5
  hold: 0, // 0..1 while the "hold to speak" button is pressed
  reduce: false,
};

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
