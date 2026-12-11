import type {Tap} from '../../components/Finger';
import type {Cue} from '../../components/Sound';

// The whole video as a script, in "story seconds". Change timings here, not inside the screens.
// WARP maps real video seconds to story seconds, so the cut can be faster or slower without touching any scene.
// Story keys are the step boundaries; real keys sit on a 0.5 s grid (the beat of music-howto.mp3, if a bed is used).
export const WARP = {
  story: [0, 3.4, 8, 12.5, 18, 23.5, 30, 34.5, 39.5, 45],
  real: [0, 2, 5, 8, 11.5, 15, 19, 22, 25.5, 30],
};
const interp = (x: number, xs: number[], ys: number[]) => {
  if (x <= xs[0]) return ys[0] + (x - xs[0]) * (ys[1] - ys[0]) / (xs[1] - xs[0]);
  for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (x - xs[i - 1]) * (ys[i] - ys[i - 1]) / (xs[i] - xs[i - 1]);
  const n = xs.length - 1; return ys[n] + (x - xs[n]) * (ys[n] - ys[n - 1]) / (xs[n] - xs[n - 1]);
};
/** Real video seconds → story seconds. */
export const toStory = (real: number) => interp(real, WARP.real, WARP.story);
/** Story seconds → real video seconds (for sound cues). */
export const toReal = (story: number) => interp(story, WARP.story, WARP.real);

export const HOW_TO_ORDER = {
  total: 45, // story length; the video is WARP.real.at(-1) long
  phone: {enter: 3.35, exit: 39.6},
  url: {from: 3.9, to: 5.0},
  steps: {
    intro: [0, 3.4], s1: [3.4, 8], s2: [8, 12.5], s3: [12.5, 18], s4: [18, 23.5], s5: [23.5, 30], s6: [30, 34.5], s7: [34.5, 39.5], outro: [39.5, 45],
  } as Record<string, [number, number]>,
  // Which page is on the phone, [in, out].
  pages: {shop: [5.1, 12.5], product: [12.5, 18], bag: [18, 23.5], details: [23.5, 30], payment: [30, 34.5], thanks: [34.5, 99]} as Record<string, [number, number]>,
  shop: {scrollDown: [8.4, 9.4], scrollBack: [9.5, 9.9], pick: 10.4, stripEvery: 2.4},
  product: {swipe: [13.4, 13.9], add: 14.8, fly: [14.85, 15.6], badge: 15.55, sheet: 15.8, viewBag: 17.0},
  bag: {upsell: 19.6, freeDelivery: 19.9, checkout: 22.7},
  details: {name: [24.3, 25.2], area: [25.6, 26.4], gift: 27.2, message: [27.7, 29.0], next: 29.6},
  payment: {card: 31.2, pay: 32.7},
  thanks: {check: 34.8, received: 35.6, waiting: 36.2, whatsappLine: 36.4, notif: [37.0, 39.0]},
};

const T = HOW_TO_ORDER;
// Tap points in iPhone points (390 wide), measured on the laid-out screens.
export const TAPS: Tap[] = [
  {t: T.shop.pick, x: 289, y: 333},
  {t: T.product.add, x: 195, y: 792},
  {t: T.product.viewBag, x: 288, y: 791},
  {t: T.bag.upsell, x: 78, y: 336},
  {t: T.bag.checkout, x: 195, y: 790},
  {t: 24.2, x: 195, y: 298},
  {t: 25.5, x: 195, y: 608},
  {t: T.details.gift, x: 52, y: 463},
  {t: T.details.next, x: 195, y: 790},
  {t: T.payment.card, x: 195, y: 344},
  {t: T.payment.pay, x: 195, y: 790},
];
export const FINGER_WINDOWS: [number, number][] = [[9.6, 11.0], [14.1, 17.5], [18.9, 23.1], [23.9, 30.0], [30.6, 33.2]];
export const FLY = {from: [195, 347], to: [26, 120]} as const; // product photo → bag icon

const typing = (a: number, b: number, seed: number): Cue[] => {
  const out: Cue[] = []; let t = a, i = seed;
  while (t < b) { out.push({at: t, file: `audio/tick-${(i++ % 4) + 1}.wav`, volume: 0.8}); t += 0.07 + ((i * 37) % 5) * 0.01; }
  return out;
};
// Sound cues are written in story seconds and moved onto the real (warped) clock here.
const STORY_CUES: Cue[] = [
  {at: 0, file: 'audio/riser.wav', volume: 0.55},
  {at: T.phone.enter, file: 'audio/impact.wav', volume: 0.8},
  ...[4.95, 7.95, 12.35, 17.85, 23.35, 29.85, 34.35].map((at) => ({at, file: 'audio/swish.wav', volume: 0.55})),
  {at: T.product.swipe[0], file: 'audio/swipe.wav', volume: 0.5},
  ...TAPS.map((p) => ({at: p.t - 0.02, file: 'audio/tap.wav'})),
  ...typing(T.url.from, T.url.to, 0), ...typing(24.3, 25.2, 1), ...typing(25.6, 26.4, 2), ...typing(27.7, 29.0, 3),
  {at: T.product.badge, file: 'audio/pop.wav'},
  {at: 19.7, file: 'audio/pop.wav'},
  {at: T.thanks.check + 0.1, file: 'audio/success.wav', volume: 0.8},
  {at: T.thanks.check + 0.15, file: 'audio/sparkle.wav', volume: 0.5},
  {at: T.thanks.notif[0], file: 'audio/notify.wav'},
  {at: T.steps.outro[0], file: 'audio/impact.wav', volume: 0.6},
  {at: T.steps.outro[0] + 1.1, file: 'audio/sparkle.wav', volume: 0.4},
];
export const CUES: Cue[] = STORY_CUES.map((c) => ({...c, at: Math.max(0, toReal(c.at))}));
/** Real length of the cut, in seconds. */
export const REAL_LENGTH = WARP.real[WARP.real.length - 1];
