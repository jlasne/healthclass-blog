// The exercise at a glance: the cat in the position (hand-drawn, on the paper), the cue loop under it, and the count
// as hairline rows. No panel, no disc: the drawings sit on the page like the letters' sketches.
import { Cat } from '@/components/Cat';
import type { Resource } from '@/lib/resources';
import { CueLoop } from './CueLoop';
import s from './kegel.module.css';

export function ExerciseFigure({ r }: { r: Resource }) {
  return (
    <section className={s.fig} aria-labelledby="fig-t">
      <div className={s.figArt}>
        <Cat pose={r.cat} width={300} alt={r.position ? `The class cat, ${r.position.toLowerCase()}` : ''} priority />
        {r.cue?.length ? <CueLoop id={r.slug} phases={r.cue} /> : null}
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
