'use client';
import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { appLive as live, lettersCta, magicLink, site } from '@/lib/site';

// No app call to action until the app is out (founder, November 30, 2026). The one call to action on the site is
// "Get the free letters", to /letters (the signup form). When appStoreUrl or playStoreUrl is set in lib/site.ts,
// GetApp goes back to "Get the app": the store for this phone through the magic link (healthclass.app/web, counted as
// "website"). A computer gets the home page.
export function GetApp({ className = 'btn', label = 'Get the app', icon = false }: { className?: string; label?: string; icon?: boolean }) {
  const [href, setHref] = useState('/#get');
  useEffect(() => {
    if (!live) return;
    const ua = navigator.userAgent;
    if ((/iPhone|iPad|iPod/i.test(ua) && site.appStoreUrl) || (/Android/i.test(ua) && site.playStoreUrl)) setHref(magicLink('web'));
  }, []);
  if (!live) return <a className={className} href={lettersCta.href}>{lettersCta.label}</a>;
  return <a className={className} href={href} rel="noopener">{icon && <Icon name="phone" />}{label}</a>;
}
