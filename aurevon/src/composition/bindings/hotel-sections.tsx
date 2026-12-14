import type { ReactNode } from 'react';
import type { AssetKey } from '@domain/ports/assets.port';
import { AboutStory } from '@features/about';
import { ContactDetails, LocationSection } from '@features/contact';
import { ATTRACTIONS, EXPERIENCES, ExperienceRows, ExploreSection, HowToReach } from '@features/discovery';
import { FaqSection, getFaqs } from '@features/faq';
import { PACKAGES, PackagesSection } from '@features/packages';
import { GuestFeedback, PlatformRatings } from '@features/reviews';
import { bg, img } from '@infra/assets/asset.adapter';
import { FULL_ADDRESS, SITE } from '@infra/config/hotel.config';
import { whatsappLink, whatsappMessaging } from '@infra/messaging/whatsapp.adapter';
import { CtaBand } from '@shared/ui/CtaBand/CtaBand';
import { PageHeader } from '@shared/ui/PageHeader/PageHeader';
import { ParallaxBand } from '@shared/ui/ParallaxBand/ParallaxBand';

export function AppPageHeader({
  image = 'slide1',
  position,
  eyebrow,
  title,
  lead,
  actions,
}: {
  image?: AssetKey;
  position?: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <PageHeader
      backgroundImage={bg(image, 2400)}
      position={position}
      eyebrow={eyebrow}
      title={title}
      lead={lead}
      actions={actions}
    />
  );
}

export function AppParallaxBand({
  image = 'slide1',
  width = 2400,
  position,
  eyebrow,
  quote,
  note,
}: {
  image?: AssetKey;
  width?: number;
  position?: string;
  eyebrow?: string;
  quote: string;
  note?: string;
}) {
  return (
    <ParallaxBand
      backgroundImage={bg(image, width)}
      position={position}
      eyebrow={eyebrow}
      quote={quote}
      note={note}
    />
  );
}

export function AppCtaBand() {
  return (
    <CtaBand
      backgroundImage={bg('slide2', 1200)}
      heading={`Plan your stay in ${SITE.address.city}`}
      description="Call the front desk, WhatsApp or send an enquiry. We will confirm availability and the best rate for your dates."
      phone={SITE.phone}
      phoneHref={SITE.phoneHref}
      secondaryHref="/contact"
      secondaryLabel="Send an enquiry"
    />
  );
}

export function AppPackagesSection({ showAll, heading }: { showAll?: boolean; heading?: boolean }) {
  const items = PACKAGES.map((pkg) => ({
    ...pkg,
    backgroundImage: bg(pkg.image, pkg.width),
    ctaHref: SITE.bookingEngineUrl,
  }));
  return <PackagesSection items={items} showAll={showAll} heading={heading} />;
}

export function AppExploreSection({ limit, showAll, title }: { limit?: number; showAll?: boolean; title?: string }) {
  const items = ATTRACTIONS.map((a) => ({
    ...a,
    imageUrl: img(a.imageKey, a.imageWidth),
  }));
  return <ExploreSection items={items} limit={limit} showAll={showAll} title={title} />;
}

export function AppExperienceRows() {
  const items = EXPERIENCES.map((item) => ({
    ...item,
    backgroundImage: bg(item.image, item.width >= 2400 ? 1200 : item.width),
  }));
  return <ExperienceRows items={items} />;
}

export function AppFaqSection({ limit, heading }: { limit?: number; heading?: boolean }) {
  return <FaqSection items={getFaqs(SITE.phone)} limit={limit} heading={heading} />;
}

export function AppLocationSection() {
  return (
    <LocationSection
      hotelName={SITE.name}
      line1={SITE.address.line1}
      plusCode={SITE.plusCode}
      fullAddress={FULL_ADDRESS}
      mapsUrl={SITE.mapsUrl}
      phone={SITE.phone}
      phoneHref={SITE.phoneHref}
    />
  );
}

export function AppGuestFeedback() {
  return <GuestFeedback mapsUrl={SITE.mapsUrl} />;
}

export function AppPlatformRatings() {
  const platforms = [
    { name: 'Google Maps', score: 'Reviews', text: 'Directions, photos and guest reviews.', href: SITE.mapsUrl },
    { name: 'Call us', score: 'Call', text: 'Speak to the front desk about rates and dates.', href: SITE.phoneHref },
    {
      name: 'BookOne Direct',
      score: 'Book',
      text: 'Reserve directly through our online booking engine.',
      href: SITE.bookingEngineUrl,
    },
  ];
  return <PlatformRatings platforms={platforms} mapsUrl={SITE.mapsUrl} />;
}

export function AppAboutStory() {
  return <AboutStory mainPhotoBg={bg('room1', 1400)} accentPhotoBg={bg('room5', 1400)} />;
}

export function AppContactDetails() {
  return (
    <ContactDetails
      phone={SITE.phone}
      phoneHref={SITE.phoneHref}
      mapsUrl={SITE.mapsUrl}
      fullAddress={FULL_ADDRESS}
    />
  );
}

export function AppHowToReach() {
  return <HowToReach hotelName={SITE.name} fullAddress={FULL_ADDRESS} mapsUrl={SITE.mapsUrl} />;
}
