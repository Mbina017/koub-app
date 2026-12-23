import type {ReactNode} from 'react';
import {color} from '../brand/tokens';
import {back, easeIn, easeOut, lerp, seg} from '../lib/anim';

/**
 * Step pill + big title + one-line subtitle, top of a 9:16 frame. Wrap the key words of the title in <em>.
 * The pill pops in, the title wipes in right-to-left (Arabic reading order), the subtitle follows; all lift away at `to`.
 */
export const Heading = ({t, from, to, step, title, sub, dark}: {t: number; from: number; to: number; step?: number; title: ReactNode; sub?: ReactNode; dark?: boolean}) => {
  if (t < from - 0.05 || t > to + 0.05) return null;
  const out = easeIn(seg(t, to - 0.45, to));
  const pill = back(seg(t, from, from + 0.45));
  const wipe = easeOut(seg(t, from + 0.12, from + 0.75));
  const subIn = easeOut(seg(t, from + 0.45, from + 1.0));
  const lift = (x: number, k = 1): React.CSSProperties => ({
    opacity: x * (1 - out), transform: `translateY(${(1 - x) * 40 * k - out * 70}px)`, filter: out > 0 ? `blur(${out * 10}px)` : undefined,
  });
  if (dark) {
    // Dark variant: gold number disc beside the title (title first in RTL), ivory title, sand subtitle.
    return (
      <div style={{position: 'absolute', top: 150, left: 50, right: 50, textAlign: 'center'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
          {step ? (
            <div style={{width: 74, height: 74, borderRadius: '50%', background: color.gold, color: color.espresso, fontSize: 44, fontWeight: 700, display: 'flex',
              alignItems: 'center', justifyContent: 'center', flex: 'none', boxShadow: '0 0 40px rgba(196,154,104,.35)',
              opacity: Math.min(1, pill * 2) * (1 - out), transform: `translateY(${-out * 70}px) scale(${lerp(0.4, 1, pill)})`}}>{step}</div>
          ) : null}
          <h1 className="koub-h" style={{fontSize: 76, fontWeight: 700, lineHeight: 1.25, color: color.ivory, ...lift(Math.min(1, wipe * 1.6), 0.6),
            clipPath: `inset(-20% 0 -20% ${(1 - wipe) * 100}%)`}}>{title}</h1>
        </div>
        {sub ? <p style={{fontSize: 38, color: color.sand, opacity: 0.85, marginTop: 14, lineHeight: 1.45, ...lift(subIn)}}>{sub}</p> : null}
      </div>
    );
  }
  return (
    <div style={{position: 'absolute', top: 120, left: 60, right: 60, textAlign: 'center'}}>
      {step ? (
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: color.espresso, color: color.ivory, borderRadius: 999, padding: '8px 28px 10px', fontSize: 32, fontWeight: 500,
          opacity: Math.min(1, pill * 2) * (1 - out), transform: `translateY(${-out * 70}px) scale(${lerp(0.6, 1, pill)})`}}>
          الخطوة <b style={{fontSize: 36, fontWeight: 700}}>{step}</b>
        </div>
      ) : null}
      <h1 className="koub-h" style={{fontSize: 78, fontWeight: 700, lineHeight: 1.25, marginTop: 24, ...lift(Math.min(1, wipe * 1.6), 0.6),
        clipPath: `inset(-20% 0 -20% ${(1 - wipe) * 100}%)`}}>{title}</h1>
      {sub ? <p style={{fontSize: 36, color: color.muted, marginTop: 10, lineHeight: 1.45, ...lift(subIn)}}>{sub}</p> : null}
    </div>
  );
};

/** Seven-segment progress bar across the top: done steps full, the current one filling. */
export const StepProgress = ({t, steps}: {t: number; steps: [number, number][]}) => {
  const first = steps[0][0], last = steps[steps.length - 1][1];
  const vis = Math.min(easeOut(seg(t, first, first + 0.5)), 1 - easeIn(seg(t, last - 0.4, last)));
  if (vis <= 0) return null;
  return (
    <div style={{position: 'absolute', top: 64, left: 90, right: 90, display: 'flex', gap: 10, opacity: vis, transform: `translateY(${(1 - vis) * -30}px)`}}>
      {steps.map(([a, b], i) => {
        const f = seg(t, a, b);
        return (
          <div key={i} style={{flex: 1, height: 8, borderRadius: 4, background: 'rgba(43,36,29,.12)', overflow: 'hidden', direction: 'rtl'}}>
            <div style={{width: `${f * 100}%`, height: '100%', background: f >= 1 ? color.espresso : color.gold, borderRadius: 4}} />
          </div>
        );
      })}
    </div>
  );
};
