import type { ReactNode } from 'react';
import { FULL_ADDRESS, SITE } from '@infra/config/hotel.config';
import { ALL_PAGES } from '@infra/config/routes.config';
import { whatsappLink } from '@infra/messaging/whatsapp.adapter';
import { Cursor } from '@shared/motion/Cursor/Cursor';
import { ScrollProgress } from '@shared/motion/ScrollProgress/ScrollProgress';
import { FloatingActions } from '@shared/shell/FloatingActions/FloatingActions';
import { Footer } from '@shared/shell/Footer/Footer';
import { AppNavbar, AppPreloader } from './chrome/AppChrome';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AppPreloader />
      <ScrollProgress />
      <Cursor />
      <AppNavbar />
      <main>{children}</main>
      <Footer
        brandName={SITE.name}
        logoSrc={SITE.logoUrl}
        shortName={SITE.shortName}
        tagline={SITE.tagline}
        whatsappHref={whatsappLink(`Hello ${SITE.name}, I would like to enquire about a stay.`)}
        pages={ALL_PAGES}
        mapsUrl={SITE.mapsUrl}
        address={FULL_ADDRESS}
        phone={SITE.phone}
        phoneHref={SITE.phoneHref}
        credit={
          <>
            Designed and Developed By{' '}
            <a href="https://credencesoft.in/" target="_blank" rel="noopener noreferrer">
              CredenceSoft
            </a>
            , Powered By{' '}
            <a href="https://bookonepms.com/" target="_blank" rel="noopener noreferrer">
              BookOne
            </a>
            .
          </>
        }
      />
      <FloatingActions
        whatsappHref={whatsappLink(`Hello ${SITE.name}, I would like to know more about rooms and rates.`)}
      />
    </>
  );
}
