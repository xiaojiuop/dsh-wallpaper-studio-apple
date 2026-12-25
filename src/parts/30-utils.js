/* ======================================================================
 * 小工具
 * ==================================================================== */

function clamp(n, min, max) {
  return n < min ? min : n > max ? max : n;
}

function num(v, fallback) {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function hexToRgb(hex) {
  if (typeof hex !== 'string') return null;
  let v = hex.trim().replace(/^#/, '');
  if (v.length === 3) v = v[0] + v[0] + v[1] + v[1] + v[2] + v[2];
  if (v.length === 8) v = v.slice(0, 6);
  if (!/^[0-9a-fA-F]{6}$/.test(v)) return null;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}

function rgba(hex, alpha) {
  const rgb = hexToRgb(hex) || [255, 255, 255];
  const a = clamp(num(alpha, 1), 0, 1);
  return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + (Math.round(a * 1000) / 1000) + ')';
}

function mixHex(a, b, t) {
  const ca = hexToRgb(a) || [255, 255, 255];
  const cb = hexToRgb(b) || [255, 255, 255];
  const k = clamp(num(t, 0), 0, 1);
  const out = [0, 1, 2].map(function (i) {
    return Math.round(ca[i] * (1 - k) + cb[i] * k);
  });
  return (
    '#' +
    out
      .map(function (v) {
        return ('0' + v.toString(16)).slice(-2);
      })
      .join('')
  );
}

function escapeUrl(url) {
  return String(url).replace(/"/g, '%22').replace(/\\/g, '%5C');
}

function isVideoUrl(url) {
  return /\.(mp4|webm|mov|m4v)([?#]|$)/i.test(String(url));
}

function formatBytes(bytes) {
  const n = num(bytes, 0);
  if (n <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = n;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return (value >= 10 || unit === 0 ? Math.round(value) : Math.round(value * 10) / 10) + ' ' + units[unit];
}

function fileKind(file) {
  if (!file) return null;
  const type = String(file.type || '').toLowerCase();
  if (type.indexOf('image/') === 0) return 'image';
  if (type.indexOf('video/') === 0) return 'video';
  const name = String(file.name || '').toLowerCase();
  if (/\.(jpe?g|png|webp|gif|avif|bmp)$/.test(name)) return 'image';
  if (/\.(mp4|webm|mov|m4v|ogv)$/.test(name)) return 'video';
  return null;
}

function normalizeWallpaperUrl(raw) {
  const text = String(raw || '').trim();
  if (text === '') return { ok: false, reason: 'invalidUrl' };
  let parsed;
  try {
    parsed = new URL(text, typeof window !== 'undefined' ? window.location.href : 'https://example.invalid/');
  } catch (err) {
    return { ok: false, reason: 'invalidUrl' };
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return { ok: false, reason: 'invalidUrl' };
  const url = parsed.href.slice(0, 2000);
  return { ok: true, url: url, mediaType: isVideoUrl(url) ? 'video' : 'image' };
}

function sceneMatches(state, scene) {
  if (!state || !scene) return false;
  return Object.keys(scene.values).every(function (key) {
    return num(state[key], NaN) === scene.values[key];
  });
}
