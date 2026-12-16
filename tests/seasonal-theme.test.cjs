const test = require('node:test');
const assert = require('node:assert/strict');
const { isHolidaySeason, getSaoPauloDateParts, getSeasonalState } = require('../public/seasonal-theme.js');

test('holiday mode begins on December 3 in São Paulo time', () => {
  assert.equal(isHolidaySeason(new Date('2026-12-02T23:59:59-03:00')), false);
  assert.equal(isHolidaySeason(new Date('2026-12-03T00:00:00-03:00')), true);
});

test('holiday mode includes December 26 and ends before December 27', () => {
  assert.equal(isHolidaySeason(new Date('2026-12-26T23:59:59-03:00')), true);
  assert.equal(isHolidaySeason(new Date('2026-12-27T00:00:00-03:00')), false);
});

test('holiday mode recurs in December every year', () => {
  assert.equal(isHolidaySeason(new Date('2027-12-03T12:00:00-03:00')), true);
  assert.equal(isHolidaySeason(new Date('2030-12-26T12:00:00-03:00')), true);
});

test('other months do not activate holiday mode', () => {
  assert.equal(isHolidaySeason(new Date('2026-11-26T12:00:00-03:00')), false);
  assert.equal(isHolidaySeason(new Date('2026-01-03T12:00:00-03:00')), false);
});

test('calendar boundaries use America/Sao_Paulo rather than UTC', () => {
  const instant = new Date('2026-12-03T02:30:00Z');
  assert.deepEqual(getSaoPauloDateParts(instant), { year: 2026, month: 12, day: 2 });
  assert.equal(isHolidaySeason(instant), false);
});

test('holiday option is available in season but classic style remains the default', () => {
  const state = getSeasonalState(new Date('2026-12-15T12:00:00-03:00'));
  assert.deepEqual(state, { available: true, active: false });
});

test('explicit holiday choice activates only while the seasonal option is available', () => {
  assert.deepEqual(getSeasonalState(new Date('2026-12-15T12:00:00-03:00'), true), { available: true, active: true });
  assert.deepEqual(getSeasonalState(new Date('2026-12-27T12:00:00-03:00'), true), { available: false, active: false });
});
