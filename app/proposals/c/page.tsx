// Proposal C, "The sketchbook": a calm index. Topics as plain text links with small cat sketches in the margin,
// then the latest letters, then Dr. Kivlin. Hidden: noindex, not in the sitemap, not linked.
import { meta } from '@/lib/seo';
import { getArticle } from '@/lib/articles';
import { getResource } from '@/lib/resources';
import { sentIssues } from '@/lib/newsletter';
import { cadence, letters, toolName } from '@/components/proposals/data';
import { Cta, Face, HandBar, HandRule } from '@/components/proposals/Hand';
import s from './c.module.css';

export const revalidate = 3600;

export const metadata = meta({
  title: 'Proposal C: the sketchbook',
  description: 'Home page proposal C.',
  path: '/proposals/c',
  noindex: true,
});

// each topic lists real pages, by address: the title is read from the page itself, and a page not yet out is left out.
// Only Leaks has a cat sketch in the margin, so the page shows 1 cat per screen.
const TOPICS: { name: string; cat?: string; pages: string[] }[] = [
  { name: 'Leaks', cat: 'laugh', pages: ['/letters/bladder-leaks-common-not-normal', '/letters/do-kegels-work-for-bladder-leaks', '/letters/the-knack-squeeze-before-you-sneeze', '/resources/tools/leak-type-quiz'] },
  { name: 'Kegels', pages: ['/letters/how-to-do-kegels-correctly', '/letters/pelvic-floor-relaxation-let-go', '/letters/how-long-do-kegels-take-to-work', '/resources/tools/kegel-timer'] },
  { name: 'Pregnancy', pages: ['/letters/pelvic-floor-exercises-pregnancy'] },
  { name: 'After birth', pages: ['/resources/made-for-you/postpartum', '/resources/tools/weeks-postpartum-calculator'] },
  { name: 'Bladder habits', pages: ['/letters/stop-peeing-midstream-myth', '/resources/tools/bladder-diary', '/letters/fiber-and-your-pelvic-floor'] },
];

// a tool reads its real title (cut at a colon), a letter its real title, an issue only once it is sent.
function titleOf(href: string) {
  const [, kind, a, b] = href.split('/');
  if (kind === 'letters') return getArticle(a)?.title ?? sentIssues().find((i) => i.slug === a)?.subject ?? null;
  if (kind === 'resources' && a === 'tools') return toolName(b);
  if (kind === 'resources') return getResource(a, b)?.title ?? null;
  return null;
}

export default function ProposalC() {
  // a row never shows the same title twice (an issue can repeat a letter's title: the letter keeps its place)
  const topics = TOPICS.map((t) => {
    const seen = new Set<string>();
    const links = t.pages
      .map((href) => ({ href, title: titleOf(href) }))
      .filter((l): l is { href: string; title: string } => Boolean(l.title) && !seen.has(l.title!.toLowerCase()) && Boolean(seen.add(l.title!.toLowerCase())));
    return { ...t, links };
  }).filter((t) => t.links.length);
  const latest = letters().slice(0, 5);
  return (
    <div className={s.paper}>
    <div className={s.page}>
      <section className={s.top} aria-labelledby="c-title">
        <h1 id="c-title" className={s.title}>Short letters on your <em>pelvic floor</em>.</h1>
        <HandBar width={170} seed={17} className={s.bar} />
        <div className={s.by}>
          <Face size={48} />
          <p>By Dr. Kivlin, board-certified urologist. Free. {cadence}.</p>
        </div>
        <Cta className={s.cta} />
      </section>

      <section className={s.index} aria-labelledby="c-topics">
        <h2 id="c-topics" className={s.h2}>Pick a topic</h2>
        <ul className={s.topics}>
          {topics.map((t) => (
            <li key={t.name} className={s.topic}>
              <div className={s.margin} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {t.cat && <img src={`/cats/still/${t.cat}.svg`} alt="" width={64} height={64} className={s.sketch} loading="lazy" />}
              </div>
              <div className={s.body}>
                <a className={s.topicName} href={t.links[0].href}>{t.name}</a>
                <ul className={s.pages}>
                  {t.links.map((l) => <li key={l.href}><a href={l.href}>{l.title}</a></li>)}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <HandRule seed={33} className={s.rule} />

      <section className={s.latest} aria-labelledby="c-latest">
        <h2 id="c-latest" className={s.h2}>Latest letters</h2>
        <ul className={s.rows}>
          {latest.map((l) => (
            <li key={l.href}>
              <span className={s.date}>{l.dateLabel}</span>
              <a href={l.href}>{l.title}</a>
            </li>
          ))}
        </ul>
        <a className={s.more} href="/letters">All letters</a>
      </section>

      <HandRule seed={39} className={s.rule} />

      <section className={s.dana} aria-labelledby="c-dana">
        <Face size={128} src="/media/dana/bio.webp" className={s.portrait} />
        <div>
          <h2 id="c-dana" className={s.h2}>Dr. Kivlin</h2>
          <p>Dr. Kivlin is a board-certified urologist at Middlesex Health in Middletown, Connecticut.</p>
          <p>Every number in a letter comes with its source.</p>
          <a className={s.more} href="/dana-kivlin">Meet Dr. Kivlin</a>
          <Cta className={s.cta} />
        </div>
      </section>
    </div>
    </div>
  );
}
