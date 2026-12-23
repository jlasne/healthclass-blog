import QRCode from 'qrcode';
import { Cat, type Pose } from '@/components/Cat';
import { StoreButtons } from '@/components/StoreButtons';
import { NewsletterForm } from '@/components/NewsletterForm';
import { JsonLd } from '@/components/JsonLd';
import { app, graph, meta } from '@/lib/seo';
import { dana, magicLink, programs, site } from '@/lib/site';
import { getArticles } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';

// The home page (founder, 2026-12-23: the app is out, so the home page no longer sends to /letters). What a pelvic floor
// is about first (leaks, sex, confidence, growing older), then 3 real app screens, the classes week by week and the ones
// to come, Dr. Kivlin, the free letters, and the app with its QR code. 1 plain background, no price, "created with a
// urogynecologist" (his words; her credentials are on /dana-kivlin). The exercise drawings of the site are the old
// style: show the app's own screens here.
const DESCRIPTION = 'Fewer leaks, better sex, more confidence: the pelvic floor class for women, 5 to 10 minutes a day. Created with a urogynecologist.';
export const metadata = {
  ...meta({ title: `${site.appName}: the pelvic floor class for women`, description: DESCRIPTION, path: '/' }),
  title: { absolute: `${site.appName} · The pelvic floor class for women` },
};

// what a pelvic floor is about, in 4 plain lines
const ABOUT: { cat: Pose; title: string; line: string }[] = [
  { cat: 'laugh', title: 'Fewer leaks', line: 'It helps keep your bladder closed when you laugh, sneeze or run.' },
  { cat: 'heart', title: 'Better sex', line: 'It plays a part in sensation and orgasm.' },
  { cat: 'hello', title: 'More confidence', line: 'You choose the run, the trampoline and the white jeans.' },
  { cat: 'stretch', title: 'Stronger with age', line: 'It is a muscle. You can train it at 30, 50 and 70.' },
];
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

// built at each deploy only: the newsletter commit on the morning of each send rebuilds it
export const revalidate = false;

export default async function Home() {
  const letters = [
    ...getArticles().map((a) => ({ href: `/letters/${a.slug}`, title: a.title, cat: a.cat, date: a.date })),
    ...sentIssues().map((i) => ({ href: `/letters/${i.slug}`, title: i.subject, cat: i.cat, date: i.date })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  // healthclass.app/qr: sends an iPhone to the App Store and an Android phone to Google Play, and counts the scans
  const qr = await QRCode.toString(magicLink('qr'), { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#4A2433', light: '#0000' } });
  const { offers: _offers, ...appNoPrice } = app;   // no price on this page, so none in its structured data
  return (
    <div className="lnd wrap">
      <section className="lnd__hero">
        <div>
          <h1 className="h1">Fewer leaks.<br />Better sex.<br /><em>More confidence.</em></h1>
          <p>It starts with your pelvic floor. Train it 5 to 10 minutes a day, and stay strong as you grow older.</p>
          <StoreButtons />
        </div>
        <Cat pose="cheer" width={400} priority />
      </section>

      <section className="lnd__about" aria-label="What your pelvic floor does">
        {ABOUT.map((x) => (
          <div key={x.title}><Cat pose={x.cat} width={118} /><h2>{x.title}</h2><p>{x.line}</p></div>
        ))}
      </section>

      <section className="lnd__sec" aria-labelledby="how">
        <h2 id="how" className="h2">The pelvic floor class for <em>women</em>.</h2>
        <ol className="lnd__how">
          {HOW.map((s) => (
            <li key={s.img}>
              <h3>{s.title}</h3>
              <span className="lnd__scr">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/media/app/${s.img}.webp`} alt={s.alt} width={640} height={1316} loading="lazy" />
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
          <ul className="lnd__soon">
            {programs.filter((x) => x.status === 'soon').map((x) => (
              <li key={x.name}><b>{x.name}</b><span>{x.line}</span><i>Soon</i></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lnd__sec lnd__doc">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dana.bioPhoto} alt={dana.name} width={190} height={190} loading="lazy" />
        <div>
          <h2 className="h2">Created with a <em>urogynecologist</em>.</h2>
          <p><a href="/dana-kivlin">Meet {dana.name}</a>, board certified in urology and fellowship trained in urogynecology.</p>
        </div>
      </section>

      <section className="lnd__sec lnd__free" aria-labelledby="letters">
        <div>
          <h2 id="letters" className="h2">Join <em>1,000+ women</em>.</h2>
          <p>Get the free letters: 1 idea and 1 exercise, every Wednesday and Sunday.</p>
          <NewsletterForm source="/#letters" tag="home" fine="Unsubscribe in 1 click." />
        </div>
        <div>
          {letters.map((l) => <a key={l.href} href={l.href}><Cat pose={l.cat} width={84} /><b>{l.title}</b></a>)}
          <a className="link" href="/letters">All letters →</a>
        </div>
      </section>

      <section className="lnd__app" id="get">
        <div>
          <h2 className="h2">Get the app.<br /><em>Get confident.</em></h2>
          <StoreButtons />
        </div>
        <div className="lnd__qr">
          <span role="img" aria-label={`QR code: scan it to open ${site.magicHost} on your phone`} dangerouslySetInnerHTML={{ __html: qr }} />
          <b>Scan with your phone</b>
        </div>
        <Cat pose="selfie" width={250} />
      </section>
      <JsonLd data={graph({ ...appNoPrice, description: DESCRIPTION })} />
    </div>
  );
}
