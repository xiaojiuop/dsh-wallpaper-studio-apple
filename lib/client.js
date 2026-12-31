window.__ModuleLoader__.load({ id: "dsh-wallpaper-studio", factory: (require) => {
var module = { exports: {} }; var exports = module.exports;
/* dsh-wallpaper-studio — client bundle (lazy CJS closure factory). */
'use strict';
const React = require('react');
const h = React.createElement;

const PLUGIN_ID = 'dsh-wallpaper-studio';
const NS = 'dsh-wallpaper-studio';
const PANEL_ID = 'wallpaper-studio';
const HUD_ID = 'dsh-wallpaper-studio.hud';
const STYLE_ID = 'dws-base-style';
const LAYER_ID = 'dws-bg';
const STORAGE_KEY = 'dsh-wallpaper-studio:v2';
const LEGACY_KEY = 'dsh-wallpaper-studio:v1';
const DB_NAME = 'dsh-wallpaper-studio-db';
const DB_STORE = 'media';
const MAX_IMAGE_BYTES = 50 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;
const MAX_UPLOAD_FILES = 12;
const HAS_DOM = typeof document !== 'undefined' && typeof window !== 'undefined';
const LIVE_FRAME_MS = 1000 / 30;
const FG_PROPS = ['color', '-webkit-text-fill-color', 'fill', 'stroke', 'caret-color', 'text-decoration-color'];
const FG_TOKEN_REF = /var\(\s*(--dsw-[a-z0-9-]+)/g;


const zh = {
  nav: '动态壁纸',
  title: '动态壁纸工作室',
  subtitle: '实时壁纸 · 通透引擎 · 主题安全',
  enabled: '启用壁纸',
  offHint: '已关闭，界面恢复原生外观；参数仍可预先调整。',
  turnOn: '立即启用',
  openPanel: '打开全屏控制台',
  panel: '面板',
  closePanel: '返回对话',
  scenePresets: '场景预设',
  sceneRead: '阅读',
  sceneImmersive: '沉浸',
  sceneGlass: '玻璃',
  sceneCalm: '柔和',
  sceneCinema: '影院',
  secLive: '内置实时场景',
  liveAurora: '极光',
  liveSilk: '绸缎',
  liveDune: '沙丘',
  liveTide: '潮汐',
  liveNebula: '星云',
  liveEmber: '熔金',
  liveMeta: '实时着色器场景 · 零素材',
  urlMeta: 'http(s) 直链',
  kindScene: '实时场景',
  kindImage: '图片',
  kindVideo: '视频',
  kindNone: '未选择',
  secLibrary: '壁纸来源',
  uploadImage: '上传图片',
  uploadVideo: '上传视频',
  dropHint: '把图片或视频拖到这里，或点上方按钮批量上传',
  urlPlaceholder: '粘贴 http(s) 图片或视频直链',
  load: '添加',
  remove: '移除',
  clear: '删除',
  current: '当前',
  none: '无壁纸',
  loading: '载入中…',
  missing: '文件已丢失',
  slideshow: '自动轮播',
  slideshowInterval: '轮播间隔（分钟）',
  slideshowShuffle: '随机顺序',
  parallax: '指针视差',
  parallaxDesc: '壁纸随鼠标轻微位移，增加纵深感。',
  timeTint: '时段光影',
  timeTintDesc: '按清晨 / 白昼 / 黄昏 / 深夜叠加环境光色。',
  secEffect: '画面效果',
  secEffectSub: '可见度、模糊、遮罩与氛围',
  grade: '调色预设',
  gradeDesc: '只作用于壁纸画面，不影响界面文字。',
  gradeNone: '原色',
  gradeCinema: '电影',
  gradeWarm: '暖调',
  gradeCool: '冷调',
  gradeMono: '黑白',
  transition: '切换过渡',
  transitionDesc: '壁纸更换时的进场方式。',
  transFade: '淡入淡出',
  transZoom: '缩放溶解',
  transNone: '无',
  nextWallpaper: '下一张',
  wallOpacity: '壁纸可见度',
  blur: '背景模糊',
  autoScrim: '按壁纸明暗自动补遮罩',
  autoScrimDesc: '取样壁纸亮度，保证文字始终可读。',
  grain: '胶片颗粒',
  vignette: '暗角',
  glow: '环境光晕',
  secAlpha: '界面通透与磨砂',
  secAlphaSub: '只改背景令牌，文字与强调色不动',
  baseAlpha: '主背景遮底',
  surfaceAlpha: '面板不透明度',
  inputAlpha: '输入框不透明度',
  menuAlpha: '弹层不透明度',
  glassBlur: '磨砂玻璃强度',
  contrastNote: '文字与强调色始终保持不透明，自动维持可读对比度。',
  readable: '一键恢复可读',
  secAdvanced: '高级',
  entryLocation: '入口展示位置',
  entryLocationDesc: '选择动态壁纸入口的展示位置（至少保留一处，防止无法打开面板）。',
  entryBoth: '两边显示',
  entrySidebar: '仅侧边栏',
  entrySettings: '仅设置',
  exportConfig: '导出配置',
  importConfig: '导入配置',
  configExported: '配置已导出',
  configImported: '配置已导入',
  importFailed: '配置读取失败',
  resetAll: '恢复默认',
  saveFailedDetail: '保存失败：改动仅在本次会话生效，请检查浏览器存储权限或可用空间。',
  uploadFailed: '壁纸读取失败',
  fileTooLarge: '文件过大',
  unsupportedType: '不支持的文件格式',
  emptyFile: '文件为空',
  storageFailed: '存储失败',
  invalidUrl: '请输入有效的 http(s) 图片或视频直链',
  loadFailed: '加载失败',
  imageLimit: '图片上限 50 MB',
  videoLimit: '视频上限 200 MB',
  uploadHint: '图片 JPG / PNG / WebP / GIF / AVIF（≤50 MB）；视频 MP4 / WebM / MOV（≤200 MB，静音循环）。素材只保存在本机浏览器。',
  panelHint: '入口：设置 → 动态壁纸、左侧导航栏，或插件详情页；可在「高级」里选择展示方式。',
  libraryEmpty: '还没有本地壁纸，上传图片或视频开始',
  clearLibrary: '清空素材库',
  tabWallpaper: '壁纸',
  tabEffects: '效果',
  tabGlass: '通透',
  tabAdvanced: '高级',
};

const en = {
  nav: 'Dynamic Wallpaper',
  title: 'Dynamic Wallpaper Studio',
  subtitle: 'Live wallpapers · contrast-safe glass · theme-aware',
  enabled: 'Wallpaper on',
  offHint: 'Off — native look restored. Settings remain editable.',
  turnOn: 'Turn on',
  openPanel: 'Open full console',
  panel: 'Panel',
  closePanel: 'Back to conversation',
  scenePresets: 'Scenes',
  sceneRead: 'Read',
  sceneImmersive: 'Immersive',
  sceneGlass: 'Glass',
  sceneCalm: 'Calm',
  sceneCinema: 'Cinema',
  secLive: 'Built-in live scenes',
  liveAurora: 'Aurora',
  liveSilk: 'Silk',
  liveDune: 'Dune',
  liveTide: 'Tide',
  liveNebula: 'Nebula',
  liveEmber: 'Ember',
  liveMeta: 'Realtime shader scene · no media',
  urlMeta: 'http(s) direct URL',
  kindScene: 'Live scene',
  kindImage: 'Image',
  kindVideo: 'Video',
  kindNone: 'None',
  secLibrary: 'Wallpaper source',
  uploadImage: 'Upload image',
  uploadVideo: 'Upload video',
  dropHint: 'Drop images or videos here, or use the buttons above for batch upload',
  urlPlaceholder: 'Paste a direct http(s) image or video URL',
  load: 'Add',
  remove: 'Remove',
  clear: 'Delete',
  current: 'Current',
  none: 'No wallpaper',
  loading: 'Loading…',
  missing: 'File missing',
  slideshow: 'Slideshow',
  slideshowInterval: 'Interval (min)',
  slideshowShuffle: 'Shuffle',
  parallax: 'Pointer parallax',
  parallaxDesc: 'Wallpaper shifts gently with the pointer for depth.',
  timeTint: 'Time-of-day grade',
  timeTintDesc: 'Adds an ambient light grade for morning, day, dusk and night.',
  secEffect: 'Picture effects',
  secEffectSub: 'Visibility, blur, scrim and atmosphere',
  grade: 'Colour grade',
  gradeDesc: 'Applies to the wallpaper picture only, never to interface text.',
  gradeNone: 'Original',
  gradeCinema: 'Cinema',
  gradeWarm: 'Warm',
  gradeCool: 'Cool',
  gradeMono: 'Mono',
  transition: 'Switch transition',
  transitionDesc: 'How a new wallpaper enters.',
  transFade: 'Fade',
  transZoom: 'Zoom dissolve',
  transNone: 'None',
  nextWallpaper: 'Next',
  wallOpacity: 'Wallpaper visibility',
  blur: 'Background blur',
  autoScrim: 'Auto scrim from wallpaper brightness',
  autoScrimDesc: 'Samples wallpaper luminance so text stays readable.',
  grain: 'Film grain',
  vignette: 'Vignette',
  glow: 'Ambient glow',
  secAlpha: 'Glass & transparency',
  secAlphaSub: 'Only background tokens change — text and accents stay intact',
  baseAlpha: 'Base canvas veil',
  surfaceAlpha: 'Panel opacity',
  inputAlpha: 'Input opacity',
  menuAlpha: 'Menu opacity',
  glassBlur: 'Frosted glass strength',
  contrastNote: 'Text and accents stay opaque, keeping contrast readable.',
  readable: 'Restore readable',
  secAdvanced: 'Advanced',
  entryLocation: 'Entry location',
  entryLocationDesc: 'Choose where the wallpaper entry appears (at least one stays visible).',
  entryBoth: 'Both',
  entrySidebar: 'Sidebar only',
  entrySettings: 'Settings only',
  exportConfig: 'Export config',
  importConfig: 'Import config',
  configExported: 'Config exported',
  configImported: 'Config imported',
  importFailed: 'Could not read config',
  resetAll: 'Reset everything',
  saveFailedDetail: 'Save failed: changes last only for this session. Check browser storage permission or space.',
  uploadFailed: 'Could not read wallpaper',
  fileTooLarge: 'File is too large',
  unsupportedType: 'Unsupported file type',
  emptyFile: 'The file is empty',
  storageFailed: 'Storage failed',
  invalidUrl: 'Enter a valid http(s) image or video URL',
  loadFailed: 'Could not load',
  imageLimit: 'Images up to 50 MB',
  videoLimit: 'Videos up to 200 MB',
  uploadHint: 'Images: JPG / PNG / WebP / GIF / AVIF (≤50 MB). Video: MP4 / WebM / MOV (≤200 MB, muted loop). Files stay on this device.',
  panelHint: 'Find it under Settings → Dynamic Wallpaper, the sidebar footer, or the plugin detail page. Choose where entries show under Advanced.',
  libraryEmpty: 'No local wallpapers yet — upload an image or video',
  clearLibrary: 'Clear library',
  tabWallpaper: 'Wallpaper',
  tabEffects: 'Effects',
  tabGlass: 'Glass',
  tabAdvanced: 'Advanced',
};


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


function clamp(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}
function num(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function parseColor(value) {
  if (typeof value !== 'string') return null;
  const s = value.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(s);
  if (hex) {
    let d = hex[1];
    if (d.length === 3 || d.length === 4) d = d.split('').map(c => c + c).join('');
    const r = parseInt(d.slice(0, 2), 16);
    const g = parseInt(d.slice(2, 4), 16);
    const b = parseInt(d.slice(4, 6), 16);
    const a = d.length === 8 ? parseInt(d.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  const m = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (m) {
    const parts = m[1].split(/[,\s/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const r = clamp(parseFloat(parts[0]), 0, 255);
    const g = clamp(parseFloat(parts[1]), 0, 255);
    const b = clamp(parseFloat(parts[2]), 0, 255);
    let a = 1;
    if (parts.length >= 4) {
      const raw = parts[3];
      a = raw.endsWith('%') ? clamp(parseFloat(raw) / 100, 0, 1) : clamp(parseFloat(raw), 0, 1);
    }
    return { r, g, b, a };
  }
  return null;
}
function applyAlpha(color, alpha) {
  const c = parseColor(color);
  if (!c) return color;
  const a = Math.round(c.a * clamp(alpha, 0, 1) * 1000) / 1000;
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
}
function opaqueColor(color) {
  const c = parseColor(color);
  if (!c) return color;
  return 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')';
}
function colorLuminance(color) {
  const c = parseColor(color);
  if (!c) return 0.5;
  const f = function (v) { const x = v / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function formatBytes(bytes) {
  const n = num(bytes, 0);
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(1) + ' MB';
}
function fileKind(file) {
  if (!file) return null;
  const type = String(file.type || '').toLowerCase();
  const name = String(file.name || '').toLowerCase();
  const imgExt = /\.(jpe?g|png|webp|gif|avif)$/;
  const vidExt = /\.(mp4|webm|mov|m4v|ogv)$/;
  if (type.startsWith('image/') || imgExt.test(name)) return 'image';
  if (type.startsWith('video/') || vidExt.test(name)) return 'video';
  return null;
}
function isVideoUrl(url) {
  return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(String(url || '')) || /video/i.test(String(url || ''));
}
function normalizeWallpaperUrl(raw) {
  if (typeof raw !== 'string') return { ok: false, reason: 'invalidUrl' };
  const v = raw.trim().slice(0, 2000);
  let u;
  try { u = new URL(v); } catch (err) { return { ok: false, reason: 'invalidUrl' }; }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return { ok: false, reason: 'invalidUrl' };
  return { ok: true, url: u.href, mediaType: isVideoUrl(u.href) ? 'video' : 'image' };
}
function escapeUrl(url) {
  return String(url || '').replace(/["\\()]/g, '');
}
function makeId() {
  return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function sceneMatches(state, scene) {
  return Object.keys(scene.values).every(function (k) { return num(state[k], -1) === scene.values[k]; });
}
function hexA(hex, a) {
  const c = parseColor(hex);
  if (!c) return hex;
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
}
/* Turn an average colour into a vivid ambient accent, returned as "r,g,b" for rgba(var(--dws-accent),a). */
function vividAccent(r, g, b) {
  let rr = clamp(r, 0, 255) / 255, gg = clamp(g, 0, 255) / 255, bb = clamp(b, 0, 255) / 255;
  const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
  let hue = 0, sat = 0;
  const l = (max + min) / 2;
  const d = max - min;
  if (d > 0) {
    sat = d / (1 - Math.abs(2 * l - 1) || 1);
    if (max === rr) hue = ((gg - bb) / d) % 6;
    else if (max === gg) hue = (bb - rr) / d + 2;
    else hue = (rr - gg) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  sat = Math.max(sat, 0.62);
  const ll = clamp(l, 0.42, 0.62);
  const c = (1 - Math.abs(2 * ll - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = ll - c / 2;
  let o = [0, 0, 0];
  if (hue < 60) o = [c, x, 0];
  else if (hue < 120) o = [x, c, 0];
  else if (hue < 180) o = [0, c, x];
  else if (hue < 240) o = [0, x, c];
  else if (hue < 300) o = [x, 0, c];
  else o = [c, 0, x];
  return Math.round((o[0] + m) * 255) + ',' + Math.round((o[1] + m) * 255) + ',' + Math.round((o[2] + m) * 255);
}
function timePhase(date) {
  const h = (date || new Date()).getHours();
  if (h >= 5 && h < 10) return 'morning';
  if (h >= 10 && h < 17) return 'noon';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}
function prefersReducedMotion() {
  return HAS_DOM && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}


function normLibraryItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const id = typeof raw.id === 'string' ? raw.id.slice(0, 80) : '';
  if (!id) return null;
  return {
    id: id,
    name: typeof raw.name === 'string' ? raw.name.slice(0, 120) : '',
    mediaType: raw.mediaType === 'video' ? 'video' : 'image',
    size: num(raw.size, 0),
    mime: typeof raw.mime === 'string' ? raw.mime.slice(0, 120) : '',
    addedAt: num(raw.addedAt, Date.now()),
  };
}
function normSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const library = Array.isArray(src.library) ? src.library.map(normLibraryItem).filter(Boolean) : [];
  const ids = Object.create(null);
  const cleanLibrary = [];
  for (let i = 0; i < library.length; i++) {
    if (!ids[library[i].id]) { ids[library[i].id] = true; cleanLibrary.push(library[i]); }
  }
  const slides = src.slideshow && typeof src.slideshow === 'object' ? src.slideshow : {};
  const mediaId = typeof src.mediaId === 'string' && ids[src.mediaId] ? src.mediaId : '';
  const url = typeof src.url === 'string' ? src.url.slice(0, 2000) : '';
  let source = ['library', 'url', 'scene'].indexOf(src.source) >= 0 ? src.source : DEFAULT_SETTINGS.source;
  if (source === 'library' && !mediaId) source = 'scene';
  if (source === 'url' && !url) source = 'scene';
  const sceneId = LIVE_SCENES.some(function (s) { return s.id === src.sceneId; }) ? src.sceneId : DEFAULT_SETTINGS.sceneId;
  const out = {
    version: 5,
    enabled: src.enabled === undefined ? DEFAULT_SETTINGS.enabled : src.enabled !== false,
    source: source,
    mediaId: mediaId,
    url: url,
    urlMediaType: src.urlMediaType === 'video' || isVideoUrl(url) ? 'video' : 'image',
    sceneId: sceneId,
    wallOpacity: clamp(num(src.wallOpacity, DEFAULT_SETTINGS.wallOpacity), 0, 100),
    blurPx: clamp(num(src.blurPx, DEFAULT_SETTINGS.blurPx), 0, 40),
    scrim: clamp(num(src.scrim, DEFAULT_SETTINGS.scrim), 0, 100),
    autoScrim: src.autoScrim === undefined ? DEFAULT_SETTINGS.autoScrim : src.autoScrim !== false,
    transition: TRANSITIONS.indexOf(src.transition) >= 0 ? src.transition : DEFAULT_SETTINGS.transition,
    grade: Object.prototype.hasOwnProperty.call(GRADES, src.grade) ? src.grade : DEFAULT_SETTINGS.grade,
    grain: clamp(num(src.grain, DEFAULT_SETTINGS.grain), 0, 100),
    vignette: clamp(num(src.vignette, DEFAULT_SETTINGS.vignette), 0, 100),
    glow: clamp(num(src.glow, DEFAULT_SETTINGS.glow), 0, 100),
    parallax: src.parallax === true,
    timeTint: src.timeTint === undefined ? DEFAULT_SETTINGS.timeTint : src.timeTint !== false,
    glassBlur: clamp(num(src.glassBlur, DEFAULT_SETTINGS.glassBlur), 0, 40),
    baseAlpha: clamp(num(src.baseAlpha, DEFAULT_SETTINGS.baseAlpha), 0, 100),
    surfaceAlpha: clamp(num(src.surfaceAlpha, DEFAULT_SETTINGS.surfaceAlpha), 0, 100),
    inputAlpha: clamp(num(src.inputAlpha, DEFAULT_SETTINGS.inputAlpha), 0, 100),
    menuAlpha: clamp(num(src.menuAlpha, DEFAULT_SETTINGS.menuAlpha), 0, 100),
    slideshow: {
      enabled: slides.enabled === true,
      intervalMin: clamp(num(slides.intervalMin, 5), 1, 60),
      shuffle: slides.shuffle === true,
    },
    entryLocation: ['both', 'sidebar', 'settings'].indexOf(src.entryLocation) >= 0 ? src.entryLocation : 'both',
    library: cleanLibrary,
  };
  return out;
}
function migrateV1(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const next = Object.assign({}, DEFAULT_SETTINGS, {
    enabled: raw.enabled !== false,
    wallOpacity: raw.wallOpacity,
    blurPx: raw.blurPx,
    scrim: raw.scrim,
    baseAlpha: raw.baseAlpha,
    surfaceAlpha: raw.surfaceAlpha,
    inputAlpha: raw.inputAlpha,
    menuAlpha: raw.menuAlpha,
  });
  const media = raw.media;
  if (media && media.kind === 'upload' && media.blobId) {
    next.library = [normLibraryItem({ id: media.blobId, name: media.name, mediaType: media.mediaType, size: media.size, mime: media.mime, addedAt: Date.now() })];
    next.mediaId = media.blobId;
    next.source = 'library';
  } else if (media && media.kind === 'url' && media.url) {
    next.source = 'url';
    next.url = media.url;
    next.urlMediaType = media.mediaType === 'video' || isVideoUrl(media.url) ? 'video' : 'image';
  }
  return normSettings(next);
}
function softenLegacy(raw) {
  if (!raw || typeof raw !== 'object') return raw;
  if (num(raw.version, 5) >= 3) return raw;
  const out = Object.assign({}, raw, { version: 5 });
  out.surfaceAlpha = Math.round(clamp(num(raw.surfaceAlpha, 78), 0, 100) * 0.55);
  out.inputAlpha = Math.round(clamp(num(raw.inputAlpha, 88), 0, 100) * 0.5);
  out.menuAlpha = Math.round(clamp(num(raw.menuAlpha, 92), 0, 100) * 0.55);
  return out;
}
function loadSettings() {
  if (!HAS_DOM) return normSettings(DEFAULT_SETTINGS);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return normSettings(softenLegacy(JSON.parse(raw)));
    const legacy = window.localStorage.getItem(LEGACY_KEY);
    if (legacy) return normSettings(softenLegacy(migrateV1(JSON.parse(legacy))));
  } catch (err) {
    /* ignore malformed storage */
  }
  return normSettings(DEFAULT_SETTINGS);
}
function saveSettings(settings) {
  if (!HAS_DOM) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch (err) {
    return false;
  }
}
function createStore(initial) {
  let snap = Object.freeze(initial);
  const listeners = new Set();
  return {
    get: function () { return snap; },
    set: function (next) {
      snap = Object.freeze(next);
      listeners.forEach(function (fn) { try { fn(); } catch (err) {} });
    },
    subscribe: function (fn) { listeners.add(fn); return function () { listeners.delete(fn); }; },
  };
}
function createController(store, opts) {
  const options = opts || {};
  const saveStore = createStore({ ok: true, at: 0 });
  let uploadSeq = 0;
  const markSave = function (ok) { saveStore.set({ ok: ok === true, at: Date.now() }); };
  const commit = function (next) {
    const normalized = normSettings(next);
    store.set(normalized);
    markSave(saveSettings(normalized));
    try { applyPatch(normalized); } catch (err) {
      if (options.warn) options.warn('[dsh-wallpaper-studio] apply failed', err);
    }
    return normalized;
  };
  const putOne = function (file) {
    const mediaType = fileKind(file);
    if (!mediaType) return Promise.resolve({ ok: false, reason: 'unsupportedType' });
    const size = num(file.size, 0);
    if (size <= 0) return Promise.resolve({ ok: false, reason: 'emptyFile' });
    if (size > (mediaType === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES)) return Promise.resolve({ ok: false, reason: 'fileTooLarge' });
    const item = normLibraryItem({ id: makeId(), name: file.name || '', mediaType: mediaType, size: size, mime: String(file.type || ''), addedAt: Date.now() });
    return idbPut(item.id, file).then(function () {
      const cur = store.get();
      commit(Object.assign({}, cur, { library: [item].concat(cur.library), mediaId: item.id, source: 'library', enabled: true }));
      return { ok: true, id: item.id };
    }).catch(function (err) {
      if (options.warn) options.warn('[dsh-wallpaper-studio] storing wallpaper failed', err);
      return { ok: false, reason: 'storageFailed' };
    });
  };
  return {
    getSnapshot: store.get,
    subscribe: store.subscribe,
    saveState: { getSnapshot: saveStore.get, subscribe: saveStore.subscribe },
    save: function () { const ok = saveSettings(store.get()); markSave(ok); return ok; },
    patch: function (patch) { return commit(Object.assign({}, store.get(), patch)); },
    addUrl: function (raw) {
      const parsed = normalizeWallpaperUrl(raw);
      if (!parsed.ok) return parsed;
      this.patch({ source: 'url', url: parsed.url, urlMediaType: parsed.mediaType, enabled: true });
      return { ok: true };
    },
    selectScene: function (id) {
      if (!LIVE_SCENES.some(function (s) { return s.id === id; })) return store.get();
      return commit(Object.assign({}, store.get(), { source: 'scene', sceneId: id, enabled: true }));
    },
    upload: function (file) {
      if (!file) return Promise.resolve({ ok: false, reason: 'emptyFile' });
      const token = ++uploadSeq;
      return putOne(file).then(function (res) {
        if (token !== uploadSeq && res && res.ok) { idbDelete(res.id); return { ok: false, reason: 'superseded' }; }
        return res;
      });
    },
    uploadMany: function (files) {
      const list = Array.prototype.slice.call(files || [], 0, MAX_UPLOAD_FILES);
      if (!list.length) return Promise.resolve({ ok: false, reason: 'emptyFile' });
      const results = [];
      const token = ++uploadSeq;
      const step = function (i) {
        if (i >= list.length || token !== uploadSeq) return Promise.resolve();
        return putOne(list[i]).then(function (res) {
          results.push(res);
          return step(i + 1);
        });
      };
      return step(0).then(function () {
        const bad = results.filter(function (r) { return r && r.ok === false; });
        return bad.length ? { ok: false, reason: bad[0].reason, failed: bad.length, total: list.length } : { ok: true, total: list.length };
      });
    },
    selectMedia: function (id) {
      const cur = store.get();
      if (!cur.library.some(function (x) { return x.id === id; })) return cur;
      return commit(Object.assign({}, cur, { mediaId: id, source: 'library', enabled: true }));
    },
    removeMedia: function (id) {
      const cur = store.get();
      const rest = cur.library.filter(function (x) { return x.id !== id; });
      revokeOne(id);
      idbDelete(id);
      /* Deleting the active wallpaper falls back to the built-in live scene. */
  const nextMediaId = cur.mediaId === id ? '' : cur.mediaId;
      const nextSource = cur.source === 'library' && !nextMediaId ? 'scene' : cur.source;
      return commit(Object.assign({}, cur, { library: rest, mediaId: nextMediaId, source: nextSource }));
    },
    clearLibrary: function () {
      const cur = store.get();
      cur.library.forEach(function (x) { revokeOne(x.id); idbDelete(x.id); });
      return commit(Object.assign({}, cur, { library: [], mediaId: '', source: cur.source === 'library' ? 'scene' : cur.source }));
    },
    reset: function () {
      const cur = store.get();
      return commit(Object.assign({}, DEFAULT_SETTINGS, {
        library: cur.library,
        mediaId: cur.mediaId,
        source: cur.source,
        url: cur.url,
        urlMediaType: cur.urlMediaType,
        sceneId: cur.sceneId,
      }));
    },
    readable: function () { return commit(Object.assign({}, store.get(), READABLE_VALUES)); },
    nextWallpaper: function () {
      const cur = store.get();
      if (cur.library.length < 2) return cur;
      const idx = cur.library.findIndex(function (x) { return x.id === cur.mediaId; });
      let nextIdx = (idx + 1) % cur.library.length;
      if (cur.slideshow.shuffle) {
        const r = Math.floor(Math.random() * (cur.library.length - 1));
        nextIdx = r >= idx ? r + 1 : r;
      }
      return commit(Object.assign({}, cur, { mediaId: cur.library[nextIdx].id, source: 'library', enabled: true }));
    },
  };
}


let dbPromise = null;
function openDb() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise(function (resolve, reject) {
    if (!HAS_DOM || typeof indexedDB === 'undefined') { reject(new Error('no indexedDB')); return; }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = function () {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = function () { resolve(req.result); };
    req.onerror = function () { reject(req.error || new Error('idb open failed')); };
  }).catch(function (err) { dbPromise = null; throw err; });
  return dbPromise;
}
function idbGet(key) {
  return openDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(DB_STORE, 'readonly');
      const req = tx.objectStore(DB_STORE).get(key);
      req.onsuccess = function () { resolve(req.result || null); };
      req.onerror = function () { reject(req.error); };
    });
  });
}
function idbPut(key, value) {
  return openDb().then(function (db) {
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(value, key);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { reject(tx.error); };
    });
  });
}
function idbDelete(key) {
  if (!key) return Promise.resolve();
  return openDb().then(function (db) {
    return new Promise(function (resolve) {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).delete(key);
      tx.oncomplete = function () { resolve(); };
      tx.onerror = function () { resolve(); };
    });
  }).catch(function () {});
}


/* Namespaced stylesheet: wallpaper layer + studio design system. */
const SHEET = `/* Namespaced stylesheet: wallpaper layer + studio design system. */
#dws-bg{position:fixed;inset:-48px;z-index:0;pointer-events:none;overflow:hidden;background-color:var(--dws-base-color,transparent);}
#dws-bg .dws-stage{position:absolute;inset:0;opacity:var(--dws-wall-opacity,1);transform:translate3d(var(--dws-px,0px),var(--dws-py,0px),0);transition:transform .5s var(--dws-ease,cubic-bezier(.22,.61,.36,1)),opacity .35s ease;will-change:transform;}
#dws-bg .dws-media{position:absolute;inset:0;background-position:center;background-repeat:no-repeat;background-size:cover;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);opacity:0;transition:opacity .8s cubic-bezier(.22,.61,.36,1);}
#dws-bg .dws-media.is-in{opacity:1;}
#dws-bg[data-transition="zoom"] .dws-media{transform:scale(1.06);transition:opacity .8s cubic-bezier(.22,.61,.36,1),transform 1.1s cubic-bezier(.22,.61,.36,1);}
#dws-bg[data-transition="zoom"] .dws-media.is-in{transform:scale(1);}
#dws-bg[data-transition="none"] .dws-media{transition:none;}
#dws-bg .dws-live,#dws-bg video.dws-video{display:none;}
#dws-bg[data-kind="scene"] canvas.dws-live{display:block;position:absolute;inset:0;width:100%;height:100%;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);}
#dws-bg[data-kind="video"] video.dws-video{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(var(--dws-blur,0px)) var(--dws-grade,none);}
#dws-bg .dws-tint{position:absolute;inset:0;background:var(--dws-tint,transparent);mix-blend-mode:soft-light;}
#dws-bg .dws-glow{position:absolute;inset:0;opacity:var(--dws-glow,0);mix-blend-mode:screen;background:radial-gradient(58% 52% at 16% 12%,rgba(var(--dws-accent,120,150,255),.55),transparent 72%),radial-gradient(46% 46% at 86% 82%,rgba(var(--dws-accent,120,150,255),.38),transparent 70%);transition:opacity .4s ease;}
#dws-bg .dws-scrim{position:absolute;inset:0;background:rgba(255,255,255,var(--dws-scrim,0));}
body[data-ds-dark-theme] #dws-bg .dws-scrim{background:rgba(6,8,14,var(--dws-scrim,0));}
#dws-bg .dws-vignette{position:absolute;inset:0;opacity:var(--dws-vignette,0);background:radial-gradient(ellipse at center,transparent 42%,rgba(0,0,0,.62) 100%);}
#dws-bg .dws-grain{position:absolute;inset:0;opacity:var(--dws-grain,0);mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>");background-size:140px 140px;}

/* Background cutout: only geometry, never token !important. */
html[data-dws-active]{background:transparent!important;}
html[data-dws-active] body{background-color:transparent!important;}
html[data-dws-active] #root{position:relative;z-index:0;background-color:transparent!important;}
html[data-dws-active] [class*="_frame"],html[data-dws-active] [class*="_centerCol"]{background:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]{background:transparent!important;}
html[data-dws-active][data-windows-titlebar] [class*="_frame"]::before{background:transparent!important;}
/* Optional interface frost: only active when glassBlur > 0. */
html[data-dws-glass] [class*="_frame"]{-webkit-backdrop-filter:blur(var(--dws-glass-blur,0px)) saturate(1.18);backdrop-filter:blur(var(--dws-glass-blur,0px)) saturate(1.18);}
html[data-dws-glass] .dws-card{-webkit-backdrop-filter:blur(calc(var(--dws-glass-blur,0px) * .6)) saturate(1.1);backdrop-filter:blur(calc(var(--dws-glass-blur,0px) * .6)) saturate(1.1);}

/* Design system — text always uses label tokens. */
.dws-root,.dws-page{
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text",Inter,"Helvetica Neue",Arial,"Microsoft YaHei",sans-serif;
  -webkit-font-smoothing:antialiased;
  color:var(--dsw-alias-label-primary);
  --dws-ease:cubic-bezier(.22,.61,.36,1);
  --dws-radius:20px;
}
.dws-page{width:100%;height:100%;max-height:100%;box-sizing:border-box;padding:22px 26px 64px;max-width:1040px;margin:0 auto;align-self:stretch;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--dsw-alias-scrollbar-bg-l2,var(--dsw-alias-border-l2)) transparent;}
.dws-page::-webkit-scrollbar{width:10px;height:10px;}
.dws-page::-webkit-scrollbar-track{background:transparent;}
.dws-page::-webkit-scrollbar-thumb{background:var(--dsw-alias-scrollbar-bg-l2,var(--dsw-alias-border-l2));border-radius:999px;border:3px solid transparent;background-clip:padding-box;}
.dws-settingsPage{padding:4px 2px 28px;width:100%;box-sizing:border-box;}
.dws-stack{display:flex;flex-direction:column;gap:16px;width:100%;}

.dws-card{border-radius:var(--dws-radius);border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);overflow:hidden;container-type:inline-size;container-name:dws-card;box-shadow:0 1px 2px rgba(0,0,0,.04),0 8px 24px -18px rgba(0,0,0,.25);}
.dws-cardHead{display:flex;align-items:center;gap:12px;padding:16px 20px 10px;}
.dws-cardMark{display:grid;place-items:center;width:40px;height:40px;flex:0 0 auto;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);}
.dws-cardTitles{display:flex;flex-direction:column;gap:2px;min-width:0;}
.dws-cardTitle{font-size:15px;line-height:21px;font-weight:600;letter-spacing:-.01em;color:var(--dsw-alias-label-primary);}
.dws-cardSub{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-cardHead__right{margin-left:auto;display:flex;align-items:center;gap:10px;}
.dws-cardBody{padding:4px 20px 20px;display:flex;flex-direction:column;gap:14px;}

/* Hero */
.dws-hero{display:grid;grid-template-columns:minmax(200px,1.05fr) minmax(220px,1fr);gap:20px;align-items:center;}
@container dws-card (max-width:620px){.dws-hero{grid-template-columns:1fr;}}
.dws-hero__preview{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);display:grid;place-items:center;box-shadow:0 10px 30px -18px rgba(0,0,0,.45);}
.dws-hero__media,.dws-hero__live{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.dws-hero__empty{font-size:12px;color:var(--dsw-alias-label-secondary);}
.dws-hero__badge{position:absolute;left:10px;bottom:10px;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:600;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border:1px solid var(--dsw-alias-border-l1);max-width:72%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-hero__kind{position:absolute;right:10px;top:10px;padding:3px 8px;border-radius:999px;font-size:10px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);}
.dws-hero__side{display:flex;flex-direction:column;gap:12px;min-width:0;}
.dws-hero__name{font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-hero__meta{font-size:12px;color:var(--dsw-alias-label-secondary);}

/* Switch */
.dws-switch{position:relative;width:51px;height:31px;flex:0 0 auto;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);cursor:pointer;transition:background .2s var(--dws-ease);padding:0;}
.dws-switch.is-on{background:var(--dsw-alias-brand-primary);border-color:transparent;}
.dws-switch__knob{position:absolute;top:2px;left:2px;width:25px;height:25px;border-radius:50%;background:var(--dws-solid-dsw-alias-bg-layer-1,var(--dsw-alias-bg-layer-1));box-shadow:0 2px 6px rgba(0,0,0,.18);transition:transform .2s var(--dws-ease),background .2s ease;}
.dws-switch.is-on .dws-switch__knob{transform:translateX(20px);background:var(--dsw-alias-label-primary-foreground);}

/* Buttons */
.dws-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;transition:opacity .16s var(--dws-ease),transform .16s var(--dws-ease),background .16s ease;}
.dws-btn:hover{opacity:.86;}
.dws-btn:active{transform:scale(.97);}
.dws-btn[disabled]{opacity:.42;cursor:default;transform:none;}
.dws-btn--primary{background:var(--dsw-alias-brand-primary);border-color:transparent;color:var(--dsw-alias-label-primary-foreground);}
.dws-btn--ghost{background:transparent;border-color:transparent;color:var(--dsw-alias-brand-primary);}
.dws-btn--danger{color:var(--dsw-alias-state-error-primary);}
.dws-btn--sm{min-height:28px;padding:0 11px;font-size:12px;}
.dws-input{flex:1;min-width:0;min-height:34px;padding:0 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:13px;font-family:inherit;outline:none;box-sizing:border-box;}
.dws-input::placeholder{color:var(--dsw-alias-label-secondary);}
.dws-input:focus{border-color:var(--dsw-alias-brand-primary);}
.dws-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.dws-row__label{font-size:13px;color:var(--dsw-alias-label-primary);}
.dws-note{font-size:12px;line-height:17px;color:var(--dsw-alias-label-secondary);}
.dws-note--warn{color:var(--dsw-alias-state-error-primary);}
.dws-banner{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-banner>span{flex:1;}
.dws-field{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;}
.dws-field__text{display:flex;flex-direction:column;gap:2px;min-width:160px;flex:1;}
.dws-field__label{font-size:13px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary);}

/* ProgressField */
.dws-prog{display:flex;flex-direction:column;gap:7px;min-width:0;padding:9px 0;}
.dws-prog+.dws-prog{border-top:.5px solid var(--dsw-alias-border-l1);}
.dws-prog__top{display:flex;align-items:center;gap:10px;min-width:0;}
.dws-prog__label{font-size:13px;line-height:18px;font-weight:500;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-prog__box{margin-left:auto;display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;height:30px;padding:0 9px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-prog__box:focus-within{border-color:var(--dsw-alias-brand-primary);}
.dws-prog__input{width:42px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;text-align:right;outline:none;-webkit-appearance:none;appearance:textfield;font-family:inherit;}
.dws-prog__input::-webkit-outer-spin-button,.dws-prog__input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}
.dws-prog__unit{font-size:11px;color:var(--dsw-alias-label-secondary);}
.dws-prog__track{position:relative;height:6px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);cursor:pointer;touch-action:none;}
.dws-prog__fill{position:absolute;left:0;top:0;bottom:0;border-radius:999px;background:var(--dsw-alias-brand-primary);transition:width .08s linear;}
.dws-prog__thumb{position:absolute;top:50%;width:16px;height:16px;margin-left:-8px;transform:translateY(-50%);border-radius:50%;background:var(--dsw-alias-bg-layer-1);border:2px solid var(--dsw-alias-brand-primary);box-shadow:0 1px 4px rgba(0,0,0,.16);pointer-events:none;transition:left .08s linear;}
.dws-prog__foot{display:flex;align-items:center;gap:6px;font-size:10px;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);}
.dws-prog__foot>span:last-child{margin-left:auto;}
.dws-prog__reset{border:0;background:transparent;padding:0 4px;font:inherit;color:var(--dsw-alias-label-secondary);cursor:pointer;border-radius:4px;}
.dws-prog__reset:hover{color:var(--dsw-alias-label-primary);}
.dws-progGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0 24px;}

/* Segmented, tabs, chips */
.dws-segment{display:inline-flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:var(--dsw-alias-bg-layer-3);border:1px solid var(--dsw-alias-border-l1);}
.dws-segment__item{min-height:28px;padding:0 13px;border:0;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;}
.dws-segment__item.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgba(0,0,0,.08);}
.dws-tabs{display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:14px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);max-width:100%;overflow-x:auto;scrollbar-width:none;}
.dws-tabs::-webkit-scrollbar{display:none;}
.dws-tab{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 15px;border:0;border-radius:10px;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;white-space:nowrap;transition:background .16s var(--dws-ease),color .16s var(--dws-ease);}
.dws-tab:hover{color:var(--dsw-alias-label-primary);}
.dws-tab.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.06),0 0 0 .5px var(--dsw-alias-border-l2);}
.dws-tabsWrap{display:flex;align-items:center;gap:10px;flex-wrap:wrap;}
.dws-scenes{display:flex;gap:8px;flex-wrap:wrap;}
.dws-scene{padding:6px 13px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:500;cursor:pointer;font-family:inherit;transition:border-color .16s ease,color .16s ease;}
.dws-scene.is-active{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-brand-primary);}

/* Live scene tiles */
.dws-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;}
.dws-tile{position:relative;display:flex;flex-direction:column;gap:0;padding:0;border-radius:14px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);cursor:pointer;font-family:inherit;text-align:left;transition:transform .16s var(--dws-ease),border-color .16s ease;}
.dws-tile:hover{transform:translateY(-1px);}
.dws-tile.is-active{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary);}
.dws-tile__swatch{display:block;width:100%;aspect-ratio:16/9;}
.dws-tile__name{padding:8px 10px;font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary);}

/* Dropzone */
.dws-drop{display:flex;align-items:center;justify-content:center;gap:10px;min-height:64px;padding:10px 14px;border-radius:14px;border:1px dashed var(--dsw-alias-border-l3,var(--dsw-alias-border-l2));background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:12px;text-align:center;transition:border-color .16s ease,background .16s ease;}
.dws-drop.is-over{border-color:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary);}

/* Library grid */
.dws-lib{display:grid;grid-template-columns:repeat(auto-fill,minmax(126px,1fr));gap:10px;}
.dws-lib__item{position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);}
.dws-lib__item.is-active{border:2px solid var(--dsw-alias-brand-primary);}
.dws-lib__thumb{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border:0;padding:0;background:var(--dsw-alias-bg-layer-3);cursor:pointer;}
.dws-lib__meta{display:flex;align-items:center;gap:4px;padding:5px 7px;}
.dws-lib__name{flex:1;min-width:0;font-size:11px;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.dws-lib__del{width:22px;height:22px;flex:0 0 auto;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-state-error-primary);cursor:pointer;font-size:13px;line-height:20px;}
.dws-lib__tag{position:absolute;left:6px;top:6px;padding:2px 6px;border-radius:999px;font-size:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);}

:is(.dws-btn,.dws-switch,.dws-input,.dws-prog__track,.dws-segment__item,.dws-scene,.dws-tab,.dws-tile,.dws-lib__thumb,.dws-lib__del):focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
@media (prefers-reduced-motion:reduce){.dws-btn,.dws-switch,.dws-switch__knob,.dws-tab,.dws-tile{transition:none;}}
`;

/* Contrast-safe transparency engine built on ctx.theme.overrideTokens. */
let basePalette = null;
let themeDisposer = null;
let lastOverrideSig = '';
let fgObserver = null;
let fgTimer = 0;
const fgPatched = [];

function captureBasePalette() {
  if (!HAS_DOM || !document.body) return { light: {}, dark: {} };
  const body = document.body;
  const hadDark = body.hasAttribute('data-ds-dark-theme');
  const readAll = function () {
    const cs = window.getComputedStyle(body);
    const out = {};
    for (let i = 0; i < ALPHA_TOKEN_NAMES.length; i++) {
      const name = ALPHA_TOKEN_NAMES[i];
      out[name] = cs.getPropertyValue(name).trim();
    }
    return out;
  };
  /* Synchronous attribute toggle: no paint occurs between reads, so no flash. */
  body.removeAttribute('data-ds-dark-theme');
  const light = readAll();
  body.setAttribute('data-ds-dark-theme', '');
  const dark = readAll();
  if (hadDark) body.setAttribute('data-ds-dark-theme', '');
  else body.removeAttribute('data-ds-dark-theme');
  return { light: light, dark: dark };
}

function buildOverrideTokens(settings) {
  const palette = basePalette || (basePalette = captureBasePalette());
  const groups = {
    base: clamp(settings.baseAlpha, 0, 100) / 100,
    surface: clamp(settings.surfaceAlpha, 0, 100) / 100,
    input: clamp(settings.inputAlpha, 0, 100) / 100,
    menu: clamp(settings.menuAlpha, 0, 100) / 100,
  };
  const tokens = {};
  for (let i = 0; i < ALPHA_TOKEN_NAMES.length; i++) {
    const name = ALPHA_TOKEN_NAMES[i];
    const group = ALPHA_TOKENS[name];
    const light = palette.light[name];
    const dark = palette.dark[name];
    /* Tokens absent from the host theme (e.g. legacy fill-l1/l2) are left alone. */
    if (!light && !dark) continue;
    const l = light || dark, d = dark || light;
    const solidKey = '--dws-solid-' + name.slice(2);
    tokens[solidKey] = { light: opaqueColor(l), dark: opaqueColor(d) };
    tokens[name] = {
      light: applyAlpha(l, groups[group]),
      dark: applyAlpha(d, groups[group]),
    };
  }
  return tokens;
}

function paletteReady(p) {
  if (!p) return false;
  return !!(p.light['--dsw-alias-bg-base'] && p.dark['--dsw-alias-bg-base']);
}
function refreshThemeLayer(settings, themeService) {
  disposeThemeLayer();
  basePalette = null;
  applyThemeLayer(settings, themeService);
}
let themeBusy = false;
let themeRetry = 0;
let themeArgs = null;
function applyThemeLayer(settings, themeService) {
  if (!HAS_DOM) return;
  themeArgs = [settings, themeService];
  if (!basePalette || !paletteReady(basePalette)) {
    if (themeDisposer) { try { themeDisposer(); } catch (err) {} themeDisposer = null; lastOverrideSig = ''; }
    basePalette = captureBasePalette();
  }
  if (!paletteReady(basePalette)) {
    /* Host tokens may not be painted yet at first apply; retry shortly. */
    if (!themeRetry) themeRetry = setTimeout(function () { themeRetry = 0; if (themeArgs) applyThemeLayer(themeArgs[0], themeArgs[1]); }, 300);
    return;
  }
  if (themeService && typeof themeService.overrideTokens === 'function') {
    const sig = [settings.baseAlpha, settings.surfaceAlpha, settings.inputAlpha, settings.menuAlpha].join(':');
    if (sig === lastOverrideSig && themeDisposer) return;
    if (themeDisposer) { try { themeDisposer(); } catch (err) {} themeDisposer = null; }
    themeBusy = true;
    try { themeDisposer = themeService.overrideTokens(PLUGIN_ID, buildOverrideTokens(settings)); }
    finally { themeBusy = false; }
    lastOverrideSig = sig;
  } else {
    /* Fallback for hosts without the theme service: minimal scoped style, no !important. */
    let el = document.getElementById('dws-fallback-tokens');
    if (!el) {
      el = document.createElement('style');
      el.id = 'dws-fallback-tokens';
      el.dataset.plugin = PLUGIN_ID;
      document.head.append(el);
    }
    const t = buildOverrideTokens(settings);
    const light = [];
    const dark = [];
    Object.keys(t).forEach(function (k) {
      light.push(k + ':' + t[k].light);
      dark.push(k + ':' + t[k].dark);
    });
    el.textContent = 'body{' + light.join(';') + '}body[data-ds-dark-theme]{' + dark.join(';') + '}';
  }
}

/* Narrow foreground guard: only foreground properties referencing our overridden
 * background tokens are redirected to opaque counterparts. Original values are
 * recorded and restored exactly on teardown. */
function foregroundOpaqueValue(value) {
  if (typeof value !== 'string' || value.indexOf('var(') === -1) return value;
  return value.replace(FG_TOKEN_REF, function (m, name) {
    return Object.prototype.hasOwnProperty.call(ALPHA_TOKENS, name)
      ? 'var(--dws-solid-' + name.slice(2)
      : m;
  });
}
function patchForegroundStyle(style, owner) {
  if (!style) return;
  for (let i = 0; i < FG_PROPS.length; i++) {
    const prop = FG_PROPS[i];
    const value = style.getPropertyValue(prop);
    if (!value) continue;
    const next = foregroundOpaqueValue(value);
    if (next === value) continue;
    fgPatched.push({ style: style, prop: prop, value: value, priority: style.getPropertyPriority(prop), owner: owner });
    try { style.setProperty(prop, next, style.getPropertyPriority(prop)); } catch (err) {}
  }
}
function patchForegroundRules(list) {
  if (!list) return;
  for (let i = 0; i < list.length; i++) {
    const rule = list[i];
    if (rule.style) patchForegroundStyle(rule.style, null);
    if (rule.cssRules && rule.cssRules.length) patchForegroundRules(rule.cssRules);
  }
}
function scanForeground() {
  if (!HAS_DOM) return;
  const sheets = [];
  for (let i = 0; i < document.styleSheets.length; i++) sheets.push(document.styleSheets[i]);
  if (document.adoptedStyleSheets) {
    for (let i = 0; i < document.adoptedStyleSheets.length; i++) sheets.push(document.adoptedStyleSheets[i]);
  }
  for (let i = 0; i < sheets.length; i++) {
    const sheet = sheets[i];
    const node = sheet.ownerNode;
    if (node && node.dataset && node.dataset.plugin === PLUGIN_ID) continue;
    try { patchForegroundRules(sheet.cssRules); } catch (err) {}
  }
  const styled = document.body.querySelectorAll('[style]');
  for (let i = 0; i < styled.length; i++) patchForegroundStyle(styled[i].style, styled[i]);
}
function scheduleForegroundScan() {
  if (!HAS_DOM || fgTimer) return;
  fgTimer = setTimeout(function () { fgTimer = 0; scanForeground(); }, 80);
}
function startForegroundCompat() {
  if (!HAS_DOM) return;
  scanForeground();
  if (!fgObserver && typeof MutationObserver !== 'undefined' && document.head) {
    fgObserver = new MutationObserver(scheduleForegroundScan);
    fgObserver.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
}
function restoreForegroundTokens() {
  for (let i = fgPatched.length - 1; i >= 0; i--) {
    const e = fgPatched[i];
    try { e.style.setProperty(e.prop, e.value, e.priority); } catch (err) {}
  }
  fgPatched.length = 0;
}
function stopForegroundCompat() {
  if (fgObserver) { fgObserver.disconnect(); fgObserver = null; }
  if (fgTimer) { clearTimeout(fgTimer); fgTimer = 0; }
  restoreForegroundTokens();
}
function disposeThemeLayer() {
  if (themeRetry) { clearTimeout(themeRetry); themeRetry = 0; }
  themeArgs = null;
  if (themeDisposer) { try { themeDisposer(); } catch (err) {} themeDisposer = null; }
  lastOverrideSig = '';
  const fallback = HAS_DOM && document.getElementById('dws-fallback-tokens');
  if (fallback) fallback.remove();
}


/* Wallpaper layer: media, live scenes, slideshow, time-of-day, scrim, effects. */
let layerEl = null;
let stageEl = null;
let videoEl = null;
let liveCanvas = null;
let liveCtx = null;
let liveRaf = 0;
let liveScene = '';
let liveT0 = 0;
let mediaEls = [];
let parallaxHandler = null;
let visibilityHandler = null;
let mediaSeq = 0;
let slideTimer = 0;
let tintTimer = 0;
const mediaCache = Object.create(null);
let baseColor = '#151517';
let controllerRef = null;
let mountTimers = [];

function ensureBaseStyle() {
  if (!HAS_DOM) return;
  let el = document.getElementById(STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = STYLE_ID;
    el.dataset.plugin = PLUGIN_ID;
    document.head.append(el);
  }
  if (el.textContent !== SHEET) el.textContent = SHEET;
}
function purgeLayers(keep) {
  const nodes = document.querySelectorAll('#' + LAYER_ID);
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i] !== keep) { try { nodes[i].remove(); } catch (err) {} }
  }
}
function ensureLayer() {
  if (!HAS_DOM) return null;
  purgeLayers(layerEl);
  if (layerEl && layerEl.isConnected) return layerEl;
  const el = document.createElement('div');
  el.id = LAYER_ID;
  el.dataset.plugin = PLUGIN_ID;
  el.setAttribute('aria-hidden', 'true');
  stageEl = document.createElement('div');
  stageEl.className = 'dws-stage';
  videoEl = document.createElement('video');
  videoEl.className = 'dws-video';
  videoEl.muted = true; videoEl.loop = true; videoEl.autoplay = true; videoEl.playsInline = true;
  videoEl.setAttribute('playsinline', ''); videoEl.setAttribute('muted', ''); videoEl.setAttribute('aria-hidden', 'true');
  liveCanvas = createLiveCanvas();
  liveCtx = null;
  const tint = document.createElement('div'); tint.className = 'dws-tint';
  const glow = document.createElement('div'); glow.className = 'dws-glow';
  const scrim = document.createElement('div'); scrim.className = 'dws-scrim';
  const vignette = document.createElement('div'); vignette.className = 'dws-vignette';
  const grain = document.createElement('div'); grain.className = 'dws-grain';
  stageEl.append(videoEl, liveCanvas, tint, glow);
  el.append(stageEl, scrim, vignette, grain);
  document.body.insertBefore(el, document.body.firstChild);
  layerEl = el;
  mediaEls = [];
  return el;
}
function mountLayerToRoot() {
  /* Keep the layer as the first child of <body>, behind #root. React owns #root
   * children and clears unknown nodes on boot/hydration, which would delete a
   * layer mounted there. */
  if (!layerEl || !document.body) return;
  if (!layerEl.isConnected) { document.body.insertBefore(layerEl, document.body.firstChild); return; }
  if (layerEl.parentElement !== document.body || document.body.firstChild !== layerEl) {
    document.body.insertBefore(layerEl, document.body.firstChild);
  }
}
function scheduleLayerMount() {
  for (let i = 0; i < mountTimers.length; i++) clearTimeout(mountTimers[i]);
  mountTimers = [0, 120, 400, 1000, 2500].map(function (ms) { return setTimeout(mountLayerToRoot, ms); });
}
function revokeOne(key) {
  const url = mediaCache[key];
  if (url) { try { URL.revokeObjectURL(url); } catch (err) {} delete mediaCache[key]; }
}
function revokeAll() {
  Object.keys(mediaCache).forEach(revokeOne);
}
function mediaUrlFor(item, settings) {
  if (!item) return Promise.resolve(null);
  if (mediaCache[item.id]) return Promise.resolve(mediaCache[item.id]);
  return idbGet(item.id).then(function (blob) {
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    mediaCache[item.id] = url;
    return url;
  }).catch(function () { return null; });
}
function stopVideo() {
  if (videoEl) {
    try { videoEl.pause(); videoEl.removeAttribute('src'); videoEl.load(); } catch (err) {}
  }
}
function clearMediaEls() {
  for (let i = 0; i < mediaEls.length; i++) { try { mediaEls[i].remove(); } catch (err) {} }
  mediaEls = [];
}
function ensureVisibilityHandler() {
  if (visibilityHandler || !HAS_DOM) return;
  visibilityHandler = function () {
    if (videoEl) {
      if (document.hidden || prefersReducedMotion()) videoEl.pause();
      else if (videoEl.getAttribute('src')) { const p = videoEl.play(); if (p && p.catch) p.catch(function () {}); }
    }
    if (document.hidden) stopLiveLoop();
    else if (liveScene && layerEl && layerEl.getAttribute('data-kind') === 'scene') startLiveLoop();
  };
  document.addEventListener('visibilitychange', visibilityHandler);
}
function ensureParallax() {
  if (parallaxHandler || !HAS_DOM) return;
  parallaxHandler = function (e) {
    if (!layerEl || !layerEl.hasAttribute('data-parallax') || prefersReducedMotion()) return;
    const x = clamp((num(e.clientX, 0) / (window.innerWidth || 1)) * 2 - 1, -1, 1);
    const y = clamp((num(e.clientY, 0) / (window.innerHeight || 1)) * 2 - 1, -1, 1);
    layerEl.style.setProperty('--dws-px', (-x * 14).toFixed(1) + 'px');
    layerEl.style.setProperty('--dws-py', (-y * 10).toFixed(1) + 'px');
  };
  window.addEventListener('pointermove', parallaxHandler, { passive: true });
}
function applyFit(settings) {
  if (!layerEl) return;
  if (settings.parallax) { layerEl.setAttribute('data-parallax', ''); ensureParallax(); }
  else { layerEl.removeAttribute('data-parallax'); layerEl.style.setProperty('--dws-px', '0px'); layerEl.style.setProperty('--dws-py', '0px'); }
  layerEl.setAttribute('data-transition', TRANSITIONS.indexOf(settings.transition) >= 0 ? settings.transition : 'fade');
}
function sampleImage(url) {
  if (!url || typeof Image === 'undefined') return Promise.resolve(null);
  return new Promise(function (resolve) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = function () {
      try {
        const c = document.createElement('canvas');
        c.width = 24; c.height = 14;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0, 24, 14);
        const d = g.getImageData(0, 0, 24, 14).data;
        let sum = 0, r = 0, gg = 0, b = 0;
        for (let i = 0; i < d.length; i += 4) {
          sum += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 255;
          r += d[i]; gg += d[i + 1]; b += d[i + 2];
        }
        const n = d.length / 4;
        resolve({ luminance: sum / n, accent: vividAccent(r / n, gg / n, b / n) });
      } catch (err) { resolve(null); }
    };
    img.onerror = function () { resolve(null); };
    img.src = url;
  });
}
function applyWallpaperVars(settings, sample) {
  if (!HAS_DOM || !document.body) return;
  const body = document.body;
  const dark = body.hasAttribute('data-ds-dark-theme');
  let scrim = clamp(settings.scrim, 0, 100) / 100;
  const luminance = sample ? sample.luminance : null;
  if (settings.autoScrim) {
    const floor = dark ? 0.14 : 0.18;
    if (luminance === null || luminance === undefined) scrim = Math.max(scrim, floor);
    else if (dark && luminance > 0.55) scrim = Math.max(scrim, Math.min(0.55, floor + (luminance - 0.55) * 0.9));
    else if (!dark && luminance < 0.45) scrim = Math.max(scrim, Math.min(0.5, floor + (0.45 - luminance) * 0.8));
  }
  body.style.setProperty('--dws-wall-opacity', String(clamp(settings.wallOpacity, 0, 100) / 100));
  body.style.setProperty('--dws-blur', clamp(settings.blurPx, 0, 40) + 'px');
  body.style.setProperty('--dws-scrim', String(Math.round(scrim * 1000) / 1000));
  body.style.setProperty('--dws-base-color', dark ? '#0b0d12' : '#ffffff');
  body.style.setProperty('--dws-glow', String(clamp(settings.glow, 0, 100) / 100));
  body.style.setProperty('--dws-vignette', String(clamp(settings.vignette, 0, 100) / 100));
  body.style.setProperty('--dws-grain', String(clamp(settings.grain, 0, 100) / 100 * 0.35));
  body.style.setProperty('--dws-accent', sample && sample.accent ? sample.accent : '120,150,255');
  body.style.setProperty('--dws-tint', settings.timeTint ? (TINTS[timePhase()] || 'transparent') : 'transparent');
  body.style.setProperty('--dws-glass-blur', clamp(settings.glassBlur, 0, 40) + 'px');
  body.style.setProperty('--dws-grade', GRADES[settings.grade] || 'none');
  if (settings.glassBlur > 0) document.documentElement.setAttribute('data-dws-glass', '');
  else document.documentElement.removeAttribute('data-dws-glass');
  baseColor = dark ? '#0b0d12' : '#ffffff';
}

/* ---------- Live scenes: WebGL fragment shaders (30fps, DPR capped) with Canvas 2D fallback ---------- */
const LIVE_ACCENTS = { aurora: '60,200,170', silk: '220,120,180', dune: '240,150,90', tide: '50,170,230', nebula: '150,110,255', ember: '240,120,50' };
const SHADER_VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const SHADER_COMMON = [
  'precision mediump float;',
  'uniform vec2 R;uniform float T;',
  'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
  'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
  'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return v;}',
  ''
].join('\n');
const SHADER_SCENES = {
  aurora: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.12;',
    'vec3 c=mix(vec3(.01,.035,.11),vec3(.02,.10,.20),smoothstep(-.6,.7,u.y));',
    'float band=fbm(vec2(u.x*1.6+t*2.,u.y*2.4-t*.6));',
    'float curtain=smoothstep(.42,.86,band+ .18*sin(u.x*3.+t*6.));',
    'float sway=.5+.5*sin(u.x*4.+t*3.+band*4.);',
    'vec3 g=mix(vec3(.10,.95,.72),vec3(.55,.35,1.),sway);',
    'float y=exp(-pow((u.y-.12-.22*sin(u.x*2.+t*2.))/.26,2.));',
    'c+=g*curtain*y*1.25;',
    'float s=n(u*90.+t);c+=vec3(.9,.95,1.)*step(.996,s)*.5;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  silk: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.25;',
    'vec3 c=mix(vec3(.10,.04,.18),vec3(.42,.12,.34),smoothstep(-.7,.7,u.y));',
    'for(int i=0;i<4;i++){float fi=float(i);float w=u.y+fi*.22;',
    'float f=fbm(vec2(u.x*1.2+t*.6+fi*3.1,w*2.6-t*.4));',
    'float band=smoothstep(.35,.75,f)*smoothstep(.95,.2,abs(w-.1*sin(u.x*2.+t+fi)));',
    'vec3 col=mix(vec3(1.,.42,.62),vec3(1.,.72,.45),f);',
    'c+=col*band*.55;}',
    'c+=vec3(.4,.15,.55)*.25*fbm(vec2(u.x*3.-t,u.y*3.));',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  dune: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.06;',
    'vec3 c=mix(vec3(.10,.05,.22),vec3(.90,.45,.42),smoothstep(-.7,.55,u.y));',
    'c=mix(c,vec3(1.,.80,.55),smoothstep(.1,.6,u.y)*.55);',
    'vec2 s=vec2(.30,.12);float d=length(u-s);',
    'c+=vec3(1.,.88,.65)*smoothstep(.20,.0,d)*.9;',
    'for(int i=0;i<4;i++){float fi=float(i);',
    'float ridge=.55-fi*.22+.08*sin(u.x*(3.+fi)+t*4.+fi*1.7)+.04*fbm(vec2(u.x*4.+fi,t+fi));',
    'float m=smoothstep(ridge+.008,ridge-.008,u.y-.6);',
    'vec3 rc=mix(vec3(.62,.22,.42),vec3(.16,.06,.18),fi/3.);',
    'c=mix(c,rc,m);}',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  tide: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.35;',
    'vec3 c=mix(vec3(.01,.05,.13),vec3(.05,.24,.38),smoothstep(-.7,.6,u.y));',
    'for(int i=0;i<6;i++){float fi=float(i);',
    'float y=-.55+fi*.20+.05*sin(u.x*(5.+fi)+t*(1.+fi*.2)+fi*1.3);',
    'float w=.012+.006*sin(u.x*9.-t*2.+fi);',
    'float line=smoothstep(w,0.,abs(u.y-y));',
    'c+=vec3(.35,.85,1.)*line*(.18+.07*fi);}',
    'float sp=fbm(vec2(u.x*3.+t*.3,u.y*6.-t));',
    'c+=vec3(.4,.8,1.)*smoothstep(.62,.85,sp)*.18;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  nebula: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.05;',
    'vec3 c=vec3(.015,.02,.06);',
    'for(int i=0;i<3;i++){float fi=float(i);',
    'vec2 p=u*(1.6+fi*.8)+vec2(t*(1.+fi),-t*.6)+fi*4.3;',
    'float f=fbm(p+fbm(p*1.7+t)*1.4);',
    'vec3 col=mix(vec3(.35,.2,.85),vec3(.95,.35,.65),smoothstep(.3,.8,f));',
    'c+=col*pow(f,2.2)*.9;}',
    'float s=n(u*110.+floor(t*3.));c+=vec3(1.)*step(.994,s)*.8;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
  ember: [
    'void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y;float t=T*.18;',
    'vec3 c=mix(vec3(.05,.02,.02),vec3(.55,.18,.05),smoothstep(-.6,.55,u.y));',
    'float f=fbm(vec2(u.x*2.2+t*.4,u.y*3.2-t*.8));',
    'c+=vec3(1.,.55,.15)*pow(f,2.6)*1.4;',
    'float glow=exp(-length(u-vec2(.0,-.35))*3.2);',
    'c+=vec3(1.,.72,.3)*glow*.55;',
    'float sp=n(u*70.+vec2(0.,-t*3.));',
    'c+=vec3(1.,.6,.25)*step(.992,sp)*.9;',
    'gl_FragColor=vec4(c,1.);}'
  ].join(''),
};
const LIVE_ACCENTS_OLD = LIVE_ACCENTS;
let glState = null;
let liveMode = 'canvas';
function glCompile(gl, type, src) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl.deleteShader(s); return null; }
  return s;
}
function initGL(canvas, sceneId) {
  if (!canvas || !SHADER_SCENES[sceneId]) return null;
  let gl = null;
  try { gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }); } catch (err) { gl = null; }
  if (!gl) return null;
  const vs = glCompile(gl, gl.VERTEX_SHADER, SHADER_VS);
  const fs = glCompile(gl, gl.FRAGMENT_SHADER, SHADER_COMMON + SHADER_SCENES[sceneId]);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { gl.deleteProgram(prog); return null; }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.useProgram(prog);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  return { gl: gl, prog: prog, buf: buf, uR: gl.getUniformLocation(prog, 'R'), uT: gl.getUniformLocation(prog, 'T'), scene: sceneId };
}
function glResize() {
  if (!glState || !liveCanvas) return;
  const gl = glState.gl;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, Math.round((liveCanvas.clientWidth || window.innerWidth || 1280) * dpr * 0.6));
  const h = Math.max(1, Math.round((liveCanvas.clientHeight || window.innerHeight || 720) * dpr * 0.6));
  if (liveCanvas.width !== w || liveCanvas.height !== h) { liveCanvas.width = w; liveCanvas.height = h; }
  gl.viewport(0, 0, w, h);
}
function drawGLFrame(t) {
  if (!glState) return;
  const gl = glState.gl;
  glResize();
  gl.uniform2f(glState.uR, liveCanvas.width, liveCanvas.height);
  gl.uniform1f(glState.uT, t);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function disposeGL() {
  if (!glState) return;
  const gl = glState.gl;
  try {
    gl.deleteBuffer(glState.buf); gl.deleteProgram(glState.prog);
    const lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
  } catch (err) {}
  glState = null;
}
/* A canvas element is permanently bound to its first context type, so every live
 * scene start gets a fresh element: WebGL first, Canvas 2D only as fallback. */
function createLiveCanvas() {
  const c = document.createElement('canvas');
  c.className = 'dws-live';
  c.width = 320; c.height = 180;
  c.setAttribute('aria-hidden', 'true');
  return c;
}
/* Fallback Canvas 2D scenes for hosts without WebGL. */
const LIVE_ACCENTS_C2D = LIVE_ACCENTS;
let liveBgCache = null;
let liveBgKey = '';
function liveBg(g, w, h, id) {
  const key = id + ':' + w + 'x' + h;
  if (liveBgKey === key && liveBgCache) return liveBgCache;
  const grad = g.createLinearGradient(0, 0, 0, h);
  if (id === 'silk') { grad.addColorStop(0, '#1a0f2e'); grad.addColorStop(0.5, '#3a1545'); grad.addColorStop(1, '#6a1f4a'); }
  else if (id === 'dune') { grad.addColorStop(0, '#2a1636'); grad.addColorStop(0.45, '#a8446e'); grad.addColorStop(0.75, '#f0a26a'); grad.addColorStop(1, '#ffe0b0'); }
  else if (id === 'tide') { grad.addColorStop(0, '#03101f'); grad.addColorStop(0.5, '#0a2c4c'); grad.addColorStop(1, '#0d4a6b'); }
  else if (id === 'nebula') { grad.addColorStop(0, '#05060f'); grad.addColorStop(0.5, '#1e1550'); grad.addColorStop(1, '#5a1a5e'); }
  else if (id === 'ember') { grad.addColorStop(0, '#0d0605'); grad.addColorStop(0.55, '#4a1608'); grad.addColorStop(1, '#a8401a'); }
  else { grad.addColorStop(0, '#06142b'); grad.addColorStop(1, '#0b1f3a'); }
  liveBgKey = key; liveBgCache = grad;
  return grad;
}
function liveAurora(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = '#06142b'; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const base = h * (0.22 + i * 0.12);
    const amp = h * (0.10 + i * 0.03);
    const grad = g.createLinearGradient(0, base - amp, 0, base + amp * 2.4);
    grad.addColorStop(0, 'rgba(60,255,200,0)');
    grad.addColorStop(0.35, i % 2 ? 'rgba(130,110,255,0.5)' : 'rgba(50,240,200,0.55)');
    grad.addColorStop(1, 'rgba(20,80,160,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) {
      const y = base + Math.sin(x * 0.012 + t * (0.5 + i * 0.13) + i * 1.7) * amp + Math.sin(x * 0.027 - t * 0.7 + i) * amp * 0.4;
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
}
function liveSilk(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'silk'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) {
    const y0 = h * (0.15 + i * 0.17);
    const grad = g.createLinearGradient(0, y0 - 20, 0, y0 + 30);
    grad.addColorStop(0, i % 2 ? 'rgba(255,170,120,0)' : 'rgba(255,140,180,0)');
    grad.addColorStop(0.5, i % 2 ? 'rgba(255,170,120,0.34)' : 'rgba(255,140,190,0.38)');
    grad.addColorStop(1, 'rgba(120,60,200,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y = y0 + Math.sin(x * 0.02 + t * (0.6 + i * 0.1) + i * 2.1) * 22 + Math.sin(x * 0.05 - t * 0.9 + i) * 8;
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
}
function liveDune(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'dune'); g.fillRect(0, 0, w, h);
  const sun = g.createRadialGradient(w * 0.68, h * 0.42, 2, w * 0.68, h * 0.42, h * 0.36);
  sun.addColorStop(0, 'rgba(255,240,200,0.9)'); sun.addColorStop(1, 'rgba(255,200,140,0)');
  g.fillStyle = sun; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) {
    const base = h * (0.55 + i * 0.12);
    const cols = ['#7a2a52', '#5a1f42', '#3d1633', '#26102a'];
    g.fillStyle = cols[i];
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y = base + Math.sin(x * (0.014 + i * 0.004) + t * (0.25 + i * 0.06) + i * 1.3) * (14 - i * 2);
      g.lineTo(x, y);
    }
    g.lineTo(w, h); g.closePath(); g.fill();
  }
}
function liveTide(g, w, h, t) {
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = liveBg(g, w, h, 'tide'); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) {
    const y0 = h * (0.18 + i * 0.095);
    g.strokeStyle = 'rgba(120,220,255,' + (0.05 + (i % 3) * 0.035) + ')';
    g.lineWidth = 1 + (i % 3) * 0.6;
    g.beginPath();
    for (let x = 0; x <= w; x += 6) {
      const y = y0 + Math.sin(x * 0.03 + t * (0.7 + i * 0.12) + i * 1.9) * 5 + Math.sin(x * 0.08 - t * 0.5 + i) * 2.2;
      if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
    }
    g.stroke();
  }
  const sheen = g.createLinearGradient(0, 0, w, 0);
  sheen.addColorStop(0, 'rgba(60,200,255,0)'); sheen.addColorStop(0.5 + Math.sin(t * 0.3) * 0.3, 'rgba(120,230,255,0.12)'); sheen.addColorStop(1, 'rgba(60,200,255,0)');
  g.fillStyle = sheen; g.fillRect(0, 0, w, h);
}
function liveNebula(g, w, h, t) {
  g.fillStyle = liveBg(g, w, h, 'nebula'); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 3; i++) {
    const cx = w * (0.3 + 0.2 * i) + Math.sin(t * 0.2 + i) * 20;
    const cy = h * (0.35 + 0.12 * i) + Math.cos(t * 0.17 + i) * 12;
    const rad = w * (0.34 + 0.08 * i);
    const rg = g.createRadialGradient(cx, cy, 2, cx, cy, rad);
    rg.addColorStop(0, i % 2 ? 'rgba(150,110,255,0.32)' : 'rgba(255,120,190,0.28)');
    rg.addColorStop(1, 'rgba(20,20,60,0)');
    g.fillStyle = rg; g.fillRect(0, 0, w, h);
  }
  g.globalCompositeOperation = 'source-over';
}
function liveEmber(g, w, h, t) {
  g.fillStyle = liveBg(g, w, h, 'ember'); g.fillRect(0, 0, w, h);
  const glow = g.createRadialGradient(w * 0.5, h * 0.9, 4, w * 0.5, h * 0.9, h * 0.9);
  glow.addColorStop(0, 'rgba(255,170,80,0.55)'); glow.addColorStop(1, 'rgba(255,80,20,0)');
  g.fillStyle = glow; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,190,110,0.8)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 53.7 + Math.sin(t * 0.4 + i) * 14) % w;
    const y = h - ((t * (10 + (i % 5) * 4) + i * 37) % (h * 1.1));
    g.beginPath(); g.arc(x, y, 0.8 + (i % 3) * 0.5, 0, 6.283); g.fill();
  }
}
function drawLiveFrame(t) {
  if (glState) { drawGLFrame(t); return; }
  if (!liveCtx) return;
  const w = 320, h = 180;
  if (liveScene === 'aurora') liveAurora(liveCtx, w, h, t);
  else if (liveScene === 'silk') liveSilk(liveCtx, w, h, t);
  else if (liveScene === 'dune') liveDune(liveCtx, w, h, t);
  else if (liveScene === 'nebula') liveNebula(liveCtx, w, h, t);
  else if (liveScene === 'ember') liveEmber(liveCtx, w, h, t);
  else liveTide(liveCtx, w, h, t);
}
function liveTick(now) {
  if (!liveScene || !HAS_DOM) { liveRaf = 0; return; }
  if (document.hidden || !layerEl || layerEl.getAttribute('data-kind') !== 'scene') { liveRaf = 0; return; }
  if (now - (liveTick.last || 0) >= LIVE_FRAME_MS) {
    liveTick.last = now;
    drawLiveFrame((now - liveT0) / 1000);
  }
  liveRaf = window.requestAnimationFrame(liveTick);
}
function startLiveLoop() {
  if (liveRaf) return;
  if (prefersReducedMotion()) { drawLiveFrame(0); return; }
  if (!glState && !liveCtx) return;
  liveT0 = performance.now();
  liveTick.last = 0;
  liveRaf = window.requestAnimationFrame(liveTick);
}
function stopLiveLoop() {
  if (liveRaf) { window.cancelAnimationFrame(liveRaf); liveRaf = 0; }
  liveScene = '';
}
function startLiveScene(sceneId) {
  liveScene = sceneId;
  disposeGL();
  glState = null;
  if (liveCanvas && liveCanvas.parentNode) {
    const fresh = createLiveCanvas();
    liveCanvas.parentNode.replaceChild(fresh, liveCanvas);
    liveCanvas = fresh;
  }
  liveCtx = null;
  if (liveCanvas) {
    if (!prefersReducedMotion() && !document.hidden) glState = initGL(liveCanvas, sceneId);
    if (glState) { startLiveLoop(); return; }
    if (liveCanvas.getContext) liveCtx = liveCanvas.getContext('2d');
    if (liveCtx) { liveCtx.setTransform(1, 0, 0, 1, 0, 0); liveCtx.clearRect(0, 0, 320, 180); }
    if (prefersReducedMotion() || document.hidden) { drawLiveFrame(0); return; }
  }
  startLiveLoop();
}
function setImage(url, seq) {
  if (!stageEl) return;
  const div = document.createElement('div');
  div.className = 'dws-media';
  div.style.backgroundImage = 'url("' + escapeUrl(url) + '")';
  stageEl.appendChild(div);
  mediaEls.push(div);
  const activate = function () {
    if (seq !== mediaSeq) { try { div.remove(); } catch (err) {} return; }
    div.classList.add('is-in');
    setTimeout(function () {
      for (let i = mediaEls.length - 1; i >= 0; i--) {
        if (mediaEls[i] !== div) { try { mediaEls[i].remove(); } catch (err) {} mediaEls.splice(i, 1); }
      }
    }, 820);
  };
  if (window.requestAnimationFrame) window.requestAnimationFrame(activate); else activate();
}

function syncMedia(settings) {
  if (!HAS_DOM) return;
  const layer = ensureLayer();
  if (!layer) return;
  const seq = (mediaSeq += 1);
  let kind = 'image', url = null, sceneId = '';
  if (settings.source === 'scene') {
    kind = 'scene'; sceneId = settings.sceneId || DEFAULT_SETTINGS.sceneId;
  } else if (settings.source === 'url' && settings.url) {
    kind = settings.urlMediaType === 'video' ? 'video' : 'image'; url = settings.url;
  } else if (settings.source === 'library' && settings.mediaId) {
    const item = settings.library.filter(function (x) { return x.id === settings.mediaId; })[0];
    if (item) {
      kind = item.mediaType;
      mediaUrlFor(item, settings).then(function (resolved) {
        if (seq !== mediaSeq) return;
        settle(resolved, kind, settings, seq);
      });
      return;
    }
  }
  settle(url, kind, settings, seq, sceneId);
}
function settle(url, kind, settings, seq, sceneId) {
  if (seq !== mediaSeq || !layerEl) return;
  if (kind === 'scene') {
    stopVideo();
    clearMediaEls();
    layerEl.setAttribute('data-kind', 'scene');
    startLiveScene(sceneId || settings.sceneId || DEFAULT_SETTINGS.sceneId);
    applyWallpaperVars(settings, { luminance: 0.3, accent: LIVE_ACCENTS[liveScene] || '120,150,255' });
    return;
  }
  stopLiveLoop();
  if (!url) {
    layerEl.setAttribute('data-kind', 'image');
    clearMediaEls();
    applyWallpaperVars(settings, null);
    return;
  }
  if (kind === 'video') {
    clearMediaEls();
    layerEl.setAttribute('data-kind', 'video');
    if (videoEl.getAttribute('src') !== url) {
      videoEl.setAttribute('src', url);
      if (document.hidden || prefersReducedMotion()) videoEl.pause();
      else { const p = videoEl.play(); if (p && p.catch) p.catch(function () {}); }
    }
    ensureVisibilityHandler();
    applyWallpaperVars(settings, null);
    return;
  }
  stopVideo();
  layerEl.setAttribute('data-kind', 'image');
  setImage(url, seq);
  applyWallpaperVars(settings, null);
  sampleImage(url).then(function (sample) {
    if (seq === mediaSeq) applyWallpaperVars(settings, sample);
  });
}
function stopTimers() {
  if (slideTimer) { clearInterval(slideTimer); slideTimer = 0; }
  if (tintTimer) { clearInterval(tintTimer); tintTimer = 0; }
}
function scheduleDynamic(settings) {
  stopTimers();
  if (!settings.enabled) return;
  if (settings.slideshow.enabled && settings.library.length > 1) {
    slideTimer = setInterval(function () {
      const ctrl = controllerRef;
      if (!ctrl || document.hidden) return;
      const cur = ctrl.getSnapshot();
      if (!cur.library.length) return;
      ctrl.nextWallpaper();
    }, clamp(settings.slideshow.intervalMin, 1, 60) * 60000);
  }
  if (settings.timeTint) {
    const tick = function () {
      const ctrl = controllerRef;
      if (!ctrl) return;
      const cur = ctrl.getSnapshot();
      if (cur.timeTint && HAS_DOM && document.body) document.body.style.setProperty('--dws-tint', TINTS[timePhase()] || 'transparent');
    };
    tick();
    tintTimer = setInterval(tick, 60000);
  }
}
function applyAll(settings, themeService, controller) {
  if (!HAS_DOM) return;
  controllerRef = controller || controllerRef;
  ensureBaseStyle();
  const root = document.documentElement;
  if (!settings.enabled) { teardown(); return; }
  ensureLayer();
  root.setAttribute('data-dws-active', '');
  applyThemeLayer(settings, themeService);
  startForegroundCompat();
  applyFit(settings);
  syncMedia(settings);
  scheduleLayerMount();
  scheduleDynamic(settings);
}
function applyPatch(settings, themeService, controller) {
  if (!HAS_DOM) return;
  controllerRef = controller || controllerRef;
  ensureBaseStyle();
  if (!settings.enabled) { teardown(); return; }
  const root = document.documentElement;
  if (!layerEl || !root.hasAttribute('data-dws-active')) { applyAll(settings, themeService, controllerRef); return; }
  applyThemeLayer(settings, themeService);
  scheduleForegroundScan();
  applyFit(settings);
  syncMedia(settings);
  scheduleLayerMount();
  scheduleDynamic(settings);
}
function teardown() {
  if (!HAS_DOM) return;
  for (let i = 0; i < mountTimers.length; i++) clearTimeout(mountTimers[i]);
  mountTimers = [];
  stopForegroundCompat();
  disposeThemeLayer();
  stopTimers();
  stopVideo();
  stopLiveLoop();
  disposeGL();
  if (visibilityHandler && document.removeEventListener) document.removeEventListener('visibilitychange', visibilityHandler);
  visibilityHandler = null;
  if (parallaxHandler && typeof window !== 'undefined') window.removeEventListener('pointermove', parallaxHandler);
  parallaxHandler = null;
  clearMediaEls();
  revokeAll();
  mediaSeq += 1;
  if (layerEl && layerEl.parentNode) layerEl.parentNode.removeChild(layerEl);
  purgeLayers(null);
  layerEl = null; stageEl = null; videoEl = null; liveCanvas = null; liveCtx = null;
  document.documentElement.removeAttribute('data-dws-active');
  document.documentElement.removeAttribute('data-dws-glass');
  const body = document.body;
  if (body) {
    ['--dws-wall-opacity', '--dws-blur', '--dws-scrim', '--dws-base-color', '--dws-glow', '--dws-vignette', '--dws-grain', '--dws-accent', '--dws-tint', '--dws-glass-blur', '--dws-grade'].forEach(function (k) { body.style.removeProperty(k); });
  }
}

/* Studio UI: grouped glass cards, tabbed workspace, live scenes, library, progress fields. */

function StudioGlyph(props) {
  const size = (props && props.size) || 18;
  return h('svg', { width: size, height: size, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': 'true' },
    h('rect', { x: 4, y: 5, width: 28, height: 26, rx: 7, stroke: 'currentColor', 'stroke-width': 2 }),
    h('circle', { cx: 12.5, cy: 13, r: 3, fill: 'currentColor' }),
    h('path', { d: 'M6 26l7.5-7.5 4.5 4.5 5-5 7 7.5', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
  );
}

/* Shared pointer/keyboard bar used by ProgressField. */
function DragBar(props) {
  const min = typeof props.min === 'number' ? props.min : 0;
  const max = typeof props.max === 'number' ? props.max : 100;
  const step = props.step || 1;
  const value = clamp(num(props.value, min), min, max);
  const trackRef = React.useRef(null);
  const draggingRef = React.useRef(false);
  const latestRef = React.useRef(value);
  latestRef.current = value;

  const snap = function (v) {
    const n = Math.round(clamp(num(v, min), min, max) / step) * step;
    return clamp(n, min, max);
  };
  const apply = function (v) {
    const next = snap(v);
    const prev = latestRef.current;
    latestRef.current = next;
    if (next !== prev && props.onChange) props.onChange(next);
  };
  const seek = function (clientX) {
    const el = trackRef.current;
    if (!el || typeof el.getBoundingClientRect !== 'function') return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    apply(min + (clamp((num(clientX, rect.left) - rect.left) / rect.width, 0, 1)) * (max - min));
  };
  const onDown = function (e) {
    draggingRef.current = true;
    if (e && e.currentTarget && e.currentTarget.setPointerCapture && e.pointerId !== undefined) {
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
    }
    seek(e && e.clientX);
  };
  const onMove = function (e) { if (draggingRef.current) seek(e && e.clientX); };
  const endDrag = function () { draggingRef.current = false; };
  const onKey = function (e) {
    const key = e && e.key;
    if (key === 'ArrowLeft' || key === 'ArrowDown') { e.preventDefault(); apply(latestRef.current - step); }
    else if (key === 'ArrowRight' || key === 'ArrowUp') { e.preventDefault(); apply(latestRef.current + step); }
    else if (key === 'PageDown') { e.preventDefault(); apply(latestRef.current - step * 5); }
    else if (key === 'PageUp') { e.preventDefault(); apply(latestRef.current + step * 5); }
    else if (key === 'Home') { e.preventDefault(); apply(min); }
    else if (key === 'End') { e.preventDefault(); apply(max); }
  };

  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;
  return h('div', {
    className: props.className || 'dws-prog__track',
    ref: trackRef,
    role: 'slider',
    tabIndex: 0,
    'aria-label': props.label,
    'aria-valuemin': min,
    'aria-valuemax': max,
    'aria-valuenow': value,
    'aria-valuetext': value + (props.unit || '%'),
    onPointerDown: onDown,
    onPointerMove: onMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onKeyDown: onKey,
  },
    h('span', { className: props.fillClass || 'dws-prog__fill', style: { width: pct + '%' } }),
    h('span', { className: props.thumbClass || 'dws-prog__thumb', style: { left: pct + '%' } })
  );
}

function ProgressField(props) {
  const min = typeof props.min === 'number' ? props.min : 0;
  const max = typeof props.max === 'number' ? props.max : 100;
  const step = props.step || 1;
  const unit = props.unit === undefined ? '%' : props.unit;
  const value = clamp(num(props.value, min), min, max);
  const [draft, setDraft] = React.useState(null);
  const [editing, setEditing] = React.useState(false);
  const shown = editing && draft !== null ? draft : String(value);

  const snap = function (v) {
    const n = Math.round(clamp(num(v, min), min, max) / step) * step;
    return clamp(n, min, max);
  };
  return h('div', { className: 'dws-prog' },
    h('div', { className: 'dws-prog__top' },
      h('span', { className: 'dws-prog__label', title: props.label }, props.label),
      h('span', { className: 'dws-prog__box' },
        h('input', {
          className: 'dws-prog__input',
          type: 'number', inputMode: 'numeric',
          min: min, max: max, step: step,
          value: shown,
          'aria-label': props.label,
          onFocus: function () { setDraft(String(value)); setEditing(true); },
          onBlur: function () {
            setEditing(false);
            const parsed = snap(shown === '' ? min : shown);
            setDraft(null);
            if (parsed !== value && props.onChange) props.onChange(parsed);
          },
          onChange: function (e) {
            const raw = e.target.value;
            setDraft(raw);
            if (raw === '' || !Number.isFinite(Number(raw))) return;
            const next = snap(raw);
            if (next !== value && props.onChange) props.onChange(next);
          },
        }),
        h('span', { className: 'dws-prog__unit' }, unit)
      )
    ),
    h(DragBar, { label: props.label, value: value, min: min, max: max, step: step, unit: unit, onChange: props.onChange }),
    h('div', { className: 'dws-prog__foot' },
      h('span', null, min + unit),
      props.defaultValue !== undefined
        ? h('button', {
            type: 'button', className: 'dws-prog__reset', title: 'Reset',
            onClick: function () { if (props.onChange) props.onChange(props.defaultValue); },
          }, String(props.defaultValue) + unit)
        : null,
      h('span', null, max + unit)
    )
  );
}

function Switch(props) {
  return h('button', {
    type: 'button',
    className: 'dws-switch' + (props.checked ? ' is-on' : ''),
    role: 'switch',
    'aria-checked': props.checked ? 'true' : 'false',
    'aria-label': props.label,
    title: props.label,
    onClick: function () { if (props.onChange) props.onChange(!props.checked); },
  }, h('span', { className: 'dws-switch__knob' }));
}

function Segmented(props) {
  return h('div', { className: 'dws-segment', role: 'radiogroup', 'aria-label': props.label },
    props.items.map(function (item) {
      const active = item.value === props.value;
      return h('button', {
        type: 'button', key: item.value,
        className: 'dws-segment__item' + (active ? ' is-active' : ''),
        role: 'radio', 'aria-checked': active ? 'true' : 'false',
        onClick: function () { if (!active) props.onChange(item.value); },
      }, item.label);
    })
  );
}

function ToggleRow(props) {
  return h('div', { className: 'dws-field' },
    h('div', { className: 'dws-field__text' },
      h('span', { className: 'dws-field__label' }, props.label),
      props.desc ? h('span', { className: 'dws-note' }, props.desc) : null
    ),
    h(Switch, { checked: props.checked, label: props.label, onChange: props.onChange })
  );
}

function SaveStatus(props) {
  const save = React.useSyncExternalStore(props.controller.saveState.subscribe, props.controller.saveState.getSnapshot);
  if (save && save.ok === false) return h('span', { className: 'dws-note dws-note--warn' }, props.t('saveFailedDetail'));
  return null;
}

/* Tiny deterministic canvas preview of a live scene for the hero. */
function LiveThumb(props) {
  const ref = React.useRef(null);
  React.useEffect(function () {
    const c = ref.current;
    if (!c || !c.getContext) return undefined;
    const g = c.getContext('2d');
    if (!g) return undefined;
    const still = props.still || prefersReducedMotion() || document.hidden;
    let raf = 0;
    let stopped = false;
    const draw = function (now) {
      if (stopped) return;
      const t = (now || 0) / 1000;
      if (props.id === 'aurora') liveAurora(g, 160, 90, t);
      else if (props.id === 'silk') liveSilk(g, 160, 90, t);
      else if (props.id === 'dune') liveDune(g, 160, 90, t);
      else if (props.id === 'nebula') liveNebula(g, 160, 90, t);
      else if (props.id === 'ember') liveEmber(g, 160, 90, t);
      else liveTide(g, 160, 90, t);
      if (!still) raf = window.requestAnimationFrame(draw);
    };
    draw(0);
    return function () { stopped = true; if (raf) window.cancelAnimationFrame(raf); };
  }, [props.id, props.still]);
  return h('canvas', { ref: ref, width: 160, height: 90, className: props.className, 'aria-hidden': 'true' });
}

function currentMediaInfo(state) {
  const item = state.library.filter(function (x) { return x.id === state.mediaId; })[0] || null;
  if (state.source === 'scene') {
    const scene = LIVE_SCENES.filter(function (s) { return s.id === state.sceneId; })[0] || LIVE_SCENES[0];
    return { kind: 'scene', scene: scene, item: null, label: scene.label };
  }
  if (state.source === 'url') return { kind: state.urlMediaType, scene: null, item: null, label: state.url };
  if (item) return { kind: item.mediaType, scene: null, item: item, label: item.name || formatBytes(item.size) };
  return { kind: 'none', scene: null, item: null, label: '' };
}

function WallpaperPreview(props) {
  const state = props.state;
  const t = props.t;
  const [src, setSrc] = React.useState('');
  const info = currentMediaInfo(state);
  React.useEffect(function () {
    let alive = true;
    if (state.source === 'library' && state.mediaId && info.item) {
      mediaUrlFor(info.item, state).then(function (url) { if (alive) setSrc(url || ''); });
    } else if (state.source === 'url') {
      setSrc(state.url || '');
    } else setSrc('');
    return function () { alive = false; };
  }, [state.source, state.mediaId, state.url, state.library]);

  let media = null;
  if (info.kind === 'scene' && info.scene) media = h(LiveThumb, { id: info.scene.id, className: 'dws-hero__live', still: false });
  else if (src && info.kind === 'video') media = h('video', { className: 'dws-hero__media', src: src, muted: true, loop: true, autoPlay: true, playsInline: true });
  else if (src) media = h('img', { className: 'dws-hero__media', src: src, alt: '' });

  return h('div', { className: 'dws-hero__preview' },
    media || h('span', { className: 'dws-hero__empty' }, t('none')),
    h('span', { className: 'dws-hero__badge' }, info.label || t('none')),
    h('span', { className: 'dws-hero__kind' }, t('kind' + info.kind.charAt(0).toUpperCase() + info.kind.slice(1)))
  );
}

function HeroCard(props) {
  const t = props.t;
  const state = props.state;
  const patch = props.patch;
  const info = currentMediaInfo(state);
  const meta = info.kind === 'scene' ? t('liveMeta')
    : info.kind === 'url' ? t('urlMeta')
    : info.item ? (info.item.mediaType === 'video' ? t('kindVideo') : t('kindImage')) + ' · ' + formatBytes(info.item.size) : '';
  return h('div', { className: 'dws-card' },
    h('div', { className: 'dws-cardHead' },
      h('span', { className: 'dws-cardMark' }, h(StudioGlyph, { size: 22 })),
      h('div', { className: 'dws-cardTitles' },
        h('div', { className: 'dws-cardTitle' }, t('title')),
        h('div', { className: 'dws-cardSub' }, t('subtitle'))
      ),
      h('div', { className: 'dws-cardHead__right' },
        h(Switch, { checked: state.enabled, label: t('enabled'), onChange: function (v) { patch({ enabled: v }); } })
      )
    ),
    h('div', { className: 'dws-cardBody' },
      !state.enabled ? h('div', { className: 'dws-banner' },
        h('span', { className: 'dws-note' }, t('offHint')),
        h('button', { type: 'button', className: 'dws-btn dws-btn--primary', onClick: function () { patch({ enabled: true }); } }, t('turnOn'))
      ) : null,
      h('div', { className: 'dws-hero' },
        h(WallpaperPreview, { state: state, t: t }),
        h('div', { className: 'dws-hero__side' },
          h('div', { className: 'dws-hero__name', title: info.label }, info.label || t('none')),
          h('div', { className: 'dws-hero__meta' }, meta),
          h('div', { className: 'dws-scenes', role: 'group', 'aria-label': t('scenePresets') },
            SCENES.map(function (scene) {
              const active = sceneMatches(state, scene);
              return h('button', {
                type: 'button', key: scene.id,
                className: 'dws-scene' + (active ? ' is-active' : ''),
                'aria-pressed': active ? 'true' : 'false',
                onClick: function () { patch(Object.assign({ grade: 'none' }, scene.values)); },
              }, t(scene.label));
            })
          )
        )
      )
    )
  );
}

function LibraryCard(props) {
  const t = props.t;
  const state = props.state;
  const controller = props.controller;
  const patch = props.patch;
  const [url, setUrl] = React.useState('');
  const [tick, setTick] = React.useState(0);
  const [busy, setBusy] = React.useState(false);
  const [over, setOver] = React.useState(false);
  const [flash, setFlash] = React.useState(null);
  const flashTimer = React.useRef(null);
  const flashMsg = function (msg, bad) {
    setFlash({ text: msg, bad: bad === true });
    if (flashTimer.current) clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(function () { setFlash(null); }, 2600);
  };
  React.useEffect(function () { return function () { if (flashTimer.current) clearTimeout(flashTimer.current); }; }, []);

  const pick = function (accept, multiple) {
    return new Promise(function (resolve) {
      const input = document.createElement('input');
      input.type = 'file'; input.accept = accept; if (multiple) input.multiple = true;
      input.onchange = function () { resolve(Array.prototype.slice.call(input.files || [])); };
      input.click();
    });
  };
  const runUpload = function (files) {
    if (!files || !files.length) return;
    setBusy(true);
    controller.uploadMany(files).then(function (result) {
      setBusy(false);
      if (!result || result.ok) return;
      const map = { fileTooLarge: 'fileTooLarge', unsupportedType: 'unsupportedType', emptyFile: 'emptyFile', storageFailed: 'storageFailed' };
      flashMsg(t(map[result.reason] || 'uploadFailed'), true);
    });
  };
  const upload = function (accept, multiple) {
    pick(accept, multiple).then(runUpload);
  };
  React.useEffect(function () {
    let alive = true;
    state.library.forEach(function (item) {
      if (!mediaCache[item.id]) mediaUrlFor(item, state).then(function () { if (alive) setTick(function (n) { return n + 1; }); });
    });
    return function () { alive = false; };
  }, [state.library]);

  const onDrop = function (e) {
    e.preventDefault();
    setOver(false);
    const files = e.dataTransfer && e.dataTransfer.files ? Array.prototype.slice.call(e.dataTransfer.files) : [];
    runUpload(files);
  };
  const addUrl = function () {
    const r = controller.addUrl(url);
    if (!r.ok) flashMsg(t(r.reason), true); else setUrl('');
  };
  const libSrc = function (id) { return mediaCache[id] || ''; };

  return h('div', { className: 'dws-card' },
    h('div', { className: 'dws-cardHead' },
      h('div', { className: 'dws-cardTitles' },
        h('div', { className: 'dws-cardTitle' }, t('secLibrary')),
        h('div', { className: 'dws-cardSub' }, state.library.length + ' · ' + (busy ? t('loading') : t('uploadHint')))
      )
    ),
    h('div', { className: 'dws-cardBody' },
      h('div', { className: 'dws-tiles', role: 'group', 'aria-label': t('secLive') },
        LIVE_SCENES.map(function (scene) {
          const active = state.source === 'scene' && state.sceneId === scene.id;
          return h('button', {
            type: 'button', key: scene.id,
            className: 'dws-tile' + (active ? ' is-active' : ''),
            'aria-pressed': active ? 'true' : 'false',
            onClick: function () { controller.selectScene(scene.id); },
          },
            h('span', { className: 'dws-tile__swatch', style: { background: scene.swatch } }),
            h('span', { className: 'dws-tile__name' }, t(scene.label))
          );
        })
      ),
      h('div', {
        className: 'dws-drop' + (over ? ' is-over' : ''),
        onDragOver: function (e) { e.preventDefault(); setOver(true); },
        onDragLeave: function () { setOver(false); },
        onDrop: onDrop,
      }, h('span', null, t('dropHint'))),
      h('div', { className: 'dws-row' },
        h('button', { type: 'button', className: 'dws-btn', onClick: function () { upload('image/*', true); } }, t('uploadImage')),
        h('button', { type: 'button', className: 'dws-btn', onClick: function () { upload('video/*', true); } }, t('uploadVideo')),
        state.library.length > 1 ? h('button', { type: 'button', className: 'dws-btn', onClick: function () { controller.nextWallpaper(); } }, t('nextWallpaper')) : null,
        state.library.length ? h('button', { type: 'button', className: 'dws-btn dws-btn--danger', onClick: function () { controller.clearLibrary(); } }, t('clearLibrary')) : null
      ),
      h('div', { className: 'dws-row' },
        h('input', {
          className: 'dws-input', type: 'text', value: url, placeholder: t('urlPlaceholder'),
          'aria-label': t('urlPlaceholder'),
          onChange: function (e) { setUrl(e.target.value); },
          onKeyDown: function (e) { if (e.key === 'Enter') addUrl(); },
        }),
        h('button', { type: 'button', className: 'dws-btn', disabled: url.trim() === '', onClick: addUrl }, t('load'))
      ),
      flash ? h('span', { className: 'dws-note' + (flash.bad ? ' dws-note--warn' : '') }, flash.text) : null,
      state.library.length
        ? h('div', { className: 'dws-lib' }, state.library.map(function (item) {
            const active = state.source === 'library' && state.mediaId === item.id;
            const src = libSrc(item.id);
            return h('div', { key: item.id, className: 'dws-lib__item' + (active ? ' is-active' : '') },
              h('button', {
                type: 'button', className: 'dws-lib__thumb', title: item.name,
                'aria-label': item.name, 'aria-pressed': active ? 'true' : 'false',
                onClick: function () { controller.selectMedia(item.id); },
              },
                src
                  ? item.mediaType === 'video'
                    ? h('video', { src: src, muted: true, playsInline: true, style: { width: '100%', height: '100%', objectFit: 'cover' } })
                    : h('img', { src: src, alt: '', style: { width: '100%', height: '100%', objectFit: 'cover' } })
                  : null
              ),
              h('span', { className: 'dws-lib__tag' }, item.mediaType === 'video' ? '▶' : '▣'),
              h('div', { className: 'dws-lib__meta' },
                h('span', { className: 'dws-lib__name', title: item.name }, item.name || formatBytes(item.size)),
                h('button', { type: 'button', className: 'dws-lib__del', 'aria-label': t('clear'), title: t('clear'), onClick: function () { controller.removeMedia(item.id); } }, '×')
              )
            );
          }))
        : h('span', { className: 'dws-note' }, t('libraryEmpty')),
      h('div', { className: 'dws-row' },
        h(Switch, { checked: state.slideshow.enabled, label: t('slideshow'), onChange: function (v) { patch({ slideshow: Object.assign({}, state.slideshow, { enabled: v }) }); } }),
        h('span', { className: 'dws-note' }, t('slideshow')),
        h(Switch, { checked: state.slideshow.shuffle, label: t('slideshowShuffle'), onChange: function (v) { patch({ slideshow: Object.assign({}, state.slideshow, { shuffle: v }) }); } }),
        h('span', { className: 'dws-note' }, t('slideshowShuffle')),
        h('input', {
          className: 'dws-input', type: 'number', min: 1, max: 60, style: { maxWidth: 76 },
          value: state.slideshow.intervalMin, 'aria-label': t('slideshowInterval'),
          onChange: function (e) { patch({ slideshow: Object.assign({}, state.slideshow, { intervalMin: clamp(num(e.target.value, 5), 1, 60) }) }); },
        }),
        h('span', { className: 'dws-note' }, t('slideshowInterval'))
      )
    )
  );
}

function EffectsCard(props) {
  const t = props.t;
  const state = props.state;
  const patch = props.patch;
  return h('div', { className: 'dws-card' },
    h('div', { className: 'dws-cardHead' }, h('div', { className: 'dws-cardTitles' },
      h('div', { className: 'dws-cardTitle' }, t('secEffect')),
      h('div', { className: 'dws-cardSub' }, t('secEffectSub'))
    )),
    h('div', { className: 'dws-cardBody' },
      h('div', { className: 'dws-progGrid' },
        h(ProgressField, { label: t('wallOpacity'), value: state.wallOpacity, defaultValue: DEFAULT_SETTINGS.wallOpacity, onChange: function (v) { patch({ wallOpacity: v }); } }),
        h(ProgressField, { label: t('blur'), value: state.blurPx, defaultValue: DEFAULT_SETTINGS.blurPx, unit: 'px', max: 40, onChange: function (v) { patch({ blurPx: v }); } }),
        h(ProgressField, { label: t('grain'), value: state.grain, defaultValue: DEFAULT_SETTINGS.grain, onChange: function (v) { patch({ grain: v }); } }),
        h(ProgressField, { label: t('vignette'), value: state.vignette, defaultValue: DEFAULT_SETTINGS.vignette, onChange: function (v) { patch({ vignette: v }); } }),
        h(ProgressField, { label: t('glow'), value: state.glow, defaultValue: DEFAULT_SETTINGS.glow, onChange: function (v) { patch({ glow: v }); } })
      ),
      h('div', { className: 'dws-field' },
        h('div', { className: 'dws-field__text' },
          h('span', { className: 'dws-field__label' }, t('grade')),
          h('span', { className: 'dws-note' }, t('gradeDesc'))
        ),
        h(Segmented, {
          label: t('grade'), value: state.grade, onChange: function (v) { patch({ grade: v }); },
          items: [
            { value: 'none', label: t('gradeNone') },
            { value: 'cinema', label: t('gradeCinema') },
            { value: 'warm', label: t('gradeWarm') },
            { value: 'cool', label: t('gradeCool') },
            { value: 'mono', label: t('gradeMono') },
          ],
        })
      ),
      h('div', { className: 'dws-field' },
        h('div', { className: 'dws-field__text' },
          h('span', { className: 'dws-field__label' }, t('transition')),
          h('span', { className: 'dws-note' }, t('transitionDesc'))
        ),
        h(Segmented, {
          label: t('transition'), value: state.transition, onChange: function (v) { patch({ transition: v }); },
          items: [
            { value: 'fade', label: t('transFade') },
            { value: 'zoom', label: t('transZoom') },
            { value: 'none', label: t('transNone') },
          ],
        })
      ),
      h(ToggleRow, { label: t('autoScrim'), desc: t('autoScrimDesc'), checked: state.autoScrim, onChange: function (v) { patch({ autoScrim: v }); } }),
      h(ToggleRow, { label: t('parallax'), desc: t('parallaxDesc'), checked: state.parallax, onChange: function (v) { patch({ parallax: v }); } }),
      h(ToggleRow, { label: t('timeTint'), desc: t('timeTintDesc'), checked: state.timeTint, onChange: function (v) { patch({ timeTint: v }); } }),
      h('div', { className: 'dws-row' },
        h('span', { className: 'dws-note' }, t('contrastNote')),
        h('button', { type: 'button', className: 'dws-btn', style: { marginLeft: 'auto' }, onClick: function () { props.controller.readable(); } }, t('readable'))
      )
    )
  );
}

function GlassCard(props) {
  const t = props.t;
  const state = props.state;
  const patch = props.patch;
  return h('div', { className: 'dws-card' },
    h('div', { className: 'dws-cardHead' }, h('div', { className: 'dws-cardTitles' },
      h('div', { className: 'dws-cardTitle' }, t('secAlpha')),
      h('div', { className: 'dws-cardSub' }, t('secAlphaSub'))
    )),
    h('div', { className: 'dws-cardBody' },
      h('div', { className: 'dws-progGrid' },
        h(ProgressField, { label: t('baseAlpha'), value: state.baseAlpha, defaultValue: DEFAULT_SETTINGS.baseAlpha, onChange: function (v) { patch({ baseAlpha: v }); } }),
        h(ProgressField, { label: t('inputAlpha'), value: state.inputAlpha, defaultValue: DEFAULT_SETTINGS.inputAlpha, onChange: function (v) { patch({ inputAlpha: v }); } }),
        h(ProgressField, { label: t('menuAlpha'), value: state.menuAlpha, defaultValue: DEFAULT_SETTINGS.menuAlpha, onChange: function (v) { patch({ menuAlpha: v }); } }),
        h(ProgressField, { label: t('glassBlur'), value: state.glassBlur, defaultValue: DEFAULT_SETTINGS.glassBlur, unit: 'px', max: 40, onChange: function (v) { patch({ glassBlur: v }); } })
      ),
      h('span', { className: 'dws-note' }, t('contrastNote'))
    )
  );
}

function AdvancedCard(props) {
  const t = props.t;
  const controller = props.controller;
  const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const [msg, setMsg] = React.useState(null);
  const exportConfig = function () {
    try {
      const text = JSON.stringify(normSettings(controller.getSnapshot()), null, 2);
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'dsh-wallpaper-studio.json'; a.click();
      URL.revokeObjectURL(url);
      setMsg({ text: t('configExported'), bad: false });
    } catch (err) { setMsg({ text: t('importFailed'), bad: true }); }
  };
  const importConfig = function () {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'application/json,.json';
    input.onchange = function () {
      const file = input.files && input.files[0];
      if (!file) return;
      file.text().then(function (text) {
        controller.patch(JSON.parse(text));
        setMsg({ text: t('configImported'), bad: false });
      }).catch(function () { setMsg({ text: t('importFailed'), bad: true }); });
    };
    input.click();
  };
  return h('div', { className: 'dws-card' },
    h('div', { className: 'dws-cardHead' }, h('div', { className: 'dws-cardTitles' },
      h('div', { className: 'dws-cardTitle' }, t('secAdvanced'))
    )),
    h('div', { className: 'dws-cardBody' },
      h('div', { className: 'dws-field' },
        h('div', { className: 'dws-field__text' },
          h('span', { className: 'dws-field__label' }, t('entryLocation')),
          h('span', { className: 'dws-note' }, t('entryLocationDesc'))
        ),
        h(Segmented, {
          label: t('entryLocation'), value: state.entryLocation,
          onChange: function (v) { controller.patch({ entryLocation: v }); },
          items: [
            { value: 'both', label: t('entryBoth') },
            { value: 'sidebar', label: t('entrySidebar') },
            { value: 'settings', label: t('entrySettings') },
          ],
        })
      ),
      h('div', { className: 'dws-row' },
        h('button', { type: 'button', className: 'dws-btn', onClick: exportConfig }, t('exportConfig')),
        h('button', { type: 'button', className: 'dws-btn', onClick: importConfig }, t('importConfig')),
        h('button', { type: 'button', className: 'dws-btn dws-btn--ghost', onClick: function () { controller.reset(); } }, t('resetAll')),
        h(SaveStatus, { t: t, controller: controller })
      ),
      msg ? h('span', { className: 'dws-note' + (msg.bad ? ' dws-note--warn' : '') }, msg.text) : null,
      h('span', { className: 'dws-note' }, t('panelHint'))
    )
  );
}

function SettingsCard(props) {
  const t = props.t;
  const controller = props.controller;
  const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const patch = function (p) { controller.patch(p); };
  const [tab, setTab] = React.useState('wallpaper');
  const tabs = [
    { id: 'wallpaper', label: t('tabWallpaper') },
    { id: 'effects', label: t('tabEffects') },
    { id: 'glass', label: t('tabGlass') },
    { id: 'advanced', label: t('tabAdvanced') },
  ];
  let body = null;
  if (tab === 'effects') body = h(EffectsCard, { t: t, state: state, patch: patch, controller: controller });
  else if (tab === 'glass') body = h(GlassCard, { t: t, state: state, patch: patch });
  else if (tab === 'advanced') body = h(AdvancedCard, { t: t, controller: controller });
  else body = h(LibraryCard, { t: t, state: state, patch: patch, controller: controller });

  return h('div', { className: 'dws-root ' + (props.bare ? 'dws-stack' : 'dws-card') },
    props.bare ? null : h('div', { className: 'dws-cardHead' },
      h('span', { className: 'dws-cardMark' }, h(StudioGlyph, { size: 22 })),
      h('div', { className: 'dws-cardTitles' },
        h('div', { className: 'dws-cardTitle' }, t('nav')),
        h('div', { className: 'dws-cardSub' }, t('subtitle'))
      ),
      h('div', { className: 'dws-cardHead__right' },
        props.canOpenPanel ? h('button', { type: 'button', className: 'dws-btn', onClick: props.openPanel }, t('panel')) : null,
        h(Switch, { checked: state.enabled, label: t('enabled'), onChange: function (v) { patch({ enabled: v }); } })
      )
    ),
    h('div', { className: props.bare ? 'dws-stack' : 'dws-cardBody' },
      h(HeroCard, { t: t, state: state, patch: patch, controller: controller }),
      h('div', { className: 'dws-tabsWrap' },
        h('div', { className: 'dws-tabs', role: 'tablist', 'aria-label': t('title') },
          tabs.map(function (item) {
            const active = item.id === tab;
            return h('button', {
              type: 'button', key: item.id, role: 'tab', tabIndex: active ? 0 : -1,
              'aria-selected': active ? 'true' : 'false',
              className: 'dws-tab' + (active ? ' is-active' : ''),
              onClick: function () { setTab(item.id); },
              onKeyDown: function (e) {
                const idx = tabs.findIndex(function (x) { return x.id === tab; });
                let next = -1;
                if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
                else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
                else if (e.key === 'Home') next = 0;
                else if (e.key === 'End') next = tabs.length - 1;
                if (next < 0) return;
                e.preventDefault();
                setTab(tabs[next].id);
                const el = e.currentTarget.parentElement && e.currentTarget.parentElement.children[next];
                if (el && el.focus) el.focus();
              },
            }, item.label);
          })
        )
      ),
      body
    )
  );
}

function StudioPanel(props) {
  const t = props.t;
  const close = typeof props.close === 'function' ? props.close : function () {};
  return h('div', { className: 'dws-page' },
    h('div', { className: 'dws-row', style: { marginBottom: 16 } },
      h('h1', { style: { fontSize: 20, margin: 0, color: 'var(--dsw-alias-label-primary)' } }, t('title')),
      h('button', { type: 'button', className: 'dws-btn dws-btn--ghost', style: { marginLeft: 'auto' }, onClick: close }, t('closePanel'))
    ),
    h(SettingsCard, { t: t, controller: props.controller, bare: true })
  );
}

function makeSettingsPage(deps) {
  return function SettingsPage() {
    return h('div', { className: 'dws-settingsPage' },
      h(SettingsCard, { t: deps.t, controller: deps.controller, bare: true })
    );
  };
}

/* Plugin exports and slot registrations. */
exports.name = PLUGIN_ID;
exports.inject = ['slots', 'locale', 'layout', 'theme'];

exports.apply = function apply(ctx) {
  try { if (typeof document !== 'undefined' && /^DWS/.test(document.title)) document.title = 'DeepSeek Harness'; } catch (err) {}
  const warn = function () {
    try {
      if (ctx && ctx.logger && typeof ctx.logger.warn === 'function') ctx.logger.warn.apply(ctx.logger, arguments);
      if (typeof console !== 'undefined' && typeof console.warn === 'function') console.warn.apply(console, arguments);
    } catch (err) { /* logging must never break activation */ }
  };

  let store;
  try { store = createStore(loadSettings()); }
  catch (err) { warn('[dsh-wallpaper-studio] load settings failed', err); store = createStore(Object.assign({}, DEFAULT_SETTINGS)); }

  const themeService = (function () {
    try { return typeof ctx.get === 'function' ? ctx.get('theme') : null; } catch (err) { return null; }
  })();
  try { document.documentElement.setAttribute('data-dws-debug', JSON.stringify({ hasTheme: !!themeService, keys: themeService ? Object.keys(themeService).slice(0, 20) : [], hasOverride: !!(themeService && typeof themeService.overrideTokens === 'function') })); } catch (e) {}

  const controller = createController(store, { warn: warn });
  const t = typeof ctx.locale.bind === 'function' ? ctx.locale.bind(NS) : function (key) { return key; };

  /* 1) Locale first, so labels resolve from the very first projection. */
  ctx.effect(function () {
    return ctx.locale.register(NS, { zh: zh, en: en });
  }, 'dsh-wallpaper-studio:locale');

  function layoutService() {
    try { return typeof ctx.get === 'function' ? ctx.get('layout') : null; } catch (err) { return null; }
  }
  function openPanel() {
    try { const l = layoutService(); if (l && typeof l.selectPanel === 'function') l.selectPanel(PANEL_ID); } catch (err) {}
  }
  function closePanel() {
    try { const l = layoutService(); if (l && typeof l.selectPanel === 'function') l.selectPanel(null); } catch (err) {}
  }

  /* 2) Static slots: plugin detail page + full console panel.
   * Registered BEFORE any wallpaper side effect so a runtime problem in the
   * engine can never hide the settings card or its off switch. */
  ctx.slots.inject('plugins.bundle.config', function () {
    return ctx.slots.register({ name: 'plugins.bundle.config', key: PLUGIN_ID, locale: NS }, function BundleConfig() {
      const l = layoutService();
      return h(SettingsCard, {
        t: t, controller: controller, bare: true,
        canOpenPanel: !!(l && typeof l.selectPanel === 'function'),
        openPanel: openPanel,
      });
    });
  });

  ctx.slots.inject('main', function () {
    return ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS }, function Panel() {
      return h(StudioPanel, { t: t, controller: controller, close: closePanel });
    });
  });

  const SettingsPage = makeSettingsPage({ t: t, controller: controller });
  const SidebarGlyph = function SidebarGlyph(props) {
    return h(StudioGlyph, { size: (props && props.size) || 16 });
  };

  /* 3) Entry location: both / sidebar only / settings only.
   * At least one entry always remains, so the console is always reachable. */
  let disposeSettings = null;
  let disposeIcon = null;
  let disposeSidebar = null;
  function syncEntryLocations(location) {
    const wantSidebar = location === 'both' || location === 'sidebar';
    const wantSettings = location === 'both' || location === 'settings';
    if (wantSidebar && !disposeSidebar) {
      disposeSidebar = ctx.slots.inject('sidebar.panellist', function () {
        return ctx.slots.register(
          { name: 'sidebar.panellist', id: PANEL_ID, order: 70, label: function () { return t('nav'); }, locale: NS },
          SidebarGlyph
        );
      });
    } else if (!wantSidebar && disposeSidebar) {
      try { disposeSidebar(); } catch (err) { warn('[dsh-wallpaper-studio] sidebar entry dispose failed', err); }
      disposeSidebar = null;
    }
    if (wantSettings && !disposeSettings) {
      disposeSettings = ctx.slots.inject('settings.section', function () {
        return ctx.slots.register(
          { name: 'settings.section', id: NS, order: 30, label: function () { return t('nav'); }, locale: NS },
          SettingsPage
        );
      });
      disposeIcon = ctx.slots.inject('settings.section.icon', function () {
        return ctx.slots.register({ name: 'settings.section.icon', id: NS }, function SectionIcon(props) {
          return h(StudioGlyph, { size: (props && props.size) || 16 });
        });
      });
    } else if (!wantSettings && disposeSettings) {
      try { disposeSettings(); if (disposeIcon) disposeIcon(); } catch (err) { warn('[dsh-wallpaper-studio] settings entry dispose failed', err); }
      disposeSettings = null;
      disposeIcon = null;
    }
  }
  let lastEntryLocation = store.get().entryLocation || 'both';
  ctx.effect(function () {
    syncEntryLocations(lastEntryLocation);
    const unsubscribe = store.subscribe(function () {
      const next = store.get().entryLocation || 'both';
      if (next !== lastEntryLocation) {
        lastEntryLocation = next;
        syncEntryLocations(next);
      }
    });
    return function () {
      try { unsubscribe(); } catch (err) {}
      try { if (disposeSidebar) disposeSidebar(); } catch (err) {}
      try { if (disposeSettings) disposeSettings(); } catch (err) {}
      try { if (disposeIcon) disposeIcon(); } catch (err) {}
      disposeSidebar = null; disposeSettings = null; disposeIcon = null;
    };
  }, 'dsh-wallpaper-studio:entries');

  /* 4) Wallpaper engine is isolated: a failure here is logged, never fatal. */
  ctx.effect(function () {
    try { applyAll(store.get(), themeService, controller); }
    catch (err) { warn('[dsh-wallpaper-studio] apply failed', err); }
    return function () {
      try { teardown(); } catch (err) { warn('[dsh-wallpaper-studio] teardown failed', err); }
    };
  }, 'dsh-wallpaper-studio:apply');

  /* Theme switches change body[data-ds-dark-theme]; re-sync scrim and re-grade.
   * Scheme change is the only signal here, so overrideTokens cannot re-enter. */
  let lastScheme = null;
  if (ctx.on) {
    ctx.on('theme/change', function (snapshot) {
      const scheme = snapshot && snapshot.active ? snapshot.active.colorScheme : null;
      if (themeBusy) return;
      if (scheme && scheme !== lastScheme) {
        lastScheme = scheme;
        try { refreshThemeLayer(store.get(), themeService); applyPatch(store.get(), themeService, controller); }
        catch (err) { warn('[dsh-wallpaper-studio] theme sync failed', err); }
      }
      scheduleForegroundScan();
    });
  }

};
return module.exports; } });
