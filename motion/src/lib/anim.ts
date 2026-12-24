import type {CSSProperties} from 'react';

// Time helpers. Scenes work in seconds (t = frame / fps) so timelines read like a script.
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
/** 0 before a, 1 after b, linear between. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeIn = (x: number) => x * x * x;
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** Overshoots a little, for things that pop in. */
export const back = (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
/** A short press: 0 → 1 → 0 around time p. */
export const press = (t: number, p: number, half = 0.12) => Math.sin(Math.PI * seg(t, p - half, p + half));
/** Text typed between a and b. */
export const typed = (t: number, a: number, b: number, text: string) => text.slice(0, Math.round(seg(t, a, b) * text.length));
export const blink = (t: number) => (Math.floor(t * 2.4) % 2 ? 0 : 1);

export function show(o: number, tx = 0, ty = 0, s = 1): CSSProperties {
  return {opacity: o, transform: `translate(${tx}px,${ty}px) scale(${s})`, visibility: o <= 0.001 ? 'hidden' : 'visible'};
}
/** Fades in at a, out ending at b; slides up while entering. */
export function inOut(t: number, a: number, b: number, rise = 50): CSSProperties {
  const i = easeOut(seg(t, a + 0.05, a + 0.65)), o = easeIn(seg(t, b - 0.4, b));
  return show(i * (1 - o), 0, (1 - i) * rise - o * 40);
}
