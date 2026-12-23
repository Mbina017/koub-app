import {Img, staticFile} from 'remotion';
import {color} from '../../brand/tokens';

// The «فتحنا» poster: an A-size sheet (1 : 1.414) drawn on a 1000 × 1414 grid and scaled to `width`.
// Like the stamps on KOUB's cups (Carry your story): a perforated stamp frame, a Riffa postmark, and the Bahrain
// skyline art from the site (koub-site theme assets/koub-bahrain-art.png) on an espresso band.
export const POSTER = {w: 1000, h: 1414};

const Postmark = () => (
  <svg viewBox="0 0 300 300" width={300} height={300}>
    <defs><path id="pm" d="M150,150 m-112,0 a112,112 0 1,1 224,0 a112,112 0 1,1 -224,0" /></defs>
    <g fill="none" stroke={color.copper} strokeWidth={5} opacity={0.85}>
      <circle cx={150} cy={150} r={136} />
      <circle cx={150} cy={150} r={88} />
    </g>
    <text fill={color.copper} fontFamily="Manrope" fontWeight={800} fontSize={27} letterSpacing={7} opacity={0.85}>
      <textPath href="#pm" startOffset="0">RIFFA · BAHRAIN · KOUB · RIFFA · BAHRAIN ·</textPath>
    </text>
    <text x={150} y={142} textAnchor="middle" fill={color.copper} fontFamily="Manrope" fontWeight={800} fontSize={30} opacity={0.85}>NOW</text>
    <text x={150} y={180} textAnchor="middle" fill={color.copper} fontFamily="Manrope" fontWeight={800} fontSize={30} opacity={0.85}>OPEN</text>
  </svg>
);

const Waves = () => (
  <svg viewBox="0 0 260 90" width={260} height={90}>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M0 ${14 + i * 20} q 32.5 -14 65 0 t 65 0 t 65 0 t 65 0`} fill="none" stroke={color.copper} strokeWidth={5} opacity={0.85} />
    ))}
  </svg>
);

/** Perforations: small paper-coloured circles along the inner frame, like the edge of a stamp. */
const Perf = ({w, h, r = 9, gap = 34}: {w: number; h: number; r?: number; gap?: number}) => {
  const dots: [number, number][] = [];
  for (let x = gap / 2; x < w; x += gap) dots.push([x, 0], [x, h]);
  for (let y = gap / 2; y < h; y += gap) dots.push([0, y], [w, y]);
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} fill={color.ivory} />)}
    </svg>
  );
};

/** `stamp` (0..1) animates the postmark landing: 1 = in place (the default, for print). */
export const Poster = ({width, style, stamp = 1}: {width: number; style?: React.CSSProperties; stamp?: number}) => {
  const s = width / POSTER.w;
  return (
    <div style={{width, height: POSTER.h * s, position: 'relative', overflow: 'hidden', ...style}}>
      <div style={{position: 'absolute', top: 0, left: 0, width: POSTER.w, height: POSTER.h, transform: `scale(${s})`, transformOrigin: 'top left',
        background: color.ivory, fontFamily: 'Plex, Noto', direction: 'rtl', color: color.espresso}}>
        {/* The stamp: an espresso-edged panel with perforations, inset from the paper edge. */}
        <div style={{position: 'absolute', left: 60, top: 60, width: 880, height: 1294, background: color.espresso}}>
          <Perf w={880} h={1294} />
          <div style={{position: 'absolute', inset: 26, background: '#FBF8F2', overflow: 'hidden'}}>
            <div style={{position: 'absolute', top: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
              <Img src={staticFile('brand/logo-large.png')} style={{width: 430}} />
            </div>
            <div style={{position: 'absolute', top: 268, left: 0, right: 0, textAlign: 'center', fontSize: 42, fontWeight: 500, color: color.gold, letterSpacing: 1}}>
              كشك كوب
            </div>
            <div style={{position: 'absolute', top: 300, left: 0, right: 0, textAlign: 'center', fontSize: 330, fontWeight: 700, lineHeight: 1.2, letterSpacing: -4}}>
              فتحنا
            </div>
            <div style={{position: 'absolute', top: 735, left: 0, right: 0, textAlign: 'center', fontSize: 54, fontWeight: 700}}>
              الريم سنتر، الرفاع
            </div>
            <div style={{position: 'absolute', top: 812, left: 0, right: 0, textAlign: 'center', fontSize: 34, fontWeight: 500, color: color.copper}}>
              قهوة · شاي · حلويات
            </div>
            <div style={{position: 'absolute', top: 500, left: -36, opacity: Math.min(1, stamp * 2), transform: `rotate(-14deg) scale(${1 + (1 - stamp) * 0.6})`}}><Postmark /></div>
            <div style={{position: 'absolute', top: 600, left: 210, opacity: Math.min(1, stamp * 2), transform: `rotate(-14deg) scale(${1 + (1 - stamp) * 0.6})`}}><Waves /></div>
            {/* Espresso band with the Bahrain skyline and the call to action. */}
            <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 330, background: color.espresso, overflow: 'hidden'}}>
              <Img src={staticFile('brand/bahrain-art.png')} style={{position: 'absolute', left: -40, right: -40, top: -6, width: 908, opacity: 0.9}} />
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 104, textAlign: 'center', fontSize: 46, fontWeight: 700, color: color.ivory}}>
                اطلب أونلاين واستلم في سيارتك
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', fontSize: 50, fontFamily: 'Corm', fontWeight: 600, letterSpacing: 3, color: color.brass, direction: 'ltr'}}>
                koubbh.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
