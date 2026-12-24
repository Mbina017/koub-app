import type {Tap} from '../../components/Finger';
import type {Cue} from '../../components/Sound';

// "How to order from the menu": the approved menu, koubbh.com/shop/menu (the app's own screen, served by its web
// build). Every time is in video seconds. Taps are in iPhone points (390 wide, from the top of the phone); the page
// starts at y = 93, under the address bar, so a point on a screenshot is (x, y + 93).
export const MENU_ORDER = {
  total: 34,
  phone: {enter: 2.45, exit: 29.5},
  url: {from: 2.9, to: 3.8},
  steps: {
    intro: [0, 2.6], s1: [2.6, 5.6], s2: [5.6, 9.0], s3: [9.0, 13.2], s4: [13.2, 17.4], s5: [17.4, 22.0], s6: [22.0, 24.9], s7: [24.9, 29.4], outro: [29.4, 34],
  } as Record<string, [number, number]>,
  menu: {show: 3.9, tea: 6.0, sweets: 6.8, coffee: 7.6, card: 8.4},
  item: {open: 8.5, iced: 9.9, less: 10.9, add: 12.1},
  bar: {tap: 13.6},
  basket: {open: 13.7, upsell: 15.0, next: 16.6},
  checkout: {at: 16.7, car: 17.8, plateTap: 18.6, plate: [18.7, 19.2] as [number, number], nameTap: 19.7, name: [19.8, 20.15] as [number, number],
    phoneTap: 20.6, phone: [20.7, 21.25] as [number, number], done: 21.3, pay: 21.8},
  payment: {at: 22.0, paid: 23.7},
  status: {at: 24.6, making: 25.6, ready: 27.2, whatsapp: [28.0, 29.3] as [number, number]},
};

const T = MENU_ORDER;
const y = (v: number) => v + 93;
export const TAPS: Tap[] = [
  {t: T.menu.tea, x: 195, y: y(185)},
  {t: T.menu.sweets, x: 74, y: y(185)},
  {t: T.menu.coffee, x: 316, y: y(185)},
  {t: T.menu.card, x: 150, y: y(395)},
  {t: T.item.iced, x: 287, y: y(456)},
  {t: T.item.less, x: 74, y: y(649)},
  {t: T.item.add, x: 259, y: y(713)},
  {t: T.bar.tap, x: 195, y: y(659)},
  {t: T.basket.upsell, x: 328, y: y(252)},
  {t: T.basket.next, x: 195, y: y(713)},
  {t: T.checkout.car, x: 289, y: y(139)},
  {t: T.checkout.plateTap, x: 195, y: y(254)},
  {t: T.checkout.nameTap, x: 195, y: y(465)},
  {t: T.checkout.phoneTap, x: 245, y: y(558)},
  {t: T.checkout.pay, x: 195, y: y(713)},
];
export const FINGER_WINDOWS: [number, number][] = [[5.3, 8.6], [9.3, 12.3], [12.9, 16.8], [17.2, 22.0]];

const typing = (a: number, b: number, seed: number): Cue[] => {
  const out: Cue[] = []; let t = a, i = seed;
  while (t < b) { out.push({at: t, file: `audio/tick-${(i++ % 4) + 1}.wav`, volume: 0.8}); t += 0.06 + ((i * 37) % 5) * 0.01; }
  return out;
};
export const CUES: Cue[] = [
  {at: 0, file: 'audio/riser.wav', volume: 0.5},
  {at: T.phone.enter, file: 'audio/impact.wav', volume: 0.8},
  ...[5.55, 8.95, 13.15, 17.35, 21.95, 24.85].map((at) => ({at, file: 'audio/swish.wav', volume: 0.55})),
  {at: T.item.open, file: 'audio/swipe.wav', volume: 0.4},
  {at: T.basket.open, file: 'audio/swipe.wav', volume: 0.4},
  ...TAPS.map((p) => ({at: p.t - 0.02, file: 'audio/tap.wav'})),
  ...typing(T.url.from, T.url.to, 0), ...typing(...T.checkout.plate, 1), ...typing(...T.checkout.name, 2), ...typing(...T.checkout.phone, 3),
  {at: T.item.add + 0.2, file: 'audio/pop.wav'},
  {at: T.basket.upsell + 0.15, file: 'audio/pop.wav'},
  {at: T.payment.paid, file: 'audio/success.wav', volume: 0.6},
  {at: T.status.ready, file: 'audio/success.wav', volume: 0.8},
  {at: T.status.ready + 0.05, file: 'audio/sparkle.wav', volume: 0.5},
  {at: T.status.whatsapp[0], file: 'audio/notify.wav'},
  {at: T.steps.outro[0], file: 'audio/impact.wav', volume: 0.6},
  {at: T.steps.outro[0] + 1.1, file: 'audio/sparkle.wav', volume: 0.4},
];
