// Site errors to PostHog (founder, 2026-12-27): when the site's own code breaks on any page, 1 anonymous report says
// which page and which browser. Read by the daily check, in PostHog's Error tracking (project "healthclassblog").
// Kept: the error (web addresses cut, emails hidden), its place in our code, the page's path, the browser, the system.
// Everything else is dropped before it leaves (`keep` below is the full list): no address with its ? part (a sign-in
// link carries its key there), no page she came from, nothing she typed, no profile.
// The live and team pages send nothing. Repeats count once per visit, 5 reports per visit at most.
import type { CaptureResult, PostHog } from 'posthog-js';

const SKIP = /^\/(live|roadmap|brand|proposals|api)(\/|$)/;
// not ours, or harmless: errors of other sites' frames, browser extensions, a cancelled load, a resize notice
const NOISE = /^script error\.?$|resizeobserver loop|aborterror|the operation was aborted|(chrome|moz|safari-web)-extension:/i;
const MAX = 5;

const KEEP = new Set([
  '$exception_list', '$exception_level', 'path', 'token', 'distinct_id', '$process_person_profile', '$is_identified',
  '$browser', '$browser_version', '$os', '$os_version', '$device_type', '$lib', '$lib_version', '$insert_id', '$time',
]);

export const clean = (s: string) => s
  .replace(/[^\s@"'<>]+@[^\s@"'<>]+\.[a-z]{2,}/gi, '[email]')
  .replace(/(https?:\/\/[^\s"'?#)]+)[?#][^\s"')]*/gi, '$1')
  .slice(0, 300);

/** PostHog's before_send: an error report keeps the list above, every other event goes out as it is. */
export function scrubErrors(e: CaptureResult | null): CaptureResult | null {
  if (!e || e.event !== '$exception') return e;
  const p = Object.fromEntries(Object.entries(e.properties).filter(([k]) => KEEP.has(k)));
  if (Array.isArray(p.$exception_list)) {
    p.$exception_list = p.$exception_list.map((x: { value?: unknown }) => ({ ...x, value: clean(String(x.value ?? '')) }));
  }
  // 2 optional fields can carry the full address or a profile
  const { $set: _set, $set_once: _once, ...rest } = e;
  return { ...rest, properties: p } as CaptureResult;
}

/** Listen from the first script on, so an error while the page starts is seen too. Call once, in the browser. */
export function watchErrors(load: () => Promise<PostHog>) {
  const seen = new Set<string>();
  const report = (error: unknown, message: string, source = '') => {
    try {
      const path = window.location.pathname;
      const stack = error instanceof Error ? error.stack ?? '' : '';
      const name = error instanceof Error ? error.name : '';
      if (SKIP.test(path) || !message || NOISE.test(message) || NOISE.test(name) || NOISE.test(`${source}\n${stack}`)) return;
      const key = `${path} ${message}`;
      if (seen.has(key) || seen.size >= MAX) return;
      seen.add(key);
      load().then((p) => p.captureException(error ?? new Error(message), { path })).catch(() => {});
    } catch { /* a report must never break the page */ }
  };
  window.addEventListener('error', (e) => report(e.error, e.message, e.filename));
  window.addEventListener('unhandledrejection', (e) => {
    const r: unknown = e.reason;
    report(r, r instanceof Error ? r.message : String(r ?? ''));
  });
}
