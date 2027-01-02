import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAQS, faqsOf } from '../../src/data/faq.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { SITE_PAGES } from '../../src/site.mjs';
import { formatUsd } from '../../src/format.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/dance.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { ownPageOf } from '../../src/data/own-pages/index.mjs';
import { BUSES } from '../../src/data/buses.mjs';

test('every question has both languages and its sources', () => {
  assert.deepEqual(checkEntries('faq', FAQS), []);
});

test('every page but the list of posts, those of each excursion and activity, "About us" and the privacy policy answers at least one question, and no question is asked twice', () => {
  for (const p of SITE_PAGES) assert.equal(faqsOf(p.id).length > 0, !ownPageOf(p.id) && !['blog', 'about', 'privacy'].includes(p.id), p.id);
  for (const lang of ['en', 'es']) {
    const questions = FAQS.map((f) => f.question[lang]);
    assert.equal(new Set(questions).size, questions.length, lang);
  }
});

test('questions read as questions in each language', () => {
  for (const f of FAQS) {
    assert.match(f.question.en, /^[A-Z].*\?$/, f.id);
    assert.match(f.question.es, /^¿.*\?$/, f.id);
    for (const lang of ['en', 'es']) assert.match(f.answer[lang], /[.!]$/, `${f.id}.${lang}`);
  }
});

test('the best-restaurants answer names the top 5 and says where the ranking comes from', () => {
  const f = FAQS.find((x) => x.id === 'best-restaurants');
  for (const r of RESTAURANTS) assert.ok(f.answer.en.includes(r.name) && f.answer.es.includes(r.name), r.name);
  assert.match(f.answer.en, /Based on Restaurant Guru and local food guides/);
  assert.match(f.answer.en, /\(Mexican\)/);
  assert.match(f.answer.en, /\(seafood\)/);
});

test('the dance answer names every venue with its nights', () => {
  const f = FAQS.find((x) => x.id === 'where-to-dance');
  assert.equal(f.answer.en, 'There is a dance night every week from Tuesday to Friday: Ojo Club on Tuesday, Novus Beach on Wednesday and Thursday, and Ultra Infinity Hotel on Friday.');
  assert.equal(f.answer.es, 'Hay noche de baile cada semana de martes a viernes: Ojo Club el martes, Novus Beach el miércoles y el jueves, y Ultra Infinity Hotel el viernes.');
  for (const v of VENUES) assert.ok(f.answer.en.includes(v.name), v.name);
});

test('excursion answers carry every price of the data', () => {
  for (const e of EXCURSIONS) {
    const f = FAQS.find((x) => x.id === `price-${e.id}`);
    assert.ok(f, e.id);
    const prices = e.boats ? e.boats.flatMap((b) => [b.usd, b.extraUsd]) : e.prices.flatMap((p) => [p.usd, ...(p.optionUsd ? [p.optionUsd] : [])]);
    for (const usd of prices) for (const lang of ['en', 'es']) assert.ok(f.answer[lang].includes(formatUsd(usd)), `${e.id} ${usd} ${lang}`);
  }
});

/** The answer of a question of getting around. */
const ride = (id, lang) => faqsOf('getting-around').find((f) => f.id === id).answer[lang];

test('an answer with an old fare gives its date and says that it may cost more today', () => {
  for (const f of faqsOf('getting-around')) {
    if (/2020/.test(f.answer.es)) assert.match(f.answer.es, /hoy puede costar más/, f.id);
    if (/2020/.test(f.answer.en)) assert.match(f.answer.en, /may cost more today/, f.id);
  }
});

test('the buses to Santo Domingo leave every 30 minutes, as the answer says', () => {
  const [bus] = BUSES.destinations;
  const at = bus.departures.map((row) => Number(row.slice(0, 2)) * 60 + Number(row.slice(3, 5)));
  assert.ok(at.slice(1).every((time, i) => time - at[i] === 30));
});

test('getting around answers how much it costs, at what time it leaves and whether to book', () => {
  assert.match(ride('cabarete-to-sosua', 'es'), /junio de 2020.*RD\$30 por persona/);
  assert.match(ride('cabarete-to-puerto-plata', 'es'), /^En guagua.*junio de 2020.*RD\$80 por persona/);
  assert.match(ride('cabarete-to-rio-san-juan', 'en'), /June 2020.*RD\$100 per person/);
  assert.equal(ride('cabarete-to-santo-domingo', 'es'), 'Ve primero a Sosúa en carrito o en guagua, porque los autobuses grandes no salen de Cabarete. Desde la terminal de Sosúa, Caribe Tours sale cada 30 minutos, de 4:50 AM a 6:20 PM, a Santo Domingo (27 de Febrero) por RD$600–650. Horarios de la web de Caribe Tours, consultados el 22 de diciembre de 2026.');
  assert.match(ride('caribe-tours-book', 'es'), /^No hace falta reservar\..*15 minutos antes/);
});

test('the questions every visitor asks before flying are answered, each on its page', () => {
  const pages = { 'e-ticket': 'tips', visa: 'tips', 'is-it-safe': 'tips', 'plug-adapter': 'tips', tipping: 'tips', 'closest-airport': 'getting-around', 'wind-season': 'activities' };
  for (const [id, pageId] of Object.entries(pages)) assert.equal(FAQS.find((f) => f.id === id)?.page, pageId, id);
});

test('the safety answer does not play down what the governments it cites say', () => {
  const f = FAQS.find((x) => x.id === 'is-it-safe');
  assert.match(f.answer.en, /violent crime/);
  assert.match(f.answer.es, /delitos violentos/);
  assert.match(f.answer.en, /911/);
});
