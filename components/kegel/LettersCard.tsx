// The end of every Kegel exercises page before launch: the free letters, with the site's one call to action, "Get the
// free letters", to /letters (the signup form). Once a store is live (appLive), the pages show AppCta instead. The same card as the letters' (appcard),
// with the cat in place of the phone. (The site track adds a shared LettersCta in components/AppBand.tsx: once both
// are on main, this card can become that one.)
import { Cat, type Pose } from '@/components/Cat';
import { Em } from '@/components/Resource';
import s from './kegel.module.css';

export function LettersCard({ title, pose = 'write' }: { title: string; pose?: Pose }) {
  return (
    <section className="sec sec--tight" aria-labelledby="letters-cta">
      <div className="wrap">
        <div className="appcard" data-rise>
          <div className="appcard__copy">
            <span className="eyebrow">Class Notes</span>
            <h2 id="letters-cta" className="h2"><Em text={title} /></h2>
            <p className="appcard__line">Free letters from Dr. Hapee Bladder, every Wednesday and Sunday.</p>
            <ul className="appcard__facts" aria-label="What each letter gives you">
              <li>1 idea</li>
              <li>1 exercise</li>
              <li>1 reader question</li>
            </ul>
            <a className="btn" href="/letters">Get the free letters</a>
          </div>
          <div className={s.ctaCat} aria-hidden="true"><Cat pose={pose} width={230} /></div>
        </div>
      </div>
    </section>
  );
}

// the credit line, at the bottom of each page and of the hub
export function NafcCredit() {
  return (
    <p className={s.credit}>
      More pelvic floor exercises from experts: <a href="https://nafc.org/downloadable-pelvic-floor-exercises/" rel="noopener" target="_blank">the National Association For Continence (NAFC)</a>
    </p>
  );
}
