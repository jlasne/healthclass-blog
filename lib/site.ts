// Health Class blog · one place for the facts and links the pages share. Fill the empty values before launch
// (npm run check lists them). Every page reads from here, so a change lands everywhere at once.

export const site = {
  url: 'https://www.healthclass.app',
  // the magic link: healthclass.app (no www) sends phones to their store, computers to the home page (see proxy.ts)
  magicHost: 'healthclass.app',
  // IndexNow: the key is public by design; public/<key>.txt holds it, so Bing and others can check the site is ours.
  indexNowKey: '227531c6ffde09c040da5b2964824773',
  // Google "preferred sources": a plain link, no Google script. The domain only (a subdirectory is not eligible).
  preferredSourceUrl: 'https://www.google.com/preferences/source?q=www.healthclass.app',
  name: 'Health Class',
  appName: 'Pelvic Health Class: for Women',
  appShort: 'Pelvic Health Class',
  tagline: 'Your pelvic floor, taught by a urologist.',
  description:
    'Short letters on bladder leaks, Kegels and the pelvic floor from Dr. Kivlin, a board-certified urologist. The blog of Pelvic Health Class: for Women.',
  locale: 'en_US',
  // support and every reply: one inbox (Resend). Dr. Hapee Bladder's letter is sent from DrDana@healthclass.app (MailCheap).
  email: 'info@healthclass.app',
  // the app's store pages. Empty until the listings go live: until then the site's one call to action is
  // "Get the free letters" (to /letters), and no page shows a store button.
  appStoreUrl: '',
  playStoreUrl: '',
  // the store IDs, for the iPhone Smart App Banner and the Play deep link (e.g. '6740000000', 'app.healthclass')
  appStoreId: '',
  playPackage: 'app.healthclass',
  // App Store campaign links: the provider token (pt) from App Store Connect › Analytics › Acquisition › Campaign Link
  // Generator. Empty until the app is live (Apple shows Analytics only then): links still work, Apple just does not count them.
  appStorePt: '',
  // the magic link only (healthclass.app, proxy.ts): the live store pages, so a phone reaches its store. The site's own
  // buttons still follow appStoreUrl / playStoreUrl above (founder, 2026-12-16: one link for the launch letter).
  linkStores: {
    appStore: 'https://apps.apple.com/us/app/pelvic-health-class-for-women/id6829746935',
    playStore: 'https://play.google.com/store/apps/details?id=app.healthclass',
  },
  price: { monthly: '$11.99', annual: '$99.99', trialDays: 3 },
  newsletter: {
    name: 'Class Notes',
    cadence: 'Every Wednesday and Sunday',
    promise: '1 idea, 1 exercise and 1 reader question, in a 3-minute read.',
  },
  qa: {
    name: 'Ask Dr. Kivlin',
    cadence: 'Once a month, live',
    length: '45 minutes',
    // the next live's month while its exact day is still open: the site and the app say "in January", no date.
    // Set it to '' once the date is set (in Convex, or in next below).
    month: 'January',
    // the next live when Convex has none scheduled (ISO, Eastern time). Set the real hour with Dr. Kivlin.
    next: '2027-01-31T19:00:00-05:00',
    // her clip on /live. Empty: /live shows her headshot (dana.bioPhoto) in the same frame, with the captions.
    // Set it to her own 10-second "next live" video (vertical 4:5, silent captions burnt in) when she sends one.
    clip: '',
  },
} as const;

// Dr. Kivlin. Only facts from public profiles; she confirms each one before launch.
// Naming (her request, November 2026): on the site she is "Dr. Kivlin"; the credential line is "Dr. Kivlin,
// board-certified urologist". Her Instagram persona and the Class Notes sender are "Dr. Hapee Bladder".
// Never "Dr. Dana", never "Dr. Dana Kivlin". firstName is data only: the site never shows it.
export const dana = {
  name: 'Dr. Kivlin',
  fullName: 'Dr. Kivlin',
  shortName: 'Dr. Kivlin',
  firstName: 'Dana',
  lastName: 'Kivlin',
  role: 'Board-certified urologist',
  practice: 'Middlesex Health',
  practiceCity: 'Middletown, Connecticut',
  medicalSchool: 'University of New England College of Osteopathic Medicine',
  medicalSchoolYear: 2011,
  board: 'Board certified in Urology',
  // her photo: her professional headshot everywhere (she asked us to stop using the video stills, November 2026)
  photo: '/media/dana/bio.webp',
  // her page's portrait (her own photo, November 2026)
  bioPhoto: '/media/dana/bio.webp',
  avatar: '/media/dana/avatar.webp',
  hero: '/media/dana/bio.webp',
  // the link tree under her name on /dana-kivlin (Instagram stays first: the footer and the organization use it)
  socials: [
    { label: 'Instagram', handle: '@dr_hapee_bladder', url: 'https://www.instagram.com/dr_hapee_bladder/' },
    { label: 'TikTok', handle: '@drhapeebladder', url: 'https://www.tiktok.com/@drhapeebladder' },
    { label: 'Facebook', handle: 'Dr. HaPee Bladder', url: 'https://www.facebook.com/p/Dr-HaPee-Bladder-61583763963554/' },
  ],
  // her professional profiles, linked inside her bio text (and in her structured data)
  profiles: {
    hospital: 'https://middlesexhealth.org/find-a-doctor/dana-u-kivlin-do',
    research: 'https://www.researchgate.net/profile/Dana-Kivlin',
  },
  // what she uses and recommends (affiliate links: the page says so under the cards)
  shop: [
    { label: 'My Amazon list', handle: 'What I use and recommend', url: 'https://www.amazon.com/shop/dr_hapee_bladder/list/31WCU2955C91J?tag=danakivlin-20&linkCode=gg3' },
    { label: 'Anthros chair', handle: 'Lower back and pelvic support', url: 'https://configurator.anthros.com/products/chair?platform=anthros&link_id=1397&token=Qh-sGCybpbqh8m5JNQ-gEA&contact_id=affiliate-1397&attribution_window=90' },
  ],
  // the Instagram preview on her page: her 3 latest reels. A tile with a video plays it (muted, looping); a tile
  // without one shows its poster. Add each reel as public/media/dana/ig/<n>.mp4 and set its video here.
  reels: [
    { video: '/media/dana/insta.mp4', poster: '/media/dana/ig/1.webp' },
    { video: '', poster: '/media/dana/ig/2.webp' },
    { video: '', poster: '/media/dana/ig/3.webp' },
  ],
  // podcasts she joins: add one entry per episode as they air ({ show, episode, date: 'YYYY-MM-DD', url })
  podcasts: [] as { show: string; episode: string; date: string; url: string }[],
};

// The site's one call to action until the app is out (founder, November 30, 2026): the free letters, at /letters.
// appLive turns true once a store listing is set above: GetApp, AppBand and the home page then go back to the app.
export const appLive = Boolean(site.appStoreUrl || site.playStoreUrl);
export const lettersCta = { label: 'Get the free letters', href: '/letters' } as const;

export const nav = [
  // icon: an Icon name, or 'face' for Dr. Kivlin's round photo
  { href: '/letters', label: 'Letters', icon: 'mail' },
  { href: '/resources', label: 'Resources', icon: 'book' },
  { href: '/dana-kivlin', label: 'Dr. Kivlin', icon: 'face' },
] as const;

export const programs = [
  { name: 'Pelvic Floor 101', tone: 'rosy', status: 'live', line: 'Find, lift and let go of your pelvic floor in 6 weeks.' },
  { name: 'Bladder leaks', tone: 'plum', status: 'live', line: 'Fewer leaks when you laugh, sneeze or run.' },
  { name: 'Postpartum', tone: 'blush', status: 'soon', line: 'Rebuild after birth, at your pace.' },
  { name: 'Prolapse', tone: 'sky', status: 'soon', line: 'Support for a heavy, dragging feeling.' },
  { name: 'Menopause', tone: 'rosy', status: 'soon', line: 'Keep your strength as hormones change.' },
  { name: 'Intimacy', tone: 'plum', status: 'soon', line: 'Comfort and feeling, with a relaxed floor.' },
] as const;

export const absoluteUrl = (p = '/') => new URL(p, site.url).toString();

// The magic link's short codes: healthclass.app/<code> sends a phone to its store and a computer to the site, and tells
// the stores and PostHog where she came from. Add a channel = add a line. Codes win over pages on the bare domain only
// (next.config.ts: the redirects for short codes skip it, so /blog and /dana there are codes, not the old paths).
// ?s= and ?utm_source= use the same names: ?utm_source=ig counts as instagram.
export const linkSources: Record<string, string> = {
  ig: 'instagram',
  'ig-story': 'instagram-story',
  tiktok: 'tiktok',
  fb: 'facebook',
  nl: 'newsletter',
  blog: 'blog',
  // the site's own store buttons and "Get the app", on a phone (components/Stores.tsx, components/Waitlist.tsx)
  web: 'website',
  // the QR code on the home page
  qr: 'qr',
  dana: 'dr-dana',
  pod: 'podcast',
};

// healthclass.app/<code>, the magic link for a channel
export const magicLink = (code: string) => `https://${site.magicHost}/${code}`;
