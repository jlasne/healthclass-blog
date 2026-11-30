// Proposal B, "Start with one exercise": the first screen teaches one move (find the right muscle, from the letter
// "Half of us squeeze wrong"), then the free tools, then the letters. Hidden: noindex, not in the sitemap, not linked.
import { Cat } from '@/components/Cat';
import { meta } from '@/lib/seo';
import { cadence, letters, SRC, tools } from '@/components/proposals/data';
import { Cta, Face, HandArrow, HandBar, HandRule } from '@/components/proposals/Hand';
import s from './b.module.css';

export const revalidate = 3600;

export const metadata = meta({
  title: 'Proposal B: start with one exercise',
  description: 'Home page proposal B.',
  path: '/proposals/b',
  noindex: true,
});

// the cues, word for word from the letter "Half of us squeeze wrong"
const MOVE = ['Lift, like holding in gas.', 'Breathe out as you lift.', 'Buttocks soft, thighs soft.', 'Now let it all go.'];

export default function ProposalB() {
  const list = letters().slice(0, 6);
  const kit = tools();
  return (
    <div className={s.paper}>
    <div className={s.page}>
      <section className={s.hero} aria-labelledby="b-title">
        <div className={s.intro}>
          <h1 id="b-title" className={s.title}>Find the right <em>muscle</em> first.</h1>
          <p className={s.lede}>
            In one study, 23 of 47 women did a correct Kegel after short instructions.
            <a className={s.ref} href={SRC.kegel.url} aria-label={`Source: ${SRC.kegel.label}`}>1</a> Try it now.
          </p>
          <div className={s.by}>
            <Face size={44} />
            <span>From Dr. Kivlin, board-certified urologist</span>
          </div>
        </div>

        <div className={s.move}>
          <Cat pose="lift" width={150} className={s.cat} priority />
          <ol className={s.steps}>
            {MOVE.map((m, i) => (
              <li key={m}><span className={s.n} aria-hidden="true">{i + 1}</span>{m}</li>
            ))}
          </ol>
          <p className={s.dose}>Lift for 2 seconds. Let go for 4 seconds. Do 5.</p>
          <HandBar width={120} seed={13} className={s.bar} />
        </div>

        <Cta className={s.cta} fine={`1 new exercise in each letter. Free. ${cadence}.`} />
      </section>

      <HandRule seed={21} className={s.rule} />

      <section aria-labelledby="b-tools">
        <h2 id="b-tools" className={s.h2}>Free tools</h2>
        <p className={s.sub}>The result shows on the page.</p>
        <ul className={s.tools}>
          {kit.map((t) => (
            <li key={t.slug}>
              <a href={t.href}>
                <span className={s.toolName}>{t.name.split(' ').slice(0, -1).join(' ')} <span className={s.keep}>{t.name.split(' ').pop()}<HandArrow seed={t.name.length} /></span></span>
                <span className={s.toolLine}>{t.line}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <HandRule seed={27} className={s.rule} />

      <section aria-labelledby="b-letters">
        <h2 id="b-letters" className={s.h2}>Latest letters</h2>
        <ul className={s.letters}>
          {list.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.title}</a>
              <span>{l.dateLabel}</span>
            </li>
          ))}
        </ul>
        <a className={s.all} href="/letters">All letters <HandArrow seed={4} /></a>
        <p className={s.src}>
          1. {SRC.kegel.label}. <a href={SRC.kegel.letter}>Read the full letter</a>
        </p>
      </section>
    </div>
    </div>
  );
}
