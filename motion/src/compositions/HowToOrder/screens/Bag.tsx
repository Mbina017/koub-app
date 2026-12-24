import {Img, staticFile} from 'remotion';
import {easeOut, press, seg} from '../../../lib/anim';
import {Back} from './icons';
import {bhd} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

const Item = ({slug, name}: {slug: string; name: string}) => (
  <div className="item"><div className="th"><Img src={staticFile(`img/mugs/${slug}.webp`)} /></div>
    <div><div className="nm">{name}</div><div className="sm">{bhd(8.5)}</div></div><div className="qty"><span>−</span>1<span>+</span></div></div>
);

/** Website bag: steps, items, "second mug = free delivery", delivery or pickup, total, checkout. */
export const BagPage = ({t}: {t: number}) => {
  const two = t >= T.bag.upsell + 0.05, free = t > T.bag.freeDelivery;
  const h = easeOut(seg(t, T.bag.upsell + 0.05, T.bag.upsell + 0.5));
  return (
    <>
      <div className="co-head"><Back c="#2B2420" /><b>سلة مشترياتك</b>
        <span style={{fontSize: 12, color: '#6E645B', width: 60, whiteSpace: 'nowrap', textAlign: 'left'}}>{two ? '2 منتجات' : '1 منتج'}</span></div>
      <div className="steps"><div className="c cur">السلة</div><div>البيانات</div><div>الدفع</div></div>
      <div className="box">
        <Item slug="manama" name="المنامة" />
        <div style={{overflow: 'hidden', height: h * 85, opacity: h}}><div style={{height: 1, background: '#EFE8DD', margin: '10px 0'}} /><Item slug="muharraq" name="المحرق" /></div>
      </div>
      <div className={`up${free ? ' ok' : ''}`}>
        {!free ? <div className="th"><Img src={staticFile('img/mugs/muharraq.webp')} /></div> : null}
        <div><b>{free ? 'حصلت على توصيل مجاني' : 'كوب ثاني = توصيل مجاني'}</b><small>{free ? 'داخل البحرين' : `المحرق · ${bhd(8.5)}`}</small></div>
        {!free ? <div className="add" style={{transform: `scale(${1 - 0.08 * press(t, T.bag.upsell, 0.12)})`}}>اضغط للإضافة</div> : null}
      </div>
      <div className="sec">طريقة الاستلام</div>
      <div className="meth"><div className="on"><b>توصيل</b><small>{free ? 'مجاني' : 'داخل البحرين'}</small></div><div><b>استلام</b><small>الرفاع · مجاني</small></div></div>
      <div className="tot"><span>التوصيل</span><span style={{color: free ? '#3F6B4A' : '#6E645B', fontWeight: free ? 800 : 500}}>{free ? 'مجاني' : 'داخل البحرين'}</span></div>
      <div className="tot" style={{marginTop: 8}}><span style={{fontWeight: 700}}>الإجمالي</span><b>{bhd(two ? 17 : 8.5)}</b></div>
      <div className="btn" style={{transform: `scale(${1 - 0.05 * press(t, T.bag.checkout - 0.02, 0.13)})`}}>إتمام الطلب</div>
    </>
  );
};
