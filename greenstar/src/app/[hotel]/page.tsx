import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/layout/PageHeader';
import { SITE } from '@/data/site';
import { propertyPages } from '@/data/propertyPages';
import { img, photoAlt } from '@/data/assets';
import { PropertyRates } from './PropertyRates';
import s from './property.module.scss';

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
    title: { absolute: title }, description, alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE.name, type: 'website', locale: 'en_IN',
      images: [{ url: cover, alt: photoAlt(image) }] },
    twitter: { card: 'summary_large_image', title, description, images: [cover] },
  };
}

export default function PropertyPage(props: Props) {
  const { title, description, image, hotel, location, questions, url } = details(props);
  const other = propertyPages.find(p => p.hotel.slug !== hotel.slug)!;
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: title, description, inLanguage: 'en-IN',
        isPartOf: { '@id': SITE.url + '/#website' }, mainEntity: { '@id': SITE.url + '/#' + hotel.slug },
        breadcrumb: { '@id': url + '#breadcrumbs' }, hasPart: { '@id': url + '#faq' },
      },
      {
        '@type': 'BreadcrumbList', '@id': url + '#breadcrumbs',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
          { '@type': 'ListItem', position: 2, name: hotel.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage', '@id': url + '#faq', about: { '@id': SITE.url + '/#' + hotel.slug },
        mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <PageHeader eyebrow="Bhubaneswar, Odisha" title={hotel.name} image={image} lead={'Near ' + location}
        actions={<PropertyRates />} />
      <article className={s.details}>
        <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / {hotel.name}</nav>
        <h2>Staying near {location}</h2>
        <p>{hotel.about}</p>
        <div className={s.links}>
          <a href={hotel.mapsUrl}>Get directions</a>
          <a href={hotel.phoneHref}>{hotel.phone}</a>
          <a href={'mailto:' + hotel.email}>{hotel.email}</a>
        </div>
        <section id="faq">
          <h2>Plan your stay</h2>
          {questions.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </section>
        <Link href={other.path}>Explore {other.hotel.name} near {other.location}</Link>
      </article>
    </>
  );
}
