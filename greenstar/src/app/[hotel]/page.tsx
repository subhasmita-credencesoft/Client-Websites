import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HomePage from '@/app/page';
import { SITE } from '@/data/site';
import { propertyPages } from '@/data/propertyPages';
import { img, photoAlt } from '@/data/assets';

export const dynamicParams = false;
export const generateStaticParams = () => propertyPages.map(({ hotel }) => ({ hotel: hotel.slug }));
type Props = { params: { hotel: string } };

function details({ params }: Props) {
  const page = propertyPages.find(p => p.hotel.slug === params.hotel);
  if (!page) notFound();
  return { ...page, url: SITE.url + page.path };
}

export function generateMetadata(props: Props): Metadata {
  const { title, description, image, url } = details(props);
  const cover = SITE.url + img(image, 1200);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      type: 'website',
      locale: 'en_IN',
      images: [{ url: cover, alt: photoAlt(image) }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [cover] },
  };
}

export default function PropertyPage(props: Props) {
  const { title, description, hotel, url } = details(props);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: title,
        description,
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
          { '@type': 'ListItem', position: 2, name: hotel.name, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <HomePage />
    </>
  );
}
