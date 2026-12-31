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