import type {Tap} from '../../components/Finger';
import type {Cue} from '../../components/Sound';

// "How to order from the menu" (koubbh.com/menu, order ahead). Every time is in video seconds.
// Taps are in iPhone points (390 wide, from the top of the phone); page content starts at y = 93 (below the address bar).
export const MENU_ORDER = {
  total: 34,
  phone: {enter: 2.45, exit: 29.5},
  url: {from: 2.9, to: 3.7},
  steps: {
    intro: [0, 2.6], s1: [2.6, 5.6], s2: [5.6, 8.8], s3: [8.8, 13.2], s4: [13.2, 17.4], s5: [17.4, 22.0], s6: [22.0, 25.0], s7: [25.0, 29.4], outro: [29.4, 34],
  } as Record<string, [number, number]>,
  menu: {show: 3.8, scroll: [6.0, 6.9] as [number, number], scrollBy: 380, plus: 7.8},
  item: {open: 8.0, scroll: [9.0, 9.5] as [number, number], iced: 10.0, less: 11.1, add: 12.2, close: 12.35},
  bar: {in: 12.6, count: 12.9, tap: 13.9},
  basket: {open: 14.05, upsell: 15.4, next: 16.8},
  checkout: {at: 17.0, car: 18.1, plateTap: 19.0, plate: [19.1, 19.5] as [number, number], nameTap: 20.0, name: [20.1, 20.45] as [number, number],
    phoneTap: 20.85, phone: [20.95, 21.3] as [number, number], pay: 21.75},
  payment: {at: 22.0, method: 22.9, pay: 23.9},
  status: {at: 24.6, making: 25.4, ready: 27.4, whatsapp: [28.0, 29.3] as [number, number]},
};

const T = MENU_ORDER;
export const TAPS: Tap[] = [
  {t: T.menu.plus, x: 49, y: 585},
  {t: T.item.iced, x: 104, y: 435},
  {t: T.item.less, x: 316, y: 607},
  {t: T.item.add, x: 254, y: 804},
  {t: T.bar.tap, x: 195, y: 805},
  {t: T.basket.upsell, x: 65, y: 619},
  {t: T.basket.next, x: 195, y: 737},
  {t: T.checkout.car, x: 104, y: 232},
  {t: T.checkout.plateTap, x: 195, y: 319},
  {t: T.checkout.nameTap, x: 195, y: 453},
  {t: T.checkout.phoneTap, x: 145, y: 525},
  {t: T.checkout.pay, x: 195, y: 779},
  {t: T.payment.method, x: 195, y: 449},
  {t: T.payment.pay, x: 195, y: 787},
];
export const FINGER_WINDOWS: [number, number][] = [[7.0, 8.15], [9.4, 12.45], [13.3, 17.05], [17.6, 21.95], [22.3, 24.15]];

const typing = (a: number, b: number, seed: number): Cue[] => {
  const out: Cue[] = []; let t = a, i = seed;
  while (t < b) { out.push({at: t, file: `audio/tick-${(i++ % 4) + 1}.wav`, volume: 0.8}); t += 0.06 + ((i * 37) % 5) * 0.01; }
  return out;
};
export const CUES: Cue[] = [
  {at: 0, file: 'audio/riser.wav', volume: 0.5},
  {at: T.phone.enter, file: 'audio/impact.wav', volume: 0.8},
  ...[3.75, 5.55, 8.75, 13.15, 17.35, 21.95, 24.55].map((at) => ({at, file: 'audio/swish.wav', volume: 0.55})),
  {at: T.menu.scroll[0], file: 'audio/swipe.wav', volume: 0.45},
  ...TAPS.map((p) => ({at: p.t - 0.02, file: 'audio/tap.wav'})),
  ...typing(T.url.from, T.url.to, 0), ...typing(...T.checkout.plate, 1), ...typing(...T.checkout.name, 2), ...typing(...T.checkout.phone, 3),
  {at: T.bar.count, file: 'audio/pop.wav'},
  {at: T.basket.upsell + 0.15, file: 'audio/pop.wav'},
  {at: T.status.ready, file: 'audio/success.wav', volume: 0.8},
  {at: T.status.ready + 0.05, file: 'audio/sparkle.wav', volume: 0.5},
  {at: T.status.whatsapp[0], file: 'audio/notify.wav'},
  {at: T.steps.outro[0], file: 'audio/impact.wav', volume: 0.6},
  {at: T.steps.outro[0] + 1.1, file: 'audio/sparkle.wav', volume: 0.4},
];
