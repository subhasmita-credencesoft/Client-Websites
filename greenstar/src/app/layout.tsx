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
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon', sizes: '16x16 32x32 48x48 64x64' },
      { url: '/favicon-32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: { url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  },
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, Bhubaneswar | Airport & SUM Hospital hotels`,
    template: `%s | ${SITE.name}, Bhubaneswar`,
  },
  description: 'Compare The Greenstar Inn near Bhubaneswar Airport and The Greenstar Inn Premium near SUM Hospital. View live rooms, facilities, rates and availability for both hotels.',
  keywords: ['The Greenstar Inn', 'The Greenstar Inn Premium', 'hotel near Bhubaneswar airport', 'hotel near SUM Hospital Bhubaneswar', 'budget hotel Bhubaneswar', 'Odisha'],
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name}, Bhubaneswar | Airport & SUM Hospital hotels`,
    description: 'Two comfortable Bhubaneswar hotels: one near the airport and one near SUM Hospital.',
    locale: 'en_IN',
    url: `${SITE.url}/`,
    images: [{ url: img('airportFront:2', 1200), alt: `${SITE.name}, Airport Road, Bhubaneswar` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name}, Bhubaneswar | Airport & SUM Hospital hotels`,
    description: 'Two comfortable Bhubaneswar hotels: one near the airport and one near SUM Hospital.',
    images: [img('airportFront:2', 1200)],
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

function hotelTime(value: string) {
  const [clock, period] = value.split(' ');
  const [hour, minute] = clock.split(':');
  const hours = Number(hour) % 12 + (period === 'PM' ? 12 : 0);
  return String(hours).padStart(2, '0') + ':' + minute + ':00+05:30';
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      publisher: { '@id': `${SITE.url}/#organization` },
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
      description: p.about,
      checkinTime: hotelTime(p.checkIn),
      checkoutTime: hotelTime(p.checkOut),
      telephone: p.phone,
      email: p.email,
      url: `${SITE.url}/${p.slug}/`,
      mainEntityOfPage: { '@id': `${SITE.url}/${p.slug}/#page` },
      logo: `${SITE.url}${img('logo', 207)}`,
      image: `${SITE.url}${img(index === 0 ? 'airportFront:2' : 'propPremium', 1200)}`,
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
      potentialAction: {
        '@type': 'ReserveAction',
        target: p.bookingEngineUrl,
      },
      hasMap: p.mapsUrl,
    })),
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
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
