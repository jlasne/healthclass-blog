import { Cat, type Pose } from './Cat';
import { Stores } from './Stores';
import { appLive, dana, lettersCta } from '@/lib/site';

// The card at the end of each letter and resource page. Before launch the site has no app call to action
// (founder, November 30, 2026): the card offers Class Notes, the free letters, with "Get the free letters" to /letters.
// Once a store listing is set in lib/site.ts, the letters' card goes back to the app (the store buttons, the phone).
// `from` tags the button with the page it came from (utm_campaign), so the analytics show which page brings readers
export function LettersCta({ id, title, pose = 'write', from }: { id: string; title: React.ReactNode; pose?: Pose; from?: string }) {
  const href = from ? `${lettersCta.href}?utm_source=healthclass&utm_medium=cta&utm_campaign=${encodeURIComponent(from)}` : lettersCta.href;
  return (
    <section className="sec sec--tight" aria-labelledby={id}>
      <div className="wrap">
        <div className="appcard" data-rise>
          <div className="appcard__copy">
            <span className="eyebrow">Class Notes</span>
            <h2 id={id} className="h2">{title}</h2>
            <p className="appcard__line">Free letters from {dana.name}, every Wednesday and Sunday.</p>
            <ul className="appcard__facts" aria-label="What each letter gives you">
              <li>1 idea</li>
              <li>1 exercise</li>
              <li>1 reader question</li>
            </ul>
            <a className="btn" href={href}>{lettersCta.label}</a>
          </div>
          <div className="appcard__cat" aria-hidden="true"><Cat pose={pose} width={230} /></div>
        </div>
      </div>
    </section>
  );
}

export function AppBand() {
  if (!appLive) return <LettersCta id="app-band" title={<>Laugh, run and jump <em>again</em>.</>} pose="write" />;
  return (
    <section className="sec sec--tight" aria-labelledby="app-band">
      <div className="wrap">
        <div className="appcard" data-rise>
          <div className="appcard__copy">
            <span className="eyebrow">The app</span>
            <h2 id="app-band" className="h2">Laugh, run and jump <em>again</em>.</h2>
            <ul className="appcard__facts" aria-label="What women come for">
              <li>Laugh without worrying</li>
              <li>Get back to sport</li>
              <li>Feel in control</li>
            </ul>
            <Stores />
          </div>
          <div className="appcard__phone" aria-hidden="true"><Phone /></div>
        </div>
      </div>
    </section>
  );
}

export function Phone() {
  return (
    <div className="phone" data-rise aria-label="The app's Today screen: day 3 of Pelvic Floor 101" role="img">
      <div className="phone__screen">
        <span className="phone__k">Pelvic Floor 101 · Week 1</span>
        <span className="phone__t">Find it, feel it, let it go</span>
        <div className="phone__day"><Cat pose="lift" width={132} /></div>
        <div className="phone__days" aria-hidden="true">
          <i className="is-done">M</i><i className="is-done">T</i><i className="is-today">W</i><i>T</i><i>F</i><i>S</i><i>S</i>
        </div>
        <div className="phone__card">
          <b>Day 3 · 6 minutes</b>
          <span>Lift 2 s, let go 6 s. 6 reps, twice.</span>
          <div className="phone__btn">Start today&rsquo;s class</div>
        </div>
      </div>
    </div>
  );
}
