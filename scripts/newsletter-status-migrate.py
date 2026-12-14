#!/usr/bin/env python3
"""One-time start of the subscriber statuses (lib/newsletter-status.ts) on one MailCheap newsletter, 2026-12-14 design.
Gives every active contact exactly 1 of the 4 tags, takes the older tags off, sets the fields stage_since and last_chances.
  Joined in the last 24 hours                     -> new (its 1-day timer starts at signup)
  Replied before (tag replier) or sign of life since the 4th last issue, or fewer than 4 issues and any sign of life -> newsletter
  Otherwise                                        -> second chance (gets the last chance email: automation must be on)
  Yahoo family address (Yahoo, AOL, AT&T, Verizon...) that would be second chance -> email list (founder, 2026-12-14)
Dry run by default. --apply changes MailCheap. Usage: MAILCHEAP_API_KEY=... python3 -I scripts/newsletter-status-migrate.py letters [--apply]
"""
import json, os, re, sys, time, urllib.request, urllib.parse, collections, datetime as dt

KEY = os.environ['MAILCHEAP_API_KEY']
OLD = {'clicker', 'replier', 'inactive', 'yahoo-family', 'yahoo-hold', 'app', 'app-onboarding'}
STATUS = ['new', 'newsletter', 'second chance', 'email list']
YAHOO = re.compile(r'@(yahoo\.|ymail\.|rocketmail\.|aol\.|aim\.com|att\.net|sbcglobal\.net|bellsouth\.net|verizon\.net|frontier\.com|frontiernet\.net|pacbell\.net|swbell\.net|ameritech\.net|prodigy\.net|flash\.net|nvbell\.net|wans\.net|snet\.net)', re.I)

def call(method, path, body=None, **q):
    url = 'https://mailcheap.ai/api/v1/' + path + ('?' + urllib.parse.urlencode(q) if q else '')
    data = json.dumps(body).encode() if body is not None else None
    for _ in range(6):
        req = urllib.request.Request(url, data=data, method=method, headers={'Authorization': 'Bearer ' + KEY, 'Content-Type': 'application/json'})
        try:
            time.sleep(0.55)  # 120 calls a minute
            return json.load(urllib.request.urlopen(req))
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(15); continue
            raise RuntimeError(f'{e.code} {path}: {e.read()[:300]}')
    raise RuntimeError('rate limited: ' + path)

P = lambda s: dt.datetime.fromisoformat(s.replace('Z', '+00:00')) if s else None

def main():
    nl = sys.argv[1]; apply = '--apply' in sys.argv
    now = dt.datetime.now(dt.timezone.utc)
    issues = call('GET', 'campaigns', newsletter=nl, status='sent', limit=10)['campaigns']
    t4 = P(issues[3]['sentAt']) if len(issues) >= 4 else None
    autos = call('GET', 'automations', newsletter=nl)['automations']
    a1 = next((a for a in autos if a['name'] == 'Last chance (status)' and a['status'] == 'on'), None)
    contacts, cur = [], None
    while True:
        q = dict(newsletter=nl, status='active', limit=100, **({'cursor': cur} if cur else {}))
        d = call('GET', 'contacts', **q); contacts += d['contacts']; cur = d.get('nextCursor')
        if not cur: break
    plan = []
    for c in contacts:
        tags = set(c['tags']); sub = P(c['subscribedAt'])
        life = max([x for x in (P(c['lastOpenAt']), P(c['lastClickAt'])) if x], default=None)
        ever = bool(life) or 'replier' in tags
        yahoo = bool(YAHOO.search(c['email'])) or bool(tags & {'yahoo-family', 'yahoo-hold'})
        if now - sub < dt.timedelta(days=1): st, why = 'new', 'joined in the last 24h'
        elif 'replier' in tags: st, why = 'newsletter', 'replied before'
        elif t4 is None or sub > t4: st, why = ('newsletter', 'sign of life, fewer than 4 issues') if ever else ('second chance', 'never opened, fewer than 4 issues')
        elif life and life >= t4: st, why = 'newsletter', 'sign of life on the last 4 issues'
        else: st, why = 'second chance', ('0 sign of life on the last 4 issues' if ever else 'never opened')
        if yahoo and st == 'second chance': st, why = 'email list', 'Yahoo family: ' + why
        plan.append((c, st, why))
    print(f'{nl}: {len(contacts)} active, 4th last issue {t4 and t4.date()}')
    for (st, why), n in sorted(collections.Counter((p[1], p[2]) for p in plan).items()): print(f'  {st:14} {n:5}  {why}')
    print('  total', dict(collections.Counter(p[1] for p in plan)))
    if not apply: print('dry run: nothing changed'); return
    if any(p[1] == 'second chance' for p in plan) and not a1: sys.exit('automation "Last chance (status)" is not on: stop')
    errors = 0
    for i, (c, st, why) in enumerate(plan, 1):
        keep = [t for t in c['tags'] if t not in OLD and t not in STATUS]
        since = c['subscribedAt'] if st == 'new' else now.isoformat().replace('+00:00', 'Z')
        fields = {'stage_since': since, 'last_chances': 1 if st == 'second chance' else 0}
        try:
            if st == 'second chance':  # tagged on its own, so the last chance automation starts for it
                call('POST', 'contacts/tag', {'newsletter': nl, 'contacts': [c['id']], 'tags': ['second chance']})
            call('PATCH', f"contacts/{c['id']}/details", {'tags': keep + [st], 'fields': fields})
        except Exception as e:
            errors += 1; print('  error', c['id'], str(e)[:200])
        if i % 100 == 0: print(f'  {i}/{len(plan)}')
    print(f'done, {errors} errors')

main()
