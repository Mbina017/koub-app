import {Img, staticFile} from 'remotion';
import {back, easeIn, easeOut, seg, show} from '../../../lib/anim';
import {WhatsApp} from './icons';
import {COPY} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

const Step = ({on, title, sub}: {on: boolean; title: string; sub?: string}) => (
  <div className={`tli${on ? ' on' : ''}`}><div className="d" /><div><b>{title}</b>{sub ? <small>{sub}</small> : null}</div></div>
);

/** Order received page (gift order waiting for the recipient's address). */
export const ThankYou = ({t}: {t: number}) => {
  const Y = T.thanks;
  return (
    <div className="scr ty">
      <Img src={staticFile('brand/logo.png')} style={{height: 28}} />
      <div className="ok" style={{transform: `scale(${back(seg(t, Y.check, Y.check + 0.5))})`}}>
        <svg viewBox="0 0 100 100" width="50" height="50"><path d="M22 52 42 72 80 32" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray="90" strokeDashoffset={90 * (1 - easeOut(seg(t, Y.check + 0.3, Y.check + 0.7)))} /></svg>
      </div>
      <h2>شكراً، {COPY.customerFirst}</h2>
      <div className="sub">تم تأكيد طلبك رقم {COPY.orderNo}</div>
      <div className="tl"><h5>حالة الطلب</h5>
        <Step on={t > Y.received} title="استلمنا طلبك" sub="الحين" />
        <Step on={t > Y.waiting} title="بانتظار عنوان المستلم" sub="نشحنه بعد ما يضيفه" />
        <Step on={false} title="في الطريق" />
        <Step on={false} title="تم التوصيل" />
      </div>
      <div className="wa" style={{opacity: seg(t, Y.whatsappLine, Y.whatsappLine + 0.4)}}>
        <svg width="22" height="22" viewBox="0 0 40 40" style={{flex: 'none'}}><circle cx="20" cy="20" r="19" fill="#25D366" /><path d="M20 9a11 11 0 0 0-9.5 16.5L9 31l5.7-1.5A11 11 0 1 0 20 9z" fill="none" stroke="#fff" strokeWidth="2.4" /></svg>
        بنراسلك على واتساب لما يطلع للتوصيل
      </div>
    </div>
  );
};

/** WhatsApp banner with the store's real "order confirmed" template (English). Rendered above the page. */
export const WhatsAppBanner = ({t}: {t: number}) => {
  const [a, b] = T.thanks.notif; const n = easeOut(seg(t, a, a + 0.45)), o = easeIn(seg(t, b, b + 0.4));
  return (
    <div className="notif" style={show(t < a - 0.1 ? 0 : n * (1 - o), 0, (1 - n) * -120 - o * 80)}>
      <div className="ap"><WhatsApp /></div>
      <div style={{flex: 1}}><div className="t">KOUB <span>now</span></div>
        <div className="b"><b>Your KOUB order is confirmed</b><br />Hi Sara, thank you for choosing KOUB. Your order #{COPY.orderNo} is confirmed.</div></div>
    </div>
  );
};
