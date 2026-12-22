import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { pageFile } from '../../src/site.mjs';
import { STOPS, LINES } from '../../src/data/routes.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { ROOT } from '../lib/image-size.mjs';

let outDir;
const page = (lang) => fs.readFileSync(path.join(outDir, pageFile('getting-around', lang)), 'utf8');
const section = (lang) => page(lang).match(/<section[^>]*id="route"[\s\S]*?<\/section>/)[0];
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const line = (id) => LINES.find((l) => l.id === id);

/** Loads assets/js/route-planner.js as the browser would, with a page that has no planner. */
function load() {
  const window = {};
  const context = vm.createContext({ window, document: { querySelector: () => null }, Date, JSON, Intl });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/route-planner.js'), 'utf8'), context);
  return window.DCRoute;
}
const { plan, hasEnded } = load();
/** What the script answers, as plain objects of this realm. */
const ride = (from, to) => JSON.parse(JSON.stringify(plan({ stops: STOPS, lines: LINES }, from, to)));
const way = (id, from, to) => ride(from, to).ways.find((w) => w.line === id);
const fare = (id, from, to) => way(id, from, to).fare;

/** The rows of a line that name stops of the planner, short. */
const rows = (id) => line(id).fares.filter((f) => f.to?.length).map((f) => [f.from, f.to.join(' '), f.day, ...(f.night ? [f.night] : [])]);

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-route-'));
  build({ root: ROOT, outDir });
});

test('guaguas: the fares are those of the drivers’ sheet of June 2020', () => {
  assert.deepEqual(rows('guagua'), [
    ['puerto-plata', 'rio-san-juan', 200],
    ['puerto-plata', 'montellano', 30],
    ['puerto-plata', 'cangrejo', 40],
    ['puerto-plata', 'el-saman airport la-union', 50],
    ['puerto-plata', 'sosua', 60],
    ['puerto-plata', 'perla-marina', 70],
    ['puerto-plata', 'la-cienaga cabarete', 80],
    ['puerto-plata', 'islabon sabaneta', 100],
    ['puerto-plata', 'gaspar-hernandez', 125],
    ['sosua', 'cupey gran-parada', 40],
    ['montellano', 'sosua', 30],
    ['montellano', 'perla-marina', 60],
    ['montellano', 'cabarete', 70],
    ['montellano', 'islabon sabaneta', 80],
    ['gaspar-hernandez', 'cangrejo', 100],
    ['montellano', 'gaspar-hernandez', 100],
    ['montellano', 'la-ermita las-yaguas', 120],
    ['montellano', 'rio-san-juan', 150],
    ['la-union', 'sosua', 30],
    ['la-union', 'la-cienaga', 60],
    ['la-union', 'cabarete', 70],
    ['la-union', 'gaspar-hernandez', 80],
    ['la-union', 'la-ermita', 90],
    ['la-union', 'las-yaguas', 100],
    ['la-union', 'rio-san-juan', 130],
    ['sosua', 'cabarete', 30],
    ['sosua', 'islabon sabaneta', 50],
    ['sosua', 'la-ermita las-yaguas', 80],
    ['sosua', 'rio-san-juan', 125],
    ['gaspar-hernandez', 'sabaneta', 30],
    ['gaspar-hernandez', 'cabarete', 40],
    ['gaspar-hernandez', 'la-cienaga', 50],
    ['gaspar-hernandez', 'sosua', 60],
    ['cabarete', 'la-ermita', 70],
    ['cabarete', 'las-yaguas', 80],
    ['cabarete', 'rio-san-juan', 100],
    ['sabaneta', 'las-yaguas', 50],
    ['sabaneta', 'rio-san-juan', 80],
    ['gaspar-hernandez', 'las-yaguas', 40],
    ['gaspar-hernandez', 'rio-san-juan', 50],
  ]);
  assert.deepEqual(line('guagua').minimum, { day: 30 });
  assert.deepEqual(line('guagua').days, { since: '2020-06-03' });
});

test('carritos: the fares are those of the drivers’ sheet, which has no year', () => {
  assert.deepEqual(rows('carrito'), [
    ['gaspar-hernandez', 'la-ermita las-yaguas', 30],
    ['gaspar-hernandez', 'rio-san-juan', 50],
    ['rio-san-juan', 'las-yaguas', 30],
    ['rio-san-juan', 'la-ermita', 50],
    ['gaspar-hernandez', 'sabaneta', 25],
    ['gaspar-hernandez', 'islabon', 35],
    ['gaspar-hernandez', 'cabarete', 45],
    ['sosua', 'perla-marina la-cienaga', 25],
    ['sosua', 'cabarete', 30],
    ['sosua', 'islabon', 45],
    ['sosua', 'sabaneta', 50],
    ['sosua', 'gaspar-hernandez', 60],
    ['sabaneta', 'cabarete', 25],
    ['sabaneta', 'la-cienaga', 30],
    ['rio-san-juan', 'sosua', 110],
  ]);
  assert.equal(line('carrito').fares.length, 27);
  assert.equal(line('carrito').days, undefined);
});

test('the lines have their sources, their stops are on the road in order, and no ride has two fares', () => {
  assert.deepEqual(checkEntries('routes', LINES), []);
  const ids = STOPS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const l of LINES) {
    assert.deepEqual(l.stops, ids.filter((id) => l.stops.includes(id)), l.id);
    const pairs = l.fares.flatMap((f) => (f.to || []).map((to) => [f.from, to].sort().join('>')));
    for (const pair of pairs) for (const id of pair.split('>')) assert.ok(l.stops.includes(id), `${l.id}: ${id}`);
    assert.equal(new Set(pairs).size, pairs.length, l.id);
    for (const id of Object.keys(l.board)) assert.ok(l.stops.includes(id), `${l.id}: ${id}`);
  }
});

test('a ride that contains another never costs less than it', () => {
  for (const { id, stops: ids } of LINES) {
    const all = ids.flatMap((from, a) => ids.slice(a + 1).map((to, i) => ({ a, b: a + 1 + i, fare: fare(id, from, to) }))).filter((r) => r.fare);
    for (const long of all) for (const short of all) {
      if (long.a <= short.a && long.b >= short.b) assert.ok(long.fare.day >= short.fare.day, `${id}: ${ids[long.a]}–${ids[long.b]} / ${ids[short.a]}–${ids[short.b]}`);
    }
  }
});

test('a ride names the places passed on the way, in order', () => {
  assert.deepEqual(ride('sosua', 'montellano').passes, ['la-union', 'airport', 'el-saman', 'cangrejo']);
  assert.deepEqual(ride('montellano', 'sosua').passes, ['cangrejo', 'el-saman', 'airport', 'la-union']);
});

test('between Cabarete and Sosúa there are guaguas and carritos, each toward the end of its own route', () => {
  assert.deepEqual(ride('cabarete', 'sosua').ways, [
    { line: 'guagua', toward: 'puerto-plata', fare: { day: 30 } },
    { line: 'carrito', toward: 'sosua', fare: { day: 30 } },
  ]);
  assert.deepEqual(ride('sosua', 'cabarete').ways.map((w) => w.toward), ['rio-san-juan', 'rio-san-juan']);
});

test('to Puerto Plata only the guagua goes, and every two places have something between them', () => {
  assert.deepEqual(ride('cabarete', 'puerto-plata').ways, [{ line: 'guagua', toward: 'puerto-plata', fare: { day: 80 } }]);
  for (const a of STOPS) for (const b of STOPS) if (a !== b) assert.ok(ride(a.id, b.id).ways.length > 0, `${a.id} ${b.id}`);
});

test('a ride the sheet does not name takes the fare its neighbours leave as the only one possible', () => {
  // Inside Puerto Plata – Montellano, which already costs the minimum.
  assert.deepEqual(fare('guagua', 'puerto-plata', 'playa-dorada'), { day: 30 });
  // Between Montellano – Cabarete and La Unión – Cabarete, both 70.
  assert.deepEqual(fare('guagua', 'airport', 'cabarete'), { day: 70 });
});

test('any other ride the sheet does not name has no fare, instead of a made-up one', () => {
  assert.equal(fare('guagua', 'cabarete', 'sabaneta'), null);
  assert.equal(fare('carrito', 'cabarete', 'rio-san-juan'), null);
  assert.equal(fare('carrito', 'cabarete', 'la-cienaga'), null);
});

test('fares with a last day end with it in Cabarete, not in the visitor’s time zone', () => {
  assert.equal(hasEnded('2027-01-01', new Date('2027-01-02T03:59:00Z')), false);
  assert.equal(hasEnded('2027-01-01', new Date('2027-01-02T04:01:00Z')), true);
});

test('the planner offers every stop at both ends, from Cabarete to Sosúa to begin with', () => {
  for (const lang of ['en', 'es']) {
    const selects = section(lang).match(/<select[\s\S]*?<\/select>/g);
    assert.equal(selects.length, 2);
    for (const select of selects) {
      assert.deepEqual([...select.matchAll(/<option value="([^"]+)"/g)].map((m) => m[1]), STOPS.map((s) => s.id));
    }
    assert.match(selects[0], /value="cabarete" selected/);
    assert.match(selects[1], /value="sosua" selected/);
  }
  assert.match(text(section('es')), /¿Dónde estás\?.*¿A dónde vas\?/);
  assert.match(text(section('en')), /Where are you\?.*Where are you going\?/);
});

test('the planner comes first on the page and loads its script', () => {
  const html = page('es').split('<main')[1];
  assert.ok(html.includes('se recorre a pie') && html.indexOf('id="route"') < html.indexOf('se recorre a pie'));
  assert.match(html, /<script src="[^"]*assets\/js\/route-planner\.js/);
});

test('without JavaScript both fare lists can be read, each with its dates', () => {
  const es = text(section('es'));
  assert.match(es, /Puerto Plata – La Ciénaga, Cabarete y Jardín Deportivo RD\$80/);
  assert.match(es, /La Unión – Choco y Casa de Piedra RD\$50/);
  assert.match(es, /3 de junio de 2020/);
  assert.match(es, /Pasaje mínimo RD\$30/);
  assert.match(es, /Sosúa – Cabarete, Hotel Viva y Callejón de la Loma RD\$30/);
  assert.match(es, /Gaspar Hernández – Bahía Príncipe RD\$45/);
  assert.match(es, /Caño Dulce, Polanco – La Ciénaga RD\$35/);
  assert.match(es, /martes 7 de noviembre”, sin el año/);
  const en = text(section('en'));
  assert.match(en, /June 3, 2020/);
  assert.match(en, /Tuesday, November 7”, without the year/);
});

test('an old fare says its date next to the amount and that it may be higher today', () => {
  const guagua = (lang) => text(section(lang).match(/<li class="way" data-way="guagua"[\s\S]*?<\/li>/)[0]);
  assert.match(guagua('es'), /por persona, en junio de 2020/);
  assert.match(guagua('es'), /hoy puede costar más/);
  assert.match(guagua('en'), /per person, in June 2020/);
  assert.match(guagua('en'), /may cost more today/);
});

test('a fare from the list with no year says so next to the amount', () => {
  const carrito = (lang) => text(section(lang).match(/<li class="way" data-way="carrito"[\s\S]*?<\/li>/)[0]);
  assert.match(carrito('es'), /por persona, según una lista sin año/);
  assert.match(carrito('es'), /hoy puede costar más/);
  assert.match(carrito('en'), /per person, from a list with no year/);
});

test('it tells how each one works', () => {
  const es = text(section('es'));
  assert.match(es, /entre Sosúa, Gaspar Hernández y Río San Juan/);
  assert.match(es, /6 pasajeros: 4 atrás y 2 delante/);
  assert.match(es, /unas 20 personas/);
  assert.match(es, /Solo tienen parada en Puerto Plata y en Río San Juan/);
});

test('the carritos also give the price of both front seats, the guaguas do not', () => {
  const block = (id, lang) => section(lang).match(new RegExp(`<li class="way" data-way="${id}"[\\s\\S]*?</li>`))[0];
  assert.match(block('carrito', 'es'), /data-slot="day-front"><\/strong> <span>por los dos puestos de delante</);
  assert.match(block('carrito', 'en'), /data-slot="day-front"><\/strong> <span>for both front seats</);
  assert.doesNotMatch(block('guagua', 'es'), /day-front/);
  assert.equal(line('carrito').frontSeats, 2);
});

test('to the airport, the guaguas stay on the main road', () => {
  const guagua = line('guagua').drop.airport;
  assert.match(guagua.es, /carretera principal, fuera del aeropuerto/);
  for (const lang of ['en', 'es']) {
    assert.equal(section(lang).match(/data-slot="drop"/g).length, LINES.length);
    assert.ok(section(lang).includes(guagua[lang]));
  }
});

test('assistants get the fares with their dates', () => {
  const llms = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
  assert.match(llms, /November 7”, without the year.*Sosúa – Cabarete, Hotel Viva and Callejón de la Loma RD\$30/);
  assert.match(llms, /June 3, 2020.*Sosúa – Cabarete RD\$30/);
});
