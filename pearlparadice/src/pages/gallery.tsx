import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { Gallery } from '@/components';
import { buildBreadcrumbSchema, buildHotelSchema } from '@/utils/seo';

const GalleryPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Gallery | Hotel Pearl Paradise Puri"
        description="Photo gallery of Hotel Pearl Paradise — rooms, lobby, and the beautiful Puri Beach shoreline near our hotel in Baliapanda, Puri."
        path="/gallery"
        image="/homehero3.jpg"
        schemas={[
          buildHotelSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Gallery', path: '/gallery' },
          ]),
        ]}
      />
      <PageHeader label="Gallery" title="Our Gallery" image="/homehero3.jpg" />
      <Gallery />
    </>
  );
};

export default GalleryPage;
