import type { Metadata } from 'next';
import { PageHeader } from '@/components/layout/PageHeader';
import { FaqSection } from '@/components/sections/FaqSection';
import { CtaBand } from '@/components/sections/CtaBand';
import { FAQS } from '@/data/faq';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about rooms, check-in, parking, children, the Jagannath Temple and getting to Hotel Aradhya, Puri.',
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
        image="interior1"
        position="40%"
        eyebrow="Good to know"
        title="Questions, answered"
        lead="Check-in, children, parking, the temple and more. Still stuck? Call the front desk."
      />
      <FaqSection heading={false} />
      <CtaBand />
    </>
  );
}
