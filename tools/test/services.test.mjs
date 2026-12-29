import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { serviceListNode, restaurantListNode, venueListNode } from '../lib/schema.mjs';
import { mapUrl } from '../../src/maps.mjs';
import { SERVICES, SERVICE_GROUPS } from '../../src/data/services.mjs';
import { RESTAURANTS, ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/dance.mjs';
import { LANGS } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { t } from '../../src/text.mjs';
import { attr, esc } from '../lib/html.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
import * as services from '../../src/pages/services.mjs';
import * as eat from '../../src/pages/eat.mjs';
import * as dance from '../../src/pages/dance.mjs';
import * as home from '../../src/pages/home.mjs';
import * as tips from '../../src/pages/tips.mjs';

const service = (id) => SERVICES.find((s) => s.id === id);
/** The card of an entry: from its id to the end of its element. */
const card = (html, id) => html.match(new RegExp(`<(li|article) class="info-card card" id="${id}"[\\s\\S]*?</\\1>`))[0];

test('mapUrl searches Google Maps for the place, with every character encoded', () => {
  assert.equal(mapUrl('Vagamundo Coffee & Waffles Cabarete'), 'https://www.google.com/maps/search/?api=1&query=Vagamundo%20Coffee%20%26%20Waffles%20Cabarete');
  assert.throws(() => mapUrl(''), /map/);
  assert.throws(() => mapUrl(undefined), /map/);
});

test('every restaurant and dance venue has its map, named after the place for screen readers', () => {
  for (const [entries, page] of [[ALL_RESTAURANTS, eat], [VENUES, dance]]) {
    for (const lang of LANGS) {
      const { main } = page.render(lang);
      for (const e of entries) {
        const html = card(main, e.id);
        assert.ok(html.includes(`href="${attr(mapUrl(e.map))}"`), `${e.id}/${lang}`);
        assert.ok(html.includes(`${esc(ui(`map.${e.mapKind || 'place'}`, lang))}<span class="sr-only">: ${esc(e.name)}</span>`), `${e.id}/${lang}`);
      }
    }
  }
});

test('Tony Yaroa is not on Google Maps: its button shows the place across the street, and the card says so', () => {
  const tony = ALL_RESTAURANTS.find((r) => r.id === 'tony-yaroa');
  for (const lang of LANGS) {
    assert.match(tony.why[lang], /Centro Ferretero Linares/);
    assert.ok(card(eat.render(lang).main, tony.id).includes(`>${esc(ui('map.spot', lang))}<`), lang);
  }
});

test('no two places share a map search', () => {
  // Ojo Club is a place to eat and a dance venue: one place, one search.
  const places = [...ALL_RESTAURANTS, ...VENUES, ...SERVICES.filter((s) => s.map).map((s) => ({ id: s.id, map: s.map.query }))];
  const queries = [...new Map(places.map((e) => [e.id, e.map])).values()];
  assert.equal(queries.length, places.length - 1);
  assert.equal(new Set(queries).size, queries.length);
});

test('Casa Tuvà says that it moved to Sosúa, on its card, in its question and in its address', () => {
  const { why, town } = RESTAURANTS.find((r) => r.id === 'casa-tuva');
  assert.equal(town, 'Sosúa');
  for (const lang of LANGS) {
    assert.match(why[lang], /Playa Chiquita/);
    assert.match(faqsOf('eat').find((f) => f.id === 'romantic-dinner').answer[lang], /Sosúa/);
    const towns = restaurantListNode(lang).itemListElement.map((i) => [i.item.name, i.item.address.addressLocality]);
    assert.deepEqual(towns.filter(([, locality]) => locality !== 'Cabarete'), [['Casa Tuvà', 'Sosúa']]);
  }
});

test('structured data of restaurants, venues and services carries the map', () => {
  for (const node of [restaurantListNode('en'), venueListNode('en'), serviceListNode('en')]) {
    for (const { item } of node.itemListElement) assert.match(item.hasMap, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/, item.name);
  }
});

test('services: valid data, grouped in page order', () => {
  assert.deepEqual(checkEntries('services', SERVICES), []);
  assert.deepEqual(SERVICE_GROUPS, ['urgent', 'health', 'shops', 'money', 'fitness']);
  assert.deepEqual([...new Set(SERVICES.map((s) => s.group))], SERVICE_GROUPS);
  for (const s of SERVICES) if (s.map) assert.ok(['place', 'list', 'spot'].includes(s.map.kind), s.id);
});

test('services: what a visitor needs is there', () => {
  for (const id of ['call-911', 'centro-medico-cabarete', 'bournigal', 'tourist-police', 'cemedin', 'dentists', 'farmacia-wecare', 'farmacia-gbc', 'janets', 'la-rosa', 'banks', 'laundry']) assert.ok(service(id), id);
});

test('services: the gyms of Cabarete, each with its own map, in town in the structured data', () => {
  const gyms = SERVICES.filter((s) => s.group === 'fitness');
  assert.deepEqual(gyms.map((s) => s.id), ['energym', 'wellness-gym', 'groove-studio']);
  const items = serviceListNode('en').itemListElement.map(({ item }) => item);
  for (const gym of gyms) {
    assert.equal(gym.map.kind, 'place', gym.id);
    const item = items.find((i) => i.name === gym.name.en);
    assert.deepEqual([item['@type'], item.address.addressLocality], ['ExerciseGym', 'Cabarete'], gym.id);
  }
  for (const [lang, word] of [['en', /\bgyms?\b/], ['es', /\bgimnasios?\b/]]) for (const part of ['description', 'lead']) assert.match(ui(`page.services.${part}`, lang), word, `${part}/${lang}`);
});

test('services: 911 comes first and is the only number; phones live on the map, which stays up to date', () => {
  assert.equal(SERVICES[0].id, 'call-911');
  assert.doesNotMatch(JSON.stringify(SERVICES), /\b(809|829|849)\b|\+1/);
  assert.doesNotMatch(JSON.stringify(SERVICES.slice(1)), /\b911\b/);
});

test('the tourist police goes by its current name, POLITUR, wherever it is named', () => {
  for (const lang of LANGS) {
    assert.match(service('tourist-police').text[lang], /\(POLITUR, .*CESTUR .*2021\)/);
    assert.match(tips.render(lang).main, /POLITUR/);
    assert.doesNotMatch(tips.render(lang).main, /CESTUR/);
  }
});

test('services: the hospital that is not in town says where it is', () => {
  assert.match(service('centro-medico-cabarete').text.en, /Sosúa/);
  assert.match(service('bournigal').text.es, /Puerto Plata/);
  const at = Object.fromEntries(serviceListNode('en').itemListElement.map(({ item }) => [item.name, [item['@type'], item.address.addressLocality]]));
  assert.deepEqual(at['Centro Médico Cabarete'], ['Hospital', 'Sosúa']);
  assert.deepEqual(at['Centro Médico Bournigal'], ['Hospital', 'Puerto Plata']);
  assert.deepEqual(at['Farmacia Wecare'], ['Pharmacy', 'Cabarete']);
});

test('services page: a heading per group, a card with its anchor per service, maps where there is one', () => {
  for (const lang of LANGS) {
    const { main } = services.render(lang);
    for (const group of SERVICE_GROUPS) assert.ok(main.includes(`${esc(ui(`services.group.${group}`, lang))}</h2>`), `${group}/${lang}`);
    for (const s of SERVICES) {
      const html = card(main, s.id);
      assert.ok(html.includes(esc(t(s.text, lang))), `${s.id}/${lang}`);
      if (s.map) assert.ok(html.includes(`href="${attr(mapUrl(s.map.query))}"`) && html.includes(esc(ui(`map.${s.map.kind}`, lang))), `${s.id}/${lang}`);
      else assert.doesNotMatch(html, /<a\b/, s.id);
    }
  }
});

test('the home page and the tips lead to the services page', () => {
  for (const [lang, title] of [['en', 'Health and services'], ['es', 'Salud y servicios']]) {
    const plan = home.render(lang).main.match(/aria-labelledby="plan-title"[\s\S]*?<\/section>/)[0];
    assert.match(plan, new RegExp(`href="health-and-services/"[\\s\\S]*?${title}`), lang);
    assert.match(tips.render(lang).main, /class="next container"[\s\S]*href="\.\.\/health-and-services\/"/, lang);
  }
});

test('a photo that asks for a credit shows it on the home card too', () => {
  for (const lang of LANGS) {
    const html = home.render(lang).main.match(/href="health-and-services\/"[\s\S]*?<\/a>/)[0];
    assert.match(html, /photo-note[\s\S]*CC BY 3\.0/, lang);
  }
});
