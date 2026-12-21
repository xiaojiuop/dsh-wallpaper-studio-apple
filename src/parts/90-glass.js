/* ======================================================================
 * 设置卡片按钮透明
 * ----------------------------------------------------------------------
 * 只处理设置弹窗里「计算背景为实色」的按钮 / 链接按钮 / 实心标签：
 * 给它们打上 data-dws-glass，由 SHEET 里的规则改成透明底 + 主题前景色。
 * 已经是半透明令牌底色的按钮不动；开关（role=switch / class 含 switch）不动，
 * 左侧导航也不动，避免选中态失去辨识。弹窗出现与内部变化由 MutationObserver
 * 驱动，rAF 合并扫描，取消常驻轮询。 */

function colorAlpha(value) {
  if (!value) return 0;
  var v = String(value).trim();
  if (v === 'transparent') return 0;
  var slash = v.lastIndexOf('/');
  if (slash !== -1) {
    var part = v.slice(slash + 1).replace(')', '').trim();
    var pct = part.charAt(part.length - 1) === '%';
    var a = parseFloat(part);
    if (isFinite(a)) return pct ? a / 100 : a;
  }
  var m = /^rgba?\(([^)]+)\)$/i.exec(v);
  if (m) {
    var parts = m[1].split(/[,\s]+/).filter(Boolean);
    if (parts.length >= 4) return parseFloat(parts[3]);
    return 1;
  }
  return 1;
}

function clearGlassMarks() {
  if (!HAS_DOM) return;
  var marked = document.querySelectorAll('[' + GLASS_ATTR + ']');
  for (var i = 0; i < marked.length; i++) marked[i].removeAttribute(GLASS_ATTR);
}

function markGlassButtons() {
  if (!HAS_DOM) return;
  var dialog = document.querySelector(SETTINGS_DIALOG_SELECTOR);
  if (!dialog) {
    clearGlassMarks();
    return;
  }
  var nodes = dialog.querySelectorAll('button, a, [role="button"], [data-tone="solid"]');
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var skip = false;
    try {
      if (el.closest('nav')) skip = true;
      if (el.closest('.dws-card,.dws-page')) skip = true;
    } catch (err) {
      /* ignore */
    }
    if (el.getAttribute('role') === 'switch' || /switch/i.test(String(el.className || ''))) skip = true;
    if (skip || !el.getClientRects().length) {
      if (el.hasAttribute(GLASS_ATTR)) el.removeAttribute(GLASS_ATTR);
      continue;
    }
    if (el.hasAttribute(GLASS_ATTR)) continue;
    var cs = window.getComputedStyle(el);
    var solidBg = colorAlpha(cs.backgroundColor) >= 0.85;
    var hasBgImage = cs.backgroundImage && cs.backgroundImage !== 'none';
    if (solidBg || hasBgImage) el.setAttribute(GLASS_ATTR, '1');
  }
}

function startGlassButtons() {
  if (!HAS_DOM) return;
  markGlassButtons();
  if (!glassRootObserver && document.body && typeof MutationObserver !== 'undefined') {
    glassRootObserver = new MutationObserver(scheduleGlassMark);
    glassRootObserver.observe(document.body, { childList: true });
  }
}

function bindGlassDialog(dialog) {
  if (glassDialogObserver) {
    glassDialogObserver.disconnect();
    glassDialogObserver = null;
  }
  glassDialogEl = dialog;
  if (dialog && typeof MutationObserver !== 'undefined') {
    glassDialogObserver = new MutationObserver(scheduleGlassMark);
    glassDialogObserver.observe(dialog, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style', 'data-tone'],
    });
  }
}

function scheduleGlassMark() {
  if (glassRaf) return;
  const run = function () {
    glassRaf = 0;
    const dialog = document.querySelector(SETTINGS_DIALOG_SELECTOR);
    if (dialog !== glassDialogEl) bindGlassDialog(dialog);
    markGlassButtons();
  };
  if (typeof requestAnimationFrame === 'function') glassRaf = requestAnimationFrame(run);
  else glassRaf = setTimeout(run, 16);
}

function stopGlassButtons() {
  if (glassRootObserver) {
    glassRootObserver.disconnect();
    glassRootObserver = null;
  }
  if (glassDialogObserver) {
    glassDialogObserver.disconnect();
    glassDialogObserver = null;
  }
  glassDialogEl = null;
  if (glassRaf) {
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(glassRaf);
    else clearTimeout(glassRaf);
    glassRaf = 0;
  }
  clearGlassMarks();
}

function stopVideo() {
  if (videoEl) {
    try {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      videoEl.remove();
    } catch (err) {
      /* ignore */
    }
    videoEl = null;
  }
}

function revokeOne(key) {
  const url = mediaCache[key];
  if (!url) return;
  try {
    URL.revokeObjectURL(url);
  } catch (err) {
    /* ignore */
  }
  delete mediaCache[key];
}

function revokeAll() {
  Object.keys(mediaCache).forEach(revokeOne);
  mediaCache = Object.create(null);
  objectUrl = null;
  objectKey = null;
}

function mediaUrlFor(settings) {
  const media = settings.media;
  if (!media || media.kind !== 'upload') return Promise.resolve(null);
  if (mediaCache[media.blobId]) return Promise.resolve(mediaCache[media.blobId]);
  return idbGet(media.blobId)
    .then(function (blob) {
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      mediaCache[media.blobId] = url;
      return url;
    })
    .catch(function () {
      return null;
    });
}

function syncMedia(settings) {
  if (!HAS_DOM) return;
  const layer = ensureLayer();
  if (!layer) return;
  const seq = (mediaSeq += 1);
  const media = settings.media;

  if (!media || media.kind === 'none') {
    layer.removeAttribute('data-video');
    layer.style.setProperty('--dws-bg-image', 'none');
    stopVideo();
    return;
  }

  const settle = function (url, mediaType) {
    if (seq !== mediaSeq) return;
    if (!url) {
      layer.removeAttribute('data-video');
      layer.style.setProperty('--dws-bg-image', 'none');
      return;
    }
    if (mediaType === 'video') {
      layer.style.setProperty('--dws-bg-image', 'none');
      if (!videoEl) {
        videoEl = document.createElement('video');
        videoEl.muted = true;
        videoEl.loop = true;
        videoEl.autoplay = true;
        videoEl.playsInline = true;
        videoEl.setAttribute('playsinline', '');
        videoEl.setAttribute('muted', '');
        videoEl.setAttribute('aria-hidden', 'true');
        layer.append(videoEl);
        if (!visibilityHandler && typeof document.addEventListener === 'function') {
          visibilityHandler = function () {
            if (!videoEl) return;
            const reduce =
              typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (document.hidden || reduce) {
              videoEl.pause();
              return;
            }
            const p = videoEl.play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
          };
          document.addEventListener('visibilitychange', visibilityHandler);
        }
      }
      if (videoEl.getAttribute('src') !== url) {
        videoEl.setAttribute('src', url);
        visibilityHandler();
      }
      layer.setAttribute('data-video', '');
    } else {
      layer.removeAttribute('data-video');
      stopVideo();
      layer.style.setProperty('--dws-bg-image', 'url("' + escapeUrl(url) + '")');
    }
  };

  if (media.kind === 'url') {
    settle(media.url, media.mediaType);
    return;
  }

  mediaUrlFor(settings).then(function (url) {
    if (seq !== mediaSeq) return;
    objectUrl = url;
    objectKey = media.blobId;
    settle(url, media.mediaType);
  });
}

function applyFit(settings) {
  if (!HAS_DOM) return;
  const layer = layerEl;
  if (!layer) return;
  if (settings.fit === 'contain') {
    layer.style.setProperty('--dws-fit', 'contain');
    layer.style.setProperty('--dws-repeat', 'no-repeat');
  } else if (settings.fit === 'tile') {
    layer.style.setProperty('--dws-fit', 'auto');
    layer.style.setProperty('--dws-repeat', 'repeat');
  } else {
    layer.style.setProperty('--dws-fit', 'cover');
    layer.style.setProperty('--dws-repeat', 'no-repeat');
  }
}

function applyAll(settings) {
  if (!HAS_DOM) return;
  ensureBaseStyle();
  if (!settings.enabled) {
    teardown();
    return;
  }
  const layer = ensureLayer();
  if (!layer) return;
  document.documentElement.setAttribute('data-dws-active', '');
  writeTokens(settings);
  startForegroundCompat();
  startGlassButtons();
  applyWallpaperVars(settings);
  applyFit(settings);
  syncMedia(settings);
}

function applyWallpaperVars(settings) {
  if (!HAS_DOM || !document.body) return;
  const body = document.body;
  body.style.setProperty('--dws-wall-opacity', String(clamp(settings.wallOpacity, 0, 100) / 100));
  body.style.setProperty('--dws-blur', clamp(settings.blurPx, 0, 40) + 'px');
  body.style.setProperty('--dws-ui-blur', clamp(settings.uiBlurPx, 0, 40) + 'px');
  body.style.setProperty('--dws-scrim', String(clamp(settings.scrim, 0, 100) / 100));
  body.style.setProperty('--dws-base-color', baseColor);
}

function applyPatch(previous, next) {
  if (!HAS_DOM) return;
  if (!next.enabled) {
    teardown();
    return;
  }
  if (!previous || !previous.enabled || !layerEl || !document.documentElement.hasAttribute('data-dws-active')) {
    applyAll(next);
    return;
  }
  const effectKeys = ['wallOpacity', 'blurPx', 'uiBlurPx', 'scrim'];
  const tokenKeys = ['baseAlpha', 'surfaceAlpha', 'inputAlpha', 'menuAlpha'];
  const tokenChanged = tokenKeys.some(function (key) {
    return previous[key] !== next[key];
  });
  if (tokenChanged) {
    writeTokens(next);
    startForegroundCompat();
  }
  if (
    tokenChanged ||
    effectKeys.some(function (key) {
      return previous[key] !== next[key];
    })
  ) {
    applyWallpaperVars(next);
  }
  if (previous.fit !== next.fit) applyFit(next);
  if (previous.media !== next.media) syncMedia(next);
}

function teardown() {
  if (!HAS_DOM) return;
  stopForegroundCompat();
  stopGlassButtons();
  stopVideo();
  if (visibilityHandler && typeof document.removeEventListener === 'function') {
    document.removeEventListener('visibilitychange', visibilityHandler);
  }
  visibilityHandler = null;
  revokeAll();
  const prev = layerEl;
  layerEl = null;
  mediaSeq += 1;
  if (prev && prev.parentNode) prev.parentNode.removeChild(prev);
  const tokens = document.getElementById(TOKENS_STYLE_ID);
  if (tokens) tokens.remove();
  document.documentElement.removeAttribute('data-dws-active');
  const body = document.body;
  if (body) {
    body.style.removeProperty('--dws-wall-opacity');
    body.style.removeProperty('--dws-blur');
    body.style.removeProperty('--dws-ui-blur');
    body.style.removeProperty('--dws-scrim');
    body.style.removeProperty('--dws-base-color');
  }
}
