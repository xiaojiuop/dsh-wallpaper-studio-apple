/* ======================================================================
 * 应用层：壁纸元素 / token 覆盖（只覆盖透明度，不碰强调色）
 * ==================================================================== */

let layerEl = null;
let videoEl = null;
let visibilityHandler = null;
let objectUrl = null;
let objectKey = null;
let mediaSeq = 0;
let mediaCache = Object.create(null);
let baseColor = '#111318';
let fgTokenNames = null;
let fgObserver = null;
let fgScanTimer = 0;
let glassRootObserver = null;
let glassDialogObserver = null;
let glassDialogEl = null;
let glassRaf = 0;
const fgPatchedRules = [];

function ensureBaseStyle() {
  if (!HAS_DOM) return;
  const existing = document.getElementById(STYLE_ID);
  if (existing) {
    /* HMR / 热更新时旧 <style> 会留着；sheet 变了就刷新，否则新 CSS 永不生效 */
    if (existing.textContent !== SHEET) existing.textContent = SHEET;
    return;
  }
  const el = document.createElement('style');
  el.id = STYLE_ID;
  el.dataset.plugin = PLUGIN_ID;
  el.textContent = SHEET;
  document.head.append(el);
}

function ensureLayer() {
  if (!HAS_DOM) return null;
  if (layerEl && layerEl.isConnected) return layerEl;
  const el = document.createElement('div');
  el.id = LAYER_ID;
  el.dataset.plugin = PLUGIN_ID;
  el.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(el, document.body.firstChild);
  layerEl = el;
  videoEl = null;
  return el;
}

/* 底色 / 面板底色：只用宿主原生的浅深两套值。
 * 插件不再提供主题色设置（强调色已移除），所以这里没有「用户挑的颜色」这条分支，
 * 只为把透明度叠上去需要一对确定的 RGB。 */
function themeModeColor(role, mode) {
  if (role === 'base') return mode === 'dark' ? '#151517' : '#FFFFFF';
  return mode === 'dark' ? '#1B1C1E' : '#FFFFFF';
}

/**
 * 把设置投影成一组 CSS 自定义属性（宿主的设计令牌 alias 层）。
 * 一切与透明度相关的属性都走 alias 层，深色模式单独一组声明，`!important`
 * 只作用在这些变量上，避免和宿主自己的主题表打架。
 */
function modeTokens(settings, mode) {
  const base = themeModeColor('base', mode);
  const panel = themeModeColor('panel', mode);
  /* 主背景蒙层：0% = 不遮底（壁纸从主背景透出来），100% = 完全盖住壁纸。
     注意别写成 1 - x/100，那样默认值 0 会让底板全不透明，壁纸等于白装。 */
  const baseAlpha = clamp(settings.baseAlpha, 0, 100) / 100;
  const sA = clamp(settings.surfaceAlpha, 0, 100) / 100;
  const iA = clamp(settings.inputAlpha, 0, 100) / 100;
  const mA = clamp(settings.menuAlpha, 0, 100) / 100;

  const l2 = mixHex(panel, base, 0.08);
  const l3 = mixHex(panel, base, 0.14);
  const mod = mixHex(panel, base, 0.06);
  const side = mixHex(panel, base, 0.04);
  const overlay = mixHex(panel, base, 0.1);

  const tokens = {
    '--dsw-alias-bg-base': rgba(base, baseAlpha),
    '--dsw-alias-bg-layer-1': rgba(panel, sA),
    '--dsw-alias-bg-layer-2': rgba(l2, sA),
    '--dsw-alias-bg-layer-3': rgba(l3, sA),
    '--dsw-alias-bg-overlay': rgba(overlay, sA),
    '--dsw-alias-bg-module-platform': rgba(mod, sA),
    '--dsw-specific-sidebar-fill': rgba(side, sA),
    '--dsw-specific-bubble': rgba(panel, Math.min(1, sA + 0.06)),
    '--dsw-alias-fill-l1': rgba(mod, sA),
    '--dsw-alias-fill-l2': rgba(overlay, sA),
    '--dsw-specific-menu': rgba(l3, mA),
    '--dsw-menu-surface-fill': rgba(l3, mA),
    '--dsw-specific-input-major': rgba(panel, iA),
  };

  /* 同一批令牌的不透明原色。宿主和插件有时把背景令牌当反色前景用
   * （主按钮文字 color: var(--dsw-alias-bg-layer-1/3)、实心 Tag 的文字用 bg-layer-3），
   * 透明度一叠上去，这些文字就跟着变成半透明，看起来发虚、像变大了。
   * 前景兼容层只把这些前景声明改指到这里的实色，不动背景的透明令牌。 */
  const solid = {
    '--dsw-alias-bg-base': base,
    '--dsw-alias-bg-layer-1': panel,
    '--dsw-alias-bg-layer-2': l2,
    '--dsw-alias-bg-layer-3': l3,
    '--dsw-alias-bg-overlay': overlay,
    '--dsw-alias-bg-module-platform': mod,
    '--dsw-specific-sidebar-fill': side,
    '--dsw-specific-bubble': panel,
    '--dsw-alias-fill-l1': mod,
    '--dsw-alias-fill-l2': overlay,
    '--dsw-specific-menu': l3,
    '--dsw-menu-surface-fill': l3,
    '--dsw-specific-input-major': panel,
  };

  return { base: base, tokens: tokens, solid: solid };
}

function decl(obj) {
  return Object.keys(obj)
    .map(function (k) {
      return k + ':' + obj[k] + '!important';
    })
    .join(';');
}

function solidDecl(obj) {
  return Object.keys(obj)
    .map(function (k) {
      return '--dws-opaque-' + k.slice(2) + ':' + obj[k];
    })
    .join(';');
}

function writeTokens(settings) {
  if (!HAS_DOM) return;
  let el = document.getElementById(TOKENS_STYLE_ID);
  if (!el) {
    el = document.createElement('style');
    el.id = TOKENS_STYLE_ID;
    el.dataset.plugin = PLUGIN_ID;
    document.head.append(el);
  }
  const light = modeTokens(settings, 'light');
  const dark = modeTokens(settings, 'dark');
  baseColor = light.base;
  fgTokenNames = Object.create(null);
  Object.keys(light.tokens).forEach(function (k) {
    fgTokenNames[k] = true;
  });
  el.textContent =
    'body{' +
    decl(light.tokens) +
    ';' +
    solidDecl(light.solid) +
    '}\n' +
    'body[data-ds-dark-theme],body[data-theme="dark"],html[data-theme="dark"] body{' +
    decl(dark.tokens) +
    ';' +
    solidDecl(dark.solid) +
    '}\n' +
    'body[data-ds-dark-theme]{--dws-base-color:' +
    dark.base +
    '}\n';
}
