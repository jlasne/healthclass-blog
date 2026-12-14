// The Cloudflare Worker: the site (OpenNext's handler) plus 4 scheduled jobs (wrangler.jsonc "triggers").
//   Sunday and Wednesday 9:00 UTC   /api/cron/newsletter  Class Notes (once a day at most, the route checks MailCheap)
//   every hour at :23               /api/cron/newsletter-tags  1 status tag per subscriber, both newsletters
//   every day 12:17 UTC             /api/cron/indexnow    tells Bing and the others which pages changed since yesterday
//   every day 5:05 UTC              /api/cron/rebuild     every page is built in advance: this rebuild, just after
//                                                         midnight in New York, publishes the letters dated today
// The 2 crons run only when CRONS_ON is "1" (a Worker variable set in the Cloudflare dashboard, kept across deploys):
// on Vercel the same crons run until the switch, and Class Notes must never have 2 senders. The rebuild needs
// REBUILD_HOOK_URL (a secret: the Worker's Deploy Hook, Settings, Builds, Deploy Hooks), read by /api/cron/rebuild.
// @ts-expect-error: built by `opennextjs-cloudflare build` before wrangler bundles this file
import { default as handler } from './.open-next/worker.js';

type Env = { CRONS_ON?: string; CRON_SECRET?: string; REBUILD_HOOK_URL?: string; ASSETS: { fetch(r: Request): Promise<Response> } };
type Ctx = { waitUntil(p: Promise<unknown>): void };

const SITE = 'https://www.healthclass.app';
const ROUTES: Record<string, string> = {
  '0 9 * * SUN,WED': '/api/cron/newsletter', // Cloudflare numbers days 1 to 7 (Sunday is 1): names avoid the mix-up with Vercel's 0,3
  '17 12 * * *': '/api/cron/indexnow',
  '23 * * * *': '/api/cron/newsletter-tags', // subscriber statuses of both newsletters (lib/newsletter-status.ts)
};
const REBUILD = '5 5 * * *';

// Videos: Cloudflare's static files ignore byte ranges, and an iPhone then refuses to play the video. The .mp4 files
// come here first (wrangler.jsonc "run_worker_first") and are answered by range (206), like Vercel does.
async function video(req: Request, env: Env): Promise<Response> {
  const file = await env.ASSETS.fetch(new Request(req.url, { method: 'GET' }));
  if (!file.ok) return file;
  const data = new Uint8Array(await file.arrayBuffer()); // read whole: the 3 videos are under 1.2 MB
  const size = data.byteLength;
  const headers = new Headers({ 'content-type': 'video/mp4', 'accept-ranges': 'bytes', 'cache-control': file.headers.get('cache-control') ?? 'public, max-age=0, must-revalidate' });
  const etag = file.headers.get('etag');
  if (etag) headers.set('etag', etag);
  const range = /^bytes=(\d*)-(\d*)$/.exec((req.headers.get('range') ?? '').trim());
  let body = data;
  let status = 200;
  if (range && (range[1] || range[2])) {
    let start = range[1] ? Number(range[1]) : size - Number(range[2]);
    let end = range[1] && range[2] ? Number(range[2]) : size - 1;
    start = Math.max(0, start);
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}`, 'accept-ranges': 'bytes' } });
    body = data.subarray(start, end + 1);
    status = 206;
    headers.set('content-range', `bytes ${start}-${end}/${size}`);
  }
  headers.set('content-length', String(body.byteLength));
  return new Response(req.method === 'HEAD' ? null : body, { status, headers });
}

// Pages built in advance come back with "s-maxage=31536000" (a year in shared caches). The daily rebuild changes them,
// so they answer like on Vercel: browsers and caches check again on each visit.
function pageCache(res: Response): Response {
  const cc = res.headers.get('cache-control') ?? '';
  if (!/s-maxage/i.test(cc)) return res;
  const out = new Response(res.body, res);
  out.headers.set('cache-control', 'public, max-age=0, must-revalidate');
  return out;
}

async function run(cron: string, env: Env, ctx: Ctx) {
  const path = cron === REBUILD ? '/api/cron/rebuild' : ROUTES[cron];
  if (!path) return console.log(`cron ${cron}: no route`);
  // the rebuild only rebuilds this Worker: it runs from the first deploy, while the 2 crons wait for the switch
  if (cron !== REBUILD && env.CRONS_ON !== '1') return console.log(`cron ${path}: CRONS_ON is not 1, skipped (Vercel still runs it)`);
  const req = new Request(SITE + path, { headers: { authorization: `Bearer ${env.CRON_SECRET ?? ''}`, 'user-agent': 'healthclass-cron' } });
  const res: Response = await handler.fetch(req, env, ctx);
  console.log(`cron ${path}: ${res.status} ${(await res.text()).slice(0, 500)}`);
}

export default {
  async fetch(req: Request, env: Env, ctx: Ctx) {
    const { pathname } = new URL(req.url);
    if (pathname.endsWith('.mp4') && (req.method === 'GET' || req.method === 'HEAD')) return video(req, env);
    return pageCache(await handler.fetch(req, env, ctx));
  },
  async scheduled(event: { cron: string }, env: Env, ctx: Ctx) {
    ctx.waitUntil(run(event.cron, env, ctx));
  },
};
