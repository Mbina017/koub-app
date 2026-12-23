import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Stage} from '../../components/Stage';
import {Heading} from '../../components/Heading';
import {Camera} from '../../components/Camera';
import {pageStyle, Phone} from '../../components/Phone';
import {Finger} from '../../components/Finger';
import {Cues} from '../../components/Sound';
import {back, clamp, easeIn, easeInOut, easeOut, lerp, seg, show} from '../../lib/anim';
import {color} from '../../brand/tokens';
import {CSS} from './styles';
import {bhd, MUGS} from './copy';
import {CUES, FINGER_WINDOWS, HOW_TO_ORDER as T, TAPS, toStory} from './timeline';
import {Fly} from './index';
import {Shop} from './screens/Shop';
import {Product} from './screens/Product';
import {BagPage} from './screens/Bag';
import {Details} from './screens/Details';
import {Payment} from './screens/Payment';
import {ThankYou, WhatsAppBanner} from './screens/ThankYou';

// Dark cut of HowToOrder: same screens, timeline and sound, on espresso, told in 4 steps
// (choose → add to bag → bag → details & pay), a big faint step number behind the phone,
// and a turning ring of tumblers at the end. Facts as in copy.ts (8.5 BHD, free delivery in Bahrain from 17 BHD, free pickup in Riffa).

const S = T.steps;
const DARK_CSS = `${CSS}\n.koub-h em{font-style:normal;color:${color.brass}}`;

// The four told steps, in story seconds.
const STEPS: {from: number; to: number; title: React.ReactNode; sub: React.ReactNode}[] = [
  {from: S.s1[0], to: S.s2[1], title: <>اختار تصميم <em>مدينتك</em></>, sub: 'من koubbh.com: المنامة، المحرق، الرفاع وغيرها'},
  {from: S.s3[0], to: S.s3[1], title: <>اضغط <em>«أضف إلى السلة»</em></>, sub: `الكوب بـ ${bhd(8.5)}`},
  {from: S.s4[0], to: S.s4[1], title: <>افتح <em>السلة</em> واختار</>, sub: <>توصيل مجاني داخل البحرين من 17 د.ب،<br />أو استلام مجاني من الرفاع</>},
  {from: S.s5[0], to: S.s6[1], title: <>حط بياناتك <em>وادفع</em></>, sub: 'بطاقة أو Apple Pay، بنفت، أو عند الاستلام'},
];

const Intro = ({t}: {t: number}) => {
  const end = S.intro[1], o = easeInOut(seg(t, end - 0.7, end - 0.1));
  if (t > end) return null;
  const h = back(seg(t, 0.3, 1.0)), p = easeOut(seg(t, 0.9, 1.5));
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <h1 className="koub-h" style={{fontSize: 112, fontWeight: 700, color: color.ivory, ...show(clamp(h * 1.5) * (1 - o), 0, (1 - h) * 60 - o * 160, lerp(0.85, 1, h))}}>
        شلون تطلب من <em>كوب</em>؟</h1>
      <p style={{fontSize: 48, color: color.brass, marginTop: 24, ...show(p * (1 - o), 0, (1 - p) * 30 - o * 160)}}>من تلفونك، بـ 4 خطوات</p>
    </div>
  );
};

/** Huge faint step number behind the phone, cross-fading per step. */
const Ghost = ({t}: {t: number}) => (
  <>
    {STEPS.map((s, i) => {
      const a = easeOut(seg(t, s.from + 0.1, s.from + 0.8)) * (1 - easeIn(seg(t, s.to - 0.4, s.to)));
      if (a <= 0) return null;
      return (
        <div key={i} style={{position: 'absolute', top: 430, left: 470, right: -300, textAlign: 'center', fontFamily: 'Corm', fontWeight: 600, fontSize: 1200, lineHeight: 1,
          color: `rgba(196,154,104,${0.06 * a})`, WebkitTextStroke: `4px rgba(196,154,104,${0.4 * a})`, transform: `scale(${lerp(0.9, 1, a)})`}}>{i + 1}</div>
      );
    })}
  </>
);

const Tinted = ({src, w, h, fill}: {src: string; w: number; h: number; fill: string}) => (
  <div style={{width: w, height: h, background: fill, WebkitMaskImage: `url(${staticFile(src)})`, maskImage: `url(${staticFile(src)})`,
    WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center'}} />
);

/** Tumblers turning on a ring, the front one largest and brightest, its city under it; then logo and call to action. */
const Outro = ({t}: {t: number}) => {
  const a = S.outro[0];
  if (t < a - 0.1) return null;
  const inn = easeOut(seg(t, a, a + 0.9));
  const spin = (t - a) * 0.55 + Math.PI / 6;
  const n = MUGS.length;
  const items = MUGS.map((m, i) => {
    const ang = spin + (i * 2 * Math.PI) / n;
    const z = Math.cos(ang); // 1 = front
    return {m, x: Math.sin(ang) * 380, z};
  }).sort((p, q) => p.z - q.z);
  const logo = easeOut(seg(t, a + 0.6, a + 1.2));
  const cta = back(seg(t, a + 1.0, a + 1.6));
  const small = easeOut(seg(t, a + 1.4, a + 2.0));
  return (
    <div style={{position: 'absolute', inset: 0, opacity: easeOut(seg(t, a - 0.1, a + 0.3))}}>
      {items.map(({m, x, z}) => {
        const k = (z + 1) / 2;
        const sc = lerp(0.55, 1.2, k) * lerp(0.6, 1, inn);
        return (
          <div key={m.slug} style={{position: 'absolute', left: 540 + x - 210, top: 260 + (1 - inn) * 300, width: 420, textAlign: 'center', zIndex: Math.round(k * 10),
            transform: `scale(${sc})`, transformOrigin: '50% 80%', filter: `brightness(${lerp(0.35, 1, k)})`, opacity: inn}}>
            <Img src={staticFile(`img/mugs/${m.slug}.webp`)} style={{width: 420}} />
            <div style={{marginTop: -40, fontSize: 40, fontWeight: 700, color: color.sand, opacity: clamp((k - 0.75) * 4)}}>{m.ar}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', top: 1110, left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <div style={{...show(logo, 0, (1 - logo) * 40)}}><Tinted src="brand/logo-large.png" w={560} h={210} fill={color.ivory} /></div>
        <div style={{marginTop: 34, fontSize: 80, fontWeight: 700, color: color.ivory, ...show(clamp(cta * 1.3), 0, (1 - cta) * 30, lerp(0.9, 1, cta))}}>اطلب كوبك الحين</div>
        <div style={{marginTop: 10, direction: 'ltr', fontFamily: 'Corm', fontSize: 70, fontWeight: 600, color: color.brass, letterSpacing: 2, ...show(clamp(cta * 1.3))}}>koubbh.com</div>
        <div style={{marginTop: 26, fontSize: 34, color: color.sand, opacity: 0.8 * small}}>توصيل مجاني داخل البحرين للطلبات من 17 د.ب</div>
        <div style={{marginTop: 10, direction: 'ltr', fontFamily: 'Corm', fontSize: 36, fontWeight: 600, color: color.sand, opacity: 0.7 * small}}>@koub.bh</div>
      </div>
    </div>
  );
};

export const HowToOrderDark = () => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig();
  const t = toStory(frame / fps);
  const P = T.pages;
  return (
    <Stage t={t} css={DARK_CSS} dark>
      <Cues cues={CUES} />
      <Intro t={t} />
      <Ghost t={t} />
      {STEPS.map((s, i) => <Heading key={i} dark t={t} from={s.from} to={s.to} step={i + 1} title={s.title} sub={s.sub} />)}
      <Heading dark t={t} from={S.s7[0]} to={S.s7[1]} title={<>تم! <em>طلبك مؤكد</em></>} sub="ويوصلك التأكيد على واتساب" />
      <Camera t={t} taps={TAPS.map((p) => p.t)}>
        <Phone t={t} enter={T.phone.enter} exit={T.phone.exit} url="koubbh.com" typeFrom={T.url.from} typeTo={T.url.to} overlay={<WhatsAppBanner t={t} />}>
          <div className="scr shop" style={pageStyle(t, P.shop[0], P.shop[1])}><Shop t={t} /></div>
          <div className="scr shop" style={pageStyle(t, P.product[0], P.product[1])}><Product t={t} /></div>
          <div className="scr co" style={pageStyle(t, P.bag[0], P.bag[1])}><BagPage t={t} /></div>
          <div className="scr co" style={pageStyle(t, P.details[0], P.details[1])}><Details t={t} /></div>
          <div className="scr co" style={pageStyle(t, P.payment[0], P.payment[1])}><Payment t={t} /></div>
          <div className="scr" style={pageStyle(t, P.thanks[0], P.thanks[1])}><ThankYou t={t} /></div>
        </Phone>
        <Fly t={t} />
        <Finger t={t} taps={TAPS} windows={FINGER_WINDOWS} />
      </Camera>
      <Outro t={t} />
    </Stage>
  );
};
