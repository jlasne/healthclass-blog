// A Kegel exercises page (content/resources/kegel-exercises/<slug>.mdx): the resource template, kept simple for an
// exercise. The header (with the level), the short answer, the exercise at a glance (the cat in the position, the cue loop, the count),
// the steps and fixes from the page, the doctor note, quick answers, sources, the NAFC credit, and the app
// (founder, 2026-12-26: the Kegel pages point to the app, in the top bar and at the end).
import { ResourceByline } from '@/components/ResourceByline';
import { Mdx } from '@/components/Mdx';
import { DoctorNote, ShortAnswer } from '@/components/Resource';
import { fmtDate } from '@/lib/articles';
import { FAMILIES, LEVELS, type Resource } from '@/lib/resources';
import { CAPTION, ExerciseFigure, FIGURE } from './ExerciseFigure';
import { GuidedMove } from './GuidedMove';
import { autoGuide, GUIDES } from './guides';
import { AppCard, NafcCredit } from './AppCard';
import s from './kegel.module.css';

export function KegelPage({ r }: { r: Resource }) {
  const fam = FAMILIES[r.family];
  const guide = r.figure && r.cue?.length ? GUIDES[r.slug] ?? autoGuide(r, CAPTION[r.figure]) : null;
  const Fig = r.figure ? FIGURE[r.figure] : null;
  return (
    <article className={`res res--${r.family} ${s.page}`} data-hue={fam.hue}>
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
          <ResourceByline />
        </div>
      </header>

      <div className="read">
        <ShortAnswer text={r.answer} />
        {/* the guided set takes the drawing's place; the count stays under it as text */}
        {guide && Fig && r.cue && (
          <GuidedMove slug={r.slug} phases={r.cue} guide={guide}>{guide.art ? null : <Fig id={r.slug} phases={r.cue} />}</GuidedMove>
        )}
        <ExerciseFigure r={r} facts={!!guide} />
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

      {/* a page whose figure is a drawn person keeps its cat here, by the app */}
      <AppCard title={r.cta.title} pose={r.figure ? r.cat : undefined} />
    </article>
  );
}
