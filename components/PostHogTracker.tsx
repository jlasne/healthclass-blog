'use client';
// Website analytics (PostHog, organization "healthclassblog", EU cloud), on the main pages only (founder, 2026-12-14):
// every top-level page, automatically for new ones too. No subpage sends anything: Search Console and Vercel Web
// Analytics already cover them.
// Privacy: no cookies and no local storage (memory only), no session replay, no autocapture, no form text, no IP kept
// (set in the PostHog project), no person profiles. See /privacy#website.
// Events: $pageview (with the campaign labels of the link, e.g. utm_campaign=tool-kegel-timer), $pageleave,
// tool_used (first click in a free tool, per page view), cta_click (a click on the "Get the free letters" button,
// with the page it came from), letters_signup (MailCheap's form reports a signup: { type: 'mailcheap:joined' }).
// store_click (founder, 2026-12-23): a click on an App Store or Google Play button ([data-store]), with the store, the
// page and the place ([data-place]: hero or end on the home page, header, footer, block in the app block, answer under a comparison's short answer). On a main page it carries the
// same random id as the page view, so PostHog can tell how many visits end on a store. It is the only event sent from
// a page under a main page: no page view there. cta_click with cta 'get_app' is "Get the app" in the top bar or the
// footer on a computer (it goes to the QR code); on a phone the same link opens her store and sends store_click.
// qr_scan comes from proxy.ts: a scan of the QR code of the home page.
// $exception (founder, 2026-12-27): the site's own code broke, on any page (components/site-errors.ts).
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import type { PostHog } from 'posthog-js';
import { lettersCta } from '@/lib/site';
import { scrubErrors, watchErrors } from '@/components/site-errors';

const KEY = 'phc_wdCrnPX4bPB5W4UL6Mb9Swc9f8ju4FAexMo6N5sarv5U';
const HOST = 'https://eu.i.posthog.com';

// the main pages, the only ones tracked: every top-level page (/letters, /resources, /faq, /dana-kivlin, and any new
// one added later), never a subpage (/letters/..., /resources/...). Legal, hidden and team pages stay out.
const SKIP = new Set(['privacy', 'terms', 'live', 'roadmap', 'brand', 'proposals', 'api']);
const isTop = (path: string) => {
  if (path === '/') return true;   // the home page
  const m = /^\/([^/]+)\/?$/.exec(path);
  return Boolean(m && !SKIP.has(m[1]));
};
export const isTracked = isTop;

let ph: PostHog | null = null;
let loading: Promise<PostHog> | null = null;
function load() {
  if (ph) return Promise.resolve(ph);
  loading ??= import('posthog-js').then(({ default: posthog }) => {
    posthog.init(KEY, {
      api_host: HOST,
      persistence: 'memory',
      person_profiles: 'never',
      autocapture: false,
      capture_pageview: false,
      capture_pageleave: isTop(window.location.pathname),
      disable_session_recording: true,
      disable_surveys: true,
      mask_all_text: true,
      mask_all_element_attributes: true,
      advanced_disable_flags: true,
      capture_exceptions: false,   // our own listener does it, with its filters
      before_send: scrubErrors,
    });
    ph = posthog;
    return posthog;
  });
  return loading;
}

if (typeof window !== 'undefined' && process.env.HC_LIVE) watchErrors(load);

// the page leaves for the store at once, before posthog-js could load: this one event goes out as a plain beacon.
// Anonymous like the rest: the random id of this visit (memory only, gone when she leaves), or a new one, no profile.
function storeClick(store: string, place: string, path: string) {
  const body = JSON.stringify({
    api_key: KEY,
    event: 'store_click',
    distinct_id: ph?.get_distinct_id() ?? crypto.randomUUID(),
    properties: {
      store, place, path,
      $current_url: window.location.origin + path, $host: window.location.host, $pathname: path,
      ...(ph ? { $session_id: ph.get_session_id() } : {}),
      $process_person_profile: false, $lib: 'web-beacon',
    },
  });
  navigator.sendBeacon(`${HOST}/i/v0/e/`, new Blob([body], { type: 'text/plain' }));
}

export function PostHogTracker() {
  const path = usePathname() || '/';
  useEffect(() => {
    // the app block's store buttons: counted on every page, with the store and the page (nothing else on subpages)
    const onStore = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[data-store]') as HTMLAnchorElement | null;
      if (a) storeClick(a.dataset.store ?? '', (a.closest('[data-place]') as HTMLElement | null)?.dataset.place ?? 'page', path);
    };
    document.addEventListener('click', onStore);
    if (!isTracked(path)) return () => document.removeEventListener('click', onStore);
    let used = false;
    const onClick = (e: MouseEvent) => {
      const cta = (e.target as HTMLElement | null)?.closest?.(`a[href="${lettersCta.href}"]`) as HTMLAnchorElement | null;
      if (cta) load().then((p) => p.capture('cta_click', { cta: 'letters', place: cta.closest('header') ? 'header' : 'page', path }, { send_instantly: true, transport: 'sendBeacon' }));
      const app = (e.target as HTMLElement | null)?.closest?.('a[data-app]:not([data-store])') as HTMLElement | null | undefined;
      if (app) load().then((p) => p.capture('cta_click', { cta: 'get_app', place: app.dataset.place, path }));
      const box = (e.target as HTMLElement | null)?.closest?.('[data-tool]') as HTMLElement | null;
      if (!box || used) return;
      used = true;
      load().then((p) => p.capture('tool_used', { tool: box.dataset.tool, path }));
    };
    // MailCheap's signup frame: count a signup when it says so (it also sends height messages, ignored here)
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://mailcheap.ai') return;
      const t = String((e.data as { type?: string } | null)?.type ?? '');
      if (/joined|subscrib|signup|success/i.test(t)) load().then((p) => p.capture('letters_signup', { path }));
    };
    load().then((p) => p.capture('$pageview', { $current_url: window.location.href }));
    document.addEventListener('click', onClick);
    window.addEventListener('message', onMessage);
    return () => {
      document.removeEventListener('click', onStore);
      document.removeEventListener('click', onClick);
      window.removeEventListener('message', onMessage);
    };
  }, [path]);
  return null;
}
