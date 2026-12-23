'use client';
// The one button of the home page. A computer: the QR code, with the 2 stores as text links. A phone: 1 button that opens
// her own store (healthclass.app/web sends an iPhone to the App Store, an Android phone to Google Play).
import { useEffect, useRef } from 'react';
import { myStore } from '@/lib/my-store';
import { magicLink, site } from '@/lib/site';

export function GetTheApp({ qr }: { qr: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, a = el.querySelector<HTMLAnchorElement>('.lnd__btn')!, mine = myStore();
    if (mine) { a.dataset.store = mine.store; a.href = mine.href; }
    else el.dataset.computer = '';   // a narrow window on a computer keeps the QR code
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
