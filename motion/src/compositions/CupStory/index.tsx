import {AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {color, FPS} from '../../brand/tokens';
import {loadBrandFonts} from '../../brand/fonts';
import {Cues, type Cue} from '../../components/Sound';

loadBrandFonts();

// «لكل كوب حكاية»: the KOUB paper cup and the city stamps printed on it, then the tumblers, the kiosk at night, logo.
// Motion graphics over the owner's own photos only (no AI, no credits):
//   public/img/cups/cup-front.jpg   brown side, «لكل كوب حكاية» + KOUB
//   public/img/cups/cup-stamps.jpg  beige side: Muharraq, Riffa (with the KOUB · Carry Your Story postmark), Manama stamps
//   public/img/cups/sleeve-stamps.png the stamp panel of the owner's flat sleeve artwork (KOUB-Sleeve-Stamps-FULL-flat.pdf, 500 dpi crop)
//   public/img/cups/kiosk-night.jpg a drink in front of the lit kiosk at night
//   public/img/mugs/*.webp          tumbler cutouts (product photos, koub-site)
// Photos are 1450×2576 (kiosk 1206×2144); every focal point below is in source pixels.

const T = {
  intro: 0, front: 1.8, wide: 4.2, riffa: 5.0, muharraq: 6.8, manama: 8.4, mugs: 10.0, kiosk: 12.6, outro: 15.0, total: 18.0,
};

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const ramp = (t: number, a: number, b: number, e = ease) => interpolate(t, [a, b], [0, 1], {...clamp, easing: e});
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** A photo placed so source point (fx, fy) sits at screen (cx, cy), at k screen pixels per source pixel. */
const Photo = ({src, w, h, fx, fy, k, cx = 540, cy = 960, style}: {
  src: string; w: number; h: number; fx: number; fy: number; k: number; cx?: number; cy?: number; style?: React.CSSProperties;
}) => (
  <AbsoluteFill style={{overflow: 'hidden', ...style}}>
    <Img src={staticFile(src)} style={{position: 'absolute', left: cx - fx * k, top: cy - fy * k, width: w * k, height: h * k, maxWidth: 'none'}} />
  </AbsoluteFill>
);

/** Warm grade + vignette so the office-lit cup photos sit with the brand colours. */
const Grade = ({strength = 1}: {strength?: number}) => (
  <>
    <AbsoluteFill style={{background: 'rgba(128,81,57,0.10)', mixBlendMode: 'multiply', opacity: strength}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(43,33,27,0.55) 100%)', opacity: strength}} />
  </>
);

const Tinted = ({src, w, h, fill}: {src: string; w: number; h: number; fill: string}) => (
  <div style={{width: w, height: h, background: fill, WebkitMaskImage: `url(${staticFile(src)})`, maskImage: `url(${staticFile(src)})`,
    WebkitMaskSize: 'contain', maskSize: 'contain', WebkitMaskRepeat: 'no-repeat', maskRepeat: 'no-repeat', WebkitMaskPosition: 'center', maskPosition: 'center'}} />
);

/** Words that drop in one by one, stacked like the print on the cup. */
const Intro = ({t}: {t: number}) => {
  const words: [string, string, number][] = [['لكل', color.ivory, 0.2], ['كوب', color.brass, 0.6], ['حكاية', color.ivory, 1.0]];
  return (
    <AbsoluteFill style={{background: color.espresso, alignItems: 'center', justifyContent: 'center', direction: 'rtl', fontFamily: 'Plex'}}>
      {words.map(([w, c, at], i) => {
        const p = ramp(t, at, at + 0.45, Easing.out(Easing.back(1.8)));
        return (
          <div key={i} style={{color: c, fontSize: i === 1 ? 210 : 190, fontWeight: i === 1 ? 500 : 700, lineHeight: 1.15, opacity: ramp(t, at, at + 0.2),
            transform: `translateY(${(1 - p) * 60}px) scale(${0.8 + p * 0.2})`}}>{w}</div>
        );
      })}
    </AbsoluteFill>
  );
};

/** City caption under a stamp: Arabic name, latin name in Cormorant. */
const City = ({t, ar, en}: {t: number; ar: string; en: string}) => {
  const p = ramp(t, 0.25, 0.75);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 250, direction: 'rtl'}}>
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(43,33,27,0.92) 0%, rgba(43,33,27,0.55) 26%, rgba(43,33,27,0) 42%)'}} />
      <div style={{position: 'relative', opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textAlign: 'center'}}>
        <div style={{fontFamily: 'Plex', fontWeight: 700, fontSize: 120, color: color.ivory, lineHeight: 1.1}}>{ar}</div>
        <div style={{fontFamily: 'Corm', fontWeight: 600, fontSize: 52, color: color.brass, letterSpacing: 10, direction: 'ltr', marginTop: 6}}>{en}</div>
      </div>
    </AbsoluteFill>
  );
};

const TopLine = ({t, children}: {t: number; children: React.ReactNode}) => {
  const p = ramp(t, 0, 0.5);
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 190, direction: 'rtl'}}>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(43,33,27,0.85) 0%, rgba(43,33,27,0) 24%)'}} />
      <div style={{position: 'relative', fontFamily: 'Plex', fontWeight: 700, fontSize: 64, color: color.ivory, opacity: p,
        transform: `translateY(${(1 - p) * -20}px)`, textAlign: 'center', lineHeight: 1.35}}>{children}</div>
    </AbsoluteFill>
  );
};

const SLEEVE = '#ECDED4'; // the sleeve art's own beige (pdf)

const MUGS = ['riffa', 'muharraq', 'manama', 'zallaq', 'al-qamra', 'doha'];

const Mugs = ({t}: {t: number}) => {
  const step = 0.4;
  const i = Math.min(MUGS.length - 1, Math.max(0, Math.floor((t - 0.3) / step)));
  const local = t - 0.3 - i * step;
  const pop = i === 0 && t < 0.3 ? 0 : ramp(local, 0, 0.22, Easing.out(Easing.back(1.6)));
  const head = ramp(t, 0, 0.5);
  return (
    <AbsoluteFill style={{background: color.sand, alignItems: 'center', direction: 'rtl'}}>
      <div style={{position: 'absolute', top: 620, width: 820, height: 820, borderRadius: '50%', background: color.goldSoft}} />
      <div style={{marginTop: 210, textAlign: 'center', opacity: head, transform: `translateY(${(1 - head) * -20}px)`}}>
        <div style={{fontFamily: 'Plex', fontWeight: 700, fontSize: 84, color: color.espresso}}>احمل <em style={{color: color.copper, fontStyle: 'normal'}}>حكايتك</em> معك</div>
        <div style={{fontFamily: 'Corm', fontWeight: 600, fontSize: 50, color: color.gold, letterSpacing: 6, direction: 'ltr', marginTop: 8}}>CARRY YOUR STORY</div>
      </div>
      {t > 0.3 ? (
        <Img src={staticFile(`img/mugs/${MUGS[i]}.webp`)} style={{position: 'absolute', top: 560, width: 900, height: 1200,
          transform: `scale(${0.86 + pop * 0.14}) rotate(${(1 - pop) * (i % 2 ? 6 : -6)}deg)`, opacity: ramp(local, 0, 0.08)}} />
      ) : null}
    </AbsoluteFill>
  );
};

const Outro = ({t}: {t: number}) => {
  const logo = ramp(t, 0.15, 0.9);
  const line = ramp(t, 0.6, 1.2);
  const cta = ramp(t, 1.1, 1.7, Easing.out(Easing.back(1.6)));
  const art = ramp(t, 0.4, 1.6);
  return (
    <AbsoluteFill style={{background: color.espresso, alignItems: 'center', justifyContent: 'center', direction: 'rtl', fontFamily: 'Plex'}}>
      <Img src={staticFile('brand/bahrain-art.png')} style={{position: 'absolute', bottom: 0, left: -80, width: 1240, opacity: 0.5 * art,
        transform: `translateY(${(1 - art) * 40}px)`}} />
      <div style={{opacity: logo, transform: `scale(${0.92 + logo * 0.08})`, filter: `blur(${(1 - logo) * 8}px)`, marginTop: -240}}>
        <Tinted src="brand/logo-large.png" w={660} h={250} fill={color.ivory} />
      </div>
      <div style={{marginTop: 60, opacity: line, transform: `translateY(${(1 - line) * 24}px)`, color: color.ivory, fontSize: 88, fontWeight: 700}}>
        لكل كوب <em style={{color: color.brass, fontStyle: 'normal'}}>حكاية</em>
      </div>
      <div style={{marginTop: 60, opacity: cta, transform: `scale(${0.85 + cta * 0.15})`, background: color.gold, color: color.ivory,
        borderRadius: 999, padding: '20px 54px', fontSize: 40, fontWeight: 700, direction: 'ltr', fontFamily: 'Corm', letterSpacing: 1}}>
        koubbh.com
      </div>
      <div style={{marginTop: 22, opacity: cta, color: color.sand, fontSize: 40, fontFamily: 'Corm', fontWeight: 600, direction: 'ltr'}}>@koub.bh</div>
    </AbsoluteFill>
  );
};

/** Quick slide between two shots, like the cup turning in the hand. */
const slide = (t: number, at: number) => ramp(t, at - 0.18, at + 0.18, Easing.inOut(Easing.cubic));

export const CupStory = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;

  // Front of the cup: circle reveal out of the intro, slow push on the print.
  const reveal = ramp(t, T.front - 0.1, T.front + 0.5);
  const frontK = lerp(0.9, 1.15, ramp(t, T.front, T.wide, Easing.linear));

  // Stamp side: the real cup, then a dissolve into the flat sleeve art (sharp at any zoom) and one camera glide
  // over its stamps: overview → Riffa (with the KOUB postmark) → Muharraq → Manama.
  const wideK = lerp(0.8, 0.95, ramp(t, T.wide, T.riffa + 0.3, Easing.linear));
  const toFlat = ramp(t, T.riffa - 0.15, T.riffa + 0.3, Easing.inOut(Easing.cubic));
  const keys: [number, number, number, number][] = [ // time, fx, fy, k (art pixels, 2350×1350)
    [T.riffa, 1175, 690, 0.46], [T.riffa + 0.8, 1235, 520, 1.0], [T.muharraq, 1235, 520, 1.04],
    [T.muharraq + 0.5, 425, 830, 1.0], [T.manama, 425, 830, 1.04], [T.manama + 0.5, 1925, 780, 1.0], [T.mugs, 1925, 780, 1.05],
  ];
  const cam = (i: 1 | 2 | 3) => interpolate(t, keys.map((x) => x[0]), keys.map((x) => x[i]), {...clamp, easing: Easing.inOut(Easing.cubic)});
  const kioskK = lerp(0.9, 1.05, ramp(t, T.kiosk, T.outro + 0.3, Easing.linear));
  const toOutro = ramp(t, T.outro - 0.25, T.outro + 0.25);

  const s1 = slide(t, T.wide), s4 = slide(t, T.mugs), s5 = slide(t, T.kiosk);
  const shot = (from: number, to: number) => t > from - 0.2 && t < to + 0.2;

  const cues: Cue[] = [
    {at: 0.2, file: 'audio/pop.wav', volume: 0.5}, {at: 0.6, file: 'audio/pop.wav', volume: 0.5}, {at: 1.0, file: 'audio/pop.wav', volume: 0.6},
    {at: T.front - 0.15, file: 'audio/whoosh.wav', volume: 0.5},
    {at: T.wide - 0.2, file: 'audio/swish.wav', volume: 0.55},
    {at: T.riffa - 0.1, file: 'audio/riser.wav', volume: 0.3},
    {at: T.riffa + 0.75, file: 'audio/stamp.wav', volume: 0.8},
    {at: T.muharraq, file: 'audio/swish.wav', volume: 0.5}, {at: T.muharraq + 0.45, file: 'audio/stamp.wav', volume: 0.7},
    {at: T.manama, file: 'audio/swish.wav', volume: 0.5}, {at: T.manama + 0.45, file: 'audio/stamp.wav', volume: 0.7},
    {at: T.mugs - 0.2, file: 'audio/whoosh.wav', volume: 0.5},
    ...MUGS.map((_, i) => ({at: T.mugs + 0.3 + i * 0.4, file: `audio/tick-${(i % 4) + 1}.wav`, volume: 0.6})),
    {at: T.kiosk - 0.2, file: 'audio/swish.wav', volume: 0.55},
    {at: T.outro - 0.3, file: 'audio/swish.wav', volume: 0.6},
    {at: T.outro, file: 'audio/impact.wav', volume: 0.55},
    {at: T.outro + 1.2, file: 'audio/sparkle.wav', volume: 0.45},
  ];

  return (
    <AbsoluteFill style={{background: color.espresso, overflow: 'hidden'}}>
      <style>{'*{box-sizing:border-box;margin:0;padding:0}'}</style>

      {t < T.front + 0.5 ? <Intro t={t} /> : null}

      {shot(T.front, T.wide) ? (
        <AbsoluteFill style={{clipPath: `circle(${reveal * 120}% at 50% 50%)`, transform: `translateX(${-s1 * 1080}px)`}}>
          <Photo src="img/cups/cup-front.jpg" w={1450} h={2576} fx={722} fy={1330} k={frontK} />
          <Grade />
        </AbsoluteFill>
      ) : null}

      {shot(T.wide, T.riffa) ? (
        <AbsoluteFill style={{transform: `translateX(${(1 - s1) * 1080}px)`}}>
          <Photo src="img/cups/cup-stamps.jpg" w={1450} h={2576} fx={725} fy={1290} k={wideK} cy={1000} />
          <Grade />
        </AbsoluteFill>
      ) : null}

      {shot(T.riffa, T.mugs) ? (
        <AbsoluteFill style={{opacity: toFlat, background: SLEEVE, transform: `translateX(${-s4 * 1080}px)`}}>
          <Photo src="img/cups/sleeve-stamps.png" w={2350} h={1350} fx={cam(1)} fy={cam(2)} k={cam(3)} cy={860} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(43,33,27,0.35) 100%)'}} />
          {t > T.riffa + 0.6 && t < T.muharraq + 0.2 ? <City t={t - T.riffa - 0.6} ar="الرفاع" en="AR'RIFFA" /> : null}
          {t > T.muharraq + 0.3 && t < T.manama + 0.2 ? <City t={t - T.muharraq - 0.3} ar="المحرق" en="MUHARRAQ" /> : null}
          {t > T.manama + 0.3 ? <City t={t - T.manama - 0.3} ar="المنامة" en="MANAMA" /> : null}
        </AbsoluteFill>
      ) : null}

      {shot(T.wide, T.riffa) ? <TopLine t={t - T.wide}>وعلى كل كوب<br />مدينة من البحرين</TopLine> : null}

      {shot(T.mugs, T.kiosk) ? (
        <AbsoluteFill style={{transform: `translateX(${(1 - s4) * 1080 - s5 * 1080}px)`}}>
          <Mugs t={t - T.mugs} />
        </AbsoluteFill>
      ) : null}

      {shot(T.kiosk, T.outro) ? (
        <AbsoluteFill style={{transform: `translateX(${(1 - s5) * 1080}px)`}}>
          <Photo src="img/cups/kiosk-night.jpg" w={1206} h={2144} fx={603} fy={1072} k={kioskK} />
          <Grade strength={0.6} />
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

export const cupStoryFrames = () => Math.round(T.total * FPS);
