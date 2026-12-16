(function attachAgeCalculator(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.DachshundAgeCalculator = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function createAgeCalculator() {
  const DAY_MS = 24 * 60 * 60 * 1000;

  function parseDate(value) {
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
      return {
        year: value.getFullYear(),
        month: value.getMonth() + 1,
        day: value.getDate(),
      };
    }
    if (typeof value !== 'string') return null;
    const trimmed = value.trim();
    let year;
    let month;
    let day;
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
      [year, month, day] = trimmed.split('-').map(Number);
    } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) {
      [day, month, year] = trimmed.split('/').map(Number);
    } else {
      return null;
    }
    if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return null;
    const date = new Date(utcDay(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return { year, month, day };
  }

  function normalizeToIso(value) {
    const parts = parseDate(value);
    if (!parts) return null;
    const year = String(parts.year).padStart(4, '0');
    const month = String(parts.month).padStart(2, '0');
    const day = String(parts.day).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatDateBR(value) {
    const parts = parseDate(value);
    if (!parts) return '';
    const day = String(parts.day).padStart(2, '0');
    const month = String(parts.month).padStart(2, '0');
    const year = String(parts.year).padStart(4, '0');
    return `${day}/${month}/${year}`;
  }

  function utcDay(year, monthIndex, day) {
    const date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(year, monthIndex, day);
    return date.getTime();
  }

  function asUtcDay(parts) {
    return utcDay(parts.year, parts.month - 1, parts.day);
  }

  function daysInMonth(year, monthIndex) {
    return new Date(utcDay(year, monthIndex + 1, 0)).getUTCDate();
  }

  function monthAnniversary(birth, monthsAfter) {
    const totalMonths = birth.year * 12 + (birth.month - 1) + monthsAfter;
    const year = Math.floor(totalMonths / 12);
    const monthIndex = totalMonths % 12;
    const day = Math.min(birth.day, daysInMonth(year, monthIndex));
    return utcDay(year, monthIndex, day);
  }

  function dateToIso(timestamp) {
    const date = new Date(timestamp);
    const year = String(date.getUTCFullYear()).padStart(4, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function calculateAge(birthValue, todayValue = new Date()) {
    const birth = parseDate(birthValue);
    const today = parseDate(todayValue);
    if (!birth || !today) return null;

    const birthTime = asUtcDay(birth);
    const todayTime = asUtcDay(today);
    if (birthTime > todayTime) return null;

    let completedMonths = (today.year - birth.year) * 12 + (today.month - birth.month);
    if (todayTime < monthAnniversary(birth, completedMonths)) completedMonths -= 1;

    const lastAnniversary = monthAnniversary(birth, completedMonths);
    const daysSinceAnniversary = Math.floor((todayTime - lastAnniversary) / DAY_MS);
    const totalDays = Math.floor((todayTime - birthTime) / DAY_MS);

    return {
      totalDays,
      completedMonths,
      years: Math.floor(completedMonths / 12),
      remainingMonths: completedMonths % 12,
      daysSinceAnniversary,
    };
  }

  function getNextMonthMilestone(birthValue, todayValue = new Date()) {
    const birth = parseDate(birthValue);
    const today = parseDate(todayValue);
    const age = calculateAge(birthValue, todayValue);
    if (!birth || !today || !age) return null;

    const todayTime = asUtcDay(today);
    const currentMilestone = monthAnniversary(birth, age.completedMonths);
    const nextMilestone = monthAnniversary(birth, age.completedMonths + 1);
    const milestoneSpanDays = Math.round((nextMilestone - currentMilestone) / DAY_MS);
    const elapsedDays = Math.floor((todayTime - currentMilestone) / DAY_MS);
    const daysRemaining = Math.ceil((nextMilestone - todayTime) / DAY_MS);
    const progressPercent = Math.max(0, Math.min(99, Math.floor((elapsedDays / milestoneSpanDays) * 100)));

    return {
      nextCompletedMonth: age.completedMonths + 1,
      date: dateToIso(nextMilestone),
      daysRemaining,
      elapsedDays,
      milestoneSpanDays,
      progressPercent,
    };
  }

  function getLifeStage(completedMonths) {
    if (!Number.isInteger(completedMonths) || completedMonths < 0) return null;
    if (completedMonths <= 8) return 'puppy';
    if (completedMonths <= 47) return 'youngAdult';
    return 'matureAdult';
  }

  function getFocusKey(completedMonths) {
    if (!Number.isInteger(completedMonths) || completedMonths < 0) return null;
    if (completedMonths <= 1) return 'earlyWeeks';
    if (completedMonths <= 3) return 'socialization';
    if (completedMonths <= 8) return 'puppyGrowth';
    if (completedMonths <= 47) return 'youngAdultCare';
    return 'matureAdultCare';
  }

  function getDetailedMomentKey(completedMonths) {
    if (!Number.isInteger(completedMonths) || completedMonths < 0) return null;
    if (completedMonths <= 1) return 'neonatal';
    if (completedMonths <= 3) return 'socialization';
    if (completedMonths <= 8) return 'puppyGrowth';
    if (completedMonths <= 35) return 'youngAdult';
    if (completedMonths <= 83) return 'primeAdult';
    return 'seniorCare';
  }

  function estimateHumanYears(completedMonths) {
    if (!Number.isInteger(completedMonths) || completedMonths < 0) return null;
    if (completedMonths === 0) return 1;
    if (completedMonths <= 12) return Math.max(1, Math.round((completedMonths / 12) * 15));
    if (completedMonths <= 24) return Math.round(15 + ((completedMonths - 12) / 12) * 9);
    const yearsAfterTwo = (completedMonths - 24) / 12;
    return Math.round(24 + yearsAfterTwo * 4);
  }

  return {
    calculateAge,
    getNextMonthMilestone,
    getLifeStage,
    getFocusKey,
    getDetailedMomentKey,
    estimateHumanYears,
    normalizeToIso,
    formatDateBR,
  };
});
