import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { Nearby } from '@/components';
import { buildBreadcrumbSchema, buildHotelSchema } from '@/utils/seo';

const ExplorePage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Explore Puri | Places to Visit Near Hotel Pearl Paradise"
        description="Explore Puri from Hotel Pearl Paradise — Puri Beach, Shree Jagannath Temple, Swargadwar, Puri Lighthouse, Blue Flag Beach, Gundicha Temple and Konark Sun Temple."
        path="/explore"
        image="/homehero2.jpg"
        schemas={[
          buildHotelSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Explore Puri', path: '/explore' },
          ]),
        ]}
      />
      <PageHeader label="Explore" title="Explore Puri" image="/homehero2.jpg" />
      <Nearby />
    </>
  );
};

export default ExplorePage;
