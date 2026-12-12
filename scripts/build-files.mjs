// Health Class blog · packs the files the server reads while the site runs into lib/files.generated.json.
// Cloudflare Workers have no disk. Every page is built in advance there (at each deploy and once a day), so the server
// only reads files for the newsletter cron (its issues) and the 404 page (the latest letters). The IndexNow cron reads
// the built /sitemap.xml, so the resources (one new page a day) stay out and the Worker does not grow with them. The share images are
// built in advance too, so their fonts and cats stay on disk (lib/og.tsx reads them at build time): lib/files.ts reads them from
// this pack. On a computer or any Node server, lib/files.ts reads the disk first, so `npm run dev` shows edits at once.
// To keep the Worker under Cloudflare's 3 MB free limit, a letter keeps only its front matter here (plus
// one {app.facts} mark if its text shows app facts, which moves its sitemap date): its text is already in its page.
// Run: node scripts/build-files.mjs (npm run build, dev and typecheck run it first). The pack is not committed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// [folder, which files, text or binary]
const SETS = [
  ['content/articles', /\.mdx$/, 'front'],
  ['newsletter/issues', /\.md$/, 'utf8'],
];

const files = {};
const read = (r, enc) => {
  if (enc === 'base64') return `base64:${fs.readFileSync(path.join(root, r)).toString('base64')}`;
  const text = fs.readFileSync(path.join(root, r), 'utf8');
  if (enc !== 'front') return text;
  const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n/.exec(text);
  if (!m) return text;
  return m[0] + (/\{app\.[a-zA-Z]+\}/.test(text.slice(m[0].length)) ? '{app.facts}\n' : '');
};
const walk = (rel, re, enc) => {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return;
  for (const e of fs.readdirSync(abs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(r, re, enc);
    else if (re.test(e.name)) files[r] = read(r, enc);
  }
};
for (const [rel, re, enc] of SETS) walk(rel, re, enc);

const out = path.join(root, 'lib/files.generated.json');
fs.writeFileSync(out, JSON.stringify(files));
console.log(`lib/files.generated.json: ${Object.keys(files).length} files, ${Math.round(fs.statSync(out).size / 1024)} KB`);
