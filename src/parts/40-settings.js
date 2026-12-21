/* ======================================================================
 * 设置规范化 / 持久化
 * ==================================================================== */

function normMedia(raw) {
  if (!raw || typeof raw !== 'object') return { kind: 'none' };
  const kind = raw.kind;
  if (kind === 'upload') {
    if (typeof raw.blobId !== 'string' || raw.blobId === '') return { kind: 'none' };
    return {
      kind: 'upload',
      blobId: raw.blobId,
      mediaType: raw.mediaType === 'video' ? 'video' : 'image',
      name: typeof raw.name === 'string' ? raw.name.slice(0, 120) : '',
      size: num(raw.size, 0),
      mime: typeof raw.mime === 'string' ? raw.mime.slice(0, 120) : '',
    };
  }
  if (kind === 'url') {
    if (typeof raw.url !== 'string' || raw.url === '') return { kind: 'none' };
    return {
      kind: 'url',
      url: raw.url.slice(0, 2000),
      mediaType: raw.mediaType === 'video' || isVideoUrl(raw.url) ? 'video' : 'image',
    };
  }
  return { kind: 'none' };
}

function normSettings(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const fit = ['cover', 'contain', 'tile'].indexOf(src.fit) >= 0 ? src.fit : 'cover';
  return {
    enabled: src.enabled === undefined ? DEFAULT_SETTINGS.enabled : src.enabled !== false,
    wallOpacity: clamp(num(src.wallOpacity, DEFAULT_SETTINGS.wallOpacity), 0, 100),
    blurPx: clamp(num(src.blurPx, DEFAULT_SETTINGS.blurPx), 0, 40),
    uiBlurPx: clamp(num(src.uiBlurPx, DEFAULT_SETTINGS.uiBlurPx), 0, 40),
    scrim: clamp(num(src.scrim, DEFAULT_SETTINGS.scrim), 0, 100),
    baseAlpha: clamp(num(src.baseAlpha, DEFAULT_SETTINGS.baseAlpha), 0, 100),
    surfaceAlpha: clamp(num(src.surfaceAlpha, DEFAULT_SETTINGS.surfaceAlpha), 0, 100),
    inputAlpha: clamp(num(src.inputAlpha, DEFAULT_SETTINGS.inputAlpha), 0, 100),
    menuAlpha: clamp(num(src.menuAlpha, DEFAULT_SETTINGS.menuAlpha), 0, 100),
    fit: fit,
    media: normMedia(src.media),
  };
}

function loadSettings() {
  if (!HAS_DOM) return normSettings(DEFAULT_SETTINGS);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return normSettings(DEFAULT_SETTINGS);
    return normSettings(JSON.parse(raw));
  } catch (err) {
    return normSettings(DEFAULT_SETTINGS);
  }
}

function saveSettings(settings) {
  if (!HAS_DOM) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    return true;
  } catch (err) {
    /* 隐私模式 / 配额满：内存态仍然生效，但要把失败告诉界面 */
    return false;
  }
}
