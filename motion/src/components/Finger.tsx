import {easeInOut, lerp, seg} from '../lib/anim';
import {devToStage} from './Phone';

export type Tap = {t: number; x: number; y: number}; // x, y in iPhone points inside the phone

/** A fingertip that glides between taps, presses, and sends a ring out. Visible only inside `windows`. */
export const Finger = ({t, taps, windows}: {t: number; taps: Tap[]; windows: [number, number][]}) => {
  let vis = 0;
  for (const [a, b] of windows) vis = Math.max(vis, Math.min(seg(t, a, a + 0.3), 1 - seg(t, b - 0.3, b)));
  if (vis <= 0) return null;
  let k = 0;
  while (k < taps.length - 1 && taps[k + 1].t - 0.75 <= t) k++;
  const A = taps[k], B = taps[k + 1];
  let [x, y] = devToStage(A.x, A.y);
  if (B && t >= B.t - 0.75) {
    const m = easeInOut(seg(t, B.t - 0.75, B.t - 0.15)), b = devToStage(B.x, B.y);
    x = lerp(x, b[0], m); y = lerp(y, b[1], m);
  }
  let pressed = 0, ring = -1;
  for (const tp of taps) {
    pressed = Math.max(pressed, Math.sin(Math.PI * seg(t, tp.t - 0.12, tp.t + 0.12)));
    const r = seg(t, tp.t, tp.t + 0.55); if (r > 0 && r < 1) ring = r;
  }
  return (
    <div style={{position: 'absolute', left: x + 16, top: y + 24, width: 120, height: 120, margin: '-60px 0 0 -60px', zIndex: 50, opacity: vis}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', border: '6px solid #fff', opacity: ring >= 0 ? 1 - ring : 0, transform: `scale(${ring >= 0 ? lerp(0.4, 1.5, ring) : 1})`}} />
      <div style={{position: 'absolute', inset: 28, borderRadius: '50%', background: 'rgba(255,255,255,.55)', border: '4px solid #fff', boxShadow: '0 8px 22px rgba(0,0,0,.35)', transform: `scale(${1 - pressed * 0.25})`}} />
    </div>
  );
};
