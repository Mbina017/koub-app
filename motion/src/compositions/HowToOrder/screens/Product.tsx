import {Img, staticFile} from 'remotion';
import {back, easeInOut, easeOut, press, seg, show} from '../../../lib/anim';
import {Back, Bag, Check} from './icons';
import {bhd, COPY} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

/** Product page for Manama, add to bag, and the "added to your bag" sheet. */
export const Product = ({t}: {t: number}) => {
  const g = easeInOut(seg(t, ...T.product.swipe as [number, number]));
  const badge = seg(t, T.product.badge, T.product.badge + 0.4);
  const sheet = easeOut(seg(t, T.product.sheet, T.product.sheet + 0.45));
  return (
    <>
      <div className="sh-head">
        <Back />
        <Img src={staticFile('brand/logo.png')} />
        <div className="l"><span style={{fontFamily: 'Manrope'}}>English</span>
          <div className="bagw"><Bag /><div className="bbadge" style={show(badge > 0 ? 1 : 0, 0, 0, badge > 0 ? back(badge) : 0)}>1</div></div></div>
      </div>
      <div className="gal">
        <Img src={staticFile('img/product/manama-1.webp')} style={{transform: `translateX(${g * 390}px)`}} />
        <Img src={staticFile('img/product/manama-2.webp')} style={{transform: `translateX(${(g - 1) * 390}px)`}} />
        <div className="dots"><i className={g < 0.5 ? 'on' : ''} /><i className={g >= 0.5 ? 'on' : ''} /><i /><i /></div>
      </div>
      <div className="pd">
        <h2>المنامة</h2>
        <div className="pr">{bhd(8.5)}</div>
        <p>كوب سفر ستانلس ستيل بداخل سيراميك، عليه معالم المنامة مرسومة باليد.</p>
        <div className="pills"><span>بارد 12+ ساعة</span><span>حار 2-3 ساعات</span><span>غطاء ما يسرّب</span></div>
      </div>
      <div className="cta" style={{transform: `scale(${1 - 0.05 * press(t, T.product.add + 0.05, 0.15)})`}}>
        {t > T.product.add ? COPY.added : `${COPY.addToBag}  ·  ${bhd(8.5)}`}
      </div>
      <div className="dim" style={{opacity: sheet, visibility: sheet > 0 ? 'visible' : 'hidden'}} />
      <div className="sheet" style={show(sheet > 0 ? 1 : 0, 0, (1 - sheet) * 260)}>
        <div className="grab" />
        <div className="row"><Img src={staticFile('img/mugs/manama.webp')} /><div><b>{COPY.addedSheet}</b><small>المنامة · {bhd(8.5)}</small></div>
          <span style={{marginRight: 'auto'}}><Check /></span></div>
        <div className="btns">
          <div style={{background: '#211914', color: '#F7F3EC', transform: `scale(${1 - 0.06 * press(t, T.product.viewBag + 0.02, 0.13)})`}}>{COPY.viewBag}</div>
          <div style={{border: '1.5px solid #DCD2C4'}}>{COPY.keepBrowsing}</div>
        </div>
      </div>
    </>
  );
};
