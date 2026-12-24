import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {color, font} from '../brand/tokens';
import {loadBrandFonts} from '../brand/fonts';

loadBrandFonts();

const RESET = '*{box-sizing:border-box;margin:0;padding:0}';

/** Cream background with two slow-drifting circles. Every KOUB video starts from this. */
export const Stage = ({t, children, css, dark}: {t: number; children: ReactNode; css?: string; dark?: boolean}) => dark ? (
  // Dark variant: espresso with a warm glow behind the phone and two faint brass rings drifting.
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% 58%, #4A372B 0%, ${color.espresso} 60%, #1E1712 100%)`, fontFamily: font.arabic, color: color.ivory, direction: 'rtl', overflow: 'hidden'}}>
    <style>{RESET}</style>
    {css ? <style>{css}</style> : null}
    <div style={{position: 'absolute', width: 1100, height: 1100, borderRadius: '50%', border: '2px solid rgba(196,154,104,.10)', top: 620, left: -10,
      transform: `translate(${Math.sin(t * 0.3) * 30}px,${Math.cos(t * 0.25) * 30}px)`}} />
    <div style={{position: 'absolute', width: 1500, height: 1500, borderRadius: '50%', border: '2px solid rgba(196,154,104,.06)', top: 420, left: -210,
      transform: `translate(${Math.cos(t * 0.3) * 30}px,${Math.sin(t * 0.22) * 30}px)`}} />
    {children}
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.35) 100%)'}} />
  </AbsoluteFill>
) : (
  <AbsoluteFill style={{background: color.bg, fontFamily: font.arabic, color: color.ink, direction: 'rtl', overflow: 'hidden'}}>
    <style>{RESET}</style>
    {css ? <style>{css}</style> : null}
    <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', background: color.sand, top: -380, right: -360,
      transform: `translate(${Math.sin(t * 0.3) * 30}px,${Math.cos(t * 0.25) * 30}px)`}} />
    <div style={{position: 'absolute', width: 760, height: 760, borderRadius: '50%', background: color.goldSoft, bottom: -320, left: -320,
      transform: `translate(${Math.cos(t * 0.3) * 30}px,${Math.sin(t * 0.22) * 30}px)`}} />
    {children}
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(43,36,29,.10) 100%)'}} />
  </AbsoluteFill>
);
