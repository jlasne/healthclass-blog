'use client';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { openWaitlist } from './Waitlist';
import { magicLink, site } from '@/lib/site';

// The two store buttons. Until a listing is live, its button opens the waitlist (components/Waitlist.tsx, mounted
// once in the layout): the free letter (MailCheap), which sends the launch-day email.
// On a phone, the badge for that phone's own store goes through the magic link (healthclass.app/web), so the tap is
// counted as "website" and the store gets the source. A computer, or the other store's badge, links to the store.
export function Stores() {
  const [phone, setPhone] = useState<'ios' | 'android' | ''>('');
  useEffect(() => {
    const ua = navigator.userAgent;
    setPhone(/iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : '');
  }, []);
  const appStore = phone === 'ios' ? magicLink('web') : site.appStoreUrl;
  const play = phone === 'android' ? magicLink('web') : site.playStoreUrl;
  return (
    <div className="stores">
      {site.appStoreUrl ? (
        <a className="store" href={appStore} rel="noopener"><Icon name="apple" /><span><small>Download on the</small><b>App Store</b></span></a>
      ) : (
        <button type="button" className="store" onClick={openWaitlist} aria-haspopup="dialog"><Icon name="apple" /><span><small>Download on the</small><b>App Store</b></span></button>
      )}
      {site.playStoreUrl ? (
        <a className="store" href={play} rel="noopener"><Icon name="play" /><span><small>Get it on</small><b>Google Play</b></span></a>
      ) : (
        <button type="button" className="store" onClick={openWaitlist} aria-haspopup="dialog"><Icon name="play" /><span><small>Get it on</small><b>Google Play</b></span></button>
      )}
    </div>
  );
}
