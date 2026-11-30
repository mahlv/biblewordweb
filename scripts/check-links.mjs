// Verifies every internal link and #anchor in dist/ resolves. Run after `pnpm build`: node scripts/check-links.mjs
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const base = (process.env.BASE_PATH ?? '/').replace(/\/$/, '');
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p);
  }
})(root);

const ids = new Map();
for (const f of files) ids.set(f, new Set([...readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));

const resolve = (url) => {
  let p = url.slice(base.length) || '/';
  const cands = [join(root, p), join(root, p, 'index.html'), join(root, p.replace(/\/$/, '') + '.html')];
  return cands.find((c) => existsSync(c) && statSync(c).isFile());
};

let bad = 0, count = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    let u = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) {
      if (/^https?:\/\/bibleword\.example/.test(u)) u = u.replace(/^https?:\/\/[^/]+/, base);
      else continue;
    }
    count++;
    const [path, hash] = u.split('#');
    const target = path ? resolve(path.startsWith('/') ? path : '/' + path) : f;
    if (!target) { console.log('BROKEN', f, '->', u); bad++; continue; }
    if (hash && target.endsWith('.html') && !ids.get(target)?.has(hash)) { console.log('MISSING ANCHOR', f, '->', u); bad++; }
  }
}
console.log(`${files.length} pages, ${count} internal references checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
