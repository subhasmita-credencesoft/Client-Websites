import { AppCtaBand, AppFaqSection, AppPageHeader } from '@composition/bindings/hotel-sections';
import { getFaqs } from '@features/faq';
import { SITE } from '@infra/config/hotel.config';
import { buildFaqJsonLd } from '@infra/seo/jsonld.builder';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

export const metadata = buildPageMetadata({
  title: 'FAQ',
  description: 'Answers about rooms, rates, check-in, ID and getting to Aurevon Grand Hotel, Bhubaneswar.',
  path: '/faq',
});

const faqLd = buildFaqJsonLd(getFaqs(SITE.phone));

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <AppPageHeader
        image="slide3"
        position="22%"
        eyebrow="Good to know"
        title="Questions, answered"
        lead="Rates, check-in, ID and more. Still stuck? Call the front desk."
      />
      <AppFaqSection heading={false} />
      <AppCtaBand />
    </>
  );
}
