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
