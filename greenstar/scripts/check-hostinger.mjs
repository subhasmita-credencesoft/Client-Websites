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
assert(read('rooms/index.txt').length);
const pages = readdirSync(root, { withFileTypes: true })
  .filter(d => d.isDirectory() && !['404', 'room'].includes(d.name) && existsSync(path.join(root,d.name,'index.html')))
  .map(d => origin + '/' + d.name + '/');
assert.deepEqual([...urls].sort(), [origin + '/', ...pages].sort());
const titles = new Set();
const descriptions = new Set();
for (const url of urls) {
  const html = read(new URL(url).pathname.slice(1) + 'index.html');
  assert(html.includes('rel="canonical" href="' + url + '"'), 'Canonical ' + url);
  assert(html.includes('property="og:url" content="' + url + '"'), 'Social URL ' + url);
  assert(!html.includes('noindex'), url);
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
  for (const hotel of hotels) {
    assert(guide.includes(hotel.address.postalCode) && guide.includes(hotel.telephone));
    assert(guide.includes(hotel.potentialAction.target));
    assert(existsSync(path.join(root, decodeURIComponent(new URL(hotel.image).pathname))));
  }
  if (url.endsWith('/faq/')) {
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
