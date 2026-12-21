import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seoHeadTags, sitemapXml, jsonLdScript, absoluteUrl } from '../lib/seo.mjs';
import { breadcrumbNode, websiteNode, restaurantListNode, excursionListNode, eventNodes, placeNode, webPageNode, venueListNode } from '../lib/schema.mjs';
import { checkedOn } from '../lib/freshness.mjs';
import { PAGES, LANGS } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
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

test('sitemap lists the 16 pages, each with the day its facts were checked', () => {
  const xml = sitemapXml();
  assert.equal((xml.match(/<loc>/g) || []).length, 16);
  assert.equal((xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length, 16);
  assert.ok(xml.includes(`<loc>https://discovercabarete.com/getting-around/</loc>\n    <lastmod>${checkedOn('getting-around')}</lastmod>`));
});

test('a page was checked on the latest date of its sources; the home page on the latest of all', () => {
  for (const p of PAGES) assert.match(checkedOn(p.id), /^\d{4}-\d{2}-\d{2}$/, p.id);
  const latest = PAGES.map((p) => checkedOn(p.id)).sort().pop();
  assert.equal(checkedOn('home'), latest);
});

test('titles fit in a search result (60 characters) and descriptions in 160', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    assert.ok(ui(`page.${p.id}.title`, lang).length <= 60, `${lang} ${p.id} title`);
    const description = ui(`page.${p.id}.description`, lang);
    assert.ok(description.length >= 100 && description.length <= 160, `${lang} ${p.id} description is ${description.length}`);
  }
});

test('Cabarete is identified by Wikipedia and Wikidata, with its coordinates and province', () => {
  const place = placeNode('en', { full: true });
  assert.ok(place.sameAs.includes('https://www.wikidata.org/wiki/Q459919'));
  assert.ok(place.sameAs.includes('https://en.wikipedia.org/wiki/Cabarete'));
  assert.deepEqual([place.geo.latitude, place.geo.longitude], [19.75111, -70.40833]);
  assert.equal(place.containedInPlace.name, 'Puerto Plata');
  assert.deepEqual(place.includesAttraction.map((a) => a.url), [
    'https://discovercabarete.com/activities/#kitesurf', 'https://discovercabarete.com/activities/#surf-encuentro', 'https://discovercabarete.com/activities/#el-choco']);
  assert.equal(placeNode('es')['@id'], place['@id']);
});

test('every page is a dated WebPage about Cabarete, with its questions', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const node = webPageNode({ pageId: p.id, lang, title: 'T', description: 'D', image: 'assets/img/hero-poster.webp' });
    assert.deepEqual(node['@type'], ['WebPage', 'FAQPage'], p.id);
    assert.equal(node.dateModified, checkedOn(p.id));
    assert.equal(node.inLanguage, lang);
    assert.equal(node.mainEntity.length, faqsOf(p.id).length);
    assert.ok(node.speakable.cssSelector.length > 0);
    assert.equal(node.primaryImageOfPage.width, 1920);
  }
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

test('restaurants are listed with their cuisine and point at their card', () => {
  const list = restaurantListNode('en');
  assert.equal(list.itemListElement.length, RESTAURANTS.length);
  assert.equal(list.itemListElement[0].item['@type'], 'Restaurant');
  assert.equal(list.itemListElement[0].item.url, 'https://discovercabarete.com/eat/#la-casita-de-papi');
  assert.equal(list.itemListElement[0].item.address.addressRegion, 'Puerto Plata');
});

test('dance venues are typed by what their sources say they are', () => {
  assert.deepEqual(venueListNode('es').itemListElement.map((i) => [i.item['@type'], i.item.url]), [
    ['BarOrPub', 'https://discovercabarete.com/es/dance/#ojo-club'],
    ['Restaurant', 'https://discovercabarete.com/es/dance/#novus-beach'],
    ['Hotel', 'https://discovercabarete.com/es/dance/#ultra-infinity'],
  ]);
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
