// The Kegel exercises hub (/resources/kegel-exercises): what a Kegel is, the exercises as a plain list (title, one
// line, the position), what comes next, the timer and the classes, the NAFC credit and the free letters. The cat lies
// on the paper, with no band and no disc behind it. The list fills itself from content/resources/kegel-exercises.
import { Cat } from '@/components/Cat';
import { Em } from '@/components/Resource';
import { FAMILIES, type Resource } from '@/lib/resources';
import { LettersCard, NafcCredit } from './LettersCard';
import s from './kegel.module.css';

// the order on the hub: the place to start, then strength, then the let-go; a new page lands at the end
const ORDER = ['kegels-lying-down', 'bridge-with-a-kegel', 'belly-breathing'];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

export function KegelHub({ items }: { items: Resource[] }) {
  const f = FAMILIES['kegel-exercises'];
  const list = [...items].sort((a, b) => rank(a.slug) - rank(b.slug) || a.date.localeCompare(b.date));
  return (
    <>
      <section className={`hero hero--center ${s.hero}`}>
        <div className="read">
          <a className="post-hd__back hub__back" href="/resources">Resources</a>
          <div className={s.heroCat} aria-hidden="true"><Cat pose={f.cat} width={260} priority /></div>
          <h1 className="h1 h1--xl"><Em text={f.h1} /></h1>
          <p className="lede">{f.line}</p>
        </div>
      </section>

      <div className={`read ${s.hub}`}>
        <section aria-labelledby="what-t">
          <h2 id="what-t" className="h3">What a Kegel is</h2>
          <p>A Kegel is a squeeze of your pelvic floor. These muscles hold up your bladder, uterus and bowel. You squeeze and lift, then let go all the way.</p>
          <p>The NICE guideline puts pelvic floor training first for stress leaks. It asks for at least 8 squeezes 3 times a day, for at least 3 months.<sup><a href="#src-1" aria-label="Source 1">[1]</a></sup> Each page below gives you 1 exercise from our classes, step by step.</p>
        </section>

        <section aria-labelledby="list-t">
          <h2 id="list-t" className="h3">The exercises</h2>
          <ol className={s.list}>
            {list.map((r) => (
              <li key={r.path}>
                <a href={r.path}>
                  <b>{r.title}</b>
                  {r.line && <span>{r.line}</span>}
                  {r.position && <span className={s.pos}>{r.position}</span>}
                </a>
              </li>
            ))}
          </ol>
          <p className={s.more}>More exercises from the classes are on the way, 1 page at a time.</p>
        </section>

        <section aria-labelledby="next-t">
          <h2 id="next-t" className="h3">Keep going</h2>
          <ul className={s.links}>
            <li>Time each squeeze with the free <a href="/resources/tools/kegel-timer">Kegel timer</a>.</li>
            <li>See the full 6-week plans in <a href="/resources/classes">the classes</a>.</li>
          </ul>
        </section>

        <section className="sources" aria-labelledby="sources">
          <h2 id="sources">Sources</h2>
          <ol>
            <li id="src-1">NICE guideline NG123. Urinary incontinence and pelvic organ prolapse in women: management, 2019. <a href="https://www.nice.org.uk/guidance/ng123/chapter/recommendations" rel="noopener nofollow" target="_blank">nice.org.uk</a></li>
          </ol>
        </section>
        <NafcCredit />
      </div>

      <LettersCard title="1 exercise in every *letter*." />
    </>
  );
}
