// The home page's data: the newest letters, a few free tools and the one sourced number. Nothing here is new copy:
// titles come from content/articles, newsletter/issues and content/resources; the number comes from the letter
// "Bladder leaks are common, not normal" (its source 1).
import { getArticles, fmtDate } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';

export type HomeRow = { href: string; title: string; meta: string };

// the newest letters and sent Class Notes issues, newest first: every new page gets a link from the home page.
// An issue can share a letter's title (the same idea sent by email): the list shows that title once, the newest.
export function latestLetters(n: number): HomeRow[] {
  const arts = getArticles().map((a) => ({ href: `/letters/${a.slug}`, title: a.title, topic: a.topic, date: a.date }));
  const issues = sentIssues().map((i) => ({ href: `/letters/${i.slug}`, title: i.subject, topic: `Class Notes No. ${i.n}`, date: i.date }));
  const seen = new Set<string>();
  return [...arts, ...issues]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((l) => !seen.has(l.title.toLowerCase()) && Boolean(seen.add(l.title.toLowerCase())))
    .slice(0, n)
    .map((l) => ({ href: l.href, title: l.title, meta: `${l.topic} · ${fmtDate(l.date, 'short')}` }));
}

// the free tools the home links to (every new tool gets a line here). The name is the tool's real title, cut at a
// colon ("Kegel timer: squeeze, let go, repeat" reads "Kegel timer").
const TOOLS = ['leak-type-quiz', 'kegel-timer', 'kegel-plan-by-age', 'fiber-calculator'];
export function homeTools(): HomeRow[] {
  return TOOLS.map((slug) => {
    const r = getResource('tools', slug);
    // the line under it: the first sentence of the tool's own excerpt ("3 questions about when you leak.")
    return r ? { href: r.path, title: r.title.split(':')[0].trim(), meta: r.excerpt.split(/(?<=\.)\s/)[0] } : null;
  }).filter((t): t is HomeRow => Boolean(t));
}

// the one number on the home page, with its source (the same one the letter cites)
export const leakStat = {
  line: 'American women leaked in the past year.',
  big: '6 in 10',
  source: 'Patel 2022',
  sourceNote: 'a national survey of US women',
  url: 'https://pubmed.ncbi.nlm.nih.gov/35030139/',
  letter: '/letters/bladder-leaks-common-not-normal',
};
