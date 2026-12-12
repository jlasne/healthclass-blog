// The daily rebuild: every page is built in advance (no hourly refresh), so a letter or a Class Notes issue dated today
// goes live when the site is rebuilt. Called every day at 5:05 UTC, just after midnight in New York: by Vercel
// (vercel.json "crons") while Vercel serves the site, and by Cloudflare (worker.ts "scheduled") after the switch.
// Env: REBUILD_HOOK_URL, the host's Deploy Hook (Vercel: Project Settings, Git, Deploy Hooks, branch main; Cloudflare:
// the Worker's Settings, Builds, Deploy Hooks), and CRON_SECRET (the same as the other crons). Preview: ?dry=1.
export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return Response.json({ error: 'unauthorized' }, { status: 401 });
  const hook = process.env.REBUILD_HOOK_URL;
  if (!hook) return Response.json({ status: 'no_hook', note: 'Set REBUILD_HOOK_URL (the Deploy Hook) on the host.' }, { status: 503 });
  if (new URL(req.url).searchParams.has('dry')) return Response.json({ status: 'dry', hook: 'set' });
  const r = await fetch(hook, { method: 'POST', cache: 'no-store' });
  return Response.json({ status: r.ok ? 'started' : 'failed', http: r.status }, { status: r.ok ? 200 : 502 });
}
