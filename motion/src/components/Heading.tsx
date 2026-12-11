import type {ReactNode} from 'react';
import {color} from '../brand/tokens';
import {inOut} from '../lib/anim';

/** Step pill + big title + one-line subtitle, top of a 9:16 frame. Wrap the key words of the title in <em>. */
export const Heading = ({t, from, to, step, title, sub}: {t: number; from: number; to: number; step?: number; title: ReactNode; sub?: ReactNode}) => (
  <div style={{position: 'absolute', top: 120, left: 60, right: 60, textAlign: 'center', ...inOut(t, from, to)}}>
    {step ? (
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: color.ink, color: color.bg, borderRadius: 999, padding: '8px 28px 10px', fontSize: 32, fontWeight: 500}}>
        الخطوة <b style={{fontSize: 36, fontWeight: 700}}>{step}</b>
      </div>
    ) : null}
    <h1 className="koub-h" style={{fontSize: 78, fontWeight: 700, lineHeight: 1.25, marginTop: 24}}>{title}</h1>
    {sub ? <p style={{fontSize: 36, color: color.muted, marginTop: 10, lineHeight: 1.45}}>{sub}</p> : null}
  </div>
);
