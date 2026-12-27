import type { Metadata, Viewport } from 'next';
import { Inter, Newsreader } from 'next/font/google';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import ClickTracker from '@/components/site/ClickTracker';
import Fill, { When } from '@/components/site/Fill';
import { FOUNDER } from '@/lib/founder';
import { DESCRIPTION, EMAIL, SITE_URL, TITLE } from '@/lib/site';
import './site.css';

const sans = Inter({ subsets: ['latin'], display: 'swap', variable: '--sans' });
const serif = Newsreader({ subsets: ['latin'], display: 'swap', variable: '--serif', axes: ['opsz'] });

const ogImage = {
  url: '/og-submittals.png',
  width: 1200,
  height: 630,
  alt: 'Floxr. You won the school job. We’ll prepare the paperwork.',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: '%s | Floxr' },
  description: DESCRIPTION,
  formatDetection: { email: false, address: false, telephone: false },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: { siteName: 'Floxr', type: 'website', locale: 'en_US', images: [ogImage] },
  twitter: { card: 'summary_large_image', images: [ogImage] },
};

export const viewport: Viewport = { themeColor: '#FFFFFF', colorScheme: 'light' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Floxr',
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  description: DESCRIPTION,
  email: EMAIL,
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to main content</a>

        <header className="header">
          <Link href="/" className="logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/floxr-logo-static.svg" alt="Floxr home" width={77} height={40} />
          </Link>
          <nav aria-label="Main">
            <Link href="/#how">How it works</Link>
            <Link href="/#pricing">Pricing</Link>
            <Link href="/about">About</Link>
          </nav>
          <Link href="/#request" className="button small" data-track="header">Get 10 free</Link>
        </header>

        <main id="main" tabIndex={-1}>{children}</main>

        <footer className="footer wrap">
          <div className="footer-row">
            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <address>
              Floxr, <When value={FOUNDER.postalAddress}><Fill>{FOUNDER.postalAddress}</Fill>, </When>Lahore, Pakistan
            </address>
            <p><Link href="/privacy">Privacy</Link></p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wordmark" src="/floxr-logo-static.svg" alt="" width={1150} height={600} loading="lazy" />
        </footer>

        <ClickTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
