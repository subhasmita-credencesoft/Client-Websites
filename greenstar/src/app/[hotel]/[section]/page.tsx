import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROPERTIES, SITE } from '@/data/site';
import {
  ALL_PROPERTY_SECTIONS,
  isPropertySection,
  propertySectionLabel,
  propertySectionMetadata,
  renderPropertySection,
} from '@/lib/propertySections';

export const dynamicParams = false;

export const generateStaticParams = () =>
  PROPERTIES.flatMap((hotel) =>
    ALL_PROPERTY_SECTIONS.map((section) => ({
      hotel: hotel.slug,
      section,
    })),
  );

type Props = { params: { hotel: string; section: string } };

function resolveRoute({ params }: Props) {
  const hotel = PROPERTIES.find((item) => item.slug === params.hotel);
  if (!hotel || !isPropertySection(params.section)) notFound();
  return { hotel, section: params.section };
}

export function generateMetadata(props: Props): Metadata {
  const { hotel, section } = resolveRoute(props);
  return propertySectionMetadata(hotel, section);
}

export default function PropertySectionPage(props: Props) {
  const { hotel, section } = resolveRoute(props);
  const url = `${SITE.url}/${hotel.slug}/${section}/`;
  const label = propertySectionLabel(section);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: `${label} | ${hotel.name}`,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE.url}/#website` },
        mainEntity: { '@id': `${SITE.url}/#${hotel.slug}` },
        breadcrumb: { '@id': `${url}#breadcrumbs` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` },
          { '@type': 'ListItem', position: 2, name: hotel.name, item: `${SITE.url}/${hotel.slug}/` },
          { '@type': 'ListItem', position: 3, name: label, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      {renderPropertySection(hotel, section)}
    </>
  );
}
