import { magicLink, site } from '@/lib/site';

// Which store is hers (browser only): null on a computer. healthclass.app/web sends an iPhone to the App Store and an
// Android phone to Google Play; an iPad goes straight to the App Store page.
export function myStore(): { store: 'app_store' | 'google_play'; href: string } | null {
  const ua = navigator.userAgent, iphone = /iPhone|iPod/i.test(ua);
  const ios = iphone || /iPad/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  if (ios) return { store: 'app_store', href: iphone ? magicLink('web') : site.linkStores.appStore };
  if (/Android/i.test(ua)) return { store: 'google_play', href: magicLink('web') };
  return null;
}
