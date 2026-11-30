# Resources: the daily plan

One new page a day under `/resources`, in the order below, until the list is done. Each page targets a search that
Google suggests (checked on November 4, 2026), links to the other 3 families, and ends on "Get the free letters" (to
`/letters`) until the app is out. No app call to action on the site before then.
The founders do not review each page: the rules and the check below are the review. Publish straight to `main`.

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
1. **Pick** the first unchecked line in the list below that is not marked "on hold". Skip a line marked "ONLY if the module ships" when the module is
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

**Every day**, also check whether "Pelvic Health Class: for Women" is live on the App Store and on Google Play. When a
listing is live, set `appStoreUrl` (and `appStoreId`) or `playStoreUrl` in `lib/site.ts`: the "Get the free letters" button then
gives way to "Get the app" and the store link on every page. Report it.

## Kegel exercises: 1 day in 3

This starts the day `/resources/kegel-exercises` is live on `main`, with its first 3 pages (lying down, the bridge,
belly breathing). From then on, 1 daily page out of 3 is a new Kegel exercise, until every line of "The planned Kegel
exercises" below is ticked. Then the routine goes back to the list alone.

- **Which day.** List the last 2 resource pages added on `main`:
  `git log origin/main --first-parent -m --diff-filter=A --name-only --format= -- content/resources/ | grep '\.mdx$' | head -2`.
  If neither is in `content/resources/kegel-exercises/`, today is a Kegel day: take the first unticked line of the
  planned Kegel exercises in place of step 1. On the other days, follow "The list" as usual.
  `--first-parent -m` lists pages in the order they reached `main`, so a merged branch with older commits counts on
  the day of its merge.
- **A figure owed first.** On a Kegel day, if a ticked line below says `(figure owed, tries: 1)` or `tries: 2`, draw
  that page's woman today in place of a new Kegel page ("Drawing the woman" below; start from the branch
  `origin/claude/figure-<slug>` when it exists), and take today's page from "The list" (step 1). Still one new page and
  one figure a day. Done: add `figure:` to the old page, set its `updated` to today, drop the note from its line, and
  commit `Resources: <title>, the drawn woman`. Failed again after 2 rounds: write `tries: N+1` and report it. At
  `tries: 3`, write `(figure owed, tries: 3, for the founders)`: the Kegel days then go on with new pages, and the
  report says so once. Adding `figure:` to an old page adds no `.mdx`, so "Which day" ignores it.
- **Format.** Same format as the 3 first pages: copy the front matter and the sections of
  `kegel-exercises/kegels-lying-down.mdx` (`position`, `line`, `cue`, `counts`; then what it trains, how to do it, the
  count, 3 mistakes and their fix, when to stop, keep going). The steps, counts and cue come from the app's classes
  (`www/js/content-pf101.js` and `www/js/content-leaks.js` in jlasne/healthclass), credited to the class.
- **Figure.** Every new Kegel page gets its own hand-drawn woman, at the same quality as the 3 that exist (belly
  breathing, lying down, the bridge), before it is published: follow "Drawing the woman" below. Keep `cat:` (a pose
  from `lib/cats.json`) in the front matter too: cards and the share image use it.
- **One page per search.** A move that already has a page (`classes/slow-holds`, `classes/quick-flicks`) gets no second
  page: link it from the hub. When a Kegel page answers a search of "The list", tick that line too, with
  "(done in `kegel-exercises/<slug>`)". The day the section goes live, do this for 072, 078 and 092, answered by the
  first 3 pages.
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
   loop (no `figure:` line), and leave the unfinished file out of `main`: push it to the branch
   `claude/figure-<slug>` so the retry starts from it. Tick the page's line with `(figure owed, tries: 1)`. Say it in
   the founders' report: the page, the checklist line that failed, the branch. The next Kegel day retries it ("A figure
   owed first").

### The planned Kegel exercises

From the moves in the app's classes. Check each search on the day (step 2) and keep the page if people search it.

- [x] `kegel-exercises/kegels-lying-down` · kegel exercises lying down
- [x] `kegel-exercises/bridge-with-a-kegel` · glute bridge with a kegel
- [x] `kegel-exercises/belly-breathing` · pelvic floor breathing exercise
- [ ] `kegel-exercises/kegels-sitting` · kegel exercises sitting (also answers 093)
- [ ] `kegel-exercises/kegels-standing` · kegel exercises standing (also answers 094)
- [ ] `kegel-exercises/the-knack` · the knack pelvic floor (the squeeze before a cough, a sneeze or a lift)
- [ ] `kegel-exercises/360-breathing` · 360 breathing pelvic floor (also answers 071)
- [ ] `kegel-exercises/ball-squeeze` · pelvic floor exercise with a ball between the knees (also answers 079)
- [ ] `kegel-exercises/bridge-with-a-ball` · bridge with a ball between the knees
- [ ] `kegel-exercises/clamshell` · clamshell exercise for the pelvic floor
- [ ] `kegel-exercises/dead-bug` · dead bug exercise for the pelvic floor
- [ ] `kegel-exercises/bird-dog` · bird dog exercise (the class calls it Superman)
- [ ] `kegel-exercises/plank-on-your-knees` · plank on your knees for the pelvic floor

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

- Tool: `tools/leak-type-quiz.mdx` (`tool:` names the component).
- Health Class vs one other: `compare/health-class-vs-squeezy.mdx` (`rival`, `table`, `wins`, `pick`).
- 3 sides or more (X vs Y, alternatives, best of): use `sides` (Health Class as the last side), `rows` (one value per
  side), `winsBy` (every side, 2 points or more) and `pickBy`, in place of `rival`, `table`, `wins` and `pick`.
- Class or week or exercise: `classes/bladder-leaks.mdx` (`status`, `facts`, `weeks`; an exercise page sets `kind: exercise`,
  leaves `weeks` out, keeps `facts`, and uses a `<Try>` box in the body; a tool of the classes, like bladder training, sets `kind: tool`,
  keeps `status` and `facts`, and leaves `weeks` out). A class not out yet: `status: soon`.
- Made for you: `made-for-you/leak-when-you-sneeze.mdx` (`goal`, `fit`).

## The list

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
- [ ] 031 · `made-for-you/after-a-c-section` · pelvic floor after c section
- [ ] 032 · `made-for-you/after-twins` · pelvic floor after twins
- [ ] 033 · `made-for-you/moms-of-3-or-more` · pelvic floor after 3 kids
- [ ] 034 · `compare/health-class-vs-every-mother` · every mother vs
- [ ] 035 · `compare/best-pelvic-floor-app-postpartum` · best pelvic floor app postpartum

### Running and jumping

- [ ] 036 · `made-for-you/leak-when-you-run` · leaking when running
- [ ] 037 · `made-for-you/runners` · pelvic floor exercises for runners
- [ ] 038 · `made-for-you/postpartum-runners` · pelvic floor exercises postpartum running
- [ ] 039 · `tools/return-to-running-postpartum-test` · return to running postpartum test
- [ ] 040 · `made-for-you/leak-when-you-jump` · bladder leaks when jumping
- [ ] 041 · `made-for-you/trampoline-moms` · peeing on trampoline
- [ ] 042 · `classes/bladder-leaks-week-5` · Bladder leaks week 5 (title from the app)

### Menopause

- [ ] 043 · `tools/perimenopause-quiz` · perimenopause quiz free no email
- [ ] 044 · `tools/menopause-symptoms-checklist` · menopause symptoms checklist printable
- [ ] 045 · `made-for-you/perimenopause` · pelvic floor perimenopause
- [ ] 046 · `made-for-you/menopause` · pelvic floor menopause
- [ ] 047 · `made-for-you/women-over-50` · pelvic floor exercises for women over 50
- [ ] 048 · `classes/menopause` · menopause class (status: soon)
- [ ] 049 · `compare/emsella-vs-kegels` · emsella vs kegels

### Everyday bladder

- [ ] 050 · `tools/how-often-should-you-pee` · how many times a day should you pee female (Dr. Kivlin, confirmed November 2026: balance, pale yellow urine; clearer urine irritates less; sip steadily, drink after waking, stop 2 to 3 hours before bed)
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

- [ ] 071 · `classes/360-breathing` · 360 breathing pelvic floor
- [x] 072 · `classes/belly-breathing` · diaphragmatic breathing pelvic floor (done in `kegel-exercises/belly-breathing`)
- [ ] 073 · `classes/transverse-abdominis` · transverse abdominis exercises
- [ ] 074 · `classes/pelvic-floor-101-week-3` · Pelvic Floor 101 week 3 (title from the app)
- [ ] 075 · `made-for-you/singers` · pelvic floor for singing
- [ ] 076 · `compare/health-class-vs-hinge-health-pelvic` · hinge health pelvic floor
- [ ] 077 · `compare/health-class-vs-sword-bloom` · sword bloom reviews

### Strength

- [x] 078 · `classes/glute-bridge` · pelvic floor and glute exercises (done in `kegel-exercises/bridge-with-a-kegel`)
- [ ] 079 · `classes/ball-squeeze-between-knees` · pelvic floor exercise with ball between knees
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
- [ ] 093 · `classes/pelvic-floor-exercises-sitting` · can you do pelvic floor exercises sitting down
- [ ] 094 · `classes/pelvic-floor-exercises-standing` · pelvic floor exercises standing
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
- [ ] 154 · `tools/kegel-chart` · kegel exercise chart for women (with a printable version)
