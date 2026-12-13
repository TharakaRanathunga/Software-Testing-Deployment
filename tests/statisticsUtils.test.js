import test from 'node:test';
import assert from 'node:assert/strict';
import { average, max, min, sum } from '../src/math/statisticsUtils.js';

test('sum adds recorded walking distances', () => {
  assert.equal(sum([2, 3, 4]), 9);
  assert.equal(sum([0.75, 1.25]), 2);
  assert.equal(sum([0]), 0);
  assert.equal(sum([0, 2.5, 1.25]), 3.75);
});

test.todo('sum returns zero when there are no recorded distances', () => {
  assert.equal(sum([]), 0);
});

test('average calculates the mean walking distance', () => {
  assert.equal(average([2, 4, 6]), 4);
  assert.equal(average([0.5, 1]), 0.75);
  assert.equal(average([3.5]), 3.5);
  assert.equal(average([0, 0]), 0);
});

test.todo('min returns the shortest distance, including zero', () => {
  assert.equal(min([2.5, 0, 4]), 0);
  assert.equal(min([1.25, 1.25]), 1.25);
});

test('max returns the longest distance', () => {
  assert.equal(max([2.5, 0, 4]), 4);
  assert.equal(max([-1, -3]), -1);
  assert.equal(max([3.25]), 3.25);
  assert.equal(max([0, 2, 2]), 2);
});
