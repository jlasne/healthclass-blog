// Proposal A, "A note from Dr. Kivlin": the page reads like a short handwritten note. A big title, 3 short lines,
// her signature, the one button, then every letter as a plain list. Hidden: noindex, not in the sitemap, not linked.
import { Cat } from '@/components/Cat';
import { meta } from '@/lib/seo';
import { cadence, letters, SRC } from '@/components/proposals/data';
import { Cta, Face, HandBar, HandRule } from '@/components/proposals/Hand';
import s from './a.module.css';

export const revalidate = 3600;

export const metadata = meta({
  title: 'Proposal A: a note from Dr. Kivlin',
  description: 'Home page proposal A.',
  path: '/proposals/a',
  noindex: true,
});

export default function ProposalA() {
  const list = letters();
  return (
    <div className={s.paper}>
    <div className={s.page}>
      <section className={s.note} aria-labelledby="a-title">
        <Cat pose="write" width={132} className={s.cat} priority />
        <h1 id="a-title" className={s.title}>
          Leaks are common. They are also <em>fixable</em>.
        </h1>
        <HandBar width={150} seed={5} className={s.bar} />
        <div className={s.lines}>
          <p>I am Dr. Kivlin, a board-certified urologist.</p>
          <p>
            6 in 10 American women leaked in the past year.
            <a className={s.ref} href={SRC.leaks.url} aria-label={`Source: ${SRC.leaks.label}`}>1</a>
          </p>
          <p>Twice a week, I send a 3-minute letter. Each has 1 idea, 1 exercise and 1 reader question.</p>
        </div>
        <div className={s.sign}>
          <Face size={52} />
          <div>
            <span className={s.name}>Dr. Kivlin</span>
            <span className={s.who}>Dr. Kivlin, board-certified urologist</span>
          </div>
        </div>
        <Cta className={s.cta} fine={`Free. ${cadence}.`} />
      </section>

      <HandRule seed={9} className={s.rule} />

      <section className={s.list} aria-labelledby="a-letters">
        <h2 id="a-letters" className={s.h2}>The letters so far</h2>
        <ol className={s.rows}>
          {list.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span className={s.rowTitle}>{l.title}</span>
                <span className={s.rowMeta}>{l.topic} · {l.dateLabel}</span>
              </a>
            </li>
          ))}
        </ol>
        <p className={s.src}>
          1. {SRC.leaks.label}, a national survey of 5,006 women. <a href={SRC.leaks.letter}>Read the letter</a>
        </p>
      </section>
    </div>
    </div>
  );
}
