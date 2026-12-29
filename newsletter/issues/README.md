# Class Notes issues: one file per email
The sender takes the next `NN-slug.md` in file-name order every Wednesday and Sunday, 12:00 PM Eastern (MailCheap). Skip this README: it is not an issue. Never edit a file that was already sent (01 to 04 went out Nov 18, 22, 25 and 29).
Front matter: `topic` (1 to 2 words), `cat` (a cat pose: laugh, lift, think, calendar, write...), `tone` (rosy, plum, blush or sky), `subject`, `preview`, `slug` (kebab-case, unique, equal to the file name without `NN-`: the issue's web address). The subject is also the page title and the preview is the page's first line, so both must be true to the body.

## The rules (from the email writing skill)
1. **Subject under 50 characters**, the payoff in the first 5 words. A number, a result or a real question. No labels like "Issue 12".
2. **Preview adds 1 new fact** from the body. It never repeats the subject.
3. **First line about her**: "you" or "your" with a number, a result or a tension.
4. **Value before the ask.** The idea and the exercise come first.
5. **1 action per issue**: read the full letter, use the tool the issue is about, or reply with 1 word. Ask it once, at the END only: the reader gets the value first (Jeremy, December 29, 2026: "CTA only at the end, not earlier"; issues 01 to 11 asked twice). A choice of letters that answers 1 question counts as 1 action. A reply issue sets `ask: "reply"` in its front matter: the reply is asked at the end, with 1 link to read near the end.
6. **2 to 5 links**, the "Want the sources?" link the sender adds included. Link text says what happens next: "Read the full letter, with the sketch", never "click here".
7. **Sentences of 25 words or fewer, with 1 comma at most.** Write in waves: never 3 sentences in a row of the same length band (short 3 to 8 words, medium 9 to 16, long 17 to 25). The ask line counts as a sentence, and a paragraph break does not start a new run (only a list, a bold heading or the greeting does).
8. **No em dashes, no en dashes, no semicolons.** Use "to" for ranges: "3 to 6 months".
9. **Zero words to avoid.** The weasel words first: very, really, just, actually, quite, maybe, some, many, often, simply, a bit. Also hype words (unlock, boost, master, hack, journey, essential), office words (utilize, regarding, in order to) and robot transitions (moreover, additionally, ultimately). The full list is in `check.mjs`.
10. **No app line, except in an issue with `app: true` in its front matter** (the app is out since December 16, 2026, Jeremy: an app issue opens with value first, then the app). Elsewhere: No "the app opens soon", no launch-day email link, no store link. The site and the sender also drop any such paragraph.
11. **No question answered right away** ("New here? Start with..." or "How long until it works? 12 weeks."). Say it straight: "Plan on 12 weeks." A question to the reader that you leave open is fine ("Which group will you be in?").
12. **The subject keeps its promise.** If the subject says "week by week", the body goes week by week.
13. **Body under 350 words.** Numbers over adjectives, simple words a 9-year-old knows, Dr. Kivlin's first person.
14. **Exercise advice depends on her condition** (Jeremy, December 29, 2026). Say first what to do with pain (a doctor or a pelvic floor physical therapist, no squeezing) and after surgery (the surgeon's plan), then the advice for everyone else.

## Body order
`Hi {{first_name|there}},`, the first line, the idea with a source mark like [1] after each number, **Try it today: name**, **A question I hear in clinic** (answered in 3 to 5 lines), **See a doctor if** (only when the topic has warning signs), the ask (1 line with the link, its only place), `Dr. Kivlin` (the sign-off), then **Sources** as a numbered list, copied exactly from the letter or the resource.
The email does not show the list: the sender adds 1 line, "**Want the sources?** See all 3 on this letter's page", linking to https://www.healthclass.app/letters/<slug>, which shows every sent issue with its sources.
Letter issues link to the letter at https://www.healthclass.app/letters/<letter-slug>.

## Naming and facts
Name her Dr. Kivlin (credential line: Dr. Kivlin, board-certified urologist). The sender and Instagram persona are Dr. Hapee Bladder. Never Dr. Dana.
Bold lines, never # headings. No header and no footer: MailCheap adds the author, the unsubscribe link and the postal address.
Facts come only from content/articles, content/resources and the fiber guide (lib/fiber.ts). Never invent a fact, a number, a quote or a study. No prices, no free trial.

## Before an issue ships
Run `node newsletter/check.mjs` (issues 05 to the last, plus welcome.md) and fix every line it prints. It checks the subject length, sentence length, commas, dashes, semicolons, the words to avoid, the links, the 1 action, the waves, short questions answered right away, the first line and any app line. On welcome.md it checks that the 1-word reply is asked near the top and at the end and that any link reads as a fact, never as a second ask. Then read the issue out loud once.
