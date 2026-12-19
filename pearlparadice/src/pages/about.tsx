import React from 'react';
import SeoHead from '@/components/SeoHead';
import PageHeader from '@/components/PageHeader';
import { About } from '@/components';
import { buildBreadcrumbSchema, buildHotelSchema } from '@/utils/seo';

const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Us | Hotel Pearl Paradise Puri"
        description="Hotel Pearl Paradise is a comfortable, value-focused hotel on Sea Beach Road, Baliapanda — minutes from Puri Beach and 3.5 km from Shree Jagannath Temple."
        path="/about"
        image="/homehero1.jpg"
        schemas={[
          buildHotelSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <PageHeader label="About" title="About Hotel Pearl Paradise" image="/homehero1.jpg" />
      <About />
    </>
  );
};

export default AboutPage;
