import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAQS, faqsOf } from '../../src/data/faq.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { SITE_PAGES } from '../../src/site.mjs';
import { formatUsd } from '../../src/format.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/dance.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';

test('every question has both languages and its sources', () => {
  assert.deepEqual(checkEntries('faq', FAQS), []);
});

test('every page but the list of posts answers at least one question, and no question is asked twice', () => {
  for (const p of SITE_PAGES) assert.equal(faqsOf(p.id).length > 0, p.id !== 'blog', p.id);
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
    const prices = e.boats ? e.boats.flatMap((b) => [b.usd, b.extraUsd]) : e.prices.map((p) => p.usd);
    for (const usd of prices) for (const lang of ['en', 'es']) assert.ok(f.answer[lang].includes(formatUsd(usd)), `${e.id} ${usd} ${lang}`);
  }
});

test('getting-around answers give no fares yet', () => {
  for (const f of faqsOf('getting-around')) assert.doesNotMatch(`${f.answer.en} ${f.answer.es}`, /\$/, f.id);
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
