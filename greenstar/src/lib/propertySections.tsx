import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { img, photoAlt, type AssetKey } from '@/data/assets';
import { faqsForProperty } from '@/data/faq';
import { SITE, type Property } from '@/data/site';
import { PageHeader } from '@/components/layout/PageHeader';
import { RoomsHero } from '@/components/rooms/RoomsHero';
import { LiveRooms } from '@/components/rooms/LiveRooms';
import { RoomDetailsClient } from '@/components/rooms/RoomDetailsClient';
import { ParallaxBand } from '@/components/sections/ParallaxBand';
import { FacilitiesGrid } from '@/components/sections/FacilitiesGrid';
import { FacilitiesPageHero } from '@/components/sections/FacilitiesPageHero';
import { Highlights } from '@/components/sections/Highlights';
import { CtaBand } from '@/components/sections/CtaBand';
import { ExperienceRows } from '@/components/sections/ExperienceRows';
import { StorySection } from '@/components/sections/StorySection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { ExploreSection } from '@/components/sections/ExploreSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { HowToReach } from '@/components/sections/HowToReach';
import { PlatformRatings } from '@/components/sections/PlatformRatings';
import { GuestFeedback } from '@/components/sections/GuestFeedback';
import { FaqSection } from '@/components/sections/FaqSection';
import { AboutStory } from '@/components/sections/AboutStory';
import { ContactDetails } from '@/components/contact/ContactDetails';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import contactStyles from '@/app/contact/contact.module.scss';
import galleryStyles from '@/app/gallery/gallery.module.scss';

export const INDEXABLE_PROPERTY_SECTIONS = [
  'rooms',
  'experiences',
  'gallery',
  'facilities',
  'packages',
  'where-to-go',
  'how-to-reach',
  'reviews',
  'faq',
  'about',
  'contact',
] as const;

export const ALL_PROPERTY_SECTIONS = [...INDEXABLE_PROPERTY_SECTIONS, 'room'] as const;

export type PropertySectionSlug = (typeof ALL_PROPERTY_SECTIONS)[number];

interface SectionMeta {
  label: string;
  title: (hotel: Property, location: string) => string;
  description: (hotel: Property, location: string) => string;
  noindex?: boolean;
}

const SECTION_META: Record<PropertySectionSlug, SectionMeta> = {
  rooms: {
    label: 'Rooms',
    title: (h, loc) => `Rooms and live rates | ${h.name}, ${loc}`,
    description: (h, loc) => `Check live room availability, nightly rates and rate plans at ${h.name} near ${loc}, Bhubaneswar.`,
  },
  experiences: {
    label: 'Experiences',
    title: (h, loc) => `Local experiences | ${h.name}, ${loc}`,
    description: (h, loc) => `Caves, temples, Wonderla, Puri, Konark and local outings curated for guests staying at ${h.name} near ${loc}, Bhubaneswar.`,
  },
  gallery: {
    label: 'Gallery',
    title: (h, loc) => `Hotel and room photos | ${h.name}, ${loc}`,
    description: (h, loc) => `Browse room interiors, facilities and surrounding sights at ${h.name} near ${loc}, Bhubaneswar.`,
  },
  facilities: {
    label: 'Facilities',
    title: (h, loc) => `Hotel facilities | ${h.name}, ${loc}`,
    description: (h, loc) => `Explore free Wi-Fi, parking, AC rooms, dining, power backup and guest services at ${h.name} near ${loc}, Bhubaneswar.`,
  },
  packages: {
    label: 'Packages',
    title: (h, loc) => `Stay packages | ${h.name}, ${loc}`,
    description: (h, loc) => `Flexible stay packages for business, family and long stays at ${h.name} near ${loc}, Bhubaneswar.`,
  },
  'where-to-go': {
    label: 'Where to go',
    title: (h, loc) => `Places to visit | ${h.name}, ${loc}`,
    description: (h, loc) => `Sightseeing distances and directions from ${h.name} near ${loc} to Khandagiri Caves, Lingaraj Temple, Dhauli, Puri and Konark.`,
  },
  'how-to-reach': {
    label: 'How to reach',
    title: (h, loc) => `Directions and arrival | ${h.name}, ${loc}`,
    description: (h, loc) => `Reach ${h.name} (${h.line1}, ${h.line2}, Bhubaneswar ${h.pin}) by air, rail or road.`,
  },
  reviews: {
    label: 'Reviews',
    title: (h, loc) => `Guest reviews | ${h.name}, ${loc}`,
    description: (h, loc) => `Guest ratings and review highlights for ${h.name} near ${loc}, Bhubaneswar.`,
  },
  faq: {
    label: 'FAQ',
    title: (h, loc) => `Hotel policies and FAQs | ${h.name}, ${loc}`,
    description: (h, loc) => `Check-in (${h.checkIn}), check-out (${h.checkOut}), parking, guest policies and booking FAQs for ${h.name}, Bhubaneswar.`,
  },
  about: {
    label: 'About',
    title: (h, loc) => `About the hotel | ${h.name}, ${loc}`,
    description: (h, loc) => `Learn about ${h.name} near ${loc} in Bhubaneswar: comfort, amenities, location and direct reservations.`,
  },
  contact: {
    label: 'Contact Us',
    title: (h, loc) => `Contact and address | ${h.name}, ${loc}`,
    description: (h, loc) => `Call ${h.phone}, email ${h.email}, or get directions to ${h.name} (${h.line1}, Bhubaneswar ${h.pin}).`,
  },
  room: {
    label: 'Room details',
    title: (h, loc) => `Room details and live rates | ${h.name}, ${loc}`,
    description: (h, loc) => `View room facilities, photos, live availability and HotelMate rate plans at ${h.name} near ${loc}, Bhubaneswar.`,
    noindex: true,
  },
};

export function isPropertySection(value: string): value is PropertySectionSlug {
  return (ALL_PROPERTY_SECTIONS as readonly string[]).includes(value);
}

export function propertyLocationLabel(hotel: Property): string {
  return hotel.slug === 'the-greenstar-inn-premium' ? 'SUM Hospital' : 'Bhubaneswar Airport';
}

export function propertyCoverAsset(hotel: Property): AssetKey {
  return hotel.slug === 'the-greenstar-inn-premium' ? 'propPremium' : 'airportFront:2';
}

export function propertySectionMetadata(hotel: Property, section: PropertySectionSlug): Metadata {
  const meta = SECTION_META[section];
  const location = propertyLocationLabel(hotel);
  const title = meta.title(hotel, location);
  const description = meta.description(hotel, location);
  const path = `/${hotel.slug}/${section}/`;
  const url = new URL(path, SITE.url).href;
  const coverKey = propertyCoverAsset(hotel);
  const cover = new URL(img(coverKey, 1200), SITE.url).href;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: 'en_IN',
      url,
      title,
      description,
      images: [{ url: cover, alt: photoAlt(coverKey) }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [cover],
    },
    ...(meta.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

export function propertySectionLabel(section: PropertySectionSlug): string {
  return SECTION_META[section].label;
}

export function renderPropertySection(hotel: Property, section: PropertySectionSlug): ReactNode {
  const isPremium = hotel.slug === 'the-greenstar-inn-premium';
  switch (section) {
    case 'rooms':
      return (
        <>
          <RoomsHero />
          <LiveRooms />
          <ParallaxBand
            image="hotel3"
            width={1400}
            eyebrow={`${hotel.name} · Bhubaneswar`}
            quote="Choose the stay that brings you closer to what matters."
            note="Free Wi-Fi, free parking, air-conditioned rooms and an in-house restaurant."
          />
          <FacilitiesGrid />
          <CtaBand />
        </>
      );
    case 'experiences':
      return (
        <>
          <PageHeader
            image="khandagiri"
            position="45%"
            eyebrow="Things to do"
            title="Experience Bhubaneswar"
            lead={`Explore Bhubaneswar’s caves, temples, parks and coast from ${hotel.name}. Ask the front desk for current travel routes and dining details.`}
          />
          <ExperienceRows />
          <StorySection />
          <ParallaxBand image="slide2" position="55%" eyebrow="Plan it with us" quote="Tell us what you love. We will plan the rest." />
          <PackagesSection showAll />
          <CtaBand />
        </>
      );
    case 'gallery':
      return (
        <>
          <PageHeader
            propertyAware
            image="slide2"
            position="55%"
            eyebrow="Gallery"
            title="A look around"
            lead="Browse the rooms, the light and the little details. Tap any photo to open it full size."
          />
          <section className={galleryStyles.section}>
            <GalleryGrid filterable />
          </section>
          <CtaBand />
        </>
      );
    case 'facilities':
      return (
        <>
          <FacilitiesPageHero />
          <FacilitiesGrid />
          <Highlights />
          <CtaBand />
        </>
      );
    case 'packages':
      return (
        <>
          <PageHeader
            propertyAware
            image="propPremium"
            position="50%"
            eyebrow="Stay packages"
            title="Stays for every trip"
            lead="A work trip, a family visit, a long stay or an event: tell us your dates and we will find the best rate."
          />
          <PackagesSection heading={false} />
          <FaqSection limit={4} />
          <CtaBand />
        </>
      );
    case 'where-to-go':
      return (
        <>
          <PageHeader
            image="konark"
            position="45%"
            eyebrow="Around Bhubaneswar"
            title="Where to go"
            lead={`Explore the caves, temples, Dhauli, Nandankanan, Wonderla, Puri and Konark from ${hotel.name}. Confirm current travel times before setting out.`}
          />
          <ExploreSection title="Our favourite places" />
          <ParallaxBand
            image="dhauli"
            position="55%"
            eyebrow="Temples, caves and coast"
            quote="Temples in the morning, the coast by afternoon."
          />
          <LocationSection />
          <CtaBand />
        </>
      );
    case 'how-to-reach':
      return (
        <>
          <PageHeader
            propertyAware
            image="slide2"
            position="55%"
            eyebrow="Getting here"
            title="How to reach"
            lead={`Find ${hotel.name} at ${hotel.line1}, ${hotel.line2}, Bhubaneswar ${hotel.pin}.`}
          />
          <HowToReach />
          <LocationSection />
          <CtaBand />
        </>
      );
    case 'reviews':
      return (
        <>
          <PageHeader
            propertyAware
            image="slide1"
            position="62%"
            eyebrow="Guest reviews"
            title="Honest ratings"
            lead={`Real scores from the platforms guests use for ${hotel.name}.`}
          />
          <PlatformRatings />
          <GuestFeedback />
          <CtaBand />
        </>
      );
    case 'faq': {
      const propertyFaqs = faqsForProperty(hotel.slug);
      const url = `${SITE.url}/${hotel.slug}/faq/`;
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        about: { '@id': `${SITE.url}/#${hotel.slug}` },
        inLanguage: 'en-IN',
        mainEntity: propertyFaqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      };
      return (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }} />
          <PageHeader
            propertyAware
            image="slide3"
            position="40%"
            eyebrow="Good to know"
            title="Questions, answered"
            lead={`Rates, check-in (${hotel.checkIn}), ID and more for ${hotel.name}.`}
          />
          <FaqSection items={propertyFaqs} heading={false} />
          <CtaBand />
        </>
      );
    }
    case 'about':
      return (
        <>
          <PageHeader
            propertyAware
            image="slide1"
            position="62%"
            eyebrow="About us"
            title="Our story"
            lead={isPremium
              ? 'Comfortable, well-placed stays on SUM Hospital Road in Bhubaneswar.'
              : 'Comfortable, fairly priced stays about 1 km from Bhubaneswar Airport.'}
          />
          <AboutStory />
          <ParallaxBand image="slide3" position="40%" eyebrow="What we believe" quote="Good rooms, fair prices and a genuine welcome." />
          <Highlights />
          <GuestFeedback />
          <CtaBand />
        </>
      );
    case 'contact':
      return (
        <>
          <PageHeader
            propertyAware
            image="slide1"
            position="62%"
            eyebrow="Get in touch"
            title="Contact us"
            lead={`Questions about rooms, rates or getting to ${hotel.name}? Call ${hotel.phone} or send an enquiry.`}
          />
          <section className={contactStyles.grid}>
            <ContactDetails />
            <EnquiryForm />
          </section>
          <LocationSection />
        </>
      );
    case 'room':
      return <RoomDetailsClient />;
  }
}
