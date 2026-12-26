// The end of every Kegel exercises page and of the hub: the app (founder, 2026-12-26), with the 2 store buttons. Same card
// as the letters' (appcard). Each click sends `store_click` to PostHog with the store, the page and the place "kegel".
import { Cat, type Pose } from '@/components/Cat';
import { Em } from '@/components/Resource';
import { StoreButtons } from '@/components/StoreButtons';
import s from './kegel.module.css';

export function AppCard({ title, pose = 'selfie' }: { title: string; pose?: Pose }) {
  return (
    <section className="sec sec--tight" aria-labelledby="kegel-app">
      <div className="wrap">
        <div className="appcard" data-rise data-place="kegel">
          <div className="appcard__copy">
            <span className="eyebrow">Get the app</span>
            <h2 id="kegel-app" className="h2"><Em text={title} /></h2>
            <p className="appcard__line">Open the app. Today&rsquo;s class guides you, rep by rep.</p>
            <div className={s.stores}><StoreButtons /></div>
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
