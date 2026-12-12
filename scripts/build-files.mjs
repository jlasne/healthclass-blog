// Health Class blog · packs the files the server reads while the site runs into lib/files.generated.json.
// Cloudflare Workers have no disk: the hourly re-render, the scheduled letters, the share images and the newsletter cron
// read these from the pack there (lib/files.ts). On a computer or any Node server, lib/files.ts reads the disk first,
// so an edit to a letter shows at once in `npm run dev`.
// Run: node scripts/build-files.mjs (npm run build, dev and typecheck run it first). The pack is not committed.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// [folder, which files, text or binary]
const SETS = [
  ['content', /\.mdx?$/, 'utf8'],
  ['newsletter/issues', /\.md$/, 'utf8'],
  ['public/cats/still', /\.svg$/, 'utf8'],
  ['lib/og-fonts', /\.woff$/, 'base64'],
];

const files = {};
const walk = (rel, re, enc) => {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) return;
  for (const e of fs.readdirSync(abs, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(r, re, enc);
    else if (re.test(e.name)) files[r] = enc === 'base64' ? `base64:${fs.readFileSync(path.join(root, r)).toString('base64')}` : fs.readFileSync(path.join(root, r), 'utf8');
  }
};
for (const [rel, re, enc] of SETS) walk(rel, re, enc);

const out = path.join(root, 'lib/files.generated.json');
fs.writeFileSync(out, JSON.stringify(files));
console.log(`lib/files.generated.json: ${Object.keys(files).length} files, ${Math.round(fs.statSync(out).size / 1024)} KB`);
