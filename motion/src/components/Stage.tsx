import type {ReactNode} from 'react';
import {AbsoluteFill} from 'remotion';
import {color, font} from '../brand/tokens';
import {loadBrandFonts} from '../brand/fonts';

loadBrandFonts();

const RESET = '*{box-sizing:border-box;margin:0;padding:0}';

/** Cream background with two slow-drifting circles. Every KOUB video starts from this. */
export const Stage = ({t, children, css}: {t: number; children: ReactNode; css?: string}) => (
  <AbsoluteFill style={{background: color.bg, fontFamily: font.arabic, color: color.ink, direction: 'rtl', overflow: 'hidden'}}>
    <style>{RESET}</style>
    {css ? <style>{css}</style> : null}
    <div style={{position: 'absolute', width: 900, height: 900, borderRadius: '50%', background: color.sunken, top: -380, right: -360,
      transform: `translate(${Math.sin(t * 0.3) * 30}px,${Math.cos(t * 0.25) * 30}px)`}} />
    <div style={{position: 'absolute', width: 760, height: 760, borderRadius: '50%', background: color.greenBg, bottom: -320, left: -320,
      transform: `translate(${Math.cos(t * 0.3) * 30}px,${Math.sin(t * 0.22) * 30}px)`}} />
    {children}
    <div style={{position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(43,36,29,.10) 100%)'}} />
  </AbsoluteFill>
);
