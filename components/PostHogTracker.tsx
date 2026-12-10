'use client';
// Website analytics (PostHog, organization "healthclassblog", EU cloud), on the main pages only (founder, 2026-12-10):
// /letters, the Resources hubs, the free tools, the Kegel exercises, Dr. Kivlin's pages and the FAQ. The long reading
// pages (each letter, each issue, the comparisons, made-for-you and class pages) and the legal pages send nothing.
// Privacy: no cookies and no local storage (memory only), no session replay, no autocapture, no form text, no IP kept
// (set in the PostHog project), no person profiles. See /privacy#website.
// Events: $pageview (with the campaign labels of the link, e.g. utm_campaign=tool-kegel-timer), $pageleave,
// tool_used (first click in a free tool, per page view), letters_signup (MailCheap's form reports a signup).
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import type { PostHog } from 'posthog-js';

const KEY = 'phc_wdCrnPX4bPB5W4UL6Mb9Swc9f8ju4FAexMo6N5sarv5U';
const HOST = 'https://eu.i.posthog.com';

// the main pages, the only ones tracked
const TRACKED = [
  /^\/letters\/?$/,
  /^\/resources\/?$/,
  /^\/resources\/(tools|kegel-exercises|compare|classes|made-for-you)\/?$/,
  /^\/resources\/tools\/[^/]+\/?$/,
  /^\/resources\/kegel-exercises\/[^/]+\/?$/,
  /^\/dana-kivlin(\/fiber)?\/?$/,
  /^\/faq\/?$/,
];
export const isTracked = (path: string) => TRACKED.some((r) => r.test(path));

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
      capture_pageleave: true,
      disable_session_recording: true,
      disable_surveys: true,
      mask_all_text: true,
      mask_all_element_attributes: true,
      advanced_disable_flags: true,
    });
    ph = posthog;
    return posthog;
  });
  return loading;
}

export function PostHogTracker() {
  const path = usePathname() || '/';
  useEffect(() => {
    if (!isTracked(path)) return;
    let used = false;
    const onClick = (e: MouseEvent) => {
      const box = (e.target as HTMLElement | null)?.closest?.('[data-tool]') as HTMLElement | null;
      if (!box || used) return;
      used = true;
      load().then((p) => p.capture('tool_used', { tool: box.dataset.tool, path }));
    };
    // MailCheap's signup frame: count a signup when it says so (it also sends height messages, ignored here)
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://mailcheap.ai') return;
      const t = String((e.data as { type?: string } | null)?.type ?? '');
      if (/subscrib|signup|success/i.test(t)) load().then((p) => p.capture('letters_signup', { path }));
    };
    load().then((p) => p.capture('$pageview', { $current_url: window.location.href }));
    document.addEventListener('click', onClick);
    window.addEventListener('message', onMessage);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('message', onMessage);
    };
  }, [path]);
  return null;
}
