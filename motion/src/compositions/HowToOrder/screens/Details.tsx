import {Img, staticFile} from 'remotion';
import {blink, easeOut, press, seg, typed} from '../../../lib/anim';
import {Back, Gift} from './icons';
import {COPY} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

const Caret = ({on, t}: {on: boolean; t: number}) => <span className="caret" style={{opacity: on ? blink(t) : 0}} />;

/** Checkout details: name, WhatsApp, area; then "this order is a gift" swaps the address for the gift fields. */
export const Details = ({t}: {t: number}) => {
  const D = T.details;
  const name = typed(t, D.name[0], D.name[1], COPY.customer), area = typed(t, D.area[0], D.area[1], COPY.area);
  const nameOn = t > D.name[0] - 0.15 && t < D.name[1] + 0.2, areaOn = t > D.area[0] - 0.1 && t < D.area[1] + 0.4;
  const g = easeOut(seg(t, D.gift, D.gift + 0.25)), sw = easeOut(seg(t, D.gift + 0.25, D.gift + 0.55));
  return (
    <>
      <div className="co-head"><Back c="#2B2420" /><Img src={staticFile('brand/logo.png')} /><span style={{width: 24}} /></div>
      <div className="steps"><div className="c">السلة</div><div className="c cur">البيانات</div><div>الدفع</div></div>
      <div className="sec"><i>1</i>بياناتك</div>
      <div className="fl"><label>الاسم الكامل</label>
        <div className="in" style={{borderColor: nameOn ? '#2B2420' : '#DCD2C4'}}><span>{name}</span><Caret on={nameOn} t={t} />{name ? null : <span className="ph">اسمك</span>}</div></div>
      <div className="fl"><label>رقم الواتساب</label>
        <div className="row2"><div className="in ph" style={{flex: 1, direction: 'ltr', justifyContent: 'flex-end', fontFamily: 'Manrope'}}>3XXX XXXX</div>
          <div className="dial"><Img src={staticFile('brand/flag-bh.svg')} />+973</div></div></div>
      <div className="gift" style={{borderColor: g > 0.5 ? '#2B2420' : '#E6DED2'}}><Gift />
        <div><b>هذا الطلب هدية</b><small>بنرسل له رابط خاص يضيف فيه عنوان التوصيل.</small></div>
        <div className="sw" style={{background: g > 0.5 ? '#2B2420' : '#D9CFC2', transform: `scale(${1 - 0.06 * press(t, D.gift, 0.12)})`}}><i style={{transform: `translateX(${-g * 18}px)`}} /></div></div>
      <div style={{position: 'relative'}}>
        <div style={{opacity: 1 - seg(t, D.gift + 0.05, D.gift + 0.22)}}>
          <div className="sec"><i>2</i>عنوان التوصيل</div>
          <div className="fl"><label>المنطقة</label>
            <div className="in" style={{borderColor: areaOn ? '#2B2420' : '#DCD2C4'}}><span>{area}</span><Caret on={areaOn} t={t} />{area ? null : <span className="ph">اكتب للبحث، مثلاً الرفاع</span>}</div></div>
          <div className="row2" style={{margin: '0 14px'}}>
            {['المنزل / الشقة', 'الطريق', 'المجمع'].map((l) => <div key={l} className="fl" style={{flex: 1, margin: 0}}><label>{l}</label><div className="in ph" /></div>)}
          </div>
        </div>
        <div style={{position: 'absolute', top: 0, left: 0, right: 0, opacity: sw, transform: `translateY(${(1 - sw) * 14}px)`}}>
          <div className="sec"><i>2</i>لمن الهدية؟</div>
          <div className="fl"><label>اسم المستلم</label><div className="in"><span className="ph">اسمه</span></div></div>
          <div className="fl"><label>رسالة له <span style={{fontWeight: 500, color: '#6E645B'}}>(اختياري)</span></label>
            <div className="in" style={{height: 64, alignItems: 'flex-start', paddingTop: 12}}><span>{typed(t, D.message[0], D.message[1], COPY.giftMessage)}</span>
              <Caret on={t > D.message[0] - 0.1 && t < D.message[1] + 0.3} t={t} /></div></div>
        </div>
      </div>
      <div className="btn" style={{transform: `scale(${1 - 0.05 * press(t, D.next - 0.02, 0.13)})`}}>المتابعة للدفع</div>
    </>
  );
};
