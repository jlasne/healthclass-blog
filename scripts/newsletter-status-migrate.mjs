// One-time start of the subscriber statuses (lib/newsletter-status.ts) on one MailCheap newsletter (design of 2026-12-14).
// Gives every active contact exactly 1 of the 4 tags (all other tags come off) and sets the fields stage_since and last_chances.
//   Joined in the last 24 hours -> new (its 1-day timer starts at signup)
//   Replied before (tag replier), or a sign of life since the 4th last issue, or fewer than 4 issues and any sign of life -> newsletter
//   Otherwise -> second chance (gets the last chance email: the automation "Last chance (status)" must be on)
//   Yahoo family address (Yahoo, AOL, AT&T, Verizon...) that would be second chance -> email list (founder, 2026-12-14)
// Dry run by default. Usage: MAILCHEAP_API_KEY=... node scripts/newsletter-status-migrate.mjs <letters|hybridman> [--apply]
const KEY = process.env.MAILCHEAP_API_KEY;
const YAHOO = /@(yahoo\.|ymail\.|rocketmail\.|aol\.|aim\.com|att\.net|sbcglobal\.net|bellsouth\.net|verizon\.net|frontier\.com|frontiernet\.net|pacbell\.net|swbell\.net|ameritech\.net|prodigy\.net|flash\.net|nvbell\.net|wans\.net|snet\.net)/i;
export const yahooFamily = (email, tags = []) => YAHOO.test(email) || tags.includes('yahoo-family') || tags.includes('yahoo-hold');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function call(method, path, body) {
  for (let i = 0; i < 6; i++) {
    await sleep(550); // 120 calls a minute
    const r = await fetch('https://mailcheap.ai/api/v1/' + path, { method, headers: { Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
    if (r.status === 429) { await sleep(15000); continue; }
    const t = await r.text();
    if (!r.ok) throw new Error(`${r.status} ${method} ${path}: ${t.slice(0, 300)}`);
    return JSON.parse(t || '{}');
  }
  throw new Error('rate limited: ' + path);
}
const ts = (s) => (s ? Date.parse(s) : 0);

export async function plan(nl) {
  const now = Date.now();
  const issues = (await call('GET', `campaigns?newsletter=${nl}&status=sent&limit=10`)).campaigns;
  const t4 = issues.length >= 4 ? ts(issues[3].sentAt) : 0;
  const contacts = [];
  let cur;
  do {
    const d = await call('GET', `contacts?newsletter=${nl}&status=active&limit=100${cur ? '&cursor=' + encodeURIComponent(cur) : ''}`);
    contacts.push(...d.contacts); cur = d.nextCursor;
  } while (cur);
  const out = contacts.map((c) => {
    const life = Math.max(ts(c.lastOpenAt), ts(c.lastClickAt));
    const ever = life > 0 || c.tags.includes('replier');
    let st, why;
    if (now - ts(c.subscribedAt) < 86_400_000) [st, why] = ['new', 'joined in the last 24h'];
    else if (c.tags.includes('replier')) [st, why] = ['newsletter', 'replied before'];
    else if (!t4 || ts(c.subscribedAt) > t4) [st, why] = ever ? ['newsletter', 'sign of life, fewer than 4 issues'] : ['second chance', 'never opened, fewer than 4 issues'];
    else if (life >= t4) [st, why] = ['newsletter', 'sign of life on the last 4 issues'];
    else [st, why] = ['second chance', ever ? '0 sign of life on the last 4 issues' : 'never opened'];
    if (st === 'second chance' && yahooFamily(c.email, c.tags)) [st, why] = ['email list', 'Yahoo family: ' + why];
    return { c, st, why };
  });
  return { contacts, out, t4 };
}

async function main() {
  const [nl, flag] = process.argv.slice(2);
  const { out, t4 } = await plan(nl);
  const by = {};
  for (const p of out) by[`${p.st} | ${p.why}`] = (by[`${p.st} | ${p.why}`] ?? 0) + 1;
  console.log(nl, out.length, 'active, 4th last issue', t4 ? new Date(t4).toISOString().slice(0, 10) : 'none', by);
  if (flag !== '--apply') return console.log('dry run: nothing changed');
  const autos = (await call('GET', `automations?newsletter=${nl}`)).automations;
  if (out.some((p) => p.st === 'second chance') && !autos.find((a) => a.name === 'Last chance (status)' && a.status === 'on')) throw new Error('automation "Last chance (status)" is not on');
  let errors = 0, i = 0;
  const nowIso = new Date().toISOString();
  for (const { c, st } of out) {
    try {
      // one contact at a time: this update starts the last chance automation (tag_contacts has its own low rate limit)
      await call('PATCH', `contacts/${c.id}/details`, { tags: [st], fields: { stage_since: st === 'new' ? c.subscribedAt : nowIso, last_chances: st === 'second chance' ? 1 : 0 } });
    } catch (e) { errors++; console.log('error', c.id, String(e).slice(0, 200)); }
    if (++i % 100 === 0) console.log(i, '/', out.length);
  }
  console.log('done,', errors, 'errors');
}
if (import.meta.url === `file://${process.argv[1]}`) main();
