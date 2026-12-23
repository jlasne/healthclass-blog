import QRCode from 'qrcode';
import { Cat, type Pose } from '@/components/Cat';
import { AppShow, HeroPhone } from '@/components/AppShow';
import { StoreButtons } from '@/components/StoreButtons';
import { NewsletterForm } from '@/components/NewsletterForm';
import { JsonLd } from '@/components/JsonLd';
import { app, graph, meta } from '@/lib/seo';
import { dana, magicLink, programs, site } from '@/lib/site';
import { getArticles } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';

// The home page (founder, 2026-12-23: the app is out, so the home page no longer sends to /letters). What a pelvic floor
// is about first (leaks, sex, confidence, growing older), then the real app in motion, the classes week by week, 1 line on the ones to
// come, Dr. Kivlin, the free letters, and the app with its QR code. 1 plain background, no price, "created with a
// urogynecologist" (his words; her credentials are on /dana-kivlin). Outcomes in
// the text, never the how; better sex is in the 4 points, out of the big title (founder, 2026-12-23); on a phone, titles only. The exercise drawings of the site are the old
// style: show the app's own screens here.
const DESCRIPTION = 'Fewer leaks, better sex, more confidence: the pelvic floor class for women, 5 to 10 minutes a day. Created with a urogynecologist.';
export const metadata = {
  ...meta({ title: `${site.appName}: the pelvic floor class for women`, description: DESCRIPTION, path: '/' }),
  title: { absolute: `${site.appName} · The pelvic floor class for women` },
};

// what a pelvic floor is about: 4 outcomes
const ABOUT: { cat: Pose; title: string; line: string }[] = [
  { cat: 'laugh', title: 'Fewer leaks', line: 'Laugh, sneeze and jump freely.' },
  { cat: 'heart', title: 'Better sex', line: 'The same muscles, in bed.' },
  { cat: 'hello', title: 'More confidence', line: 'Wear the white jeans.' },
  { cat: 'stretch', title: 'Stronger with age', line: 'Stay active at 50, 60 and 70.' },
];
// clips of the real app (public/media/app), filmed on 2026-12-23, build 40. 600x1300, the top 90 px free for the clock and camera drawn by AppShow
const CLIPS = [
  { clip: 'learn', title: 'Know why you leak', alt: 'The app: the lesson "Why a laugh can cause a leak", with moving drawings' },
  { clip: 'train', title: 'Feel it get stronger', alt: 'The app: a guided bridge, with a woman who lifts her hips and a count' },
  { clip: 'plan', title: 'Watch your progress', alt: 'The app: the Bladder leaks class, 23 of 42 sessions done' },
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
  // 1 block for the 3 ways in: the QR code for a computer, the 2 stores beside it. A phone shows the 2 stores only.
  const get = (
    <div className="lnd__get">
      <span className="lnd__qr" role="img" aria-label={`QR code: scan it to open ${site.magicHost} on your phone`} dangerouslySetInnerHTML={{ __html: qr }} />
      <StoreButtons />
    </div>
  );
  return (
    <div className="lnd wrap">
      <section className="lnd__hero" data-place="hero">
        <div>
          <h1 className="h1">Fewer leaks.<br />Stronger body.<br /><em>More confidence.</em></h1>
          <p>Laugh, run, jump and make love without a second thought. At 35 and at 75.</p>
          {get}
        </div>
        <HeroPhone clip="hero" alt="The app: today's lesson, then a guided squat with a count" />
      </section>

      <section className="lnd__about" aria-label="What your pelvic floor does">
        {ABOUT.map((x) => (
          <div key={x.title}><Cat pose={x.cat} width={64} /><div><h2>{x.title}</h2><p>{x.line}</p></div></div>
        ))}
      </section>

      <section className="lnd__sec" aria-labelledby="how">
        <h2 id="how" className="h2">The pelvic floor class for <em>women</em>.</h2>
        <AppShow clips={CLIPS} />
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
                  <li key={w.title}><b>{n + 1}</b><h3>{w.title}</h3></li>
                ))}
              </ol>
            </details>
          ))}
          <p className="lnd__soon">We&rsquo;re working on {programs.filter((x) => x.status === 'soon').map((x) => x.name.toLowerCase()).join(', ')} and casual exercises.</p>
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
          <p>Feel better in your body, 1 free letter at a time.</p>
          <NewsletterForm source="/#letters" tag="home" fine="Unsubscribe in 1 click." />
        </div>
        <div>
          {letters.map((l) => <a key={l.href} href={l.href}><Cat pose={l.cat} width={48} /><b>{l.title}</b></a>)}
          <a className="link" href="/letters">All letters →</a>
        </div>
      </section>

      <section className="lnd__app" id="get" data-place="end">
        <div>
          <h2 className="h2">Get the app.<br /><em>Get confident as&nbsp;a&nbsp;woman.</em></h2>
          {get}
        </div>
        <Cat pose="selfie" width={250} />
      </section>
      <JsonLd data={graph({ ...appNoPrice, description: DESCRIPTION })} />
    </div>
  );
}
