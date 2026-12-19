import type { NextConfig } from 'next';
import { linkSources, site } from './lib/site';

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // set at build time: '1' on the live site's builds (Vercel, or Cloudflare Workers Builds), empty on a computer
  env: { HC_LIVE: process.env.VERCEL || process.env.WORKERS_CI ? '1' : '' },
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // the letters are read from content/ at request time too (hourly re-render, scheduled letters)
  outputFileTracingIncludes: { '/**': ['./content/**/*', './lib/og-fonts/*', './public/cats/still/*'], '/api/cron/newsletter': ['./newsletter/issues/*'] },
  async headers() {
    return [
      { source: '/:path*', headers: security },
      // pages that must never show in search: Google may crawl them (robots.txt allows it) and reads this noindex
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      // /live is hidden (founder, November 30, 2026): reachable by its address, linked nowhere, never in search
      { source: '/live', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/live/access', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      { source: '/qa/access', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      // /test/screens: every screen of the programs for Dr. Kivlin's review, encrypted behind a password (public/test)
      { source: '/test/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
      // the cats and the fonts never change under the same name
      { source: '/cats/:file*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
    ];
  },
  async redirects() {
    // A redirect whose path is also a short code (/blog, /dana, /download) skips the bare domain: Next runs these
    // before proxy.ts, so there the code would never be reached. The others still apply there (healthclass.app/app
    // goes to healthclass.app/, the magic link).
    const isCode = (source: string) => ['get', 'download'].includes(source.slice(1)) || Object.hasOwn(linkSources, source.slice(1));
    const notMagicHost = [{ type: 'host' as const, value: site.magicHost.replace(/\./g, '\\.') }];
    return [
      // the paths the app and the stores may already use
      { source: '/legal/privacy.html', destination: '/privacy', permanent: true },
      { source: '/legal/terms.html', destination: '/terms', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/terms-of-service', destination: '/terms', permanent: true },
      { source: '/blog', destination: '/letters', permanent: true },
      { source: '/blog/:slug', destination: '/letters/:slug', permanent: true },
      { source: '/newsletter', destination: '/letters', permanent: true },
      { source: '/qa', destination: '/live', permanent: true },
      { source: '/qa/access', destination: '/live/access', permanent: false },
      { source: '/about', destination: '/dana-kivlin', permanent: true },
      { source: '/dana', destination: '/dana-kivlin', permanent: true },
      { source: '/support', destination: '/faq', permanent: true },
      { source: '/app', destination: '/', permanent: true },
      { source: '/rss.xml', destination: '/feed.xml', permanent: true },
      { source: '/download', destination: '/', permanent: true },
      // /test/screens: its page is a file in public/ (Cloudflare serves files as they are, no folder index)
      { source: '/test/screens', destination: '/test/screens/index.html', permanent: false },
    ].map((r) => (isCode(r.source) ? { ...r, missing: notMagicHost } : r));
  },
};

export default nextConfig;
