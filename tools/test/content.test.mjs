import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { RANKING, RESTAURANTS, OTHER_PLACES, ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EVENTS } from '../../src/data/events.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from '../../src/data/transport.mjs';
import { TIPS, TIP_GROUPS, USEFUL_SITES } from '../../src/data/tips.mjs';
import { VENUES } from '../../src/data/dance.mjs';

const COLLECTIONS = { ALL_RESTAURANTS, ACTIVITIES, EVENTS, TRANSPORT, TIPS };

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

test('restaurants: the user’s own picks stay out of the top 5 of the guides', () => {
  assert.deepEqual(OTHER_PLACES.map((g) => [g.id, g.places.map((r) => r.id)]), [
    ['local', ['tony-yaroa']], ['more', ['ojo-club', 'mojito-bar']],
  ]);
  const others = OTHER_PLACES.flatMap((g) => g.places);
  assert.deepEqual(ALL_RESTAURANTS, [...RESTAURANTS, ...others]);
  for (const r of others) {
    assert.ok(r.sources.some((s) => s.by === 'user'), r.id);
    assert.ok(r.sources.some((s) => s.url), r.id);
  }
});

test('activities: dance classes, the Italian cooking class, the horse ranch and the four the user will sell are bookable, in order', () => {
  assert.deepEqual(ACTIVITIES.filter((a) => a.bookable).map((a) => a.id),
    ['dance-classes', 'italian-cooking', 'horse-ranch', 'dominican-cooking', 'neighborhood-tour', 'laguna-dudu-playa-grande', 'whale-watching']);
  assert.deepEqual(ACTIVITIES.filter((a) => !a.bookable).map((a) => a.id),
    ['kitesurf', 'surf-encuentro', 'el-choco', 'cabarete-beach', 'dance', 'paddle-windsurf', 'la-boca', 'natura-market',
      'damajagua', 'puerto-plata', 'cayo-arena', 'horseback', 'catamaran', 'sosua', 'rio-san-juan']);
  assert.equal(ACTIVITIES.find((a) => a.id === 'dance').page, 'dance');
  // Sosúa has the photo of the sister guide; an excursion, its own.
  for (const a of ACTIVITIES.filter((x) => !['dance', 'sosua'].includes(x.id) && !x.excursion)) assert.equal(a.photo.src, `assets/img/activities/${a.id}.webp`);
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

test('tips: grouped in page order, and no useful websites until the user sends them', () => {
  assert.deepEqual(TIP_GROUPS, ['before', 'money', 'health', 'safety']);
  assert.deepEqual(TIPS.map((tip) => tip.group), [...TIPS].sort((a, b) => TIP_GROUPS.indexOf(a.group) - TIP_GROUPS.indexOf(b.group)).map((tip) => tip.group));
  for (const group of TIP_GROUPS) assert.ok(TIPS.filter((tip) => tip.group === group).length >= 3, group);
  assert.deepEqual(USEFUL_SITES, []);
});

test('tips: what every visitor has to know is there', () => {
  for (const id of ['e-ticket', 'passport', 'airport', 'insurance', 'cash', 'power', 'water', 'sea', 'emergency', 'night']) assert.ok(TIPS.some((tip) => tip.id === id), id);
});

test('tips: the ATM with the lowest fee for foreign cards is the one the user named', () => {
  const tip = TIPS.find((x) => x.id === 'atm-fee');
  for (const lang of ['en', 'es']) assert.match(tip.body[lang], /Scotiabank/, lang);
  assert.ok(tip.sources.some((src) => src.by === 'user'));
});

test('tips: links go to official pages the tip cites', () => {
  const official = /^https:\/\/([a-z]+\.)*(gob\.do|godominicanrepublic\.com|cdc\.gov)(\/|$)/;
  for (const tip of TIPS.filter((x) => x.link)) assert.match(tip.link.url, official, tip.id);
  assert.equal(TIPS.find((tip) => tip.id === 'e-ticket').link.url, 'https://eticket.migracion.gob.do');
});

test('tips: the seasons are those of the north coast, where winter is the rainy time', () => {
  const season = TIPS.find((tip) => tip.id === 'season');
  assert.match(season.body.en, /June to September are the driest/);
  assert.match(season.body.es, /De junio a septiembre son los meses más secos/);
  assert.doesNotMatch(JSON.stringify(TIPS), /December to April is the driest/);
});

test('activities: the dance classes, the Italian cooking class and the horse ranch take bookings today, each in its own place', () => {
  assert.deepEqual(ACTIVITIES.filter((a) => a.booking).map((a) => a.id), ['dance-classes', 'italian-cooking', 'horse-ranch']);
  const contact = 'https://www.ranchoelcontento.com/kontakt/';
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'horse-ranch').booking, { site: 'Rancho El Contento', url: { en: contact, es: contact } });
  const whatsapp = 'https://wa.me/18099134772';
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'italian-cooking').booking, { site: 'WhatsApp', url: { en: whatsapp, es: whatsapp } });
  const { booking, body } = ACTIVITIES.find((a) => a.id === 'dance-classes');
  assert.deepEqual(booking, { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } });
  for (const lang of ['en', 'es']) assert.match(body[lang], /Cabarete/);
});

test('no prices in activities, transport or tips, except those the user asked for: the Italian cooking class and the horse ranch', () => {
  const others = ACTIVITIES.filter((a) => !['italian-cooking', 'horse-ranch'].includes(a.id));
  assert.doesNotMatch(JSON.stringify({ others, TRANSPORT, TIPS }), /US\$|RD\$|DOP|€|\$\s?\d/);
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'italian-cooking').glance.cost, { en: 'RD$2,500 per person', es: 'RD$2,500 por persona' });
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'horse-ranch').glance.cost, { en: 'from US$50 per person, without transport', es: 'desde US$50 por persona, sin transporte' });
});

test('no phone numbers in the guide data, except 911 in the emergency tip', () => {
  assert.doesNotMatch(JSON.stringify({ ...COLLECTIONS, VENUES }), /\b(809|829|849)\b|\+1/);
  assert.doesNotMatch(JSON.stringify({ ...COLLECTIONS, VENUES, TIPS: TIPS.filter((tip) => tip.id !== 'emergency') }), /\b911\b/);
});

test('venues: only what the readable sources say (no karaoke claims left unverified)', () => {
  assert.doesNotMatch(JSON.stringify(VENUES), /hotels\.com|fodors\.com/);
});
