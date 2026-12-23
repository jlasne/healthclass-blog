// The magic link (proxy.ts), with no server: each case calls proxy() with a request for healthclass.app and catches
// the link_click it would send to PostHog (fetch is stubbed, nothing leaves the machine).
// Run: node tests/proxy.mjs (Node 22.18 or later runs proxy.ts as is; the hooks below resolve imports the way Next does)
import * as nodeModule from 'node:module';

// The site runs on Node 20.9 or later (package.json engines); this test needs 22.18 or later.
const [major, minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 18) || typeof nodeModule.registerHooks !== 'function') {
  console.error(`tests/proxy.mjs needs Node 22.18 or later to run proxy.ts as is. This is Node ${process.versions.node}.`);
  process.exit(1);
}
const { registerHooks } = nodeModule;

const root = new URL('../', import.meta.url);
registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith('@/')) return next(new URL(spec.slice(2) + '.ts', root).href, ctx);
    // next has no "exports" map: plain Node needs the file name, the bundler does not
    if (spec === 'next/server') return next('next/server.js', ctx);
    return next(spec, ctx);
  },
  load(url, ctx, next) {
    // package.json has no "type": load the repo's own .ts files as ES modules
    if (url.startsWith(root.href) && url.endsWith('.ts') && !url.includes('/node_modules/')) return next(url, { ...ctx, format: 'module-typescript' });
    return next(url, ctx);
  },
});

const { NextRequest } = await import('next/server.js');
const { proxy } = await import('../proxy.ts');

const sent = [];
let pending = [];
globalThis.fetch = async (url, init) => { sent.push({ url: String(url), body: JSON.parse(init.body) }); return new Response('{}'); };
const ev = { waitUntil: (p) => pending.push(p) };

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
const DESKTOP = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const HTML = 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8';

// one request, the way a phone's browser sends it unless a case changes one thing
async function hit(path, { method = 'GET', ua = DESKTOP, accept = HTML, headers = {}, host = 'healthclass.app' } = {}) {
  sent.length = 0;
  pending = [];
  const h = { host, 'user-agent': ua, ...headers };
  if (accept) h.accept = accept;
  const res = proxy(new NextRequest(`https://${host}${path}`, { method, headers: h }), ev);
  await Promise.all(pending);
  const to = res.headers.get('location');
  return { status: res.status, to: to ? new URL(to) : null, clicks: sent.map((s) => s.body), urls: sent.map((s) => s.url) };
}

let fails = 0;
const ok = (cond, msg) => { console.log(`${cond ? 'ok  ' : 'FAIL'} ${msg}`); if (!cond) fails++; };
const www = (r) => r.to && r.to.origin === 'https://www.healthclass.app';

// env values stand in for the stores in the pt case; without them the link uses site.linkStores (the live stores)
const clearStores = () => { delete process.env.APP_STORE_URL; delete process.env.PLAY_STORE_URL; delete process.env.APP_STORE_PT; };
clearStores();

// 1. the positive control: a real click on a computer
let r = await hit('/ig');
ok(r.status === 302 && www(r) && r.to.pathname === '/', '/ig on a computer: 302 to the www home page');
ok(r.clicks.length === 1 && r.urls[0] === 'https://eu.i.posthog.com/i/v0/e/', '/ig: exactly 1 link_click sent to PostHog');
ok(r.clicks[0]?.event === 'link_click' && r.clicks[0]?.properties.source === 'instagram', '/ig: source instagram');
ok(r.clicks[0]?.properties.platform === 'desktop' && r.clicks[0]?.properties.medium === 'magic-link' && r.clicks[0]?.properties.stores_live === true, '/ig: platform desktop, medium magic-link, stores_live true');
ok(r.clicks[0]?.properties.$process_person_profile === false && r.clicks[0]?.distinct_id !== r.clicks[0]?.properties.source, '/ig: anonymous (no person profile)');
ok(r.to?.searchParams.get('utm_source') === 'instagram' && r.to?.searchParams.get('utm_medium') === 'magic-link', '/ig: the www URL carries utm_source=instagram');

// 2. canonical source (7a): ?utm_source=ig and ?s=ig are instagram too, and the www URL gets the same name
r = await hit('/?utm_source=ig');
ok(r.status === 302 && r.clicks.length === 1 && r.clicks[0].properties.source === 'instagram', '/?utm_source=ig: source instagram');
ok(r.to?.searchParams.get('utm_source') === 'instagram', '/?utm_source=ig: www URL utm_source overwritten to instagram');
r = await hit('/?s=IG');
ok(r.clicks[0]?.properties.source === 'instagram', '/?s=IG: source instagram');
r = await hit('/?utm_source=instagram');
ok(r.clicks[0]?.properties.source === 'instagram', '/?utm_source=instagram: stays instagram');
r = await hit('/?s=%20&utm_source=ig');
ok(r.clicks[0]?.properties.source === 'instagram', '/?s=%20&utm_source=ig: a blank ?s= falls through to utm_source (instagram)');
r = await hit('/?utm_source=Instagram_Story');
ok(r.clicks[0]?.properties.source === 'instagram-story' && r.to?.searchParams.get('utm_source') === 'instagram-story', '/?utm_source=Instagram_Story: instagram-story (an underscore is a hyphen), in the count and the www URL');
r = await hit('/?s=ig_story');
ok(r.clicks[0]?.properties.source === 'instagram-story', '/?s=ig_story: the ig-story code, instagram-story');
r = await hit('/');
ok(r.clicks[0]?.properties.source === 'direct', '/: source direct');
r = await hit('/nl?utm_source=class-notes&utm_medium=email&utm_campaign=56-versus-6', { ua: DESKTOP });
ok(r.clicks[0]?.properties.source === 'newsletter', '/nl with a MailCheap utm_source: the code wins (newsletter)');
ok(r.clicks[0]?.properties.medium === 'email' && r.clicks[0]?.properties.campaign === '56-versus-6' && r.clicks[0]?.properties.platform === 'desktop', '/nl: medium email, campaign 56-versus-6, platform desktop');
ok(r.to?.searchParams.get('utm_source') === 'newsletter' && r.to?.searchParams.get('utm_campaign') === '56-versus-6', '/nl on a computer: www URL utm_source newsletter, campaign kept');
r = await hit('/?utm_source=ig&utm_medium=Story&utm_campaign=Launch%20Week!&utm_content=' + 'x'.repeat(60));
ok(r.clicks[0]?.properties.medium === 'story' && r.clicks[0]?.properties.campaign === 'launchweek' && r.clicks[0]?.properties.content.length === 40, 'medium, campaign and content are cleaned (lowercase, a-z 0-9 -, 40 characters)');
r = await hit('/qr');
ok(r.clicks[0]?.properties.source === 'qr', '/qr: source qr');
ok(r.clicks.length === 2 && r.clicks[1].event === 'qr_scan' && r.clicks[1].api_key !== r.clicks[0].api_key, '/qr: 1 qr_scan more, to the website project');
r = await hit('/qr', { ua: IPHONE });
ok(r.clicks[1]?.properties.destination === 'app-store' && r.clicks[1]?.properties.platform === 'ios', '/qr on an iPhone: qr_scan to the App Store');
r = await hit('/ig', { ua: IPHONE });
ok(r.clicks.length === 1, '/ig: no qr_scan');
r = await hit('/web', { ua: ANDROID });
ok(r.clicks[0]?.properties.source === 'website' && r.clicks[0]?.properties.platform === 'android', '/web on Android: source website');

// own keys only: these are not codes and must not crash or leak Object.prototype
r = await hit('/constructor');
ok(r.status === 308 && www(r) && r.to.pathname === '/constructor' && r.clicks.length === 0, '/constructor: not a code, 308 to www, no count');
r = await hit('/?s=constructor');
ok(r.clicks[0]?.properties.source === 'constructor' && r.to?.searchParams.get('utm_source') === 'constructor', '/?s=constructor: a plain string source, not Object');

// 3. the stores (env stands in for lib/site.ts): the source reaches Google Play and the App Store
process.env.PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=app.healthclass';
r = await hit('/?utm_source=ig', { ua: ANDROID });
const ref = new URLSearchParams(r.to?.searchParams.get('referrer') ?? '');
ok(r.status === 302 && r.to?.hostname === 'play.google.com', 'Android, Play live: 302 to Google Play');
ok(ref.get('utm_source') === 'instagram' && ref.get('utm_medium') === 'magic-link', 'Play install referrer: utm_source overwritten to instagram, utm_medium magic-link');
ok(r.clicks[0]?.properties.destination === 'google-play' && r.clicks[0]?.properties.stores_live === true, 'Play: destination google-play, stores_live true');
// CUBOT is a phone brand: its in-app browsers carry the model name, and "bot" in it must not send her to www
const CUBOT = 'Mozilla/5.0 (Linux; Android 11; CUBOT KINGKONG 9 Build/RP1A.200720.011; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.6778.135 Mobile Safari/537.36 Instagram 358.0.0.42.80 Android (30/11; 440dpi; 1080x2340; CUBOT; KINGKONG 9; KINGKONG_9; mt6833; en_US; 663166020)';
r = await hit('/web', { ua: CUBOT });
ok(r.status === 302 && r.to?.hostname === 'play.google.com' && r.clicks.length === 1 && r.clicks[0].properties.source === 'website', 'CUBOT KINGKONG 9 (Instagram in-app) on /web, Play live: 302 to Google Play, counted as website');
process.env.APP_STORE_URL = 'https://apps.apple.com/app/id6740000000';
process.env.APP_STORE_PT = '123456';
r = await hit('/ig', { ua: IPHONE });
ok(r.to?.hostname === 'apps.apple.com' && r.to.searchParams.get('ct') === 'instagram' && r.to.searchParams.get('pt') === '123456', 'iPhone, App Store live: ct=instagram, pt set');
ok(r.clicks[0]?.properties.destination === 'app-store', 'App Store: destination app-store');
clearStores();
// the live stores (site.linkStores, founder 2026-12-16): one link, each phone to its store, a computer to the blog
r = await hit('/nl', { ua: IPHONE });
ok(r.status === 302 && r.to?.href.startsWith('https://apps.apple.com/us/app/pelvic-health-class-for-women/id6829746935') && r.to.searchParams.get('ct') === 'newsletter' && r.clicks[0]?.properties.destination === 'app-store', '/nl on an iPhone: 302 to the App Store, ct=newsletter, counted');
r = await hit('/nl', { ua: ANDROID });
ok(r.status === 302 && r.to?.hostname === 'play.google.com' && r.to.searchParams.get('id') === 'app.healthclass' && r.clicks[0]?.properties.destination === 'google-play', '/nl on Android: 302 to Google Play, counted');
r = await hit('/', { ua: DESKTOP });
ok(r.status === 302 && www(r) && r.to.pathname === '/' && r.clicks[0]?.properties.destination === 'website', '/ on a computer: 302 to the www home page, counted');

// 4. only real clicks count (7b): each case differs from the control by one thing, and still gets its redirect
r = await hit('/ig', { method: 'HEAD' });
ok(r.status === 302 && www(r) && r.clicks.length === 0, 'HEAD /ig: 302, no count');
r = await hit('/ig', { headers: { 'sec-purpose': 'prefetch' } });
ok(r.status === 302 && www(r) && r.clicks.length === 0, 'GET /ig with Sec-Purpose: prefetch: 302, no count');
r = await hit('/ig', { headers: { 'sec-purpose': 'prefetch;prerender' } });
ok(r.status === 302 && r.clicks.length === 0, 'GET /ig with Sec-Purpose: prefetch;prerender: 302, no count');
r = await hit('/ig', { headers: { purpose: 'prefetch' } });
ok(r.status === 302 && r.clicks.length === 0, 'GET /ig with Purpose: prefetch: 302, no count');
r = await hit('/ig', { headers: { 'x-purpose': 'preview' } });
ok(r.status === 302 && r.clicks.length === 0, 'GET /ig with X-Purpose: preview (Safari): 302, no count');
r = await hit('/ig', { accept: '*/*' });
ok(r.status === 302 && r.clicks.length === 0, 'GET /ig with Accept: */* (not a page): 302, no count');
r = await hit('/ig', { accept: '' });
ok(r.status === 302 && r.clicks.length === 0, 'GET /ig with no Accept: 302, no count');

// 5. bots and link previews: 308 to www (a short code to the home page, www has no /ig), never a store, never a count
for (const [name, ua] of [
  ['WhatsApp', 'WhatsApp/2.24.25.79 A'],
  ['Meta', 'meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)'],
  ['Facebook', 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'],
  ['curl', 'curl/8.7.1'],
  ['Python', 'python-requests/2.32.3'],
  ['Go', 'Go-http-client/2.0'],
  ['HeadlessChrome', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) HeadlessChrome/131.0.0.0 Safari/537.36'],
  ['a link preview', 'Mozilla/5.0 (compatible; SkypeUriPreview Preview/0.5)'],
  ['Slack', 'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)'],
  ['Googlebot smartphone', 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'],
]) {
  r = await hit('/ig?utm_source=ig', { ua });
  ok(r.status === 308 && www(r) && r.to.pathname === '/' && r.clicks.length === 0, `${name} user agent on /ig: 308 to the www home page, no count`);
}
r = await hit('/privacy', { ua: 'WhatsApp/2.24.25.79 A' });
ok(r.status === 308 && www(r) && r.to.pathname === '/privacy' && r.clicks.length === 0, 'WhatsApp user agent on /privacy: 308 to www/privacy, no count');

// 6. other paths and other hosts
r = await hit('/privacy');
ok(r.status === 308 && www(r) && r.to.pathname === '/privacy' && r.clicks.length === 0, '/privacy on the bare domain: 308 to www/privacy, no count');
r = await hit('/ig', { host: 'www.healthclass.app' });
ok(r.status === 200 && !r.to && r.clicks.length === 0, 'www.healthclass.app/ig: the proxy lets it through');
r = await hit('/?utm_source=ig', { host: 'www.healthclass.app' });
ok(!r.to && r.status === 200 && r.clicks.length === 0, 'www.healthclass.app/: the home page, no redirect, no count');

console.log(fails ? `\n${fails} failed.` : '\nAll proxy checks pass.');
process.exit(fails ? 1 : 0);
