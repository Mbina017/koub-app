import {AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, FPS} from '../../brand/tokens';
import {loadBrandFonts} from '../../brand/fonts';
import {Cues, type Cue} from '../../components/Sound';

loadBrandFonts();

// Opening-soon reel, after a save-the-date reel: the owner's poster hangs crooked on a wall, a man walking along the wall
// (side and back to the camera) straightens it in one move and walks on, the camera pushes in to read it, then the logo.
//   public/img/opening/ai.mp4    8 s AI clip (Higgsfield seedance, 480×854, first and last frames pinned). Its first frame is our composite of the
//                                 owner's poster, so the start is exact; the small print later is AI-blurred.
//   public/img/opening/plate.jpg the clip's last frame with the owner's real poster warped onto it
//                                 (scratchpad plate.py), so the push-in reads sharp, real text.
// The wall is AI-made: no real kiosk is shown or implied.

const T = {clipEnd: 8.0, push: 8.0, hold: 10.0, outro: 10.7, total: 13.4};
const CX = 513, CY = 846; // poster centre on the 1080 × 1920 plate

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const ramp = (t: number, a: number, b: number, e = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});

/** A tinted copy of a transparent PNG (the logo is espresso; the ending needs it in ivory). */
const Tinted = ({src, w, h, fill}: {src: string; w: number; h: number; fill: string}) => (
  <div style={{width: w, height: h, background: fill, WebkitMaskImage: `url(${staticFile(src)})`, maskImage: `url(${staticFile(src)})`,
    WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center'}} />
);

const Outro = ({t}: {t: number}) => {
  const logo = ramp(t, 0.15, 0.9);
  const line = ramp(t, 0.6, 1.2);
  const date = ramp(t, 0.9, 1.5);
  const cta = ramp(t, 1.3, 1.9, Easing.out(Easing.back(1.6)));
  const art = ramp(t, 0.4, 1.6);
  return (
    <AbsoluteFill style={{background: color.espresso, alignItems: 'center', justifyContent: 'center', direction: 'rtl', fontFamily: 'Plex'}}>
      <Img src={staticFile('brand/bahrain-art.png')} style={{position: 'absolute', bottom: 0, left: -80, width: 1240, opacity: 0.5 * art,
        transform: `translateY(${(1 - art) * 40}px)`}} />
      <div style={{opacity: logo, transform: `scale(${0.92 + logo * 0.08})`, filter: `blur(${(1 - logo) * 8}px)`, marginTop: -240}}>
        <Tinted src="brand/logo-large.png" w={660} h={250} fill={color.ivory} />
      </div>
      <div style={{marginTop: 60, opacity: line, transform: `translateY(${(1 - line) * 24}px)`, color: color.ivory, fontSize: 88, fontWeight: 700}}>
        نفتح قريباً
      </div>
      <div style={{marginTop: 18, opacity: date, transform: `translateY(${(1 - date) * 20}px)`, color: color.brass, fontFamily: 'Corm',
        fontSize: 76, fontWeight: 600, letterSpacing: 4, direction: 'ltr'}}>
        01.01.2027
      </div>
      <div style={{marginTop: 14, opacity: date, color: color.sand, fontSize: 42, fontWeight: 500}}>الريم سنتر · الرفاع</div>
      <div style={{marginTop: 60, opacity: cta, transform: `scale(${0.85 + cta * 0.15})`, background: color.gold, color: color.ivory,
        borderRadius: 999, padding: '20px 54px', fontSize: 40, fontWeight: 700, direction: 'ltr', fontFamily: 'Corm', letterSpacing: 1}}>
        koubbh.com
      </div>
    </AbsoluteFill>
  );
};

export const Opening = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // Camera: locked off for the clip, then a push-in onto the poster to read it.
  const push = ramp(t, T.push, T.hold, Easing.inOut(Easing.cubic));
  const scale = 1 + push * 0.75 + ramp(t, T.hold, T.outro + 0.3, Easing.linear) * 0.04;
  const toOutro = ramp(t, T.outro - 0.25, T.outro + 0.25);
  const cues: Cue[] = [
    // Timed to the clip: he walks in from the left, swings the poster straight, presses it once, walks off right.
    {at: 2.4, file: 'audio/paper.wav', volume: 0.8},
    {at: 3.2, file: 'audio/paper.wav', volume: 0.6},
    {at: 4.1, file: 'audio/tape.wav', volume: 0.6},
    {at: 4.5, file: 'audio/paper.wav', volume: 0.4},
    {at: T.push, file: 'audio/riser.wav', volume: 0.35},
    {at: T.outro - 0.3, file: 'audio/swish.wav', volume: 0.6},
    {at: T.outro, file: 'audio/impact.wav', volume: 0.55},
    {at: T.outro + 1.3, file: 'audio/sparkle.wav', volume: 0.45},
  ];
  return (
    <AbsoluteFill style={{background: color.espresso, overflow: 'hidden'}}>
      <style>{'*{box-sizing:border-box;margin:0;padding:0}'}</style>
      {t < T.outro + 0.3 ? (
        <AbsoluteFill style={{transformOrigin: `${CX}px ${CY}px`, transform: `scale(${scale})`}}>
          {t < T.clipEnd ? (
            <OffthreadVideo src={staticFile('img/opening/ai.mp4')} muted style={{width: 1080, height: 1920, objectFit: 'cover'}} />
          ) : null}
          {t > T.clipEnd - 0.3 ? (
            <Img src={staticFile('img/opening/plate.jpg')} style={{position: 'absolute', inset: 0, width: 1080, height: 1920,
              opacity: ramp(t, T.clipEnd - 0.3, T.clipEnd, Easing.linear)}} />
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

export const openingFrames = () => Math.round(T.total * FPS);
