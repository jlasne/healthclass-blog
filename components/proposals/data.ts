// Shared data for the 3 home page proposals (/proposals/a, b, c): real letter titles, real tools, real sources.
// Nothing here is new copy: titles come from content/articles and newsletter/issues, tools from content/resources.
import { getArticles, fmtDate } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';
import { site } from '@/lib/site';

export type LetterRow = { href: string; title: string; topic: string; date: string; dateLabel: string };

// every letter and every sent Class Notes issue, newest first. An issue that repeats a letter's title is the same
// idea sent by email: the list keeps the letter (its page holds the full version and the sources).
export function letters(): LetterRow[] {
  const arts = getArticles().map((a) => ({ href: `/letters/${a.slug}`, title: a.title, topic: a.topic, date: a.date }));
  const seen = new Set(arts.map((a) => a.title.toLowerCase()));
  const issues = sentIssues()
    .filter((i) => !seen.has(i.subject.toLowerCase()))
    .map((i) => ({ href: `/letters/${i.slug}`, title: i.subject, topic: i.topic, date: i.date }));
  return [...arts, ...issues]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((l) => ({ ...l, dateLabel: fmtDate(l.date, 'short') }));
}

// the free tools, with short names and one plain line each (written for these pages, from each tool's own page)
const TOOLS = [
  { slug: 'kegel-timer', name: 'Kegel timer', line: 'Squeeze while the circle fills. Let go while it empties.' },
  { slug: 'leak-type-quiz', name: 'Leak type quiz', line: '3 questions about when you leak. Your answer shows on the page.' },
  { slug: 'kegel-plan-by-age', name: 'Kegel plan by age', line: '2 questions. You get a 12-week plan.' },
  { slug: 'bladder-diary', name: 'Bladder diary', line: 'Print 3 pages. Write each drink, pee and leak.' },
];
export function tools() {
  return TOOLS.map((t) => {
    const r = getResource('tools', t.slug);
    return r ? { ...t, href: r.path } : null;
  }).filter((t): t is NonNullable<typeof t> => Boolean(t));
}

// the sources behind the 2 numbers these pages use (the same ones the letters cite)
export const SRC = {
  leaks: { label: 'Patel 2022', url: 'https://pubmed.ncbi.nlm.nih.gov/35030139/', letter: '/letters/bladder-leaks-common-not-normal' },
  kegel: { label: 'Bump 1991', url: 'https://pubmed.ncbi.nlm.nih.gov/1872333/', letter: '/letters/how-to-do-kegels-correctly' },
};

export const CTA = { text: 'Get the free letters', href: '/letters' };
export const cadence = site.newsletter.cadence; // "Every Wednesday and Sunday"
