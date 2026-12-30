import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.argv[2] || fileURLToPath(new URL('../out/', import.meta.url)));
const read = file => readFileSync(path.join(root, file), 'utf8');
const origin = 'https://www.thegreenstarinn.com';
const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const guide = read('llms.txt');
const robots = read('robots.txt');
assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
assert(robots.includes('Allow: /'));
assert(read('.htaccess').includes('DirectoryIndex index.html'));
assert(read('404.html').includes('noindex'));
assert(read('room/index.html').includes('noindex'));
assert(read('the-greenstar-inn/room/index.html').includes('noindex'));
assert(read('the-greenstar-inn-premium/room/index.html').includes('noindex'));
assert(read('rooms/index.txt').length);

function collectPages(dir, rel = '') {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (['_next', 'images', '404'].includes(entry.name)) continue;
    const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.name === 'room') continue;
    const full = path.join(dir, entry.name);
    if (existsSync(path.join(full, 'index.html'))) found.push(`${origin}/${nextRel}/`);
    found.push(...collectPages(full, nextRel));
  }
  return found;
}

const pages = collectPages(root);
assert.deepEqual([...urls].sort(), [`${origin}/`, ...pages].sort());
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const html = read(new URL(url).pathname.slice(1) + 'index.html');
  assert(html.includes('rel="canonical" href="' + url + '"'), 'Canonical ' + url);
  assert(html.includes('property="og:url" content="' + url + '"'), 'Social URL ' + url);
  assert(!html.includes('noindex'), url);
  for (const icon of ['favicon.ico', 'favicon-32.png', 'apple-touch-icon.png']) {
    assert(html.includes('href="/' + icon + '"'), 'Missing ' + icon + ' on ' + url);
  }
  assert(!html.includes('checkinDay='), 'Build-time booking date in ' + url);
  assert(guide.includes('](' + url + ')'), 'Missing guide link ' + url);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && description, url);
  titles.add(title);
  descriptions.add(description);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)].map(m => JSON.parse(m[1]));
  const hotels = schemas.flatMap(s => s['@graph'] || []).filter(n => n['@type'] === 'Hotel');
  assert.equal(hotels.length, 2);
  assert.equal(new Set(hotels.map(h => h.url)).size, 2);
  for (const hotel of hotels) {
    assert(urls.includes(hotel.url), 'Hotel missing from sitemap ' + hotel.url);
    if (url.startsWith(hotel.url)) {
      const graph = schemas.flatMap(s => s['@graph'] || []);
      const page = graph.find(n => n['@type'] === 'WebPage');
      assert.equal(page.mainEntity['@id'], hotel['@id'], 'WebPage mainEntity ' + url);
      const crumbs = graph.find(n => n['@type'] === 'BreadcrumbList');
      assert.equal(crumbs.itemListElement.at(-1).item, url, 'Breadcrumb ' + url);
      const slug = hotel['@id'].split('#')[1];
      if (hotel.url === url) {
        assert.equal(hotel.mainEntityOfPage['@id'], page['@id']);
        assert(html.includes('property="og:image" content="' + hotel.image + '"'));
      }
      if (url.endsWith('/faq/')) {
        const faq = schemas.find(s => s['@type'] === 'FAQPage');
        assert.equal(faq.about['@id'], hotel['@id']);
        assert(faq.mainEntity.length > 0);
      }
      assert(html.includes(`/${slug}/rooms/`), 'Missing scoped rooms link in ' + url);
    }
    assert(guide.includes(hotel.address.postalCode) && guide.includes(hotel.telephone));
    assert(guide.includes(hotel.potentialAction.target));
    assert(existsSync(path.join(root, decodeURIComponent(new URL(hotel.image).pathname))));
  }
  if (url === `${origin}/faq/`) {
    const faq = schemas.find(s => s['@type'] === 'FAQPage');
    assert(faq.mainEntity.length && faq.mainEntity.every(q => guide.includes(q.name) && guide.includes(q.acceptedAnswer.text)));
  }
  for (const [,ref] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const target = decodeURIComponent(new URL(ref, origin).pathname);
    assert(existsSync(path.join(root, target)), url + ' missing ' + target);
  }
}
assert.equal(titles.size, urls.length);
assert.equal(descriptions.size, urls.length);
for (const file of readdirSync(path.join(root, 'images/greenstar-avif'), { recursive: true })) {
  if (file.endsWith('.avif')) assert(existsSync(path.join(root, 'images/thumbs/greenstar-avif', file)), 'Missing thumbnail for ' + file);
}
console.log('Verified ' + urls.length + ' sitemap pages, metadata, local links, hotel and FAQ data, robots.txt and llms.txt.');
