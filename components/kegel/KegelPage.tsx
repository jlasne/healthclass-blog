// A Kegel exercises page (content/resources/kegel-exercises/<slug>.mdx): the resource template, kept simple for an
// exercise. The header (with the level), the short answer, the exercise at a glance (the cat in the position, the cue loop, the count),
// the steps and fixes from the page, the doctor note, quick answers, sources, the NAFC credit, and the free letters.
// No app call to action: the app is not out yet.
import { Logo } from '@/components/Logo';
import { Mdx } from '@/components/Mdx';
import { DoctorNote, ShortAnswer } from '@/components/Resource';
import { fmtDate } from '@/lib/articles';
import { FAMILIES, LEVELS, type Resource } from '@/lib/resources';
import { ExerciseFigure } from './ExerciseFigure';
import { LettersCard, NafcCredit } from './LettersCard';
import s from './kegel.module.css';

export function KegelPage({ r }: { r: Resource }) {
  const fam = FAMILIES[r.family];
  return (
    <article className={`res res--${r.family} ${s.page}`}>
      <header className="post-hd">
        <div className="post-hd__in">
          <div className="post-hd__top">
            <a className="post-hd__back" href="/resources">Resources</a>
            <a className={s.crumb} href={`/resources/${r.family}`}>{fam.name}</a>
            {r.level && <a className={s.crumb} href={`/resources/${r.family}#level-${r.level}`}>Level: {LEVELS[r.level].label}</a>}
            <span className="post-hd__meta">Updated <time dateTime={r.updated}>{fmtDate(r.updated)}</time> · {r.minutes} min read</span>
          </div>
          <h1 className="h1">{r.title}</h1>
          <p className="lede">{r.excerpt}</p>
          <div className="byline">
            <span className="byline__mark" aria-hidden="true"><Logo /></span>
            <div>
              <b>The Health Class team</b>
              <span>Education, not medical advice. Sources at the end.</span>
            </div>
          </div>
        </div>
      </header>

      <div className="read">
        <ShortAnswer text={r.answer} />
        <ExerciseFigure r={r} />
        <div className="prose prose--res">
          <Mdx source={r.body} slug={r.slug} />
        </div>
        <DoctorNote lines={r.doctor} />

        <div className="post-foot" style={{ marginTop: 8 }}>
          {r.faq.length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq" className="h3" style={{ marginBottom: 6 }}>Quick answers</h2>
              <div className="faq">
                {r.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <div><p>{f.a}</p></div>
                  </details>
                ))}
              </div>
            </section>
          )}
          {r.sources.length > 0 && (
            <section className="sources" aria-labelledby="sources">
              <h2 id="sources">Sources</h2>
              <ol>
                {r.sources.map((x, i) => (
                  <li key={x.url} id={`src-${i + 1}`}>
                    {x.text} <a href={x.url} rel="noopener nofollow" target="_blank">{new URL(x.url).hostname.replace(/^www\./, '')}</a>
                  </li>
                ))}
              </ol>
            </section>
          )}
          <NafcCredit />
        </div>
      </div>

      {/* a page whose figure is a drawn person keeps its cat here, by the free letters */}
      <LettersCard title={r.cta.title} pose={r.figure ? r.cat : undefined} />
    </article>
  );
}
