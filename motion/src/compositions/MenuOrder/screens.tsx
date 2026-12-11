import {Img, staticFile} from 'remotion';
import {clamp, easeInOut, easeOut, lerp, seg, show} from '../../lib/anim';
import {CUSTOMER, TOTAL} from './copy';
import {MENU_ORDER as T} from './timeline';

// The phone's page area is 390 × 752 points. Every app screen here is a real screenshot of koubbh.com/shop/menu (the
// app's web build, Arabic, iPhone size), taken with invented details and no order placed (copy.ts has how).
const W = 390, H = 752;
const src = (id: string) => staticFile(`img/app/${id}.webp`);

/** Screenshots over time: [from, id] pairs in order; each new one fades in over `fade` seconds. */
const Shots = ({t, seq, fade = 0.12}: {t: number; seq: [number, string][]; fade?: number}) => {
  let k = 0;
  while (k < seq.length - 1 && seq[k + 1][0] <= t) k++;
  const cur = seq[k], prev = k > 0 ? seq[k - 1] : null;
  const a = prev ? clamp((t - cur[0]) / fade) : 1;
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {prev && a < 1 ? <Img src={src(prev[1])} style={{position: 'absolute', inset: 0, width: W, height: H}} /> : null}
      <Img src={src(cur[1])} style={{position: 'absolute', inset: 0, width: W, height: H, opacity: a}} />
    </div>
  );
};

/** Typing a field: one screenshot per letter between a and b. */
const typed = (a: number, b: number, pre: string, n: number): [number, string][] =>
  Array.from({length: n}, (_, i) => [lerp(a, b, i / Math.max(1, n - 1)), `${pre}${i + 1}`]);

/** A sheet that slides up at `open` and back down at `close`. */
const sheet = (t: number, open: number, close = 99): React.CSSProperties => {
  const i = easeOut(seg(t, open, open + 0.45)), o = easeInOut(seg(t, close, close + 0.4));
  if (i <= 0 || o >= 1) return {display: 'none'};
  return {position: 'absolute', inset: 0, transform: `translateY(${(1 - i + o) * H}px)`, boxShadow: '0 -10px 30px rgba(35,28,23,.18)'};
};

/** /shop/menu: the menu, the item sheet, the basket and checkout. */
export const AppScreens = ({t}: {t: number}) => {
  const M = T.menu, I = T.item, B = T.basket, C = T.checkout;
  const dim = Math.max(clamp(seg(t, I.open, I.open + 0.45)) * (1 - seg(t, I.add + 0.1, I.add + 0.5)), clamp(seg(t, B.open, B.open + 0.45)));
  const details = easeOut(seg(t, C.at, C.at + 0.35));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#F5EFE6'}}>
      <Shots t={t} seq={[[0, 'm0'], [M.tea + 0.05, 'mtea'], [M.sweets + 0.05, 'msweets'], [M.coffee + 0.05, 'm0'], [I.add + 0.1, 'm1']]} />
      <div style={{position: 'absolute', inset: 0, background: '#231C17', opacity: dim * 0.35}} />
      <div style={sheet(t, I.open, I.add + 0.1)}>
        <Shots t={t} seq={[[0, 'i0'], [I.iced + 0.05, 'i1'], [I.less + 0.05, 'i2']]} />
      </div>
      <div style={sheet(t, B.open)}>
        <Shots t={t} seq={[[0, 'b0'], [B.upsell + 0.05, 'b1']]} />
        {details > 0 && (
          <div style={{position: 'absolute', inset: 0, opacity: details, transform: `translateX(${(1 - details) * -40}px)`}}>
            <Shots t={t} seq={[[0, 'd0'], [C.car + 0.05, 'd1'], [C.plateTap + 0.05, 'dp1'], ...typed(...C.plate, 'dp', 5), ...typed(...C.name, 'dn', 4), ...typed(...C.phone, 'dw', 9), [C.done, 'd3']]} />
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Pay opens the payment provider's own secure page (card, BENEFIT or Apple Pay; koub-site order-ahead.php). We do not
 * draw that page: this is a plain KOUB-styled card standing in for it, with the amount and the ways to pay.
 */
export const PaymentPage = ({t}: {t: number}) => {
  const P = T.payment;
  const bar = easeInOut(seg(t, P.at + 0.5, P.paid - 0.1)), ok = easeOut(seg(t, P.paid, P.paid + 0.4));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#F5EFE6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, fontFamily: 'Noto, Manrope'}}>
      <div style={{width: '100%', background: '#fff', borderRadius: 24, padding: '30px 22px', textAlign: 'center', boxShadow: '0 10px 30px rgba(35,28,23,.08)'}}>
        <div style={{width: 64, height: 64, borderRadius: 32, margin: '0 auto 14px', background: ok > 0 ? `rgba(47,107,79,${ok})` : '#EFE6DA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {ok > 0
            ? <svg width="30" height="30" viewBox="0 0 24 24" style={{transform: `scale(${lerp(0.5, 1, ok)})`}}><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            : <svg width="24" height="28" viewBox="0 0 22 26"><rect x="1" y="11" width="20" height="14" rx="3" fill="#231C17" /><path d="M5 11V7a6 6 0 0 1 12 0v4" stroke="#231C17" strokeWidth="3" fill="none" /></svg>}
        </div>
        <div style={{fontSize: 21, fontWeight: 800, color: '#231C17'}}>{ok > 0.5 ? 'تم الدفع' : 'صفحة الدفع الآمنة'}</div>
        <div style={{fontSize: 14, color: '#7C7067', marginTop: 6}}>بطاقة، بنفت أو Apple Pay</div>
        <div style={{fontSize: 34, fontWeight: 800, color: '#231C17', marginTop: 18}}>{TOTAL}</div>
        <div style={{height: 6, borderRadius: 3, background: '#EFE6DA', marginTop: 22, overflow: 'hidden', direction: 'rtl'}}>
          <div style={{height: '100%', width: `${bar * 100}%`, background: ok > 0 ? '#2F6B4F' : '#231C17', borderRadius: 3}} />
        </div>
      </div>
    </div>
  );
};

/** koubbh.com/o/<code>: the order's own page (koub-site shop-bar.php), screenshots of an invented order #27. */
export const StatusPage = ({t}: {t: number}) => {
  const S = T.status;
  const pop = Math.sin(Math.PI * seg(t, S.ready, S.ready + 0.5));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + pop * 0.015})`}}>
      <Shots t={t} fade={0.25} seq={[[0, 'o1'], [S.making, 'o2'], [S.ready, 'o3']]} />
    </div>
  );
};

/** WhatsApp receipt notification (app-pos.php template, Arabic). Drawn above the page. */
export const ReceiptBanner = ({t}: {t: number}) => {
  const [a, b] = T.status.whatsapp, n = easeOut(seg(t, a, a + 0.45)), o = easeInOut(seg(t, b, b + 0.4));
  if (n <= 0 || o >= 1) return null;
  return (
    <div style={{position: 'absolute', top: 54, left: 10, right: 10, zIndex: 40, borderRadius: 20, background: 'rgba(250,247,242,.97)', boxShadow: '0 12px 30px rgba(0,0,0,.18)',
      padding: '11px 13px', display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: 'Manrope, Noto', direction: 'rtl', ...show(1 - o, 0, (1 - n) * -110)}}>
      <svg width="34" height="34" viewBox="0 0 40 40" style={{flex: 'none'}}><rect width="40" height="40" rx="9" fill="#25D366" /><path d="M20 9a11 11 0 0 0-9.5 16.5L9 31l5.7-1.5A11 11 0 1 0 20 9z" fill="none" stroke="#fff" strokeWidth="2.4" /></svg>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800}}><span>KOUB</span><span style={{color: '#8a8178', fontWeight: 500, fontSize: 11}}>الحين</span></div>
        <div style={{fontSize: 12, lineHeight: 1.45, color: '#2b2b2b'}}>هلا {CUSTOMER.first}، شكراً لزيارتك KOUB 🤎 مرفق إيصال طلبك…</div>
      </div>
    </div>
  );
};
