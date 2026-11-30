import { Cat } from '@/components/Cat';
import { HandBar } from '@/components/HandBar';
import { Stores } from '@/components/Stores';
import { JsonLd } from '@/components/JsonLd';
import { app, graph, meta } from '@/lib/seo';
import { appLive, dana, lettersCta, site } from '@/lib/site';
import { homeTools, latestLetters, leakStat } from '@/lib/home';
import s from './home.module.css';

// One page, one goal. The outcome she wants, the mission and who teaches it, one button. Then one sourced number,
// then quiet lists of the newest letters and free tools: every new page gets a link from the home page.
export const metadata = {
  ...meta({
    title: `${site.appName}: the pelvic floor class by a urologist`,
    description: `The pelvic floor class for women, by a urologist. Laugh without worrying, get back to sport, feel in control.`,
    path: '/',
  }),
  title: { absolute: `${site.appName} · The pelvic floor class by a urologist` },
};

// the newest letters change: the page refreshes every hour
export const revalidate = 3600;

export default function Home() {
  const letters = latestLetters(5);
  const tools = homeTools();
  return (
    <div className={s.paper}>
      <div className={s.page}>
        {/* id="get": other pages link to /#get */}
        <section className={s.hero} id="get" aria-labelledby="home-title">
          <h1 id="home-title" className={s.title}>
            Laugh, jump and sneeze without <em>worrying</em>.
          </h1>
          <div className={s.mark}>
            <HandBar width={156} seed={5} draw className={s.bar} />
            <Cat pose="laugh" width={96} className={s.cat} priority />
          </div>
          <p className={s.mission}>Health Class teaches every woman what she should know about her pelvic floor.</p>
          <p className={s.by}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.face} src={dana.avatar} alt="" width={44} height={44} />
            <span>
              By <a href="/dana-kivlin">{dana.name}</a>, urologist and urogynecologist, certified in menopause medicine.
            </span>
          </p>
          {appLive ? (
            <div className={s.cta}><Stores /></div>
          ) : (
            <div className={s.cta}>
              <a className={s.btn} href={lettersCta.href}>{lettersCta.label}</a>
              <p className={s.note}>Free. {site.newsletter.cadence}. A 3-minute read.</p>
            </div>
          )}
        </section>

        <section className={s.proof} aria-label="Why it matters">
          <p className={s.stat}>
            <span className={s.big}>{leakStat.big}</span> {leakStat.line}
          </p>
          <p className={s.src}>
            Source: <a href={leakStat.url} rel="noopener">{leakStat.source}</a>, {leakStat.sourceNote}.{' '}
            <a className={s.read} href={leakStat.letter}>Read the letter</a>.
          </p>
        </section>

        <section className={s.list} aria-labelledby="home-letters">
          <div className={s.hd}>
            <h2 id="home-letters" className={s.h2}>Newest letters</h2>
            <a className={s.all} href="/letters">All letters</a>
          </div>
          <ul className={s.rows}>
            {letters.map((l) => (
              <li key={l.href}>
                <a href={l.href}>
                  <span className={s.rowTitle}>{l.title}</span>
                  <span className={s.rowMeta}>{l.meta}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {tools.length > 0 && (
          <section className={s.list} aria-labelledby="home-tools">
            <div className={s.hd}>
              <h2 id="home-tools" className={s.h2}>Free tools</h2>
              <a className={s.all} href="/resources/tools">All tools</a>
            </div>
            <ul className={s.rows}>
              {tools.map((t) => (
                <li key={t.href}>
                  <a href={t.href}>
                    <span className={s.rowTitle}>{t.title}</span>
                    <span className={s.rowMeta}>{t.meta}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className={s.more}>
              Classes, comparisons and more: <a href="/resources">all resources</a>
            </p>
          </section>
        )}
      </div>
      <JsonLd data={graph(app)} />
    </div>
  );
}
