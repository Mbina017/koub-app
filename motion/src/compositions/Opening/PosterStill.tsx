import {AbsoluteFill} from 'remotion';
import {loadBrandFonts} from '../../brand/fonts';
import {Poster} from './Poster';

loadBrandFonts();

/** The poster alone, for print: 2480 × 3508 (A4 at 300 dpi, the same shape as A3). */
export const PosterStill = () => (
  <AbsoluteFill><style>{'*{box-sizing:border-box;margin:0;padding:0}'}</style><Poster width={2480} /></AbsoluteFill>
);
