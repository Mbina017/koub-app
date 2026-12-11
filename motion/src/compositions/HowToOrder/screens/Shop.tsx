import {Img, staticFile} from 'remotion';
import {easeInOut, press, seg} from '../../../lib/anim';
import {Bag, Menu, TabIcons} from './icons';
import {bhd, COPY, MUGS} from '../copy';
import {HOW_TO_ORDER as T} from '../timeline';

/** koubbh.com shop home: header, Store / KOUB CAFE switch, rotating strip, mug grid, bottom tabs. */
export const Shop = ({t}: {t: number}) => {
  const since = Math.max(0, t - T.pages.shop[0]);
  const k = Math.floor(since / T.shop.stripEvery) % COPY.strip.length;
  const scroll = easeInOut(seg(t, ...T.shop.scrollDown as [number, number])) * 150 - easeInOut(seg(t, ...T.shop.scrollBack as [number, number])) * 40;
  const picked = t > T.shop.pick;
  return (
    <>
      <div style={{transform: `translateY(${-scroll}px)`}}>
        <div className="sh-head">
          <Menu />
          <Img src={staticFile('brand/logo.png')} />
          <div className="l"><span style={{fontFamily: 'Manrope'}}>English</span><div className="bagw"><Bag /></div></div>
        </div>
        <div className="seg">
          <div className="on"><Bag c="#F7F3EC" size={14} />المتجر</div>
          <div><span style={{fontFamily: 'Manrope'}}>KOUB CAFE</span></div>
        </div>
        <div className="strip" style={{color: `rgba(243,236,226,${Math.min(1, (since % T.shop.stripEvery) / 0.25)})`}}>{COPY.strip[k]}</div>
        <div className="sh-title">اختر قصتك</div>
        <div className="sh-sub">أكواب سفر ستانلس ستيل بداخل سيراميك</div>
        <div className="grid">
          {MUGS.map((m, i) => (
            <div key={m.slug} className={`card${i === 0 && picked ? ' sel' : ''}`} style={i === 0 ? {transform: `scale(${1 - 0.05 * press(t, T.shop.pick, 0.12)})`} : undefined}>
              <div className="ph"><Img src={staticFile(`img/mugs/${m.slug}.webp`)} /></div>
              {m.best ? <div className="bs">الأكثر مبيعاً</div> : null}
              <h4>{m.ar}</h4><span>{bhd(m.price)}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="tabs">
        <div className="on">{TabIcons.mugs}الأكواب</div>
        <div>{TabIcons.collections}المجموعات</div>
        <div>{TabIcons.bundles}البكجات</div>
        <div>{TabIcons.gifting}الهدايا</div>
        <div>{TabIcons.store}محلنا</div>
      </div>
    </>
  );
};
