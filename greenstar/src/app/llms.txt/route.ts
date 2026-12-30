import { ALL_PAGES, SITE } from '@/data/site';
import { propertyPages } from '@/data/propertyPages';
import { FAQS } from '@/data/faq';
import { INDEXABLE_PROPERTY_SECTIONS } from '@/lib/propertySections';

export const dynamic = 'force-static';

export function GET() {
  const guide = [
    `# ${SITE.name}, Bhubaneswar, Odisha`,
    `> ${SITE.description}`,
    '## Hotels and direct reservations',
    ...propertyPages.map(({ hotel: p, path, questions }) => [
      `### ${p.name} (${p.area})`,
      `- [${p.name} home](${SITE.url}${path})`,
      ...INDEXABLE_PROPERTY_SECTIONS.map((section) => `- [${p.name} ${section}](${SITE.url}/${p.slug}/${section}/)`),
      p.about,
      ...questions.map(({ q, a }) => q + ' ' + a),
      `- [Book ${p.name}](${p.bookingEngineUrl})`,
      `- [Find ${p.name} on Google Maps](${p.mapsUrl})`,
    ].join('\n')),
    `Corporate reservations at ${SITE.phone2}.`,
    '## Common questions',
    ...FAQS.map(({ q, a }) => `### ${q}\n${a}`),
    '## Website',
    ALL_PAGES.map(({ href, label, blurb }) =>
      `- [${label}](${SITE.url}${href === '/' ? '/' : href + '/'}) - ${blurb}`
    ).join('\n'),
    `- [XML sitemap](${SITE.url}/sitemap.xml)`,
  ].join('\n\n');
  return new Response(guide + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
