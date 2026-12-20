import { test } from 'node:test';
import assert from 'node:assert/strict';
import { kitePoints, framePoints, polygon, kiteCss } from '../lib/kite.mjs';

const inBox = (pts) => pts.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100);

test('kite and frame have the same number of points, inside the box', () => {
  const k = kitePoints(40);
  const f = framePoints(40);
  assert.equal(k.length, 40);
  assert.equal(f.length, 40);
  assert.ok(inBox(k) && inBox(f));
  assert.ok(inBox(kitePoints(40, { tall: true })));
  assert.equal(kitePoints(40, { tall: true }).length, 40);
});

test('the frame reaches the four corners', () => {
  const f = framePoints(40);
  for (const [cx, cy] of [[0, 0], [100, 0], [100, 100], [0, 100]]) assert.ok(f.some(([x, y]) => x === cx && y === cy), `${cx},${cy}`);
});

test('the kite is wider than tall, also in a portrait box (4:5)', () => {
  const span = (pts) => [Math.max(...pts.map((p) => p[0])) - Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1])) - Math.min(...pts.map((p) => p[1]))];
  const [w, h] = span(kitePoints(40));
  assert.ok((w * 16) / (h * 9) > 1.6, 'landscape 16:9');
  const [tw, th] = span(kitePoints(40, { tall: true }));
  assert.ok((tw * 4) / (th * 5) > 1.6, 'portrait 4:5');
});

test('polygon() and the generated CSS', () => {
  assert.equal(polygon(kitePoints(40)).split(',').length, 40);
  assert.match(polygon([[0, 0], [12.345, 100]]), /^polygon\(0% 0%, 12\.35% 100%\)$/);
  const css = kiteCss();
  assert.match(css, /--kite-shape:polygon\(/);
  assert.match(css, /--kite-frame:polygon\(/);
  assert.match(css, /@media \(max-width: 767px\)\{:root\{--kite-shape:polygon\(/);
});
