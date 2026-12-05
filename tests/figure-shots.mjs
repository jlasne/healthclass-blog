// The drawn woman of a Kegel page, frozen at 4 moments of her loop, next to an existing figure at the same moments.
// Run with the site up: node tests/figure-shots.mjs <base> <slug> [refSlug]
//   node tests/figure-shots.mjs http://localhost:3005 kegels-sitting belly-breathing
// It writes tests/screens/figures/<slug>-390.png and <slug>-1280.png: one row per page (the new one on top), one
// column per moment, then the reduced-motion still frame. The moments come from the page's cue: the middle of each
// phase (or, with fewer than 4 phases, also the middle of each move). The animations are paused and set to the exact
// time, so the shots are the same on every run. Look at both files with the Read tool before you publish.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import matter from 'gray-matter';
const require = createRequire(import.meta.url);
let pw;
try { pw = require('playwright'); } catch { pw = require(require.resolve('playwright', { paths: (process.env.NODE_PATH || '').split(':').concat('/opt/node-tools/node_modules') })); }
const { chromium } = pw;

const [base = 'http://localhost:3005', slug, ref = 'belly-breathing'] = process.argv.slice(2);
if (!slug) { console.log('usage: node tests/figure-shots.mjs <base> <slug> [refSlug]'); process.exit(1); }
const root = new URL('../', import.meta.url).pathname;
const out = `${root}tests/screens/figures/`;
fs.mkdirSync(out, { recursive: true });

// 4 moments in seconds, from the cue in the page's front matter
function moments(s) {
  const { data } = matter(fs.readFileSync(`${root}content/resources/kegel-exercises/${s}.mdx`, 'utf8'));
  const cue = data.cue ?? [];
  if (!data.figure) console.log(`note: ${s} has no figure: line, it shows the cat`);
  const T = cue.reduce((a, p) => a + p.s, 0);
  const starts = cue.map((_, i) => cue.slice(0, i).reduce((a, p) => a + p.s, 0));
  const mids = cue.map((p, i) => ({ t: starts[i] + p.s / 2, name: `${p.word} (mid)` }));
  const moves = cue.map((p, i) => ({ t: starts[i] + Math.min(0.3, p.s / 4), name: `${p.word} (moving)` }));
  const all = mids.length >= 4 ? mids : [...mids, ...moves].sort((a, b) => a.t - b.t);
  const pick = all.length <= 4 ? all : [0, 1, 2, 3].map((k) => all[Math.round((k * (all.length - 1)) / 3)]);
  return { T, list: pick.map((m) => ({ ...m, t: Math.round(m.t * 1000) / 1000 })) };
}

const browser = await chromium.launch();
let errors = 0;
for (const width of [390, 1280]) {
  const rows = [];
  for (const s of [slug, ref]) {
    const { T, list } = moments(s);
    const cells = [];
    for (const motion of ['no-preference', 'reduce']) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2, reducedMotion: motion });
      const page = await ctx.newPage();
      page.on('pageerror', (e) => { errors++; console.log(`page error on ${s}: ${e.message}`); });
      page.on('console', (m) => { if (m.type() === 'error') { errors++; console.log(`console error on ${s}: ${m.text()}`); } });
      await page.goto(`${base}/resources/kegel-exercises/${s}`, { waitUntil: 'networkidle' });
      // the drawing and the bar under it (the facts beside or under it are left out)
      const fig = page.locator('section[aria-labelledby="fig-t"] > div').first();
      await fig.scrollIntoViewIfNeeded();
      if (motion === 'reduce') {
        cells.push({ name: 'reduced motion', png: await fig.screenshot() });
      } else {
        for (const m of list) {
          // every animation in the figure shares the loop's clock: pause them all at the same time
          await page.evaluate((ms) => {
            const sec = document.querySelector('section[aria-labelledby="fig-t"]');
            document.getAnimations().forEach((a) => {
              if (!(a.timeline instanceof DocumentTimeline) || !sec.contains(a.effect?.target)) return;
              a.pause(); a.currentTime = ms;
            });
          }, m.t * 1000);
          await page.waitForTimeout(50);
          cells.push({ name: `${m.name} ${m.t}s of ${T}s`, png: await fig.screenshot() });
        }
      }
      await ctx.close();
    }
    rows.push({ s, cells });
  }
  // the sheet: one row per page, one column per moment
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 600 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const img = (b) => `data:image/png;base64,${b.toString('base64')}`;
  const col = width === 390 ? 300 : 360;
  await page.setContent(`<body style="margin:0;padding:16px;background:#fff;font:13px system-ui;color:#4A2433">
    ${rows.map((r) => `<div style="margin-bottom:18px"><b>${r.s}</b> at ${width}px<div style="display:flex;gap:12px;align-items:flex-start;margin-top:6px">
      ${r.cells.map((c) => `<figure style="margin:0;width:${col}px"><img src="${img(c.png)}" style="width:100%;border:1px solid #eee"><figcaption>${c.name}</figcaption></figure>`).join('')}
    </div></div>`).join('')}</body>`);
  const file = `${out}${slug}-${width}.png`;
  await page.screenshot({ path: file, fullPage: true });
  console.log('sheet', file);
  await ctx.close();
}
await browser.close();
if (errors) { console.log(`${errors} errors`); process.exit(1); }
