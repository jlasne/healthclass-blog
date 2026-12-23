import QRCode from 'qrcode';
import { Cat, type Pose } from '@/components/Cat';
import { StoreButtons } from '@/components/StoreButtons';
import { NewsletterForm } from '@/components/NewsletterForm';
import { JsonLd } from '@/components/JsonLd';
import { app, graph, meta } from '@/lib/seo';
import { dana, magicLink, site } from '@/lib/site';
import { getArticles } from '@/lib/articles';
import { sentIssues } from '@/lib/newsletter';
import { getResource } from '@/lib/resources';

// The home page (founder, 2026-12-23: the app is out, so the home page no longer sends to /letters). One goal: the app.
// The title and the 2 store buttons, the 3 wins, the class in 3 real app screens, Dr. Kivlin, the price, then the free
// letters for the woman who is not ready, and 6 things to read or try. Flat color fields, no outlines, no small labels.
export const metadata = {
  ...meta({
    title: `${site.appName}: the pelvic floor class by a urologist`,
    description: `The pelvic floor class for women, by a urologist. Laugh without worrying, get back to sport, feel in control.`,
    path: '/',
  }),
  title: { absolute: `${site.appName} · The pelvic floor class by a urologist` },
};

// the 3 things women come for (the current wording), each with its cat and its color
const WINS: { text: string; cat: Pose; tone: string }[] = [
  { text: 'Laugh without worrying', cat: 'laugh', tone: 'plum' },
  { text: 'Get back to sport', cat: 'stretch', tone: 'sky' },
  { text: 'Feel in control', cat: 'cheer', tone: 'rose' },
];

// real screens of the app (public/media/app, captured from jlasne/healthclass on 2026-12-23)
const STEPS = [
  { img: 'programs', title: 'Pick bladder leaks or the basics', alt: 'The app: 2 classes, Bladder leaks and Pelvic Floor 101', tone: 'sky' },
  { img: 'player', title: 'Train 5 to 10 minutes a day', alt: 'The app: a guided exercise with the cue "Breathe out and lift"', tone: 'rose' },
  { img: 'plan', title: 'See your 6 weeks fill up', alt: 'The app: the Bladder leaks class, 23 of 42 sessions done', tone: 'plum' },
];

function Screen({ img, alt, first = false }: { img: string; alt: string; first?: boolean }) {
  return (
    <span className="hscreen">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/media/app/${img}.webp`} alt={alt} width={640} height={1316} loading={first ? 'eager' : 'lazy'} fetchPriority={first ? 'high' : undefined} />
    </span>
  );
}

// built at each deploy and once a day (the daily rebuild, worker.ts): a letter dated today appears that morning
export const revalidate = false;

// the 3 newest letters (articles and Class Notes issues together) and 3 free tools: every new letter gets a link here
const TOOLS = ['leak-type-quiz', 'kegel-timer', 'fiber-calculator'];

export default async function Home() {
  const read = [
    ...getArticles().map((a) => ({ href: `/letters/${a.slug}`, title: a.title, tone: a.tone, cat: a.cat, date: a.date })),
    ...sentIssues().map((i) => ({ href: `/letters/${i.slug}`, title: i.subject, tone: i.tone, cat: i.cat, date: i.date })),
  ].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  const tools = TOOLS.map((t) => getResource('tools', t)).filter((r): r is NonNullable<typeof r> => Boolean(r))
    .map((r) => ({ href: r.path, title: r.title, tone: r.tone, cat: r.cat }));
  // the QR goes through the magic link's /qr code, so its scans count apart from the other channels
  const qr = await QRCode.toString(magicLink('qr'), { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#4A2433', light: '#0000' } });
  return (
    <div className="land">
      <section className="wrap hhero" id="get">
        <div className="hhero__copy">
          <h1 className="h1">The pelvic floor class for <em>women</em>.</h1>
          <StoreButtons />
          <div className="hqr" aria-label={`QR code: scan to open ${site.magicHost} on your phone`} role="img">
            <span dangerouslySetInnerHTML={{ __html: qr }} />
            <b>Scan with your phone</b>
          </div>
        </div>
        <div className="hhero__art">
          <Screen img="today" alt="The app: today's lesson, Why a laugh can cause a leak, 3 minutes" first />
          <Cat pose="selfie" width={230} className="hhero__cat" priority />
        </div>
      </section>

      <section className="wrap hwins" aria-label="What women come for">
        {WINS.map((w) => (
          <div key={w.text} className={`hwin hfield--${w.tone}`}>
            <h2>{w.text}</h2>
            <Cat pose={w.cat} width={200} />
          </div>
        ))}
      </section>

      <section className="wrap hsec" aria-labelledby="how">
        <h2 id="how" className="h2">Your class, in <em>6 weeks</em>.</h2>
        <div className="hsteps">
          {STEPS.map((s) => (
            <div key={s.img} className={`hstep hfield--${s.tone}`}>
              <h3>{s.title}</h3>
              <Screen img={s.img} alt={s.alt} />
            </div>
          ))}
        </div>
      </section>

      <section className="wrap hsec">
        <div className="hdoc">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dana.bioPhoto} alt={dana.name} loading="lazy" />
          <div>
            <h2 className="h2">Created by a <em>urologist</em>.</h2>
            <p>{dana.name} is board certified in urology and works at {dana.practice} in {dana.practiceCity}.</p>
            <a className="link" href="/dana-kivlin">Meet {dana.name} →</a>
          </div>
        </div>
      </section>

      <section className="wrap hsec">
        <div className="hprice">
          <div>
            <h2 className="h2">Week 1 is open to <em>everyone</em>.</h2>
            <p>Then {site.price.monthly} a month or {site.price.annual} a year.</p>
            <StoreButtons />
          </div>
          <Cat pose="gift" width={260} />
        </div>
      </section>

      <section className="wrap hsec" aria-labelledby="letters">
        <div className="hletters">
          <div>
            <h2 id="letters" className="h2">Start with the <em>free letters</em>.</h2>
            <p>1 idea and 1 exercise, every Wednesday and Sunday.</p>
            <NewsletterForm source="/#letters" tag="home" fine="Unsubscribe in 1 click." />
          </div>
          <Cat pose="write" width={230} />
        </div>
      </section>

      <section className="wrap hsec" aria-labelledby="read">
        <div className="hsec__hd"><h2 id="read" className="h2">Read and try, <em>free</em></h2><a className="link" href="/letters">All letters →</a><a className="link" href="/resources">All resources →</a></div>
        <div className="related">
          {[...read, ...tools].map((l) => (
            <a key={l.href} className={`card tone--${l.tone}`} href={l.href}>
              <span className="card__art" aria-hidden="true"><Cat pose={l.cat} width={118} /></span>
              <b>{l.title}</b>
            </a>
          ))}
        </div>
      </section>
      <JsonLd data={graph(app)} />
    </div>
  );
}
