/* Tokens that may receive alpha. Text, accent, state and border tokens are excluded. */
const ALPHA_TOKENS = {
  '--dsw-alias-bg-base': 'base',
  '--dsw-alias-bg-layer-1': 'surface',
  '--dsw-alias-bg-layer-2': 'surface',
  '--dsw-alias-bg-layer-3': 'surface',
  '--dsw-alias-bg-overlay': 'surface',
  '--dsw-alias-bg-module-platform': 'surface',
  '--dsw-alias-fill-l1': 'surface',
  '--dsw-alias-fill-l2': 'surface',
  '--dsw-specific-sidebar-fill': 'surface',
  '--dsw-specific-bubble': 'surface',
  '--dsw-specific-menu': 'menu',
  '--dsw-menu-surface-fill': 'menu',
  '--dsw-specific-input-major': 'input',
};
const ALPHA_TOKEN_NAMES = Object.keys(ALPHA_TOKENS);

const DEFAULT_SETTINGS = {
  version: 5,
  enabled: true,
  source: 'scene',
  mediaId: '',
  url: '',
  urlMediaType: 'image',
  sceneId: 'aurora',
  wallOpacity: 100,
  blurPx: 0,
  scrim: 18,
  autoScrim: true,
  grain: 0,
  vignette: 0,
  glow: 0,
  transition: 'fade',
  grade: 'none',
  parallax: false,
  timeTint: true,
  glassBlur: 0,
  baseAlpha: 0,
  surfaceAlpha: 50,
  inputAlpha: 55,
  menuAlpha: 60,
  slideshow: { enabled: false, intervalMin: 5, shuffle: false },
  library: [],
  entryLocation: 'both',
};

/* Appearance presets: each writes a small, coherent set of picture parameters. */
const SCENES = [
  { id: 'read', label: 'sceneRead', values: { wallOpacity: 90, blurPx: 6, scrim: 30, surfaceAlpha: 62, glassBlur: 0 } },
  { id: 'immersive', label: 'sceneImmersive', values: { wallOpacity: 100, blurPx: 0, scrim: 12, surfaceAlpha: 36, glassBlur: 0 } },
  { id: 'glass', label: 'sceneGlass', values: { wallOpacity: 96, blurPx: 0, scrim: 16, surfaceAlpha: 42, glassBlur: 22 } },
  { id: 'calm', label: 'sceneCalm', values: { wallOpacity: 75, blurPx: 10, scrim: 22, surfaceAlpha: 64, glassBlur: 0 } },
  { id: 'cinema', label: 'sceneCinema', values: { wallOpacity: 100, blurPx: 0, scrim: 24, surfaceAlpha: 32, glassBlur: 0, grade: 'cinema' } },
];

/* Built-in realtime scenes rendered on Canvas 2D — no media, no network. */
const LIVE_SCENES = [
  { id: 'aurora', label: 'liveAurora', swatch: 'linear-gradient(135deg,#061226 0%,#0e3b5c 40%,#2fd6b0 70%,#8a5cf6 100%)' },
  { id: 'silk', label: 'liveSilk', swatch: 'linear-gradient(135deg,#1a0f2e 0%,#7a2a6a 45%,#ff8fb1 75%,#ffd3a1 100%)' },
  { id: 'dune', label: 'liveDune', swatch: 'linear-gradient(135deg,#2a1636 0%,#c2557a 45%,#f7b27a 75%,#ffe3b0 100%)' },
  { id: 'tide', label: 'liveTide', swatch: 'linear-gradient(135deg,#03101f 0%,#0a3a5c 45%,#2ad0ff 80%,#9ff3ff 100%)' },
  { id: 'nebula', label: 'liveNebula', swatch: 'linear-gradient(135deg,#05060f 0%,#2a1a6a 45%,#b23a8a 75%,#5ac8ff 100%)' },
  { id: 'ember', label: 'liveEmber', swatch: 'linear-gradient(135deg,#0d0605 0%,#4a1608 45%,#e0621a 78%,#ffd27a 100%)' },
];

/* Colour grades applied to wallpaper media only (never to the interface). */
const GRADES = {
  none: 'none',
  cinema: 'contrast(1.1) saturate(.88)',
  warm: 'sepia(.22) saturate(1.18) hue-rotate(-6deg)',
  cool: 'saturate(1.06) hue-rotate(8deg) brightness(.97)',
  mono: 'grayscale(1) contrast(1.06)',
};
const TRANSITIONS = ['fade', 'zoom', 'none'];

/* Time-of-day light grade applied on top of the wallpaper. */
const TINTS = {
  morning: 'rgba(255,196,120,0.10)',
  noon: 'rgba(255,255,255,0)',
  dusk: 'rgba(255,120,110,0.12)',
  night: 'rgba(40,70,170,0.20)',
};

const READABLE_VALUES = { baseAlpha: 4, surfaceAlpha: 68, inputAlpha: 72, menuAlpha: 78, scrim: 26, glassBlur: 0 };
