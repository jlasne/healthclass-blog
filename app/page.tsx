import { Cat } from '@/components/Cat';
import { FIGURE } from '@/components/kegel/ExerciseFigure';
import { StoreButtons } from '@/components/StoreButtons';
import { StoreBlock } from '@/components/StoreBlock';
import { NewsletterForm } from '@/components/NewsletterForm';
import { JsonLd } from '@/components/JsonLd';
import { app, graph, meta } from '@/lib/seo';
import { dana, site } from '@/lib/site';
import { getArticles } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';

// The home page (founder, 2026-12-23: the app is out, so the home page no longer sends to /letters). Mostly value: how
// the class works in 3 real app screens, the 6 weeks of both classes, 1 exercise to do now, then the free letters.
// 1 plain background, no price, "created with a urogynecologist" (his words; her credentials are on /dana-kivlin).
const DESCRIPTION = 'The pelvic floor class for women, created with a urogynecologist. See the 6 weeks, lesson by lesson, and try 1 exercise now.';
export const metadata = {
  ...meta({ title: `${site.appName}: the pelvic floor class for women`, description: DESCRIPTION, path: '/' }),
  title: { absolute: `${site.appName} · The pelvic floor class for women` },
};

// real screens of the app (public/media/app, captured from jlasne/healthclass on 2026-12-23)
const HOW = [
  { img: 'today', title: 'Read a 3-minute lesson', alt: 'The app: the lesson "Why a laugh can cause a leak", 3 minutes' },
  { img: 'player', title: 'Train 5 to 10 minutes a day', alt: 'The app: a guided exercise with the cue "Breathe out and lift"' },
  { img: 'plan', title: 'Follow your 6 weeks', alt: 'The app: the Bladder leaks class, 23 of 42 sessions done' },
];
const CLASSES = [
  { slug: 'bladder-leaks', name: 'Bladder leaks' },
  { slug: 'pelvic-floor-101', name: 'Pelvic Floor 101' },
];
const Knack = FIGURE['human-knack'];
const TOOLS = ['leak-type-quiz', 'kegel-timer', 'fiber-calculator'];

// built at each deploy only: the newsletter commit on the morning of each send rebuilds it
export const revalidate = false;

export default function Home() {
  const letters = [
    ...getArticles().map((a) => ({ href: `/letters/${a.slug}`, title: a.title, date: a.date })),
    ...sentIssues().map((i) => ({ href: `/letters/${i.slug}`, title: i.subject, date: i.date })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const tools = TOOLS.map((t) => getResource('tools', t)).filter((r): r is NonNullable<typeof r> => Boolean(r));
  const knack = getResource('kegel-exercises', 'the-knack');
  const { offers: _offers, ...appNoPrice } = app;   // no price on this page, so none in its structured data
  return (
    <div className="lnd wrap">
      <section className="lnd__hero" id="get">
        <h1 className="h1">The pelvic floor class for <em>women</em>.</h1>
        <p>Laugh without worrying. Get back to sport. Feel in control.</p>
        <StoreButtons />
        <ol className="lnd__how">
          {HOW.map((s, i) => (
            <li key={s.img}>
              <h3>{s.title}</h3>
              <span className="lnd__scr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/media/app/${s.img}.webp`} alt={s.alt} width={640} height={1316} fetchPriority={i === 0 ? 'high' : undefined} />
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="lnd__sec lnd__weeks" aria-labelledby="weeks">
        <div>
          <h2 id="weeks" className="h2">Your class, in <em>6 weeks</em>.</h2>
          <Cat pose="reading" width={210} />
        </div>
        <div>
          {CLASSES.map((c, i) => (
            <details key={c.slug} className="lnd__class" open={i === 0}>
              <summary>{c.name}</summary>
              <ol>
                {(getResource('classes', c.slug)?.weeks ?? []).map((w, n) => (
                  <li key={w.title}><b>{n + 1}</b><div><h3>{w.title}</h3><p>{w.line}</p></div></li>
                ))}
              </ol>
            </details>
          ))}
        </div>
      </section>

      <section className="lnd__sec lnd__try" aria-labelledby="try">
        <figure>{knack?.cue && <Knack id="home-knack" phases={knack.cue} />}</figure>
        <div>
          <h2 id="try" className="h2">Try week 3 <em>now</em>.</h2>
          <ol>
            <li><b>Sit or stand tall.</b> Feet flat, knees soft.</li>
            <li><b>Breathe out and lift.</b> Squeeze as if you hold in gas.</li>
            <li><b>Cough 1 second later.</b> Keep lifting.</li>
            <li><b>Hold 2 more seconds.</b> Keep breathing.</li>
            <li><b>Let go for 5 seconds.</b> Then do it 4 more times.</li>
          </ol>
          <p>Stop and see a doctor if you feel pain, a bulge or dizziness.</p>
          <a className="link" href="/resources/kegel-exercises/the-knack">The full exercise →</a>
        </div>
      </section>

      <section className="lnd__sec lnd__doc">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dana.bioPhoto} alt={dana.name} width={190} height={190} loading="lazy" />
        <div>
          <h2 className="h2">Created with a <em>urogynecologist</em>.</h2>
          <p>{dana.name} is board certified in urology and fellowship trained in urogynecology.</p>
          <a className="link" href="/dana-kivlin">Meet {dana.name} →</a>
        </div>
      </section>

      <section className="lnd__sec lnd__free" aria-labelledby="letters">
        <div>
          <h2 id="letters" className="h2">Get the <em>free letters</em>.</h2>
          <p>1 idea and 1 exercise, every Wednesday and Sunday.</p>
          <NewsletterForm source="/#letters" tag="home" fine="Unsubscribe in 1 click." />
        </div>
        <div>
          <ul>
            {letters.map((l) => <li key={l.href}><a href={l.href}>{l.title}</a></li>)}
            {tools.map((t) => <li key={t.path}><a href={t.path}>{t.title}</a></li>)}
          </ul>
          <a className="link" href="/letters">All letters →</a><a className="link" href="/resources">All resources →</a>
        </div>
      </section>

      <StoreBlock />
      <JsonLd data={graph({ ...appNoPrice, description: DESCRIPTION })} />
    </div>
  );
}
