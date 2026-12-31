const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src/client.js'), 'utf8');
const stubReact = {
  createElement: () => ({}),
  useState: () => [0, () => {}],
  useEffect: () => {},
  useRef: () => ({ current: null }),
  useSyncExternalStore: () => ({}),
};
const api = new Function('require', 'window', 'document', 'var exports = {}; var module = { exports: exports };\n' + src + '\nreturn {'
  + 'clamp,num,parseColor,applyAlpha,opaqueColor,colorLuminance,formatBytes,fileKind,isVideoUrl,normalizeWallpaperUrl,' +
  'normSettings,migrateV1,softenLegacy,DEFAULT_SETTINGS,ALPHA_TOKENS,SCENES,LIVE_SCENES,TINTS,READABLE_VALUES,' +
  'buildOverrideTokens,foregroundOpaqueValue,captureBasePalette,setBasePalette:function(p){basePalette=p;},' +
  'vividAccent,timePhase,sceneMatches,createStore,createController,escaped:function(){return typeof SHEET === "string";}' +
  '};')(n => n === 'react' ? stubReact : null, {}, {});
const checks = [];
const eq = (name, a, b) => checks.push([name, a === b]);
const ok = (name, v) => checks.push([name, !!v]);

eq('clamp low', api.clamp(-5, 0, 100), 0);
eq('clamp high', api.clamp(150, 0, 100), 100);
eq('applyAlpha hex', api.applyAlpha('#ffffff', 0.5), 'rgba(255,255,255,0.5)');
eq('applyAlpha rgba', api.applyAlpha('rgba(252, 253, 254, 0.7)', 0.5), 'rgba(252,253,254,0.35)');
eq('opaqueColor', api.opaqueColor('rgba(252, 253, 254, 0.7)'), 'rgb(252,253,254)');
eq('fileKind image', api.fileKind({ name: 'a.webp', type: 'image/webp' }), 'image');
eq('fileKind video', api.fileKind({ name: 'a.mp4', type: '' }), 'video');
eq('url reject javascript', api.normalizeWallpaperUrl('javascript:alert(1)').ok, false);
eq('url accept https', api.normalizeWallpaperUrl('https://example.com/bg.jpg').ok, true);
eq('url video detect', api.normalizeWallpaperUrl('https://example.com/bg.mp4').mediaType, 'video');
const mig = api.migrateV1({ enabled: true, surfaceAlpha: 60, media: { kind: 'upload', blobId: 'm123', mediaType: 'image', name: 'x.png' } });
eq('migrate v1 alpha', mig.surfaceAlpha, 60);
eq('migrate v1 media', mig.mediaId, 'm123');
eq('migrate v1 library', mig.library.length, 1);
eq('migrate v1 source', mig.source, 'library');
eq('migrate v1 version', mig.version, 5);

/* v4 defaults & normalization */
const d = api.normSettings({});
eq('default source scene', d.source, 'scene');
eq('default sceneId', d.sceneId, 'aurora');
eq('default version', d.version, 5);
eq('default glassBlur', d.glassBlur, 0);
eq('default grain', d.grain, 0);
eq('default parallax', d.parallax, false);
eq('default timeTint', d.timeTint, true);
eq('clamp grain', api.normSettings({ grain: 500 }).grain, 100);
eq('clamp glassBlur', api.normSettings({ glassBlur: -3 }).glassBlur, 0);
eq('unknown scene falls back', api.normSettings({ sceneId: 'nope' }).sceneId, 'aurora');
eq('library source without id falls back', api.normSettings({ source: 'library', mediaId: 'missing' }).source, 'scene');
eq('url source without url falls back', api.normSettings({ source: 'url', url: '' }).source, 'scene');
eq('valid library source kept', api.normSettings({ source: 'library', mediaId: 'a', library: [{ id: 'a', name: 'a', mediaType: 'image' }] }).source, 'library');
eq('valid url source kept', api.normSettings({ source: 'url', url: 'https://x.test/a.png' }).source, 'url');
eq('legacy v2 keeps v3+ fields', api.softenLegacy({ version: 2, surfaceAlpha: 100 }).surfaceAlpha, 55);
eq('v4 untouched by soften', api.softenLegacy({ version: 4, surfaceAlpha: 100 }).surfaceAlpha, 100);
eq('v4 alpha defaults', d.surfaceAlpha, 50);

/* Theme tokens */
api.setBasePalette({ light: { '--dsw-alias-bg-layer-1': '#ffffff', '--dsw-alias-bg-base': '#ffffff', '--dsw-specific-menu': 'rgba(252,253,254,0.7)' }, dark: { '--dsw-alias-bg-layer-1': '#1b1c1e', '--dsw-alias-bg-base': '#151517', '--dsw-specific-menu': 'rgba(48,49,54,0.94)' } });
const tokens = api.buildOverrideTokens(api.normSettings({ surfaceAlpha: 50, baseAlpha: 0, menuAlpha: 50 }));
eq('override alpha', tokens['--dsw-alias-bg-layer-1'].light, 'rgba(255,255,255,0.5)');
eq('solid counterpart', tokens['--dws-solid-dsw-alias-bg-layer-1'].dark, 'rgb(27,28,30)');
eq('menu preserves base alpha', tokens['--dsw-specific-menu'].light, 'rgba(252,253,254,0.35)');
eq('foreground guard', api.foregroundOpaqueValue('var(--dsw-alias-bg-layer-3, #fff)'), 'var(--dws-solid-dsw-alias-bg-layer-3, #fff)');
eq('foreground guard untouched', api.foregroundOpaqueValue('var(--dsw-alias-label-primary)'), 'var(--dsw-alias-label-primary)');
ok('no label override', !Object.keys(tokens).some(k => k.includes('label-primary')));
eq('entryLocation default', api.normSettings({}).entryLocation, 'both');
eq('entryLocation sidebar', api.normSettings({ entryLocation: 'sidebar' }).entryLocation, 'sidebar');
eq('entryLocation invalid fallback', api.normSettings({ entryLocation: 'nope' }).entryLocation, 'both');

/* Live scenes & helpers */
eq('live scene count', api.LIVE_SCENES.length, 6);
ok('live scene ids unique', new Set(api.LIVE_SCENES.map(s => s.id)).size === 6);
ok('scene presets count', api.SCENES.length === 5);
ok('tints for all phases', ['morning', 'noon', 'dusk', 'night'].every(k => typeof api.TINTS[k] === 'string'));
eq('vividAccent returns rgb triplet', api.vividAccent(20, 20, 20).split(',').length, 3);
ok('vividAccent is vivid', (() => { const [r, g, b] = api.vividAccent(120, 120, 120).split(',').map(Number); return Math.max(r, g, b) - Math.min(r, g, b) > 60; })());
eq('timePhase morning', api.timePhase(new Date(2026, 0, 1, 7, 0)), 'morning');
eq('timePhase noon', api.timePhase(new Date(2026, 0, 1, 12, 0)), 'noon');
eq('timePhase dusk', api.timePhase(new Date(2026, 0, 1, 18, 0)), 'dusk');
eq('timePhase night', api.timePhase(new Date(2026, 0, 1, 23, 0)), 'night');
eq('sceneMatches true', api.sceneMatches(api.SCENES[0].values, api.SCENES[0]), true);
eq('sceneMatches false', api.sceneMatches({}, api.SCENES[0]), false);
ok('stylesheet present', api.escaped());

/* Controller (no DOM): patch, scene select, url validation, reset keeps library */
const store = api.createStore(api.normSettings({}));
const ctrl = api.createController(store, {});
ctrl.patch({ wallOpacity: 42 });
eq('controller patch', store.get().wallOpacity, 42);
ctrl.selectScene('tide');
eq('controller selectScene', store.get().sceneId, 'tide');
eq('controller selectScene source', store.get().source, 'scene');
eq('controller addUrl invalid', ctrl.addUrl('ftp://x').ok, false);
eq('controller addUrl valid', ctrl.addUrl('https://example.com/a.mp4').ok, true);
eq('controller addUrl sets source', store.get().source, 'url');
eq('controller addUrl video', store.get().urlMediaType, 'video');
ctrl.selectScene('dune');
ctrl.reset();
eq('reset keeps source', store.get().source, 'scene');
eq('reset wallOpacity', store.get().wallOpacity, api.DEFAULT_SETTINGS.wallOpacity);
ctrl.patch({ surfaceAlpha: 20, inputAlpha: 20, menuAlpha: 20, scrim: 5 });
ctrl.readable();
eq('readable surface', store.get().surfaceAlpha, 68);
eq('readable scrim', store.get().scrim, 26);
eq('readable glass', store.get().glassBlur, 0);
ok('controller never mutates frozen snapshot', Object.isFrozen(store.get()));

let failed = 0;
for (const [name, pass] of checks) { console.log((pass ? 'PASS ' : 'FAIL ') + name); if (!pass) failed++; }
if (failed) process.exit(1);
console.log('[selfcheck] all ' + checks.length + ' checks passed');
