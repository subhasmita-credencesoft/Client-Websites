import type { ReactNode } from 'react';
import '@shared/styles/globals.scss';
import { AppShell } from '@composition/AppShell';
import { Providers } from '@composition/Providers';
import { INTRO_KEY } from '@domain/ports/storage.port';
import { buildHotelJsonLd } from '@infra/seo/jsonld.builder';
import { ROOT_METADATA, ROOT_VIEWPORT } from '@infra/seo/metadata.builder';

export const metadata = ROOT_METADATA;
export const viewport = ROOT_VIEWPORT;

const structuredData = buildHotelJsonLd();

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
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
