import type {ReactNode} from 'react';
import {blink, easeInOut, easeOut, seg, show} from '../lib/anim';
import {color} from '../brand/tokens';

// Phone geometry on a 1080×1920 stage. Content inside is laid out in iPhone points (390 wide) and scaled up.
export const PHONE = {left: 220, top: 560, width: 640, height: 1340, pad: 20, scale: 600 / 390, dev: {w: 390, h: 845}} as const;
/** iPhone points inside the screen → stage pixels (while the phone is at rest). */
export const devToStage = (x: number, y: number): [number, number] =>
  [PHONE.left + PHONE.pad + x * PHONE.scale, PHONE.top + PHONE.pad + y * PHONE.scale];

/**
 * A phone that slides up at `enter` and drops away at `exit`, with status bar and a browser address bar.
 * `url` is typed between typeFrom and typeTo. Children are the page, below the address bar (top: 93pt).
 */
export const Phone = ({t, enter, exit, url, typeFrom, typeTo, children, overlay}: {
  t: number; enter: number; exit: number; url: string; typeFrom?: number; typeTo?: number; children: ReactNode; overlay?: ReactNode;
}) => {
  const i = easeOut(seg(t, enter, enter + 0.9)), o = easeInOut(seg(t, exit - 0.6, exit));
  const st = show(i > 0 && o < 1 ? 1 : 0, 0, (1 - i) * 1400 + o * 1500);
  const shown = typeFrom === undefined ? url : url.slice(0, Math.round(seg(t, typeFrom, typeTo ?? typeFrom + 1) * url.length));
  const typing = typeFrom !== undefined && t < (typeTo ?? typeFrom + 1) + 0.3;
  return (
    <div style={{position: 'absolute', left: PHONE.left, top: PHONE.top, width: PHONE.width, height: PHONE.height, background: '#1d1814', borderRadius: 92, padding: PHONE.pad,
      boxShadow: '0 70px 130px rgba(43,36,29,.30),0 12px 30px rgba(43,36,29,.2),inset 0 0 0 3px #3a322b', ...st,
      transform: `${st.transform} rotate(${(1 - i) * 6 - o * 4}deg)`}}>
      <div style={{position: 'relative', width: 600, height: 1300, borderRadius: 74, overflow: 'hidden', background: color.bg}}>
        <div style={{position: 'absolute', top: 0, left: 0, width: PHONE.dev.w, height: PHONE.dev.h, transform: `scale(${PHONE.scale})`, transformOrigin: 'top left', overflow: 'hidden', fontSize: 14, direction: 'rtl'}}>
          <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 47, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px 0 34px', direction: 'ltr', font: '600 15px Manrope', zIndex: 30, color: '#111'}}>
            <span>9:41</span>
            <svg width="70" height="14" viewBox="0 0 70 14"><rect x="0" y="8" width="3.5" height="5" rx="1" fill="#111"/><rect x="5.5" y="6" width="3.5" height="7" rx="1" fill="#111"/><rect x="11" y="3.5" width="3.5" height="9.5" rx="1" fill="#111"/><rect x="16.5" y="1" width="3.5" height="12" rx="1" fill="#111"/><path d="M31 4.5a9 9 0 0 1 12 0l-1.6 1.7a6.6 6.6 0 0 0-8.8 0zM33.6 7.4a5.4 5.4 0 0 1 6.8 0L37 11z" fill="#111"/><rect x="47" y="1.5" width="20" height="11" rx="3" fill="none" stroke="#111" strokeOpacity=".5"/><rect x="49" y="3.5" width="15" height="7" rx="1.5" fill="#111"/></svg>
          </div>
          <div style={{position: 'absolute', top: 11, left: '50%', width: 118, height: 34, marginLeft: -59, background: '#000', borderRadius: 20, zIndex: 31}} />
          <div style={{position: 'absolute', top: 47, left: 0, right: 0, height: 46, background: color.bg, display: 'flex', alignItems: 'center', padding: '0 12px', zIndex: 25, borderBottom: `1px solid ${color.line}`}}>
            <div style={{flex: 1, height: 34, borderRadius: 12, background: color.sunken, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, direction: 'ltr', font: '500 14px Manrope', color: color.ink}}>
              <svg width="11" height="13" viewBox="0 0 22 26"><rect x="1" y="11" width="20" height="14" rx="3" fill={color.muted}/><path d="M5 11V7a6 6 0 0 1 12 0v4" stroke={color.muted} strokeWidth="3" fill="none"/></svg>
              <span>{shown}</span>
              <span style={{display: 'inline-block', width: 1.6, height: 17, background: color.copper, opacity: typing ? blink(t) : 0}} />
            </div>
          </div>
          <div style={{position: 'absolute', top: 93, left: 0, right: 0, bottom: 0, overflow: 'hidden'}}>{children}</div>
          {overlay}
        </div>
      </div>
    </div>
  );
};

/** Slides a page in from the left at `from` and out to the right at `to` (RTL "forward"). */
export const pageStyle = (t: number, from: number, to: number, first = false) => {
  if (t < from - 0.01 || t > to + 0.5) return show(0);
  const i = first ? 1 : easeOut(seg(t, from, from + 0.55)), o = easeInOut(seg(t, to - 0.05, to + 0.5));
  return show(Math.min(i, 1 - o), -(1 - i) * 390 + o * 390, 0);
};
