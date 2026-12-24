// KOUB brand tokens for video. Same palette as the app (src/lib/theme.ts) and the dashboard.
export const FPS = 30;

export const SIZES = {
  reel: {width: 1080, height: 1920}, // Reels, Stories, TikTok (9:16)
  square: {width: 1080, height: 1080}, // Feed post (1:1)
  portrait: {width: 1080, height: 1350}, // Feed post (4:5)
} as const;

export const color = {
  bg: '#F7F3EC',
  surface: '#FFFFFF',
  sunken: '#EFE8DD',
  ink: '#2B241D',
  inkSoft: '#4A4038',
  muted: '#6B6157',
  faint: '#9A8F83',
  line: '#E7DFD3',
  green: '#2F6B4F',
  greenBg: '#E6F0EA',
  amber: '#9A5B13',
  amberBg: '#F8EBD8',
  // Website checkout (koub-exact-woo theme)
  coBg: '#F7F4EF',
  coInk: '#2B2420',
  coMuted: '#6E645B',
  coLine: '#E6DED2',
  coField: '#DCD2C4',
  coGreen: '#3F6B4A',
  dark: '#211914',
  // KOUB brand identity (koubbh.com theme: koub-exact.css, koub-checkout-flow.css). Use these for anything that
  // frames a video: titles, accents, buttons, backgrounds. The app green above is only for app screens.
  espresso: '#2B211B',
  copper: '#805139',
  gold: '#A47A48',
  brass: '#C49A68',
  goldSoft: '#F6EBD3',
  sand: '#ECE2D3',
  ivory: '#F6F2EB',
} as const;

// Families registered by <BrandFonts/>.
export const font = {
  arabic: 'Plex', // IBM Plex Sans Arabic: titles and the shop app
  brand: 'Corm', // Cormorant Garamond: latin brand words, koubbh.com
  checkout: 'Manrope, Noto', // website checkout: Manrope + Noto Sans Arabic
} as const;
