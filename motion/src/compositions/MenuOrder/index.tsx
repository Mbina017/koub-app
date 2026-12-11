import {Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Stage} from '../../components/Stage';
import {Heading, StepProgress} from '../../components/Heading';
import {Camera} from '../../components/Camera';
import {pageStyle, Phone} from '../../components/Phone';
import {Finger} from '../../components/Finger';
import {Cues} from '../../components/Sound';
import {color} from '../../brand/tokens';
import {back, clamp, easeInOut, easeOut, lerp, seg, show} from '../../lib/anim';
import {MENU_CSS} from './styles';
import {CUES, FINGER_WINDOWS, MENU_ORDER as T, TAPS} from './timeline';
import {BasketSheet, ItemSheet, MenuPage, OrderBar, PaymentPage, ReceiptBanner, StatusPage} from './screens';

export {MENU_ORDER} from './timeline';

const S = T.steps;
const tile = (id: string) => staticFile(`img/menu/${id}.webp`);

/** A drink photo on its stone background, as a rounded tile with a soft shadow. */
const Tile = ({id, size, style}: {id: string; size: number; style?: React.CSSProperties}) => (
  <div style={{position: 'absolute', width: size, height: size, borderRadius: size * 0.16, overflow: 'hidden', boxShadow: '0 30px 60px rgba(43,33,24,.22)', ...style}}>
    <Img src={tile(id)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
  </div>
);

const Intro = ({t}: {t: number}) => {
  const end = S.intro[1], o = easeInOut(seg(t, end - 0.6, end - 0.05));
  if (t > end) return null;
  const tiles: [string, React.CSSProperties, number][] = [
    ['karak', {left: 40, top: 170}, -8], ['tiramisu', {right: 40, top: 130}, 7], ['latte-iced', {left: 70, bottom: 150}, 6], ['v60', {right: 60, bottom: 190}, -6],
  ];
  const h = easeOut(seg(t, 0.4, 1.0)), p = easeOut(seg(t, 0.8, 1.3)), hero = back(seg(t, 0.05, 0.8));
  return (
    <div style={{position: 'absolute', inset: 0}}>
      {tiles.map(([id, pos, rot], i) => {
        const x = back(seg(t, 0.1 + i * 0.12, 0.8 + i * 0.12));
        return <Tile key={id} id={id} size={230} style={{...pos, opacity: clamp(x) * (1 - o),
          transform: `translateY(${(1 - x) * 160 + Math.sin(t * 1.6 + i) * 10 - o * 260}px) rotate(${rot + Math.sin(t + i) * 2}deg) scale(${lerp(0.7, 1, x)})`}} />;
      })}
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        <Img src={staticFile('brand/logo.png')} style={{width: 420, ...show(seg(t, 0.15, 0.5) * (1 - o), 0, -o * 120)}} />
        <div style={{width: 380, height: 380, borderRadius: 60, overflow: 'hidden', marginTop: 50, boxShadow: '0 40px 80px rgba(43,33,24,.28)',
          ...show(clamp(hero * 1.5) * (1 - o), 0, -o * 160, lerp(0.7, 1, hero))}}>
          <Img src={tile('aqili-spanish-latte')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>
        <h1 style={{fontSize: 92, fontWeight: 700, marginTop: 60, lineHeight: 1.25, ...show(h * (1 - o), 0, (1 - h) * 60 - o * 120)}}>
          اطلب قهوتك<br />من <span style={{color: color.copper}}>المنيو</span></h1>
        <p style={{fontSize: 42, color: color.muted, marginTop: 20, ...show(p * (1 - o), 0, (1 - p) * 40 - o * 120)}}>واستلمها من الكشك أو في سيارتك</p>
      </div>
    </div>
  );
};

const Outro = ({t}: {t: number}) => {
  const a = S.outro[0];
  if (t < a - 0.1) return null;
  const c = back(seg(t, a + 1.0, a + 1.7));
  const pulse = t > a + 1.9 ? (1 - Math.cos((t - a - 1.9) * Math.PI * 2 / 1.2)) / 2 : 0;
  const ids = ['karak', 'spanish-latte-iced', 'tiramisu', 'v60'];
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
      <div style={{position: 'relative', width: 960, height: 260, marginBottom: 70}}>
        {ids.map((id, i) => {
          const x = back(seg(t, a + i * 0.1, a + 0.65 + i * 0.1));
          return <Tile key={id} id={id} size={210} style={{left: 15 + i * 240, top: 20 + (i % 2) * 20, opacity: clamp(x * 1.4),
            transform: `translateY(${(1 - x) * 240 + Math.sin(t * 1.5 + i) * 8}px) rotate(${(i % 2 ? 4 : -4)}deg)`}} />;
        })}
      </div>
      <Img src={staticFile('brand/logo.png')} style={{width: 520, ...show(seg(t, a + 0.45, a + 0.85), 0, (1 - easeOut(seg(t, a + 0.45, a + 0.95))) * 40)}} />
      <div style={{marginTop: 70, ...show(seg(t, a + 1.0, a + 1.4), 0, (1 - c) * 40, lerp(0.9, 1, c))}}>
        <div style={{display: 'inline-block', background: color.espresso, color: color.ivory, borderRadius: 999, padding: '22px 70px 28px', fontSize: 54, fontWeight: 700,
          boxShadow: `0 ${18 + pulse * 10}px ${40 + pulse * 30}px rgba(164,122,72,${0.3 + pulse * 0.25})`, transform: `scale(${1 + pulse * 0.04})`}}>اطلب قهوتك الحين</div>
        <div style={{direction: 'ltr', fontFamily: 'Corm', fontSize: 88, fontWeight: 600, letterSpacing: 2, marginTop: 40}}>koubbh.com/menu</div>
        <div style={{fontSize: 36, color: color.muted, marginTop: 14}}>كشك كوب · الريم سنتر، الرفاع</div>
      </div>
    </div>
  );
};

export const MenuOrder = () => {
  const frame = useCurrentFrame(), {fps} = useVideoConfig();
  const t = frame / fps;
  const steps = (['s1', 's2', 's3', 's4', 's5', 's6', 's7'] as const).map((k) => S[k]);
  const url = t < T.payment.at ? 'koubbh.com/menu' : t < T.status.at ? 'koubbh.com/checkout' : 'koubbh.com/o/…';
  return (
    <Stage t={t} css={MENU_CSS}>
      <Cues cues={CUES} />
      <Intro t={t} />
      <StepProgress t={t} steps={steps} />
      <Heading t={t} from={S.s1[0]} to={S.s1[1]} step={1} title={<>افتح <em>المنيو</em></>} sub="koubbh.com/menu" />
      <Heading t={t} from={S.s2[0]} to={S.s2[1]} step={2} title={<>اختار <em>مشروبك</em></>} sub="قهوة، شاي، وحلويات بيتية" />
      <Heading t={t} from={S.s3[0]} to={S.s3[1]} step={3} title={<>خصّصه <em>على كيفك</em></>} sub="حار أو بارد، الحليب والحلا" />
      <Heading t={t} from={S.s4[0]} to={S.s4[1]} step={4} title={<>راجع <em>سلتك</em></>} sub="وأضف شي حلو مع قهوتك" />
      <Heading t={t} from={S.s5[0]} to={S.s5[1]} step={5} title={<>وين <em>تستلم</em>؟</>} sub={<>من الكشك، أو خلك في سيارتك<br />ونطلّع لك طلبك</>} />
      <Heading t={t} from={S.s6[0]} to={S.s6[1]} step={6} title={<>ادفع <em>أونلاين</em></>} sub="بطاقة، بنفت أو Apple Pay" />
      <Heading t={t} from={S.s7[0]} to={S.s7[1]} step={7} title={<>تابع <em>طلبك</em></>} sub={<>الصفحة تتحدث بروحها،<br />وفاتورتك توصلك على واتساب</>} />
      <Camera t={t} taps={TAPS.map((p) => p.t)}>
        <Phone t={t} enter={T.phone.enter} exit={T.phone.exit} url={url} typeFrom={T.url.from} typeTo={T.url.to} overlay={<ReceiptBanner t={t} />}>
          <div style={{position: 'absolute', inset: 0, ...pageStyle(t, T.menu.show, T.payment.at)}}>
            <MenuPage t={t} />
            <ItemSheet t={t} />
            <OrderBar t={t} />
            <BasketSheet t={t} />
          </div>
          <div style={{position: 'absolute', inset: 0, ...pageStyle(t, T.payment.at, T.status.at)}}><PaymentPage t={t} /></div>
          <div style={{position: 'absolute', inset: 0, ...pageStyle(t, T.status.at, 99)}}><StatusPage t={t} /></div>
        </Phone>
        <Finger t={t} taps={TAPS} windows={FINGER_WINDOWS} />
      </Camera>
      <Outro t={t} />
    </Stage>
  );
};
