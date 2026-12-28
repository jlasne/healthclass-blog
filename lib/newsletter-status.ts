// One status per subscriber, the same rules on both newsletters of the MailCheap account (Class Notes and Hybridman),
// designed with the founder on 2026-12-14. Exactly 1 of 4 tags: new, newsletter, second chance, email list.
// 1 label can sit next to the status (founder, 2026-12-28): "replier", she wrote back to a letter. It changes no rule.
//
//   signup (any form)              -> new             (MailCheap's own welcome email goes out at once)
//   new + sign of life             -> newsletter      (gets every issue: issues go to the "Newsletter readers" segment)
//   new + nothing after 1 day      -> second chance   (the last chance automation sends 1 email)
//   newsletter + 0 sign of life on the last 4 issues -> second chance
//   second chance + sign of life   -> newsletter
//   second chance + nothing after 2 days -> email list (no issues, email kept, rare promos)
//   email list + a click (a promo) -> newsletter
//   signs up again                 -> new
// A sign of life is an open or a click (MailCheap does not see replies). Unsubscribes, bounces and spam reports are
// MailCheap's: those contacts are no longer active and are never touched here.
//
// MailCheap lets each person through an automation once, ever. So the 1st last chance comes from the automation
// "Last chance (status)" (starts on the tag "second chance"), the 2nd from "Last chance, 2nd time (status)" (starts when
// this job adds the person), and a 3rd time goes straight to "email list".
// Each contact keeps 2 fields: stage_since (when the current tag was set, ISO time) and last_chances (how many it got).

export const STATUS = ['new', 'newsletter', 'second chance', 'email list'] as const;
export type Status = (typeof STATUS)[number];
// tags of the earlier Class Notes set-up (taken off like any tag that is not a status)
export const OLD_TAGS = ['clicker', 'inactive', 'yahoo-family', 'yahoo-hold', 'app', 'app-onboarding'];
// labels kept next to the status, added by hand
export const KEEP_TAGS = ['replier'];
export const AUTOMATION_1 = 'Last chance (status)';
export const AUTOMATION_2 = 'Last chance, 2nd time (status)';
export const READERS_SEGMENT = 'Newsletter readers';
export const EMAIL_LIST_SEGMENT = 'Email list';

const DAY = 86_400_000;
const API = 'https://mailcheap.ai/api/v1';

export type Contact = {
  id: string; email: string; status: string; tags: string[]; fields: Record<string, unknown>;
  subscribedAt: string; lastOpenAt: string | null; lastClickAt: string | null;
};
export type Change = { id: string; email: string; from: Status | null; to: Status; why: string; round?: number };

const t = (s: string | null | undefined) => (s ? Date.parse(s) : 0);

export function statusOf(c: Contact): Status | null {
  return (STATUS.find((s) => c.tags.includes(s)) as Status | undefined) ?? null;
}

// What should happen to one contact now. issue4 = send time of the 4th most recent issue (0 if fewer than 4 were sent).
export function decide(c: Contact, now: number, issue4: number): Change | null {
  const from = statusOf(c);
  const since = t(c.fields?.stage_since as string) || t(c.subscribedAt);
  const life = Math.max(t(c.lastOpenAt), t(c.lastClickAt));
  const base = { id: c.id, email: c.email, from };
  const extra = c.tags.some((x) => x !== from && !KEEP_TAGS.includes(x)); // 1 status, plus the labels we keep: any other tag comes off

  if (!from) return { ...base, to: 'new', why: 'no status yet' };
  if (from !== 'new' && t(c.subscribedAt) > since + 60_000) return { ...base, to: 'new', why: 'signed up again' };
  switch (from) {
    case 'new':
      if (life > since) return { ...base, to: 'newsletter', why: 'sign of life on the welcome email' };
      if (now - since >= DAY) return { ...base, to: 'second chance', why: 'no sign of life after 1 day' };
      break;
    case 'newsletter':
      if (issue4 && since < issue4 && life < issue4) return { ...base, to: 'second chance', why: '0 sign of life on the last 4 issues' };
      break;
    case 'second chance':
      if (life > since) return { ...base, to: 'newsletter', why: 'sign of life on the last chance email' };
      if (now - since >= 2 * DAY) return { ...base, to: 'email list', why: 'no sign of life after 2 days' };
      break;
    case 'email list':
      if (t(c.lastClickAt) > since) return { ...base, to: 'newsletter', why: 'clicked a promo' };
      break;
  }
  return extra ? { ...base, to: from, why: 'keep 1 tag only' } : null;
}

export async function mc<T>(key: string, p: string, init?: RequestInit): Promise<T> {
  const r = await fetch(API + p, { ...init, headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(init?.headers ?? {}) }, cache: 'no-store' });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`MailCheap ${r.status} on ${p}: ${JSON.stringify(body).slice(0, 300)}`);
  return body as T;
}

type Campaign = { status: string; sentAt: string | null; segmentId: string | null };
type Automation = { id: string; name: string; status: string };

// Runs the rules on one newsletter. apply=false only reports. budget = how many MailCheap calls this run may make
// (Cloudflare caps the calls of one request).
export async function run(key: string, newsletter: string, opts: { apply: boolean; budget: number; now?: number }) {
  const now = opts.now ?? Date.now();
  let calls = 0;
  const get = async <T>(p: string) => { calls++; return mc<T>(key, p); };
  const nl = encodeURIComponent(newsletter);

  const segs = (await get<{ segments: { id: string; name: string }[] }>(`/segments?newsletter=${nl}`)).segments;
  const promo = segs.find((s) => s.name === EMAIL_LIST_SEGMENT)?.id;
  const sent = (await get<{ campaigns: Campaign[] }>(`/campaigns?newsletter=${nl}&status=sent&limit=20`)).campaigns
    // an issue counts once it is 2 days old: readers get 2 days to open the 4th issue before they lose their place
    .filter((c) => c.sentAt && t(c.sentAt) <= now - 2 * DAY && (!promo || c.segmentId !== promo))
    .sort((a, b) => t(b.sentAt) - t(a.sentAt));
  const issue4 = sent.length >= 4 ? t(sent[3].sentAt) : 0;
  const autos = (await get<{ automations: Automation[] }>(`/automations?newsletter=${nl}`)).automations;
  const a1 = autos.find((a) => a.name === AUTOMATION_1 && a.status === 'on');
  const a2 = autos.find((a) => a.name === AUTOMATION_2 && a.status === 'on');

  const contacts: Contact[] = [];
  let cursor: string | undefined;
  do {
    const page = await get<{ contacts: Contact[]; nextCursor?: string }>(`/contacts?newsletter=${nl}&status=active&limit=100${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`);
    contacts.push(...page.contacts);
    cursor = page.nextCursor;
  } while (cursor);

  const changes: Change[] = [];
  for (const c of contacts) {
    const ch = decide(c, now, issue4);
    if (!ch) continue;
    if (ch.to === 'second chance') {
      const n = Number(c.fields?.last_chances ?? 0);
      if (n >= 2) { ch.to = 'email list'; ch.why += ' (3rd time: no more last chance)'; }
      else ch.round = n + 1;
    }
    changes.push(ch);
  }

  const done: Change[] = [];
  const errors: string[] = [];
  if (opts.apply) {
    if (changes.some((c) => c.round === 1) && !a1) errors.push(`automation "${AUTOMATION_1}" is not on: nobody moved to second chance`);
    if (changes.some((c) => c.round === 2) && !a2) errors.push(`automation "${AUTOMATION_2}" is not on: nobody moved to second chance a 2nd time`);
    for (const ch of changes) {
      if ((ch.round === 1 && !a1) || (ch.round === 2 && !a2)) continue;
      const cost = ch.round === 2 ? 2 : 1;
      if (calls + cost > opts.budget) break; // the rest waits for the next run
      const c = contacts.find((x) => x.id === ch.id)!;
      const fields: Record<string, unknown> = { stage_since: new Date(now).toISOString() };
      if (ch.round) fields.last_chances = ch.round;
      if (ch.to === ch.from) delete fields.stage_since; // only extra tags removed
      try {
        // 1 contact at a time: this update starts the tag automation (checked 2026-12-14); bulk tagging would not
        calls++;
        await mc(key, `/contacts/${c.id}/details`, { method: 'PATCH', body: JSON.stringify({ tags: [ch.to, ...c.tags.filter((x) => KEEP_TAGS.includes(x))], fields }) });
        if (ch.round === 2) { calls++; await mc(key, `/automations/${a2!.id}/people`, { method: 'POST', body: JSON.stringify({ contact: c.id }) }); }
        done.push(ch);
      } catch (e) {
        errors.push(`${ch.email}: ${String(e).slice(0, 200)}`);
      }
    }
  }
  const count = (list: Change[]) => list.reduce<Record<string, number>>((m, c) => { const k = `${c.from ?? 'none'} -> ${c.to}`; m[k] = (m[k] ?? 0) + 1; return m; }, {});
  return { newsletter, active: contacts.length, issue4: issue4 ? new Date(issue4).toISOString() : null, planned: count(changes), done: count(done), left: changes.length - done.length, errors, calls, sample: changes.slice(0, 5).map(({ email, ...r }) => ({ ...r, email: email.replace(/^(.).*@/, '$1***@') })) };
}
