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
