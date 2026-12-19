import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import Events from '@/components/Events';

const EventsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Events & Celebrations | Hotel Pearl Paradise Puri"
        description="Host weddings, corporate retreats, birthday celebrations, and Jagannath pilgrimage packages at Hotel Pearl Paradise near Puri Beach."
        path="/events"
        image="/homehero1.jpg"
        noindex
      />
      <PageHeader label="Events" title="Events & Celebrations" image="/homehero1.jpg" />
      <Events />
    </>
  );
};

export default EventsPage;
