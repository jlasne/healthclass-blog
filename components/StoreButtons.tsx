// The 2 store buttons with the live store pages (site.linkStores). They do not follow the app switch (appLive), which
// stays off (founder, 2026-12-23). Each click sends `store_click` to PostHog with the store and the page ([data-store]).
import { Icon } from './Icon';
import { site } from '@/lib/site';

export function StoreButtons() {
  return (
    <div className="stores">
      <a className="store" href={site.linkStores.appStore} rel="noopener" data-store="app_store"><Icon name="apple" /><span><b>App Store</b></span></a>
      <a className="store" href={site.linkStores.playStore} rel="noopener" data-store="google_play"><Icon name="play" /><span><b>Google Play</b></span></a>
    </div>
  );
}
