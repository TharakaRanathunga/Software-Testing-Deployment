import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, formatISO, formatTime, getWeekday } from '../src/dates/formatDateUtils.js';
import { inRange, isFiniteNumber } from '../src/validation/numberValidationUtils.js';

test('isFiniteNumber accepts finite distances and rejects invalid values', () => {
  assert.equal(isFiniteNumber(0), true);
  assert.equal(isFiniteNumber(1.25), true);
  assert.equal(isFiniteNumber(-2), true);

  for (const value of [NaN, Infinity, -Infinity, '1.25', null, undefined]) {
    assert.equal(isFiniteNumber(value), false);
  }
});

test('inRange includes both distance limits', () => {
  assert.equal(inRange(0, 0, 20), true);
  assert.equal(inRange(20, 0, 20), true);
  assert.equal(inRange(8.5, 0, 20), true);
  assert.equal(inRange(-0.1, 0, 20), false);
  assert.equal(inRange(20.1, 0, 20), false);
  assert.equal(inRange(NaN, 0, 20), false);
});

test('formatDate labels a walk with a zero-padded calendar date', () => {
  assert.equal(formatDate(new Date(2025, 0, 9, 12)), '2025-01-09');
  assert.equal(formatDate(new Date(2025, 11, 31, 12)), '2025-12-31');
});

test('formatISO returns a UTC ISO timestamp', () => {
  assert.equal(
    formatISO(new Date('2025-01-09T06:08:03.000Z')),
    '2025-01-09T06:08:03.000Z',
  );
});

test('formatTime zero-pads the local time of a walk entry', () => {
  assert.equal(formatTime(new Date(2025, 0, 9, 6, 8, 3)), '06:08:03');
  assert.equal(formatTime(new Date(2025, 0, 9, 14, 30, 0)), '14:30:00');
});

test('getWeekday identifies the day recorded for a walk', () => {
  assert.equal(getWeekday(new Date(2025, 0, 6, 12)), 'Monday');
  assert.equal(getWeekday(new Date(2025, 0, 12, 12)), 'Sunday');
});
