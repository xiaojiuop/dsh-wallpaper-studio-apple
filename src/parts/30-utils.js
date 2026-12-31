function clamp(v, min, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}
function num(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}
function parseColor(value) {
  if (typeof value !== 'string') return null;
  const s = value.trim();
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(s);
  if (hex) {
    let d = hex[1];
    if (d.length === 3 || d.length === 4) d = d.split('').map(c => c + c).join('');
    const r = parseInt(d.slice(0, 2), 16);
    const g = parseInt(d.slice(2, 4), 16);
    const b = parseInt(d.slice(4, 6), 16);
    const a = d.length === 8 ? parseInt(d.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  const m = /^rgba?\(([^)]+)\)$/i.exec(s);
  if (m) {
    const parts = m[1].split(/[,\s/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const r = clamp(parseFloat(parts[0]), 0, 255);
    const g = clamp(parseFloat(parts[1]), 0, 255);
    const b = clamp(parseFloat(parts[2]), 0, 255);
    let a = 1;
    if (parts.length >= 4) {
      const raw = parts[3];
      a = raw.endsWith('%') ? clamp(parseFloat(raw) / 100, 0, 1) : clamp(parseFloat(raw), 0, 1);
    }
    return { r, g, b, a };
  }
  return null;
}
function applyAlpha(color, alpha) {
  const c = parseColor(color);
  if (!c) return color;
  const a = Math.round(c.a * clamp(alpha, 0, 1) * 1000) / 1000;
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
}
function opaqueColor(color) {
  const c = parseColor(color);
  if (!c) return color;
  return 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')';
}
function colorLuminance(color) {
  const c = parseColor(color);
  if (!c) return 0.5;
  const f = function (v) { const x = v / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
}
function formatBytes(bytes) {
  const n = num(bytes, 0);
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(1) + ' MB';
}
function fileKind(file) {
  if (!file) return null;
  const type = String(file.type || '').toLowerCase();
  const name = String(file.name || '').toLowerCase();
  const imgExt = /\.(jpe?g|png|webp|gif|avif)$/;
  const vidExt = /\.(mp4|webm|mov|m4v|ogv)$/;
  if (type.startsWith('image/') || imgExt.test(name)) return 'image';
  if (type.startsWith('video/') || vidExt.test(name)) return 'video';
  return null;
}
function isVideoUrl(url) {
  return /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(String(url || '')) || /video/i.test(String(url || ''));
}
function normalizeWallpaperUrl(raw) {
  if (typeof raw !== 'string') return { ok: false, reason: 'invalidUrl' };
  const v = raw.trim().slice(0, 2000);
  let u;
  try { u = new URL(v); } catch (err) { return { ok: false, reason: 'invalidUrl' }; }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') return { ok: false, reason: 'invalidUrl' };
  return { ok: true, url: u.href, mediaType: isVideoUrl(u.href) ? 'video' : 'image' };
}
function escapeUrl(url) {
  return String(url || '').replace(/["\\()]/g, '');
}
function makeId() {
  return 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function sceneMatches(state, scene) {
  return Object.keys(scene.values).every(function (k) { return num(state[k], -1) === scene.values[k]; });
}
function hexA(hex, a) {
  const c = parseColor(hex);
  if (!c) return hex;
  return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + a + ')';
}
/* Turn an average colour into a vivid ambient accent, returned as "r,g,b" for rgba(var(--dws-accent),a). */
function vividAccent(r, g, b) {
  let rr = clamp(r, 0, 255) / 255, gg = clamp(g, 0, 255) / 255, bb = clamp(b, 0, 255) / 255;
  const max = Math.max(rr, gg, bb), min = Math.min(rr, gg, bb);
  let hue = 0, sat = 0;
  const l = (max + min) / 2;
  const d = max - min;
  if (d > 0) {
    sat = d / (1 - Math.abs(2 * l - 1) || 1);
    if (max === rr) hue = ((gg - bb) / d) % 6;
    else if (max === gg) hue = (bb - rr) / d + 2;
    else hue = (rr - gg) / d + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  sat = Math.max(sat, 0.62);
  const ll = clamp(l, 0.42, 0.62);
  const c = (1 - Math.abs(2 * ll - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = ll - c / 2;
  let o = [0, 0, 0];
  if (hue < 60) o = [c, x, 0];
  else if (hue < 120) o = [x, c, 0];
  else if (hue < 180) o = [0, c, x];
  else if (hue < 240) o = [0, x, c];
  else if (hue < 300) o = [x, 0, c];
  else o = [c, 0, x];
  return Math.round((o[0] + m) * 255) + ',' + Math.round((o[1] + m) * 255) + ',' + Math.round((o[2] + m) * 255);
}
function timePhase(date) {
  const h = (date || new Date()).getHours();
  if (h >= 5 && h < 10) return 'morning';
  if (h >= 10 && h < 17) return 'noon';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}
function prefersReducedMotion() {
  return HAS_DOM && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
