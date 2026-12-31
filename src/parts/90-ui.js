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