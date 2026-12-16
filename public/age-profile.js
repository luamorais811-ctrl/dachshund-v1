(() => {
  const calculator = window.DachshundAgeCalculator;
  const form = document.querySelector('#age-form');
  if (!calculator || !form) return;

  const copy = {
    pt: {
      eyebrow: 'PERFIL DO SEU DACHSHUND',
      title: 'Cada fase tem seu próprio jeito de cuidar.',
      intro: 'Informe o nome e a data de nascimento para ver a idade cronológica e um foco educativo da fase atual.',
      formTitle: 'Quem é seu companheiro?',
      nameLabel: 'Nome do dachshund',
      namePlaceholder: 'Ex.: Amora',
      birthLabel: 'Data de nascimento',
      remember: 'Lembrar neste dispositivo',
      rememberNote: 'Opcional. O nome e a data ficam apenas neste navegador; desmarque para não salvar.',
      calculate: 'Ver idade e fase',
      emptyTitle: 'O perfil aparece aqui',
      emptyCopy: 'Preencha os dois campos para calcular a idade em anos, meses e dias completos.',
      resultEyebrow: 'FASE DE VIDA',
      agePhrase: 'de idade',
      monthLabel: 'Mês de referência',
      totalDaysLabel: 'Dias completos de vida',
      milestoneTitle: 'Próximo marco mensal',
      milestoneProgressLabel: 'Progresso até o próximo mês completo',
      milestoneText: (month, date, days) => `Próximo marco: ${month} ${month === 1 ? 'mês completo' : 'meses completos'} em ${date}. Faltam ${days} ${days === 1 ? 'dia' : 'dias'}.`,
      stageTipsTitle: 'Sugestões práticas para esta fase',
      stageTips: {
        puppy: ['Alinhe vacinação e consultas com o médico-veterinário.', 'Ofereça experiências curtas, positivas e graduais.', 'Observe apetite, sono e comportamento; compartilhe mudanças nas consultas.'],
        youngAdult: ['Mantenha movimento e brincadeiras adequados ao indivíduo.', 'Use reforço positivo e atividades que estimulem a mente.', 'Observe peso e conforto ao se movimentar; tire dúvidas nas consultas.'],
        matureAdult: ['Acompanhe condição corporal, saúde oral e mobilidade.', 'Relate mudanças de apetite, energia ou comportamento ao veterinário.', 'Revise alimentação e prevenção conforme o histórico individual.']
      },
      timelineLabel: 'Etapas amplas da vida',
      stageNames: { puppy: 'Filhote', youngAdult: 'Jovem adulto', matureAdult: 'Adulto maduro' },
      stageDescriptions: {
        puppy: 'A AAHA define esta fase do nascimento ao fim do crescimento rápido, que costuma ocorrer por volta de 6–9 meses e varia com porte e raça.',
        youngAdult: 'A maturidade física e social chega em ritmos diferentes; em muitos cães, pode continuar até cerca de 3–4 anos.',
        matureAdult: 'Esta fase vem após a maturidade. A etapa sênior é estimada no último quarto da expectativa de vida individual, sem um mês universal de início.'
      },
      focusTitle: 'Foco educativo desta fase',
      focus: {
        earlyWeeks: 'Primeiras semanas',
        socialization: 'Socialização e experiências positivas',
        puppyGrowth: 'Aprendizagem e crescimento',
        youngAdultCare: 'Rotina de jovem adulto',
        matureAdultCare: 'Prevenção no adulto maduro'
      },
      focusCopy: {
        earlyWeeks: 'Nas primeiras semanas, priorize cuidados adequados à idade, ambiente seguro e acompanhamento do desenvolvimento com um adulto responsável e o médico-veterinário. O perfil não avalia saúde individual.',
        socialization: 'A janela mais sensível para socialização é descrita aproximadamente entre 3 e 14 semanas. Ofereça experiências curtas, positivas e graduais; combine exposição e vacinação com o veterinário.',
        puppyGrowth: 'Mantenha rotina previsível, treino com reforço positivo, adaptação tranquila à higiene e atividade adequada. O crescimento rápido costuma desacelerar entre 6 e 9 meses, com variação por porte e raça.',
        youngAdultCare: 'Consolide hábitos de movimento, enriquecimento, higiene e prevenção. A maturidade física e social pode continuar até 3–4 anos; ajuste rotina e alimentação com orientação veterinária.',
        matureAdultCare: 'Acompanhe condição corporal, saúde oral, mobilidade e mudanças de comportamento nas consultas preventivas. A idade sênior depende da expectativa de vida estimada, do porte e da saúde individual.'
      },
      variation: 'As fases são referências amplas, não marcos biológicos exatos para cada mês. Porte, raça, saúde e indivíduo mudam o ritmo de desenvolvimento.',
      seniorNote: 'Não há idade máxima ou corte universal para a fase sênior. Converse com o veterinário sobre o histórico e a expectativa de vida do seu cão.',
      shareOpenLabel: 'Abrir perfil compartilhável em nova aba',
      share: 'Criar link para compartilhar',
      sharePrivacy: 'O link inclui o nome e a data de nascimento no endereço. Compartilhe apenas com pessoas de confiança.',
      linkLabel: 'Link do perfil',
      copied: 'Link copiado. Ele contém o nome e a data de nascimento.',
      copyFailed: 'Não foi possível copiar automaticamente. Selecione e copie o link abaixo.',
      sharingCancelled: 'Compartilhamento cancelado; o link continua disponível abaixo.',
      sourcesTitle: 'Referências educativas',
      sources: {
        aaha: 'AAHA — fases da vida canina',
        avma: 'AVMA — socialização de cães e gatos',
        ucDavis: 'UC Davis — socialização de filhotes'
      },
      errors: {
        name: 'Digite o nome do dachshund.',
        birth: 'Informe a data de nascimento.',
        future: 'A data de nascimento não pode estar no futuro.',
        invalid: 'Confira a data de nascimento e tente novamente.'
      },
      messages: { copied: 'Link copiado. Ele contém o nome e a data de nascimento.', copyFailed: 'Não foi possível copiar automaticamente. Selecione e copie o link abaixo.', sharingCancelled: 'Compartilhamento cancelado; o link continua disponível abaixo.', storageFail: 'O navegador não permitiu salvar este perfil; você ainda pode consultá-lo nesta visita.' },
      days: ['dia', 'dias'], months: ['mês', 'meses'], years: ['ano', 'anos']
    },
    en: {
      eyebrow: 'YOUR DACHSHUND PROFILE',
      title: 'Every life stage calls for its own care.',
      intro: 'Enter a name and date of birth to see chronological age and an educational focus for the current stage.',
      formTitle: 'Who is your companion?',
      nameLabel: 'Dachshund’s name',
      namePlaceholder: 'e.g., Poppy',
      birthLabel: 'Date of birth',
      remember: 'Remember on this device',
      rememberNote: 'Optional. Name and date stay in this browser only; leave unchecked to avoid saving.',
      calculate: 'See age and life stage',
      emptyTitle: 'Your profile will appear here',
      emptyCopy: 'Enter both fields to calculate age in complete years, months, and days.',
      resultEyebrow: 'LIFE STAGE',
      agePhrase: 'old',
      monthLabel: 'Reference month',
      totalDaysLabel: 'Completed days of life',
      milestoneTitle: 'Next monthly milestone',
      milestoneProgressLabel: 'Progress to the next completed month',
      milestoneText: (month, date, days) => `Next milestone: ${month} completed ${month === 1 ? 'month' : 'months'} on ${date}. ${days} ${days === 1 ? 'day' : 'days'} to go.`,
      stageTipsTitle: 'Practical ideas for this stage',
      stageTips: {
        puppy: ['Coordinate vaccines and check-ups with your veterinarian.', 'Offer brief, positive, gradual experiences.', 'Notice appetite, sleep, and behavior; discuss changes at check-ups.'],
        youngAdult: ['Keep movement and play suited to the individual dog.', 'Use reward-based training and activities that engage the mind.', 'Watch body weight and comfort while moving; raise concerns at check-ups.'],
        matureAdult: ['Monitor body condition, oral health, and mobility.', 'Tell your veterinarian about appetite, energy, or behavior changes.', 'Review food and preventive care in light of the dog’s history.']
      },
      timelineLabel: 'Broad life stages',
      stageNames: { puppy: 'Puppy', youngAdult: 'Young adult', matureAdult: 'Mature adult' },
      stageDescriptions: {
        puppy: 'AAHA defines this stage from birth until rapid growth ends, often around 6–9 months, depending on breed and size.',
        youngAdult: 'Physical and social maturity progress at different rates; in many dogs, they may continue until about 3–4 years.',
        matureAdult: 'This stage follows maturity. Senior status is estimated within the last quarter of an individual lifespan, not at one universal month.'
      },
      focusTitle: 'Educational focus for this stage',
      focus: {
        earlyWeeks: 'The first weeks',
        socialization: 'Socialization and positive experiences',
        puppyGrowth: 'Learning and growth',
        youngAdultCare: 'Young adult routine',
        matureAdultCare: 'Prevention for mature adults'
      },
      focusCopy: {
        earlyWeeks: 'In the first weeks, prioritize age-appropriate care, a safe environment, and developmental follow-up with a responsible adult and veterinarian. This profile does not assess individual health.',
        socialization: 'The most sensitive socialization period is described as approximately 3–14 weeks. Offer brief, positive, gradual experiences; discuss exposure and vaccination with your veterinarian.',
        puppyGrowth: 'Keep routines predictable, use reward-based training, introduce grooming calmly, and choose age-appropriate activity. Rapid growth often slows around 6–9 months, with variation by breed and size.',
        youngAdultCare: 'Build habits for movement, enrichment, grooming, and preventive care. Physical and social maturity may continue until 3–4 years; adjust routine and diet with veterinary guidance.',
        matureAdultCare: 'Track body condition, oral health, mobility, and behavior changes during preventive visits. Senior status depends on estimated lifespan, size, and individual health.'
      },
      variation: 'Life stages are broad care guides, not exact biological milestones for each month. Breed, size, health, and individual development vary.',
      seniorNote: 'There is no universal maximum age or cutoff for the senior stage. Ask your veterinarian to consider your dog’s history and expected lifespan.',
      shareOpenLabel: 'Open the shareable profile in a new tab',
      share: 'Create a shareable link',
      sharePrivacy: 'The link includes the dog’s name and date of birth in its address. Share it only with people you trust.',
      linkLabel: 'Profile link',
      copied: 'Link copied. It contains the dog’s name and date of birth.',
      copyFailed: 'Automatic copying failed. Select and copy the link below.',
      sharingCancelled: 'Sharing was cancelled; the link remains available below.',
      sourcesTitle: 'Educational references',
      sources: {
        aaha: 'AAHA — canine life stages',
        avma: 'AVMA — socialization of dogs and cats',
        ucDavis: 'UC Davis — puppy socialization'
      },
      errors: {
        name: 'Enter the dachshund’s name.',
        birth: 'Enter a date of birth.',
        future: 'The date of birth cannot be in the future.',
        invalid: 'Check the date of birth and try again.'
      },
      messages: { copied: 'Link copied. It contains the dog’s name and date of birth.', copyFailed: 'Automatic copying failed. Select and copy the link below.', sharingCancelled: 'Sharing was cancelled; the link remains available below.', storageFail: 'Your browser did not allow this profile to be saved; you can still view it during this visit.' },
      days: ['day', 'days'], months: ['month', 'months'], years: ['year', 'years']
    },
    es: {
      eyebrow: 'PERFIL DE TU DACHSHUND',
      title: 'Cada etapa tiene su propia forma de cuidado.',
      intro: 'Escribe el nombre y la fecha de nacimiento para ver la edad cronológica y un enfoque educativo de la etapa actual.',
      formTitle: '¿Quién es tu compañero?',
      nameLabel: 'Nombre del dachshund',
      namePlaceholder: 'Ej.: Mora',
      birthLabel: 'Fecha de nacimiento',
      remember: 'Recordar en este dispositivo',
      rememberNote: 'Opcional. El nombre y la fecha se guardan solo en este navegador; déjalo sin marcar para no guardarlos.',
      calculate: 'Ver edad y etapa',
      emptyTitle: 'El perfil aparecerá aquí',
      emptyCopy: 'Completa ambos campos para calcular la edad en años, meses y días completos.',
      resultEyebrow: 'ETAPA DE VIDA',
      agePhrase: 'de edad',
      monthLabel: 'Mes de referencia',
      totalDaysLabel: 'Días completos de vida',
      milestoneTitle: 'Próximo hito mensual',
      milestoneProgressLabel: 'Progreso hasta el próximo mes completo',
      milestoneText: (month, date, days) => `Próximo hito: ${month} ${month === 1 ? 'mes completo' : 'meses completos'} el ${date}. Faltan ${days} ${days === 1 ? 'día' : 'días'}.`,
      stageTipsTitle: 'Ideas prácticas para esta etapa',
      stageTips: {
        puppy: ['Coordina vacunas y consultas con el veterinario.', 'Ofrece experiencias breves, positivas y graduales.', 'Observa apetito, sueño y conducta; comenta los cambios en consulta.'],
        youngAdult: ['Mantén movimiento y juegos adecuados para cada perro.', 'Usa refuerzo positivo y actividades que estimulen su mente.', 'Observa el peso y la comodidad al moverse; consulta tus dudas.'],
        matureAdult: ['Controla condición corporal, salud oral y movilidad.', 'Comenta con el veterinario cambios de apetito, energía o conducta.', 'Revisa alimentación y prevención según su historial individual.']
      },
      timelineLabel: 'Etapas generales de la vida',
      stageNames: { puppy: 'Cachorro', youngAdult: 'Adulto joven', matureAdult: 'Adulto maduro' },
      stageDescriptions: {
        puppy: 'La AAHA define esta etapa desde el nacimiento hasta el fin del crecimiento rápido, que suele ocurrir hacia los 6–9 meses y varía según raza y tamaño.',
        youngAdult: 'La madurez física y social avanza a ritmos distintos; en muchos perros puede continuar hasta los 3–4 años.',
        matureAdult: 'Esta etapa sigue a la madurez. La etapa sénior se estima en el último cuarto de la esperanza de vida individual, no en un mes universal.'
      },
      focusTitle: 'Enfoque educativo de esta etapa',
      focus: {
        earlyWeeks: 'Las primeras semanas',
        socialization: 'Socialización y experiencias positivas',
        puppyGrowth: 'Aprendizaje y crecimiento',
        youngAdultCare: 'Rutina de adulto joven',
        matureAdultCare: 'Prevención en el adulto maduro'
      },
      focusCopy: {
        earlyWeeks: 'En las primeras semanas, prioriza los cuidados adecuados a la edad, un entorno seguro y el seguimiento del desarrollo con una persona responsable y el veterinario. Este perfil no evalúa la salud individual.',
        socialization: 'El periodo más sensible para la socialización se describe aproximadamente entre las 3 y 14 semanas. Ofrece experiencias breves, positivas y graduales; consulta con el veterinario sobre exposición y vacunación.',
        puppyGrowth: 'Mantén rutinas previsibles, usa refuerzo positivo, acostúmbralo al aseo con calma y elige actividad adecuada a su edad. El crecimiento rápido suele desacelerarse entre los 6 y 9 meses, con variación por raza y tamaño.',
        youngAdultCare: 'Consolida hábitos de movimiento, enriquecimiento, higiene y prevención. La madurez física y social puede continuar hasta los 3–4 años; adapta la rutina y la alimentación con orientación veterinaria.',
        matureAdultCare: 'Controla la condición corporal, la salud oral, la movilidad y los cambios de conducta en las consultas preventivas. La etapa sénior depende de la esperanza de vida estimada, el tamaño y la salud individual.'
      },
      variation: 'Las etapas son referencias generales de cuidado, no hitos biológicos exactos de cada mes. El desarrollo varía según raza, tamaño, salud e individuo.',
      seniorNote: 'No existe una edad máxima ni un límite universal para la etapa sénior. Consulta con el veterinario el historial y la esperanza de vida de tu perro.',
      shareOpenLabel: 'Abrir el perfil para compartir en una pestaña nueva',
      share: 'Crear enlace para compartir',
      sharePrivacy: 'El enlace incluye el nombre y la fecha de nacimiento en la dirección. Compártelo solo con personas de confianza.',
      linkLabel: 'Enlace del perfil',
      copied: 'Enlace copiado. Incluye el nombre y la fecha de nacimiento.',
      copyFailed: 'No se pudo copiar automáticamente. Selecciona y copia el enlace de abajo.',
      sharingCancelled: 'Se canceló el uso compartido; el enlace sigue disponible abajo.',
      sourcesTitle: 'Referencias educativas',
      sources: {
        aaha: 'AAHA — etapas de vida canina',
        avma: 'AVMA — socialización de perros y gatos',
        ucDavis: 'UC Davis — socialización de cachorros'
      },
      errors: {
        name: 'Escribe el nombre del dachshund.',
        birth: 'Indica la fecha de nacimiento.',
        future: 'La fecha de nacimiento no puede ser futura.',
        invalid: 'Comprueba la fecha de nacimiento e inténtalo de nuevo.'
      },
      messages: { copied: 'Enlace copiado. Incluye el nombre y la fecha de nacimiento.', copyFailed: 'No se pudo copiar automáticamente. Selecciona y copia el enlace de abajo.', sharingCancelled: 'Se canceló el uso compartido; el enlace sigue disponible abajo.', storageFail: 'El navegador no permitió guardar el perfil; aún puedes consultarlo durante esta visita.' },
      days: ['día', 'días'], months: ['mes', 'meses'], years: ['año', 'años']
    }
  };

  const elements = {
    eyebrow: document.querySelector('#age-eyebrow'),
    title: document.querySelector('#age-title'),
    intro: document.querySelector('#age-intro'),
    formTitle: document.querySelector('#age-form-title'),
    nameLabel: document.querySelector('#age-name-label'),
    name: document.querySelector('#dog-name'),
    birthLabel: document.querySelector('#age-birth-label'),
    remember: document.querySelector('#age-remember-label'),
    rememberNote: document.querySelector('#age-remember-note'),
    submit: document.querySelector('#age-submit'),
    emptyTitle: document.querySelector('#age-empty-title'),
    emptyCopy: document.querySelector('#age-empty-copy'),
    output: document.querySelector('#age-output'),
    empty: document.querySelector('#age-empty'),
    resultEyebrow: document.querySelector('#age-result-eyebrow'),
    resultName: document.querySelector('#age-result-name'),
    resultAge: document.querySelector('#age-result-age'),
    ageMonth: document.querySelector('#age-month-reference'),
    totalDays: document.querySelector('#age-total-days'),
    milestoneTitle: document.querySelector('#age-milestone-title'),
    milestoneCopy: document.querySelector('#age-milestone-copy'),
    milestoneProgressLabel: document.querySelector('#age-milestone-progress-label'),
    milestoneProgress: document.querySelector('#age-milestone-progress'),
    milestonePercent: document.querySelector('#age-milestone-percent'),
    stage: document.querySelector('#age-stage'),
    stageDescription: document.querySelector('#age-stage-description'),
    focusTitle: document.querySelector('#age-focus-title'),
    focusHeading: document.querySelector('#age-focus-heading'),
    focusCopy: document.querySelector('#age-focus-copy'),
    stageTipsTitle: document.querySelector('#age-stage-tips-title'),
    stageTips: document.querySelector('#age-stage-tips'),
    variation: document.querySelector('#age-variation'),
    seniorNote: document.querySelector('#age-senior-note'),
    share: document.querySelector('#age-share'),
    shareOpen: document.querySelector('#age-share-open'),
    sharePrivacy: document.querySelector('#age-share-privacy'),
    shareLinkLabel: document.querySelector('#age-share-link-label'),
    shareUrl: document.querySelector('#age-share-url'),
    status: document.querySelector('#age-status'),
    sourcesTitle: document.querySelector('#age-sources-title'),
    sourceLinks: [...document.querySelectorAll('[data-age-source]')],
    birth: document.querySelector('#dog-birth'),
    rememberCheckbox: document.querySelector('#age-remember'),
    stageItems: [...document.querySelectorAll('[data-age-stage]')]
  };

  const storageKey = 'dachshund-age-profile-v1';
  let locale = 'pt';

  function currentLocale() {
    const language = document.documentElement.lang.toLowerCase();
    if (language.startsWith('en')) return 'en';
    if (language.startsWith('es')) return 'es';
    return 'pt';
  }

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function setLocale(nextLocale) {
    locale = ['pt', 'en', 'es'].includes(nextLocale) ? nextLocale : 'pt';
    const words = copy[locale];
    const set = (element, value) => { if (element) element.textContent = value; };
    set(elements.eyebrow, words.eyebrow);
    set(elements.title, words.title);
    set(elements.intro, words.intro);
    set(elements.formTitle, words.formTitle);
    set(elements.nameLabel, words.nameLabel);
    set(elements.birthLabel, words.birthLabel);
    set(elements.remember, words.remember);
    set(elements.rememberNote, words.rememberNote);
    set(elements.submit, words.calculate);
    set(elements.emptyTitle, words.emptyTitle);
    set(elements.emptyCopy, words.emptyCopy);
    set(elements.resultEyebrow, words.resultEyebrow);
    set(elements.focusTitle, words.focusTitle);
    set(elements.milestoneTitle, words.milestoneTitle);
    set(elements.milestoneProgressLabel, words.milestoneProgressLabel);
    set(elements.stageTipsTitle, words.stageTipsTitle);
    set(elements.variation, words.variation);
    set(elements.seniorNote, words.seniorNote);
    set(elements.share, words.share);
    set(elements.shareOpen, words.shareOpenLabel);
    set(elements.sharePrivacy, words.sharePrivacy);
    set(elements.shareLinkLabel, words.linkLabel);
    set(elements.sourcesTitle, words.sourcesTitle);
    document.querySelector('#age-stage-track')?.setAttribute('aria-label', words.timelineLabel);
    elements.stageItems.forEach(item => {
      const label = item.querySelector('.age-stage-name');
      if (label) label.textContent = words.stageNames[item.dataset.ageStage];
    });
    if (elements.name) elements.name.placeholder = words.namePlaceholder;
    elements.sourceLinks.forEach(link => {
      const key = link.dataset.ageSource;
      if (words.sources[key]) link.textContent = words.sources[key];
    });
    const messageKey = elements.status?.dataset.messageKey;
    if (messageKey) set(elements.status, words.messages[messageKey] || words.errors[messageKey] || '');
    if (elements.output && !elements.output.hidden && elements.resultName?.dataset.dogName) {
      renderResult(elements.resultName.dataset.dogName, elements.resultName.dataset.birthDate);
    }
    if (elements.shareOpen && !elements.shareOpen.hidden && elements.shareUrl?.value) {
      const sharedUrl = new URL(elements.shareUrl.value, window.location.href);
      sharedUrl.searchParams.set('lang', locale);
      elements.shareUrl.value = sharedUrl.toString();
      elements.shareOpen.href = sharedUrl.toString();
    }
  }

  function plural(value, forms) {
    return `${value} ${value === 1 ? forms[0] : forms[1]}`;
  }

  function formatAge(age) {
    const words = copy[locale];
    if (age.completedMonths === 0) return plural(age.totalDays, words.days);
    const parts = [];
    if (age.years) parts.push(plural(age.years, words.years));
    if (age.remainingMonths) parts.push(plural(age.remainingMonths, words.months));
    if (age.daysSinceAnniversary) parts.push(plural(age.daysSinceAnniversary, words.days));
    if (locale === 'en' && parts.length > 1) return `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
    if (locale === 'pt' && parts.length > 1) return `${parts.slice(0, -1).join(', ')} e ${parts.at(-1)}`;
    if (locale === 'es' && parts.length > 1) return `${parts.slice(0, -1).join(', ')} y ${parts.at(-1)}`;
    return parts[0] || plural(0, words.days);
  }

  function renderResult(name, birthDate) {
    const age = calculator.calculateAge(birthDate, new Date());
    if (!age) return false;
    const words = copy[locale];
    const stageKey = calculator.getLifeStage(age.completedMonths);
    const focusKey = calculator.getFocusKey(age.completedMonths);
    elements.output.hidden = false;
    elements.empty.hidden = true;
    elements.resultName.textContent = name;
    elements.resultName.dataset.dogName = name;
    elements.resultName.dataset.birthDate = birthDate;
    elements.resultAge.textContent = `${formatAge(age)} ${words.agePhrase}`;
    elements.ageMonth.textContent = `${words.monthLabel}: ${age.completedMonths}`;
    const milestone = calculator.getNextMonthMilestone(birthDate, new Date());
    const numberLocale = locale === 'pt' ? 'pt-BR' : locale;
    const milestoneDate = new Date(`${milestone.date}T00:00:00Z`);
    const formattedMilestoneDate = new Intl.DateTimeFormat(numberLocale, {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    }).format(milestoneDate);
    elements.totalDays.textContent = `${words.totalDaysLabel}: ${new Intl.NumberFormat(numberLocale).format(age.totalDays)}`;
    elements.milestoneCopy.textContent = words.milestoneText(
      milestone.nextCompletedMonth,
      formattedMilestoneDate,
      milestone.daysRemaining
    );
    elements.milestoneProgress.value = milestone.progressPercent;
    elements.milestoneProgress.setAttribute('aria-valuetext', `${milestone.progressPercent}%`);
    elements.milestonePercent.textContent = `${milestone.progressPercent}%`;
    elements.stage.textContent = words.stageNames[stageKey];
    elements.stageDescription.textContent = words.stageDescriptions[stageKey];
    elements.focusHeading.textContent = words.focus[focusKey];
    elements.focusCopy.textContent = words.focusCopy[focusKey];
    elements.stageTips.replaceChildren(...words.stageTips[stageKey].map(text => {
      const item = document.createElement('li');
      item.textContent = text;
      return item;
    }));
    elements.stageItems.forEach(item => {
      const active = item.dataset.ageStage === stageKey;
      item.classList.toggle('current', active);
      if (active) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    return true;
  }

  function setStatus(message, messageKey = '') {
    if (!elements.status) return;
    elements.status.textContent = message;
    if (messageKey) elements.status.dataset.messageKey = messageKey;
    else delete elements.status.dataset.messageKey;
  }

  function saveProfile(name, birthDate) {
    try {
      if (elements.rememberCheckbox.checked) {
        localStorage.setItem(storageKey, JSON.stringify({ name, birthDate }));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch (error) {
      setStatus(copy[locale].messages.storageFail, 'storageFail');
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const words = copy[locale];
    const name = elements.name.value.trim();
    const birthDate = elements.birth.value;
    setStatus('');
    if (!name) {
      setStatus(words.errors.name, 'name');
      elements.name.focus();
      return;
    }
    if (!birthDate) {
      setStatus(words.errors.birth, 'birth');
      elements.birth.focus();
      return;
    }
    if (birthDate > localDateString()) {
      setStatus(words.errors.future, 'future');
      elements.birth.focus();
      return;
    }
    if (!calculator.calculateAge(birthDate, new Date())) {
      setStatus(words.errors.invalid, 'invalid');
      elements.birth.focus();
      return;
    }
    saveProfile(name, birthDate);
    renderResult(name, birthDate);
  });

  elements.rememberCheckbox.addEventListener('change', () => {
    if (!elements.rememberCheckbox.checked) {
      try { localStorage.removeItem(storageKey); } catch (error) { /* Storage can be disabled. */ }
    }
  });

  elements.share.addEventListener('click', async () => {
    const name = elements.resultName.dataset.dogName;
    const birthDate = elements.resultName.dataset.birthDate;
    if (!name || !birthDate) return;
    const link = new URL(window.location.href);
    link.searchParams.set('dogName', name);
    link.searchParams.set('dogDob', birthDate);
    link.searchParams.set('lang', locale);
    link.hash = 'idade';
    elements.shareUrl.value = link.toString();
    elements.shareUrl.hidden = false;
    elements.shareLinkLabel.hidden = false;
    elements.shareOpen.href = link.toString();
    elements.shareOpen.textContent = copy[locale].shareOpenLabel;
    elements.shareOpen.hidden = false;
    setStatus('');

    if (navigator.share) {
      try {
        await navigator.share({ title: `Dachshund — ${name}`, text: copy[locale].sharePrivacy, url: link.toString() });
        return;
      } catch (error) {
        if (error?.name === 'AbortError') {
          setStatus(copy[locale].messages.sharingCancelled, 'sharingCancelled');
          return;
        }
      }
    }
    try {
      await navigator.clipboard.writeText(link.toString());
      setStatus(copy[locale].messages.copied, 'copied');
    } catch (error) {
      elements.shareUrl.focus();
      elements.shareUrl.select();
      setStatus(copy[locale].messages.copyFailed, 'copyFailed');
    }
  });

  elements.shareUrl.addEventListener('click', event => event.currentTarget.select());
  document.addEventListener('localechange', event => setLocale(event.detail?.locale));

  elements.birth.max = localDateString();
  setLocale(currentLocale());

  const params = new URLSearchParams(window.location.search);
  const linkedName = params.get('dogName');
  const linkedBirth = params.get('dogDob');
  if (linkedName && linkedBirth) {
    elements.name.value = linkedName.slice(0, 40);
    elements.birth.value = linkedBirth;
    if (elements.name.value && elements.birth.value) {
      form.requestSubmit();
      if (!elements.output.hidden) {
        document.querySelector('#idade')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (saved && typeof saved.name === 'string' && typeof saved.birthDate === 'string') {
        elements.name.value = saved.name.slice(0, 40);
        elements.birth.value = saved.birthDate;
        elements.rememberCheckbox.checked = true;
        renderResult(elements.name.value, elements.birth.value);
      }
    } catch (error) {
      // Invalid or unavailable local storage is ignored; the form remains usable.
    }
  }
})();
