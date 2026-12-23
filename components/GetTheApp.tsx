'use client';
// The one button of the home page. A computer: the QR code, with the 2 stores as text links. A phone: 1 button that opens
// her own store (healthclass.app/web sends an iPhone to the App Store, an Android phone to Google Play). It also tells the
// header when the hero has left the screen (data-top), so the page shows 1 "Get the app" at a time.
import { useEffect, useRef } from 'react';
import { magicLink, site } from '@/lib/site';

export function GetTheApp({ qr }: { qr: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, a = el.querySelector<HTMLAnchorElement>('.lnd__btn')!, ua = navigator.userAgent;
    const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    if (ios) { a.dataset.store = 'app_store'; if (!/iPhone|iPod/i.test(ua)) a.href = site.linkStores.appStore; }
    else if (/Android/i.test(ua)) a.dataset.store = 'google_play';
    else el.dataset.computer = '';   // a narrow window on a computer keeps the QR code
    const hero = el.closest<HTMLElement>('.lnd__hero');
    if (!hero) return;
    const eye = new IntersectionObserver(([e]) => hero.toggleAttribute('data-top', e.isIntersecting));
    eye.observe(el);
    return () => eye.disconnect();
  }, []);
  return (
    <div ref={box} className="lnd__get">
      <a className="lnd__btn" href={magicLink('web')} rel="noopener">Get the app</a>
      <div className="lnd__scan">
        <span className="lnd__qr" role="img" aria-label={`QR code: scan it to open ${site.magicHost} on your phone`} dangerouslySetInnerHTML={{ __html: qr }} />
        <div>
          <b>Get the app</b>
          <small>Scan with your phone</small>
          <a href={site.linkStores.appStore} rel="noopener" data-store="app_store">App Store</a>
          <a href={site.linkStores.playStore} rel="noopener" data-store="google_play">Google Play</a>
        </div>
      </div>
    </div>
  );
}
