import { ALL_PAGES, PROPERTIES, SITE } from '@/data/site';
import { FAQS } from '@/data/faq';

export const dynamic = 'force-static';

export function GET() {
  const guide = [
    `# ${SITE.name}, Bhubaneswar, Odisha`,
    `> ${SITE.description}`,
    '## Hotels and direct reservations',
    ...PROPERTIES.map(p => [
      `### ${p.name} (${p.area})`,
      `${p.line1}, ${p.line2}, Bhubaneswar, Odisha ${p.pin}, India`,
      `Check-in at ${p.checkIn}. Check-out at ${p.checkOut}. All times are local to Bhubaneswar.`,
      `Reservations at ${p.phone} or ${p.email}.`,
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
