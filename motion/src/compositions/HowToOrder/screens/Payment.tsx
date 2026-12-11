import {Img, staticFile} from 'remotion';
import {back, press, seg} from '../../../lib/anim';
import {Back, Lock} from './icons';
import {bhd} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

const Opt = ({on, dot, title, sub, badges}: {on: boolean; dot: number; title: string; sub: string; badges?: string[]}) => (
  <div className={`opt${on ? ' on' : ''}`}><div className="rd"><i style={{transform: `scale(${dot})`}} /></div>
    <div><b>{title}</b><small>{sub}</small></div>
    {badges ? <div className="bx">{badges.map((b) => <span key={b}>{b}</span>)}</div> : null}</div>
);

/** Payment step: the store's methods, card selected, then "taking you to the payment page". */
export const Payment = ({t}: {t: number}) => {
  const on = t >= T.payment.card, paying = t > T.payment.pay;
  return (
    <>
      <div className="co-head"><Back c="#2B2420" /><Img src={staticFile('brand/logo.png')} /><span style={{width: 24}} /></div>
      <div className="steps"><div className="c">السلة</div><div className="c">البيانات</div><div className="c cur">الدفع</div></div>
      <div className="sum"><span>⌄&nbsp;&nbsp;عرض ملخص الطلب</span><b style={{fontFamily: 'Manrope, Noto'}}>{bhd(17)}</b></div>
      <div className="sec">طريقة الدفع</div>
      <Opt on={on} dot={on ? back(seg(t, T.payment.card, T.payment.card + 0.25)) : 0} title="بطاقة أو Apple Pay" sub="دفع آمن" badges={['VISA', 'MC', 'Apple Pay']} />
      <Opt on={false} dot={0} title="بطاقة بنفت (خصم مباشر)" sub="يحوّلك لصفحة بنفت" />
      <Opt on={false} dot={0} title="الدفع عند الاستلام" sub="كاش لما يوصلك الطلب" />
      <div style={{margin: '12px 16px', fontSize: 12, color: '#6E645B', display: 'flex', gap: 6, alignItems: 'center'}}><Lock />دفع آمن</div>
      <div className="btn" style={{opacity: paying ? 0.85 : 1, transform: `scale(${1 - 0.05 * press(t, T.payment.pay - 0.02, 0.13)})`}}>
        {paying ? 'نحوّلك لصفحة الدفع…' : `ادفع ${bhd(17)}`}</div>
    </>
  );
};
