import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert(script, 'Missing inline article script');
new vm.Script(script);
assert.match(html, /<html lang="ko">/);
assert.doesNotMatch(html, /<(?:button|details|input|select)\b/);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'Duplicate element IDs');
for (const match of html.matchAll(/href="#([^"]+)"/g)) {
  assert(ids.includes(match[1]), `Missing anchor: ${match[1]}`);
}
assert.equal((html.match(/data-photo="/g) || []).length, 15);
assert.equal((html.match(/data-note="/g) || []).length, 31);
assert.match(html, /prefers-reduced-motion/);
assert.match(html, /https:\/\/news\.seoul\.go\.kr\/traffic\/archives\/31616/);
console.log('Article checks passed.');
