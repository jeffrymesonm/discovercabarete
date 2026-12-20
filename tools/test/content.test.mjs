import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { RANKING, RESTAURANTS } from '../../src/data/restaurants.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EVENTS } from '../../src/data/events.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from '../../src/data/transport.mjs';
import { TIPS, USEFUL_SITES } from '../../src/data/tips.mjs';
import { VENUES } from '../../src/data/dance.mjs';

const COLLECTIONS = { RESTAURANTS, ACTIVITIES, EVENTS, TRANSPORT, TIPS };

test('every researched entry has sources and both languages', () => {
  for (const [name, entries] of Object.entries(COLLECTIONS)) assert.deepEqual(checkEntries(name, entries), [], name);
});

test('restaurants: a top 5 with an honest ranking line', () => {
  assert.equal(RESTAURANTS.length, 5);
  const labels = {
    tripadvisor: { en: 'Ranking from Tripadvisor, December 2026', es: 'Ranking de Tripadvisor, diciembre de 2026' },
    guides: { en: 'Based on Restaurant Guru and local food guides, December 2026', es: 'Según Restaurant Guru y guías gastronómicas locales, diciembre de 2026' },
  };
  assert.deepEqual(RANKING.label, labels[RANKING.kind]);
  assert.match(RANKING.url, /^https:\/\//);
  if (RANKING.kind !== 'tripadvisor') assert.doesNotMatch(JSON.stringify(RANKING), /Tripadvisor/);
});

test('activities: the four the user will sell are bookable, in order', () => {
  assert.deepEqual(ACTIVITIES.filter((a) => a.bookable).map((a) => a.id),
    ['dominican-cooking', 'neighborhood-tour', 'laguna-dudu-playa-grande', 'whale-watching']);
  assert.deepEqual(ACTIVITIES.filter((a) => !a.bookable).map((a) => a.id),
    ['kitesurf', 'surf-encuentro', 'el-choco', 'cabarete-beach', 'dance']);
  assert.equal(ACTIVITIES.find((a) => a.id === 'dance').page, 'dance');
  for (const a of ACTIVITIES.filter((x) => x.id !== 'dance')) assert.equal(a.photo.src, `assets/img/activities/${a.id}.webp`);
});

test('events: weekly dance nights and Master of the Ocean without invented dates', () => {
  assert.equal(EVENTS.find((e) => e.id === 'weekly-dance').page, 'dance');
  const moto = EVENTS.find((e) => e.id === 'master-of-the-ocean');
  assert.equal(moto.link, 'https://www.masteroftheocean.org/');
  if (moto.dates) assert.ok(moto.dates.start >= '2027-01-01');
});

test('transport: the options the user listed, grouped, no prices yet', () => {
  assert.deepEqual(TRANSPORT.map((m) => [m.group, m.id]), [
    ['public', 'carrito'], ['public', 'guagua'], ['public', 'motoconcho'],
    ['private', 'taxi'],
    ['intercity', 'caribe-tours'], ['intercity', 'metro'], ['intercity', 'samana'],
  ]);
  assert.ok(TRANSPORT.every((m) => m.price === null));
  for (const id of ['carrito', 'caribe-tours', 'metro', 'samana']) {
    assert.ok(TRANSPORT.find((m) => m.id === id).sources.some((src) => src.by === 'user'), id);
  }
  assert.match(TRANSPORT.find((m) => m.id === 'samana').body.en, /twice a day/);
  assert.match(TRANSPORT.find((m) => m.id === 'samana').body.es, /dos veces al día/);
});

test('transport: the walkable-town note has its source', () => {
  assert.deepEqual(checkEntries('transport-notes', [TRANSPORT_NOTE]), []);
  assert.match(TRANSPORT_NOTE.body.en, /walkable/);
});

test('tips: four to six, and no useful websites until the user sends them', () => {
  assert.ok(TIPS.length >= 4 && TIPS.length <= 6);
  assert.deepEqual(USEFUL_SITES, []);
});

test('no prices in activities, transport or tips', () => {
  assert.doesNotMatch(JSON.stringify({ ACTIVITIES, TRANSPORT, TIPS }), /US\$|RD\$|DOP|€|\$\s?\d/);
});

test('no phone numbers anywhere in the guide data', () => {
  assert.doesNotMatch(JSON.stringify({ ...COLLECTIONS, VENUES }), /\b(809|829|849|911)\b|\+1/);
});

test('venues: only what the readable sources say (no karaoke claims left unverified)', () => {
  assert.doesNotMatch(JSON.stringify(VENUES), /hotels\.com|fodors\.com/);
});
