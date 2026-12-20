import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';

/** Loads assets/js/tonight.js as the browser would, with a page that has no tonight card. */
function load(card = null) {
  const window = {};
  const context = vm.createContext({ window, document: { querySelector: () => card }, Date, JSON });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/tonight.js'), 'utf8'), context);
  return window.DCTonight;
}

const N = [{ day: 2 }, { day: 3 }, { day: 4 }, { day: 5 }];

test('on a night with dancing, that night is tonight', () => {
  const { pickNight } = load();
  for (const d of [2, 3, 4, 5]) assert.deepEqual([pickNight(N, d).night.day, pickNight(N, d).isToday], [d, true]);
});

test('on a day without dancing, the next night is shown, never as tonight', () => {
  const { pickNight } = load();
  for (const d of [0, 1, 6]) assert.deepEqual([pickNight(N, d).night.day, pickNight(N, d).isToday], [2, false]);
});

test('the card text: "Tonight" for today, the day name otherwise', () => {
  const label = { textContent: '' };
  const attrs = {
    'data-nights': JSON.stringify([{ day: 2, venue: 'Ojo Club' }, { day: 3, venue: 'Novus Beach' }, { day: 4, venue: 'Novus Beach' }, { day: 5, venue: 'Ultra Infinity Hotel' }]),
    'data-day-names': JSON.stringify(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
    'data-today-label': 'Tonight',
  };
  const card = { getAttribute: (n) => attrs[n], querySelector: () => label };
  const { render } = load(card);
  render(card, 2); assert.equal(label.textContent, 'Tonight · Ojo Club');
  render(card, 0); assert.equal(label.textContent, 'Tuesday · Ojo Club');
  render(card, 6); assert.equal(label.textContent, 'Tuesday · Ojo Club');
});
