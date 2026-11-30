// The exercise at a glance: the cat in the position (hand-drawn, on the paper), the cue loop under it, and the count
// as hairline rows. No panel, no disc: the drawings sit on the page like the letters' sketches. A page with a drawn
// person (front matter `figure`) shows her in place of the cat, wide, with the count under her.
import { Cat } from '@/components/Cat';
import type { Resource } from '@/lib/resources';
import { CueLoop } from './CueLoop';
import { HumanBreathing } from './HumanBreathing';
import s from './kegel.module.css';

export function ExerciseFigure({ r }: { r: Resource }) {
  const human = r.figure === 'human-breathing' && !!r.cue?.length;
  return (
    <section className={human ? `${s.fig} ${s.figWide}` : s.fig} aria-labelledby="fig-t">
      <div className={s.figArt}>
        {human ? <HumanBreathing id={r.slug} phases={r.cue!} /> : <Cat pose={r.cat} width={300} priority />}
        {r.cue?.length ? <CueLoop id={r.slug} phases={r.cue} words={!human} caption={human ? 'Your pelvic floor drops a little as your belly rises.' : undefined} /> : null}
      </div>
      <div className={s.figFacts}>
        <h2 id="fig-t" className={s.k}>The exercise</h2>
        <dl className={s.rows}>
          {r.position && (
            <div><dt>Position</dt><dd>{r.position}</dd></div>
          )}
          {(r.counts ?? []).map((c) => (
            <div key={c.label}><dt>{c.label}</dt><dd>{c.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
