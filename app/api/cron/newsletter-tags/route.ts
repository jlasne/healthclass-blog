import { run } from '@/lib/newsletter-status';

// The subscriber statuses of the 3 newsletters (lib/newsletter-status.ts), every hour from the Worker's cron (worker.ts).
// Lists in ON are changed; the others are only reported. Preview without changing anything: ?dry=1.
// Env: MAILCHEAP_API_KEY (Full access, the same key as /api/cron/newsletter), CRON_SECRET,
// TAGS_BUDGET (optional: MailCheap calls per run, 45 by default, under Cloudflare's 50 per request on the free plan).
export const dynamic = 'force-dynamic';

const LISTS = ['letters', 'hybridman', 'livio']; // Class Notes, Hybridman, Livio Hans
// Switched on by the founder on 2026-12-14: Hybridman (pilot) then Class Notes, once each list was placed
// with scripts/newsletter-status-migrate.mjs.
const ON: string[] = ['hybridman', 'letters', 'livio']; // livio: 2026-12-28

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const key = process.env.MAILCHEAP_API_KEY;
  if (!key) return Response.json({ error: 'no_key' }, { status: 503 });
  const dry = new URL(req.url).searchParams.has('dry');
  let budget = Number(process.env.TAGS_BUDGET) || 45;
  const out = [];
  for (const list of LISTS) {
    const apply = !dry && ON.includes(list);
    try {
      const r = await run(key, list, { apply, budget });
      budget -= r.calls;
      out.push({ ...r, applied: apply });
    } catch (e) {
      out.push({ newsletter: list, error: String(e).slice(0, 300) });
    }
  }
  return Response.json({ dry, lists: out });
}
