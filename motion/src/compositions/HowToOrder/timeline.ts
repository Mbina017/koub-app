import type {Tap} from '../../components/Finger';
import type {Cue} from '../../components/Sound';

// The whole video as a script, in seconds. Change timings here, not inside the screens.
export const HOW_TO_ORDER = {
  total: 45,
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
export const CUES: Cue[] = [
  ...[3.2, 4.95, 12.35, 17.85, 23.35, 29.85, 34.35, 39.45].map((at) => ({at, file: 'audio/whoosh.wav', volume: 0.7})),
  {at: T.product.swipe[0], file: 'audio/swipe.wav', volume: 0.6},
  ...TAPS.map((p) => ({at: p.t - 0.02, file: 'audio/tap.wav'})),
  ...typing(T.url.from, T.url.to, 0), ...typing(24.3, 25.2, 1), ...typing(25.6, 26.4, 2), ...typing(27.7, 29.0, 3),
  {at: T.product.badge, file: 'audio/pop.wav'},
  {at: 19.7, file: 'audio/pop.wav'},
  {at: T.thanks.check + 0.1, file: 'audio/success.wav'},
  {at: T.thanks.notif[0], file: 'audio/notify.wav'},
];
