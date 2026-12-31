import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
const bundle = await readFile(resolve(root, 'lib/client.js'), 'utf8');
const src = await readFile(resolve(root, 'src/client.js'), 'utf8');
const checks = [
  ['factory id', bundle.startsWith('window.__ModuleLoader__.load({ id: ' + JSON.stringify(pkg.name) + ', factory: (require) => {')],
  ['factory tail', bundle.endsWith('\nreturn module.exports; } });\n')],
  ['exports.name', /exports\.name = PLUGIN_ID/.test(src)],
  ['exports.inject', /exports\.inject = \['slots', 'locale', 'layout', 'theme'\]/.test(src)],
  ['exports.apply', /exports\.apply = function apply/.test(src)],
  ['no duplicate module declarations', (src.match(/^const React = /gm) || []).length === 1],
];
let failed = 0;
for (const [name, ok] of checks) { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) failed++; }
if (failed) process.exit(1);
console.log('[check-client-bundle] all ' + checks.length + ' checks passed');
