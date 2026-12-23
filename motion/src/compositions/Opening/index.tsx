import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, FPS} from '../../brand/tokens';
import {loadBrandFonts} from '../../brand/fonts';
import {Cues, type Cue} from '../../components/Sound';
import {Poster} from './Poster';

loadBrandFonts();

// «فتحنا» opening reel, after a save-the-date reel: a blank sheet on a wall becomes the KOUB poster, the camera
// pushes in to read it, then the logo. Two cuts share the same wall, poster and ending:
//   motion: everything animated here (12 s);
//   ai:     a 7.85 s AI clip of a barista taping the poster up (public/img/opening/ai.mp4), whose last frame is the
//           same wall + poster, then the same push-in and ending (14.5 s).
// The wall plate is AI-generated (no real kiosk is shown or implied). The poster is the vector <Poster/>, so its
// text stays sharp in the push-in.

const POS = {x: 263, y: 480, w: 540}; // poster on the 1080 × 1920 wall
const POS_H = POS.w * 1.414;
const CX = POS.x + POS.w / 2, CY = POS.y + POS_H / 2;

export const OPENING = {
  motion: {total: 11, scene: 0, push: 3.7, outro: 7.4},
  // The AI clip's barista is out of frame by 7.85 s; the sharp vector wall fades in over him from 7.6 s.
  ai: {total: 13, scene: 7.85, push: 7.6, outro: 9.4},
} as const;
export type OpeningCut = keyof typeof OPENING;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const ramp = (t: number, a: number, b: number, e = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});

const Tape = ({x, y, rot, t}: {x: number; y: number; rot: number; t: number}) => (
  <div style={{position: 'absolute', left: x - 60, top: y - 19, width: 120, height: 38, opacity: t > 0 ? 1 : 0,
    background: 'rgba(236,226,205,.86)', boxShadow: '0 1px 2px rgba(60,40,20,.18)',
    backgroundImage: 'repeating-linear-gradient(80deg, rgba(210,196,168,.35) 0 2px, transparent 2px 6px)',
    transform: `rotate(${rot}deg) scale(${1 + (1 - t) * 0.5})`}} />
);

const CORNERS: [number, number, number][] = [
  [POS.x + 12, POS.y + 10, 38], [POS.x + POS.w - 12, POS.y + 10, -38],
  [POS.x + 12, POS.y + POS_H - 10, -38], [POS.x + POS.w - 12, POS.y + POS_H - 10, 38],
];

/** The wall with the poster (or the blank sheet) on it. `land` 0..1 brings the poster in; `tapes` are 0..1 each. */
const Wall = ({t, cut}: {t: number; cut: OpeningCut}) => {
  const m = cut === 'motion';
  // Motion cut: the blank sheet tears away, the poster drops in and is taped corner by corner.
  const off = m ? ramp(t, 0.8, 1.45, Easing.in(Easing.cubic)) : 1;
  const land = m ? ramp(t, 1.25, 2.05) : 1;
  const tapes = m ? [2.2, 2.45, 2.7, 2.95].map((a) => ramp(t, a, a + 0.14)) : [1, 1, 1, 1];
  const stamp = m ? ramp(t, 3.25, 3.45, Easing.out(Easing.back(2))) : 1;
  const flutter = Math.sin(t * 14) * 9 * (1 - land);
  return (
    <AbsoluteFill>
      <Img src={staticFile('img/opening/wall.webp')} style={{width: 1080, height: 1920}} />
      {/* Blank sheet */}
      {off < 1 ? (
        <div style={{position: 'absolute', left: POS.x, top: POS.y, width: POS.w, height: POS_H, background: '#F6F4EF',
          boxShadow: '10px 16px 30px rgba(40,28,18,.28)', transformOrigin: '0% 0%',
          transform: `translate(${-off * 520}px,${off * 1250}px) rotate(${-off * 38}deg)`}} />
      ) : null}
      {/* Poster */}
      <div style={{position: 'absolute', left: POS.x, top: POS.y, width: POS.w, height: POS_H, opacity: land > 0 ? 1 : 0,
        boxShadow: `${10 + (1 - land) * 30}px ${16 + (1 - land) * 50}px ${30 + (1 - land) * 40}px rgba(40,28,18,${0.3 - (1 - land) * 0.12})`,
        transform: `perspective(1600px) translate(${(1 - land) * 380}px,${-(1 - land) * 1300}px) rotate(${(1 - land) * 22}deg) rotateX(${flutter}deg)`}}>
        <Poster width={POS.w} stamp={stamp} />
        {/* The wall's light falls on the paper too: brighter at the left, like the plate. */}
        <div style={{position: 'absolute', inset: 0, mixBlendMode: 'multiply',
          background: 'linear-gradient(100deg, rgba(255,250,240,0) 0%, rgba(205,185,160,.22) 100%)'}} />
      </div>
      {CORNERS.map(([x, y, r], i) => <Tape key={i} x={x} y={y} rot={r} t={tapes[i]} />)}
    </AbsoluteFill>
  );
};

/** A tinted copy of a transparent PNG (the logo is espresso; the ending needs it in ivory). */
const Tinted = ({src, w, h, fill}: {src: string; w: number; h: number; fill: string}) => (
  <div style={{width: w, height: h, background: fill, WebkitMaskImage: `url(${staticFile(src)})`, maskImage: `url(${staticFile(src)})`,
    WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center'}} />
);

const Outro = ({t}: {t: number}) => {
  const logo = ramp(t, 0.15, 0.9);
  const line = ramp(t, 0.7, 1.3);
  const cta = ramp(t, 1.2, 1.8, Easing.out(Easing.back(1.6)));
  const art = ramp(t, 0.4, 1.6);
  return (
    <AbsoluteFill style={{background: color.espresso, alignItems: 'center', justifyContent: 'center', direction: 'rtl', fontFamily: 'Plex'}}>
      <Img src={staticFile('brand/bahrain-art.png')} style={{position: 'absolute', bottom: 0, left: -80, width: 1240, opacity: 0.55 * art,
        transform: `translateY(${(1 - art) * 40}px)`}} />
      <div style={{opacity: logo, transform: `scale(${0.92 + logo * 0.08})`, filter: `blur(${(1 - logo) * 8}px)`, marginTop: -260}}>
        <Tinted src="brand/logo-large.png" w={700} h={265} fill={color.ivory} />
      </div>
      <div style={{marginTop: 70, opacity: line, transform: `translateY(${(1 - line) * 24}px)`, textAlign: 'center', color: color.ivory}}>
        <div style={{fontSize: 92, fontWeight: 700}}>فتحنا</div>
        <div style={{fontSize: 46, fontWeight: 500, color: color.brass, marginTop: 6}}>الريم سنتر، الرفاع</div>
      </div>
      <div style={{marginTop: 70, opacity: cta, transform: `scale(${0.85 + cta * 0.15})`, background: color.gold, color: color.ivory,
        borderRadius: 999, padding: '22px 54px', fontSize: 40, fontWeight: 700, direction: 'ltr', fontFamily: 'Corm', letterSpacing: 1}}>
        koubbh.com/shop/menu
      </div>
    </AbsoluteFill>
  );
};

export const Opening = ({cut = 'motion'}: {cut?: OpeningCut}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const T = OPENING[cut];
  // Camera: a slow drift while things happen, then a push-in onto the poster to read it.
  const push = ramp(t, T.push, T.outro - 0.4, Easing.inOut(Easing.cubic));
  const drift = cut === 'motion' ? interpolate(t, [0, T.push], [1, 1.04], clamp) : 1;
  const scale = drift * (1 + push * 0.78);
  const toOutro = ramp(t, T.outro - 0.25, T.outro + 0.25);
  const cues: Cue[] = cut === 'motion'
    ? [
        {at: 0.75, file: 'audio/paper.wav', volume: 0.9},
        {at: 1.2, file: 'audio/whoosh.wav', volume: 0.5},
        {at: 1.95, file: 'audio/paper.wav', volume: 0.7},
        ...[2.2, 2.45, 2.7, 2.95].map((at) => ({at, file: 'audio/tape.wav', volume: 0.85})),
        {at: 3.25, file: 'audio/stamp.wav', volume: 0.9},
      ]
    : [
        // Timed to the AI clip: he peels the blank sheet, unrolls the poster, presses the corners.
        {at: 1.2, file: 'audio/paper.wav', volume: 0.8},
        {at: 2.4, file: 'audio/paper.wav', volume: 0.7},
        {at: 3.1, file: 'audio/tape.wav', volume: 0.7},
        {at: 3.9, file: 'audio/tape.wav', volume: 0.7},
        {at: 5.0, file: 'audio/tape.wav', volume: 0.7},
      ];
  cues.push(
    {at: T.push, file: 'audio/riser.wav', volume: 0.35},
    {at: T.outro - 0.3, file: 'audio/swish.wav', volume: 0.6},
    {at: T.outro, file: 'audio/impact.wav', volume: 0.55},
    {at: T.outro + 1.2, file: 'audio/sparkle.wav', volume: 0.45},
  );
  return (
    <AbsoluteFill style={{background: color.espresso, overflow: 'hidden'}}>
      <style>{'*{box-sizing:border-box;margin:0;padding:0}'}</style>
      {t < T.outro + 0.3 ? (
        <AbsoluteFill style={{transformOrigin: `${CX}px ${CY}px`, transform: `scale(${scale})`}}>
          {cut === 'ai' && t < T.scene ? (
            <OffthreadVideo src={staticFile('img/opening/ai.mp4')} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
          ) : null}
          {cut === 'motion' || t > T.scene - 0.25 ? (
            <AbsoluteFill style={{opacity: cut === 'ai' ? ramp(t, T.scene - 0.25, T.scene) : 1}}><Wall t={t} cut={cut} /></AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ) : null}
      {t > T.outro - 0.25 ? (
        <AbsoluteFill style={{opacity: toOutro, clipPath: `circle(${toOutro * 120}% at 50% 45%)`}}>
          <Outro t={t - T.outro} />
        </AbsoluteFill>
      ) : null}
      <Cues cues={cues} />
    </AbsoluteFill>
  );
};

export const openingFrames = (cut: OpeningCut) => Math.round(OPENING[cut].total * FPS);
