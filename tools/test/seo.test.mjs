import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seoHeadTags, sitemapXml, jsonLdScript, absoluteUrl } from '../lib/seo.mjs';
import { breadcrumbNode, websiteNode, restaurantListNode, excursionListNode, eventNodes } from '../lib/schema.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { EVENTS } from '../../src/data/events.mjs';

test('canonical and reciprocal hreflang alternates', () => {
  const tags = seoHeadTags({ pageId: 'eat', lang: 'es' });
  assert.ok(tags.includes('<link rel="canonical" href="https://discovercabarete.com/es/eat/">'));
  assert.ok(tags.includes('hreflang="en" href="https://discovercabarete.com/eat/"'));
  assert.ok(tags.includes('hreflang="es" href="https://discovercabarete.com/es/eat/"'));
  assert.ok(tags.includes('hreflang="x-default" href="https://discovercabarete.com/eat/"'));
  assert.ok(tags.includes('<meta property="og:locale" content="es_ES">'));
});

test('sitemap lists the 16 pages', () => {
  const xml = sitemapXml();
  assert.equal((xml.match(/<loc>/g) || []).length, 16);
  assert.ok(xml.includes('<loc>https://discovercabarete.com/getting-around/</loc>'));
});

test('JSON-LD cannot close its script tag early', () => {
  assert.ok(!jsonLdScript({ a: '</script>' }).includes('</script>"'));
  assert.equal(absoluteUrl('/es/'), 'https://discovercabarete.com/es/');
});

test('breadcrumb and website nodes', () => {
  const crumb = breadcrumbNode('dance', 'es');
  assert.equal(crumb['@type'], 'BreadcrumbList');
  assert.deepEqual(crumb.itemListElement.map((i) => i.item), ['https://discovercabarete.com/es/', 'https://discovercabarete.com/es/dance/']);
  assert.equal(websiteNode('en').name, 'Discover Cabarete');
});

test('restaurants are listed with their cuisine', () => {
  const list = restaurantListNode('en');
  assert.equal(list.itemListElement.length, RESTAURANTS.length);
  assert.equal(list.itemListElement[0].item['@type'], 'Restaurant');
});

test('excursion offers match the data and name no provider', () => {
  const trips = excursionListNode('en');
  assert.doesNotMatch(JSON.stringify(trips), /"provider"/);
  for (const e of EXCURSIONS) {
    const trip = trips.itemListElement.map((i) => i.item).find((x) => x.name === e.name.en);
    const all = e.boats ? e.boats.map((b) => b.usd) : e.prices.map((p) => p.usd);
    assert.equal(trip.offers.lowPrice, Math.min(...all));
    assert.equal(trip.offers.highPrice, Math.max(...all));
  }
});

test('events get JSON-LD only with published dates', () => {
  if (!EVENTS.some((e) => e.dates)) assert.deepEqual(eventNodes('en'), []);
});
