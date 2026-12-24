import {continueRender, delayRender, staticFile} from 'remotion';

// Loads the brand fonts once and holds rendering until they are ready.
const FACES: [family: string, file: string, weight: string][] = [
  ['Plex', 'fonts/IBMPlexSansArabic_400Regular.ttf', '400'],
  ['Plex', 'fonts/IBMPlexSansArabic_500Medium.ttf', '500'],
  ['Plex', 'fonts/IBMPlexSansArabic_700Bold.ttf', '700'],
  ['Corm', 'fonts/CormorantGaramond_600SemiBold.ttf', '600'],
  ['Noto', 'fonts/noto-sans-arabic-arabic-400-normal.woff2', '400'],
  ['Noto', 'fonts/noto-sans-arabic-arabic-500-normal.woff2', '500'],
  ['Noto', 'fonts/noto-sans-arabic-arabic-600-normal.woff2', '600'],
  ['Noto', 'fonts/noto-sans-arabic-arabic-700-normal.woff2', '700'],
  ['Manrope', 'fonts/koub-font-manrope-500.woff2', '500'],
  ['Manrope', 'fonts/koub-font-manrope-700.woff2', '700'],
  ['Manrope', 'fonts/koub-font-manrope-800.woff2', '800'],
];

let started = false;
export function loadBrandFonts() {
  if (started || typeof document === 'undefined') return;
  started = true;
  const handle = delayRender('KOUB fonts');
  Promise.all(
    FACES.map(([family, file, weight]) =>
      new FontFace(family, `url(${staticFile(file)})`, {weight}).load().then((f) => (document.fonts as unknown as {add(f: FontFace): void}).add(f)),
    ),
  ).then(() => continueRender(handle), (e) => { console.error(e); continueRender(handle); });
}
