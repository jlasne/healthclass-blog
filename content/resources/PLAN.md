# Resources: the daily plan

Two new pages a day under `/resources` (founder, December 16, 2026): at 06:47 Paris the next line of "The list", at
14:47 Paris the next Kegel exercise. Never 3 in a day. Each page targets a search that
Google suggests (checked on November 4, 2026), links to the other 3 families, and ends on "Get the free letters" (to
`/letters`) until the app is out. No app call to action on the site before then.
The founders do not review each page: the rules and the check below are the review. Publish straight to `main`.

**Hands off the landing page (founder, 2026-12-06).** Never change the home page (`app/page.tsx`), the home redirect in
`proxy.ts`, the `/letters` page or their tests (`tests/proxy.mjs`). The founders change them in another chat. The app
switch follows the same rule: see "The app launch is the founder's call" below.

## Handover (2026-12-16)

From December 17, 2026, the daily task "Healthclass · Blog · page of the day" (06:47, Paris time) runs in the chat
"HEALTHCLASS : BLOG". This section holds what the earlier chat knew that the rest of this file does not say. Read it
first, then the whole file. Where this section and the task's stored prompt differ, this section wins.

### Each day, in short

1. Pull jlasne/healthclass-blog (`main`, then `npm ci`) and jlasne/healthclass (the app).
2. Step 0, the app check. The app repo had no commit from December 14 to 16, 2026.
3. Two new pages. P1 to P7 and the 4 answer pages are all done. At 06:47 ("page of the day"): the next line of
   "The list", with its DataForSEO wording (below). At 14:47 ("Kegel page"): the first unticked line of "The planned
   Kegel exercises", every day, until the list is done (39 left on December 16, 2026, so about January 24, 2027).
   Then the 14:47 task writes a news page: recent official news, else the next line of "The list".
4. After the new page, each its own commit: the NHS source on 1 older page, the 90-day checks, and in January 2027 the
   year in titles.
5. The store check (App Store and Google Play): report only.
6. The live check (below), then a short report for the founders in French.
7. Mondays: visits of the last 7 days and the 3 most visited pages.

Guard: two new pages a day, never 3. If `main` already has 2 "Resources:" commits that add a page dated today, skip the new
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
  switch in `lib/site.ts`. Never "Get the app", a store badge or "available now".
- **The app is not out.** It has an App Store listing (version 1.1, December 12, 2026), but the founder says it is not
  released. Keep the waitlist wording until the founder says otherwise in writing.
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
- **The NHS queue,** oldest first: `tools/kegel-plan-by-age` (`classes/quick-flicks` done December 17, `classes/pelvic-floor-101` December 18).
- **Monday December 21:** the first weekly report from PostHog.
- **The NAFC guest article** (`outreach/guest-article-nafc.md`): written December 7, 2026. It waits for Dr. Kivlin to
  read and sign it. The founders then send it (contacts doc, email 2).
- **The contacts doc** (link in "For the founders"): update it when one of these pages changes:
  `compare/best-pelvic-floor-app-for-women`, `compare/pelvic-floor-app-prices`, `compare/best-pelvic-floor-app-postpartum`,
  `made-for-you/postpartum`, `compare/elvie-trainer-vs-perifit`, `compare/squeezy-vs-perifit-vs-elvie`,
  `kegel-exercises/the-knack`, `made-for-you/menopause`. Last change: December 11, 2026.
- **January 2027, first run:** "(2026)" becomes "(2027)" in the `seoTitle`s ("The year" above).
- **First 90-day checks due:** the comparisons' `checked` (oldest November 9, 2026) on February 7, 2027. The oldest
  `updated` (November 14, 2026) on February 12, 2027.

### Blocked

- **019, the weak or tight quiz:** waits for Dr. Kivlin to confirm the path for a tight pelvic floor.
- **Her 3 unsourced numbers** ("1 in 2", "6.5 years", "6 to 7 months"): wait for her sources.
- **The guest article:** waits for her signature.
- **Google Play:** no listing yet (404). Report it, change nothing.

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
1. **Pick** the first unchecked line of "Priority pages" (in "The AEO plan" below), then of the list below, that is not marked "on hold". Skip a line marked "ONLY if the module ships" when the module is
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

**The app launch is the founder's call, never the routine's** (founder, 2026-12-06: "the app is not released"). Never set
`appStoreUrl`, `appStoreId` or `playStoreUrl` in `lib/site.ts`, never turn off the home redirect to /letters, and never
add "Get the app", a store badge or "available now" to any page, even when a store listing can be found online. A listing
that answers is not a release. If you see one, only say it in the founders' report. The switch happens when the founder
says so in writing, done by hand in the founder's chat.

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

Taken before "The list", one a day, with the same routine. The Kegel pages run apart, every day at 14:47.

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
- `seoTitle` is the exact question when the search is a question. Comparisons carry the year, "(2026)".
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
2. **The NHS source.** Then, every day: add the NHS to 1 older page that lacks it, oldest page first, with a `<Ref>`
   on the sentence it backs (read the nhs.uk page today, with a browser user agent). If no nhs.uk page fits, add
   `nhs: none` to the page's front matter so it is not picked again. Set `updated` to today. Commit
   `Resources: <title>, NHS source`. (1 page in 39 cited the NHS on December 5, 2026.)
3. **Every page fresh within 90 days.** Besides the comparisons' `checked` rule above: the page whose `updated` is the
   oldest and more than 90 days old gets its sources, numbers, links and app facts checked again, fixed where needed,
   and `updated` set to today. Commit `Resources: <title> checked`.
4. **The year.** On the first run of January 2027, change "(2026)" to "(2027)" in every `seoTitle`, and only on pages
   whose facts were checked in the last 90 days (check the others first).

### For the founders

- `outreach/app-store-listing.md`: the store listing changes, written December 5, 2026. Update it when the founders say the app is out.
- The sites to contact and what to send them live in the founders' doc "Healthclass : sites à contacter"
  (https://claude.ai/artifact/SbH73kEjoh8rvkDs9GiUaU). When a page it cites changes, or the founders say the app is out (add the store link then),
  update the doc and say it in the report.
- `outreach/guest-article-nafc.md` (written December 7, 2026, waiting for her to read and sign): a guest article in Dr. Kivlin's name for the NAFC and Bladder & Bowel Community,
  on topic 1 of the doc's email 2 (the Knack), by December 12, 2026 (she gave her GO), so it goes out within 1 week of a
  yes. Facts from the site's pages only, every number with its source, no medical advice, "Education, not medical
  advice" at the end. When a site picks topic 2 or 3, write that one next.

## Kegel exercises: 1 page every day

Since December 16, 2026 (founder), the 14:47 task "Healthclass · Blog · Kegel page" writes 1 new Kegel exercise every
day: the first unticked line of "The planned Kegel exercises" below. The 06:47 page always comes from "The list". When
every Kegel line is ticked, the 14:47 task writes a news page instead.

- **A figure owed first.** At 14:47, if a ticked line below says `(figure owed, tries: 1)` or `tries: 2`, draw
  that page's woman today in place of a new Kegel page ("Drawing the woman" below; start again from the closest
  existing figure), and publish no new Kegel page that day. Still one figure a day. Done: add `figure:` to the old page, set its `updated` to today, drop the note from its line, and
  commit `Resources: <title>, the drawn woman`. Failed again after 2 rounds: write `tries: N+1` and report it. At
  `tries: 3`, write `(figure owed, tries: 3, for the founders)`: the 14:47 runs then go on with new pages, and the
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
   the founders' report: the page and the checklist line that failed. The next 14:47 run retries it ("A figure
   owed first").

### The planned Kegel exercises

Grouped by level, easiest first. Publish in this order: every Easy line before the first Moderate line, and so on.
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
- [ ] `kegel-exercises/heel-slides` · Heel slides · heel slides exercise · Easy · on your back, knees bent · keep your belly muscles on and slide 1 heel along the floor until the leg is straight, then slide it back; relax your belly between reps; harder: the foot hovers just off the floor on the way out, rests at the end, then comes back; 10 reps, 1 set a day (NAFC sheets: Sahrmann Level 1, Sahrmann Level 2) · figure: HumanBridge.tsx
- [ ] `kegel-exercises/gentle-crunch` · Gentle crunch · abdominal crunch for beginners · Easy · on your back, knees bent, feet flat, arms reaching toward your knees · draw your deep belly in and lift only your head a little as your fingertips reach toward your knees; hold 3 s; rest your head; 10 reps, 2 sets a day (NAFC sheet: Abdominal Crunch) · figure: HumanBridge.tsx, the head and shoulders turn around the upper back
- [ ] `kegel-exercises/isometric-oblique-hold` · Oblique press · isometric oblique exercise · Easy · on your back, knees bent · lift 1 knee until hip and knee are at 90 degrees; press the opposite hand into that knee, and the knee barely moves; head and shoulders stay down; hold 5 s; switch sides; 10 reps, 2 sets a day (NAFC sheet: Isometric Oblique Stabilization) · figure: HumanBridge.tsx
- [ ] `kegel-exercises/lower-trunk-rotation` · Lower trunk rotation · lower trunk rotation exercise (windshield wipers) · Easy · on your back, knees bent, feet on the floor · let both knees fall gently to 1 side, hold 5 s, then to the other side, hold 5 s; stay in a range that feels comfortable; 10 reps, 1 set a day (NAFC sheet: Lower Trunk Rotations) · figure: HumanBridge.tsx, both knees turn together around the hips
- [ ] `kegel-exercises/knee-to-chest-stretch` · Knee to chest stretch · knee to chest stretch · Easy · on your back, spine and pelvic floor relaxed · take a few slow breaths, then hold 1 thigh behind the knee and draw it to your chest; hold 30 s; other side; 3 reps; the double version brings both knees in, 30 s, 3 reps; 1 set a day (NAFC sheets: Single Knee-to-Chest Stretch, Double Knee-to-Chest Stretch) · figure: HumanBridge.tsx
- [ ] `kegel-exercises/bridge-toes-up` · Bridge with toes up · glute bridge with toes up · Easy · on your back, knees bent, heels down, toes up · draw your deep belly in and lift your pelvic floor, then raise your hips in a straight line from shoulders to knees; lower; 10 reps, 2 sets 4 days a week; harder: arms crossed on your chest and a 5 s hold, 2 sets a day (NAFC sheets: Bridge With Toes Up, Bridge With Arms Crossed and Toes Up) · figure: HumanBridge.tsx, toes lifted
- [ ] `kegel-exercises/clamshell` · Clamshell · clamshell exercise for the pelvic floor · Easy (no NAFC sheet: placed with the Easy moves that lie down and move 1 leg) · lying on your side, knees bent, feet together · from the classes · figure: HumanBridge.tsx, the top knee opens around the hip
- [ ] `kegel-exercises/ab-bracing-sitting` · Belly brace sitting · abdominal bracing exercise · Easy · sitting tall on a firm chair · fingertips on your relaxed belly, 1 on each side of your belly button; breathe in and hold 5 s; breathe out and brace your belly so it firms under your fingers; 10 reps, 1 set a day (NAFC sheet: Transverse Abdominus, Bracing While Sitting) · figure: kegels-sitting once drawn, else HumanBreathing.tsx (soft tissue moves, like the belly)
- [ ] `kegel-exercises/seated-marching` · Seated marching · seated marching exercise · Easy · sitting tall on a firm chair, an elastic band around your lower thighs · tighten your deep belly muscles and lift 1 knee up against the band, hold 2 s, set it down, then the other knee; 10 reps, 1 set a day (NAFC sheet: Seated Marching With Elastic Band) · figure: kegels-sitting once drawn, else HumanBridge.tsx, the thigh turns around the hip
- [ ] `kegel-exercises/seated-oblique-twist` · Seated oblique twist · seated oblique twist · Easy · sitting tall, feet flat · tighten your deep belly muscles; as you breathe out, lift 1 foot and bring that knee to the opposite elbow; hold 1 s; 10 reps, 2 sets twice a day (NAFC sheet: Seated Oblique Rotation) · figure: kegels-sitting once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/ball-marching` · Exercise ball marching · exercise ball marching · Easy · sitting tall on an exercise ball, feet flat · tighten your deep belly muscles and lift 1 foot off the floor, hold 2 s, set it down, then the other; only the legs move, the spine stays tall; 10 reps, 1 set a day (NAFC sheet: Exercise Ball Marching) · figure: kegels-sitting once drawn, else HumanBridge.tsx, the ball in sky fill
- [ ] `kegel-exercises/wall-push-up` · Wall push-up · wall push ups pelvic floor · Easy · standing, facing a wall a little closer than arm's length, hands on the wall · tighten your deep belly and pelvic floor, bend your elbows to bring your body toward the wall, push back before you touch it, then let go; feet and hands stay put; 10 reps, 2 sets 2 days a week (NAFC sheet: Wall Push Ups) · figure: kegels-standing once drawn, else HumanBridge.tsx, she turns around the ankles and the elbows bend
- [ ] `kegel-exercises/standing-march` · Standing march · standing marching exercise · Easy · standing · tighten your deep belly muscles, lift 1 knee, hold 2 s, set the foot down with the belly still braced; 10 reps, then the other leg; 1 set a day (NAFC sheet: Standing Marching/Single Leg, 2 copies) · figure: kegels-standing once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/weight-shift` · Side weight shift · lateral weight shift exercise · Easy, needs balance · standing, knees a little bent, a chair or counter in reach · shift your weight slowly onto 1 leg as you do a Kegel, hold 2 s, let go; then the other side; 10 reps, 1 set 4 days a week (NAFC sheet: Weight Shift Lateral) · figure: kegels-standing once drawn, else HumanKegelLying.tsx
- [ ] `kegel-exercises/mini-squat` · Mini squat with a Kegel · mini squat with kegel · Easy, needs balance · standing, feet shoulder-width apart, toes forward, a chair in reach · lift your pelvic floor and keep it up as you bend your knees and sit back about as low as a chair seat; knees stay over your toes, not past them; stand up and let go; 10 reps, 1 set 3 days a week (NAFC sheet: Mini Squat) · figure: kegels-standing once drawn, else HumanBridge.tsx, hip, knee and ankle turn together
- [ ] `kegel-exercises/plie-squat` · Plié squat · plie squat pelvic floor · Easy, needs balance · standing, feet a little wider than your hips, weight in your heels, a chair in reach · squat as if you sit onto a bench as you lift your pelvic floor; stand and let go; 10 reps, 2 sets 2 days a week (NAFC sheet: Plié Squat) · figure: mini-squat once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/bird-dog-arms` · Bird dog, arms only · bird dog exercise for beginners · Easy · on your hands and knees, back flat · draw your belly button in and lift your pelvic floor lightly; reach 1 arm forward, hold 3 s, bring it back; then the other arm; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 1) · figure: HumanBridge.tsx, 1 arm turns around the shoulder; she is drawn on all fours once here, then reused by the 2 other bird dogs

#### Moderate

- [ ] `kegel-exercises/straight-leg-raise` · Straight leg raise · straight leg raise exercise · Moderate (the sheet says easy to moderate) · on your back, 1 knee bent with the foot flat · lift the other leg with the knee straight, hold 1 s, lower; then the other leg; 10 reps, 1 set a day (NAFC sheet: Straight Leg Raise) · figure: HumanBridge.tsx, the straight leg turns around the hip
- [ ] `kegel-exercises/pelvic-tilt-crunch` · Pelvic tilt with a crunch · pelvic tilt crunch · Moderate · on your back, knees bent, arms crossed on your chest · press your low back into the floor, draw your deep belly in and lift your head; hold 3 s; rest your head; 10 reps, 2 sets a day (NAFC sheet: Pelvic Tilt With Crunch) · figure: gentle-crunch once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/oblique-curl-up` · Oblique curl-up · oblique crunch for beginners · Moderate · on your back, knees bent · draw your deep belly in and curl your head and shoulders up and to 1 side until the shoulder blade leaves the floor; reach both hands past the outside of the opposite knee; hold 3 s; 10 reps, 2 sets a day (NAFC sheet: Partial Curl-Up, Obliques) · figure: gentle-crunch once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/oblique-reach` · Oblique reach · oblique reach exercise · Moderate · on your back · lift 1 leg as you curl up and reach the opposite hand toward that foot (easier: keep the knee bent); hold 3 s; lower; 10 reps on 1 side, then 10 on the other; 2 sets a day (NAFC sheet: Oblique Reaches) · figure: gentle-crunch once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/bridge-with-a-ball` · Bridge with a ball · bridge with a ball between the knees · Moderate · on your back, knees bent, a ball or pillow between your knees · draw your deep belly in and lift your pelvic floor; raise your hips and hold 3 s in a straight line from shoulders to knees, the ball kept in place; lower and let go; 10 reps, 2 sets 4 days a week (NAFC sheet: Bridge With Adduction; also in the classes) · figure: HumanBridge.tsx, the ball rides with the knee
- [ ] `kegel-exercises/dead-bug` · Dead bug · dead bug exercise for the pelvic floor · Moderate · on your back, arms up, knees raised over your hips · belly tight, straighten 1 leg toward the floor as the opposite arm goes back past your head; come back; then the other pair; a bigger reach is harder; 10 reps, 2 sets a day (NAFC sheet: Dying Bug; also in the classes) · figure: HumanBridge.tsx
- [ ] `kegel-exercises/bird-dog-leg-reach` · Bird dog, leg reach · quadruped hip extension · Moderate · on your hands and knees, back flat · belly in, a light pelvic floor lift; slide 1 leg back with the toes on the floor; breathe in and squeeze your buttock to lift the heel until the leg is straight; hold 3 s; breathe out and lower; then the other leg; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 2) · figure: bird-dog-arms once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/plank-on-your-knees` · Plank on your knees · plank on your knees for the pelvic floor · Moderate (no NAFC sheet: easier than the Very difficult side plank, harder than the Easy floor moves) · forearms and knees on the mat · from the classes · figure: HumanBridge.tsx, the trunk turns around the knee
- [ ] `kegel-exercises/ball-arm-leg-raise` · Ball arm and leg raise · exercise ball arm and leg raise · Moderate, needs balance and a ball · sitting tall on an exercise ball · tighten your deep belly muscles; lift 1 arm and the opposite leg, hold 2 s, lower; then the other pair; 10 reps, 1 set 4 days a week (NAFC sheet: Exercise Ball Seated Alternate Arms & Legs; the same move is in the Easy folder as Seated Marching, Alternate Arms and Legs, and is listed once, here) · figure: ball-marching once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/single-leg-reach` · Single leg reach · single leg stance exercise · Moderate, needs balance · standing on 1 leg, a chair in reach · lift your pelvic floor and reach the opposite arm forward as far as you stay balanced; hold 2 s; come back and let go; 10 reps, then the other leg and arm; 1 set 4 days a week; the squeeze can be slow, quick or both (NAFC sheet: Single Leg Stance, Reach Forward) · figure: kegels-standing once drawn, else HumanBridge.tsx

#### Difficult

- [ ] `kegel-exercises/tabletop-toe-taps` · Tabletop toe taps · toe taps core exercise · Difficult (the sheet says moderate to difficult) · on your back, low back flat, legs in tabletop (hips and knees at 90 degrees) · keep your low back down; lower 1 foot until it almost touches the floor, hold 1 s, bring it back; then the other leg; 10 reps, 1 set a day (NAFC sheet: Supine 90-90 Marching/Pelvic Bracing) · figure: dead-bug once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/band-knee-pull` · Band knee pull · resistance band supine marching · Difficult (the sheet says moderate to difficult) · on your back, an elastic band looped around your feet · pull 1 knee toward your chest against the band, hold 1 s, lower; then the other; 10 reps, 1 set a day (NAFC sheet: Looped Elastic Band Hip Flexion/Supine Marching) · figure: HumanBridge.tsx, the band in plum line
- [ ] `kegel-exercises/bicycle-brace` · Slow bicycle · slow bicycle exercise · Difficult · on your back, knees bent, both feet off the floor · straighten 1 leg out, hold 1 s, bend it back; then the other; 10 reps, 1 set a day (NAFC sheet: Unsupported Bicycle Brace) · figure: tabletop-toe-taps once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/foam-roller-march` · Foam roller march · foam roller marching · Difficult, needs balance · lying along a foam roller, head and buttocks on it · press your low back onto the roller; lift 1 leg, hold 1 s, lower; then the other; 10 reps, 1 set a day (NAFC sheet: Foam Roll Marching) · figure: HumanBridge.tsx, the roller in sky fill in place of the mat
- [ ] `kegel-exercises/dumbbell-pullover` · Dumbbell pullover · dumbbell pullover for core · Difficult · on your back, knees bent, a light weight or a can in each hand · draw your deep belly in; take both weights up and back over your head, elbows a little bent; hold 3 s; bring them back with your shoulders down and belly firm; 10 reps, 2 sets a day (NAFC sheet: Dumbbell Pull Over) · figure: HumanBridge.tsx, the arms turn around the shoulder
- [ ] `kegel-exercises/bird-dog` · Bird dog · bird dog exercise (the class calls it Superman) · Difficult · on your hands and knees, back flat · belly in, a light pelvic floor lift; reach 1 leg back and the opposite arm forward; hold 3 s with your pelvis and back still; lower; then the other pair; 10 reps, 1 set 4 days a week (NAFC sheet: Bird Dog Option 3, also on the sheet with all 3 options; also in the classes) · figure: bird-dog-arms once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/lateral-lunge` · Side lunge with a Kegel · lateral lunge pelvic floor · Difficult, needs balance · standing, feet close together, a chair in reach · step out to 1 side and bend into a lunge as you lift your pelvic floor; knees over your toes; arms forward for balance; hold 2 s; come back and let go; then the other side; 10 reps, 1 set 4 days a week (NAFC sheet: Lateral Lunge) · figure: mini-squat once drawn, else HumanBridge.tsx

#### Very difficult

- [ ] `kegel-exercises/band-bicycle` · Band bicycle · resistance band bicycle exercise · Very difficult · on your back, an elastic band around your feet · tilt your pelvis to flatten your low back; lift both feet; straighten 1 leg against the band, hold 2 s, bend it back; then the other, like pedaling; 10 reps, 1 set a day (NAFC sheet: Elastic Band Bicycle Brace) · figure: bicycle-brace once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/ball-crunch-touch` · Ball crunch touch · exercise ball crunch · Very difficult · on your back, knees bent, feet flat, a ball or pillow held over your head · bring both knees to your chest and the ball to your knees until they touch; hold 3 s; slowly back to the start; 10 reps, 2 sets a day (NAFC sheet: Supine Crunch Touch With Exercise Ball) · figure: dead-bug once drawn, else HumanBridge.tsx
- [ ] `kegel-exercises/side-plank-crunch` · Side plank crunch · side plank crunch · Very difficult · on your side, up on 1 elbow and your feet, spine straight, top hand at your head · belly tight; bring the top elbow and the top knee toward each other; hold 3 s; back to the plank; 10 reps, 2 sets a day (NAFC sheet: Side Plank Crunches) · figure: plank-on-your-knees once drawn, else HumanBridge.tsx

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

**DataForSEO wording (founder, December 16, 2026).** Keep the topics and their order. The page tasks make no
DataForSEO call: they use the search words and the volume already written on their line, in the title, the H2s and
the FAQ (and the slug only if the page is not written yet). One batch a week, Monday 10:13, by "Healthclass · Blog ·
weekly topics": all the search ideas (3 to 6 per line) for the next 14 unticked lines in ONE Google Ads search volume
call (US, English). A related-keywords call only for a line with under 3 ideas. Cap: 0.50 USD a week. Read the
balance first: under 10 USD, make no call and tell the founder. Write each call's real cost (the `cost` field of the
answer) and the balance after in "DataForSEO spend" at the end of this file. Line format:
"· <words> <N>/mo (DataForSEO, <date>; also: ...; was: ...)".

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
- [ ] 019 · `tools/weak-or-tight-pelvic-floor-quiz` · how to know your pelvic floor is weak or tight (on hold: waits for Dr. Kivlin to confirm the path for a tight pelvic floor, see the top of `content/dana/reels-tips.md`; skip it until then)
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
- [ ] 038 · `made-for-you/postpartum-runners` · postpartum running · postpartum running 390/mo (DataForSEO, 2026-12-16; also: return to running postpartum 170, running after pregnancy 90; was: pelvic floor exercises postpartum running)
- [ ] 039 · `tools/return-to-running-postpartum-test` · return to running after pregnancy · return to running after pregnancy 10/mo (DataForSEO, 2026-12-16; the test wordings had no measurable volume; was: return to running postpartum test)
- [ ] 040 · `made-for-you/leak-when-you-jump` · peeing when jumping · peeing when jumping 70/mo (DataForSEO, 2026-12-16; also: pee when i jump 70; was: bladder leaks when jumping)
- [ ] 041 · `made-for-you/trampoline-moms` · peeing on trampoline · peeing on trampoline 50/mo (DataForSEO, 2026-12-16; also: trampoline pee 40; was: peeing on trampoline)
- [ ] 042 · `classes/bladder-leaks-week-5` · bladder control exercises (title from the app) · bladder control exercises 2400/mo (DataForSEO, 2026-12-16; also: exercises for bladder leakage 590; title stays the app's; was: Bladder leaks week 5)

### Menopause

- [ ] 043 · `tools/perimenopause-quiz` · perimenopause quiz · perimenopause quiz 1900/mo (DataForSEO, 2026-12-16; also: am i in perimenopause quiz 590; "perimenopause test" has 12100 but people mean a lab test, so it stays out of the title: use it once in the FAQ, saying the quiz is not a test; was: perimenopause quiz free no email)
- [ ] 044 · `tools/menopause-symptoms-checklist` · perimenopause symptoms checklist · perimenopause symptoms checklist 1000/mo (DataForSEO, 2026-12-16; also: menopause symptoms checklist 260; was: menopause symptoms checklist printable)
- [ ] 045 · `made-for-you/perimenopause` · perimenopause incontinence · perimenopause incontinence 390/mo (DataForSEO, 2026-12-16; also: perimenopause bladder problems 110; was: pelvic floor perimenopause)
- [x] 046 · `made-for-you/menopause` · pelvic floor menopause (written as priority page P4: tick it with P4)
- [ ] 047 · `made-for-you/women-over-50` · pelvic floor exercises for seniors · pelvic floor exercises for seniors 140/mo (DataForSEO, 2026-12-16; also: pelvic floor exercises for women over 50 90; was: pelvic floor exercises for women over 50)
- [ ] 048 · `classes/menopause` · menopause exercises (status: soon) · menopause exercises 720/mo (DataForSEO, 2026-12-16; also: menopause workout 720, exercise for menopause 720; class title stays the app's; was: menopause class)
- [ ] 049 · `compare/emsella-vs-kegels` · emsella chair vs kegels · emsella chair vs kegels 8100/mo (DataForSEO, 2026-12-16; 8100 is "emsella chair"; also: emsella chair reviews 480, emsella chair cost 210, does emsella work 110; was: emsella vs kegels)

### Everyday bladder

- [ ] 050 · `tools/how-often-should-you-pee` · how many times a day should you pee (Dr. Kivlin, confirmed November 2026: balance, pale yellow urine; clearer urine irritates less; sip steadily, drink after waking, stop 2 to 3 hours before bed) · how many times a day should you pee 14800/mo (DataForSEO, 2026-12-16; also: how often should you pee 9900, how often should you urinate 9900; was: how many times a day should you pee female)
- [ ] 051 · `tools/nighttime-pee-checker` · how often should you pee at night
- [ ] 052 · `tools/bladder-irritants-checker` · bladder irritants list
- [ ] 053 · `tools/caffeine-and-bladder-calculator` · caffeine bladder urgency
- [ ] 054 · `classes/bladder-leaks-week-4` · Bladder leaks week 4 (title from the app)
- [ ] 055 · `made-for-you/nurses` · pelvic floor for nurses / holding pee at work
- [ ] 056 · `made-for-you/leak-when-you-stand-up` · bladder leaks when i stand up

### More apps

- [ ] 057 · `compare/health-class-vs-mutu-system` · mutu system vs
- [ ] 058 · `compare/health-class-vs-restore-your-core` · restore your core reviews
- [ ] 059 · `compare/health-class-vs-kegel8` · is kegel8 worth it
- [ ] 060 · `compare/perifit-alternatives` · perifit alternative
- [ ] 061 · `compare/elvie-trainer-alternatives` · elvie trainer alternative
- [ ] 062 · `made-for-you/weightlifters` · does weight lifting weaken pelvic floor
- [ ] 063 · `classes/pelvic-floor-101-week-1` · Pelvic Floor 101 week 1 (title from the app)

### Sport

- [ ] 064 · `made-for-you/crossfit` · peeing during double unders
- [ ] 065 · `made-for-you/jump-rope` · bladder leaks when jumping rope
- [ ] 066 · `made-for-you/pilates` · pelvic floor pilates
- [ ] 067 · `made-for-you/yoga` · pelvic floor yoga
- [ ] 068 · `compare/yoga-vs-pilates-for-pelvic-floor` · yoga vs pilates for pelvic floor
- [ ] 069 · `classes/pelvic-floor-101-week-2` · Pelvic Floor 101 week 2 (title from the app)
- [ ] 070 · `tools/360-breathing-pacer` · 360 breathing / pelvic floor breathing animation

### Breath and core

- [x] 071 · `classes/360-breathing` · 360 breathing pelvic floor (done in `kegel-exercises/360-breathing`)
- [x] 072 · `classes/belly-breathing` · diaphragmatic breathing pelvic floor (done in `kegel-exercises/belly-breathing`)
- [x] 073 · `classes/transverse-abdominis` · transverse abdominis exercises (done in `kegel-exercises/transverse-abdominis-march`)
- [ ] 074 · `classes/pelvic-floor-101-week-3` · Pelvic Floor 101 week 3 (title from the app)
- [ ] 075 · `made-for-you/singers` · pelvic floor for singing
- [ ] 076 · `compare/health-class-vs-hinge-health-pelvic` · hinge health pelvic floor
- [ ] 077 · `compare/health-class-vs-sword-bloom` · sword bloom reviews

### Strength

- [x] 078 · `classes/glute-bridge` · pelvic floor and glute exercises (done in `kegel-exercises/bridge-with-a-kegel`)
- [x] 079 · `classes/ball-squeeze-between-knees` · pelvic floor exercise with ball between knees (done in `kegel-exercises/ball-squeeze`)
- [ ] 080 · `classes/pelvic-floor-101-week-4` · Pelvic Floor 101 week 4 (title from the app)
- [ ] 081 · `classes/pelvic-floor-101-week-5` · Pelvic Floor 101 week 5 (title from the app)
- [ ] 082 · `made-for-you/athletes` · pelvic floor for athletes
- [ ] 083 · `compare/health-class-vs-origin` · origin pelvic floor therapy reviews
- [ ] 084 · `compare/hinge-health-pelvic-alternatives` · hinge health pelvic trainer alternative

### Stretch and let go

- [ ] 085 · `classes/pelvic-floor-stretches` · pelvic floor stretches female
- [ ] 086 · `classes/hip-stretches-for-pelvic-floor` · hip stretches for pelvic floor
- [ ] 087 · `compare/kegels-vs-reverse-kegels` · kegels vs reverse kegels
- [ ] 088 · `tools/pelvic-floor-self-check` · pelvic floor self exam
- [ ] 089 · `classes/self-check` · pelvic floor self check (in the app since November 9, 2026)
- [ ] 090 · `made-for-you/cyclists` · is cycling bad for pelvic floor
- [ ] 091 · `made-for-you/horse-riders` · pelvic floor horse riding

### Every position

- [x] 092 · `classes/pelvic-floor-exercises-lying-down` · pelvic floor exercises lying down (done in `kegel-exercises/kegels-lying-down`)
- [x] 093 · `classes/pelvic-floor-exercises-sitting` · can you do pelvic floor exercises sitting down (done in `kegel-exercises/kegels-sitting`)
- [x] 094 · `classes/pelvic-floor-exercises-standing` · pelvic floor exercises standing (done in `kegel-exercises/kegels-standing`)
- [ ] 095 · `classes/pelvic-floor-exercises-with-a-ball` · pelvic floor exercises with ball
- [ ] 096 · `classes/pelvic-floor-routine` · pelvic floor routine for women
- [ ] 097 · `classes/pelvic-floor-101-week-6` · Pelvic Floor 101 week 6 (title from the app)
- [ ] 098 · `compare/kegel-balls-vs-kegel-exercises` · kegel balls vs kegel exercises

### Gut and bladder

- [ ] 099 · `tools/fiber-calculator` · fiber intake per day for women
- [ ] 100 · `tools/constipation-check` · pelvic floor constipation symptoms
- [ ] 101 · `made-for-you/constipation` · pelvic floor constipation
- [ ] 102 · `classes/fiber-tracker` · fiber (in the app since November 9, 2026)
- [ ] 103 · `classes/bladder-leaks-week-1` · Bladder leaks week 1 (title from the app)
- [ ] 104 · `compare/kegel-balls-vs-weights` · kegel balls vs weights
- [ ] 105 · `made-for-you/overweight` · pelvic floor exercises for overweight women

### Leak moments, part 2

- [ ] 106 · `made-for-you/leak-during-sex` · leaking during sex (point to a doctor for any pain)
- [ ] 107 · `classes/intimacy` · intimacy class (status: soon)
- [ ] 108 · `made-for-you/chronic-cough-or-asthma` · chronic cough pelvic floor
- [ ] 109 · `classes/bladder-leaks-week-2` · Bladder leaks week 2 (title from the app)
- [ ] 110 · `classes/bladder-leaks-week-3` · Bladder leaks week 3 (title from the app)
- [ ] 111 · `classes/bladder-leaks-week-6` · Bladder leaks week 6 (title from the app)
- [ ] 112 · `compare/health-class-vs-elitone` · elitone reviews

### Pregnancy and later

- [ ] 113 · `made-for-you/third-trimester` · pelvic floor exercises during pregnancy 3rd trimester
- [ ] 114 · `made-for-you/pregnant-runners` · pelvic floor exercises for pregnant runners
- [ ] 115 · `compare/best-pelvic-floor-app-for-pregnancy` · best pelvic floor app for pregnancy
- [ ] 116 · `made-for-you/1-year-postpartum` · pelvic floor 1 year postpartum
- [ ] 117 · `classes/postpartum` · postpartum class (status: soon)
- [ ] 118 · `compare/health-class-vs-expecting-and-empowered` · expecting and empowered reviews
- [ ] 119 · `compare/health-class-vs-bloom-method` · what is the bloom method

### Strong after 60

- [ ] 120 · `made-for-you/women-over-60` · pelvic floor exercises for women over 60
- [ ] 156 · `tools/grip-strength-checker` · grip strength test chart by age (Dr. Kivlin, confirmed November 2026: optional test; skip it with arthritis, rheumatoid arthritis or a hand injury; below 16 kg flags low muscle strength in women; a low score shows her message from `content/dana/reels-tips.md`: an opportunity, not a diagnosis)
- [ ] 121 · `made-for-you/postmenopause` · pelvic floor postmenopausal
- [ ] 122 · `classes/prolapse` · prolapse class (status: soon; send symptoms to a doctor)
- [ ] 123 · `classes/lift-a-bag-safely` · pelvic floor and heavy lifting
- [ ] 124 · `classes/breath-test` · breath test (in the app since November 9, 2026)
- [ ] 125 · `classes/plan-for-life` · plan for life (in the app since November 9, 2026)
- [ ] 126 · `compare/health-class-vs-leva` · leva pelvic health system reviews

### Devices

- [ ] 127 · `compare/perifit-vs-kegel8` · kegel8 vs perifit
- [ ] 128 · `compare/kegel8-vs-elvie-trainer` · kegel 8 vs elvie
- [ ] 129 · `compare/perifit-vs-kgoal` · perifit vs kgoal
- [ ] 130 · `compare/perifit-vs-emy` · perifit vs emy
- [ ] 131 · `compare/app-vs-pelvic-floor-trainer-device` · pelvic floor trainer device vs app
- [ ] 132 · `compare/best-pelvic-floor-trainer-for-women` · pelvic floor trainer for women
- [ ] 133 · `compare/health-class-vs-yarlap` · yarlap reviews

### Postpartum programs

- [ ] 134 · `compare/every-mother-vs-mutu-system` · mutu system vs every mother
- [ ] 135 · `compare/restore-your-core-vs-mutu-system` · restore your core vs mutu
- [ ] 136 · `compare/every-mother-vs-restore-your-core` · every mother vs restore your core
- [ ] 137 · `compare/expecting-and-empowered-vs-every-mother` · expecting and empowered vs every mother
- [ ] 138 · `compare/bloom-method-vs-every-mother` · bloom method vs every mother
- [ ] 139 · `compare/every-mother-alternatives` · every mother alternatives
- [ ] 140 · `compare/mutu-system-alternatives` · mutu system alternatives

### Kegel apps

- [ ] 141 · `compare/health-class-vs-kegel-trainer` · kegel trainer app review
- [ ] 142 · `compare/health-class-vs-easy-kegel` · easy kegel app
- [ ] 143 · `compare/health-class-vs-kegel-exercises-leap` · kegel exercises app for women
- [ ] 144 · `compare/best-kegel-app-for-women` · best kegel app for women
- [ ] 145 · `compare/best-free-pelvic-floor-app` · best pelvic floor app free
- [ ] 146 · `compare/squeezy-alternatives` · squeezy alternatives
- [ ] 147 · `compare/health-class-vs-pelvic-floor-strong` · pelvic floor strong reviews

### Big searches

- [ ] 148 · `compare/health-class-vs-emsella` · emsella chair reviews
- [ ] 149 · `compare/emsella-vs-pelvic-floor-therapy` · emsella vs pelvic floor therapy
- [ ] 150 · `tools/stream-counter` · how long should you pee for women
- [ ] 151 · `tools/urine-color-chart` · urine color chart for hydration
- [ ] 152 · `tools/water-intake-calculator` · water intake calculator by weight / does drinking more water help overactive bladder (Dr. Kivlin, confirmed November 2026: aim for balance, pale yellow urine; too little and too much both hurt; caffeine: scale back, keep what you love)
- [ ] 153 · `tools/bristol-stool-chart` · bristol stool chart
- [x] 154 · `tools/kegel-chart` · kegel exercise chart for women (with a printable version) (done in `tools/12-week-pelvic-floor-plan`)

## DataForSEO spend

Read from the `cost` field of each API answer. Balance read right after.

| Date | What | Keywords | Cost (USD) | Balance after (USD) |
|---|---|---|---|---|
| 2026-12-16 | Google Ads search volume, 1 call, lines 036 to 050 | 75 | 0.09 | 49.902 |
