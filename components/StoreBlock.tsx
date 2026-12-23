// The small app block (founder, 2026-12-23): the app is out on the App Store and Google Play since 2026-12-16, but the
// site's app switch (appStoreUrl, appStoreId, playStoreUrl, appLive) stays off. This block uses the 2 live store pages
// saved in site.linkStores, on the pages whose front matter sets `appBlock: true` (the comparisons and the urologist
// program page). The letters form stays under it. Each click sends `store_click` to PostHog with the store and the page.
import { Icon } from './Icon';
import { appFacts } from '@/lib/app-facts';
import { site } from '@/lib/site';

export function StoreBlock() {
  return (
    <aside className="storeblock" aria-labelledby="store-block">
      <div className="storeblock__copy">
        <span className="eyebrow">The app</span>
        <p id="store-block" className="storeblock__title">Health Class is on the App Store and Google Play.</p>
        <p className="storeblock__line">{appFacts.classes}, by {appFacts.maker}. {appFacts.price}.</p>
      </div>
      <div className="stores">
        <a className="store" href={site.linkStores.appStore} rel="noopener" data-store="app_store"><Icon name="apple" /><span><small>Download on the</small><b>App Store</b></span></a>
        <a className="store" href={site.linkStores.playStore} rel="noopener" data-store="google_play"><Icon name="play" /><span><small>Get it on</small><b>Google Play</b></span></a>
      </div>
    </aside>
  );
}
