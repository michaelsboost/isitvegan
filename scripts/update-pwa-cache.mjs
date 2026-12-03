// Refresh the service worker revision whenever a deployed shell asset changes.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const worker = new URL('../sw.js', import.meta.url);
const source = readFileSync(worker, 'utf8');
const assets = JSON.parse(source.match(/const ASSETS = (\[[\s\S]*?\]);/)[1]);
const hash = createHash('sha256');
for (const asset of assets) hash.update(readFileSync(new URL('../' + asset, import.meta.url)));
const revision = hash.digest('hex').slice(0, 16);
writeFileSync(worker, source.replace(/const CACHE = PREFIX \+ '[^']+';/, `const CACHE = PREFIX + '${revision}';`));
console.log('PWA shell revision:', revision);
