import assert from 'node:assert/strict';
import { test } from 'node:test';
import { explainPe } from '../src/lib/pe-example';

test('distinguishes the negative quotient from a conventional P/E', () => {
  assert.match(explainPe(30, -2).label, /N\/A/);
  assert.match(explainPe(30, -2).detail, /−15\./);
  assert.match(explainPe(30, -1).detail, /−30\./);
  assert.equal(explainPe(30, 3).label, 'P/E = 10×');
  assert.equal(explainPe(30, 0).label, 'P/E undefined');
});

test('rejects invalid prices, missing values and overflow', () => {
  for (const [price, eps] of [
    [0, -1],
    [-1, 0],
    [NaN, 0],
    [30, NaN],
    [1e300, -1e-300],
  ] as const) {
    assert.equal(explainPe(price, eps).label, 'Check your inputs');
  }
});
