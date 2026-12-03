// Class Notes, the newsletter: the queue of issues (newsletter/issues/NN-<slug>.md) and how the next one is built.
// The cron route app/api/cron/newsletter sends one every Wednesday and Sunday at 7:00 AM Eastern through MailCheap.
// An issue goes out once: MailCheap keeps its slug, so the next run takes the next file in name order.
// The email carries no source list: it links to the issue's page on the site (/letters/<slug>), where the sources are.
// Every sent issue also lives in the /letters archive, on its own page, in the order it went out.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import type { Pose } from '@/components/Cat';
import { absoluteUrl, dana } from './site';

const DIR = path.join(process.cwd(), 'newsletter', 'issues');
// the sign-off line at the end of an issue: "Dr. Kivlin" (older files: "Dana"). The page shows its own sign-off
// block, so the web body drops it; the email body ends with "Dr. Kivlin".
const SIGNOFF = /\n+(?:Dr\. Kivlin|Dana)\s*$/;
// no call to action for the mobile app until it is out: any paragraph about the app opening soon or the launch-day
// email is dropped from the page and from the email (issues 01 to 04 went out with one; their files stay as sent).
const APP_LINE = /app opens soon|launch-day|healthclass\.app\/#get|\(\/#get\)/i;
const dropAppLines = (md: string) => md.split(/\n{2,}/).filter((p) => !APP_LINE.test(p)).join('\n\n');

// the first send: Wednesday, November 18, 2026. Then Sunday, Wednesday, Sunday... (the cron's schedule).
const FIRST_SEND = Date.UTC(2026, 10, 18);
const DAY = 864e5;
export const sendDate = (index: number) => new Date(FIRST_SEND + DAY * (7 * Math.floor(index / 2) + (index % 2 ? 4 : 0))).toISOString().slice(0, 10);
const nyToday = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

export type IssueSource = { n: number; text: string; url?: string };
export type Issue = {
  file: string;
  n: number; // No. 1, 2, 3...
  slug: string;
  subject: string;
  preview: string;
  topic: string;
  cat: Pose;
  tone: 'rosy' | 'plum' | 'blush' | 'sky';
  date: string; // the day it goes out (ISO, New York)
  minutes: number;
  body: string; // the email: no sources, one link to the page
  web: string; // the page: the same letter, with source marks linking to the list
  sources: IssueSource[];
};

function parseSources(block: string): IssueSource[] {
  return block.split('\n').map((l) => /^(\d+)\.\s+(.*)$/.exec(l.trim())).filter((m): m is RegExpExecArray => Boolean(m)).map((m) => {
    // "Author. [Title](url). Journal, 2020." -> text "Author. Title. Journal, 2020." and the url
    // the url may hold brackets of its own (ajog.org/article/S0002-9378(22)00837-7): it ends at the ")" before ". ", ", " or the end
    const LINK = /\[(.+?)\]\((\S+?)\)(?=[.,]?(?:\s|$))/;
    const lm = LINK.exec(m[2]);
    return { n: Number(m[1]), text: m[2].replace(LINK, '$1'), url: lm?.[2] };
  });
}

let cache: Issue[] | null = null;
export function getIssues(): Issue[] {
  if (cache && process.env.NODE_ENV === 'production') return cache;
  if (!fs.existsSync(DIR)) return [];
  const list = fs
    .readdirSync(DIR)
    .filter((f) => /^\d+-.+\.md$/.test(f))
    .sort()
    .map((file) => ({ file, ...matter(fs.readFileSync(path.join(DIR, file), 'utf8')) }))
    .filter((r) => r.data.subject && r.content.trim())
    .map((r, index): Issue => {
      const slug = String(r.data.slug || r.file.replace(/^\d+-/, '').replace(/\.md$/, ''));
      const raw = r.content.trim();
      const [letter, srcBlock = ''] = raw.split(/\n\*\*Sources\*\*\s*\n/);
      const main = dropAppLines(letter.trim());
      const sources = parseSources(srcBlock);
      const page = absoluteUrl(`/letters/${slug}`);
      // new voice (2026-12-03, issues 06 on): the letter asks for a reply ("Hit reply and tell me..."). Its sources line
      // becomes a P.S. under the sign-off. Older issues keep the "Want the sources?" line above it, byte for byte.
      const newVoice = /\bhit reply\b/i.test(main);
      const n = sources.length;
      const marks = !n ? '' : newVoice
        ? `\n\n${dana.name}\n\nP.S. The ${n > 1 ? `${n} sources` : 'source'} behind this letter ${n > 1 ? 'are' : 'is'} on [this letter's page](${page}).`
        : `\n\n**Want the sources?** [See ${n > 1 ? `all ${n}` : 'it'} on this letter's page](${page})`;
      const web = main
        .replace(/^Hi \{\{first_name\|there\}\},\s*/, '')
        .replace(SIGNOFF, '')
        .replace(/\[(\d+)\](?!\()/g, '<Ref n={$1} />');
      return {
        file: r.file,
        n: index + 1,
        slug,
        subject: String(r.data.subject),
        preview: String(r.data.preview || ''),
        topic: String(r.data.topic || 'Class Notes'),
        cat: (r.data.cat || 'read') as Pose,
        tone: (r.data.tone || 'rosy') as Issue['tone'],
        date: sendDate(index),
        minutes: Math.max(1, Math.round(readingTime(web).minutes)),
        body: newVoice && n ? `${main.replace(SIGNOFF, '')}${marks}` : `${main.replace(SIGNOFF, '')}${marks}\n\n${dana.name}`,
        web,
        sources,
      };
    });
  cache = list;
  return list;
}

export const getIssue = (slug: string) => getIssues().find((i) => i.slug === slug) ?? null;
// the issues already sent (their day has come), newest first: the archive and the sitemap list these
export const sentIssues = (now = new Date()) => getIssues().filter((i) => i.date <= nyToday(now)).reverse();

// what the cron sends: the letter, the sources line and the sign-off. Nothing is added under it, so every email keeps
// 1 action and 2 to 5 links (the "New on Health Class" block is gone for that reason).
export function compose(issue: Issue) {
  return { subject: issue.subject, previewText: issue.preview, content: dropAppLines(issue.body), archiveSlug: issue.slug };
}
