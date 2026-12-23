import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './bold.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Analytics } from '@vercel/analytics/next';
import { Motion } from '@/components/Motion';
import { PostHogTracker } from '@/components/PostHogTracker';
import { JsonLd } from '@/components/JsonLd';
import { graph, organization, person, website } from '@/lib/seo';
import { dana, site } from '@/lib/site';

// Editorial: Playfair Display for titles, Source Sans 3 for text, self-hosted (no request to Google), plus Caveat
// for the hand-drawn sketches. Latin only: the site is in English, and the Latin files cover accents and curly quotes.
const playfair = localFont({
  src: [
    { path: './fonts/playfair-display-latin-wght-normal.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/playfair-display-latin-wght-italic.woff2', weight: '400 900', style: 'italic' },
  ],
  variable: '--font-playfair',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});
const sourceSans = localFont({
  src: [
    { path: './fonts/source-sans-3-latin-wght-normal.woff2', weight: '200 900', style: 'normal' },
    { path: './fonts/source-sans-3-latin-wght-italic.woff2', weight: '200 900', style: 'italic' },
  ],
  variable: '--font-source-sans',
  display: 'swap',
  fallback: ['-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
});
// the fat title letters: Caprasimo (OFL), the heavy sister of Fraunces, the app's title font
const fat = localFont({ src: './fonts/caprasimo-latin-400-normal.woff2', weight: '400', variable: '--fat', display: 'swap', fallback: ['Georgia', 'serif'] });
const caveat = localFont({
  src: [
    { path: './fonts/caveat-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/caveat-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-caveat',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.appName,
  authors: [{ name: dana.name, url: '/dana-kivlin' }],
  creator: dana.name,
  publisher: site.name,
  category: 'health',
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${site.name} letters` }] } },
  openGraph: { siteName: site.name, locale: site.locale, type: 'website', url: '/' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  formatDetection: { telephone: false, email: false, address: false },
  ...(site.appStoreId ? { itunes: { appId: site.appStoreId } } : {}),
  appleWebApp: { title: site.name, statusBarStyle: 'default' },
};

export const viewport: Viewport = { themeColor: '#FFFBF6', width: 'device-width', initialScale: 1, viewportFit: 'cover', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable} ${caveat.variable} ${fat.variable}`} suppressHydrationWarning>
      <head>
        {/* motion waits for the page only when JavaScript runs; a safety net shows everything after 2.5 s */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(window.__hcMotion)return;document.querySelectorAll('[data-rise],.sketch').forEach(function(e){e.classList.add('is-in')})},2500)" }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="progress" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        {/* page views for the weekly report: no cookies, no IP kept (Vercel Web Analytics, see /privacy#website).
            Only on Vercel, where its script exists; a local build stays free of the console error. */}
        {process.env.VERCEL ? <Analytics /> : null}
        {/* PostHog on the main pages only, no cookies (components/PostHogTracker.tsx, /privacy#website).
            Only on the live site (a Vercel or Cloudflare build, next.config.ts HC_LIVE); a local build counts nothing. */}
        {process.env.HC_LIVE ? <PostHogTracker /> : null}
        <JsonLd data={graph(organization, website, person)} />
      </body>
    </html>
  );
}
