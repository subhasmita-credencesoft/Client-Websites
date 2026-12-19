import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { Contact } from '@/components';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildHotelSchema,
} from '@/utils/seo';

const ContactPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Contact Us | Hotel Pearl Paradise Puri"
        description="Contact Hotel Pearl Paradise — Sea Beach Road, Sipasarubali, Baliapanda, Puri, Odisha 752002. Email reservations@hotelpearlparadise.in for reservations and directions."
        path="/contact"
        image="/homehero1.jpg"
        schemas={[
          buildHotelSchema(),
          buildFaqSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHeader label="Contact" title="Get in Touch" image="/homehero1.jpg" />
      <Contact />
    </>
  );
};

export default ContactPage;
