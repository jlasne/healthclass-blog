// healthclass.app (no www) is the magic link, like a store badge you can type: a phone goes straight to its store,
// a computer goes to www.healthclass.app. Short codes say where she came from: healthclass.app/ig (Instagram),
// /nl (newsletter), /qr (the QR code on the home page), /web (the site's own store buttons on a phone)...
// (lib/site.ts linkSources). ?s=<source> and ?utm_source= work too, mapped the same way (?utm_source=ig is instagram).
// One source per click: the code wins, then ?s=, then ?utm_source=, else direct. It rides along to the App Store (ct),
// to Google Play (install referrer utm_source) and to the site (utm_source), and each click is counted in PostHog
// (event link_click: source, medium, campaign, content, platform, destination; anonymous, no cookie, no IP kept).
// Only real clicks count: a GET for a page, not a prefetch, not a bot or a link preview. Every request still gets its
// redirect. Phones go to their store (site.linkStores), computers land on the home page, with its QR code.
// Every other path on the bare domain, like healthclass.app/privacy, goes to the same path on www.
import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';
import { linkSources, site } from '@/lib/site';

const WWW = new URL(site.url);
const PH_KEY = process.env.POSTHOG_KEY || 'phc_sKLPxs4D3CsxYSJdGzHY7TwMwcHEQBfcEhyjYiELzYDJ';
// the website's own project (components/PostHogTracker.tsx): it gets the QR scans too, next to the home page's visits
const PH_WEB_KEY = 'phc_wdCrnPX4bPB5W4UL6Mb9Swc9f8ju4FAexMo6N5sarv5U';
const PH_HOST = 'https://eu.i.posthog.com';
// a name we can count: lowercase, a-z 0-9 and -, 40 characters (Instagram_Story is instagram-story)
const clean = (v: string) => v.toLowerCase().replace(/_/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 40);
// own keys only: a code or ?s= like "constructor" must not reach Object.prototype
const sourceOf = (k: string) => (Object.hasOwn(linkSources, k) ? linkSources[k] : '');
// search engines, link checkers, chat link previews (WhatsApp, Meta), scripts and headless browsers.
// (?<!cu)bot: CUBOT is a phone brand, and its in-app browsers (Instagram, TikTok) send the model name, "CUBOT KINGKONG 9".
const BOT = /(?<!cu)bot|crawler|spider|slurp|Google-InspectionTool|bingpreview|facebookexternalhit|whatsapp|meta-externalagent|curl|python|go-http|headless|preview/i;

function count(ev: NextFetchEvent, props: Record<string, string | boolean>, event = 'link_click', key = PH_KEY) {
  const body = JSON.stringify({
    api_key: key,
    event,
    distinct_id: crypto.randomUUID(),
    properties: { ...props, $process_person_profile: false, $lib: 'magic-link' },
  });
  ev.waitUntil(fetch(`${PH_HOST}/i/v0/e/`, { method: 'POST', headers: { 'content-type': 'application/json' }, body }).catch(() => {}));
}

// a person opening the link: a GET for a page (Accept: text/html), and not a browser prefetching it ahead of a tap
function isRealClick(req: NextRequest) {
  const h = req.headers;
  if (req.method !== 'GET') return false;
  if (h.has('sec-purpose') || /prefetch|preview/i.test(`${h.get('purpose') ?? ''} ${h.get('x-purpose') ?? ''}`)) return false;
  return /text\/html/i.test(h.get('accept') ?? '');
}

export function proxy(req: NextRequest, ev: NextFetchEvent) {
  const host = (req.headers.get('host') ?? '').toLowerCase().split(':')[0];
  // every other host (www): nothing to do. The home page is the landing page (founder, 2026-12-23: no more redirect to /letters).
  if (host !== site.magicHost) return NextResponse.next();

  const url = req.nextUrl;
  const code = url.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const isLink = code === '' || code === 'get' || code === 'download' || Object.hasOwn(linkSources, code);
  // Search engines, link checkers and link previews get a permanent redirect to www, so Google keeps one home page
  // (www) instead of two. A short code goes to the www home page (www has no /ig: a WhatsApp or Instagram preview
  // would show a 404); any other path keeps its path. Phones and people keep the magic link below. Googlebot
  // smartphone sends an Android user agent, so this check comes before the phone check: it must never be sent to a store.
  if (BOT.test(req.headers.get('user-agent') ?? '')) {
    return NextResponse.redirect(new URL((isLink ? '/' : url.pathname) + url.search, WWW), 308);
  }
  if (!isLink) return NextResponse.redirect(new URL(url.pathname + url.search, WWW), 308);

  const q = url.searchParams;
  const utm = [...q].filter(([k]) => k.startsWith('utm_'));
  // one name per channel: /ig, ?s=ig and ?utm_source=ig are all "instagram"
  // cleaned first, so a blank ?s= falls through to ?utm_source=
  const raw = clean(q.get('s') ?? '') || clean(q.get('utm_source') ?? '');
  const source = sourceOf(code) || sourceOf(raw) || raw || 'direct';
  const medium = q.get('utm_medium') || 'magic-link';
  const ua = req.headers.get('user-agent') ?? '';
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && /Mobile/i.test(ua));
  const android = /Android/i.test(ua);
  const platform = ios ? 'ios' : android ? 'android' : 'desktop';
  const appStore = process.env.APP_STORE_URL || site.appStoreUrl || site.linkStores.appStore;
  const play = process.env.PLAY_STORE_URL || site.playStoreUrl || site.linkStores.playStore;

  let dest: URL;
  if (ios && appStore) {
    dest = new URL(appStore);
    const pt = process.env.APP_STORE_PT || site.appStorePt;
    if (pt) dest.searchParams.set('pt', pt);
    dest.searchParams.set('ct', source);
    dest.searchParams.set('mt', '8');
  } else if (android && play) {
    dest = new URL(play);
    const ref = new URLSearchParams(utm);
    ref.set('utm_source', source);
    ref.set('utm_medium', medium);
    dest.searchParams.set('referrer', ref.toString());
  } else {
    dest = new URL('/', WWW);
    utm.forEach(([k, v]) => dest.searchParams.set(k, v));
    dest.searchParams.set('utm_source', source);
    dest.searchParams.set('utm_medium', medium);
  }
  if (isRealClick(req)) {
    const destination = dest.hostname.includes('apple') ? 'app-store' : dest.hostname.includes('google') ? 'google-play' : 'website';
    count(ev, {
      source,
      medium: clean(medium),
      campaign: clean(q.get('utm_campaign') || ''),
      content: clean(q.get('utm_content') || ''),
      platform,
      destination,
      stores_live: Boolean(appStore || play),
    });
    if (source === 'qr') count(ev, { platform, destination, path: '/' }, 'qr_scan', PH_WEB_KEY);
  }
  return NextResponse.redirect(dest, 302);
}

export const config = {
  // the bare domain only matters for pages; files and Next's own assets pass straight through
  matcher: ['/((?!_next/|cats/|media/|fonts/|favicon|icon|apple-icon).*)'],
};
