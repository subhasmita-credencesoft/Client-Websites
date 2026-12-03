import type { GetStaticProps, NextPage } from 'next';
import { Seo } from '@/seo';
import { Hero } from '@/modules/home';
import { DualPath } from '@/modules/home';
import { Highlights } from '@/modules/home';
import { VenueCapacity } from '@/modules/events';
import { RoomPreview } from '@/modules/home';
import { LocationAdvantage } from '@/modules/location';
import { Testimonials } from '@/modules/home';
import { LeadMagnet } from '@/modules/home';
import { FaqSection } from '@/shared';
import { HOME_FAQS } from '@/shared';
import { ROOMS } from '@/modules/stay';
import { VENUES } from '@/modules/events';
import { TESTIMONIALS } from '@/shared';
import { SITE } from '@/config';
import {
  createEventVenueSchema,
  createFaqSchema,
  createHotelSchema,
  createOrganizationSchema,
} from '@/seo';
import { RoomCategory, Venue, Testimonial } from '@/types';

interface HomePageProps {
  rooms: RoomCategory[];
  venues: Venue[];
  testimonials: Testimonial[];
}

const HomePage: NextPage<HomePageProps> = ({ rooms, venues, testimonials }) => {
  const organizationSchema = createOrganizationSchema();
  const hotelSchema = createHotelSchema();
  const eventVenueSchema = createEventVenueSchema();
  const faqSchema = createFaqSchema(HOME_FAQS);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.domain,
        description: SITE.description,
      },
      organizationSchema,
      hotelSchema,
      eventVenueSchema,
      faqSchema,
    ].map(({ '@context': _ctx, ...rest }) => rest),
  };

  return (
    <>
      <Seo
        title="Baibhab Resorts & Conventions — Bhubaneswar & Cuttack"
        description="Resort, banquet halls, wedding lawns, and guest rooms at Phulnakhara on NH-16 between Bhubaneswar and Cuttack. Host up to 1,500+ guests or book a restful stay."
        path="/"
        keywords="resort in phulnakhara, banquet hall bhubaneswar cuttack, wedding venue phulnakhara, resort near sum hospital phulnakhara, baibhab resorts, corporate event venue cuttack bhubaneswar, marriage lawn odisha"
        jsonLd={jsonLd}
      />
      <Hero />
      <DualPath />
      <Highlights />
      <VenueCapacity venues={venues} />
      <RoomPreview rooms={rooms} />
      <LocationAdvantage />
      <Testimonials testimonials={testimonials} />
      <FaqSection
        items={HOME_FAQS}
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        subtitle="Quick answers about stays, weddings and events at Baibhab Resorts & Conventions."
      />
      <LeadMagnet />
    </>
  );
};

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  return {
    props: {
      rooms: ROOMS,
      venues: VENUES,
      testimonials: TESTIMONIALS,
    },
  };
};

export default HomePage;
