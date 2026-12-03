# Class Notes · the newsletter

Free, every Wednesday and Sunday, from Dr. Hapee Bladder (Dr. Kivlin, board-certified urologist). Hosted on [MailCheap](https://mailcheap.ai). Every signup on the website lands
in Convex first (`subscribers` table), then goes to MailCheap through its API as soon as `MAILCHEAP_API_KEY` is set on
Convex. An hourly job sends everyone who signed up before the key existed, so no signup is lost while the newsletter
is being set up.

## Set up MailCheap (once)

1. Create the newsletter "Class Notes", sender **Dr. Hapee Bladder · Class Notes**, from `DrDana@healthclass.app`; replies go to info@healthclass.app.
   Naming: the sender is Dr. Hapee Bladder; the letters name her Dr. Kivlin and sign "Dr. Kivlin". Never Dr. Dana.
   Authenticate the domain (SPF, DKIM, DMARC) in MailCheap's deliverability settings.
2. Turn on confirmed opt-in if you want it (MailCheap sends the confirmation email itself).
3. Paste `welcome.md` in Settings, Welcome email: the Subject line, the Preview line, then the body below them. Fill in the legal entity name and the postal address in the footer first (or drop that line if MailCheap adds its own address footer).
4. Create a **signups-only** API key, then: `npx convex env set MAILCHEAP_API_KEY <key>` (and
   `MAILCHEAP_NEWSLETTER <slug>` if the account has more than one newsletter).
5. Optional: MailCheap can read `https://www.healthclass.app/feed.xml` for an RSS digest.

## On autopilot: every Wednesday and Sunday, 7:00 AM Eastern

The issues wait in `issues/` (`01-<slug>.md`, `02-...`), in sending order. Vercel calls `/api/cron/newsletter` every
Wednesday and Sunday at 9:00 UTC (`vercel.json`). It takes the first issue MailCheap has not seen (matched by its `slug`),
creates it in MailCheap and schedules it for 7:00 AM New York time. Until then it can be canceled in MailCheap, Campaigns,
Scheduled. Nothing is added under the letter (no "New on Health Class" block), so each email keeps 1 action and 2 to 5
links. Any paragraph about the app opening soon is dropped from the email and from the issue's web page.

- Once: in Vercel, project healthclass-blog, Settings, Environment Variables (Production), add `MAILCHEAP_API_KEY` (a
  **Full access** key from MailCheap, API keys) and `CRON_SECRET` (any long random text), then redeploy.
- Preview the next issue: `curl -H "Authorization: Bearer <CRON_SECRET>" https://www.healthclass.app/api/cron/newsletter?dry=1`
- Add issues: drop new files at the end of `issues/` (see `issues/README.md`). With fewer than 4 left, write more.
- Skip an issue: cancel it in MailCheap; the next run sends the following one.

## Every issue is built for trust

Use `issue-template.md` and the rules in `issues/README.md`, then run `node newsletter/check.mjs`. The checklist, in short:

| Trust signal | How |
|---|---|
| A real sender | From "Dr. Hapee Bladder · Class Notes", a reply-to that a person reads |
| A face and a credential | Her headshot and "Dr. Kivlin, board-certified urologist, Middlesex Health" in the header |
| A source for every number | A numbered source list at the end, links to the studies |
| Honest size of the evidence | "1 small study", "11 trials, 3,307 women" |
| A safety line | "See a doctor if..." when the topic calls for it |
| One clear ask | From issue 06 (new voice): the 1 action is a reply, asked at the end ("Hit reply and tell me: ... I read every one."). Links in the body are reads, and the sender adds the sources page as a P.S. No app line until the app is out |
| A reader story | A reply can inspire the opening story: paraphrased, never her words, anonymized, never turned into "a patient", never invented. Any personal detail needs her consent. See `issues/README.md` |
| Easy exit | 1-click unsubscribe, the postal address (required by CAN-SPAM) |
| Same days, same time | Wednesday and Sunday, 7:00 AM Eastern |
