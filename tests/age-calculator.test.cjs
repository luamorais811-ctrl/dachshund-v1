const test = require('node:test');
const assert = require('node:assert/strict');
const {
  calculateAge,
  getNextMonthMilestone,
  getLifeStage,
  getFocusKey,
  getDetailedMomentKey,
  estimateHumanYears,
  normalizeToIso,
  formatDateBR
} = require('../public/age-calculator.js');

test('birth date today starts at zero days', () => {
  assert.deepEqual(calculateAge('2026-12-15', '2026-12-15'), {
    totalDays: 0,
    completedMonths: 0,
    years: 0,
    remainingMonths: 0,
    daysSinceAnniversary: 0
  });
});

test('one day after birth is measured as one day, not one month', () => {
  const age = calculateAge('2026-12-14', '2026-12-15');
  assert.equal(age.totalDays, 1);
  assert.equal(age.completedMonths, 0);
  assert.equal(age.daysSinceAnniversary, 1);
});

test('a calendar-month anniversary advances the completed month count', () => {
  const age = calculateAge('2026-11-15', '2026-12-15');
  assert.equal(age.completedMonths, 1);
  assert.equal(age.daysSinceAnniversary, 0);
});

test('month-end birthdays use a clamped anniversary in February', () => {
  const age = calculateAge('2025-01-31', '2025-02-28');
  assert.equal(age.completedMonths, 1);
  assert.equal(age.daysSinceAnniversary, 0);
});

test('days after a clamped February anniversary remain calendar days', () => {
  const age = calculateAge('2025-01-31', '2025-03-01');
  assert.equal(age.completedMonths, 1);
  assert.equal(age.daysSinceAnniversary, 1);
});

test('leap-day birthdays reach a clamped February anniversary next year', () => {
  const age = calculateAge('2024-02-29', '2025-02-28');
  assert.equal(age.completedMonths, 12);
  assert.equal(age.years, 1);
  assert.equal(age.remainingMonths, 0);
  assert.equal(age.daysSinceAnniversary, 0);
});

test('years, remaining months, and days are calculated together', () => {
  const age = calculateAge('2020-01-15', '2025-07-20');
  assert.equal(age.completedMonths, 66);
  assert.equal(age.years, 5);
  assert.equal(age.remainingMonths, 6);
  assert.equal(age.daysSinceAnniversary, 5);
});

test('future and malformed dates are rejected', () => {
  assert.equal(calculateAge('2026-12-16', '2026-12-15'), null);
  assert.equal(calculateAge('2025-02-29', '2026-12-15'), null);
  assert.equal(calculateAge('not-a-date', '2026-12-15'), null);
});

test('calculation has no product-defined maximum age', () => {
  const age = calculateAge('0001-01-01', '2026-12-15');
  assert.ok(age);
  assert.ok(age.years > 1000);
});

test('life-stage and educational-focus boundaries stay explicit', () => {
  assert.equal(getLifeStage(8), 'puppy');
  assert.equal(getLifeStage(9), 'youngAdult');
  assert.equal(getLifeStage(47), 'youngAdult');
  assert.equal(getLifeStage(48), 'matureAdult');
  assert.equal(getFocusKey(0), 'earlyWeeks');
  assert.equal(getFocusKey(2), 'socialization');
  assert.equal(getFocusKey(8), 'puppyGrowth');
  assert.equal(getFocusKey(9), 'youngAdultCare');
  assert.equal(getFocusKey(48), 'matureAdultCare');
});

test('next monthly milestone reports the calendar date, days remaining, and progress', () => {
  assert.deepEqual(getNextMonthMilestone('2026-11-30', '2026-12-15'), {
    nextCompletedMonth: 1,
    date: '2026-12-30',
    daysRemaining: 15,
    elapsedDays: 15,
    milestoneSpanDays: 30,
    progressPercent: 50
  });
});

test('next milestone advances from a clamped February anniversary', () => {
  assert.deepEqual(getNextMonthMilestone('2025-01-31', '2025-02-28'), {
    nextCompletedMonth: 2,
    date: '2025-03-31',
    daysRemaining: 31,
    elapsedDays: 0,
    milestoneSpanDays: 31,
    progressPercent: 0
  });
});

test('next milestone handles leap-day births and rejects invalid or future dates', () => {
  assert.equal(getNextMonthMilestone('2024-02-29', '2025-02-28').date, '2025-03-29');
  assert.equal(getNextMonthMilestone('2027-01-01', '2026-12-15'), null);
  assert.equal(getNextMonthMilestone('2025-02-29', '2026-12-15'), null);
});

test('detailed moment windows and educational human-year estimates stay accurate', () => {
  assert.equal(getDetailedMomentKey(0), 'neonatal');
  assert.equal(getDetailedMomentKey(3), 'socialization');
  assert.equal(getDetailedMomentKey(6), 'puppyGrowth');
  assert.equal(getDetailedMomentKey(24), 'youngAdult');
  assert.equal(getDetailedMomentKey(48), 'primeAdult');
  assert.equal(getDetailedMomentKey(96), 'seniorCare');
  assert.equal(estimateHumanYears(0), 1);
  assert.equal(estimateHumanYears(12), 15);
  assert.equal(estimateHumanYears(24), 24);
  assert.equal(estimateHumanYears(84), 44);
  assert.equal(estimateHumanYears(-1), null);
});

test('Brazilian DD/MM/YYYY date format is parsed, validated, and formatted accurately', () => {
  assert.equal(normalizeToIso('15/03/2024'), '2024-03-15');
  assert.equal(normalizeToIso('29/02/2024'), '2024-02-29');
  assert.equal(normalizeToIso('31/02/2024'), null);
  assert.equal(normalizeToIso('13/25/2024'), null);
  assert.equal(formatDateBR('2024-03-15'), '15/03/2024');
  assert.equal(formatDateBR('15/03/2024'), '15/03/2024');
  const age = calculateAge('15/01/2020', '20/07/2025');
  assert.equal(age.years, 5);
  assert.equal(age.remainingMonths, 6);
  assert.equal(age.daysSinceAnniversary, 5);
});
