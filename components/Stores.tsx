import { Icon } from './Icon';
import { site } from '@/lib/site';

// The two store buttons, shown only once a listing is live (lib/site.ts). A store without a listing shows no button.
// Before launch the site has no app call to action: pages show "Get the free letters" instead.
export function Stores() {
  if (!site.appStoreUrl && !site.playStoreUrl) return null;
  return (
    <div className="stores">
      {site.appStoreUrl && <a className="store" href={site.appStoreUrl} rel="noopener"><Icon name="apple" /><span><small>Download on the</small><b>App Store</b></span></a>}
      {site.playStoreUrl && <a className="store" href={site.playStoreUrl} rel="noopener"><Icon name="play" /><span><small>Get it on</small><b>Google Play</b></span></a>}
    </div>
  );
}
