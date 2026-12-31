import { readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)).replace(/[\\/]scripts$/, '');
const pkg = JSON.parse(await readFile(resolve(ROOT, 'package.json'), 'utf8'));
const partsDir = resolve(ROOT, 'src/parts');
const names = (await readdir(partsDir)).filter(n => n.endsWith('.js')).sort();
if (!names.length) throw new Error('no source parts');
const source = (await Promise.all(names.map(n => readFile(join(partsDir, n), 'utf8')))).join('\n\n');
await writeFile(resolve(ROOT, 'src/client.js'), source + '\n', 'utf8');
const banner = 'window.__ModuleLoader__.load({ id: ' + JSON.stringify(pkg.name) + ', factory: (require) => {\n' +
  'var module = { exports: {} }; var exports = module.exports;\n';
const bundle = banner + source + '\nreturn module.exports; } });\n';
await writeFile(resolve(ROOT, 'lib/client.js'), bundle, 'utf8');
console.log('[build-client] lib/client.js ' + Buffer.byteLength(bundle, 'utf8') + ' bytes');
