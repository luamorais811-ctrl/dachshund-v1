(function (root) {
  'use strict';

  const TIME_ZONE = 'America/Sao_Paulo';
  const THEME_COPY = {
    pt: {
      holiday: 'Natal',
      classic: 'Clássico',
      activate: 'Ativar edição de Natal',
      deactivate: 'Desativar Natal e voltar ao estilo clássico',
      badge: 'Edição de Natal ativada · 3–26 de dezembro'
    },
    en: {
      holiday: 'Holiday',
      classic: 'Classic',
      activate: 'Turn on the holiday edition',
      deactivate: 'Turn off the holiday edition and return to classic style',
      badge: 'Holiday edition on · Dec 3–26'
    },
    es: {
      holiday: 'Navidad',
      classic: 'Clásico',
      activate: 'Activar la edición navideña',
      deactivate: 'Desactivar la edición navideña y volver al estilo clásico',
      badge: 'Edición navideña activada · 3–26 de diciembre'
    }
  };

  function getSaoPauloDateParts(date = new Date()) {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: TIME_ZONE,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    }).formatToParts(date);

    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return {
      year: Number(values.year),
      month: Number(values.month),
      day: Number(values.day)
    };
  }

  function isHolidaySeason(date = new Date()) {
    const { month, day } = getSaoPauloDateParts(date);
    return month === 12 && day >= 3 && day <= 26;
  }

  function getSeasonalState(date = new Date(), optedIn = false) {
    const available = isHolidaySeason(date);
    return { available, active: available && Boolean(optedIn) };
  }

  function getLocale(document) {
    const lang = document.documentElement.lang.toLowerCase();
    if (lang.startsWith('en')) return 'en';
    if (lang.startsWith('es')) return 'es';
    return 'pt';
  }

  function initialize(document, view) {
    const toggle = document.querySelector('.seasonal-toggle');
    if (!toggle) return;

    const label = toggle.querySelector('.seasonal-toggle-label');
    if (!label) return;

    let optedIn = false;
    let badge = null;
    let badgeCopy = null;

    function updateControl(active) {
      const copy = THEME_COPY[getLocale(document)];
      label.textContent = active ? copy.classic : copy.holiday;
      toggle.setAttribute('aria-label', active ? copy.deactivate : copy.activate);
      toggle.setAttribute('aria-pressed', String(active));
      toggle.classList.toggle('is-active', active);
    }

    function ensureBadge(copy) {
      const hero = document.querySelector('.hero, .portrait-hero');
      if (!hero) return;
      if (!badge || !badge.isConnected) {
        badge = document.createElement('p');
        badge.className = 'seasonal-note';
        badge.setAttribute('role', 'note');

        const ornament = document.createElement('span');
        ornament.className = 'seasonal-note-mark';
        ornament.setAttribute('aria-hidden', 'true');
        ornament.textContent = '✦';

        badgeCopy = document.createElement('span');
        badgeCopy.className = 'seasonal-note-copy';
        badge.append(ornament, badgeCopy);
        hero.append(badge);
      }
      badgeCopy.textContent = copy.badge;
    }

    function removeBadge() {
      badge?.remove();
      badge = null;
      badgeCopy = null;
    }

    function refreshSeason() {
      const now = new Date();
      let state = getSeasonalState(now, optedIn);
      if (!state.available) optedIn = false;
      state = getSeasonalState(now, optedIn);

      toggle.hidden = !state.available;
      document.documentElement.classList.toggle('holiday-season', state.active);
      document.documentElement.dataset.season = state.active ? 'holiday' : 'regular';
      document.documentElement.dataset.seasonAvailable = String(state.available);
      updateControl(state.active);

      if (state.active) ensureBadge(THEME_COPY[getLocale(document)]);
      else removeBadge();
    }

    toggle.addEventListener('click', () => {
      if (!isHolidaySeason(new Date())) {
        optedIn = false;
        refreshSeason();
        return;
      }
      optedIn = !optedIn;
      refreshSeason();
    });

    document.addEventListener('localechange', refreshSeason);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshSeason();
    });
    view.addEventListener('pageshow', refreshSeason);
    view.setInterval(refreshSeason, 30 * 60 * 1000);
    refreshSeason();
  }

  const api = { getSaoPauloDateParts, isHolidaySeason, getSeasonalState };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root.document && root.window) initialize(root.document, root.window);
})(typeof globalThis !== 'undefined' ? globalThis : window);
