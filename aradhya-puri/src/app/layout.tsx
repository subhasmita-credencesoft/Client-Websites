import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.scss';
import { SITE } from '@/data/site';
import { Providers } from '@/components/providers/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Cursor } from '@/components/layout/Cursor';
import { Preloader } from '@/components/layout/Preloader';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { INTRO_KEY } from '@/lib/intro';

export const metadata: Metadata = {
  icons: { icon: SITE.logo, apple: SITE.logo },
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, Puri | Budget beachside hotel near the Lighthouse`,
    template: `%s | ${SITE.name}, Puri`,
  },
  description: SITE.description,
  keywords: ['Hotel Aradhya', 'Puri hotel', 'budget hotel Puri', 'Baliapanda', 'hotel near Puri beach', 'Odisha'],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name}, Puri`,
    description: SITE.description,
    locale: 'en_IN',
  },
};

export const viewport: Viewport = {
  themeColor: '#f7d9c6',
  width: 'device-width',
  initialScale: 1,
};

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: SITE.name,
  description: SITE.description,
  telephone: SITE.phone,
  logo: new URL(SITE.logo, SITE.url).href,
  url: SITE.url,
  address: {
    '@type': 'PostalAddress',
    streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.pin,
    addressCountry: 'IN',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: SITE.rating,
    reviewCount: SITE.reviewCount,
    bestRating: 5,
  },
  hasMap: SITE.mapsUrl,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* returning visitors in the same session skip the loading curtain without a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('${INTRO_KEY}'))document.documentElement.dataset.intro='seen'}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gilda+Display&family=Urbanist:wght@300;400;500;600;700;800&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body>
        <Providers>
          <Preloader />
          <ScrollProgress />
          <Cursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
