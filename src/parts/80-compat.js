/* ======================================================================
 * 前景色兼容层
 * ----------------------------------------------------------------------
 * 壁纸为了透明，把 --dsw-alias-bg-* 等背景令牌改成 rgba(..., 低透明度)。
 * 宿主和插件的主按钮、实心标签会把同一个令牌当「反色文字」用；令牌一变透明，
 * 文字颜色也跟着半透明，在设置卡片里表现为字发虚 / 看起来变大。
 *
 * 做法：遍历所有已注入样式表，只把「前景属性里引用被覆盖令牌」的声明改指向
 * --dws-opaque-* 实色变量；背景声明保持原样，所以面板、输入框、按钮底仍然透明。
 * 直接改 CSSOM 声明而不是追加 !important 覆盖，保持原有选择器优先级与级联顺序。
 * 新样式注入时由 head 的 MutationObserver 补扫；卸载 / 关闭壁纸时逐条还原。
 * ==================================================================== */

function foregroundOpaqueValue(value) {
  if (!fgTokenNames || typeof value !== 'string') return value;
  return value.replace(FOREGROUND_TOKEN_REF, function (m, name) {
    return fgTokenNames[name] ? 'var(--dws-opaque-' + name.slice(2) : m;
  });
}

function patchForegroundStyle(style) {
  if (!style) return;
  for (var i = 0; i < FOREGROUND_PROPS.length; i++) {
    var prop = FOREGROUND_PROPS[i];
    var value = style.getPropertyValue(prop);
    if (!value || value.indexOf('var(') === -1) continue;
    var next = foregroundOpaqueValue(value);
    if (next === value) continue;
    fgPatchedRules.push({
      style: style,
      prop: prop,
      value: value,
      priority: style.getPropertyPriority(prop),
    });
    style.setProperty(prop, next, style.getPropertyPriority(prop));
  }
}

function patchForegroundRules(list) {
  if (!list) return;
  for (var i = 0; i < list.length; i++) {
    var rule = list[i];
    if (rule.style) patchForegroundStyle(rule.style);
    if (rule.cssRules && rule.cssRules.length) patchForegroundRules(rule.cssRules);
  }
}

function scanForegroundTokens() {
  if (!HAS_DOM || !fgTokenNames) return;
  var sheets = [];
  var i;
  for (i = 0; i < document.styleSheets.length; i++) sheets.push(document.styleSheets[i]);
  if (document.adoptedStyleSheets) {
    for (i = 0; i < document.adoptedStyleSheets.length; i++) sheets.push(document.adoptedStyleSheets[i]);
  }
  for (i = 0; i < sheets.length; i++) {
    var sheet = sheets[i];
    var owner = sheet.ownerNode;
    if (owner && owner.dataset && owner.dataset.plugin === PLUGIN_ID) continue;
    try {
      patchForegroundRules(sheet.cssRules);
    } catch (err) {
      /* 跨源样式表读不到 cssRules，跳过 */
    }
  }
}

function scheduleForegroundScan() {
  if (!HAS_DOM || fgScanTimer) return;
  fgScanTimer = setTimeout(function () {
    fgScanTimer = 0;
    scanForegroundTokens();
  }, 80);
}

function startForegroundCompat() {
  if (!HAS_DOM) return;
  scanForegroundTokens();
  if (!fgObserver && typeof MutationObserver !== 'undefined' && document.head) {
    fgObserver = new MutationObserver(function () {
      scheduleForegroundScan();
    });
    fgObserver.observe(document.head, { childList: true, subtree: true, characterData: true });
  }
}

function restoreForegroundTokens() {
  for (var i = fgPatchedRules.length - 1; i >= 0; i--) {
    var entry = fgPatchedRules[i];
    try {
      entry.style.setProperty(entry.prop, entry.value, entry.priority);
    } catch (err) {
      /* 样式表已销毁，无需还原 */
    }
  }
  fgPatchedRules.length = 0;
}

function stopForegroundCompat() {
  if (fgObserver) {
    fgObserver.disconnect();
    fgObserver = null;
  }
  if (fgScanTimer) {
    clearTimeout(fgScanTimer);
    fgScanTimer = 0;
  }
  restoreForegroundTokens();
}
