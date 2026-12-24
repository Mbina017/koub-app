import type {ReactNode} from 'react';
import {lerp, press} from '../lib/anim';

/**
 * Wraps the phone (and anything placed in phone coordinates: finger, flying photo) in a slow 3D drift,
 * with a small push-in on each tap. Coordinates inside stay the same, so devToStage() still lines up.
 */
export const Camera = ({t, taps, origin = [540, 1230], children}: {t: number; taps: number[]; origin?: [number, number]; children: ReactNode}) => {
  const rx = Math.sin(t * 0.55) * 2.2, ry = Math.sin(t * 0.4 + 1) * 3.2;
  let punch = 0;
  for (const p of taps) punch = Math.max(punch, press(t, p + 0.05, 0.22));
  const s = lerp(1, 1.018, punch);
  return (
    <div style={{position: 'absolute', inset: 0, perspective: 2400, perspectiveOrigin: `${origin[0]}px ${origin[1]}px`}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: `${origin[0]}px ${origin[1]}px`, transform: `rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`}}>
        {children}
      </div>
    </div>
  );
};
