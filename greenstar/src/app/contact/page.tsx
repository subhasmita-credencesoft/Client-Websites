import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactDetails } from '@/components/contact/ContactDetails';
import { EnquiryForm } from '@/components/contact/EnquiryForm';
import { LocationSection } from '@/components/sections/LocationSection';
import s from './contact.module.scss';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Call, visit or send an enquiry to The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        propertyAware
        image="slide1"
        position="62%"
        eyebrow="Get in touch"
        title="Contact us"
        lead="Questions about rooms, rates or getting here? Call the front desk or send us a message."
      />
      <section className={s.grid}>
        <ContactDetails />
        <EnquiryForm />
      </section>
      <LocationSection />
    </>
  );
}
