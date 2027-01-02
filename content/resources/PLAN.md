# Resources: the daily plan

One new page a day under `/resources` (founder, December 23, 2026; it replaces the 2 pages a day of December 16): at
06:47 Paris, picked by "The order of the day" just below. Never 2 in a day. Then 1 older page is upgraded, every day. Each page targets a search that
Google suggests (checked on November 4, 2026), links to the other 3 families, and ends on the free letters form. The comparisons and the
urologist program page also carry the app block above it (founder, 2026-12-23): see "The app is out" below.
The founders do not review each page: the rules and the check below are the review. Publish straight to `main`.

**The order of the day (founder, December 26, 2026; it wins over every "Kegel first" or "1 Kegel a day" line below).**
From December 28, 2026, the new page alternates: 1 Kegel exercise, then 1 page of "Group A: choosing", and so on.
- Look at the newest page by `date` in `content/resources`, before today. It is a Kegel exercise: today is the first
  unticked line of Group A (then Group B when Group A is done). It is anything else: today is the first unticked line of
  "Kegel exercises". A day without a new page changes nothing: the rule still reads the newest page.
- December 27 is the Kegel page 163, so December 28 opens Group A with line 112, `compare/health-class-vs-elitone`.
- When the Kegel group is done, every day takes the next line of groups A, B, then C. Lines on hold are skipped.

**Hands off the landing page (founder, 2026-12-06).** Since December 23, 2026 the home page is the landing page, with no
redirect to `/letters`. Never change it (`app/page.tsx`, `components/AppShow.tsx`, `public/media/app`), the links in
`proxy.ts`, the `/letters` page or their tests (`tests/proxy.mjs`). The founders change them in another chat. The app
switch follows the same rule: see "The app is out, the switch stays off" below.

## Handover (2026-12-16)

From December 17, 2026, the daily task "Healthclass · Blog · page of the day" (06:47, Paris time) runs in the chat
"HEALTHCLASS : BLOG". This section holds what the earlier chat knew that the rest of this file does not say. Read it
first, then the whole file. Where this section and the task's stored prompt differ, this section wins.

### Each day, in short

1. Pull jlasne/healthclass-blog (`main`, then `npm ci`) and jlasne/healthclass (the app).
2. Step 0, the app check. The app repo had no commit from December 14 to 16, 2026.
3. One new page (founder, December 23, 2026). P1 to P7 and the 4 answer pages are all done. At 06:47 ("page of the
   day"): the line given by "The order of the day" (top of this file), with its DataForSEO wording (below): 1 Kegel
   exercise, then 1 Group A page, in turn. 30 Kegel lines were left on December 26, 2026, so about February 23, 2027.
   A Kegel page uses the Kegel format, with the drawing and the voice made ahead. The 14:47 task "Kegel page" is paused.
4. After the new page, each its own commit: 1 older page upgraded every day ("Every day, after the new page"), the
   90-day checks, and in January 2027 the year in titles.
5. The store check (App Store and Google Play): report only.
6. The live check (below), then a short report for the founders in French.
7. Mondays: visits of the last 7 days and the 3 most visited pages.

Guard: one new page a day, never 2. If `main` already has a "Resources:" commit that adds a page dated today, skip the new
page and still do steps 4 to 6. Run `git pull origin main` before every push. On a conflict, keep the other chat's
version and add yours around it.

### What changed since the routine above was written

- **Hosting.** Production moved to Cloudflare Workers on December 13, 2026 (`wrangler.jsonc`, `worker.ts`). Each push
  to `main` deploys. Vercel still builds but serves nothing: read "Vercel deploys" in step 6 as "Cloudflare deploys",
  and skip the Vercel `create_deployment` fallback. The crons moved from `vercel.json` to `wrangler.jsonc`.
- **The live check.** Poll the new URL until it answers 200 with the new text (about 1 to 3 minutes after a push).
  Then check that `https://www.healthclass.app/sitemap.xml` lists it. A live answer carries the header
  `server: cloudflare`.
- **Weekly numbers.** Vercel Web Analytics answers "project not found" since the move. Use PostHog instead: the blog's
  own project, not the app's. It tracks from December 10, 2026, with no cookies, so 1 view counts as 1 visitor. Use
  the web overview and the web stats by page. The numbers go in the report only: this repo is public.

### Rules the founder gave in the earlier chat

These add to "The rules" below.
- **Hands off,** confirmed twice: the landing page, the home redirect, `/letters`, `tests/proxy.mjs` and the store
  switch in `lib/site.ts`.
- **The app is out** (founder, in writing, 2026-12-23): on the App Store and Google Play since December 16, 2026. Never
  write "not out yet", "launch price" or "at launch". The site's app switch stays off.
- **The app block.** Every new `compare` page sets `appBlock: true` in its front matter (`components/StoreBlock.tsx`:
  the cat with a phone, the 2 store buttons, no small text, no outline). The letters form stays under it. Every other
  resource page keeps the letters as its only call to action, except the Kegel exercises: since December 26, 2026 the top
  button and the end card of each Kegel page and of the hub are the app (components/kegel/AppCard.tsx, place `kegel`). Its clicks are `store_click` in PostHog, by page.
- **The app on the comparisons** (founder, 2026-12-23): "Get the app" in the top bar, the 2 store buttons under the
  short answer and the linked name come by themselves on every `compare` page. Write *Health Class* in the short answer.
- **Her role.** "Created by Dr. Kivlin" is fine. Avoid "taught by" on new pages. Never write that she wrote, reviewed
  or approved a page.
- **Safest option.** When a choice is open, take the safest one (founder, December 5, 2026).
- **The newsletter is off limits for this task.** The welcome email stays on. The old inactive-reader automations
  are deleted: the 4-tag system (`lib/newsletter-status.ts`) and the 2 "Last chance" automations replace them
  (founder, December 16, 2026). The Class Notes autopilot runs again (commit `2af7afa`, first send Wednesday
  December 16, 12:00 New York). The newsletter tasks of the same chat own all of it.
- **The report.** French, tl;dr, decisions and key facts only. No em dashes, sentences under 30 words, a number
  instead of an adjective, no weasel words, simple words, no technical terms. Say what is done, not what is not.

### How-to notes

- nhs.uk and nice.org.uk need a browser user agent. Mayo Clinic refuses automated reads (403): use the NHS or NICE.
  PubMed: the eutils API with `db=pubmed`.
- NHS addresses: "10 ways to stop leaks" is at `/conditions/urinary-incontinence/10-ways-to-stop-leaks/`. The old
  `/live-well/healthy-body/...` address is a 404. "Blood in urine" moved to `/symptoms/blood-in-urine/`.
  `/conditions/kegel-exercises/` is a 404.
- Kegel figures: `node tests/figure-shots.mjs http://localhost:3005 <slug> <older-slug>`. It writes into
  `tests/screens`: undo it with `git checkout -- tests/screens` before the commit. Stop the local site with
  `pkill -f next-server`.
- A cue with 3 phases (breathe in, squeeze, let go): copy the word column of `HumanKnack.tsx` or `HumanBallSqueeze.tsx`.
- The app times a "strength" move (`www/js/player.js`): breathe in for 30% of its seconds, move, then let go for 30%.
  The ball squeeze, 5 seconds: breathe in 2, squeeze 1, let go 2.
- The MDX has no Markdown tables. A decision table is a list of bold "If" lines (see "What to do, by what happens" in
  `tools/12-week-pelvic-floor-plan.mdx`).
- A quiz tool: before the commit, click through every result path in a headless browser (Playwright) and check each
  result and its buttons. The earlier test script lived in a scratch folder and is gone: write a new one.
- GitHub: only `gh api` (REST) works. `gh pr` and `gh issue` are refused.

### Open items and dates

- **December 16, 14:47:** Kegel page `kegel-exercises/posterior-pelvic-tilt` (figure from `HumanKegelLying.tsx`).
- **December 17:** 06:47 list line 036, `made-for-you/leak-when-you-run`. 14:47 Kegel page
  `kegel-exercises/transverse-abdominis-march`.
- **December 18:** 06:47 list line 037, `made-for-you/runners`. 14:47 Kegel page `kegel-exercises/heel-slides`.
- **December 19:** 06:47 list line 038, `made-for-you/postpartum-runners`. 14:47 Kegel page `kegel-exercises/gentle-crunch`.
- **The NHS queue,** oldest first: `tools/bladder-diary` (`made-for-you/desk-workers` done December 23, `compare/kegels-vs-pelvic-floor-exercises` done December 22, `classes/printable-pelvic-floor-exercises` done December 21, `classes/quick-flicks` done December 17, `classes/pelvic-floor-101` December 18, `tools/kegel-plan-by-age` December 19, `tools/fiber-calculator` December 20).
- **Monday December 21:** the first weekly report from PostHog.
- **The NAFC guest article** (`outreach/guest-article-nafc.md`): written December 7, 2026. Dr. Kivlin signed it
  (founder, December 20, 2026). The offer went to NAFC and Bladder & Bowel Community on December 20, 2026: send the
  article when one says yes.
- **The contacts doc** (link in "For the founders"): update it when one of these pages changes:
  `compare/best-pelvic-floor-app-for-women`, `compare/pelvic-floor-app-prices`, `compare/best-pelvic-floor-app-postpartum`,
  `made-for-you/postpartum`, `compare/elvie-trainer-vs-perifit`, `compare/squeezy-vs-perifit-vs-elvie`,
  `kegel-exercises/the-knack`, `made-for-you/menopause`. Last change: December 24, 2026 (the app is out).
- **January 2027, first run:** "(2026)" becomes "(2027)" in the `seoTitle`s ("The year" above). Done January 1, 2027: 13 comparisons. New ones carry "(2027)".
- **First 90-day checks due:** the comparisons' `checked` (oldest November 9, 2026) on February 7, 2027. The oldest
  `updated` (November 14, 2026) on February 12, 2027.

### Blocked

- **019, the weak or tight quiz:** waits for Dr. Kivlin to confirm the path for a tight pelvic floor.
- **Her 3 unsourced numbers** ("1 in 2", "6.5 years", "6 to 7 months"): wait for her sources.
- **The guest article:** signed December 20, 2026. Offer sent to NAFC and Bladder & Bowel Community, waiting for a yes.
- **Google Play:** the listing is live (checked December 24, 2026).

### The last 7 days (December 10 to 16, 2026)

All pages answered 200 and showed in the sitemap.
- **Dec 10:** P3, Squeezy, Perifit or Elvie Trainer. NHS source on leak when you walk. App facts: the Ask us chat.
- **Dec 11:** P4, menopause. NHS source on Health Class vs Perifit.
- **Dec 12:** Kegel page, 360 breathing, with its drawn woman. NHS source on Health Class vs Elvie Trainer.
- **Dec 13:** P5, the program created by a urologist. NHS source on Elvie Trainer vs Perifit. Hosting moved to
  Cloudflare (another chat).
- **Dec 14:** P6, the program quiz. NHS source on the Kegel timer.
- **Dec 15:** Kegel page, ball squeeze, with a new drawn woman (`HumanBallSqueeze.tsx`). It follows the class: sitting,
  not lying down as the line said. NHS source on slow holds.
- **Dec 16:** P7, the 12-week plan to print (also answers 154), a new print tool (`TwelveWeekPlan.tsx`). NHS source
  on leak when you lift.
- **Each day:** no page due for a 90-day check. No app change. App Store: version 1.1, 0 ratings. Google Play: none.

## The 4 families

| Folder | Name on the site | What a page is |
|---|---|---|
| `tools` | Free tools | An interactive tool (quiz, timer, chart) with its result on screen. No email, nothing saved. |
| `compare` | Side by side | Health Class next to an app, a device or a method; or 2 to 6 others with Health Class as one side. |
| `classes` | The classes | A class, one week of a class, or one exercise from the app. |
| `made-for-you` | Made for you | One woman's moment (a sneeze, a run, after birth): her goal, what helps, the class that fits. |

## The daily routine

0. **App check** (before the new page). The app changes over time: classes, features, prices, phones. Compare the app
   today with `lib/app-facts.ts`: the plans in `site.price` (`lib/site.ts`, kept equal to the app's plans by the
   founders; see `git log -p lib/site.ts`), the free weeks, the classes in `www/js/content-*.js`
   (titles, weeks, minutes), the phones in its README, and the store listings once live. If anything changed:
   - update the value in `lib/app-facts.ts` and set `checked` to today. Every page that shows `{app.*}` follows at once;
   - search `content/resources` for text tied to the old fact that does not use a token (a price, "week 1", a class
     name, "iOS 17") and fix it, then set `updated` to today on each page you touched;
   - a class that opens in the app: set its page to `status: live` and update `programs` in `lib/site.ts`; a new
     class or feature: add it to the classes and to the list below if it deserves a page;
   - commit `Resources: app facts updated (<what changed>)` and say it in the report.
1. **Pick** the line given by "The order of the day" (top of this file), not marked "on hold" ("Priority pages" are all done). Skip a line marked "ONLY if the module ships" when the module is
   not in the app's current content (`www/js/content-*.js` in jlasne/healthclass, not `www/js/next/`); tick it as skipped.
2. **Research** the search: read the top results, note the questions people ask (the FAQ), and find 2 to 5 sources
   (guidelines, PubMed, the app store listing, the maker's own site). For a comparison, check every fact about the other
   side on its store page or website **today**, and set `checked` to today's date.
3. **Write** `content/resources/<family>/<slug>.mdx`. Copy the front matter of the page of the same family that already
   exists (see "Templates" below). `date` and `updated`: today. Body: 3 to 5 short sections with `##` titles.
4. **Link** the page: `links` names 3 pages, one from each other family when they exist (a link to a page not written
   yet is skipped on the site until it exists). `letters` names 1 or 2 letters from `content/articles`. Then add the new
   page at the **start** of the `links` of 1 or 2 older pages that should point to it (5 links at most per page:
   drop the oldest one if needed), and set their `updated` to today.
5. **Check**: `npm run check:resources` (must pass), `npm run typecheck`, `npm run build`, then with the site running
   (`npx next start -p 3005`) `node tests/shots.mjs http://localhost:3005 /resources/<family>/<slug>` and look at the
   phone and desktop shots next to an older page of the same family. Same look, nothing cut, nothing wider than the phone.
6. **Publish**: commit on `main` with the message `Resources: <title>`, push. Vercel deploys; the sitemap, the family page
   and `/resources` update by themselves.
7. **Tick** the line in this file (same commit) and **report** in 3 lines: the link, the search it targets, the pages it
   links to and from.

If no Vercel deployment shows up 5 minutes after a push (it happened on November 9), start one from the commit:
Vercel `create_deployment` with target `production` and `gitSource` {type: github, org: jlasne, repo:
healthclass-blog, ref: main, sha: <the commit>}, then check it is READY.

If a step fails and cannot be fixed the same day, publish nothing, leave the line unticked, and report what failed.
The site keeps its last good version when a deploy fails.

**Every day, after the new page**, keep Side by side fresh: if a comparison has a `checked` date (its `rival` or a
side) older than 90 days, re-check the other side's facts on its store page and site for the oldest one (one page a
day), fix what changed, set `checked` and `updated` to today, and commit `Resources: <title> facts checked`.

**Mondays**, add the weekly report: pages published, page views per resource page and visits from Google over the
last 7 days (Vercel Web Analytics, project `healthclass-blog`), and the 3 pages with the most visits.

**The app is out, the switch stays off** (founder, in writing, 2026-12-23). Leave `appStoreUrl`, `appStoreId` and
`playStoreUrl` empty in `lib/site.ts`, and never edit `linkStores`. The only store buttons on resource pages are in the
app block, on the `compare` pages and the urologist program page. The home page and its redirect are the founder's.

## The AEO plan (founders' study, December 5, 2026)

The founders asked 10 questions to 5 AI assistants (Perplexity, Gemini, Claude, Grok, ChatGPT) in December 2026.
healthclass.app was cited on 1 question in 10. The AIs cite pages with a comparison table, official sources (the NHS on
9 questions in 10, PubMed on 10 in 10, NICE, Cochrane) and a real doctor. Goal for the end of March 2027: cited on 4
questions in 10. These rules add to the routine above. Decided by the founders on December 5, 2026: her name stays
"Dr. Kivlin"; she gives her GO for the pages and does not review them; no video scripts; no monthly AI check.

The 10 questions:
Q1 What is the best app for pelvic floor exercises for women? · Q2 What's the best Kegel app made by a doctor? ·
Q3 How do I stop bladder leaks when I sneeze or laugh without surgery? · Q4 Is there an online pelvic floor program I
can do at home instead of physical therapy? · Q5 Squeezy vs Perifit vs Elvie: which is best for bladder leaks? ·
Q6 Do I need a Kegel device, or can I strengthen my pelvic floor without one? · Q7 What's the best pelvic floor program
for postpartum moms? · Q8 What's the best way to fix urinary incontinence during menopause? · Q9 Are pelvic floor apps
worth paying for, and how much do they cost? · Q10 Which pelvic floor program is recommended by a urologist?
Pages that already answer: Q1 `compare/best-pelvic-floor-app-for-women` (answer page done), Q3 `made-for-you/leak-when-you-sneeze` (answer page done),
Q4 `compare/pelvic-floor-therapy-vs-kegels` (answer page done), Q7 `compare/best-pelvic-floor-app-postpartum` (answer page done).

### Priority pages

Taken before "The list", one a day, with the same routine. The Kegel pages take turns with Group A of "The list" ("The order of the day").

- [x] P1 · `compare/pelvic-floor-app-prices` · are pelvic floor apps worth it / how much do pelvic floor apps cost (Q9) · a price table checked today: Squeezy, Perifit, Elvie Trainer, Emy, Every Mother, Expecting and Empowered, a free app and Health Class; what each price buys; when a free plan is enough; the Tät trial (an app tested in a randomized trial, check it on PubMed) as proof that an app can help; link it from `compare/best-pelvic-floor-app-for-women`
- [x] P2 · `compare/do-you-need-a-kegel-device` · do I need a kegel device (Q6) · what the NHS, NICE and Cochrane say about devices and biofeedback; with a device or without, Health Class as one side
- [x] P3 · `compare/squeezy-vs-perifit-vs-elvie` · squeezy vs perifit vs elvie (Q5) · 4 sides with Health Class: with or without a device, price, what backs each one
- [x] P4 · `made-for-you/menopause` · bladder leaks in menopause, what works (Q8; ticks 046 too) · pelvic floor training, vaginal estrogen only as a question for her doctor with its guideline, daily habits; NICE NG123, ACOG, Cochrane, the NHS
- [x] P5 · `classes/urologist-designed-pelvic-floor-program` · doctor designed pelvic floor program / kegel app made by a doctor / urologist recommended pelvic floor exercises (Q2, Q10) · who Dr. Kivlin is (facts from `/dana-kivlin` and `lib/site.ts` only), how the 2 classes are built, what NICE QS77 and the guidelines ask of a pelvic floor program
- [x] P6 · `tools/which-pelvic-floor-program-quiz` · which pelvic floor program is right for me (the study's quiz tool) · 5 to 6 questions, a result that points to Pelvic Floor 101, Bladder leaks, or a doctor or pelvic floor physical therapist first (pain, a bulge, blood, symptoms that get worse); built from `LeakQuiz.tsx`
- [x] P7 · `tools/12-week-pelvic-floor-plan` · 12 week pelvic floor exercise plan printable (the study's printable plan; also answers 154, tick it too) · the NICE dose (at least 8 squeezes, 3 times a day, for at least 3 months) as a 12-week chart to print and tick, built like the bladder diary's print block

### The page format

For every new page, and for an older page each time it is touched:
- Before writing, check that no page answers the same question already: if one does, improve that page instead.
- `seoTitle` is the exact question when the search is a question. Comparisons carry the year, "(2027)".
- The `answer` gives the answer in 2 lines. A table when the page compares, or a decision table ("if this, then that").
- Say what the other side does better (the honesty rule already asks it).
- 3 to 5 sources, up to 8 on a long page: 1 official recommendation (the NHS or NICE), 1 study (Cochrane or PubMed),
  1 clinic or patient group (Mayo Clinic, NAFC, ACOG, NIDDK) when one fits. Name the source in the sentence ("The NHS
  says..."). Link the original page, never a news story about it. Only what the source says; under 5 years old unless
  it is the reference guideline or review. Competitors through their store page or their own site.
- Never "cure", "fix" or a promise of results: "helps strengthen, in line with NHS guidance".
- "best" only inside the reader's question: `seoTitle` as a question ("What is the best pelvic floor app for women?")
  or a FAQ question. Never in `title`, never as a claim, never "Health Class is the best" (founders, December 5, 2026;
  `npm run check:resources` blocks it). The slug may keep "best".
- Her name: the byline says the team makes "the pelvic floor classes by Dr. Kivlin, board-certified urologist" and links
  her page. Never write that she wrote, reviewed or approved a page (`npm run check:resources` blocks it). Quote her
  only from her reels, as "Dr. Hapee Bladder, on Instagram", with the source line.

### Every day, after the new page

In this order, one item each, each its own commit:
1. **The 4 answer pages first.** Until each is done, bring 1 of the pages that answer Q1, Q3, Q4 and Q7 up to "The page
   format": the NHS source, the question as `seoTitle`, a decision table if it has none, 3 to 5 sources of the right
   mix, and on Q3 the options the study names (the Knack, a pessary as a question for her doctor, when to see someone).
   Note `(answer page done)` after its line in "Pages that already answer". Commit `Resources: <title>, answer page`.
2. **Search Console first, 1 page upgraded every day** (founder, December 26, 2026). The task prompt says how to read
   Google Search Console (never write its numbers in this repo). Last 28 days, resource pages only, brand searches left
   out, and not upgraded this way in the last 30 days (check `git log --grep "Search Console"`). Pick, in this order:
   a. **Seen, not clicked:** a page at position 1 to 10 with 50 impressions or more and a click rate under 1%, the most
      impressions first. Rewrite its `seoTitle` (the exact question, then what she gets) and its `description` (the
      answer in 1 line, then a reason to open the page), and put the direct answer first on the page.
   b. **Close to the top 10:** else the page at position 5 to 20 with the most impressions. Its exact search words in
      the `seoTitle`, 1 H2 and 1 FAQ question, and 2 links to it from related pages.
   Both: facts checked, `updated` set to today. It replaces items 3 and 4 today. Commit `Resources: <title>, Search
   Console`. If no page fits, do item 3, so 1 older page is still upgraded that day.
3. **The NHS source.** Then, every day: add the NHS to 1 older page that lacks it, oldest page first, with a `<Ref>`
   on the sentence it backs (read the nhs.uk page today, with a browser user agent). If no nhs.uk page fits, add
   `nhs: none` to the page's front matter so it is not picked again. Set `updated` to today. Commit
   `Resources: <title>, NHS source`. (1 page in 39 cited the NHS on December 5, 2026.)
4. **Every page fresh within 90 days.** Besides the comparisons' `checked` rule above: the page whose `updated` is the
   oldest and more than 90 days old gets its sources, numbers, links and app facts checked again, fixed where needed,
   and `updated` set to today. Commit `Resources: <title> checked`.
5. **The year.** On the first run of January 2027, change "(2026)" to "(2027)" in every `seoTitle`, and only on pages
   whose facts were checked in the last 90 days (check the others first).

### For the founders

- `outreach/app-store-listing.md`: the store listing changes, written December 5, 2026. Update it when the founders say the app is out.
- The sites to contact and what to send them live in the founders' doc "Healthclass : sites à contacter"
  (https://claude.ai/artifact/SbH73kEjoh8rvkDs9GiUaU). When a page it cites changes, or the founders say the app is out (add the store link then),
  update the doc and say it in the report.
- `outreach/guest-article-nafc.md` (written December 7, 2026, signed December 20, 2026, offer sent the same day): a guest article in Dr. Kivlin's name for the NAFC and Bladder & Bowel Community,
  on topic 1 of the doc's email 2 (the Knack), by December 12, 2026 (she gave her GO), so it goes out within 1 week of a
  yes. Facts from the site's pages only, every number with its source, no medical advice, "Education, not medical
  advice" at the end. When a site picks topic 2 or 3, write that one next.

## Kegel exercises: 1 page every 2 days

The unwritten Kegel exercises are the group "Kegel exercises" at the top of "The list" (lines 160 to 192). Since
December 28, 2026 (founder), the 06:47 page writes 1 of them every 2 days, in order, in turn with Group A ("The order
of the day", top of this file). The 14:47 task
"Healthclass · Blog · Kegel page" is paused. The rules below apply to every Kegel line, whatever task writes it.

- **A figure owed first.** (Off for lines 162 to 192: the drawings are ready, see the note in "Drawing the woman".) At 06:47, if a ticked line below says `(figure owed, tries: 1)` or `tries: 2`, draw
  that page's woman today in place of a new Kegel page ("Drawing the woman" below; start again from the closest
  existing figure), and publish no new page that day. Still one figure a day. Done: add `figure:` to the old page, set its `updated` to today, drop the note from its line, and
  commit `Resources: <title>, the drawn woman`. Failed again after 2 rounds: write `tries: N+1` and report it. At
  `tries: 3`, write `(figure owed, tries: 3, for the founders)`: the 06:47 runs then go on with new pages, and the
  report says so once. Adding `figure:` to an old page adds no `.mdx`, so the guard ignores it.
- **Format.** Same format as the 3 first pages: copy the front matter and the sections of
  `kegel-exercises/kegels-lying-down.mdx` (`position`, `line`, `cue`, `counts`; then what it trains, how to do it, the
  count, 3 mistakes and their fix, when to stop, keep going). For a line marked "from the classes", the steps, counts
  and cue come from the app's classes (`www/js/content-pf101.js` and `www/js/content-leaks.js` in jlasne/healthclass),
  credited to the class. For a line marked "NAFC sheet", the line itself holds the facts: build the steps, `counts`
  and `cue` from them, in our words, and cite the public NAFC sheets page (see "The planned Kegel exercises").
- **Level.** Every Kegel page sets `level:` (`easy`, `moderate`, `difficult` or `very-difficult`) from the group of
  its line in "The planned Kegel exercises". The page shows it by its title and in "The exercise", and the hub
  groups the pages by level, Easy first.
- **Figure.** Every new Kegel page gets its own hand-drawn woman, at the same quality as the 3 that exist (belly
  breathing, lying down, the bridge), before it is published: follow "Drawing the woman" below. Keep `cat:` (a pose
  from `lib/cats.json`) in the front matter too: cards and the share image use it.
- **One page per search.** A move that already has a page (`classes/slow-holds`, `classes/quick-flicks`) gets no second
  page: link it from the hub. When a Kegel page answers a search of "The list", tick that line too, with
  "(done in `kegel-exercises/<slug>`)". The day the section goes live, do this for 072, 078 and 092, answered by the
  first 3 pages. A line of "The list" that a planned Kegel line "also answers" (071, 073, 079, 093, 094) waits for
  that Kegel page: skip it at 06:47.
- **Checks and publish:** steps 2 and 4 to 7, as for any page. Commit `Resources: <title>`, and tick the line here.

### Drawing the woman

**The woman is already drawn, lines 162 to 192** (founder, December 26, 2026; this wins over the steps below, the
"Figure" rule above and each line's "figure:"). Draw no new `Human*.tsx`: no figure is owed. The drawings sit in `READY` (`components/kegel/guides.ts`, images in `public/moves`).
**The voice is recorded too, lines 163 to 192** (founder, December 26, 2026). `components/kegel/next.json` holds each
page's guide: its cue, its reps and the short lines the voice says. On the day, copy the `cue` into the front matter word
for word, and write `counts` and the steps to match it. Leave `guides.ts`, `next.json` and `voice.ts` as they are: the
page picks up its drawing, its lines and its voice by itself. `figure:` stays in the front matter, but only as
the switch of the guided tool: use an existing name. Open the images first: the text must match what they show.

Read `components/kegel/FIGURES.md` first: the 3 figures, which one to copy for each planned page, how to register a
new one, and the full quality checklist.

1. **Copy** the closest figure in `components/kegel/` (the table in FIGURES.md) to `Human<Name>.tsx`, id
   `human-<slug>`. Keep its ink, head, face, hair, mat, words, arrow and CSS. Redraw only what the position needs. Our
   own drawing: never trace NAFC, another exercise sheet, a photo or another site.
2. **Move it by joints, on the page's clock.** Limbs turn around a joint, never stretch; only soft tissue scales. The
   keyframes come from the page's `cue`, with CueLoop's timing (squeeze 0.6 s, let-go 1.2 s, a breath the whole phase),
   in the order and seconds of the cue.
3. **Reduced motion and words.** The still frame: the top of the movement, a dashed line where the moving part rests,
   the arrow, both words side by side. An `aria-label` built from the cue, and a caption in `CAPTION`. Both follow the
   copy rules.
4. **Register** it in 5 places (FIGURES.md): the file, `FIGURE` and `CAPTION` in `components/kegel/ExerciseFigure.tsx`,
   the `figure` type in `lib/resources.ts`, and `figure: human-<slug>` in the page. `npm run check:resources` must pass.
5. **Screenshots.** Build, run the site, then `node tests/figure-shots.mjs http://localhost:3005 <slug> <closest slug>`.
   It shoots 4 moments of the loop and the still frame, at 390 px and 1280 px, the new figure above the existing one.
   Open `tests/screens/figures/<slug>-390.png` and `-1280.png` with the Read tool and go through the checklist in
   FIGURES.md: style, anatomy at every frame, joints joined, timing, still frame, colors from the tokens only. Fix,
   build and shoot again. One fix and a new pair of shots is a round.
6. **Fallback.** If after 2 rounds a checklist line still fails, publish the page that day with the cat and the cue
   loop (no `figure:` line), and leave the unfinished file out of `main` (delete it before the commit). Tick the page's line with `(figure owed, tries: 1)`. Say it in
   the founders' report: the page and the checklist line that failed. The next 06:47 run retries it ("A figure
   owed first").

### The planned Kegel exercises

The lines already written stay here. The unwritten ones moved to "The list", group "Kegel exercises" (December 23,
2026). Grouped by level, easiest first. Publish in this order: every Easy line before the first Moderate line, and so on.
Each line gives: the slug, the title, the search to target, the level, the position, the key facts, and the figure
to copy. Check each search on the day (step 2) and keep the page if people search it.

Where the facts come from. A line marked "NAFC sheet: <name>" holds the facts of that sheet of the National
Association For Continence (NAFC), already rewritten in our words: position, movement, hold seconds, reps, sets and
days a week. Keep those numbers as they are. Where the `cue` needs a let-go time the line does not give, use the
let-go of the closest live page. Cite the public NAFC page as a source, as
`belly-breathing.mdx` does ("National Association For Continence. Downloadable pelvic floor exercise sheets: <name>.",
https://nafc.org/downloadable-pelvic-floor-exercises/). The sheets are copyrighted: never copy a sentence or a drawing
from them. A line marked "from the classes" takes its steps and count from the app's classes ("Format" above).

The level. Each new page sets `level:` in its front matter to its group below: `easy`, `moderate`, `difficult` or
`very-difficult`. `npm run check:resources` fails without it. The hub groups the pages by level by itself.

The figure. "Figure:" names the file to copy in `components/kegel/` ("Drawing the woman" above). "Once drawn" names a
woman from an earlier line of this list: copy her if she exists by then, else the file named after "else".

#### Easy

- [x] `kegel-exercises/kegels-lying-down` · Kegels lying down · kegel exercises lying down · Easy · on your back, knees bent · live
- [x] `kegel-exercises/bridge-with-a-kegel` · Bridge with a Kegel · glute bridge with a kegel · Easy (NAFC rates the feet-flat bridges Easy) · on your back, knees bent, feet flat · live
- [x] `kegel-exercises/belly-breathing` · Belly breathing · pelvic floor breathing exercise · Easy · on your back · live (it covers the 2 NAFC sheets Diaphragmatic Breathing and Diaphragmatic Breathing With Roll)
- [x] `kegel-exercises/kegels-sitting` · Kegels sitting · kegel exercises sitting (also answers 093) · Easy · sitting tall on a firm chair, feet flat · from the classes: the squeeze and let-go of Kegels lying down, sitting · figure: HumanKegelLying.tsx, redrawn sitting on a chair
- [x] `kegel-exercises/kegels-standing` · Kegels standing · kegel exercises standing (also answers 094) · Easy · standing, feet hip-width apart · from the classes · figure: kegels-sitting once drawn, else HumanKegelLying.tsx, redrawn standing on a floor line
- [x] `kegel-exercises/the-knack` · The Knack · the knack pelvic floor (the squeeze before a cough, a sneeze or a lift) · Easy · sitting or standing · from the classes and the letter `the-knack-squeeze-before-you-sneeze` · figure: kegels-standing once drawn, else HumanKegelLying.tsx
- [x] `kegel-exercises/360-breathing` · 360 breathing · 360 breathing pelvic floor (also answers 071) · Easy · on your back, hands on your lower ribs · from the classes · figure: HumanBreathing.tsx
- [x] `kegel-exercises/ball-squeeze` · Ball squeeze · pelvic floor exercise with a ball between the knees (also answers 079) · Easy · sitting tall on a firm chair, a soft ball between your knees (the class does it sitting, then in a bridge) · from the classes: week 5, 10 reps of 5 s (breathe in 2, squeeze 1 on the out-breath, let go 2) · figure: HumanBallSqueeze.tsx, the sitting woman with a ball between her knees · live
- [x] `kegel-exercises/posterior-pelvic-tilt` · Pelvic tilt · posterior pelvic tilt exercise · Easy · on your back, knees bent, feet flat · flatten your low back into the floor as you draw your deep belly muscles in; hold 5 s, breathing normally; let go; 10 reps, 2 sets a day (NAFC sheet: Posterior Pelvic Tilt) · figure: HumanKegelLying.tsx, the pelvis rocks a little around the hip · live
- [x] `kegel-exercises/transverse-abdominis-march` · Transverse abdominis march · transverse abdominis exercises (also answers 073) · Easy · on your back, knees bent, feet flat · tighten your lower belly and lift 1 foot about 2.5 cm (1 inch), hold 2 s, set it down, then the other foot; harder: lift it a few inches with a 1 s hold; the trunk stays still; 10 reps, 1 set a day (NAFC sheets: Transverse Abdominus, Brace Supine Marching) · figure: HumanBridge.tsx, the thigh turns around the hip · live
- [x] `kegel-exercises/heel-slides` · Heel slides · heel slides · Easy · on your back, knees bent · keep your belly muscles on and slide 1 heel along the floor until the leg is straight, then slide it back; relax your belly between reps; harder: the foot hovers just off the floor on the way out, rests at the end, then comes back; 10 reps, 1 set a day (NAFC sheets: Sahrmann Level 1, Sahrmann Level 2) · figure: HumanBridge.tsx · live · heel slides 9900/mo (DataForSEO, 2026-12-18; also: heel slides exercise 4400, supine heel slides 880; was: heel slides exercise)
- [x] `kegel-exercises/gentle-crunch` · Gentle crunch · crunches for beginners · Easy · on your back, knees bent, feet flat, arms reaching toward your knees · draw your deep belly in and lift only your head a little as your fingertips reach toward your knees; hold 3 s; rest your head; 10 reps, 2 sets a day (NAFC sheet: Abdominal Crunch) · figure: HumanBridge.tsx, the head and shoulders turn around the upper back · live · crunches for beginners 210/mo (DataForSEO, 2026-12-18; also: partial crunch 90; "crunch exercise" has 8100 but means a full crunch; was: abdominal crunch for beginners)
- [x] `kegel-exercises/isometric-oblique-hold` · Oblique press · isometric oblique · Easy · on your back, knees bent · lift 1 knee until hip and knee are at 90 degrees; press the opposite hand into that knee, and the knee barely moves; head and shoulders stay down; hold 5 s; switch sides; 10 reps, 2 sets a day (NAFC sheet: Isometric Oblique Stabilization) · figure: HumanBridge.tsx (drawn from HumanTaMarch.tsx: `HumanObliquePress.tsx`) · live · isometric oblique 90/mo (DataForSEO, 2026-12-18; also: isometric core exercises 590; was: isometric oblique exercise)
- [x] `kegel-exercises/lower-trunk-rotation` · Lower trunk rotation · lower trunk rotation (windshield wipers) · Easy · on your back, knees bent, feet on the floor · let both knees fall gently to 1 side, hold 5 s, then to the other side, hold 5 s; stay in a range that feels comfortable; 10 reps, 1 set a day (NAFC sheet: Lower Trunk Rotations) · figure: `HumanTrunkRotation.tsx`, drawn December 22, 2026 from HumanTaMarch.tsx, seen from above (from her feet, without her head, it did not read as a woman on December 21) · live · lower trunk rotation 1600/mo (DataForSEO, 2026-12-18; also: lower trunk rotations 1600, windshield wiper stretch 720; "windshield wipers exercise" has 4400 but often means the harder straight-leg move; was: lower trunk rotation exercise)
- [x] `kegel-exercises/knee-to-chest-stretch` · Knee to chest stretch · knee to chest stretch · Easy · on your back, spine and pelvic floor relaxed · take a few slow breaths, then hold 1 thigh behind the knee and draw it to your chest; hold 30 s; other side; 3 reps; the double version brings both knees in, 30 s, 3 reps; 1 set a day (NAFC sheets: Single Knee-to-Chest Stretch, Double Knee-to-Chest Stretch) · figure: `HumanKneeToChest.tsx`, drawn December 24, 2026 from HumanObliquePress.tsx · live · knee to chest stretch 5400/mo (DataForSEO, 2026-12-18; also: knees to chest stretch 5400, single knee to chest stretch 880, double knee to chest stretch 390; was: knee to chest stretch)
- [x] `kegel-exercises/bridge-toes-up` · Bridge with toes up · heel bridge · Easy · on your back, knees bent, heels down, toes up · draw your deep belly in and lift your pelvic floor, then raise your hips in a straight line from shoulders to knees; lower; 10 reps, 2 sets 4 days a week; harder: arms crossed on your chest and a 5 s hold, 2 sets a day (NAFC sheets: Bridge With Toes Up, Bridge With Arms Crossed and Toes Up) · figure: `HumanBridgeToesUp.tsx`, drawn December 25, 2026 from HumanBridge.tsx · live · heel bridge 30/mo (DataForSEO, 2026-12-18; also: glute bridge toes up 10; "glute bridge" is `kegel-exercises/bridge-with-a-kegel`'s; was: glute bridge with toes up)

#### Moderate


#### Difficult


#### Very difficult


## The rules (the review)

- **Education only.** Teach, never diagnose or treat. No page promises a cure. A tool's result says "This is not a
  diagnosis". Every page gets the doctor note from the template; add page-specific lines in `doctor`.
- **Avoid medical topics.** No disease pages, no surgery recovery advice, no medicine, no scores used by doctors to
  diagnose. When a search needs a doctor, the page says so and points to one.
- **Her name.** Name her Dr. Kivlin (credential line: Dr. Kivlin, board-certified urologist). The letter and Instagram persona are Dr. Hapee Bladder. Never Dr. Dana.
- **Dr. Kivlin's confirmed positions win.** Read "Dr. Kivlin's positions, confirmed November 2026" at the top of
  `content/dana/reels-tips.md` before each page. Fluids: balance, never "drink more to pee less". Caffeine: scale back,
  never "quit". No stomach vacuums by default: core work by level instead. Grip test: optional, with the hand
  conditions note. Leave out the 3 numbers she has yet to source ("1 in 2", "6.5 years", "6 to 7 months").
- **Signed by the Health Class team.** Never write that Dr. Kivlin reviewed or wrote a page. Quote her only from text
  already on the site or in the app, or from her Instagram reels summed up in `content/dana/reels-tips.md`, as
  "Dr. Hapee Bladder, on Instagram" (a `<Try>` or `<Remember>` box, or a short quote). In a source line, write
  "Dr. Kivlin, board-certified urologist. Instagram reels on <topic> (@dr_hapee_bladder), <months>". Use her
  bladder, pelvic floor, core, breathing and gut tips. Never use her treatment tips (medicines, estrogen, injections,
  surgery, pessaries): no medical advice anywhere on the site, the founders' rule.
- **1 sentence to keep, in her words (founder, December 31, 2026).** When Dr. Kivlin said something of her own on the exact
  topic of a page, show it with `<Kivlin reel="<reel id>" date="Month D, 2026">` and 1 short line before it that sets the scene.
  Her exact words, 1 or 2 sentences, never joined or fixed. 1 quote a page, each quote on 1 page only, and none when nothing fits:
  a page without it is fine. A fact in the quote needs its source next to it. Her confirmed positions win over a reel. Chosen for
  the lines to come:
  - 195 · `DcEA3RGxL-d`, August 15, 2026 · "Why do we women care about a six step routine for our skin here, but never even give a
    thought to our skin routine down below?" (before it, say that "here" is the face)
  - 196 · `DapzRYbRN9V`, July 11, 2026 · "Are Kegels a powerful tool when done correctly? Yes. In isolation, are they enough? No."
  - 197 · `DYZr8ITxlIG`, May 16, 2026 · "I hate the word contaminated because it makes women feel dirty. It doesn't mean you're
    dirty." (for the part on a contaminated sample)
  - 193 · `DX1cQP8xMDl`, May 2, 2026 · "It can feel really scary, it can be very distressing and very uncomfortable. but it is not a
    life-threatening issue." (with the signs that need a doctor next to it)
  - 101 · `DbioKVhRFNR`, August 2, 2026 · "You can poop every day and still be constipated" (source: NIDDK)
  - 100 · `DbioKVhRFNR`, August 2, 2026 · "Your poop should be large, satisfying, predictable and clean."
  - 050 · `DadE4WvxmJZ`, July 6, 2026 · "...if you keep reinforcing the wrong ones, you're going to train your bladder to respond the
    way that you're teaching it to respond."
- **Honest comparisons.** At least 2 points where the other side wins, true and useful (price, a device, a physio, a
  feature). Then where Health Class wins. No attack on a brand. Facts dated (`checked`) and sourced. Never mention our
  store ratings or review count.
- **App facts come from `lib/app-facts.ts`.** In a comparison, every Health Class fact that can change (price, free
  week, phones, classes, daily minutes, features) is written as a token: `{app.price}`, `{app.trial}`, `{app.phones}`,
  `{app.classes}`, `{app.daily}`, `{app.minutes}`, `{app.learning}`, `{app.tracking}`, `{app.professional}`,
  `{app.device}`, `{app.languages}`, `{app.privacy}`, `{app.after}`, `{app.maker}`. Add a key there when a new fact
  is needed. `{app.price}` is built from `site.price` in `lib/site.ts` (the founders keep it equal to the app's
  plans): when it changes, set `checked` in `lib/app-facts.ts` to that day and re-read the comparisons' text.
- **Copy:** no em or en dashes, under 30 words a sentence, a number instead of an adjective, no weasel words, simple
  words, say what to do. English (US).
- **One page per search.** Do not write a page for a search an existing letter or page already answers; link to it.
- **Design:** use only the template and the components that exist (`components/Resource.tsx`, the MDX boxes of the
  letters: `<Try>`, `<Doctor>`, `<Remember>`, `<Steps>`, `<Bars>`). A new tool goes in `components/tools/` built from
  `LeakQuiz.tsx` (same card, same option tiles, same result block), registered in `components/tools/index.tsx` and in
  `TOOLS` in `scripts/check-resources.mjs`. No new colors, fonts or layouts.

## Templates

- Tool: `tools/leak-type-quiz.mdx` (`tool:` names the component). The page template sets the structure for every tool
  (since 2026-12-01): the title with the search first and "Health Class" last, 1 H1 that matches the search, the tool
  straight under the H1 and its line (no scrolling on a phone), then the byline and the short answer, the how-to in
  numbered steps, 1 section per other way people search it, the FAQ, the "More free tools" block (all the other tools,
  automatic) and 1 button to the free letters, tagged with the tool (automatic). Write the body to fit it.
- Health Class vs one other: `compare/health-class-vs-squeezy.mdx` (`rival`, `table`, `wins`, `pick`).
- 3 sides or more (X vs Y, alternatives, best of): use `sides` (Health Class as the last side), `rows` (one value per
  side), `winsBy` (every side, 2 points or more) and `pickBy`, in place of `rival`, `table`, `wins` and `pick`.
- Class or week or exercise: `classes/bladder-leaks.mdx` (`status`, `facts`, `weeks`; an exercise page sets `kind: exercise`,
  leaves `weeks` out, keeps `facts`, and uses a `<Try>` box in the body; a tool of the classes, like bladder training, sets `kind: tool`,
  keeps `status` and `facts`, and leaves `weeks` out). A class not out yet: `status: soon`.
- Made for you: `made-for-you/leak-when-you-sneeze.mdx` (`goal`, `fit`).

## The list

**For the Friday task (founder, December 26, 2026; it wins over the task's stored prompt).**
- Next pages: follow "The order of the day" (top of this file), so the 10 next pages take turns, 1 Kegel exercise then
  1 Group A page. Send for volumes the next 7 lines of each group that have none from the last 60 days. The Kegel group
  keeps its own order. Groups A to C are still sorted by intent, then difficulty, then searches.
- Search Console report, in the chat only (never a number in this repo). Lead with 3 readings, last 7 days against the 7
  before: the clicks outside the home page, the impressions at position 1 to 10, and the average position of the pages
  seen in both weeks. The site's average alone misleads: each new page starts low and pulls it down.
- Pages upgraded 14 to 45 days ago (`git log --grep "Search Console"`): impressions, clicks and position before and
  after, so we see which upgrades work. First one to judge: `tools/weeks-postpartum-calculator`, upgraded December 24, 2026.
- Compare the average position of the Kegel exercises and of the comparisons over 28 days. Say if the turns should change.

**DataForSEO wording (founder, December 16, 2026).** **Order by intent (founder, December 23, 2026; it replaces "keep the order" and "biggest search first").** After
the group "Kegel exercises", every unwritten line sits in a group: A = the reader is choosing (best, vs, price,
review, app, plan, a brand or a device), B = she has a problem to solve now, C = she is curious. Inside a group:
easiest DataForSEO keyword difficulty first, then the most searches. A line whose Google page 1 holds only very large
sites (Amazon, Healthline, big retailers) or mostly the brand itself moves to the end of its group, with the reason.
On hold, never deleted: group C lines under 50 searches a month, and lines that repeat a live page. The Friday task
places new lines the same way. The page tasks make no
DataForSEO call: they use the search words and the volume already written on their line, in the title, the H2s and
the FAQ (and the slug only if the page is not written yet). One batch a week, Friday 10:13, by "Healthclass · Blog ·
weekly topics": all the search ideas (3 to 6 per line) for the next 14 unticked lines in ONE Google Ads search volume
call (US, English). A related-keywords call only for a line with under 3 ideas. Cap: 0.50 USD a week. Read the
balance first: under 10 USD, make no call and tell the founder. Write each call's real cost (the `cost` field of the
answer) and the balance after in "DataForSEO spend" at the end of this file. Line format:
"· <words> <N>/mo (DataForSEO, <date>; also: ...; was: ...)".

### Kegel exercises

1 every 2 days at 06:47 until done, easiest first, in turn with Group A ("The order of the day", top of this file), in
the Kegel format ("Kegel exercises: 1 page every 2 days" and "Drawing the woman").

- [x] 162 · `kegel-exercises/clamshell` · Clamshell · clamshell exercise · Easy (no NAFC sheet: placed with the Easy moves that lie down and move 1 leg) · lying on your side, knees bent, feet together · from the classes · drawing: the app's clamshell frames (`GUIDES` in `components/kegel/guides.ts`), figure name `human-kegel-lying` as the switch · live · clamshell exercise 33100/mo (DataForSEO, 2026-12-18; also: clam shell exercise 33100; was: clamshell exercise for the pelvic floor)
- [x] 163 · `kegel-exercises/ab-bracing-sitting` · Belly brace sitting · abdominal bracing · Easy · sitting tall on a firm chair · fingertips on your relaxed belly, 1 on each side of your belly button; breathe in and hold 5 s; breathe out and brace your belly so it firms under your fingers; 10 reps, 1 set a day (NAFC sheet: Transverse Abdominus, Bracing While Sitting) · drawing: `READY` in `components/kegel/guides.ts`, figure name `human-kegel-lying` as the switch · live · abdominal bracing 1300/mo (DataForSEO, 2026-12-18; also: abdominal bracing exercise 1300, how to brace your core 590, core bracing 480; was: abdominal bracing exercise)
- [x] 164 · `kegel-exercises/seated-marching` · Seated marching · seated marching · Easy · sitting tall on a firm chair, an elastic band around your lower thighs · tighten your deep belly muscles and lift 1 knee up against the band, hold 2 s, set it down, then the other knee; 10 reps, 1 set a day (NAFC sheet: Seated Marching With Elastic Band) · drawing: `READY` in `components/kegel/guides.ts`, figure name `human-kegel-lying` as the switch · live · seated marching 590/mo (DataForSEO, 2026-12-18; also: seated march 590, seated marching exercise 480; was: seated marching exercise)
- [x] 165 · `kegel-exercises/seated-oblique-twist` · Seated oblique twist · seated oblique twist · Easy · sitting tall, feet flat · tighten your deep belly muscles; as you breathe out, lift 1 foot and bring that knee to the opposite elbow; hold 1 s; 10 reps, 2 sets twice a day (NAFC sheet: Seated Oblique Rotation) · drawing: `READY` in `components/kegel/guides.ts`, figure name `human-kegel-lying` as the switch · live · seated oblique twist 170/mo (DataForSEO, 2026-12-18; also: seated oblique crunch 70; "seated twist exercise" has 320 but often means a stretch; was: seated oblique twist)
- [x] 166 · `kegel-exercises/ball-marching` · Exercise ball marching · stability ball marching · Easy · sitting tall on an exercise ball, feet flat · tighten your deep belly muscles and lift 1 foot off the floor, hold 2 s, set it down, then the other; only the legs move, the spine stays tall; 10 reps, 1 set a day (NAFC sheet: Exercise Ball Marching) · drawing: `READY` in `components/kegel/guides.ts`, figure name `human-kegel-lying` as the switch · live · stability ball marching 10/mo (DataForSEO, 2026-12-18; also: stability ball exercises for balance 90; "exercise ball exercises for seniors" has 590 but names an age group; was: exercise ball marching)
- [ ] 167 · `kegel-exercises/wall-push-up` · Wall push-up · wall push ups · Easy · standing, facing a wall a little closer than arm's length, hands on the wall · tighten your deep belly and pelvic floor, bend your elbows to bring your body toward the wall, push back before you touch it, then let go; feet and hands stay put; 10 reps, 2 sets 2 days a week (NAFC sheet: Wall Push Ups) · figure: kegels-standing once drawn, else HumanBridge.tsx, she turns around the ankles and the elbows bend · wall push ups 14800/mo (DataForSEO, 2026-12-18; also: wall pushups 2400, wall push ups for beginners 480; was: wall push ups pelvic floor)
- [ ] 168 · `kegel-exercises/standing-march` · Standing march · standing marches · Easy · standing · tighten your deep belly muscles, lift 1 knee, hold 2 s, set the foot down with the belly still braced; 10 reps, then the other leg; 1 set a day (NAFC sheet: Standing Marching/Single Leg, 2 copies) · figure: kegels-standing once drawn, else HumanBridge.tsx · standing marches 1900/mo (DataForSEO, 2026-12-18; also: marching in place exercise 480; "standing knee raise" has 2900 but often means an ab move; was: standing marching exercise)
- [ ] 169 · `kegel-exercises/weight-shift` · Side weight shift · weight shift exercise · Easy, needs balance · standing, knees a little bent, a chair or counter in reach · shift your weight slowly onto 1 leg as you do a Kegel, hold 2 s, let go; then the other side; 10 reps, 1 set 4 days a week (NAFC sheet: Weight Shift Lateral) · figure: kegels-standing once drawn, else HumanKegelLying.tsx · weight shift exercise 320/mo (DataForSEO, 2026-12-18; also: weight shifting exercises 320, lateral weight shift 170; was: lateral weight shift exercise)
- [ ] 170 · `kegel-exercises/mini-squat` · Mini squat with a Kegel · mini squat · Easy, needs balance · standing, feet shoulder-width apart, toes forward, a chair in reach · lift your pelvic floor and keep it up as you bend your knees and sit back about as low as a chair seat; knees stay over your toes, not past them; stand up and let go; 10 reps, 1 set 3 days a week (NAFC sheet: Mini Squat) · figure: kegels-standing once drawn, else HumanBridge.tsx, hip, knee and ankle turn together · mini squat 1300/mo (DataForSEO, 2026-12-18; also: kegel squat 210; was: mini squat with kegel)
- [ ] 171 · `kegel-exercises/plie-squat` · Plié squat · plie squat · Easy, needs balance · standing, feet a little wider than your hips, weight in your heels, a chair in reach · squat as if you sit onto a bench as you lift your pelvic floor; stand and let go; 10 reps, 2 sets 2 days a week (NAFC sheet: Plié Squat) · figure: mini-squat once drawn, else HumanBridge.tsx · plie squat 3600/mo (DataForSEO, 2026-12-18; also: plie squats 3600; "sumo squat" has 60500 but is a close cousin, often with weights: use it once; was: plie squat pelvic floor)
- [ ] 172 · `kegel-exercises/bird-dog-arms` · Bird dog, arms only · bird dog exercise for beginners · Easy · on your hands and knees, back flat · draw your belly button in and lift your pelvic floor lightly; reach 1 arm forward, hold 3 s, bring it back; then the other arm; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 1) · figure: HumanBridge.tsx, 1 arm turns around the shoulder; she is drawn on all fours once here, then reused by the 2 other bird dogs · bird dog exercise for beginners 110/mo (DataForSEO, 2026-12-18; also: bird dog modified 40; "bird dog exercise" is the full bird dog line's; was: bird dog exercise for beginners)
- [ ] 173 · `kegel-exercises/straight-leg-raise` · Straight leg raise · straight leg raise · Moderate (the sheet says easy to moderate) · on your back, 1 knee bent with the foot flat · lift the other leg with the knee straight, hold 1 s, lower; then the other leg; 10 reps, 1 set a day (NAFC sheet: Straight Leg Raise) · figure: HumanBridge.tsx, the straight leg turns around the hip · straight leg raise 12100/mo (DataForSEO, 2026-12-18; also: straight leg raise exercise 1000, supine straight leg raise 320; was: straight leg raise exercise)
- [ ] 174 · `kegel-exercises/pelvic-tilt-crunch` · Pelvic tilt with a crunch · pelvic tilt crunch · Moderate · on your back, knees bent, arms crossed on your chest · press your low back into the floor, draw your deep belly in and lift your head; hold 3 s; rest your head; 10 reps, 2 sets a day (NAFC sheet: Pelvic Tilt With Crunch) · figure: gentle-crunch once drawn, else HumanBridge.tsx · pelvic tilt crunch 30/mo (DataForSEO, 2026-12-18; was: pelvic tilt crunch)
- [ ] 175 · `kegel-exercises/oblique-curl-up` · Oblique curl-up · oblique crunch · Moderate · on your back, knees bent · draw your deep belly in and curl your head and shoulders up and to 1 side until the shoulder blade leaves the floor; reach both hands past the outside of the opposite knee; hold 3 s; 10 reps, 2 sets a day (NAFC sheet: Partial Curl-Up, Obliques) · figure: gentle-crunch once drawn, else HumanBridge.tsx · oblique crunch 8100/mo (DataForSEO, 2026-12-18; also: oblique curl up 20; was: oblique crunch for beginners)
- [ ] 176 · `kegel-exercises/oblique-reach` · Oblique reach · oblique reach · Moderate · on your back · lift 1 leg as you curl up and reach the opposite hand toward that foot (easier: keep the knee bent); hold 3 s; lower; 10 reps on 1 side, then 10 on the other; 2 sets a day (NAFC sheet: Oblique Reaches) · figure: gentle-crunch once drawn, else HumanBridge.tsx · oblique reach 50/mo (DataForSEO, 2026-12-18; also: oblique reach exercise 10; was: oblique reach exercise)
- [ ] 177 · `kegel-exercises/bridge-with-a-ball` · Bridge with a ball · bridge with ball squeeze · Moderate · on your back, knees bent, a ball or pillow between your knees · draw your deep belly in and lift your pelvic floor; raise your hips and hold 3 s in a straight line from shoulders to knees, the ball kept in place; lower and let go; 10 reps, 2 sets 4 days a week (NAFC sheet: Bridge With Adduction; also in the classes) · figure: HumanBridge.tsx, the ball rides with the knee · bridge with ball squeeze 110/mo (DataForSEO, 2026-12-18; also: glute bridge with ball 90, glute bridge with ball between knees 20; was: bridge with a ball between the knees)
- [ ] 178 · `kegel-exercises/dead-bug` · Dead bug · dead bug exercise · Moderate · on your back, arms up, knees raised over your hips · belly tight, straighten 1 leg toward the floor as the opposite arm goes back past your head; come back; then the other pair; a bigger reach is harder; 10 reps, 2 sets a day (NAFC sheet: Dying Bug; also in the classes) · figure: HumanBridge.tsx · dead bug exercise 165000/mo (DataForSEO, 2026-12-18; also: dead bug 135000; was: dead bug exercise for the pelvic floor)
- [ ] 179 · `kegel-exercises/bird-dog-leg-reach` · Bird dog, leg reach · quadruped hip extension · Moderate · on your hands and knees, back flat · belly in, a light pelvic floor lift; slide 1 leg back with the toes on the floor; breathe in and squeeze your buttock to lift the heel until the leg is straight; hold 3 s; breathe out and lower; then the other leg; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 2) · figure: bird-dog-arms once drawn, else HumanBridge.tsx · quadruped hip extension 1300/mo (DataForSEO, 2026-12-18; also: quadruped leg lift 260; "donkey kicks" has 22200 but bends the knee, a different move; was: quadruped hip extension)
- [ ] 180 · `kegel-exercises/plank-on-your-knees` · Plank on your knees · modified plank · Moderate (no NAFC sheet: easier than the Very difficult side plank, harder than the Easy floor moves) · forearms and knees on the mat · from the classes · figure: HumanBridge.tsx, the trunk turns around the knee · modified plank 2400/mo (DataForSEO, 2026-12-18; also: knee plank 1900, plank on knees 1900; was: plank on your knees for the pelvic floor)
- [ ] 181 · `kegel-exercises/ball-arm-leg-raise` · Ball arm and leg raise · stability ball balance exercises · Moderate, needs balance and a ball · sitting tall on an exercise ball · tighten your deep belly muscles; lift 1 arm and the opposite leg, hold 2 s, lower; then the other pair; 10 reps, 1 set 4 days a week (NAFC sheet: Exercise Ball Seated Alternate Arms & Legs; the same move is in the Easy folder as Seated Marching, Alternate Arms and Legs, and is listed once, here) · figure: ball-marching once drawn, else HumanBridge.tsx · stability ball balance exercises 90/mo (DataForSEO, 2026-12-18; the exact wordings had no measurable volume; was: exercise ball arm and leg raise)
- [ ] 182 · `kegel-exercises/single-leg-reach` · Single leg reach · single leg balance exercises · Moderate, needs balance · standing on 1 leg, a chair in reach · lift your pelvic floor and reach the opposite arm forward as far as you stay balanced; hold 2 s; come back and let go; 10 reps, then the other leg and arm; 1 set 4 days a week; the squeeze can be slow, quick or both (NAFC sheet: Single Leg Stance, Reach Forward) · figure: kegels-standing once drawn, else HumanBridge.tsx · single leg balance exercises 1600/mo (DataForSEO, 2026-12-18; also: single leg stance 1000, single leg reach 390; was: single leg stance exercise)
- [ ] 183 · `kegel-exercises/tabletop-toe-taps` · Tabletop toe taps · supine toe taps · Difficult (the sheet says moderate to difficult) · on your back, low back flat, legs in tabletop (hips and knees at 90 degrees) · keep your low back down; lower 1 foot until it almost touches the floor, hold 1 s, bring it back; then the other leg; 10 reps, 1 set a day (NAFC sheet: Supine 90-90 Marching/Pelvic Bracing) · figure: dead-bug once drawn, else HumanBridge.tsx · supine toe taps 320/mo (DataForSEO, 2026-12-18; also: toe taps core exercise 110, tabletop toe taps 110; "toe taps" has 6600 but includes the standing cardio move; was: toe taps core exercise)
- [ ] 184 · `kegel-exercises/band-knee-pull` · Band knee pull · supine marching · Difficult (the sheet says moderate to difficult) · on your back, an elastic band looped around your feet · pull 1 knee toward your chest against the band, hold 1 s, lower; then the other; 10 reps, 1 set a day (NAFC sheet: Looped Elastic Band Hip Flexion/Supine Marching) · figure: HumanBridge.tsx, the band in plum line · supine marching 720/mo (DataForSEO, 2026-12-18; also: brace supine marching 30; was: resistance band supine marching)
- [ ] 185 · `kegel-exercises/bicycle-brace` · Slow bicycle · supine bicycle exercise · Difficult · on your back, knees bent, both feet off the floor · straighten 1 leg out, hold 1 s, bend it back; then the other; 10 reps, 1 set a day (NAFC sheet: Unsupported Bicycle Brace) · figure: tabletop-toe-taps once drawn, else HumanBridge.tsx · supine bicycle exercise 50/mo (DataForSEO, 2026-12-18; also: slow bicycle crunches 170; "bicycle crunches" has 60500 but adds a twist and a head lift; was: slow bicycle exercise)
- [ ] 186 · `kegel-exercises/foam-roller-march` · Foam roller march · foam roller core exercises · Difficult, needs balance · lying along a foam roller, head and buttocks on it · press your low back onto the roller; lift 1 leg, hold 1 s, lower; then the other; 10 reps, 1 set a day (NAFC sheet: Foam Roll Marching) · figure: HumanBridge.tsx, the roller in sky fill in place of the mat · foam roller core exercises 590/mo (DataForSEO, 2026-12-18; also: foam roller dead bug 90; the marching wordings had no measurable volume; was: foam roller marching)
- [ ] 187 · `kegel-exercises/dumbbell-pullover` · Dumbbell pullover · dumbbell pullover · Difficult · on your back, knees bent, a light weight or a can in each hand · draw your deep belly in; take both weights up and back over your head, elbows a little bent; hold 3 s; bring them back with your shoulders down and belly firm; 10 reps, 2 sets a day (NAFC sheet: Dumbbell Pull Over) · figure: HumanBridge.tsx, the arms turn around the shoulder · dumbbell pullover 74000/mo (DataForSEO, 2026-12-18; also: lying dumbbell pullover 720; was: dumbbell pullover for core)
- [ ] 188 · `kegel-exercises/bird-dog` · Bird dog · bird dog exercise (the class calls it Superman) · Difficult · on your hands and knees, back flat · belly in, a light pelvic floor lift; reach 1 leg back and the opposite arm forward; hold 3 s with your pelvis and back still; lower; then the other pair; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 3, also on the sheet with all 3 options; also in the classes) · figure: bird-dog-arms once drawn, else HumanBridge.tsx · bird dog exercise 90500/mo (DataForSEO, 2026-12-18; also: bird dog core exercise 880; "superman exercise" (12100) is a different move, face down; was: bird dog exercise)
- [ ] 189 · `kegel-exercises/lateral-lunge` · Side lunge with a Kegel · lateral lunge · Difficult, needs balance · standing, feet close together, a chair in reach · step out to 1 side and bend into a lunge as you lift your pelvic floor; knees over your toes; arms forward for balance; hold 2 s; come back and let go; then the other side; 10 reps, 1 set 4 days a week (NAFC sheet: Lateral Lunge) · figure: mini-squat once drawn, else HumanBridge.tsx · lateral lunge 22200/mo (DataForSEO, 2026-12-18; also: side lunge 14800; was: lateral lunge pelvic floor)
- [ ] 190 · `kegel-exercises/band-bicycle` · Band bicycle · resistance band bicycle · Very difficult · on your back, an elastic band around your feet · tilt your pelvis to flatten your low back; lift both feet; straighten 1 leg against the band, hold 2 s, bend it back; then the other, like pedaling; 10 reps, 1 set a day (NAFC sheet: Elastic Band Bicycle Brace) · figure: bicycle-brace once drawn, else HumanBridge.tsx · resistance band bicycle 10/mo (DataForSEO, 2026-12-18; also: resistance band core exercises 1600; was: resistance band bicycle exercise)
- [ ] 191 · `kegel-exercises/ball-crunch-touch` · Ball crunch touch · ball crunch · Very difficult · on your back, knees bent, feet flat, a ball or pillow held over your head · bring both knees to your chest and the ball to your knees until they touch; hold 3 s; slowly back to the start; 10 reps, 2 sets a day (NAFC sheet: Supine Crunch Touch With Exercise Ball) · figure: dead-bug once drawn, else HumanBridge.tsx · ball crunch 590/mo (DataForSEO, 2026-12-18; also: exercise ball pass 70; "exercise ball crunch" has 4400 but means a crunch lying on the ball; was: exercise ball crunch)
- [ ] 192 · `kegel-exercises/side-plank-crunch` · Side plank crunch · side plank crunch · Very difficult · on your side, up on 1 elbow and your feet, spine straight, top hand at your head · belly tight; bring the top elbow and the top knee toward each other; hold 3 s; back to the plank; 10 reps, 2 sets a day (NAFC sheet: Side Plank Crunches) · figure: plank-on-your-knees once drawn, else HumanBridge.tsx · side plank crunch 720/mo (DataForSEO, 2026-12-18; also: side plank knee to elbow 70; was: side plank crunch)

### Group A: choosing

- [x] 112 · `compare/health-class-vs-elitone` · elitone · elitone 2400/mo (DataForSEO, 2026-12-18; also: elitone reviews 1300, elitone device 880; was: elitone reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [x] 194 · `made-for-you/pelvic-floor-therapy` · what is pelvic floor therapy (picked by Jeremy, 2026-12-26: his priority, it stays right after Elitone in any sort; do I need it, what happens at a first visit, what it costs, when it is worth it; link both ways with `compare/pelvic-floor-therapy-vs-kegels`, which keeps "can a program at home replace it") · what is pelvic floor therapy 6600/mo (DataForSEO, 2026-12-25; also: what happens at pelvic floor therapy 210, is pelvic floor therapy worth it 110) · live · placed by the founder, difficulty to check on Friday
- [x] 195 · `made-for-you/vaginal-estrogen-and-leaks` · does vaginal estrogen help bladder leaks (picked by Jeremy, 2026-12-26: medical sources opened that day; what studies found, for which leaks, how long it takes; the choice belongs to her doctor; no dose advice; link both ways with `made-for-you/menopause`; questions women ask, for the FAQ: does it help with cough leaks, how long before a change, is it safe for years, why the price changes from one pharmacy to the next; "where do I put it" and "how often" go to her doctor or pharmacist) · volume and difficulty to check on Friday · intent B, placed here by the founder (2026-12-26): keep 194 to 198 in this order, before line 077, in any sort
- [ ] 196 · `made-for-you/kegels-not-working` · kegels not working (picked by Jeremy, 2026-12-26: the usual reasons, technique first, how many weeks before a change, when to see a pelvic floor therapist; for a tight pelvic floor, point to a therapist and give no program: that path waits for Dr. Kivlin, like line 019) · kegels not working 20/mo (DataForSEO, 2027-01-01; also: do kegels really work 1300, how long do kegels take to work 480, do kegels work 3600; the bigger words ask another question: use them in the H2s and the FAQ, and link to the letters that answer them) · intent B, difficulty 10 (DataForSEO, 2027-01-01), placed here by the founder (2026-12-26): keep 194 to 198 in this order, before line 077, in any sort
- [ ] 197 · `made-for-you/uti-symptoms-negative-test` · uti symptoms but negative test (picked by Jeremy, 2026-12-26: medical sources opened that day; the known causes, what to ask the doctor; signs that need care the same day at the top; the same tight pelvic floor rule as line 196) · uti symptoms but no uti 3600/mo (DataForSEO, 2027-01-01; also: uti symptoms but negative test 480, contaminated urine sample 320, uti symptoms negative culture 210, painful urination but no uti 140, blood in urine no infection female 70, burning when peeing no uti 50; was: uti symptoms but negative test) · intent B, difficulty 0 (DataForSEO, 2027-01-01), placed here by the founder (2026-12-26): keep 194 to 198 in this order, before line 077, in any sort
- [ ] 198 · `made-for-you/pregnant-pee-or-water-breaking` · pee or amniotic fluid (picked by Jeremy, 2026-12-26: medical sources opened that day; at the top: in doubt, call your doctor or midwife now; then leaks in pregnancy and what helps) · did my water break or did i pee 590/mo (DataForSEO, 2027-01-01; also: pee or amniotic fluid 390, water breaking vs pee 390, leaking amniotic fluid or pee 170; was: pee or amniotic fluid) · intent B, difficulty 12 (DataForSEO, 2027-01-01), placed here by the founder (2026-12-26): keep 194 to 198 in this order, before line 077, in any sort
- [ ] 077 · `compare/health-class-vs-sword-bloom` · sword bloom · sword bloom 1000/mo (DataForSEO, 2026-12-18; also: sword health bloom 210, bloom pelvic health 210, sword bloom reviews 170; was: sword bloom reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 126 · `compare/health-class-vs-leva` · leva pelvic health system · leva pelvic health system 590/mo (DataForSEO, 2026-12-18; also: leva device 170, leva pelvic health system reviews 70; was: leva pelvic health system reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 133 · `compare/health-class-vs-yarlap` · yarlap · yarlap 480/mo (DataForSEO, 2026-12-18; also: yarlap reviews 170; was: yarlap reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 148 · `compare/health-class-vs-emsella` · emsella chair reviews · emsella chair reviews 480/mo (DataForSEO, 2026-12-18; also: emsella negative reviews 320, emsella reviews 210, emsella chair side effects 170; "emsella chair" (8100) is 049's; was: emsella chair reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 147 · `compare/health-class-vs-pelvic-floor-strong` · pelvic floor strong reviews · pelvic floor strong reviews 210/mo (DataForSEO, 2026-12-18; also: pelvic floor strong 210; was: pelvic floor strong reviews) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 201 · `compare/bulking-injections-vs-sling` · urethral bulking vs sling (picked by Jeremy, 2026-12-31: what each one is, what studies found, what the days after look like, questions for the surgeon; the choice belongs to her and her doctor, no advice; medical sources opened that day; quote for the page: "try to be careful about not scaring them out of an option that maybe wasn't right for you, but could be right for them." `DXj5gHlkWEw`, April 25, 2026) · urethral bulking vs sling 170/mo (DataForSEO, 2027-01-01; also: bulkamid 6600, bladder sling 5400, urethral bulking injections 1300, bulkamid reviews 320) · intent A, difficulty 0 (DataForSEO, 2027-01-01)
- [ ] 130 · `compare/perifit-vs-emy` · emy kegel trainer · emy kegel trainer 30/mo (DataForSEO, 2026-12-18; also: emy kegel 30, emy vs perifit 10; was: perifit vs emy) · intent A, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 104 · `compare/kegel-balls-vs-weights` · kegel weights · kegel weights 5400/mo (DataForSEO, 2026-12-18; also: vaginal weights 1000, vaginal cones 590; was: kegel balls vs weights) · intent A, difficulty 2 (DataForSEO, 2026-12-23)
- [ ] 057 · `compare/health-class-vs-mutu-system` · mutu system · mutu system 210/mo (DataForSEO, 2026-12-18; also: mutu system review 10, mutu system reviews 10; was: mutu system vs) · intent A, difficulty 3 (DataForSEO, 2026-12-23)
- [ ] 132 · `compare/best-pelvic-floor-trainer-for-women` · pelvic floor trainer · pelvic floor trainer 4400/mo (DataForSEO, 2026-12-18; also: best pelvic floor trainer 590, pelvic floor trainer for women 480; "pelvic floor exerciser" shows 135000 only because Google counts it with "pelvic floor exercises"; was: pelvic floor trainer for women) · intent A, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 058 · `compare/health-class-vs-restore-your-core` · restore your core · restore your core 880/mo (DataForSEO, 2026-12-18; also: restore your core reviews 70, restore your core program 30; was: restore your core reviews) · intent A, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 142 · `compare/health-class-vs-easy-kegel` · easy kegel app · easy kegel app 110/mo (DataForSEO, 2026-12-18; also: easy kegel 40; "kegel app" (480) is generic: it suits 144; was: easy kegel app) · intent A, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 119 · `compare/health-class-vs-bloom-method` · the bloom method · the bloom method 260/mo (DataForSEO, 2026-12-18; also: bloom method 210, what is the bloom method 10; was: what is the bloom method) · intent A, difficulty 6 (DataForSEO, 2026-12-23)
- [ ] 059 · `compare/health-class-vs-kegel8` · kegel8 · kegel8 210/mo (DataForSEO, 2026-12-18; also: kegel8 ultra 20 70, kegel8 reviews 20; was: is kegel8 worth it) · intent A, difficulty 7 (DataForSEO, 2026-12-23)
- [ ] 118 · `compare/health-class-vs-expecting-and-empowered` · expecting and empowered · expecting and empowered 720/mo (DataForSEO, 2026-12-18; also: expecting and empowered app 70, expecting and empowered reviews 40; was: expecting and empowered reviews) · intent A, difficulty 8 (DataForSEO, 2026-12-23)
- [ ] 145 · `compare/best-free-pelvic-floor-app` · free kegel app · free kegel app 170/mo (DataForSEO, 2026-12-18; also: best free kegel app 20, free pelvic floor app 10; was: best pelvic floor app free) · intent A, difficulty 8 (DataForSEO, 2026-12-23)
- [ ] 117 · `classes/postpartum` · postpartum workout program (status: soon) · postpartum workout program 720/mo (DataForSEO, 2026-12-18; also: postpartum recovery exercises 720, postpartum exercise program 390, postpartum class 110; was: postpartum class) · intent A, difficulty 9 (DataForSEO, 2026-12-23)
- [ ] 083 · `compare/health-class-vs-origin` · origin pelvic floor therapy · origin pelvic floor therapy 720/mo (DataForSEO, 2026-12-18; also: origin pelvic floor 320; "origin physical therapy" has 18100 but covers all of Origin's care and other clinics named Origin, so it stays out of the title; was: origin pelvic floor therapy reviews) · intent A, difficulty 11 (DataForSEO, 2026-12-23)
- [ ] 143 · `compare/health-class-vs-kegel-exercises-leap` · kegel exercises app · kegel exercises app 480/mo (DataForSEO, 2026-12-18; also: kegel app for women 40; was: kegel exercises app for women) · intent A, difficulty 12 (DataForSEO, 2026-12-23)
- [ ] 144 · `compare/best-kegel-app-for-women` · best kegel app · best kegel app 140/mo (DataForSEO, 2026-12-18; also: best kegel exercise app 140, kegel app 480; was: best kegel app for women) · intent A, difficulty 13 (DataForSEO, 2026-12-23)
- [ ] 141 · `compare/health-class-vs-kegel-trainer` · kegel trainer app · kegel trainer app 480/mo (DataForSEO, 2026-12-18; "kegel trainer" has 1900 but mostly means devices; was: kegel trainer app review) · intent A, difficulty 15 (DataForSEO, 2026-12-23)
- [ ] 138 · `compare/bloom-method-vs-every-mother` · bloom method vs every mother · bloom method vs every mother 10/mo (DataForSEO, 2026-12-18; also: every mother vs bloom method 10; was: bloom method vs every mother) · intent A, difficulty 19 (DataForSEO, 2026-12-23)
- [ ] 134 · `compare/every-mother-vs-mutu-system` · mutu system vs every mother · mutu system vs every mother 10/mo (DataForSEO, 2026-12-18; also: every mother vs mutu 10; was: mutu system vs every mother) · intent A, difficulty 43 (DataForSEO, 2026-12-23)
- [ ] 049 · `compare/emsella-vs-kegels` · emsella chair vs kegels · emsella chair vs kegels 8100/mo (DataForSEO, 2026-12-16; 8100 is "emsella chair"; also: emsella chair reviews 480, emsella chair cost 210, does emsella work 110; was: emsella vs kegels) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 060 · `compare/perifit-alternatives` · perifit alternative · perifit alternative 10/mo (DataForSEO, 2026-12-18; also: perifit alternatives 10; was: perifit alternative) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 061 · `compare/elvie-trainer-alternatives` · elvie trainer alternative · elvie trainer alternative 10/mo (DataForSEO, 2026-12-18; also: elvie alternative 10; "elvie alternative" also means Elvie's breast pump, so it stays out of the title; was: elvie trainer alternative) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 115 · `compare/best-pelvic-floor-app-for-pregnancy` · pregnancy pelvic floor app · pregnancy pelvic floor app 10/mo (DataForSEO, 2026-12-18; also: pelvic floor app pregnancy 10; "best pregnancy exercise app" has 210 but means general workouts; was: best pelvic floor app for pregnancy) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 127 · `compare/perifit-vs-kegel8` · perifit vs kegel8 · perifit vs kegel8 10/mo (DataForSEO, 2026-12-18; was: kegel8 vs perifit) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 128 · `compare/kegel8-vs-elvie-trainer` · elvie vs kegel8 · elvie vs kegel8 10/mo (DataForSEO, 2026-12-18; was: kegel 8 vs elvie) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 135 · `compare/restore-your-core-vs-mutu-system` · restore your core vs mutu · restore your core vs mutu 10/mo (DataForSEO, 2026-12-18; was: restore your core vs mutu) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 136 · `compare/every-mother-vs-restore-your-core` · every mother vs restore your core · every mother vs restore your core 0/mo (DataForSEO, 2026-12-18; no comparison wording had measurable volume; restore your core 880, every mother app 170 on their own; was: every mother vs restore your core) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 137 · `compare/expecting-and-empowered-vs-every-mother` · expecting and empowered vs every mother · expecting and empowered vs every mother 0/mo (DataForSEO, 2026-12-18; also: every mother review 210, every mother app 170; no comparison wording had measurable volume; was: expecting and empowered vs every mother) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 139 · `compare/every-mother-alternatives` · every mother alternatives · every mother alternatives 0/mo (DataForSEO, 2026-12-18; also: every mother app 170; no alternative wording had measurable volume; was: every mother alternatives) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 140 · `compare/mutu-system-alternatives` · mutu system alternatives · mutu system alternatives 0/mo (DataForSEO, 2026-12-18; also: mutu system 210; no alternative wording had measurable volume; was: mutu system alternatives) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 146 · `compare/squeezy-alternatives` · squeezy alternatives · squeezy alternatives 0/mo (DataForSEO, 2026-12-18; no alternative wording had measurable volume; "squeezy app" (170) is 004's; was: squeezy alternatives) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 149 · `compare/emsella-vs-pelvic-floor-therapy` · emsella vs pelvic floor therapy · emsella vs pelvic floor therapy 0/mo (DataForSEO, 2026-12-18; also: emsella 6600, emsella chair price 390; no comparison wording had measurable volume; was: emsella vs pelvic floor therapy) · intent A, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 129 · `compare/perifit-vs-kgoal` · kgoal · kgoal 1600/mo (DataForSEO, 2026-12-18; also: kgoal boost 480, kgoal review 70, perifit vs kgoal 10; was: perifit vs kgoal) · intent A, difficulty 0 (DataForSEO, 2026-12-23); moved down: Google page 1 is the brand owns 6 of 10 results
- [ ] 076 · `compare/health-class-vs-hinge-health-pelvic` · hinge health pelvic floor · hinge health pelvic floor 210/mo (DataForSEO, 2026-12-18; the other Hinge Health wordings had no measurable volume; was: hinge health pelvic floor) · intent A, difficulty 0 (DataForSEO, 2026-12-23); moved down: Google page 1 is the brand owns 7 of 10 results
- [ ] 084 · `compare/hinge-health-pelvic-alternatives` · hinge health pelvic trainer · hinge health pelvic trainer 1000/mo (DataForSEO, 2026-12-18; the alternative wordings had no measurable volume; was: hinge health pelvic trainer alternative) · intent A, difficulty 1 (DataForSEO, 2026-12-23); moved down: Google page 1 is the brand owns 7 of 10 results
- [ ] 098 · `compare/kegel-balls-vs-kegel-exercises` · kegel balls · kegel balls 18100/mo (DataForSEO, 2026-12-18; also: do kegel balls work 210, kegel balls benefits 90; was: kegel balls vs kegel exercises) · intent A, difficulty 10 (DataForSEO, 2026-12-23); moved down: Google page 1 is retail and health giants (Amazon, Healthline, CVS, Target, Walmart)

### Group B: a problem to solve now

- [ ] 087 · `compare/kegels-vs-reverse-kegels` · reverse kegels · reverse kegels 9900/mo (DataForSEO, 2026-12-18; also: reverse kegel exercise 9900, how to do reverse kegels 1300, kegels vs reverse kegels 210; was: kegels vs reverse kegels) · intent B, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 193 · `made-for-you/prolapse-after-birth` · prolapse after birth (picked by Jeremy, 2026-12-25: what it feels like, who to see; symptoms go to a doctor; line 122 keeps the exercises, so link both ways once both are live) · prolapse after birth 2400/mo (DataForSEO, 2026-12-25; also: postpartum prolapse 2400, mild prolapse 210) · intent B, difficulty 0 (DataForSEO, 2026-12-25)
- [ ] 055 · `made-for-you/nurses` · holding pee too long · holding pee too long 1000/mo (DataForSEO, 2026-12-18; also: nurse bladder 170, is holding pee bad 70; the nurse wordings had no measurable volume; was: pelvic floor for nurses / holding pee at work) · intent B, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 105 · `made-for-you/overweight` · obesity and incontinence · obesity and incontinence 110/mo (DataForSEO, 2026-12-18; also: weight loss and incontinence 50; was: pelvic floor exercises for overweight women) · intent B, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 065 · `made-for-you/jump-rope` · peeing when jumping rope · peeing when jumping rope 20/mo (DataForSEO, 2026-12-18; also: pee when jumping rope 20, jump rope pelvic floor 10; was: bladder leaks when jumping rope) · intent B, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 050 · `tools/how-often-should-you-pee` · how many times a day should you pee (Dr. Kivlin, confirmed November 2026: balance, pale yellow urine; clearer urine irritates less; sip steadily, drink after waking, stop 2 to 3 hours before bed) · how many times a day should you pee 14800/mo (DataForSEO, 2026-12-16; also: how often should you pee 9900, how often should you urinate 9900; was: how many times a day should you pee female) · intent B, difficulty 1 (DataForSEO, 2026-12-23)
- [ ] 101 · `made-for-you/constipation` · pelvic floor exercises for constipation · pelvic floor exercises for constipation 1000/mo (DataForSEO, 2026-12-18; also: pelvic floor constipation 720, constipation and pelvic floor 720; was: pelvic floor constipation) · intent B, difficulty 2 (DataForSEO, 2026-12-23)
- [ ] 100 · `tools/constipation-check` · pelvic floor dysfunction constipation · pelvic floor dysfunction constipation 720/mo (DataForSEO, 2026-12-18; also: pelvic floor constipation 720; "pelvic floor dyssynergia" has 2900 but it is a diagnosis a doctor makes: use it once in the FAQ, not the title; was: pelvic floor constipation symptoms) · intent B, difficulty 2 (DataForSEO, 2026-12-23)
- [ ] 045 · `made-for-you/perimenopause` · perimenopause incontinence · perimenopause incontinence 390/mo (DataForSEO, 2026-12-16; also: perimenopause bladder problems 110; was: pelvic floor perimenopause) · intent B, difficulty 2 (DataForSEO, 2026-12-23)
- [ ] 081 · `classes/pelvic-floor-101-week-5` · deep core exercises (title from the app) · deep core exercises 18100/mo (DataForSEO, 2026-12-18; also: core exercises for pelvic floor 590, pelvic floor and core exercises 590; the app's week 5 is "A core that has your back"; title stays the app's; was: Pelvic Floor 101 week 5) · intent B, difficulty 4 (DataForSEO, 2026-12-23)
- [ ] 085 · `classes/pelvic-floor-stretches` · pelvic floor stretches · pelvic floor stretches 6600/mo (DataForSEO, 2026-12-18; also: stretches for pelvic floor 6600, pelvic floor relaxation exercises 4400, how to relax pelvic floor 3600; was: pelvic floor stretches female) · intent B, difficulty 4 (DataForSEO, 2026-12-23)
- [ ] 199 · `made-for-you/bed-wetting-menopause` · wetting the bed as an adult (picked by Jeremy, 2026-12-31: why a grown woman can wet the bed, what helps, when to see a doctor; warm, no shame; medical sources opened that day; link both ways with `made-for-you/menopause`) · wetting the bed as an adult 6600/mo (DataForSEO, 2027-01-01; also: nocturnal enuresis in adults 6600, i peed the bed 170, bed wetting menopause 40) · intent B, difficulty 4 (DataForSEO, 2027-01-01)
- [ ] 047 · `made-for-you/women-over-50` · pelvic floor exercises for seniors · pelvic floor exercises for seniors 140/mo (DataForSEO, 2026-12-16; also: pelvic floor exercises for women over 50 90; was: pelvic floor exercises for women over 50) · intent B, difficulty 4 (DataForSEO, 2026-12-23)
- [ ] 043 · `tools/perimenopause-quiz` · perimenopause quiz · perimenopause quiz 1900/mo (DataForSEO, 2026-12-16; also: am i in perimenopause quiz 590; "perimenopause test" has 12100 but people mean a lab test, so it stays out of the title: use it once in the FAQ, saying the quiz is not a test; was: perimenopause quiz free no email) · intent B, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 103 · `classes/bladder-leaks-week-1` · stress vs urge incontinence (title from the app) · stress vs urge incontinence 880/mo (DataForSEO, 2026-12-18; also: mixed incontinence 1900, stress incontinence vs urge incontinence 880; "types of urinary incontinence" has 5400 but sits next to 001's target; the app's week 1 is "Know your leak"; title stays the app's; was: Bladder leaks week 1) · intent B, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 053 · `tools/caffeine-and-bladder-calculator` · does caffeine make you pee · does caffeine make you pee 1600/mo (DataForSEO, 2026-12-18; also: coffee bladder irritation 260, caffeine and bladder 90, caffeine overactive bladder 90; was: caffeine bladder urgency) · intent B, difficulty 7 (DataForSEO, 2026-12-23)
- [ ] 052 · `tools/bladder-irritants-checker` · bladder irritants · bladder irritants 2900/mo (DataForSEO, 2026-12-18; also: foods that irritate the bladder 1000, bladder irritating foods 1000, bladder irritants list 480; was: bladder irritants list) · intent B, difficulty 8 (DataForSEO, 2026-12-23)
- [ ] 113 · `made-for-you/third-trimester` · pelvic floor exercises pregnancy · pelvic floor exercises pregnancy 8100/mo (DataForSEO, 2026-12-18; also: exercises for third trimester 1000, pelvic floor exercises third trimester 90; the title keeps "third trimester"; was: pelvic floor exercises during pregnancy 3rd trimester) · intent B, difficulty 9 (DataForSEO, 2026-12-23)
- [ ] 044 · `tools/menopause-symptoms-checklist` · perimenopause symptoms checklist · perimenopause symptoms checklist 1000/mo (DataForSEO, 2026-12-16; also: menopause symptoms checklist 260; was: menopause symptoms checklist printable) · intent B, difficulty 11 (DataForSEO, 2026-12-23)
- [ ] 120 · `made-for-you/women-over-60` · pelvic floor exercises for elderly · pelvic floor exercises for elderly 140/mo (DataForSEO, 2026-12-18; also: pelvic floor exercises for older women 70, pelvic floor exercises for women over 60 40; "pelvic floor exercises for seniors" (140) is 047's; the title keeps "women over 60"; was: pelvic floor exercises for women over 60) · intent B, difficulty 11 (DataForSEO, 2026-12-23)
- [ ] 121 · `made-for-you/postmenopause` · postmenopausal incontinence · postmenopausal incontinence 10/mo (DataForSEO, 2026-12-18; also: postmenopausal bladder problems 10; was: pelvic floor postmenopausal) · intent B, difficulty 11 (DataForSEO, 2026-12-23)
- [ ] 114 · `made-for-you/pregnant-runners` · running while pregnant · running while pregnant 880/mo (DataForSEO, 2026-12-18; also: running during pregnancy 590; "is it safe to run while pregnant" has 1000: answer it once in the FAQ by sending her to her doctor or midwife; was: pelvic floor exercises for pregnant runners) · intent B, difficulty 14 (DataForSEO, 2026-12-23)
- [ ] 102 · `classes/fiber-tracker` · fiber tracker (in the app since November 9, 2026) · fiber tracker 590/mo (DataForSEO, 2026-12-18; also: fiber counter 590, fiber tracker app 210; "high fiber foods list" has 27100 but it is not a tracker; was: fiber) · intent B, difficulty 15 (DataForSEO, 2026-12-23)
- [ ] 109 · `classes/bladder-leaks-week-2` · stress incontinence causes (title from the app) · stress incontinence causes 390/mo (DataForSEO, 2026-12-18; also: why do i pee when i laugh 260, what causes stress incontinence 210; the app's week 2 is "Why a laugh can cause a leak"; title stays the app's; was: Bladder leaks week 2) · intent B, difficulty 19 (DataForSEO, 2026-12-23)
- [ ] 122 · `classes/prolapse` · pelvic floor exercises for prolapse (status: soon; send symptoms to a doctor) · pelvic floor exercises for prolapse 9900/mo (DataForSEO, 2026-12-18; also: pelvic organ prolapse exercises 1600, prolapse exercises 720; was: prolapse class) · intent B, difficulty 30 (DataForSEO, 2026-12-23)
- [ ] 051 · `tools/nighttime-pee-checker` · nocturia · nocturia 49500/mo (DataForSEO, 2026-12-18; also: peeing at night 2400, waking up to pee at night 720, frequent urination at night female 720, how often should you pee at night 110; was: how often should you pee at night) · intent B, difficulty 38 (DataForSEO, 2026-12-23)
- [ ] 096 · `classes/pelvic-floor-routine` · pelvic floor workout · pelvic floor workout 135000/mo (DataForSEO, 2026-12-18; also: pelvic floor exercises for women 6600, pelvic floor routine 70; Google counts "pelvic floor workout" with "pelvic floor exercises"; was: pelvic floor routine for women) · intent B, difficulty 39 (DataForSEO, 2026-12-23)
- [ ] 056 · `made-for-you/leak-when-you-stand-up` · leaking urine when standing up · leaking urine when standing up 50/mo (DataForSEO, 2026-12-18; also: bladder leaks when i stand up 30, pee when i stand up 30; was: bladder leaks when i stand up) · intent B, difficulty 45 (DataForSEO, 2026-12-23)
- [ ] 106 · `made-for-you/leak-during-sex` · peeing during sex (point to a doctor for any pain) · peeing during sex 2400/mo (DataForSEO, 2026-12-18; also: incontinence during intercourse 110, urine leakage during intercourse 90, leaking during sex 40; was: leaking during sex) · intent B, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 064 · `made-for-you/crossfit` · peeing during double unders · peeing during double unders 10/mo (DataForSEO, 2026-12-18; also: double unders pee 10, crossfit pelvic floor 10, crossfit incontinence 10; was: peeing during double unders) · intent B, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 108 · `made-for-you/chronic-cough-or-asthma` · chronic cough and urinary incontinence · chronic cough and urinary incontinence 10/mo (DataForSEO, 2026-12-18; also: coughing and pelvic floor 20; "coughing incontinence" has 480 but `made-for-you/leak-when-you-cough` (006) covers it; was: chronic cough pelvic floor) · intent B, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 116 · `made-for-you/1-year-postpartum` · pelvic floor 1 year postpartum · pelvic floor 1 year postpartum 0/mo (DataForSEO, 2026-12-18; no pelvic floor wording had measurable volume; "1 year postpartum" has 480 but means hair, belly and hormones: use it in 1 H2; was: pelvic floor 1 year postpartum) · intent B, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 123 · `classes/lift-a-bag-safely` · pelvic floor and heavy lifting · pelvic floor and heavy lifting 0/mo (DataForSEO, 2026-12-18; no wording had measurable volume; was: pelvic floor and heavy lifting) · intent B, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 200 · `made-for-you/sudden-leak-no-warning` · sudden urinary incontinence (picked by Jeremy, 2026-12-31: at the top, the signs that need care the same day; then the known causes and what to ask the doctor; medical sources opened that day) · sudden urinary incontinence 720/mo (DataForSEO, 2027-01-01; also: sudden loss of bladder control 210, sudden loss of bladder control female 70, leaking urine without knowing 20) · intent B, difficulty 39 (DataForSEO, 2027-01-01); moved down: Google page 1 is only very large health sites (Mayo Clinic, NHS, ACOG, MedlinePlus, Johns Hopkins, Cleveland Clinic)

### Group C: curious

- [ ] 067 · `made-for-you/yoga` · pelvic floor yoga · pelvic floor yoga 1600/mo (DataForSEO, 2026-12-18; also: yoga for pelvic floor 1600, yoga poses for pelvic floor 390; was: pelvic floor yoga) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 066 · `made-for-you/pilates` · pelvic floor pilates · pelvic floor pilates 1000/mo (DataForSEO, 2026-12-18; also: pilates for pelvic floor 1000, pilates pelvic floor exercises 320; was: pelvic floor pilates) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 074 · `classes/pelvic-floor-101-week-3` · diaphragm and pelvic floor (title from the app) · diaphragm and pelvic floor 480/mo (DataForSEO, 2026-12-18; also: pelvic floor breathing exercises 390; "diaphragmatic breathing pelvic floor" has 590 but `kegel-exercises/belly-breathing` already targets it; title stays the app's; was: Pelvic Floor 101 week 3) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 068 · `compare/yoga-vs-pilates-for-pelvic-floor` · is pilates good for pelvic floor · is pilates good for pelvic floor 210/mo (DataForSEO, 2026-12-18; also: is yoga good for pelvic floor 70, yoga vs pilates for pelvic floor 10; "pilates vs yoga" has 14800 but people want the general comparison, so it goes in 1 H2, not the title; was: yoga vs pilates for pelvic floor) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 150 · `tools/stream-counter` · how long should it take to pee · how long should it take to pee 140/mo (DataForSEO, 2026-12-18; also: how long should you pee 70, how many seconds should you pee 30; was: how long should you pee for women) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 089 · `classes/self-check` · how to test pelvic floor strength (in the app since November 9, 2026) · how to test pelvic floor strength 50/mo (DataForSEO, 2026-12-18; also: pelvic floor strength test 40; was: pelvic floor self check) · intent C, difficulty 0 (DataForSEO, 2026-12-23)
- [ ] 095 · `classes/pelvic-floor-exercises-with-a-ball` · pelvic floor exercises with ball · pelvic floor exercises with ball 480/mo (DataForSEO, 2026-12-18; also: pelvic floor ball exercises 480, exercise ball pelvic floor 480; was: pelvic floor exercises with ball) · intent C, difficulty 1 (DataForSEO, 2026-12-23)
- [ ] 054 · `classes/bladder-leaks-week-4` · how to keep your bladder healthy (title from the app) · how to keep your bladder healthy 70/mo (DataForSEO, 2026-12-18; also: bladder health tips 30, bladder habits 20, healthy bladder habits 20; the app's week 4 is "Your bladder habits"; title stays the app's; was: Bladder leaks week 4) · intent C, difficulty 5 (DataForSEO, 2026-12-23)
- [ ] 156 · `tools/grip-strength-checker` · grip strength test (Dr. Kivlin, confirmed November 2026: optional test; skip it with arthritis, rheumatoid arthritis or a hand injury; below 16 kg flags low muscle strength in women; a low score shows her message from `content/dana/reels-tips.md`: an opportunity, not a diagnosis) · grip strength test 8100/mo (DataForSEO, 2026-12-18; also: grip strength chart 1600, grip strength by age 320; was: grip strength test chart by age) · intent C, difficulty 10 (DataForSEO, 2026-12-23)
- [ ] 107 · `classes/intimacy` · pelvic floor and sex (status: soon) · pelvic floor and sex 90/mo (DataForSEO, 2026-12-18; "intimacy class" has 90 but mostly means couples classes; was: intimacy class) · intent C, difficulty 11 (DataForSEO, 2026-12-23)
- [ ] 097 · `classes/pelvic-floor-101-week-6` · bowel and bladder (title from the app) · bowel and bladder 210/mo (DataForSEO, 2026-12-18; also: constipation and bladder 170; the app's week 6 is "Feed your foundation, keep it for life"; title stays the app's; was: Pelvic Floor 101 week 6) · intent C, difficulty 23 (DataForSEO, 2026-12-23)
- [ ] 048 · `classes/menopause` · menopause exercises (status: soon) · menopause exercises 720/mo (DataForSEO, 2026-12-16; also: menopause workout 720, exercise for menopause 720; class title stays the app's; was: menopause class) · intent C, difficulty 24 (DataForSEO, 2026-12-23)
- [ ] 152 · `tools/water-intake-calculator` · how much water should i drink a day (Dr. Kivlin, confirmed November 2026: aim for balance, pale yellow urine; too little and too much both hurt; caffeine: scale back, keep what you love) · how much water should i drink a day 110000/mo (DataForSEO, 2026-12-18; also: water intake calculator 33100, how much water should i drink 22200, water intake calculator by weight 320; the overactive bladder wording had no measurable volume; was: water intake calculator by weight / does drinking more water help overactive bladder) · intent C, difficulty 26 (DataForSEO, 2026-12-23)
- [ ] 086 · `classes/hip-stretches-for-pelvic-floor` · hip stretches · hip stretches 49500/mo (DataForSEO, 2026-12-18; also: hip opening stretches 6600; the title keeps "for your pelvic floor"; was: hip stretches for pelvic floor) · intent C, difficulty 26 (DataForSEO, 2026-12-23)
- [ ] 063 · `classes/pelvic-floor-101-week-1` · pelvic floor muscles (title from the app) · pelvic floor muscles 22200/mo (DataForSEO, 2026-12-18; also: what is the pelvic floor 2900, pelvic floor anatomy 2400, what does the pelvic floor do 170; the app's week 1 is "Meet your foundation"; title stays the app's; was: Pelvic Floor 101 week 1) · intent C, difficulty 39 (DataForSEO, 2026-12-23)
- [ ] 153 · `tools/bristol-stool-chart` · bristol stool chart · bristol stool chart 135000/mo (DataForSEO, 2026-12-18; also: bristol stool scale 135000, poop chart 49500, stool chart 27100; was: bristol stool chart) · intent C, difficulty 40 (DataForSEO, 2026-12-23)
- [ ] 151 · `tools/urine-color-chart` · urine color chart · urine color chart 33100/mo (DataForSEO, 2026-12-18; also: urine color 18100, pee color chart 14800, urine color chart for hydration 1300; was: urine color chart for hydration) · intent C, difficulty 41 (DataForSEO, 2026-12-23)
- [ ] 125 · `classes/plan-for-life` · how often to do kegels (in the app since November 9, 2026) · how often to do kegels 480/mo (DataForSEO, 2026-12-18; also: plan for life 140; title stays the app's; was: plan for life) · intent C, difficulty 67 (DataForSEO, 2026-12-23)
- [ ] 062 · `made-for-you/weightlifters` · weight lifting pelvic floor · weight lifting pelvic floor 70/mo (DataForSEO, 2026-12-18; also: does weight lifting weaken pelvic floor 10, pelvic floor weightlifting 10; was: does weight lifting weaken pelvic floor) · intent C, difficulty n/a (DataForSEO, 2026-12-23)
- [ ] 111 · `classes/bladder-leaks-week-6` · how long to do kegels (title from the app) · how long to do kegels 70/mo (DataForSEO, 2026-12-18; also: how long before kegels work 30; "how long do kegels take to work" has 480 but the letter `how-long-do-kegels-take-to-work` already targets it; the app's week 6 is "Keep it for life"; title stays the app's; was: Bladder leaks week 6) · intent C, difficulty n/a (DataForSEO, 2026-12-23)

### On hold (intent sort, 2026-12-23)

Kept, not deleted. Back in a group only when the founder says so, or when a weekly check shows 50 or more searches a month for a group C line.

- [ ] 019 · `tools/weak-or-tight-pelvic-floor-quiz` · how to know your pelvic floor is weak or tight (on hold: waits for Dr. Kivlin to confirm the path for a tight pelvic floor, see the top of `content/dana/reels-tips.md`; skip it until then)
- [ ] 069 · `classes/pelvic-floor-101-week-2` · posture and pelvic floor (title from the app) · posture and pelvic floor 30/mo (DataForSEO, 2026-12-18; also: hip flexors and pelvic floor 20, hip mobility and pelvic floor 10; the app's week 2 is "Free your hips, free your floor"; title stays the app's; was: Pelvic Floor 101 week 2) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 070 · `tools/360-breathing-pacer` · pelvic floor breathing · pelvic floor breathing 590/mo (DataForSEO, 2026-12-18; also: breathing pacer 590, pelvic floor breathing animation 70; "360 breathing" has 1900 but `kegel-exercises/360-breathing` already targets it, so it stays out of this title; was: 360 breathing / pelvic floor breathing animation) (on hold since 2026-12-23: repeats kegel-exercises/belly-breathing)
- [ ] 075 · `made-for-you/singers` · pelvic floor singing · pelvic floor singing 20/mo (DataForSEO, 2026-12-18; also: singing pelvic floor 10; "breath support singing" has 260 but singers mean voice technique: use it in 1 H2 on the pelvic floor's part, not the title; was: pelvic floor for singing) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 080 · `classes/pelvic-floor-101-week-4` · proper kegel technique (title from the app) · proper kegel technique 40/mo (DataForSEO, 2026-12-18; "how to do kegel exercises" and "kegel exercises for women" have 18100 each and "how to do kegels correctly" 1300, but the letter `how-to-do-kegels-correctly` and the Kegel hub already target them; the app's week 4 is "The squeeze that protects you"; title stays the app's; was: Pelvic Floor 101 week 4) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 082 · `made-for-you/athletes` · pelvic floor exercises for athletes · pelvic floor exercises for athletes 20/mo (DataForSEO, 2026-12-18; also: female athlete incontinence 10; was: pelvic floor for athletes) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 088 · `tools/pelvic-floor-self-check` · pelvic floor self assessment · pelvic floor self assessment 10/mo (DataForSEO, 2026-12-18; also: how to check pelvic floor strength 10, how to check your pelvic floor 10; "pelvic floor exam female" has 210 but means an exam by a clinician, so it stays out; was: pelvic floor self exam) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 090 · `made-for-you/cyclists` · cycling pelvic floor · cycling pelvic floor 40/mo (DataForSEO, 2026-12-18; also: is cycling bad for pelvic floor 30, peloton pelvic floor 20; was: is cycling bad for pelvic floor) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 091 · `made-for-you/horse-riders` · horse riding pelvic floor · horse riding pelvic floor 10/mo (DataForSEO, 2026-12-18; was: pelvic floor horse riding) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 099 · `tools/fiber-calculator` · fiber calculator · fiber calculator 2900/mo (DataForSEO, 2026-12-18; also: daily fiber intake women 210, how much fiber per day for women 140; same slug as 158, live since December 2026; was: fiber intake per day for women) · intent B, difficulty 0 (DataForSEO, 2026-12-23) (on hold since 2026-12-25: repeats tools/fiber-calculator, live since December 2026, line 158)
- [ ] 110 · `classes/bladder-leaks-week-3` · knack maneuver (title from the app) · knack maneuver 40/mo (DataForSEO, 2026-12-18; also: the knack exercise 30; "the knack pelvic floor" has 90 but `kegel-exercises/the-knack` already targets it; title stays the app's; was: Bladder leaks week 3) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 124 · `classes/breath-test` · pelvic floor breath test (in the app since November 9, 2026) · pelvic floor breath test 0/mo (DataForSEO, 2026-12-18; no measurable volume; "breath test" has 12100 but means a medical breath test, so it stays out; title stays the app's; was: breath test) (on hold since 2026-12-23: group C under 50/mo)
- [ ] 131 · `compare/app-vs-pelvic-floor-trainer-device` · pelvic floor device · pelvic floor device 1000/mo (DataForSEO, 2026-12-18; also: do pelvic floor trainers work 210; was: pelvic floor trainer device vs app) (on hold since 2026-12-23: repeats compare/do-you-need-a-kegel-device)

### Done, by first group

The groups below keep the lines already written, in their first order. Every unwritten line is in the groups above.

### Leaks with effort

- [x] 001 · `tools/leak-type-quiz` · type of incontinence
- [x] 002 · `made-for-you/leak-when-you-sneeze` · peeing when sneezing
- [x] 003 · `classes/bladder-leaks` · bladder leaks program
- [x] 004 · `compare/health-class-vs-squeezy` · squeezy app
- [x] 005 · `made-for-you/leak-when-you-laugh` · leaking urine when laughing
- [x] 006 · `made-for-you/leak-when-you-cough` · bladder leaks when coughing
- [x] 007 · `made-for-you/leak-when-you-walk` · bladder leaks when walking

### Choosing an app

- [x] 008 · `compare/health-class-vs-perifit` · perifit vs / is perifit worth it
- [x] 009 · `compare/health-class-vs-elvie-trainer` · is elvie trainer worth it
- [x] 010 · `compare/elvie-trainer-vs-perifit` · elvie trainer vs perifit (3 sides: Elvie Trainer, Perifit, Health Class)
- [x] 011 · `compare/best-pelvic-floor-app-for-women` · best pelvic floor app for women (sides: 4 to 6 apps, Health Class one of them)
- [x] 012 · `tools/kegel-timer` · kegel timer online free
- [x] 013 · `classes/slow-holds` · slow kegel holds
- [x] 014 · `made-for-you/leak-when-you-lift` · leaking when lifting weights

### Kegels done right

- [x] 015 · `classes/how-to-find-your-pelvic-floor` · how to find your pelvic floor muscles (skipped: the letters how-to-do-kegels-correctly and stop-peeing-midstream-myth already answer it)
- [x] 016 · `classes/quick-flicks` · quick flicks kegel
- [x] 017 · `classes/pelvic-floor-101` · pelvic floor 101 / pelvic floor program
- [x] 018 · `tools/kegel-plan-by-age` · kegel exercise plan according to your age
- [x] 158 · `tools/fiber-calculator` · how much fiber per day for constipation (do this next: Dr. Kivlin's fiber guide is live at `/dana-kivlin/fiber`; a short tool page "how many grams of fiber do I eat" that reuses `lib/fiber.ts`, explains why constipation strains the pelvic floor, and links the full guide)
- [x] 159 · `classes/printable-pelvic-floor-exercises` · printable pelvic floor exercises pdf (Dr. Kivlin's printable sheets from the app's exercises; also link the free sheets of the National Association For Continence, https://nafc.org/downloadable-pelvic-floor-exercises/, as "more free sheets" with credit. Their page blocks automated readers: open it in a browser, describe only what it shows, never copy it)
- [x] 020 · `compare/kegels-vs-pelvic-floor-exercises` · kegels vs pelvic floor exercises
- [x] 021 · `made-for-you/desk-workers` · is sitting bad for pelvic floor

### Sudden urges

- [x] 022 · `tools/bladder-diary` · bladder diary (with a printable version)
- [x] 023 · `tools/overactive-bladder-quiz` · overactive bladder quiz
- [x] 024 · `tools/urge-wave-timer` · urge suppression techniques
- [x] 025 · `tools/bladder-training-schedule` · bladder training schedule
- [x] 026 · `classes/bladder-training` · bladder training program (in the app since November 9, 2026)
- [x] 027 · `made-for-you/teachers` · teacher bladder
- [x] 155 · `made-for-you/urge-when-you-get-home` · urge to pee when i get home / latchkey incontinence (Dr. Kivlin's arrival routine, confirmed November 2026: 3 tasks before the toilet, keys away, shoes off, bag on the hook, then walk calmly; name your bladder)
- [x] 028 · `compare/pelvic-floor-therapy-vs-kegels` · pelvic floor therapy vs kegel exercises

### After birth

- [x] 029 · `tools/weeks-postpartum-calculator` · postpartum calculator by week
- [x] 030 · `made-for-you/postpartum` · pelvic floor postpartum
- [x] 031 · dropped by the founders on December 5, 2026: no surgery recovery advice. The postpartum page sends women to their doctor after a C-section; never write a C-section page.
- [x] 032 · `made-for-you/after-twins` · pelvic floor after twins
- [x] 033 · `made-for-you/moms-of-3-or-more` · pelvic floor after 3 kids
- [x] 034 · `compare/health-class-vs-every-mother` · every mother vs
- [x] 035 · `compare/best-pelvic-floor-app-postpartum` · best pelvic floor app postpartum

### Running and jumping

- [x] 036 · `made-for-you/leak-when-you-run` · peeing while running · peeing while running 320/mo (DataForSEO, 2026-12-16; also: pee when running 320, incontinence when running 210; was: leaking when running)
- [x] 037 · `made-for-you/runners` · pelvic floor exercises for runners · pelvic floor exercises for runners 390/mo (DataForSEO, 2026-12-16; also: pelvic floor exercises for running 140; was: pelvic floor exercises for runners)
- [x] 038 · `made-for-you/postpartum-runners` · postpartum running · postpartum running 390/mo (DataForSEO, 2026-12-16; also: return to running postpartum 170, running after pregnancy 90; was: pelvic floor exercises postpartum running)
- [x] 039 · `tools/return-to-running-postpartum-test` · return to running after pregnancy · return to running after pregnancy 10/mo (DataForSEO, 2026-12-16; the test wordings had no measurable volume; was: return to running postpartum test)
- [x] 040 · `made-for-you/leak-when-you-jump` · peeing when jumping · peeing when jumping 70/mo (DataForSEO, 2026-12-16; also: pee when i jump 70; was: bladder leaks when jumping)
- [x] 041 · `made-for-you/trampoline-moms` · peeing on trampoline · peeing on trampoline 50/mo (DataForSEO, 2026-12-16; also: trampoline pee 40; was: peeing on trampoline)
- [x] 042 · `classes/bladder-leaks-week-5` · bladder control exercises (title from the app) · bladder control exercises 2400/mo (DataForSEO, 2026-12-16; also: exercises for bladder leakage 590; title stays the app's; was: Bladder leaks week 5)

### Menopause

- [x] 046 · `made-for-you/menopause` · pelvic floor menopause (written as priority page P4: tick it with P4)

### Everyday bladder


### More apps


### Sport


### Breath and core

- [x] 071 · `classes/360-breathing` · 360 breathing pelvic floor (done in `kegel-exercises/360-breathing`)
- [x] 072 · `classes/belly-breathing` · diaphragmatic breathing pelvic floor (done in `kegel-exercises/belly-breathing`)
- [x] 073 · `classes/transverse-abdominis` · transverse abdominis exercises (done in `kegel-exercises/transverse-abdominis-march`)

### Strength

- [x] 078 · `classes/glute-bridge` · pelvic floor and glute exercises (done in `kegel-exercises/bridge-with-a-kegel`)
- [x] 079 · `classes/ball-squeeze-between-knees` · pelvic floor exercise with ball between knees (done in `kegel-exercises/ball-squeeze`)

### Stretch and let go


### Every position

- [x] 092 · `classes/pelvic-floor-exercises-lying-down` · pelvic floor exercises lying down (done in `kegel-exercises/kegels-lying-down`)
- [x] 093 · `classes/pelvic-floor-exercises-sitting` · can you do pelvic floor exercises sitting down (done in `kegel-exercises/kegels-sitting`)
- [x] 094 · `classes/pelvic-floor-exercises-standing` · pelvic floor exercises standing (done in `kegel-exercises/kegels-standing`)

### Gut and bladder


### Leak moments, part 2


### Pregnancy and later


### Strong after 60


### Devices


### Postpartum programs


### Kegel apps


### Big searches

- [x] 154 · `tools/kegel-chart` · kegel exercise chart for women (with a printable version) (done in `tools/12-week-pelvic-floor-plan`)

## Reddit ideas (weekly)

Ideas only, never in "The list": the founder picks, then the Friday task places the line.

### 2026-12-31, from Dr. Kivlin's own videos

Not picked yet: the founder's rule for these is "no searches, no page" (December 31, 2026). The Friday task of January 1 adds the words
below to its one volume batch, then reports in the chat, per idea: total searches a month, intent, difficulty, who holds Google page 1.
Under 100 searches a month for all the words of an idea together: drop it. The rest waits for the founder's pick: do not place them in
"The list" before. Google already suggests all these words to US searchers, except where noted.

- **Nervous pee. Passes.** can anxiety cause frequent urination 880/mo (DataForSEO, 2027-01-01; also: does anxiety make you pee more 720, anxiety and frequent urination 590, nervous bladder 480, nervous pee 260, anxiety bladder 210). Group B, difficulty 1 to 21. Page 1: clinics, Psychology Today, a Reddit thread. Slug idea: `made-for-you/nervous-pee`. She has the urge before a flight, a talk, an exam: why, and what to do in the
  moment. Words: why do i pee when nervous, nervous pee, anxiety bladder, anxiety and frequent urination, does anxiety make you pee more.
  Quote: "When people are about to get on stage and give a big talk in front of a huge audience, what do they do? They go back and forth
  to the bathroom." (`DdJTBLbRmms`, September 11, 2026)
- **Pushing and hovering. Passes.** why do i have to push to pee 210/mo (DataForSEO, 2027-01-01; also: pushing to pee 170, hovering over toilet 90, is it bad to push when you pee 70, straining to urinate female 70). Group B, difficulty 0 to 6. Page 1: Cleveland Clinic, Yale, NAFC, a Reddit thread. Slug idea: `made-for-you/hovering-or-pushing-to-pee`. Is it a bad habit, and how to sit. Words: is it bad to push
  when you pee, pushing to pee, pushing hard to pee female, hovering over toilet, is it bad to hover over toilet, squatting to pee pelvic
  floor. Quote: "My PSA for today, don't squat on the toilet and don't push to pee." (`DXz5Uk7RhjA`, May 1, 2026)
- **Bladder lift or sling. Passes.** bladder lift surgery 1600/mo (DataForSEO, 2027-01-01; also: bladder lift 880, bladder tack surgery 720, dropped bladder symptoms 1300; "dropped bladder" has 40500 and means prolapse: it suits line 122). Group B, difficulty 3 to 31. "bladder lift vs sling" itself: 0. Page 1: Mayo Clinic, NHS, ACOG and local clinics. Slug idea: `compare/bladder-lift-vs-sling`. What each word means, and which problem each one is for. No advice on
  the choice. If it overlaps with `compare/bulking-injections-vs-sling`, make it a part of that page. Words: bladder lift, bladder lift
  surgery, bladder lift vs sling, bladder sling vs bladder tack, dropped bladder. Quote: "Bladder lift does not mean, "I fixed my bladder
  leaks."" (`Dd8-JFDR4mU`, October 1, 2026)
- **Sucking in your stomach. Passes.** is sucking in your stomach bad 1600/mo (DataForSEO, 2027-01-01; also: hourglass syndrome 14800, sucking in stomach 1000, stomach gripping 880). Group C, difficulty 0 to 3. Page 1: Cleveland Clinic, Origin, small clinics, a Reddit thread. Slug idea: `made-for-you/stomach-gripping`. Thin proof: articles quoting clinicians, no trial found. Words:
  stomach gripping, stomach gripping syndrome, hourglass syndrome, hourglass syndrome exercises, sucking in stomach. Quote: "I still felt
  the need to walk around sucking in my gut all the time" (`DaF6hnpRDk2`, June 27, 2026)
- **Weighted vest. Dropped,** under 100 searches a month: 60 for all its words (DataForSEO, 2027-01-01). Slug idea: `made-for-you/weighted-vest`. Few suggestions on Google: the first to drop. Words: weighted vest pelvic floor,
  weighted vest bad for pelvic floor, weighted vest prolapse, weighted vest incontinence. Quote: "I would not wear a weighted vest when
  walking" (`DXX-aW5jIye`, April 21, 2026)

No new page, 2 lines already planned gain from her videos:

- **051, waking up to pee.** sleep apnea and peeing at night 260/mo, why do i wake up to pee every night 170/mo (DataForSEO, 2027-01-01). Add a part on sleep apnea (source: Umlauf 2003) and the words: sleep apnea and peeing at night, why do i wake up to
  pee every night, why do i wake up to pee every 2 hours. Quote: "Waking up at night to pee might actually be a breathing issue."
  (`DalDel_RLXu`, July 9, 2026)
- **197, UTI symptoms, negative test.** Add the words: burning when peeing no uti, contaminated urine sample, blood in urine no infection female
  (blood: her doctor, at the top of the page).

### 2026-12-31

The founder picked all 3 on December 31, 2026. The Friday task of January 1 adds them to the volume batch, then places them in
"The list", Group B, after lines 195 to 198. Medical sources opened on the day of writing. Done on January 1, 2027: lines 199, 200 and
201 (201 went to Group A: a "vs" search means she is choosing).

- **"I peed the bed" in menopause.** Slug idea: `made-for-you/bed-wetting-menopause`. Why a grown woman can wet the bed, what
  helps, and when to see a doctor. Warm, with no shame. No page covers it yet. Link both ways with `made-for-you/menopause`.
- **"My bladder let go with no warning."** Slug idea: `made-for-you/sudden-leak-no-warning`. At the top: the signs that need care
  the same day. Then the known causes and what to ask the doctor. It takes in the idea "I leak pee without knowing it" (2026-12-25).
- **"Therapy was not enough: bulking injection or sling?"** Slug idea: `compare/bulking-injections-vs-sling`. What each one is, what
  studies found, what recovery looks like, and questions for the surgeon. The choice belongs to her and her doctor.

1 more idea from the full reading (January 1, 2027), not picked yet:

- **"I can't pee after giving birth."** Slug idea: `made-for-you/cannot-pee-after-birth`. At the top: call your doctor, midwife or maternity
  ward now. Then why it happens and what the ward does. Group B. Volume to check on the next Friday batch.

r/PelvicOrganProlapse, r/CUTI and r/Incontinence came up in the Reddit-wide search and on Google: they wait for a free place (6 max). Newsletter idea,
picked too: in `newsletter/REQUESTS.md`.

### 2026-12-26

First full Reddit file. The founder picked all 5 on December 26, 2026: lines 194 to 198. Lines 195 to 198 need their volume and
difficulty on the next Friday batch. Newsletter idea, picked too: "No kids, and I still pee when I sneeze".

### 2026-12-25

No Reddit file this week. These come from the Reddit threads Google shows for the 5 core keywords. Volumes: DataForSEO, 2026-12-25.

- **"What is pelvic floor therapy?"** What happens at a first visit, and when it is worth it. Group C. what is pelvic floor therapy 6600/mo (also: what happens at pelvic floor therapy 210, is pelvic floor therapy worth it 110). Thread: https://www.reddit.com/r/Endo/comments/1b6obkf/what_is_pelvic_floor_therapy/
- **"Has anyone tried leak-proof underwear for bladder ..."** How to choose it, next to pads and training. Group A. leakproof underwear 5400/mo (also: incontinence underwear for women 6600, best leakproof underwear 720). Thread seen on Google by its title, link not readable.
- **"3 specialists say it's a mild prolapse, but it feels like ..."** Prolapse after birth: what it feels like, who to see. Symptoms go to a doctor. Group B. prolapse after birth 2400/mo (also: postpartum prolapse 2400, mild prolapse 210). Line 122 keeps the exercises. Thread: https://www.reddit.com/r/PelvicOrganProlapse/comments/1gdpho3/3_specialists_say_its_a_mild_prolapse_but_it/ Picked by Jeremy on 2026-12-25: line 193.
- **"I leak pee without knowing it."** Leaks with no warning, and when to see a doctor. Group B. leaking urine without knowing 20/mo (few searches). Thread: https://www.reddit.com/r/WomensHealth/comments/1f0qd1n/i_leak_pee_without_knowing_it/

## DataForSEO spend

Read from the `cost` field of each API answer. Balance read right after.

| Date | What | Keywords | Cost (USD) | Balance after (USD) |
|---|---|---|---|---|
| 2026-12-16 | Google Ads search volume, 1 call, lines 036 to 050 | 75 | 0.09 | 49.902 |
| 2026-12-18 | Google Ads search volume, 1 call, all remaining list lines (051 to 153) and Kegel lines (heel slides to side plank crunch) | 666 | 0.09 | 49.812 |
| 2026-12-18 | Google Ads keywords for keywords, 1 call, 20 seeds for lines with no volume | 20 | 0.09 | 49.722 |
| 2026-12-18 | Labs related keywords, 1 call (seed: postpartum pelvic floor; 9 more tasks in the same call were refused, 1 task per call) | 1 | 0.0126 | 49.7094 |
| 2026-12-18 | Labs related keywords, 1 call (seed: 1 year postpartum) | 1 | 0.01284 | 49.69656 |
| 2026-12-18 | Labs related keywords, 1 call (seed: pelvic floor heavy lifting) | 1 | 0.01212 | 49.68444 |
| 2026-12-18 | Labs related keywords, 1 call (seed: every mother app) | 1 | 0.01272 | 49.67172 |
| 2026-12-18 | Labs related keywords, 1 call (seed: mutu system) | 1 | 0.01284 | 49.65888 |
| 2026-12-18 | Labs related keywords, 1 call (seed: emsella) | 1 | 0.01308 | 49.6458 |
| 2026-12-18 | Labs related keywords, 1 call (seed: coughing incontinence) | 1 | 0.01308 | 49.63272 |
| 2026-12-18 | Labs related keywords, 1 call (seed: postmenopausal bladder) | 1 | 0.012 | 49.62072 |
| 2026-12-18 | Labs related keywords, 1 call (seed: pelvic floor test) | 1 | 0.01308 | 49.60764 |
| 2026-12-18 | Labs related keywords, 1 call (seed: glute bridge) | 1 | 0.01308 | 49.59456 |
| 2026-12-18 | Labs related keywords, 1 call (seed: singing breath support) | 1 | 0.0126 | 49.58196 |
| 2026-12-18 | Labs related keywords, 1 call (seed: female athlete pelvic floor) | 1 | 0.012 | 49.56996 |
| 2026-12-18 | Labs related keywords, 1 call (seed: bowel and bladder) | 1 | 0.01308 | 49.55688 |
| 2026-12-18 | Labs related keywords, 1 call (seed: isometric core exercises) | 1 | 0.01296 | 49.54392 |
| 2026-12-18 | Labs related keywords, 1 call (seed: stability ball exercises) | 1 | 0.01296 | 49.53096 |
| 2026-12-18 | Labs related keywords, 1 call (seed: foam roller core) | 1 | 0.01296 | 49.518 |
| 2026-12-18 | Labs related keywords, 1 call (seed: supine marching) | 1 | 0.0126 | 49.5054 |
| 2026-12-18 | Labs related keywords, 1 call (seed: resistance band core exercises) | 1 | 0.01296 | 49.49244 |
| 2026-12-18 | Labs related keywords, 1 call (seed: kegel8) | 1 | 0.01308 | 49.47936 |
| 2026-12-23 | Intent sort: search intent and keyword difficulty for all 137 unwritten lines (2 calls), Google page 1 for the top 26 (52 calls, 26 lost to a parsing error and redone) | 137 + 26 | 0.27 | 48.91 (account shared with Hybridman) |
| 2026-12-25 | Google page 1 for "site:reddit.com" + the 5 core Reddit keywords (5 calls, 0.10), Google Ads search volume for page ideas and Reddit keywords (1 call, 0.09). No list line needed a new volume | 5 + 45 | 0.19 | 48.4114 (account shared with Hybridman) |
| 2026-12-25 | Line 193, picked by Jeremy: intent, difficulty and Google page 1 (3 calls) | 2 | 0.03 | 48.3829 (account shared with Hybridman) |
| 2027-01-01 | Google Ads search volume (1 call, 0.09), intent and difficulty (2 calls), Google page 1 for 9 searches, and for "site:reddit.com" + the 5 core Reddit keywords (5 calls, 0.10) | 122 + 31 + 14 | 0.26 | 47.0617 (account shared with Hybridman) |

On 2026-12-18 the balances in between come from the cost fields; the last one (49.47936) was read from the API.
