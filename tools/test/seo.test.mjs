import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seoHeadTags, sitemapXml, jsonLdScript, absoluteUrl } from '../lib/seo.mjs';
import { breadcrumbNode, organizationNode, websiteNode, restaurantListNode, excursionListNode, eventNodes, placeNode, webPageNode, venueListNode } from '../lib/schema.mjs';
import { checkedOn } from '../lib/freshness.mjs';
import { SITE_PAGES, PAGES, LEGAL_PAGES, LANGS, ORIGIN } from '../../src/site.mjs';
import { ownPageOf } from '../../src/data/own-pages/index.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { EVENTS } from '../../src/data/events.mjs';

test('canonical and reciprocal hreflang alternates', () => {
  const tags = seoHeadTags({ pageId: 'eat', lang: 'es' });
  assert.ok(tags.includes(`<link rel="canonical" href="${ORIGIN}/es/eat/">`));
  assert.ok(tags.includes(`hreflang="en" href="${ORIGIN}/eat/"`));
  assert.ok(tags.includes(`hreflang="es" href="${ORIGIN}/es/eat/"`));
  assert.ok(tags.includes(`hreflang="x-default" href="${ORIGIN}/eat/"`));
  assert.ok(tags.includes('<meta property="og:locale" content="es_ES">'));
});

test('sitemap lists the 96 pages, each with the day its facts were checked', () => {
  const xml = sitemapXml();
  assert.equal((xml.match(/<loc>/g) || []).length, 96);
  assert.equal((xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g) || []).length, 96);
  assert.ok(xml.includes(`<loc>${ORIGIN}/getting-around/</loc>\n    <lastmod>${checkedOn('getting-around')}</lastmod>`));
});

test('a page was checked on the latest date of its sources; the home page on the latest of all', () => {
  for (const p of PAGES) assert.match(checkedOn(p.id), /^\d{4}-\d{2}-\d{2}$/, p.id);
  const latest = PAGES.map((p) => checkedOn(p.id)).sort().pop();
  assert.equal(checkedOn('home'), latest);
});

test('titles fit in a search result (60 characters) and descriptions in 160', () => {
  for (const p of [...PAGES, ...LEGAL_PAGES]) for (const lang of LANGS) {
    assert.ok(ui(`page.${p.id}.title`, lang).length <= 60, `${lang} ${p.id} title`);
    const description = ui(`page.${p.id}.description`, lang);
    assert.ok(description.length >= 100 && description.length <= 160, `${lang} ${p.id} description is ${description.length}`);
  }
});

test('getting around is found by its routes, fares and bus times', () => {
  const said = (lang) => `${ui('page.getting-around.title', lang)} ${ui('page.getting-around.description', lang)}`;
  for (const word of ['rutas', 'precios', 'horarios', 'guaguas', 'Caribe Tours', 'Cabarete']) assert.match(said('es'), new RegExp(word, 'i'), word);
  for (const word of ['routes', 'fares', 'times', 'guaguas', 'Caribe Tours', 'Cabarete']) assert.match(said('en'), new RegExp(word, 'i'), word);
  assert.match(ui('route.title', 'es'), /guaguas y carr/i);
  assert.match(ui('route.title', 'en'), /guaguas and/i);
});

test('Cabarete is identified by Wikipedia and Wikidata, with its coordinates and province', () => {
  const place = placeNode('en', { full: true });
  assert.ok(place.sameAs.includes('https://www.wikidata.org/wiki/Q459919'));
  assert.ok(place.sameAs.includes('https://en.wikipedia.org/wiki/Cabarete'));
  assert.deepEqual([place.geo.latitude, place.geo.longitude], [19.75111, -70.40833]);
  assert.equal(place.containedInPlace.name, 'Puerto Plata');
  assert.deepEqual(place.includesAttraction.map((a) => a.url), [
    `${ORIGIN}/activities/kitesurfing-kite-beach/`, `${ORIGIN}/activities/surf-playa-encuentro/`, `${ORIGIN}/activities/el-choco-national-park/`]);
  assert.equal(placeNode('es')['@id'], place['@id']);
});

test('every page is a dated WebPage about Cabarete, with its questions', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const node = webPageNode({ pageId: p.id, lang, title: 'T', description: 'D', image: 'assets/img/hero-poster.webp' });
    const questions = faqsOf(p.id).length;
    // The list of posts, the page of each excursion and activity, "About us" and the privacy policy have no questions.
    const own = Boolean(ownPageOf(p.id));
    assert.equal(questions > 0, !own && !['blog', 'about', 'privacy'].includes(p.id), p.id);
    assert.deepEqual(node['@type'], questions ? ['WebPage', 'FAQPage'] : 'WebPage', p.id);
    assert.equal(node.dateModified, checkedOn(p.id));
    assert.equal(node.inLanguage, lang);
    if (!own) assert.equal((node.mainEntity ?? []).length, questions);
    assert.ok(node.speakable.cssSelector.length > 0);
    assert.equal(node.primaryImageOfPage.width, 1920);
  }
});

test('JSON-LD cannot close its script tag early', () => {
  assert.ok(!jsonLdScript({ a: '</script>' }).includes('</script>"'));
  assert.equal(absoluteUrl('/es/'), `${ORIGIN}/es/`);
});

test('breadcrumb and website nodes', () => {
  const crumb = breadcrumbNode('dance', 'es');
  assert.equal(crumb['@type'], 'BreadcrumbList');
  assert.deepEqual(crumb.itemListElement.map((i) => i.item), [`${ORIGIN}/es/`, `${ORIGIN}/es/dance/`]);
  assert.equal(websiteNode('en').name, 'Discover Cabarete');
});

test('the publisher has its logo, large enough for Google (112 px)', () => {
  const { logo } = organizationNode();
  assert.equal(logo.url, `${ORIGIN}/assets/img/logo.webp`);
  assert.ok(logo.width >= 112 && logo.height >= 112);
});

test('restaurants are listed with their cuisine and point at their card', () => {
  const list = restaurantListNode('en');
  assert.equal(list.itemListElement.length, ALL_RESTAURANTS.length);
  assert.equal(list.itemListElement[0].item['@type'], 'Restaurant');
  assert.equal(list.itemListElement[0].item.url, `${ORIGIN}/eat/#la-casita-de-papi`);
  assert.equal(list.itemListElement[0].item.address.addressRegion, 'Puerto Plata');
});

test('dance venues are typed by what their sources say they are', () => {
  assert.deepEqual(venueListNode('es').itemListElement.map((i) => [i.item['@type'], i.item.url]), [
    ['BarOrPub', `${ORIGIN}/es/dance/#ojo-club`],
    ['Restaurant', `${ORIGIN}/es/dance/#novus-beach`],
    ['Hotel', `${ORIGIN}/es/dance/#ultra-infinity`],
  ]);
});

test('excursion offers match the data and name no provider', () => {
  const trips = excursionListNode('en');
  assert.doesNotMatch(JSON.stringify(trips), /"provider"/);
  for (const e of EXCURSIONS) {
    const trip = trips.itemListElement.map((i) => i.item).find((x) => x.name === e.name.en);
    const all = e.boats ? e.boats.map((b) => b.usd) : e.prices.flatMap((p) => [p.usd, ...(p.optionUsd ? [p.optionUsd] : [])]);
    assert.equal(trip.offers.lowPrice, Math.min(...all));
    assert.equal(trip.offers.highPrice, Math.max(...all));
  }
});

test('events get JSON-LD only with published dates', () => {
  if (!EVENTS.some((e) => e.dates)) assert.deepEqual(eventNodes('en'), []);
});
