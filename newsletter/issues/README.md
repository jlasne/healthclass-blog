# Class Notes issues: one file per email
The sender takes the next `NN-slug.md` in file-name order every Wednesday and Sunday, 7:00 AM Eastern (MailCheap). Skip this README: it is not an issue. Never edit a file that was already sent (01 to 05 went out Nov 18, 22, 25, 29 and Dec 2).
Front matter: `topic` (1 to 2 words), `cat` (a cat pose: laugh, lift, think, calendar, write...), `tone` (rosy, plum, blush or sky), `subject`, `preview`, `slug` (kebab-case, unique, equal to the file name without `NN-`: the issue's web address). The subject is also the page title and the preview is the page's first line, so both must be true to the body.

## The new voice (from issue 06, 2026-12-03)
Very personal, short lines, inspired by Leila Hormozi's letters, minus the profanity and the capitals: this is a doctor.
- **Subject:** 2 to 6 words, Title Case, under 45 characters. A hook, a contrast or a command ("Let Go", "Stop Stopping Your Pee"). The preview says the hook in plain words.
- **Open with a story in 1 to 3 short lines**, or a direct "you" hook ("You've been told to squeeze. Harder. Longer."). No greeting line.
- **Reader stories:** "A reader wrote to me: ..." with a short paraphrase, never her exact words. No name, age, place, email, date or rare mix of details. Never turn a reader into "a patient of mine". Never invent a story, a reader or an experience for Dr. Kivlin. Any personal detail beyond a plain paraphrase needs her consent. Reader emails never go in this repo.
- **"You" in nearly every line.** Paragraphs of 1 to 3 lines, some single-line punches ("That's half the exercise.").
- **Answer the objection:** "Now, I know what you're thinking: "..."" (not "some of you": "some" is a word to avoid).
- **"Your challenge this week:"** 3 to 5 numbered steps, the issue's exercise.
- **End with the 1 action:** "Hit reply and tell me: [question]" then "I read every one." Body links are reads ("Our site has a free [Kegel timer](...)"), never commands.
- **Sign "Dr. Kivlin".** The sender adds "P.S. The N sources behind this letter are on this letter's page." under it. Keep every fact, number and source, and the "See a doctor if" lines.

## The rules (from the email writing skill)
Issues 06 on follow the new voice above where it differs: rules 1 (subject), 3 (first line), 5 (the ask) and the body order. `check.mjs` knows a new-voice issue by its "Hit reply" ask.
1. **Subject under 50 characters**, the payoff in the first 5 words. A number, a result or a real question. No labels like "Issue 12".
2. **Preview adds 1 new fact** from the body. It never repeats the subject.
3. **First line about her**: "you" or "your" with a number, a result or a tension.
4. **Value before the ask.** The idea and the exercise come first.
5. **1 action per issue**: read the full letter, use the tool the issue is about, or reply with 1 word. Ask it near the top (in the first 3 paragraphs) and again at the end, with the same link. A choice of letters that answers 1 question counts as 1 action (issue 12).
6. **2 to 5 links**, the "Want the sources?" link the sender adds included. Link text says what happens next: "Read the full letter, with the sketch", never "click here".
7. **Sentences of 25 words or fewer, with 1 comma at most.** Write in waves: never 3 sentences in a row of the same length band (short 3 to 8 words, medium 9 to 16, long 17 to 25). The ask line counts as a sentence, and a paragraph break does not start a new run (only a list, a bold heading or the greeting does).
8. **No em dashes, no en dashes, no semicolons.** Use "to" for ranges: "3 to 6 months".
9. **Zero words to avoid.** The weasel words first: very, really, just, actually, quite, maybe, some, many, often, simply, a bit. Also hype words (unlock, boost, master, hack, journey, essential), office words (utilize, regarding, in order to) and robot transitions (moreover, additionally, ultimately). The full list is in `check.mjs`.
10. **No app line until the app is out.** No "the app opens soon", no launch-day email link, no store link. The site and the sender also drop any such paragraph.
11. **No question answered right away** ("New here? Start with..." or "How long until it works? 12 weeks."). Say it straight: "Plan on 12 weeks." A question to the reader that you leave open is fine ("Which group will you be in?").
12. **The subject keeps its promise.** If the subject says "week by week", the body goes week by week.
13. **Body under 350 words.** Numbers over adjectives, simple words a 9-year-old knows, Dr. Kivlin's first person.

## Body order
`Hi {{first_name|there}},`, the first line, the ask (1 line with the link), the idea with a source mark like [1] after each number, **Try it today: name**, **A question I hear in clinic** (answered in 3 to 5 lines), **See a doctor if** (only when the topic has warning signs), the ask again, `Dr. Kivlin` (the sign-off), then **Sources** as a numbered list, copied exactly from the letter or the resource.
The email does not show the list: the sender adds 1 line, "**Want the sources?** See all 3 on this letter's page", linking to https://www.healthclass.app/letters/<slug>, which shows every sent issue with its sources.
Letter issues link to the letter at https://www.healthclass.app/letters/<letter-slug>.

## Naming and facts
Name her Dr. Kivlin (credential line: Dr. Kivlin, board-certified urologist). The sender and Instagram persona are Dr. Hapee Bladder. Never Dr. Dana.
Bold lines, never # headings. No header and no footer: MailCheap adds the author, the unsubscribe link and the postal address.
Facts come only from content/articles, content/resources and the fiber guide (lib/fiber.ts). Never invent a fact, a number, a quote or a study. No prices, no free trial.

## Before an issue ships
Run `node newsletter/check.mjs` (issues 05 to the last, plus welcome.md) and fix every line it prints. It checks the subject length, sentence length, commas, dashes, semicolons, the words to avoid, the links, the 1 action, the waves, short questions answered right away, the first line and any app line. On welcome.md it checks that the 1-word reply is asked near the top and at the end and that any link reads as a fact, never as a second ask. Then read the issue out loud once.
