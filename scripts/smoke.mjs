import { readFile, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const checks = [];
const check = (name, ok) => checks.push([name, ok]);
check('manifest name', pkg.name === 'dsh-wallpaper-studio');
check('client export', pkg.exports['./client']?.default === './lib/client.js');
check('theme inject', pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-theme'));
check('icon export', pkg.exports['./icon'] === './icon.svg');
for (const f of ['cordis.patch.yml', 'lib/index.js', 'lib/client.js', 'icon.svg', 'locale/zh.json', 'locale/en.json', 'docs/DETAIL.md', 'docs/DETAIL.zh.md', 'docs/preview.svg']) {
  try { await access(resolve(root, f)); check('file ' + f, true); } catch { check('file ' + f, false); }
}
for (const f of ['locale/zh.json', 'locale/en.json']) {
  const j = JSON.parse(await readFile(resolve(root, f), 'utf8'));
  check('meta ' + f, !!j.meta?.title && !!j.meta?.description && !!j.meta?.detail);
}
let failed = 0;
for (const [name, ok] of checks) { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) failed++; }
if (failed) process.exit(1);
console.log('[smoke] all ' + checks.length + ' checks passed');
