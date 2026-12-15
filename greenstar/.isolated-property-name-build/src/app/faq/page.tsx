import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { FAQS } from '@/data/faq';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about rooms, rates, check-in, ID and getting to The Greenstar Inn, Bhubaneswar.',
  alternates: { canonical: '/faq/' },
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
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
