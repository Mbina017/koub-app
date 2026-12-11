import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Stage} from '../../components/Stage';
import {Heading} from '../../components/Heading';
import {devToStage, pageStyle, Phone} from '../../components/Phone';
import {Finger} from '../../components/Finger';
import {Cues, Music} from '../../components/Sound';
import {back, clamp, easeInOut, easeOut, lerp, seg, show} from '../../lib/anim';
import {CSS} from './styles';
import {CUES, FINGER_WINDOWS, FLY, HOW_TO_ORDER as T, TAPS} from './timeline';
import {Shop} from './screens/Shop';
import {Product} from './screens/Product';
import {BagPage} from './screens/Bag';
import {Details} from './screens/Details';
import {Payment} from './screens/Payment';
import {ThankYou, WhatsAppBanner} from './screens/ThankYou';

export {HOW_TO_ORDER} from './timeline';

const S = T.steps;

const Intro = ({t}: {t: number}) => {
  const end = S.intro[1], o = easeInOut(seg(t, end - 0.75, end - 0.1));
  if (t > end) return null;
  const mugs: [string, React.CSSProperties, number][] = [
    ['manama', {left: -20, top: 150}, -12], ['muharraq', {right: -30, top: 110}, 10], ['riffa', {left: 40, bottom: 120}, 8], ['zallaq', {right: 30, bottom: 160}, -9],
  ];
  const h = easeOut(seg(t, 0.8, 1.5)), p = easeOut(seg(t, 1.3, 1.9));
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      {mugs.map(([slug, pos, rot], i) => {
        const x = back(seg(t, 0.1 + i * 0.15, 0.9 + i * 0.15));
        return <Img key={slug} src={staticFile(`img/mugs/${slug}.webp`)} style={{position: 'absolute', width: 300, ...pos, opacity: clamp(x) * (1 - o),
          transform: `translateY(${(1 - x) * 200 + Math.sin(t * 1.6 + i) * 14 - o * 300}px) rotate(${rot + Math.sin(t + i) * 3}deg) scale(${lerp(0.6, 1, x)})`}} />;
      })}
      <Img src={staticFile('brand/logo.png')} style={{width: 620, position: 'relative', ...show(seg(t, 0.2, 0.7) * (1 - o), 0, -o * 120, lerp(0.85, 1, back(seg(t, 0.2, 1.1))))}} />
      <h1 style={{fontSize: 100, fontWeight: 700, marginTop: 90, lineHeight: 1.3, position: 'relative', ...show(h * (1 - o), 0, (1 - h) * 60 - o * 120)}}>
        كيف تطلب<br />من <span style={{color: '#2F6B4F'}}>موقعنا</span>؟</h1>
      <p style={{fontSize: 44, color: '#6B6157', marginTop: 26, position: 'relative', ...show(p * (1 - o), 0, (1 - p) * 40 - o * 120)}}>خطوات بسيطة، وكوبك يوصلك</p>
    </div>
  );
};

const Outro = ({t}: {t: number}) => {
  const a = S.outro[0];
  if (t < a - 0.1) return null;
  const c = back(seg(t, a + 1.1, a + 1.8));
  const mugs: [string, number, number][] = [['riffa', 230, 0], ['manama', 270, -30], ['muharraq', 270, -30], ['zallaq', 230, 0]];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{display: 'flex', alignItems: 'flex-end', marginBottom: 50}}>
        {mugs.map(([slug, w, m], i) => {
          const x = back(seg(t, a + i * 0.12, a + 0.7 + i * 0.12));
          return <Img key={slug} src={staticFile(`img/mugs/${slug}.webp`)} style={{width: w, margin: `0 ${m}px`, opacity: clamp(x * 1.4), transform: `translateY(${(1 - x) * 260 + Math.sin(t * 1.5 + i) * 8}px)`}} />;
        })}
      </div>
      <Img src={staticFile('brand/logo.png')} style={{width: 560, ...show(seg(t, a + 0.5, a + 0.9), 0, (1 - easeOut(seg(t, a + 0.5, a + 1))) * 40)}} />
      <div style={{marginTop: 80, ...show(seg(t, a + 1.1, a + 1.5), 0, (1 - c) * 40, lerp(0.9, 1, c))}}>
        <div style={{fontSize: 54, fontWeight: 700, marginBottom: 22}}>اطلب الحين من</div>
        <div style={{display: 'inline-block', direction: 'ltr', fontFamily: 'Corm', fontSize: 90, fontWeight: 600, letterSpacing: 2, borderBottom: '4px solid #2F6B4F', padding: '0 10px 4px'}}>koubbh.com</div>
        <div style={{fontSize: 34, color: '#6B6157', marginTop: 34}}>توصيل مجاني داخل البحرين من 17 د.ب</div>
      </div>
    </div>
  );
};

/** The mug photo flying from the product page into the bag icon. */
const Fly = ({t}: {t: number}) => {
  const [a, b] = T.product.fly; const f = seg(t, a, b);
  if (f <= 0 || f >= 1) return null;
  const e = easeInOut(f), p0 = devToStage(FLY.from[0], FLY.from[1]), p1 = devToStage(FLY.to[0], FLY.to[1]);
  const x = lerp(p0[0], p1[0], e), y = lerp(p0[1], p1[1], e) - Math.sin(Math.PI * e) * 260;
  return <Img src={staticFile('img/mugs/manama.webp')} style={{position: 'absolute', zIndex: 45, width: 180, left: x - 90, top: y - 120, transform: `scale(${lerp(1.5, 0.15, e)})`}} />;
};

export const HowToOrder = () => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig();
  const t = frame / fps;
  const P = T.pages;
  return (
    <Stage t={t} css={CSS}>
      <Music file="audio/music-cafe.mp3" volume={0.55} />
      <Cues cues={CUES} />
      <Intro t={t} />
      <Heading t={t} from={S.s1[0]} to={S.s1[1]} step={1} title={<>افتح <em>koubbh.com</em></>} sub="من جوالك أو من الكمبيوتر" />
      <Heading t={t} from={S.s2[0]} to={S.s2[1]} step={2} title={<>اختار <em>كوبك</em></>} sub="أكواب بتصاميم مدن البحرين والخليج" />
      <Heading t={t} from={S.s3[0]} to={S.s3[1]} step={3} title={<>أضفه <em>إلى السلة</em></>} sub="اضغط «أضف إلى السلة»" />
      <Heading t={t} from={S.s4[0]} to={S.s4[1]} step={4} title={<>راجع <em>سلتك</em></>} sub={<>كوبين = توصيل مجاني داخل البحرين،<br />أو استلم من الرفاع مجاناً</>} />
      <Heading t={t} from={S.s5[0]} to={S.s5[1]} step={5} title={<>عبّ <em>بياناتك</em></>} sub={<>الاسم والواتساب والعنوان.<br />وإذا هدية، المستلم يضيف عنوانه بنفسه</>} />
      <Heading t={t} from={S.s6[0]} to={S.s6[1]} step={6} title={<>اختار <em>طريقة الدفع</em></>} sub={<>بطاقة أو Apple Pay، بنفت،<br />أو الدفع عند الاستلام</>} />
      <Heading t={t} from={S.s7[0]} to={S.s7[1]} step={7} title={<>تم تأكيد <em>طلبك</em></>} sub={<>يوصلك التأكيد على واتساب،<br />وتتابع طلبك لين يوصلك</>} />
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
      <Outro t={t} />
    </Stage>
  );
};
