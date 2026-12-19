import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { Rooms } from '@/components';
import { buildBreadcrumbSchema, buildHotelSchema } from '@/utils/seo';

const RoomsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Rooms & Rates | Hotel Pearl Paradise Puri"
        description="Explore AC rooms at Hotel Pearl Paradise — Classic Room, Premium Room and Deluxe Room with private bathrooms, hot water, and free Wi-Fi near Puri Beach."
        path="/rooms"
        image="/room2.jpg"
        schemas={[
          buildHotelSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Rooms', path: '/rooms' },
          ]),
        ]}
      />
      <PageHeader label="Rooms" title="Our Rooms" image="/homehero1.jpg" />
      <Rooms />
    </>
  );
};

export default RoomsPage;
