(() => {
  const calculator = window.DachshundAgeCalculator;
  const form = document.querySelector('#age-form');
  if (!calculator || !form) return;

  const copy = {
    pt: {
      eyebrow: 'CALCULADORA INTERATIVA · IDADE & COMPORTAMENTO',
      title: 'Descubra a idade e o comportamento do seu cão.',
      intro: 'Informe o nome e a data de nascimento — ou teste um dos 4 exemplos rápidos — para ver na hora a idade exata, o equivalente em anos humanos, o comportamento típico da fase e os cuidados recomendados.',
      formTitle: 'Dados do seu Dachshund',
      formSubtitle: 'Preencha abaixo para ver o resultado ao lado',
      quickLabel: 'Testar um exemplo rápido:',
      quickPresets: { puppy: 'Filhote · 4m', young: 'Jovem · 1a 6m', adult: 'Adulto · 3a', senior: 'Sênior · 9a' },
      nameLabel: 'Nome do dachshund',
      namePlaceholder: 'Ex.: Amora',
      birthLabel: 'Data de nascimento (DD/MM/AAAA)',
      birthPlaceholder: 'DD/MM/AAAA',
      remember: 'Lembrar neste dispositivo',
      rememberNote: 'Opcional. O nome e a data ficam apenas neste navegador; desmarque para não salvar.',
      calculate: 'Ver idade e fase agora',
      screenBrand: 'PAINEL DE IDADE · FASE DO MOMENTO',
      screenStandby: 'EM ESPERA',
      screenScanning: 'ANALISANDO FASE…',
      screenLive: 'PERFIL ATIVO · AO VIVO',
      scanLabel: 'Analisando idade e comportamento do momento…',
      emptyTitle: 'Pronto para analisar seu cão',
      emptyCopy: 'Digite o nome e a data de nascimento ao lado (ou clique em um exemplo rápido) para ver o diagnóstico completo da idade, do comportamento atual e dos cuidados do seu dachshund.',
      resultEyebrow: 'MOMENTO ATUAL DO COMPANHEIRO',
      agePhrase: 'de idade',
      humanAgeLabel: 'Equivalente educativo',
      humanAgeUnit: (y) => `~${y} ${y === 1 ? 'ano humano' : 'anos humanos'}`,
      monthLabel: 'Mês de referência',
      totalDaysLabel: 'Dias completos de vida',
      milestoneTitle: 'Próximo marco mensal',
      milestoneProgressLabel: 'Progresso até o próximo mês completo',
      milestoneText: (month, date, days) => `Próximo marco: ${month} ${month === 1 ? 'mês completo' : 'meses completos'} em ${date}. Faltam ${days} ${days === 1 ? 'dia' : 'dias'}.`,
      behaviorTitle: 'Comportamento & Energia do Momento',
      behaviorMeters: {
        energy: 'Energia & Disposição',
        curiosity: 'Curiosidade & Faro',
        bonding: 'Apego & Vínculo',
        spine: 'Atenção à Coluna (IVDD)'
      },
      careGridTitle: 'Cuidados recomendados para este momento',
      careLabels: {
        spine: 'Coluna & Movimento (IVDD)',
        nutrition: 'Nutrição & Peso ideal',
        vet: 'Veterinário & Prevenção',
        mind: 'Mente & Enriquecimento'
      },
      moments: {
        neonatal: {
          badge: '0–1 MÊS · NEONATAL',
          mood: 'Aconchego & Sono Profundo',
          behaviorSummary: 'Quase todo o dia é dedicado a mamar, dormir e sentir o calor do ninho. Olhos e ouvidos abrem gradualmente e o olfato já guia a busca por conforto.',
          meters: { energy: 24, curiosity: 38, bonding: 92, spine: 68 },
          signals: ['Sono longo e reparador', 'Busca instintiva por calor', 'Primeiros passinhos trêmulos'],
          spine: 'Apenas manuseio gentil apoiando sempre peito e quadril; zero escadas ou superfícies elevadas.',
          nutrition: 'Amamentação materna ou fórmula específica orientada pelo médico-veterinário; ganho de peso acompanhado diariamente.',
          vet: 'Ambiente aquecido, higiênico e silencioso; alinhar vermifugação inicial e primeira consulta pediátrica.',
          mind: 'Estímulo suave de toque e cheiros seguros junto à ninhada, preservando longos períodos de sono.'
        },
        socialization: {
          badge: '2–3 MESES · JANELA DE SOCIALIZAÇÃO',
          mood: 'Pequeno Descobridor',
          behaviorSummary: 'Mente esponja: cada som, piso e pessoa apresentados com gentileza moldam a confiança para a vida toda. Alterna picos de alegria com sonecas profundas.',
          meters: { energy: 76, curiosity: 96, bonding: 90, spine: 74 },
          signals: ['Explora tudo com a boca', 'Aprende rotina super rápido', 'Picos de energia + soneca'],
          spine: 'Ossos e placas de crescimento muito sensíveis: use pisos antiderrapantes e carregue no colo com apoio completo das costas.',
          nutrition: 'Ração completa para filhotes de porte pequeno (WSAVA) dividida em 3 a 4 refeições medidas ao dia.',
          vet: 'Calendário vacinal em curso e controle parasitário; passeios no chão somente após liberação veterinária.',
          mind: 'Janela ouro (3–14 semanas): apresente sons, texturas, pessoas e transporte no colo sempre com reforço positivo.'
        },
        puppyGrowth: {
          badge: '4–8 MESES · CRESCIMENTO RÁPIDO',
          mood: 'Explorador Destemido',
          behaviorSummary: 'Troca dentária e surto de coragem típica do Dachshund: quer escalar sofás, cavar cobertores e testar limites com charme. Reforço positivo e rampas fazem milagres agora.',
          meters: { energy: 92, curiosity: 95, bonding: 86, spine: 84 },
          signals: ['Mordisca na troca de dentes', 'Vontade de cavar mantas', 'Atenção máxima a cheiros'],
          spine: 'Instale rampas desde cedo para sofá e cama. Evite saltos repetidos e brincadeiras bruscas enquanto o dorso se alonga.',
          nutrition: 'Acompanhe o escore corporal magro (4–5/9) durante a troca dentária; evite excesso de petiscos calóricos.',
          vet: 'Revise reforços vacinais, dentição permanente e converse com o veterinário sobre o momento individual da castração (estudos citam cautela antes de 12 meses).',
          mind: 'Treino de autocontrole, caminhadas curtas com peitoral em Y e brinquedos de farejar para gastar energia sem impacto.'
        },
        youngAdult: {
          badge: '9–35 MESES · JOVEM ADULTO ATIVO',
          mood: 'Energia & Personalidade no Auge',
          behaviorSummary: 'Determinado, expressivo e extremamente leal ao tutor. O faro de caçador pede desafios mentais diários; sem enriquecimento, tende a vocalizar para avisar qualquer movimento.',
          meters: { energy: 89, curiosity: 94, bonding: 94, spine: 86 },
          signals: ['Sombra fiel pela casa', 'Faro investigativo intenso', 'Adora desafios com petiscos'],
          spine: 'Musculatura dorsal forte protege a coluna: prefira caminhadas regulares em ritmo constante e mantenha rampas no dia a dia.',
          nutrition: 'Transição para dieta de adulto completo (por volta de 10–12 meses, conforme porte) com porções pesadas em balança.',
          vet: 'Check-up anual, atualização vacinal, escovação dentária frequente e controle contínuo de pulgas, carrapatos e verminoses.',
          mind: 'Jogos de faro (tapete olfativo, busca de petiscos) e obediência positiva canalizam o instinto curioso do teckel.'
        },
        primeAdult: {
          badge: '3–6 ANOS · FASE ADULTA DE PICO',
          mood: 'Guardião Carinhoso & Equilibrado',
          behaviorSummary: 'Personalidade madura e previsível: ama cochilar enrolado em cobertores quentinhos, mas liga o modo explorador no primeiro clique da guia. Excelente foco para rotinas.',
          meters: { energy: 74, curiosity: 86, bonding: 98, spine: 96 },
          signals: ['Ama rotina e cobertores', 'Vigilância atenta da casa', 'Vínculo profundo com a família'],
          spine: 'Janela de maior incidência de hérnia de disco (IVDD) na raça: mantenha peso impecável, zero pulos de móveis e atenção imediata a rigidez ou dor.',
          nutrition: 'Controle rigoroso de calorias diárias (petiscos ≤ 10% do total) e monitoramento semestral da cintura e costelas palpáveis.',
          vet: 'Consultas preventivas anuais com avaliação ortopédica, neurológica básica, limpeza periodontal e exames de rotina.',
          mind: 'Rotina previsível, passeios exploratórios de 20–40 min com pausas para cheirar e conforto térmico em dias frios.'
        },
        seniorCare: {
          badge: '7+ ANOS · MATURIDADE & SÊNIOR',
          mood: 'Sabedoria Serena & Afeto',
          behaviorSummary: 'Ritmo mais tranquilo e muito apego emocional. Continua adorando farejar sem pressa e descansar em lugares aquecidos; valoriza previsibilidade, colo apoiado e pisos seguros.',
          meters: { energy: 48, curiosity: 72, bonding: 99, spine: 95 },
          signals: ['Prefere passeios sem pressa', 'Busca conforto térmico', 'Carinho constante com o tutor'],
          spine: 'Priorize rampas de inclinação suave, tapetes aderentes em toda a casa, cama ortopédica e passeios mais curtos e frequentes.',
          nutrition: 'Reavalie proteína de alta qualidade, ômega-3 e densidade calórica com o veterinário conforme massa muscular e exames.',
          vet: 'Consultas semestrais recomendadas pela AAHA: check-up cardíaco, renal, hepático, ocular, pressão arterial e saúde oral.',
          mind: 'Estimulação cognitiva leve com farejo calmo, previsibilidade na casa e carinho redobrado para preservar o bem-estar.'
        }
      },
      stageTipsTitle: 'Checklist prático da fase',
      stageTips: {
        puppy: [
          'Alinhe calendário de vacinas, vermifugação e prevenção de parasitas com o médico-veterinário.',
          'Ensine desde filhote a usar rampa e a aceitar escovação de dentes, orelhas e patas com reforço positivo.',
          'Ofereça experiências curtas, seguras e positivas; observe sono, apetite e evolução do peso.'
        ],
        youngAdult: [
          'Mantenha o dachshund magro (costelas fáceis de sentir sem excesso de gordura) para poupar os discos intervertebrais.',
          'Use peitoral em formato Y em vez de coleira que puxa o pescoço durante passeios.',
          'Combine caminhadas regulares com jogos de olfato para equilibrar corpo e mente.'
        ],
        matureAdult: [
          'Aumente a frequência dos check-ups preventivos (anuais ou semestrais na fase sênior) com foco em coluna, coração e boca.',
          'Procure atendimento imediato se notar dor súbita, postura arqueada, fraqueza ou dificuldade para caminhar.',
          'Adapte cama, piso e duração dos passeios para manter conforto articular e autonomia.'
        ]
      },
      timelineLabel: 'Etapas amplas da vida',
      stageNames: { puppy: 'Filhote', youngAdult: 'Jovem adulto', matureAdult: 'Adulto maduro / Sênior' },
      stageDescriptions: {
        puppy: 'A AAHA define esta fase do nascimento ao fim do crescimento rápido, por volta de 6–9 meses, variando conforme porte (Kaninchen, Miniatura ou Standard).',
        youngAdult: 'A maturidade física e social evolui em ritmos individuais, estendendo-se até cerca de 3–4 anos em muitos cães.',
        matureAdult: 'Fase após a maturidade plena. A etapa sênior corresponde ao último quarto da expectativa de vida individual — em dachshunds longevos, a prevenção contínua faz toda diferença.'
      },
      focusTitle: 'Foco educativo do momento',
      focus: {
        earlyWeeks: 'Primeiras semanas',
        socialization: 'Socialização e experiências positivas',
        puppyGrowth: 'Aprendizagem e crescimento seguro',
        youngAdultCare: 'Condicionamento e rotina de adulto',
        matureAdultCare: 'Prevenção contínua e longevidade'
      },
      focusCopy: {
        earlyWeeks: 'Nas primeiras semanas, priorize aquecimento, higiene, nutrição adequada à idade e acompanhamento com o médico-veterinário. O ecrã é educativo e não substitui exame clínico.',
        socialization: 'A janela mais sensível para socialização ocorre entre 3 e 14 semanas. Promova encontros calmos, positivos e graduais alinhados ao protocolo vacinal.',
        puppyGrowth: 'Consolide rotina previsível, treino sem punições, uso de rampas e higiene tranquila. O crescimento rápido costuma desacelerar entre 6 e 9 meses.',
        youngAdultCare: 'Mantenha condicionamento físico constante, peso controlado, enriquecimento mental e revisões anuais. A maturidade emocional pode continuar até 3–4 anos.',
        matureAdultCare: 'Acompanhe condição corporal, saúde oral, mobilidade da coluna e alterações sutis de energia ou apetite nas consultas preventivas.'
      },
      variation: 'Dados educativos baseados nas diretrizes AAHA, AVMA, Cornell e WSAVA. O ritmo de cada dachshund varia conforme porte, genética e histórico clínico.',
      seniorNote: 'Não há idade máxima fixa: muitos dachshunds vivem 14 a 16+ anos com peso saudável e prevenção veterinária em dia.',
      shareOpenLabel: 'Abrir perfil compartilhável em nova aba',
      share: 'Criar link para compartilhar',
      sharePrivacy: 'O link inclui o nome e a data de nascimento no endereço. Compartilhe apenas com pessoas de confiança.',
      linkLabel: 'Link do perfil',
      copied: 'Link copiado. Ele contém o nome e a data de nascimento.',
      copyFailed: 'Não foi possível copiar automaticamente. Selecione e copie o link abaixo.',
      sharingCancelled: 'Compartilhamento cancelado; o link continua disponível abaixo.',
      sourcesTitle: 'Referências veterinárias',
      sources: {
        aaha: 'AAHA — fases da vida canina',
        avma: 'AVMA — socialização de cães e gatos',
        ucDavis: 'UC Davis — socialização de filhotes'
      },
      errors: {
        name: 'Digite o nome do dachshund.',
        birth: 'Informe a data de nascimento no formato DD/MM/AAAA.',
        future: 'A data de nascimento não pode estar no futuro.',
        invalid: 'Confira a data no formato DD/MM/AAAA (ex.: 15/03/2024).'
      },
      messages: {
        copied: 'Link copiado. Ele contém o nome e a data de nascimento.',
        copyFailed: 'Não foi possível copiar automaticamente. Selecione e copie o link abaixo.',
        sharingCancelled: 'Compartilhamento cancelado; o link continua disponível abaixo.',
        storageFail: 'O navegador não permitiu salvar este perfil; você ainda pode consultá-lo nesta visita.'
      },
      days: ['dia', 'dias'], months: ['mês', 'meses'], years: ['ano', 'anos']
    },
    en: {
      eyebrow: 'INTERACTIVE CHECK · AGE & BEHAVIOR',
      title: 'Discover your dog’s age and current behavior.',
      intro: 'Enter a name and date of birth—or tap one of 4 quick examples—to see exact age, human-year equivalent, typical stage behavior, and recommended care right away.',
      formTitle: 'Your Dachshund’s details',
      formSubtitle: 'Fill in below to see the live readout beside',
      quickLabel: 'Try a quick example:',
      quickPresets: { puppy: 'Puppy · 4m', young: 'Young · 1y 6m', adult: 'Adult · 3y', senior: 'Senior · 9y' },
      nameLabel: 'Dachshund’s name',
      namePlaceholder: 'e.g., Poppy',
      birthLabel: 'Date of birth (DD/MM/YYYY)',
      birthPlaceholder: 'DD/MM/YYYY',
      remember: 'Remember on this device',
      rememberNote: 'Optional. Name and date stay in this browser only; leave unchecked to avoid saving.',
      calculate: 'Check age & stage now',
      screenBrand: 'AGE PANEL · CURRENT STAGE',
      screenStandby: 'STANDBY',
      screenScanning: 'SCANNING STAGE…',
      screenLive: 'PROFILE ACTIVE · LIVE',
      scanLabel: 'Analyzing age and current behavior…',
      emptyTitle: 'Ready to check your dog',
      emptyCopy: 'Enter name and birth date beside (or pick a quick example) to view your dachshund’s full age, current behavior, and stage care guide.',
      resultEyebrow: 'CURRENT COMPANION MOMENT',
      agePhrase: 'old',
      humanAgeLabel: 'Educational equivalent',
      humanAgeUnit: (y) => `~${y} human ${y === 1 ? 'year' : 'years'}`,
      monthLabel: 'Reference month',
      totalDaysLabel: 'Completed days of life',
      milestoneTitle: 'Next monthly milestone',
      milestoneProgressLabel: 'Progress to the next completed month',
      milestoneText: (month, date, days) => `Next milestone: ${month} completed ${month === 1 ? 'month' : 'months'} on ${date}. ${days} ${days === 1 ? 'day' : 'days'} to go.`,
      behaviorTitle: 'Current Behavior & Energy',
      behaviorMeters: {
        energy: 'Energy & Drive',
        curiosity: 'Curiosity & Scent',
        bonding: 'Bonding & Closeness',
        spine: 'Spine Watch (IVDD)'
      },
      careGridTitle: 'Recommended care for this moment',
      careLabels: {
        spine: 'Spine & Movement (IVDD)',
        nutrition: 'Nutrition & Ideal Weight',
        vet: 'Veterinary & Prevention',
        mind: 'Mind & Enrichment'
      },
      moments: {
        neonatal: {
          badge: '0–1 MONTH · NEONATAL',
          mood: 'Warmth & Deep Sleep',
          behaviorSummary: 'Almost the entire day centers on nursing, deep rest, and warmth. Eyes and ears gradually open while scent already guides comfort seeking.',
          meters: { energy: 24, curiosity: 38, bonding: 92, spine: 68 },
          signals: ['Long restorative naps', 'Instinctive warmth seeking', 'First wobbly steps'],
          spine: 'Gentle handling supporting both chest and hindquarters; zero stairs or elevated furniture.',
          nutrition: 'Maternal nursing or vet-guided puppy formula; track daily weight gain closely.',
          vet: 'Warm, clean, quiet environment; plan initial deworming and pediatric wellness check.',
          mind: 'Soft touch and safe scent exposure near the litter with generous uninterrupted sleep.'
        },
        socialization: {
          badge: '2–3 MONTHS · SOCIALIZATION WINDOW',
          mood: 'Tiny Explorer',
          behaviorSummary: 'Sponge-like mind: every calm sound, surface, and greeting shapes lifelong confidence. Alternates joyful bursts with deep puppy naps.',
          meters: { energy: 76, curiosity: 96, bonding: 90, spine: 74 },
          signals: ['Explores with gentle nibbles', 'Learns routines quickly', 'Zoomies followed by naps'],
          spine: 'Growth plates are delicate: provide non-slip flooring and full-back support when lifting.',
          nutrition: 'Complete small-breed puppy diet (WSAVA criteria) split into 3–4 measured daily meals.',
          vet: 'Core vaccination schedule and parasite prevention underway; confirm safe outdoor ground access with your vet.',
          mind: 'Prime window (3–14 weeks): introduce sounds, surfaces, people, and carried outings with positive rewards.'
        },
        puppyGrowth: {
          badge: '4–8 MONTHS · RAPID GROWTH',
          mood: 'Fearless Explorer',
          behaviorSummary: 'Teething and classic teckel bravery arrive together: eager to burrow under blankets and test rules with charm. Positive training and ramps pay off now.',
          meters: { energy: 92, curiosity: 95, bonding: 86, spine: 84 },
          signals: ['Chewing during teething', 'Burrowing into blankets', 'High scent curiosity'],
          spine: 'Introduce sofa/bed ramps early. Avoid repeated jumping and rough tumbling as the back elongates.',
          nutrition: 'Keep a lean body condition (4–5/9) through teething; keep treats counted within daily calories.',
          vet: 'Review vaccine boosters, permanent teeth, and discuss individualized neuter timing with your vet.',
          mind: 'Reward-based impulse control, short Y-harness walks, and scent games for low-impact mental exercise.'
        },
        youngAdult: {
          badge: '9–35 MONTHS · ACTIVE YOUNG ADULT',
          mood: 'Peak Energy & Personality',
          behaviorSummary: 'Determined, expressive, and deeply loyal. That hunting nose thrives on daily scent games; without mental outlets, dachshunds love announcing every doorway sound.',
          meters: { energy: 89, curiosity: 94, bonding: 94, spine: 86 },
          signals: ['Loyal room-to-room shadow', 'Intense nose-work drive', 'Loves treat puzzles'],
          spine: 'Strong core and back muscles help protect discs: favor steady regular walks and keep ramps in daily use.',
          nutrition: 'Transition to complete adult food around 10–12 months with accurately weighed portions.',
          vet: 'Annual wellness exam, vaccine updates, regular toothbrushing, and year-round parasite control.',
          mind: 'Snuffle mats, scent tracking, and reward-based training channel the teckel’s curious drive.'
        },
        primeAdult: {
          badge: '3–6 YEARS · PRIME ADULT STAGE',
          mood: 'Affectionate & Balanced Guardian',
          behaviorSummary: 'Mature, charming rhythm: adores curling deep under warm throws yet shifts straight into adventure mode when the leash clicks.',
          meters: { energy: 74, curiosity: 86, bonding: 98, spine: 96 },
          signals: ['Loves cozy blanket naps', 'Alert home watchdog', 'Deep family attachment'],
          spine: 'Peak IVDD risk window for the breed: keep lean body condition, prevent furniture leaps, and act promptly on pain or stiffness.',
          nutrition: 'Strict daily calorie awareness (treats ≤ 10%) and regular check of waist tuck and rib feel.',
          vet: 'Annual check-ups covering orthopedic/neurological screening, dental health, and baseline lab work.',
          mind: 'Predictable routine, 20–40 minute sniff-rich walks, and cozy warmth in cooler weather.'
        },
        seniorCare: {
          badge: '7+ YEARS · MATURE & SENIOR',
          mood: 'Serene Wisdom & Devotion',
          behaviorSummary: 'Calmer pace and heartfelt closeness. Still treasures unhurried sniff walks and warm beds; flourishes with steady routines, traction rugs, and supported cuddles.',
          meters: { energy: 48, curiosity: 72, bonding: 99, spine: 95 },
          signals: ['Prefers unhurried strolls', 'Seeks warm sunny spots', 'Constant gentle closeness'],
          spine: 'Gentle-angle ramps, traction rugs across smooth floors, orthopedic bedding, and shorter frequent walks.',
          nutrition: 'Review high-quality protein, omega-3s, and calorie balance with your vet based on muscle mass and labs.',
          vet: 'Twice-yearly AAHA senior visits: cardiac, renal, liver, eye, blood pressure, and oral screenings.',
          mind: 'Calm nose-work enrichment, consistent home layout, and extra comfort to support daily joy.'
        }
      },
      stageTipsTitle: 'Practical stage checklist',
      stageTips: {
        puppy: [
          'Coordinate vaccines, deworming, and parasite protection with your veterinarian.',
          'Train ramp use and calm handling of teeth, ears, and paws early with positive rewards.',
          'Offer brief, positive, gradual experiences and log appetite, sleep, and growth.'
        ],
        youngAdult: [
          'Keep your dachshund lean (ribs easily felt without excess fat) to reduce load on intervertebral discs.',
          'Use a well-fitted Y-front harness instead of neck-pulling collars on walks.',
          'Pair steady walks with scent-based enrichment to engage both body and mind.'
        ],
        matureAdult: [
          'Step up preventive check-ups (annual or semi-annual for seniors) covering back, heart, and teeth.',
          'Seek immediate veterinary care for sudden back pain, hunched posture, wobbling, or weakness.',
          'Adapt flooring, ramps, and walk length to preserve joint comfort and independence.'
        ]
      },
      timelineLabel: 'Broad life stages',
      stageNames: { puppy: 'Puppy', youngAdult: 'Young adult', matureAdult: 'Mature adult / Senior' },
      stageDescriptions: {
        puppy: 'AAHA defines this stage from birth until rapid growth ends, often around 6–9 months depending on size variety.',
        youngAdult: 'Physical and social maturity progress individually and may continue until about 3–4 years.',
        matureAdult: 'Follows full maturity. Senior status falls within the final quarter of individual lifespan—proactive care supports longevity.'
      },
      focusTitle: 'Educational focus for this moment',
      focus: {
        earlyWeeks: 'The first weeks',
        socialization: 'Socialization and positive experiences',
        puppyGrowth: 'Safe learning and growth',
        youngAdultCare: 'Conditioning and adult routine',
        matureAdultCare: 'Preventive care and longevity'
      },
      focusCopy: {
        earlyWeeks: 'Prioritize warmth, hygiene, age-appropriate nutrition, and veterinary follow-up. This screen is educational and does not replace an exam.',
        socialization: 'The most sensitive socialization window runs roughly 3–14 weeks. Offer calm, positive, gradual exposures aligned with vaccination.',
        puppyGrowth: 'Build predictable routines, reward-based training, ramp habits, and calm grooming. Rapid growth typically slows around 6–9 months.',
        youngAdultCare: 'Maintain steady physical conditioning, lean body weight, mental enrichment, and annual check-ups through full maturity.',
        matureAdultCare: 'Monitor body condition, dental health, spinal comfort, and subtle shifts in energy or appetite during preventive visits.'
      },
      variation: 'Educational telemetry informed by AAHA, AVMA, Cornell, and WSAVA guidelines. Individual pace varies by size, genetics, and health history.',
      seniorNote: 'No fixed maximum age: many dachshunds thrive to 14–16+ years with lean weight and regular veterinary prevention.',
      shareOpenLabel: 'Open the shareable profile in a new tab',
      share: 'Create a shareable link',
      sharePrivacy: 'The link includes the dog’s name and date of birth in its address. Share it only with people you trust.',
      linkLabel: 'Profile link',
      copied: 'Link copied. It contains the dog’s name and date of birth.',
      copyFailed: 'Automatic copying failed. Select and copy the link below.',
      sharingCancelled: 'Sharing was cancelled; the link remains available below.',
      sourcesTitle: 'Veterinary references',
      sources: {
        aaha: 'AAHA — canine life stages',
        avma: 'AVMA — socialization of dogs and cats',
        ucDavis: 'UC Davis — puppy socialization'
      },
      errors: {
        name: 'Enter the dachshund’s name.',
        birth: 'Enter the date of birth as DD/MM/YYYY.',
        future: 'The date of birth cannot be in the future.',
        invalid: 'Check the date in DD/MM/YYYY format (e.g., 15/03/2024).'
      },
      messages: {
        copied: 'Link copied. It contains the dog’s name and date of birth.',
        copyFailed: 'Automatic copying failed. Select and copy the link below.',
        sharingCancelled: 'Sharing was cancelled; the link remains available below.',
        storageFail: 'Your browser did not allow this profile to be saved; you can still view it during this visit.'
      },
      days: ['day', 'days'], months: ['month', 'months'], years: ['year', 'years']
    },
    es: {
      eyebrow: 'CALCULADORA INTERACTIVA · EDAD Y CONDUCTA',
      title: 'Descubre la edad y el comportamiento de tu perro.',
      intro: 'Escribe el nombre y la fecha de nacimiento —o prueba uno de los 4 ejemplos rápidos— para ver al instante la edad exacta, el equivalente humano, la conducta típica y los cuidados recomendados.',
      formTitle: 'Datos de tu Dachshund',
      formSubtitle: 'Completa abajo para ver el resultado al lado',
      quickLabel: 'Probar un ejemplo rápido:',
      quickPresets: { puppy: 'Cachorro · 4m', young: 'Joven · 1a 6m', adult: 'Adulto · 3a', senior: 'Sénior · 9a' },
      nameLabel: 'Nombre del dachshund',
      namePlaceholder: 'Ej.: Mora',
      birthLabel: 'Fecha de nacimiento (DD/MM/AAAA)',
      birthPlaceholder: 'DD/MM/AAAA',
      remember: 'Recordar en este dispositivo',
      rememberNote: 'Opcional. El nombre y la fecha se guardan solo en este navegador; déjalo sin marcar para no guardarlos.',
      calculate: 'Ver edad y etapa ahora',
      screenBrand: 'PANEL DE EDAD · ETAPA ACTUAL',
      screenStandby: 'EN ESPERA',
      screenScanning: 'ANALIZANDO ETAPA…',
      screenLive: 'PERFIL ACTIVO · EN VIVO',
      scanLabel: 'Analizando edad y conducta actual…',
      emptyTitle: 'Listo para analizar a tu perro',
      emptyCopy: 'Introduce el nombre y la fecha de nacimiento al lado (o elige un ejemplo rápido) para ver la edad exacta, el comportamiento y los cuidados de tu dachshund.',
      resultEyebrow: 'MOMENTO ACTUAL DEL COMPAÑERO',
      agePhrase: 'de edad',
      humanAgeLabel: 'Equivalente educativo',
      humanAgeUnit: (y) => `~${y} ${y === 1 ? 'año humano' : 'años humanos'}`,
      monthLabel: 'Mes de referencia',
      totalDaysLabel: 'Días completos de vida',
      milestoneTitle: 'Próximo hito mensual',
      milestoneProgressLabel: 'Progreso hasta el próximo mes completo',
      milestoneText: (month, date, days) => `Próximo hito: ${month} ${month === 1 ? 'mes completo' : 'meses completos'} el ${date}. Faltan ${days} ${days === 1 ? 'día' : 'días'}.`,
      behaviorTitle: 'Comportamiento y Energía del Momento',
      behaviorMeters: {
        energy: 'Energía y Vitalidad',
        curiosity: 'Curiosidad y Olfato',
        bonding: 'Apego y Vínculo',
        spine: 'Atención a la Columna (IVDD)'
      },
      careGridTitle: 'Cuidados recomendados para este momento',
      careLabels: {
        spine: 'Columna y Movimiento (IVDD)',
        nutrition: 'Nutrición y Peso ideal',
        vet: 'Veterinario y Prevención',
        mind: 'Mente y Enriquecimiento'
      },
      moments: {
        neonatal: {
          badge: '0–1 MES · NEONATAL',
          mood: 'Abrigo y Sueño Profundo',
          behaviorSummary: 'Casi todo el día gira en torno a mamar, dormir y sentir calor. Ojos y oídos se abren poco a poco mientras el olfato ya guía la búsqueda de calma.',
          meters: { energy: 24, curiosity: 38, bonding: 92, spine: 68 },
          signals: ['Siestas largas y reparadoras', 'Búsqueda instintiva de calor', 'Primeros pasos tímidos'],
          spine: 'Manejo suave sosteniendo siempre pecho y cadera; cero escaleras o superficies elevadas.',
          nutrition: 'Lactancia materna o fórmula específica indicada por el veterinario; seguimiento diario de peso.',
          vet: 'Entorno cálido, limpio y tranquilo; planifica la desparasitación inicial y primera consulta pediátrica.',
          mind: 'Contacto suave y olores seguros junto a la camada respetando largos periodos de descanso.'
        },
        socialization: {
          badge: '2–3 MESES · VENTANA DE SOCIALIZACIÓN',
          mood: 'Pequeño Descubridor',
          behaviorSummary: 'Mente esponja: cada sonido, textura y persona presentados con calma moldean su confianza futura. Alterna ratos alegres con siestas profundas.',
          meters: { energy: 76, curiosity: 96, bonding: 90, spine: 74 },
          signals: ['Explora suavemente con la boca', 'Aprende rutinas rápido', 'Ráfagas de juego y siesta'],
          spine: 'Placas de crecimiento muy delicadas: usa suelos antideslizantes y sujeta toda la espalda al levantarlo.',
          nutrition: 'Alimento completo para cachorros pequeños (WSAVA) repartido en 3 a 4 tomas medidas al día.',
          vet: 'Calendario vacunal y control antiparasitario en curso; confirma con tu veterinario cuándo pisar la calle.',
          mind: 'Ventana clave (3–14 semanas): presenta sonidos, texturas, personas y salidas en brazos con refuerzo positivo.'
        },
        puppyGrowth: {
          badge: '4–8 MESES · CRECIMIENTO RÁPIDO',
          mood: 'Explorador Valiente',
          behaviorSummary: 'Cambio dental y valentía clásica del teckel: quiere cavar mantas y poner a prueba los límites con encanto. El refuerzo positivo y las rampas son esenciales ahora.',
          meters: { energy: 92, curiosity: 95, bonding: 86, spine: 84 },
          signals: ['Mordisqueo por dentición', 'Le encanta cavar mantas', 'Olfato en alerta constante'],
          spine: 'Instala rampas desde temprano para sofá y cama. Evita saltos repetidos mientras se alarga su columna.',
          nutrition: 'Mantén condición corporal delgada (4–5/9) durante el cambio dental; controla los premios calóricos.',
          vet: 'Revisa refuerzos de vacunas, dentición permanente y conversa con el veterinario sobre el momento individual de esterilizar.',
          mind: 'Autocontrol con refuerzo positivo, paseos breves con arnés en Y y juegos de olfato sin impacto.'
        },
        youngAdult: {
          badge: '9–35 MESES · ADULTO JOVEN ACTIVO',
          mood: 'Energía y Personalidad al Máximo',
          behaviorSummary: 'Decidido, expresivo y muy leal a su familia. Su olfato cazador pide juegos mentales a diario; sin retos, disfruta anunciando cualquier ruido de la casa.',
          meters: { energy: 89, curiosity: 94, bonding: 94, spine: 86 },
          signals: ['Sombra fiel por toda la casa', 'Instinto de olfato activo', 'Ama juegos de búsqueda'],
          spine: 'Una musculatura fuerte protege los discos: prioriza paseos regulares y conserva las rampas a diario.',
          nutrition: 'Transición a alimento de adulto completo hacia los 10–12 meses con raciones pesadas.',
          vet: 'Revisión anual, actualización vacunal, cepillado dental habitual y prevención antiparasitaria todo el año.',
          mind: 'Alfombras olfativas, búsqueda de premios y entrenamiento positivo canalizan la curiosidad del teckel.'
        },
        primeAdult: {
          badge: '3–6 AÑOS · ETAPA ADULTA PLENA',
          mood: 'Guardián Cariñoso y Equilibrado',
          behaviorSummary: 'Personalidad madura y encantadora: ama acurrucarse bajo mantas tibias, pero activa su modo aventura al escuchar el clic de la correa.',
          meters: { energy: 74, curiosity: 86, bonding: 98, spine: 96 },
          signals: ['Adora las mantas y rutinas', 'Vigilante atento del hogar', 'Vínculo familiar profundo'],
          spine: 'Ventana de mayor atención a la hernia discal (IVDD): peso impecable, cero saltos de muebles y consulta rápida ante rigidez o dolor.',
          nutrition: 'Control estricto de calorías diarias (premios ≤ 10%) y revisión frecuente de cintura y costillas.',
          vet: 'Chequeos preventivos anuales con valoración ortopédica, neurológica básica, salud dental y analíticas.',
          mind: 'Rutina estable, paseos de 20–40 minutos para olfatear y abrigo cómodo en días fríos.'
        },
        seniorCare: {
          badge: '7+ AÑOS · MADUREZ Y SÉNIOR',
          mood: 'Sabiduría Serena y Ternura',
          behaviorSummary: 'Ritmo tranquilo y muchísimo apego. Sigue disfrutando los paseos calmos para olfatear y los lugares cálidos; valora rutinas previsibles y suelos adherentes.',
          meters: { energy: 48, curiosity: 72, bonding: 99, spine: 95 },
          signals: ['Paseos tranquilos sin prisa', 'Busca rincones cálidos', 'Cariño sereno y constante'],
          spine: 'Rampas de pendiente suave, alfombras antideslizantes, cama ortopédica y paseos más cortos y frecuentes.',
          nutrition: 'Revisa proteína de calidad, omega-3 y calorías con tu veterinario según masa muscular y análisis.',
          vet: 'Consultas semestrales recomendadas por AAHA: corazón, riñones, hígado, vista, presión y boca.',
          mind: 'Estimulación cognitiva tranquila mediante olfato, hogar predecible y mucho confort diario.'
        }
      },
      stageTipsTitle: 'Checklist práctico de la etapa',
      stageTips: {
        puppy: [
          'Coordina vacunas, desparasitación y prevención de parásitos con tu veterinario.',
          'Enseña desde cachorro a usar rampa y aceptar el cuidado de dientes, orejas y patas con refuerzo positivo.',
          'Ofrece experiencias breves y positivas; observa apetito, sueño y crecimiento.'
        ],
        youngAdult: [
          'Mantén a tu dachshund delgado (costillas palpables sin exceso de grasa) para cuidar sus discos intervertebrales.',
          'Usa arnés en formato Y en lugar de collar que tire del cuello durante los paseos.',
          'Combina caminatas constantes con juegos de olfato para equilibrar cuerpo y mente.'
        ],
        matureAdult: [
          'Aumenta la frecuencia de chequeos preventivos (anuales o semestrales en etapa sénior) cuidando espalda, corazón y boca.',
          'Acude de inmediato al veterinario ante dolor súbito, espalda arqueada, debilidad o dificultad al caminar.',
          'Adapta suelos, rampas y paseos para preservar la movilidad y comodidad articular.'
        ]
      },
      timelineLabel: 'Etapas generales de la vida',
      stageNames: { puppy: 'Cachorro', youngAdult: 'Adulto joven', matureAdult: 'Adulto maduro / Sénior' },
      stageDescriptions: {
        puppy: 'La AAHA define esta etapa desde el nacimiento hasta el fin del crecimiento rápido, hacia los 6–9 meses según tamaño.',
        youngAdult: 'La madurez física y social avanza a ritmos individuales y puede continuar hasta los 3–4 años.',
        matureAdult: 'Sigue a la madurez plena. La etapa sénior corresponde al último cuarto de la esperanza de vida individual.'
      },
      focusTitle: 'Enfoque educativo del momento',
      focus: {
        earlyWeeks: 'Las primeras semanas',
        socialization: 'Socialización y experiencias positivas',
        puppyGrowth: 'Aprendizaje y crecimiento seguro',
        youngAdultCare: 'Acondicionamiento y rutina adulta',
        matureAdultCare: 'Prevención continua y longevidad'
      },
      focusCopy: {
        earlyWeeks: 'Prioriza calor, higiene, nutrición adecuada a su edad y seguimiento veterinario. Esta pantalla es educativa y no sustituye una consulta.',
        socialization: 'El periodo más sensible va aproximadamente de las 3 a las 14 semanas. Ofrece experiencias breves, positivas y acordes a su vacunación.',
        puppyGrowth: 'Consolida rutinas previsibles, refuerzo positivo, uso de rampas y aseo tranquilo. El crecimiento rápido suele desacelerarse entre 6 y 9 meses.',
        youngAdultCare: 'Mantén buena forma física, peso magro, enriquecimiento mental y revisiones anuales durante su madurez.',
        matureAdultCare: 'Controla condición corporal, salud oral, comodidad de la columna y cambios sutiles de energía o apetito.'
      },
      variation: 'Datos educativos basados en AAHA, AVMA, Cornell y WSAVA. El ritmo de cada dachshund varía según tamaño, genética e historial clínico.',
      seniorNote: 'Sin edad máxima fija: muchos dachshunds viven 14–16+ años con peso saludable y prevención veterinaria constante.',
      shareOpenLabel: 'Abrir el perfil para compartir en una pestaña nueva',
      share: 'Crear enlace para compartir',
      sharePrivacy: 'El enlace incluye el nombre y la fecha de nacimiento en la dirección. Compártelo solo con personas de confianza.',
      linkLabel: 'Enlace del perfil',
      copied: 'Enlace copiado. Incluye el nombre y la fecha de nacimiento.',
      copyFailed: 'No se pudo copiar automáticamente. Selecciona y copia el enlace de abajo.',
      sharingCancelled: 'Se canceló el uso compartido; el enlace sigue disponible abajo.',
      sourcesTitle: 'Referencias veterinarias',
      sources: {
        aaha: 'AAHA — etapas de vida canina',
        avma: 'AVMA — socialización de perros y gatos',
        ucDavis: 'UC Davis — socialización de cachorros'
      },
      errors: {
        name: 'Escribe el nombre del dachshund.',
        birth: 'Indica la fecha de nacimiento en formato DD/MM/AAAA.',
        future: 'La fecha de nacimiento no puede estar en el futuro.',
        invalid: 'Revisa la fecha en formato DD/MM/AAAA (ej.: 15/03/2024).'
      },
      messages: {
        copied: 'Enlace copiado. Incluye el nombre y la fecha de nacimiento.',
        copyFailed: 'No se pudo copiar automáticamente. Selecciona y copia el enlace de abajo.',
        sharingCancelled: 'Se canceló el uso compartido; el enlace sigue disponible abajo.',
        storageFail: 'El navegador no permitió guardar el perfil; aún puedes consultarlo durante esta visita.'
      },
      days: ['día', 'días'], months: ['mes', 'meses'], years: ['año', 'años']
    }
  };

  const elements = {
    eyebrow: document.querySelector('#age-eyebrow'),
    title: document.querySelector('#age-title'),
    intro: document.querySelector('#age-intro'),
    formTitle: document.querySelector('#age-form-title'),
    formSubtitle: document.querySelector('#age-form-subtitle'),
    quickLabel: document.querySelector('#age-quick-label'),
    quickButtons: [...document.querySelectorAll('[data-age-preset]')],
    nameLabel: document.querySelector('#age-name-label'),
    name: document.querySelector('#dog-name'),
    birthLabel: document.querySelector('#age-birth-label'),
    remember: document.querySelector('#age-remember-label'),
    rememberNote: document.querySelector('#age-remember-note'),
    submitLabel: document.querySelector('#age-submit-label'),
    submit: document.querySelector('#age-submit'),
    screenBezel: document.querySelector('#age-screen-bezel'),
    screenBrand: document.querySelector('#age-screen-brand'),
    screenState: document.querySelector('#age-screen-state'),
    scanOverlay: document.querySelector('#age-scan-overlay'),
    scanLabel: document.querySelector('#age-scan-label'),
    emptyTitle: document.querySelector('#age-empty-title'),
    emptyCopy: document.querySelector('#age-empty-copy'),
    output: document.querySelector('#age-output'),
    empty: document.querySelector('#age-empty'),
    resultEyebrow: document.querySelector('#age-result-eyebrow'),
    momentBadge: document.querySelector('#age-moment-badge'),
    resultName: document.querySelector('#age-result-name'),
    resultAge: document.querySelector('#age-result-age'),
    humanAgeLabel: document.querySelector('#age-human-label'),
    humanAgeValue: document.querySelector('#age-human-value'),
    ageMonth: document.querySelector('#age-month-reference'),
    totalDays: document.querySelector('#age-total-days'),
    milestoneTitle: document.querySelector('#age-milestone-title'),
    milestoneCopy: document.querySelector('#age-milestone-copy'),
    milestoneProgressLabel: document.querySelector('#age-milestone-progress-label'),
    milestoneProgress: document.querySelector('#age-milestone-progress'),
    milestonePercent: document.querySelector('#age-milestone-percent'),
    behaviorTitle: document.querySelector('#age-behavior-title'),
    behaviorMood: document.querySelector('#age-behavior-mood'),
    behaviorSummary: document.querySelector('#age-behavior-summary'),
    behaviorMeters: document.querySelector('#age-behavior-meters'),
    behaviorTags: document.querySelector('#age-behavior-tags'),
    careGridTitle: document.querySelector('#age-care-grid-title'),
    careSpineLabel: document.querySelector('#age-care-spine-label'),
    careSpineCopy: document.querySelector('#age-care-spine-copy'),
    careNutritionLabel: document.querySelector('#age-care-nutrition-label'),
    careNutritionCopy: document.querySelector('#age-care-nutrition-copy'),
    careVetLabel: document.querySelector('#age-care-vet-label'),
    careVetCopy: document.querySelector('#age-care-vet-copy'),
    careMindLabel: document.querySelector('#age-care-mind-label'),
    careMindCopy: document.querySelector('#age-care-mind-copy'),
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
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let locale = 'pt';
  let scanTimeoutId = null;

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

  function dateMonthsAgo(monthsAgo) {
    const d = new Date();
    d.setDate(Math.min(d.getDate(), 28));
    d.setMonth(d.getMonth() - monthsAgo);
    return localDateString(d);
  }

  function maskBrazilianDate(raw) {
    const digits = String(raw || '').replace(/\D+/g, '').slice(0, 8);
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  }

  function formatForInputBR(value) {
    if (!value) return '';
    if (typeof calculator.formatDateBR === 'function') {
      const formatted = calculator.formatDateBR(value);
      if (formatted) return formatted;
    }
    return maskBrazilianDate(value);
  }

  function parseBirthToIso(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return null;
    if (typeof calculator.normalizeToIso === 'function') {
      return calculator.normalizeToIso(trimmed);
    }
    return /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? trimmed : null;
  }

  function setLocale(nextLocale) {
    locale = ['pt', 'en', 'es'].includes(nextLocale) ? nextLocale : 'pt';
    const words = copy[locale];
    const set = (element, value) => { if (element) element.textContent = value; };
    set(elements.eyebrow, words.eyebrow);
    set(elements.title, words.title);
    set(elements.intro, words.intro);
    set(elements.formTitle, words.formTitle);
    set(elements.formSubtitle, words.formSubtitle);
    set(elements.quickLabel, words.quickLabel);
    elements.quickButtons.forEach(btn => {
      const preset = btn.dataset.agePreset;
      if (words.quickPresets[preset]) btn.textContent = words.quickPresets[preset];
    });
    set(elements.nameLabel, words.nameLabel);
    set(elements.birthLabel, words.birthLabel);
    set(elements.remember, words.remember);
    set(elements.rememberNote, words.rememberNote);
    if (elements.submitLabel) elements.submitLabel.textContent = words.calculate;
    else set(elements.submit, words.calculate);
    set(elements.screenBrand, words.screenBrand);
    set(elements.scanLabel, words.scanLabel);
    const isActive = elements.output && !elements.output.hidden;
    set(elements.screenState, isActive ? words.screenLive : words.screenStandby);
    set(elements.emptyTitle, words.emptyTitle);
    set(elements.emptyCopy, words.emptyCopy);
    set(elements.resultEyebrow, words.resultEyebrow);
    set(elements.humanAgeLabel, words.humanAgeLabel);
    set(elements.behaviorTitle, words.behaviorTitle);
    set(elements.focusTitle, words.focusTitle);
    set(elements.milestoneTitle, words.milestoneTitle);
    set(elements.milestoneProgressLabel, words.milestoneProgressLabel);
    set(elements.careGridTitle, words.careGridTitle);
    set(elements.careSpineLabel, words.careLabels.spine);
    set(elements.careNutritionLabel, words.careLabels.nutrition);
    set(elements.careVetLabel, words.careLabels.vet);
    set(elements.careMindLabel, words.careLabels.mind);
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
    if (elements.birth && words.birthPlaceholder) elements.birth.placeholder = words.birthPlaceholder;
    elements.sourceLinks.forEach(link => {
      const key = link.dataset.ageSource;
      if (words.sources[key]) link.textContent = words.sources[key];
    });
    const messageKey = elements.status?.dataset.messageKey;
    if (messageKey) set(elements.status, words.messages[messageKey] || words.errors[messageKey] || '');
    if (isActive && elements.resultName?.dataset.dogName) {
      renderResult(elements.resultName.dataset.dogName, elements.resultName.dataset.birthDate, false);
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

  function animateValue(target, duration, onUpdate) {
    if (prefersReducedMotion() || duration <= 0) {
      onUpdate(target);
      return;
    }
    const start = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      onUpdate(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function renderBehaviorPanel(words, momentData, animate) {
    if (elements.behaviorMood) elements.behaviorMood.textContent = momentData.mood || '';
    if (elements.behaviorSummary) elements.behaviorSummary.textContent = momentData.behaviorSummary || '';

    if (elements.behaviorMeters && momentData.meters) {
      const entries = [
        { key: 'energy', val: momentData.meters.energy, tone: 'meter-energy' },
        { key: 'curiosity', val: momentData.meters.curiosity, tone: 'meter-curiosity' },
        { key: 'bonding', val: momentData.meters.bonding, tone: 'meter-bonding' },
        { key: 'spine', val: momentData.meters.spine, tone: 'meter-spine' }
      ];
      elements.behaviorMeters.replaceChildren(...entries.map(item => {
        const row = document.createElement('div');
        row.className = 'behavior-meter-item';
        const head = document.createElement('div');
        head.className = 'behavior-meter-head';
        const lbl = document.createElement('span');
        lbl.textContent = words.behaviorMeters[item.key];
        const pct = document.createElement('strong');
        pct.textContent = animate && !prefersReducedMotion() ? '0%' : `${item.val}%`;
        head.append(lbl, pct);

        const track = document.createElement('div');
        track.className = 'behavior-meter-track';
        const fill = document.createElement('div');
        fill.className = `behavior-meter-fill ${item.tone}`;
        fill.style.width = animate && !prefersReducedMotion() ? '0%' : `${item.val}%`;
        track.append(fill);

        row.append(head, track);
        if (animate && !prefersReducedMotion()) {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              fill.style.width = `${item.val}%`;
            });
          });
          animateValue(item.val, 620, current => { pct.textContent = `${current}%`; });
        }
        return row;
      }));
    }

    if (elements.behaviorTags && Array.isArray(momentData.signals)) {
      elements.behaviorTags.replaceChildren(...momentData.signals.map((sig, idx) => {
        const span = document.createElement('span');
        span.className = 'behavior-signal-pill';
        span.style.animationDelay = `${idx * 75}ms`;
        span.textContent = `✦ ${sig}`;
        return span;
      }));
    }
  }

  function triggerRevealAnimation() {
    if (!elements.output || prefersReducedMotion()) return;
    elements.output.classList.remove('age-output-enter');
    void elements.output.offsetWidth;
    elements.output.classList.add('age-output-enter');
  }

  function commitRender(name, birthDate, animate) {
    const age = calculator.calculateAge(birthDate, new Date());
    if (!age) return false;
    const words = copy[locale];
    const stageKey = calculator.getLifeStage(age.completedMonths);
    const focusKey = calculator.getFocusKey(age.completedMonths);
    const momentKey = calculator.getDetailedMomentKey ? calculator.getDetailedMomentKey(age.completedMonths) : 'youngAdult';
    const momentData = words.moments[momentKey] || words.moments.youngAdult;
    const humanYears = calculator.estimateHumanYears ? calculator.estimateHumanYears(age.completedMonths) : 15;

    elements.output.hidden = false;
    elements.empty.hidden = true;
    if (elements.screenState) {
      elements.screenState.textContent = words.screenLive;
      elements.screenState.classList.add('is-live');
      elements.screenState.classList.remove('is-scanning');
    }
    elements.resultName.textContent = name;
    elements.resultName.dataset.dogName = name;
    elements.resultName.dataset.birthDate = birthDate;
    if (elements.momentBadge) elements.momentBadge.textContent = momentData.badge;
    elements.resultAge.textContent = `${formatAge(age)} ${words.agePhrase}`;

    const milestone = calculator.getNextMonthMilestone(birthDate, new Date());
    const numberLocale = locale === 'pt' ? 'pt-BR' : locale;
    const formatter = new Intl.NumberFormat(numberLocale);
    const milestoneDate = new Date(`${milestone.date}T00:00:00Z`);
    const formattedMilestoneDate = new Intl.DateTimeFormat(numberLocale, {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    }).format(milestoneDate);

    elements.ageMonth.textContent = `${words.monthLabel}: ${age.completedMonths}`;
    elements.milestoneCopy.textContent = words.milestoneText(
      milestone.nextCompletedMonth,
      formattedMilestoneDate,
      milestone.daysRemaining
    );

    if (animate && !prefersReducedMotion()) {
      animateValue(humanYears, 520, v => {
        if (elements.humanAgeValue) elements.humanAgeValue.textContent = words.humanAgeUnit(v);
      });
      animateValue(age.totalDays, 640, v => {
        elements.totalDays.textContent = `${words.totalDaysLabel}: ${formatter.format(v)}`;
      });
      animateValue(milestone.progressPercent, 580, v => {
        elements.milestoneProgress.value = v;
        elements.milestoneProgress.setAttribute('aria-valuetext', `${v}%`);
        elements.milestonePercent.textContent = `${v}%`;
      });
    } else {
      if (elements.humanAgeValue) elements.humanAgeValue.textContent = words.humanAgeUnit(humanYears);
      elements.totalDays.textContent = `${words.totalDaysLabel}: ${formatter.format(age.totalDays)}`;
      elements.milestoneProgress.value = milestone.progressPercent;
      elements.milestoneProgress.setAttribute('aria-valuetext', `${milestone.progressPercent}%`);
      elements.milestonePercent.textContent = `${milestone.progressPercent}%`;
    }

    renderBehaviorPanel(words, momentData, animate);

    if (elements.careSpineCopy) elements.careSpineCopy.textContent = momentData.spine;
    if (elements.careNutritionCopy) elements.careNutritionCopy.textContent = momentData.nutrition;
    if (elements.careVetCopy) elements.careVetCopy.textContent = momentData.vet;
    if (elements.careMindCopy) elements.careMindCopy.textContent = momentData.mind;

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

    if (animate) triggerRevealAnimation();
    return true;
  }

  function renderResult(name, birthDate, animate = true) {
    if (!calculator.calculateAge(birthDate, new Date())) return false;
    clearTimeout(scanTimeoutId);

    if (!animate || prefersReducedMotion() || !elements.scanOverlay) {
      elements.screenBezel?.classList.remove('is-scanning');
      if (elements.scanOverlay) elements.scanOverlay.hidden = true;
      return commitRender(name, birthDate, animate);
    }

    const words = copy[locale];
    elements.screenBezel?.classList.add('is-scanning');
    elements.scanOverlay.hidden = false;
    if (elements.scanLabel) elements.scanLabel.textContent = words.scanLabel;
    if (elements.screenState) {
      elements.screenState.textContent = words.screenScanning;
      elements.screenState.classList.add('is-scanning');
    }

    scanTimeoutId = setTimeout(() => {
      elements.screenBezel?.classList.remove('is-scanning');
      elements.scanOverlay.hidden = true;
      commitRender(name, birthDate, true);
    }, 390);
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

  elements.quickButtons.forEach(button => {
    button.addEventListener('click', () => {
      const preset = button.dataset.agePreset;
      elements.quickButtons.forEach(b => b.classList.toggle('is-active', b === button));
      const sampleNames = {
        pt: { puppy: 'Bento', young: 'Luna', adult: 'Amora', senior: 'Otto' },
        en: { puppy: 'Milo', young: 'Hazel', adult: 'Poppy', senior: 'Oscar' },
        es: { puppy: 'Luka', young: 'Kira', adult: 'Mora', senior: 'Bruno' }
      };
      const monthsMap = { puppy: 4, young: 18, adult: 38, senior: 112 };
      const sampleName = sampleNames[locale]?.[preset] || 'Amora';
      const sampleDob = dateMonthsAgo(monthsMap[preset] || 38);
      elements.name.value = sampleName;
      elements.birth.value = formatForInputBR(sampleDob);
      setStatus('');
      renderResult(sampleName, sampleDob, true);
      if (window.innerWidth <= 920) {
        elements.screenBezel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const words = copy[locale];
    const name = elements.name.value.trim();
    const rawBirth = elements.birth.value.trim();
    setStatus('');
    if (!name) {
      setStatus(words.errors.name, 'name');
      elements.name.focus();
      return;
    }
    if (!rawBirth) {
      setStatus(words.errors.birth, 'birth');
      elements.birth.focus();
      return;
    }
    const birthDate = parseBirthToIso(rawBirth);
    if (!birthDate) {
      setStatus(words.errors.invalid, 'invalid');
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
    elements.birth.value = formatForInputBR(birthDate);
    elements.quickButtons.forEach(b => b.classList.remove('is-active'));
    saveProfile(name, birthDate);
    renderResult(name, birthDate, true);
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

  elements.birth.addEventListener('input', event => {
    const input = event.currentTarget;
    const masked = maskBrazilianDate(input.value);
    if (input.value !== masked) input.value = masked;
  });
  setLocale(currentLocale());

  const params = new URLSearchParams(window.location.search);
  const linkedName = params.get('dogName');
  const linkedBirth = params.get('dogDob');
  if (linkedName && linkedBirth) {
    const normalizedLinked = parseBirthToIso(linkedBirth);
    elements.name.value = linkedName.slice(0, 40);
    elements.birth.value = normalizedLinked ? formatForInputBR(normalizedLinked) : maskBrazilianDate(linkedBirth);
    if (elements.name.value && normalizedLinked) {
      commitRender(elements.name.value.trim(), normalizedLinked, false);
      if (!elements.output.hidden) {
        document.querySelector('#idade')?.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (saved && typeof saved.name === 'string' && typeof saved.birthDate === 'string') {
        const normalizedSaved = parseBirthToIso(saved.birthDate);
        elements.name.value = saved.name.slice(0, 40);
        elements.birth.value = normalizedSaved ? formatForInputBR(normalizedSaved) : maskBrazilianDate(saved.birthDate);
        elements.rememberCheckbox.checked = true;
        if (normalizedSaved) commitRender(saved.name.slice(0, 40), normalizedSaved, false);
      }
    } catch (error) { /* Ignore storage errors */ }
  }
})();
