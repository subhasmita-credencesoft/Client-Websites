import { pageMetadata } from '@/lib/pageMetadata';
import { PageHeader } from '@/components/layout/PageHeader';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { SITE } from '@/data/site';
import { FAQS } from '@/data/faq';

export const metadata = pageMetadata(
  '/faq/',
  'Hotel policies and FAQs',
  'Check arrival and departure times, parking, guest policies and booking options for both Greenstar hotels in Bhubaneswar.',
);

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': SITE.url + '/faq/#faq',
  url: SITE.url + '/faq/',
  inLanguage: 'en-IN',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHeader
        propertyAware
        image="slide3"
        position="40%"
        eyebrow="Good to know"
        title="Questions, answered"
        lead="Rates, check-in, ID and more. Still stuck? Call the front desk."
      />
      <FaqSection heading={false} />
      <CtaBand />
    </>
  );
}
