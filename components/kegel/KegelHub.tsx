// The Kegel exercises hub (/resources/kegel-exercises): what a Kegel is, the exercises grouped by level (Easy first,
// each group with who it is for; each exercise with its title, one line and the position), the questions people ask
// (HUB_FAQ, also the page's FAQPage structured data), what comes next, the sources, the NAFC credit and the free
// letters. The cat lies on the paper, with no band and no disc behind it. The list fills itself from
// content/resources/kegel-exercises: only live pages show, and a level with no live page shows no group.
import { Cat } from '@/components/Cat';
import { Em } from '@/components/Resource';
import { FAMILIES, LEVEL_IDS, LEVELS, type Resource } from '@/lib/resources';
import { LettersCard, NafcCredit } from './LettersCard';
import { FIGURE } from './ExerciseFigure';
import { artOf } from './guides';
import s from './kegel.module.css';

// inside a level: the place to start, then strength, then the let-go; a new page lands at the end of its level
const ORDER = ['kegels-lying-down', 'bridge-with-a-kegel', 'belly-breathing'];
const rank = (slug: string) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);
const lvl = (r: Resource) => (r.level ? LEVEL_IDS.indexOf(r.level) : LEVEL_IDS.length);

// the sources, numbered as they first show on the hub
const SOURCES = [
  { text: 'NICE guideline NG123. Urinary incontinence and pelvic organ prolapse in women: management, 2019.', url: 'https://www.nice.org.uk/guidance/ng123/chapter/recommendations' },
  { text: 'Bump RC, Hurt WG, Fantl JA, Wyman JF. Assessment of Kegel pelvic muscle exercise performance after brief verbal instruction. American Journal of Obstetrics and Gynecology, 1991.', url: 'https://pubmed.ncbi.nlm.nih.gov/1872333/' },
  { text: 'National Association For Continence. Downloadable pelvic floor exercise sheets, each marked with its difficulty.', url: 'https://nafc.org/downloadable-pelvic-floor-exercises/' },
];

// the hub's questions: shown under "Kegel questions" and sent as FAQPage structured data (app/resources/[family]).
// `a` is plain text (it goes in the structured data); `src` numbers the sources above; `more` is a link under it.
export const HUB_FAQ: { q: string; a: string; src?: number[]; more?: { href: string; text: string } }[] = [
  {
    q: 'What are Kegel exercises?',
    a: 'Kegel exercises train your pelvic floor, the muscles that hold up your bladder, uterus and bowel. You squeeze and lift them, then let go all the way. The NICE guideline puts this training first for stress leaks.',
    src: [1],
  },
  {
    q: 'How do I find the right muscles?',
    a: 'Imagine you need to hold in gas in a quiet room. Gently squeeze and lift that spot, inside. Your buttocks, thighs and belly stay soft, and you keep breathing. Think up and in, never down. In a 1991 study, 12 of 47 women pushed down instead of lifting.',
    src: [2],
    more: { href: '/letters/how-to-do-kegels-correctly', text: "Dr. Kivlin's letter: 5 cues and 2 checks" },
  },
  {
    q: 'How often should I do Kegels?',
    a: 'The NICE guideline asks for at least 8 squeezes, 3 times a day. Keep going for at least 3 months.',
    src: [1],
    more: { href: '/resources/tools/kegel-timer', text: 'The free Kegel timer counts them for you' },
  },
  {
    q: 'Which level should I start with?',
    a: 'Start with Easy. We sort the exercises into 4 levels: Easy, Moderate, Difficult and Very difficult. NAFC marks its easy moves as fit for all fitness levels. Move up once the moves at your level feel easy. A heavy or dragging feeling means go back a level.',
    src: [3],
  },
  {
    q: 'When should I see a doctor or a pelvic floor physical therapist?',
    a: 'See one if the lift still feels unclear after 2 weeks of daily practice. See one too if you feel pain when you squeeze, or heaviness or a bulge at the vaginal opening. Guidelines ask a clinician to confirm your squeeze with a gentle internal exam before you train.',
    src: [1],
  },
  {
    q: 'Can I do Kegels while I pee?',
    a: 'No. While you pee, your bladder squeezes and your pelvic floor relaxes. Stopping your stream makes the 2 work against each other. Keep your daily practice off the toilet.',
    more: { href: '/letters/stop-peeing-midstream-myth', text: "Dr. Kivlin's letter: stop stopping your pee" },
  },
];

const Ref = ({ n }: { n: number }) => <sup><a href={`#src-${n}`} aria-label={`Source ${n}`}>[{n}]</a></sup>;

export function KegelHub({ items }: { items: Resource[] }) {
  const f = FAMILIES['kegel-exercises'];
  const list = [...items].sort((a, b) => lvl(a) - lvl(b) || rank(a.slug) - rank(b.slug) || a.date.localeCompare(b.date));
  // one group per level that has a live page, Easy first; a page with no level would land in a last group
  const groups = LEVEL_IDS.map((id) => ({ id, items: list.filter((r) => r.level === id) })).filter((g) => g.items.length);
  const loose = list.filter((r) => !r.level);
  return (
    <>
      <section className={`hero hero--center hero--band ${s.hero}`} data-hue={f.hue}>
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
          <p>The NICE guideline puts pelvic floor training first for stress leaks. It asks for at least 8 squeezes 3 times a day, for at least 3 months.<Ref n={1} /> Each page below gives you 1 exercise, step by step.</p>
        </section>

        <section aria-labelledby="list-t">
          <h2 id="list-t" className="h3">The exercises, by level</h2>
          <p>We sort the exercises into 4 levels, based on the difficulty on the NAFC exercise sheets.<Ref n={3} /> Start with Easy.</p>
          <div className={s.levels}>
            {groups.map((g) => (
              <section key={g.id} id={`level-${g.id}`} className={s.level} aria-labelledby={`level-${g.id}-t`}>
                <h3 id={`level-${g.id}-t`} className={s.levelH}>{LEVELS[g.id].label}</h3>
                <p className={s.levelLine}>{LEVELS[g.id].line}</p>
                <Items items={g.items} />
              </section>
            ))}
            {loose.length > 0 && <Items items={loose} />}
          </div>
          <p className={s.more}>More exercises are on the way, 1 page at a time, Easy first.</p>
        </section>

        <section aria-labelledby="faq">
          <h2 id="faq" className="h3" style={{ marginBottom: 6 }}>Kegel questions</h2>
          <div className="faq">
            {HUB_FAQ.map((x) => (
              <details key={x.q}>
                <summary>{x.q}</summary>
                <div>
                  <p>{x.a}{(x.src ?? []).map((n) => <Ref key={n} n={n} />)}</p>
                  {x.more && <p><a href={x.more.href}>{x.more.text}</a></p>}
                </div>
              </details>
            ))}
          </div>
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
            {SOURCES.map((x, i) => (
              <li key={x.url} id={`src-${i + 1}`}>{x.text} <a href={x.url} rel="noopener nofollow" target="_blank">{new URL(x.url).hostname.replace(/^www\./, '')}</a></li>
            ))}
          </ol>
        </section>
        <NafcCredit />
      </div>

      <LettersCard title="1 exercise in every *letter*." />
    </>
  );
}

// the reps as a short chip ("8 reps"), only when the page gives a plain number
const reps = (r: Resource) => r.counts?.find((c) => /reps/i.test(c.label) && /^\d+$/.test(c.value.trim()))?.value.trim();

function Items({ items }: { items: Resource[] }) {
  // each exercise as a small card: her drawing moving on the left (the cat when no woman is drawn yet), then the words
  return (
    <ol className={s.list}>
      {items.map((r) => {
        const Fig = r.figure && r.cue?.length ? FIGURE[r.figure] : null;
        const art = artOf(r.slug); // the app's drawing, at the top of the move
        return (
          <li key={r.path}>
            <a href={r.path}>
              <span className={s.thumb} aria-hidden="true">
                {art ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className={s.thumbArt} data-tall={art.h > 700 && !art.wide ? '' : undefined} src={`/moves/${art.key}-${art.frames[art.frames.length - 1]}.jpg`} width={900} height={Math.round((art.h * 900) / 1264)} alt="" loading="lazy" />
                ) : Fig ? <Fig id={`${r.slug}-mini`} phases={r.cue!} /> : <Cat pose={r.cat} width={120} />}
              </span>
              <span className={s.itemText}>
                <b>{r.title}</b>
                {r.line && <span>{r.line}</span>}
                <span className={s.chips}>
                  {r.position && <span className={s.pos}>{r.position}</span>}
                  {reps(r) && <span className={s.chip}>{reps(r)} reps</span>}
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
