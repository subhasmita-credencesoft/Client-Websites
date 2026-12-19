import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.scss';
import { PROPERTIES, SITE } from '@/data/site';
import { img } from '@/data/assets';
import { Providers } from '@/components/providers/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Cursor } from '@/components/layout/Cursor';
import { Preloader } from '@/components/layout/Preloader';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { FloatingActions } from '@/components/layout/FloatingActions';
import { INTRO_KEY } from '@/lib/intro';

export const metadata: Metadata = {
  icons: { icon: { url: '/icon.avif', type: 'image/avif' } },
  metadataBase: new URL(SITE.url),
  alternates: {
    canonical: '/',
  },
  title: {
    default: `${SITE.name}, Bhubaneswar | Airport & SUM Hospital hotels`,
    template: `%s | ${SITE.name}, Bhubaneswar`,
  },
  description: 'Compare The Greenstar Inn near Bhubaneswar Airport and The Greenstar Inn Premium near SUM Hospital. View live rooms, facilities, rates and availability for both hotels.',
  keywords: ['The Greenstar Inn', 'The Greenstar Inn Premium', 'hotel near Bhubaneswar airport', 'hotel near SUM Hospital Bhubaneswar', 'budget hotel Bhubaneswar', 'Odisha'],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name}, Airport Road, Bhubaneswar`,
    description: 'Two comfortable Bhubaneswar hotels: one near the airport and one near SUM Hospital.',
    locale: 'en_IN',
    url: `${SITE.url}/`,
    images: [{ url: img('propAirport', 1200), alt: `${SITE.name}, Airport Road, Bhubaneswar` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name}, Airport Road, Bhubaneswar`,
    description: 'Two comfortable Bhubaneswar hotels: one near the airport and one near SUM Hospital.',
    images: [img('propAirport', 1200)],
  },
  other: {
    'geo.region': 'IN-OR',
    'geo.placename': 'Bhubaneswar, Odisha',
  },
};

export const viewport: Viewport = {
  themeColor: '#f7d9c6',
  width: 'device-width',
  initialScale: 1,
};

const GOOGLE_RATINGS: Record<string, { ratingValue: number; reviewCount: number }> = {
  'the-greenstar-inn': { ratingValue: 3.7, reviewCount: 1555 },
  'the-greenstar-inn-premium': { ratingValue: 4.6, reviewCount: 1114 },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      description: SITE.description,
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: `${SITE.url}/`,
      logo: `${SITE.url}${img('logo', 207)}`,
      email: SITE.email,
      sameAs: [SITE.social.facebook, SITE.social.instagram],
      contactPoint: [
        { '@type': 'ContactPoint', telephone: SITE.phone, contactType: 'reservations', areaServed: 'IN' },
        { '@type': 'ContactPoint', telephone: SITE.phone2, contactType: 'corporate reservations', areaServed: 'IN' },
      ],
    },
    ...PROPERTIES.map((p, index) => ({
      '@type': 'Hotel',
      '@id': `${SITE.url}/#${p.slug}`,
      name: p.name,
      description: SITE.description,
      telephone: p.phone,
      email: p.email,
      url: `${SITE.url}/`,
      logo: `${SITE.url}${img('logo', 207)}`,
      image: `${SITE.url}${img(index === 0 ? 'propAirport' : 'propPremium', 1200)}`,
      parentOrganization: { '@id': `${SITE.url}/#organization` },
      areaServed: { '@type': 'City', name: 'Bhubaneswar' },
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${p.line1}, ${p.line2}`,
        addressLocality: 'Bhubaneswar',
        addressRegion: SITE.address.state,
        postalCode: p.pin,
        addressCountry: 'IN',
      },
      amenityFeature: ['Free Wi-Fi', 'Free parking', 'Restaurant', 'Air conditioning', 'Television', 'Power backup'].map((name) => ({
        '@type': 'LocationFeatureSpecification',
        name,
        value: true,
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: GOOGLE_RATINGS[p.slug].ratingValue,
        bestRating: 5,
        ratingCount: GOOGLE_RATINGS[p.slug].reviewCount,
      },
      potentialAction: {
        '@type': 'ReserveAction',
        target: p.bookingEngineUrl,
      },
      hasMap: p.mapsUrl,
      sameAs: [SITE.social.facebook, SITE.social.instagram],
    })),
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* returning visitors in the same session skip the loading curtain without a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('${INTRO_KEY}')){document.documentElement.dataset.intro='seen'}else if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.introPlaying='1'}}catch(e){}`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Gilda+Display&family=Urbanist:wght@300;400;500;600;700;800&display=swap"
        />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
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
