import { AppContactDetails, AppLocationSection, AppPageHeader } from '@composition/bindings/hotel-sections';
import { EnquiryForm } from '@features/contact';
import { buildPageMetadata } from '@infra/seo/metadata.builder';
import s from './contact.module.scss';

export const metadata = buildPageMetadata({
  title: 'Contact Us',
  description: 'Call, visit or send an enquiry to Aurevon Grand Hotel, AIIMS Road, Bhubaneswar.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <AppPageHeader
        image="slide1"
        position="62%"
        eyebrow="Get in touch"
        title="Contact us"
        lead="Questions about rooms, rates or getting here? Call the front desk or send us a message."
      />
      <section className={s.grid}>
        <AppContactDetails />
        <EnquiryForm />
      </section>
      <AppLocationSection />
    </>
  );
}
