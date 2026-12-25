/* ======================================================================
 * 状态仓库 + 控制器
 * ==================================================================== */

function createStore(initial) {
  let snap = Object.freeze(initial);
  const listeners = new Set();
  return {
    get: function () {
      return snap;
    },
    set: function (next) {
      snap = Object.freeze(next);
      listeners.forEach(function (fn) {
        try {
          fn();
        } catch (err) {
          /* ignore */
        }
      });
    },
    subscribe: function (fn) {
      listeners.add(fn);
      return function () {
        listeners.delete(fn);
      };
    },
  };
}

function createController(store, opts) {
  const options = opts || {};
  const saveStore = createStore({ ok: true, at: 0 });
  let uploadSeq = 0;
  const markSave = function (ok) {
    saveStore.set({ ok: ok === true, at: Date.now() });
  };
  const commit = function (next) {
    const normalized = normSettings(next);
    const previous = store.get();
    store.set(normalized);
    markSave(saveSettings(normalized));
    try {
      applyPatch(previous, normalized);
    } catch (err) {
      if (options.warn) options.warn('[dsh-wallpaper-studio] apply failed', err);
    }
    /* 切走某个上传壁纸时把它从 IndexedDB 里清掉，避免素材越积越多 */
    if (
      previous &&
      previous.media &&
      previous.media.kind === 'upload' &&
      previous.media.blobId &&
      !(normalized.media.kind === 'upload' && normalized.media.blobId === previous.media.blobId)
    ) {
      revokeOne(previous.media.blobId);
      idbDelete(previous.media.blobId);
    }
    return normalized;
  };

  return {
    getSnapshot: store.get,
    subscribe: store.subscribe,
    saveState: {
      getSnapshot: saveStore.get,
      subscribe: saveStore.subscribe,
    },
    save: function () {
      const ok = saveSettings(store.get());
      markSave(ok);
      return ok;
    },
    patch: function (patch) {
      const current = store.get();
      const next = Object.assign({}, current, patch);
      return commit(next);
    },
    setMedia: function (media) {
      return this.patch({ media: media });
    },
    upload: function (file) {
      const self = this;
      if (!file) return Promise.resolve({ ok: false, reason: 'emptyFile' });
      const mediaType = fileKind(file);
      if (!mediaType) return Promise.resolve({ ok: false, reason: 'unsupportedType' });
      const size = num(file.size, 0);
      if (size <= 0) return Promise.resolve({ ok: false, reason: 'emptyFile' });
      if (size > (mediaType === 'video' ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES)) {
        return Promise.resolve({ ok: false, reason: 'fileTooLarge' });
      }
      const token = ++uploadSeq;
      const blobId = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      return idbPut(blobId, file)
        .then(function () {
          if (token !== uploadSeq) {
            idbDelete(blobId);
            return { ok: false, reason: 'superseded' };
          }
          self.setMedia({
            kind: 'upload',
            blobId: blobId,
            mediaType: mediaType,
            name: file.name || '',
            size: size,
            mime: String(file.type || ''),
          });
          return { ok: true };
        })
        .catch(function (err) {
          if (options.warn) options.warn('[dsh-wallpaper-studio] storing wallpaper failed', err);
          return { ok: false, reason: 'storageFailed' };
        });
    },
    clearMedia: function () {
      const current = store.get();
      if (current.media && current.media.kind === 'upload' && current.media.blobId) {
        revokeOne(current.media.blobId);
        idbDelete(current.media.blobId);
      }
      return this.patch({ media: { kind: 'none' } });
    },
    reset: function () {
      return commit(Object.assign({}, DEFAULT_SETTINGS));
    },
  };
}
