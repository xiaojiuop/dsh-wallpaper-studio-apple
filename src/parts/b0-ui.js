/* ======================================================================
 * 界面：设置卡片
 * ==================================================================== */

/* 进度条控件：标签 + 可直接输入的数字框 + 一条进度条。
 *
 * 三条通路都写同一份设置、都即时生效：
 *  - 输入框：边打字边应用（打到一半的 "1" 也会立刻把进度挪到 1），失焦后回填规范值；
 *  - 进度条：点任意位置、按住拖动都能改；
 *  - 轨道获得焦点后：方向键 ±step，Home / End 到两端。
 *
 * 输入框保存的是「草稿字符串」而不是数值，否则输入 "12" 的中途会被
 * clamp 回写覆盖成 "1" → "2"，光标位置就跳了。
 */
function ProgressField(props) {
  const min = typeof props.min === 'number' ? props.min : 0;
  const max = typeof props.max === 'number' ? props.max : 100;
  const step = props.step || 1;
  const unit = props.unit === undefined ? '%' : props.unit;
  const value = clamp(num(props.value, min), min, max);

  const [draft, setDraft] = React.useState(String(value));
  const [editing, setEditing] = React.useState(false);
  const trackRef = React.useRef(null);
  const draggingRef = React.useRef(false);
  /* 事件处理函数闭包里的 props.value 是「上次渲染时」的值。连按方向键、或者
     拖动时宿主还没重渲染，用它算下一步就会从旧值出发（48 → 49 → 49）。
     这里始终记一份最新的值，处理函数一律读它。 */
  const latestRef = React.useRef(value);
  latestRef.current = value;

  /* 外部改值（恢复默认、拖进度条）时同步输入框；正在打字时不打断用户。 */
  React.useEffect(
    function () {
      if (!editing) setDraft(String(value));
    },
    [value, editing]
  );

  const snap = function (v) {
    const n = Math.round(clamp(num(v, min), min, max) / step) * step;
    return clamp(n, min, max);
  };

  const apply = function (v) {
    const next = snap(v);
    const prev = latestRef.current;
    latestRef.current = next;
    if (next !== prev) props.onChange(next);
    return next;
  };

  /* 指针位置 → 0..1 的比例 */
  const ratioAt = function (clientX) {
    const el = trackRef.current;
    if (!el || typeof el.getBoundingClientRect !== 'function') return null;
    const rect = el.getBoundingClientRect();
    const width = rect && rect.width;
    if (!width) return null;
    const x = (typeof clientX === 'number' ? clientX : rect.left) - rect.left;
    return clamp(x / width, 0, 1);
  };

  const seekTo = function (clientX) {
    const ratio = ratioAt(clientX);
    if (ratio === null) return;
    apply(min + ratio * (max - min));
  };

  const onTrackDown = function (e) {
    draggingRef.current = true;
    if (e && e.currentTarget && typeof e.currentTarget.setPointerCapture === 'function' && e.pointerId !== undefined) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch (err) {
        /* 捕获失败不影响点按，仍旧按坐标算 */
      }
    }
    seekTo(e && e.clientX);
  };

  const onTrackMove = function (e) {
    if (!draggingRef.current) return;
    seekTo(e && e.clientX);
  };

  const endDrag = function () {
    draggingRef.current = false;
  };

  const onTrackKey = function (e) {
    const key = e && e.key;
    /* 一律从 latestRef 出发，别用闭包里的 value：连按时它还是上一帧的旧值 */
    if (key === 'ArrowLeft' || key === 'ArrowDown') {
      e.preventDefault();
      apply(latestRef.current - step);
    } else if (key === 'ArrowRight' || key === 'ArrowUp') {
      e.preventDefault();
      apply(latestRef.current + step);
    } else if (key === 'Home') {
      e.preventDefault();
      apply(min);
    } else if (key === 'End') {
      e.preventDefault();
      apply(max);
    }
  };

  const pct = max === min ? 0 : ((value - min) / (max - min)) * 100;

  return h(
    'div',
    { className: 'dws-prog' },
    h(
      'div',
      { className: 'dws-prog__top' },
      h('span', { className: 'dws-prog__label', title: props.label }, props.label),
      h(
        'span',
        { className: 'dws-prog__box' },
        h('input', {
          className: 'dws-prog__input',
          type: 'number',
          inputMode: 'numeric',
          min: min,
          max: max,
          step: step,
          value: draft,
          'aria-label': props.label,
          onFocus: function () {
            setEditing(true);
          },
          onBlur: function () {
            setEditing(false);
            /* 失焦时把 「空 / 非法 / 越界」 的草稿收成规范值 */
            const parsed = snap(draft === '' ? min : draft);
            setDraft(String(parsed));
            if (parsed !== value) props.onChange(parsed);
          },
          onChange: function (e) {
            const raw = e.target.value;
            setDraft(raw);
            if (raw === '') return;
            if (!Number.isFinite(Number(raw))) return;
            apply(raw);
          },
        }),
        h('span', { className: 'dws-prog__unit' }, unit)
      )
    ),
    h(
      'div',
      {
        className: 'dws-prog__track',
        ref: trackRef,
        role: 'slider',
        tabIndex: 0,
        'aria-label': props.label,
        'aria-valuemin': min,
        'aria-valuemax': max,
        'aria-valuenow': value,
        'aria-valuetext': value + unit,
        onPointerDown: onTrackDown,
        onPointerMove: onTrackMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        onPointerLeave: endDrag,
        onKeyDown: onTrackKey,
      },
      h('span', { className: 'dws-prog__fill', style: { width: pct + '%' } }),
      h('span', { className: 'dws-prog__thumb', style: { left: pct + '%' } })
    ),
    h(
      'div',
      { className: 'dws-prog__foot' },
      h('span', null, min + unit),
      h('span', null, max + unit)
    )
  );
}

/* 只在自动保存失败时说一句：正常情况下这里什么都不渲染，避免界面上堆状态文案。 */
function SaveStatus(props) {
  const t = props.t;
  const controller = props.controller;
  const save = React.useSyncExternalStore(controller.saveState.subscribe, controller.saveState.getSnapshot);
  if (save && save.ok === false) {
    return h('span', { className: 'dws-note dws-note--warn' }, t('saveFailedDetail'));
  }
  return null;
}

/* 当前壁纸的实时缩略图：上传素材复用底层 objectURL；URL 素材先预检图片，
   视频由 video 元素的 loadeddata / error 事件回写状态。 */
function WallpaperPreview(props) {
  const t = props.t;
  const media = props.media || { kind: 'none' };
  const kind = media.kind;
  const blobId = media.blobId || '';
  const mediaUrl = kind === 'url' ? String(media.url || '') : '';
  const isVideo = media.mediaType === 'video';
  const [src, setSrc] = React.useState('');
  const [status, setStatus] = React.useState('ready');

  React.useEffect(
    function () {
      let alive = true;
      if (kind === 'none') {
        setSrc('');
        setStatus('ready');
        return function () {
          alive = false;
        };
      }
      setStatus('loading');
      if (kind === 'url') {
        setSrc(mediaUrl);
        if (!isVideo && typeof Image !== 'undefined') {
          const img = new Image();
          img.onload = function () {
            if (alive) setStatus('ready');
          };
          img.onerror = function () {
            if (alive) setStatus('error');
          };
          img.src = mediaUrl;
        } else if (!isVideo) {
          setStatus('ready');
        }
        return function () {
          alive = false;
        };
      }
      if (kind !== 'upload') {
        setSrc('');
        setStatus('ready');
        return function () {
          alive = false;
        };
      }
      mediaUrlFor(props.settings).then(function (url) {
        if (!alive) return;
        if (!url) {
          setSrc('');
          setStatus('missing');
          return;
        }
        setSrc(url);
        if (!isVideo && typeof Image !== 'undefined') {
          const img = new Image();
          img.onload = function () {
            if (alive) setStatus('ready');
          };
          img.onerror = function () {
            if (alive) setStatus('error');
          };
          img.src = url;
        } else {
          setStatus(isVideo ? 'loading' : 'ready');
        }
      });
      return function () {
        alive = false;
      };
    },
    [kind, blobId, mediaUrl, isVideo]
  );

  const tag = h(
    'div',
    { className: 'dws-preview__tag' },
    kind === 'upload'
      ? isVideo
        ? t('uploadVideo')
        : t('uploadImage')
      : kind === 'url'
      ? 'URL'
      : t('none')
  );

  if (kind === 'none') {
    return h('div', { className: 'dws-preview' }, h('span', { className: 'dws-preview__none' }, t('none')));
  }
  if (status === 'error') {
    return h('div', { className: 'dws-preview' }, h('span', { className: 'dws-preview__none' }, t('loadFailed')));
  }
  if (status === 'missing') {
    return h('div', { className: 'dws-preview' }, h('span', { className: 'dws-preview__none' }, t('fileMissing')));
  }
  if (!src) {
    return h('div', { className: 'dws-preview' }, h('span', { className: 'dws-preview__none' }, t('loading')));
  }
  if (isVideo) {
    return h(
      'div',
      { className: 'dws-preview' },
      h('video', {
        className: 'dws-preview__media',
        src: src,
        muted: true,
        loop: true,
        autoPlay: true,
        playsInline: true,
        'aria-hidden': 'true',
        onLoadedData: function () {
          setStatus('ready');
        },
        onError: function () {
          setStatus('error');
        },
      }),
      tag
    );
  }
  return h(
    'div',
    { className: 'dws-preview' },
    h('div', { className: 'dws-preview__media', style: { backgroundImage: 'url("' + escapeUrl(src) + '")' } }),
    tag
  );
}

/* 错误边界：设置卡片里任何一段子树抛错都不该让整张卡片从宿主页面上
 * 消失（React 里子树抛错会连父树一起卸载）。 */
class Boundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error: error };
  }

  componentDidCatch(error) {
    if (typeof console !== 'undefined') {
      console.warn('[dsh-wallpaper-studio] section failed', error);
    }
  }

  render() {
    if (this.state.error) {
      return h(
        'div',
        { className: 'dws-note dws-note--warn' },
        (this.props.label || 'section') + ': ' + String(this.state.error && this.state.error.message)
      );
    }
    return this.props.children;
  }
}

/* 壁纸图标：圆角画框 + 山脊 + 太阳。侧栏入口、卡片按钮、面板标题共用。 */
function StudioGlyph(props) {
  const size = props.size || 18;
  return h(
    'svg',
    {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      'aria-hidden': 'true',
      focusable: 'false',
    },
    h('rect', {
      x: 3.6,
      y: 4.6,
      width: 16.8,
      height: 14.8,
      rx: 3,
      stroke: 'currentColor',
      strokeWidth: 1.6,
    }),
    h('circle', { cx: 8.9, cy: 9.7, r: 1.55, fill: 'currentColor' }),
    h('path', {
      d: 'M4.8 17.5l3.8-4.2a1.3 1.3 0 0 1 1.9 0l2.3 2.6 1.5-1.6a1.3 1.3 0 0 1 1.9 0l3.7 3.8',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    })
  );
}

function FitControl(props) {
  const t = props.t;
  const state = props.state;
  const patch = props.patch;
  const items = [
    { id: 'cover', label: t('fitCover') },
    { id: 'contain', label: t('fitContain') },
    { id: 'tile', label: t('fitTile') },
  ];
  return h(
    'div',
    { className: 'dws-segment', role: 'radiogroup', 'aria-label': t('fit') },
    items.map(function (item) {
      const active = state.fit === item.id;
      return h(
        'button',
        {
          type: 'button',
          key: item.id,
          className: 'dws-segment__item' + (active ? ' is-active' : ''),
          role: 'radio',
          'aria-checked': active ? 'true' : 'false',
          onClick: function () {
            if (!active) patch({ fit: item.id });
          },
        },
        item.label
      );
    })
  );
}

function ScenePresets(props) {
  const t = props.t;
  const state = props.state;
  const patch = props.patch;
  return h(
    'div',
    { className: 'dws-scene', role: 'group', 'aria-label': t('scenePresets') },
    SCENES.map(function (scene) {
      const active = sceneMatches(state, scene);
      return h(
        'button',
        {
          type: 'button',
          key: scene.id,
          className: 'dws-scene__item' + (active ? ' is-active' : ''),
          'aria-pressed': active ? 'true' : 'false',
          onClick: function () {
            patch(scene.values);
          },
        },
        t(scene.label)
      );
    })
  );
}

function ConfigActions(props) {
  const t = props.t;
  const controller = props.controller;
  const [msg, setMsg] = React.useState(null);

  const exportConfig = function () {
    try {
      const text = JSON.stringify(normSettings(controller.getSnapshot()), null, 2);
      const blob = new Blob([text], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dsh-wallpaper-studio.json';
      a.click();
      URL.revokeObjectURL(url);
      setMsg({ text: t('configExported'), bad: false });
    } catch (err) {
      setMsg({ text: t('importFailed'), bad: true });
    }
  };

  const importConfig = function () {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = function () {
      const file = input.files && input.files[0];
      if (!file) return;
      file
        .text()
        .then(function (text) {
          const parsed = JSON.parse(text);
          controller.patch(parsed);
          setMsg({ text: t('configImported'), bad: false });
        })
        .catch(function () {
          setMsg({ text: t('importFailed'), bad: true });
        });
    };
    input.click();
  };

  return h(
    'div',
    { className: 'dws-configRow' },
    h('button', { type: 'button', className: 'dws-btn', onClick: exportConfig }, t('exportConfig')),
    h('button', { type: 'button', className: 'dws-btn', onClick: importConfig }, t('importConfig')),
    msg ? h('span', { className: 'dws-note' + (msg.bad ? ' dws-note--warn' : '') }, msg.text) : null
  );
}

function SettingsCard(props) {
  const t = props.t;
  const controller = props.controller;
  const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const [open, setOpen] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [url, setUrl] = React.useState('');
  const [flash, setFlash] = React.useState(null);
  const flashTimer = React.useRef(null);

  const patch = function (p) {
    controller.patch(p);
  };

  const flashMsg = function (msg, bad, where) {
    setFlash({ text: msg, bad: bad === true, where: where || 'wallpaper' });
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(function () {
      setFlash(null);
    }, 2200);
  };

  React.useEffect(function () {
    return function () {
      if (flashTimer.current) window.clearTimeout(flashTimer.current);
    };
  }, []);

  const pick = function (accept) {
    return new Promise(function (resolve) {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = accept;
      input.onchange = function () {
        resolve(input.files && input.files[0] ? input.files[0] : null);
      };
      input.click();
    });
  };

  const upload = function (accept) {
    pick(accept).then(function (file) {
      if (!file) return;
      setBusy(true);
      controller.upload(file).then(function (result) {
        setBusy(false);
        if (!result || result.ok) return;
        if (result.reason === 'superseded') return;
        const map = {
          fileTooLarge: 'fileTooLarge',
          unsupportedType: 'unsupportedType',
          emptyFile: 'emptyFile',
          storageFailed: 'storageFailed',
        };
        flashMsg(t(map[result.reason] || 'uploadFailed'), true, 'wallpaper');
      });
    });
  };

  const media = state.media || { kind: 'none' };
  const currentName =
    media.kind === 'upload'
      ? (media.name || t('current')) + (num(media.size, 0) > 0 ? ' · ' + formatBytes(media.size) : '')
      : media.kind === 'url'
      ? media.url
      : t('none');
  const bare = props.bare === true;

  return h(
    'div',
    { className: 'dws-card' + (bare ? ' dws-card--bare' : '') },
    bare
      ? null
      : h(
      'div',
      {
        className: 'dws-head',
        onClick: function () {
          setOpen(!open);
        },
      },
      h('span', { className: 'dws-head__mark' }, h(StudioGlyph, { size: 22 })),
      h(
        'div',
        { className: 'dws-head__tt' },
        h('span', { className: 'dws-head__title' }, t('nav')),
        h('span', { className: 'dws-head__sub' }, t('subtitle'))
      ),
      h(
        'div',
        { className: 'dws-head__right' },
        props.canOpenPanel && typeof props.openPanel === 'function'
          ? h(
              'button',
              {
                type: 'button',
                className: 'dws-openbtn',
                title: t('openPanel'),
                'aria-label': t('openPanel'),
                onClick: function (e) {
                  e.stopPropagation();
                  props.openPanel();
                },
              },
              h(StudioGlyph, { size: 14 }),
              h('span', null, t('panelShort'))
            )
          : null,
        h(
          'button',
          {
            type: 'button',
            className: 'dws-switch' + (state.enabled ? ' is-on' : ''),
            role: 'switch',
            'aria-checked': state.enabled ? 'true' : 'false',
            'aria-label': t('toggle'),
            onClick: function (e) {
              e.stopPropagation();
              patch({ enabled: !state.enabled });
            },
          },
          h('span', { className: 'dws-switch__knob' })
        )
      )
    ),
    open || bare
      ? h(
          'div',
          { className: 'dws-body' },
          !state.enabled && !bare
            ? h(
                'div',
                { className: 'dws-offBanner' },
                h('span', null, t('offHint')),
                h(
                  'button',
                  { type: 'button', className: 'dws-btn dws-btn--primary', onClick: function () { patch({ enabled: true }); } },
                  t('enableWallpaper')
                )
              )
            : null,

          /* ---- 1) 壁纸：左预览，右动作 ---- */
          h(
            'div',
            { className: 'dws-sec' },
          h(
            'div',
            { className: 'dws-sec__title' },
            t('secWallpaper'),
              h(
                'span',
                { className: 'dws-sec__meta' },
                (busy ? t('loading') : t('current') + '：' + currentName).slice(0, 60)
              )
            ),
            h(
              'div',
              { className: 'dws-pick' },
              h('div', { className: 'dws-pick__left' }, h(WallpaperPreview, { t: t, media: media, settings: state })),
              h(
                'div',
                { className: 'dws-pick__right' },
                h(
                  'div',
                  { className: 'dws-pick__actions' },
                  h(
                    'button',
                    { type: 'button', className: 'dws-btn', onClick: function () { upload('image/*'); } },
                    t('uploadImage')
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'dws-btn', onClick: function () { upload('video/*'); } },
                    t('uploadVideo')
                  ),
                  media.kind !== 'none'
                    ? h(
                        'button',
                        {
                          type: 'button',
                          className: 'dws-btn dws-btn--danger',
                          onClick: function () {
                            controller.clearMedia();
                          },
                        },
                        t('clear')
                      )
                    : null
                ),
                h(
                  'div',
                  { className: 'dws-pick__url' },
                  h('input', {
                    className: 'dws-input',
                    type: 'text',
                    spellCheck: false,
                    placeholder: t('urlPlaceholder'),
                    value: url,
                    onChange: function (e) {
                      setUrl(e.target.value);
                    },
                  }),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'dws-btn',
                      disabled: url.trim() === '',
                      onClick: function () {
                        const v = url.trim();
                        if (v === '') return;
                        const parsed = normalizeWallpaperUrl(v);
                        if (!parsed.ok) {
                          flashMsg(t(parsed.reason), true, 'wallpaper');
                          return;
                        }
                        patch({ media: { kind: 'url', url: parsed.url, mediaType: parsed.mediaType } });
                        setUrl('');
                      },
                    },
                    t('load')
                  )
                ),
                flash && flash.where === 'wallpaper'
                  ? h(
                      'span',
                      { className: 'dws-note' + (flash.bad ? ' dws-note--warn' : '') },
                      flash.text
                    )
                  : h(
                      'details',
                      { className: 'dws-details' },
                      h('summary', null, t('uploadHintShort')),
                      h('span', { className: 'dws-note' }, t('uploadHint'))
                    )
              )
            )
          ),

          h(
            'div',
            { className: 'dws-fitRow' },
            h('span', { className: 'dws-prog__label' }, t('fit')),
            h(FitControl, { t: t, state: state, patch: patch })
          ),

          /* ---- 2) 数值区：两块并排（宽屏两列） ---- */
          h(
            'div',
            { className: 'dws-panels' },

            /* 2a) 背景效果：每项都是「进度条 + 输入框」 */
            h(
              'div',
              { className: 'dws-sec' },
          h(
            'div',
            { className: 'dws-sec__title' },
            t('secEffect')
              ),
              h(
                'div',
                { className: 'dws-progGrid' },
                h(ProgressField, {
                  label: t('wallOpacity'),
                  value: state.wallOpacity,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ wallOpacity: v }); },
                }),
                h(ProgressField, {
                  label: t('blur'),
                  value: state.blurPx,
                  min: 0,
                  max: 40,
                  unit: 'px',
                  onChange: function (v) { patch({ blurPx: v }); },
                }),
                h(ProgressField, {
                  label: t('uiBlur'),
                  value: state.uiBlurPx,
                  min: 0,
                  max: 40,
                  unit: 'px',
                  onChange: function (v) { patch({ uiBlurPx: v }); },
                }),
                h(ProgressField, {
                  label: t('scrim'),
                  value: state.scrim,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ scrim: v }); },
                })
              )
            ),

            /* 2b) 界面通透：四档透明度都用进度条 + 输入框 */
            h(
              'div',
              { className: 'dws-sec' },
          h(
            'div',
            { className: 'dws-sec__title' },
            t('secAlpha')
              ),
              h(
                'div',
                { className: 'dws-progGrid' },
                h(ProgressField, {
                  label: t('baseAlpha'),
                  value: state.baseAlpha,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ baseAlpha: v }); },
                }),
                h(ProgressField, {
                  label: t('surfaceAlpha'),
                  value: state.surfaceAlpha,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ surfaceAlpha: v }); },
                }),
                h(ProgressField, {
                  label: t('inputAlpha'),
                  value: state.inputAlpha,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ inputAlpha: v }); },
                }),
                h(ProgressField, {
                  label: t('menuAlpha'),
                  value: state.menuAlpha,
                  min: 0,
                  max: 100,
                  onChange: function (v) { patch({ menuAlpha: v }); },
                })
              )
            )
          ),

          /* ---- 3) 页脚：恢复默认 + 说明 ---- */
          h(
            'div',
            { className: 'dws-foot' },
            h(
              'button',
              {
                type: 'button',
                className: 'dws-btn dws-btn--ghost',
                onClick: function () { controller.reset(); },
              },
              t('resetAll')
            ),
            h(SaveStatus, { t: t, controller: controller })
          )
        )
      : null
  );
}

/* 左侧栏面板页：同一个控制器、同一份设置，摊成一张全宽控制面板。 */
function StudioPanel(props) {
  const t = props.t;
  const controller = props.controller;
  const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const close = typeof props.close === 'function' ? props.close : function () {};
  return h(
    'div',
    { className: 'dws-page' },
    h(
      'div',
      { className: 'dws-page__inner' },
      h(
        'div',
        { className: 'dws-hero' },
        h('div', { className: 'dws-hero__mark' }, h(StudioGlyph, { size: 22 })),
        h(
          'div',
          { className: 'dws-hero__tt' },
          h('h1', { className: 'dws-hero__title' }, t('nav')),
          h('p', { className: 'dws-hero__sub' }, t('subtitle'))
        ),
        h(
          'div',
          { className: 'dws-hero__actions' },
          h(
            'button',
            { type: 'button', className: 'dws-btn dws-btn--ghost', onClick: close },
            t('closePanel')
          ),
          h(
            'div',
            { className: 'dws-hero__switch' },
            h('span', null, t('toggle')),
            h(
              'button',
              {
                type: 'button',
                className: 'dws-switch' + (state.enabled ? ' is-on' : ''),
                role: 'switch',
                'aria-checked': state.enabled ? 'true' : 'false',
                'aria-label': t('toggle'),
                title: t('toggle'),
                onClick: function () {
                  controller.patch({ enabled: !state.enabled });
                },
              },
              h('span', { className: 'dws-switch__knob' })
            )
          )
        )
      ),
      state.enabled
        ? null
        : h(
            'div',
            { className: 'dws-banner' },
            h('span', { className: 'dws-note' }, t('offHint')),
            h(
              'button',
              {
                type: 'button',
                className: 'dws-btn dws-btn--primary',
                onClick: function () {
                  controller.patch({ enabled: true });
                },
              },
              t('enableWallpaper')
            )
          ),
      h(
        'div',
        { className: 'dws-sec' },
        h('div', { className: 'dws-sec__title' }, t('scenePresets')),
        h(ScenePresets, { t: t, state: state, patch: controller.patch }),
        h(ConfigActions, { t: t, controller: controller })
      ),
      h(SettingsCard, { t: t, controller: controller, bare: true }),
      h('p', { className: 'dws-note' }, t('panelHint'))
    )
  );
}

/* 设置页：只渲染壁纸卡片。
 *
 * 用工厂而不是普通组件：宿主渲染 `settings.section` 时只透传 `{ close }`，
 * 其余 props 靠槽位 `inject` 注入 —— 那条链路一旦拿不到值，组件里读
 * `props.t(...)` 就会 TypeError，React 直接把整块内容区卸载成空白。
 * 这里改成闭包捕获 t / controller，组件本身不依赖任何注入值。
 */
function makeSettingsPage(deps) {
  var t = deps.t;
  var controller = deps.controller;

  return function SettingsPage() {
    return h(
      'div',
      { className: 'dws-settingsPage' },
      h(SettingsCard, {
        t: t,
        controller: controller,
        bare: true,
      })
    );
  };
}
