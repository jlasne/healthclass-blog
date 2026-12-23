// The small app block (founder, 2026-12-23): the app is out on the App Store and Google Play since 2026-12-16, but the
// site's app switch (appStoreUrl, appStoreId, playStoreUrl, appLive) stays off. This block uses the 2 live store pages
// saved in site.linkStores, on the pages whose front matter sets `appBlock: true` (the comparisons and the urologist
// program page). The letters form stays under it. Each click sends `store_click` to PostHog with the store and the page.
import { Cat } from './Cat';
import { Icon } from './Icon';
import { site } from '@/lib/site';

export function StoreBlock() {
  return (
    <aside className="storeblock" aria-labelledby="store-block">
      <div className="storeblock__copy">
        <p id="store-block" className="storeblock__title">Take the class on your phone.</p>
        <div className="stores">
          <a className="store" href={site.linkStores.appStore} rel="noopener" data-store="app_store"><Icon name="apple" /><span><b>App Store</b></span></a>
          <a className="store" href={site.linkStores.playStore} rel="noopener" data-store="google_play"><Icon name="play" /><span><b>Google Play</b></span></a>
        </div>
      </div>
      <div className="storeblock__cat" aria-hidden="true"><Cat pose="selfie" width={230} /></div>
    </aside>
  );
}
