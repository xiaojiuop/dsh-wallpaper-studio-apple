const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'client.js'), 'utf8');
const mkEl = (tag) => ({
  tagName: tag, dataset: {}, attrs: {}, children: [], style: { setProperty() {}, removeProperty() {} },
  setAttribute(k, v) { this.attrs[k] = v; }, removeAttribute(k) { delete this.attrs[k]; }, hasAttribute(k) { return k in this.attrs; },
  append() {}, insertBefore() {}, remove() {}, appendChild() {}, getContext() { return null; },
  querySelectorAll() { return []; }, getBoundingClientRect() { return { left: 0, width: 100 }; },
});
const body = mkEl('body');
const doc = {
  head: mkEl('head'), body, documentElement: mkEl('html'), styleSheets: [],
  createElement: (t) => mkEl(t), getElementById: () => null, addEventListener() {}, removeEventListener() {},
};
const win = { localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false }), addEventListener() {}, setTimeout, clearTimeout, requestAnimationFrame: (f) => setTimeout(f, 0), cancelAnimationFrame() {}, getComputedStyle: () => ({ getPropertyValue: () => '#ffffff' }) };
const stub = { createElement: () => ({}), useState: () => [0, () => {}], useEffect: () => {}, useRef: () => ({ current: null }), useSyncExternalStore: () => ({}) };
const mod = { exports: {} };
const fn = new Function('require', 'window', 'document', 'module', 'exports', src);
try { fn((n) => stub, win, doc, mod, mod.exports); console.log('top-level ok, name=', mod.exports.name); } catch (e) { console.log('TOP ERROR', e.stack); process.exit(1); }
const calls = [];
function slotRegisterOpts(opts, comp) { calls.push(opts.name + ':' + (opts.id || opts.key)); return () => calls.push('dispose:' + opts.name); }
const ctx = {
  get: (k) => k === 'theme' ? { overrideTokens: (s, t) => { calls.push('overrideTokens ' + Object.keys(t).length); return () => {}; } } : { selectPanel() {} },
  locale: { bind: () => (k) => k, register: () => () => {} },
  effect: (f) => { f(); return () => {}; },
  on: (ev, f) => () => {},
  slots: { inject: (key, cb) => { cb(); return () => {}; }, register: slotRegisterOpts },
  logger: { warn: (...a) => console.log('WARN', ...a) },
};
try { mod.exports.apply(ctx); console.log('apply ok'); } catch (e) { console.log('APPLY ERROR', e.stack); }
console.log('calls', calls.join(' | '));
