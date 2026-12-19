import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { Amenities } from '@/components';
import { buildBreadcrumbSchema, buildHotelSchema } from '@/utils/seo';

const AmenitiesPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Amenities & Facilities | Hotel Pearl Paradise Puri"
        description="Hotel Pearl Paradise facilities — air conditioning, free Wi-Fi, LED TV, hot water, power backup, parking, room service and 24/7 security in Baliapanda, Puri."
        path="/amenities"
        image="/homehero3.jpg"
        schemas={[
          buildHotelSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Amenities', path: '/amenities' },
          ]),
        ]}
      />
      <PageHeader label="Amenities" title="Our Facilities" image="/homehero3.jpg" />
      <Amenities />
    </>
  );
};

export default AmenitiesPage;
