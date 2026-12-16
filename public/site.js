const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const languageSelect = document.querySelector('#language-switch');
const languageButtons = [...document.querySelectorAll('.language-option')];
const originalText = new WeakMap();

const phraseRows = [
  ['Pular para o conteúdo','Skip to content','Saltar al contenido'],
  ['Criado por','Created by','Creado por'],
  ['Abrir menu','Open menu','Abrir menú'],['Fechar menu','Close menu','Cerrar menú'],
  ['Navegação principal','Main navigation','Navegación principal'],['Idioma','Language','Idioma'],['Voltar ao topo','Back to top','Volver arriba'],
  ['A raça','The breed','La raza'],['Cores','Colors','Colores'],['Cores raras','Rare colors','Colores raros'],['Cuidados','Care','Cuidados'],['Saúde','Health','Salud'],['Idade e fases','Life stages','Etapas de vida'],['Artigos','Articles','Artículos'],['Saiba mais','Learn more','Más información'],
  ['Seu primeiro dachshund','Your first dachshund','Tu primer dachshund'],['Dachshund — início','Dachshund — home','Dachshund — inicio'],
  ['UM GUIA FEITO COM CARINHO','A GUIDE MADE WITH CARE','UNA GUÍA HECHA CON CARIÑO'],
  ['Pequeno no tamanho.','Small in size.','Pequeño de tamaño.'],['Gigante em personalidade.','Big on personality.','Gigante en personalidad.'],
  ['Tudo sobre o dachshund — pelagens raras em ecrã ao vivo, saúde da coluna, perfil biológico da idade e ateliê de caricaturas com IA em tempo real.','Everything about dachshunds—rare coats on live screens, spinal health, biological age profile, and a real-time AI caricature studio.','Todo sobre el dachshund: pelajes raros en pantallas en vivo, salud de la columna, perfil biológico de edad y estudio de caricaturas IA en tiempo real.'],
  ['ECRÃ EDITORIAL · PELAGEM RARA EM FOCO','EDITORIAL SCREEN · RARE COAT IN FOCUS','PANTALLA EDITORIAL · PELAJE RARO EN FOCO'],
  ['ISABELLA & CANELA DAPPLE · PELO LONGO','ISABELLA & TAN DAPPLE · LONG-HAIRED','ISABELLA Y FUEGO DAPPLE · PELO LARGO'],
  ['Dachshund raro Isabella e Canela Dapple de pelo longo sob iluminação cinematográfica dourada','Rare Long-Haired Isabella and Tan Dapple dachshund under golden cinematic lighting','Dachshund raro Isabella y Fuego Dapple de pelo largo bajo iluminación cinematográfica dorada'],
  ['Descubra a idade e o momento','Discover age and life moment','Descubre la edad y el momento'],
  ['Explorar 19 pelagens','Explore 19 coats','Explorar 19 pelajes'],
  ['Ficha da pelagem rara em destaque','Featured rare coat card','Ficha del pelaje raro destacado'],
  ['DESTAQUE RARO','RARE SPOTLIGHT','DESTACADO RARO'],
  ['Isabella & Canela Dapple','Isabella & Tan Dapple','Isabella y Fuego Dapple'],
  ['Diluição genética do chocolate com padrão merle prateado e pelagem longa sedosa.','Genetic chocolate dilution with silver merle marbling and silky long coat.','Dilución genética del chocolate con patrón merle plateado y pelaje largo sedoso.'],
  ['Ver 10 cores raras no ecrã','See 10 rare colors on screen','Ver 10 colores raros en pantalla'],
  ['TECKEL · DACHSHUND · SALSICHA','TECKEL · DACHSHUND · SAUSAGE DOG','TECKEL · DACHSHUND · PERRO SALCHICHA'],
  ['DESDE 1888 · EDIÇÃO ECRÃ INTERATIVO','SINCE 1888 · INTERACTIVE SCREEN EDITION','DESDE 1888 · EDICIÓN PANTALLA INTERACTIVA'],
  ['ANTES DE TUDO,','FIRST AND FOREMOST,','ANTES QUE NADA,'],['UM GRANDE COMPANHEIRO','A GREAT COMPANION','UN GRAN COMPAÑERO'],
  ['UMA RAÇA, MUITAS HISTÓRIAS','ONE BREED, MANY STORIES','UNA RAZA, MUCHAS HISTORIAS'],['Corajoso por natureza.','Brave by nature.','Valiente por naturaleza.'],['Companheiro por escolha.','A companion by choice.','Compañero por elección.'],
  ['Com corpo comprido, patas curtinhas e curiosidade sem fim, o dachshund nasceu para explorar. Hoje, conquista corações com sua inteligência, lealdade e uma personalidade que nunca cabe no tamanho.','With a long body, short legs, and endless curiosity, the dachshund was born to explore. Today, this clever, loyal dog wins hearts with a personality that is anything but small.','Con cuerpo alargado, patas cortas y curiosidad sin fin, el dachshund nació para explorar. Hoy conquista corazones con su inteligencia, lealtad y una personalidad enorme.'],
  ['Uma história que vem de longe','A story with deep roots','Una historia de larga data'],['tamanhos reconhecidos','recognized sizes','tamaños reconocidos'],['tipos de pelagem','coat types','tipos de pelaje'],['retratos e cores raras','portraits & rare colors','retratos y colores raros'],
  ['UM MUNDO DE VARIEDADES','A WORLD OF VARIETY','UN MUNDO DE VARIEDADES'],['Qual é o seu','Which one is your','¿Cuál es tu'],['teckel?','dachshund?','teckel?'],['Ver 19 pelagens no ecrã','See 19 coats on screen','Ver 19 pelajes en pantalla'],
  ['ECRÃ DE VARIEDADES · PELAGENS & PORTES','VARIETIES SCREEN · COATS & SIZES','PANTALLA DE VARIEDADES · PELAJES Y TAMAÑOS'],
  ['TÃO DIFERENTES. TÃO DACHSHUND.','SO DIFFERENT. SO DACHSHUND.','TAN DIFERENTES. TAN DACHSHUND.'],['O GUIA','THE','LA GUÍA'],['DA RAÇA','BREED GUIDE','DE LA RAZA'],['3 PELAGENS · 3 TAMANHOS','3 COATS · 3 SIZES','3 PELAJES · 3 TAMAÑOS'],
  ['Uma família','One family','Una familia'],['de grandes','of big','de grandes'],['personalidades.','personalities.','personalidades.'],
  ['Do pelo sedoso ao ar desalinhado do wirehair, cada variedade tem seu charme — e seus próprios cuidados. Toque em uma pelagem abaixo para projetar no ecrã.','From silky long coats to the wiry, bearded look, each variety has its charm—and its own care needs. Tap a coat below to project it onto the screen.','Del pelo sedoso al aspecto áspero y barbudo, cada variedad tiene su encanto y cuidados propios. Toca un pelaje abajo para proyectarlo en pantalla.'],
  ['Explorar cores raras no ecrã','Explore rare colors on screen','Explorar colores raros en pantalla'],
  ['Tipos de pelagem','Coat types','Tipos de pelaje'],['Pelo curto','Smooth-haired','Pelo corto'],['Clássico e brilhante','Classic and glossy','Clásico y brillante'],['Pelo longo','Long-haired','Pelo largo'],['Elegante e sedoso','Elegant and silky','Elegante y sedoso'],['Pelo duro','Wire-haired','Pelo duro'],['Espirituoso e rústico','Lively and rugged','Vivaz y rústico'],['TAMBÉM EM TRÊS PORTES','ALSO IN THREE SIZES','TAMBIÉN EN TRES TAMAÑOS'],['Standard','Standard','Estándar'],['Miniatura','Miniature','Miniatura'],['Kaninchen','Rabbit','Kaninchen'],['A classificação de porte segue padrões cinológicos próprios; critérios podem variar entre entidades.','Size classes follow registry standards; criteria can differ between organizations.','Las categorías de tamaño siguen los estándares de cada entidad cinológica.'],
  ['UMA RAÇA COM RAÍZES','A BREED WITH ROOTS','UNA RAZA CON RAÍCES'],['Feito para a toca.','Built for the burrow.','Hecho para la madriguera.'],['Pronto para o sofá.','Ready for the sofa.','Listo para el sofá.'],['O nome vem do alemão Dachs (texugo) e Hund (cão). Criado para farejar e acompanhar caçadores, o dachshund acabou encontrando uma missão igualmente importante: ser o centro das atenções da família.','The name comes from the German words Dachs (badger) and Hund (dog). Bred to scent and work alongside hunters, dachshunds found another important role: becoming the center of family life.','El nombre procede de las palabras alemanas Dachs (tejón) y Hund (perro). La raza se desarrolló para rastrear y acompañar a cazadores, y con el tiempo encontró otra misión: ser el centro de la vida familiar.'],['Conheça sua história','Discover its history','Conoce su historia'],['CURIOSO DESDE SEMPRE','CURIOUS FROM THE START','CURIOSO DESDE SIEMPRE'],
  ['ROTINA DE BEM-ESTAR','A WELLNESS ROUTINE','RUTINA DE BIENESTAR'],['CARINHO TAMBÉM É CUIDADO','CARE IS LOVE TOO','EL CUIDADO TAMBIÉN ES AMOR'],['Cuidar bem começa','Good care begins','Cuidar bien empieza'],['por','with','por'],['conhecer.','understanding.','conocer.'],['Uma vida feliz para o dachshund passa por pequenos hábitos: movimento na medida, atenção ao peso, escovação adequada e um lar preparado para seu corpinho tão especial.','A happy life for a dachshund is built on everyday habits: appropriate activity, weight management, suitable grooming, and a home adapted to its body.','La vida feliz de un dachshund se construye con hábitos diarios: actividad adecuada, control del peso, cepillado y un hogar adaptado a su cuerpo.'],['Higiene e pelagem','Grooming and coat care','Higiene y pelaje'],['Alimentação equilibrada','Balanced nutrition','Alimentación equilibrada'],['Movimento com segurança','Safe activity','Movimiento seguro'],['Ver todos os cuidados','See all care guides','Ver todos los cuidados'],
  ['INFORMAÇÃO QUE FAZ BEM','INFORMATION THAT HELPS','INFORMACIÓN QUE AYUDA'],['Saúde em primeiro','Health comes','La salud va primero'],['lugar.','first.','.'],['Conhecer as particularidades da raça ajuda a conversar melhor com seu veterinário e a cuidar com mais tranquilidade.','Knowing breed-related health considerations can help you have informed conversations with your veterinarian.','Conocer las particularidades de la raza ayuda a conversar con el veterinario y cuidar con más tranquilidad.'],
  ['Ecrã de prevenção da coluna e longevidade','Spine prevention and longevity screen','Pantalla de prevención espinal y longevidad'],
  ['ECRÃ PREVENTIVO · MONITOR DA RAÇA','PREVENTIVE SCREEN · BREED MONITOR','PANTALLA PREVENTIVA · MONITOR DE LA RAZA'],
  ['ESCORE CORPORAL IDEAL','IDEAL BODY CONDITION','CONDICIÓN CORPORAL IDEAL'],
  ['Costelas palpáveis sem sobrecarga dorsal','Palpable ribs without spinal overload','Costillas palpables sin sobrecarga dorsal'],
  ['JANELA DE MAIOR ATENÇÃO IVDD','PEAK IVDD WATCH WINDOW','VENTANA CLAVE DE ATENCIÓN IVDD'],
  ['3–6 anos','3–6 years','3–6 años'],
  ['Rampas, piso aderente e zero saltos repetidos','Ramps, non-slip floors, and no repeated jumps','Rampas, suelos adherentes y cero saltos repetidos'],
  ['LONGEVIDADE MÉDIA','AVERAGE LONGEVITY','LONGEVIDAD MEDIA'],
  ['12–16+ anos','12–16+ years','12–16+ años'],
  ['Check-ups semestrais após os 7 anos','Semi-annual check-ups after age 7','Revisiones semestrales después de los 7 años'],
  ['Coluna protegida','Back care','Cuidado de la espalda'],['O corpo alongado pede atenção especial a saltos e escadas. Mantenha o peso saudável e converse com o veterinário sobre prevenção de problemas nos discos intervertebrais.','The long-backed body calls for sensible management of repeated jumps and stairs. Keep your dog lean and discuss intervertebral disc health with your veterinarian.','El cuerpo alargado requiere atención con los saltos repetidos y las escaleras. Mantén un peso saludable y conversa con el veterinario sobre los discos intervertebrales.'],['Leia sobre coluna protegida','Read about back care','Leer sobre el cuidado de la espalda'],['Check-ups em dia','Regular check-ups','Revisiones al día'],['Consultas preventivas, vacinação e cuidados dentários ajudam a acompanhar cada fase da vida do seu companheiro.','Preventive visits, vaccines, and dental care help monitor each life stage.','Las consultas preventivas, vacunas y cuidados dentales ayudan a acompañar cada etapa.'],['Abrir ecrã de idade','Open age screen','Abrir pantalla de edad'],['Leia sobre check-ups','Read about check-ups','Leer sobre revisiones'],['Olhar atento','A watchful eye','Atención a las señales'],['Mudanças no apetite, energia ou comportamento merecem atenção. Na dúvida, o profissional certo é sempre o médico-veterinário.','Changes in appetite, energy, or behavior deserve attention. Your veterinarian is the right person to consult.','Los cambios en el apetito, la energía o la conducta merecen atención. Ante dudas, consulta al veterinario.'],['Leia sobre sinais de saúde','Read about health signs','Leer sobre señales de salud'],['Conteúdo educativo. Não substitui avaliação, diagnóstico ou orientação de um médico-veterinário.','Educational content. It does not replace veterinary examination, diagnosis, or advice.','Contenido educativo. No sustituye la evaluación, el diagnóstico ni la orientación veterinaria.'],
  ['IDADE CRONOLÓGICA','CHRONOLOGICAL AGE','EDAD CRONOLÓGICA'],
  ['A FAMÍLIA VAI CRESCER?','IS YOUR FAMILY GROWING?','¿VA A CRECER LA FAMILIA?'],['As primeiras patinhas','The first little paws','Las primeras patitas'],['de uma','of a','de una'],['grande aventura.','big adventure.','gran aventura.'],['Receber um filhote é preparar a casa, a rotina e o coração. Um começo gentil ajuda o pequeno explorador a se sentir seguro desde o primeiro dia.','Welcoming a puppy means preparing your home, routine, and heart. A calm start helps a little explorer feel safe from day one.','Recibir un cachorro implica preparar el hogar, la rutina y el corazón. Un comienzo tranquilo le ayuda a sentirse seguro desde el primer día.'],['Guia do filhote','Puppy guide','Guía del cachorro'],['PEQUENINHO, JÁ CHEIO DE IDEIAS.','SMALL, ALREADY FULL OF IDEAS.','PEQUEÑITO, YA LLENO DE IDEAS.'],
  ['CADERNO DE DESCOBERTAS','A NOTEBOOK OF DISCOVERIES','CUADERNO DE DESCUBRIMIENTOS'],['Leia, aprenda,','Read, learn,','Lee, aprende,'],['ame mais.','love more.','ama más.'],['Buscar um assunto','Search a topic','Buscar un tema'],['Buscar artigos','Search articles','Buscar artículos'],['Todos os artigos','All articles','Todos los artículos'],['Filtrar artigos','Filter articles','Filtrar artículos'],['Tudo','All','Todo'],['Comportamento','Behavior','Comportamiento'],['Filhotes','Puppies','Cachorros'],
  ['CUIDADOS','CARE','CUIDADOS'],['SAÚDE','HEALTH','SALUD'],['FILHOTES','PUPPIES','CACHORROS'],['COMPORTAMENTO','BEHAVIOR','COMPORTAMIENTO'],['GUIA PRÁTICO','PRACTICAL GUIDE','GUÍA PRÁCTICA'],['5 MIN DE LEITURA','5 MIN READ','5 MIN DE LECTURA'],['Pelo curto, longo ou duro: como cuidar de cada pelagem','Smooth, long, or wire-haired: caring for each coat','Pelo corto, largo o duro: cuidados para cada pelaje'],['Continuar lendo','Continue reading','Seguir leyendo'],['BEM-ESTAR','WELLNESS','BIENESTAR'],['6 MIN DE LEITURA','6 MIN READ','6 MIN DE LECTURA'],['Dachshund e coluna: prevenção começa na rotina','Dachshunds and back health: prevention starts with daily habits','Dachshund y columna: la prevención empieza en la rutina'],['PRIMEIROS PASSOS','FIRST STEPS','PRIMEROS PASOS'],['4 MIN DE LEITURA','4 MIN READ','4 MIN DE LECTURA'],['Os primeiros dias do filhote: o que preparar em casa','A puppy’s first days: what to prepare at home','Los primeros días del cachorro: qué preparar en casa'],['PERSONALIDADE','PERSONALITY','PERSONALIDAD'],['Curioso, esperto e determinado: entendendo o teckel','Curious, clever, and determined: understanding the dachshund','Curioso, listo y decidido: entender al teckel'],['Nenhum artigo encontrado. Tente outra palavra ou categoria.','No articles found. Try another word or category.','No encontramos artículos. Prueba otra palabra o categoría.'],
  ['UMA DOSE DE DACHSHUND NO SEU DIA','A LITTLE DACHSHUND IN YOUR DAY','UNA DOSIS DE DACHSHUND EN TU DÍA'],['Fique por dentro.','Stay in the loop.','Mantente al día.'],['Abanar de cauda garantido.','Tail wags guaranteed.','Cola feliz garantizada.'],['Novos guias, histórias e descobertas direto na sua caixa de entrada.','New guides, stories, and discoveries delivered to your inbox.','Nuevas guías, historias y descubrimientos en tu correo.'],['Seu e-mail','Your email','Tu correo electrónico'],['Seu melhor e-mail','Your email address','Tu mejor correo'],['Quero receber','Subscribe','Quiero recibir'],['Esta demonstração não envia seu endereço de e-mail.','This demo does not send your email address.','Esta demostración no envía tu correo electrónico.'],
  ['Um guia independente para quem ama','An independent guide for people who love','Una guía independiente para quienes aman'],['cães compridos e histórias grandes.','long dogs and big stories.','perros alargados e historias grandes.'],['Sobre a raça','About the breed','Sobre la raza'],['FEITO COM CARINHO PARA QUEM TEM UM TECKEL NO CORAÇÃO.','MADE WITH CARE FOR EVERY DACHSHUND LOVER.','HECHO CON CARIÑO PARA QUIEN LLEVA UN TECKEL EN EL CORAZÓN.'],['VOLTAR AO TOPO ↑','BACK TO TOP ↑','VOLVER ARRIBA ↑'],
  ['Dachshunds de pelo curto, longo e duro lado a lado','Smooth-, long-, and wire-haired dachshunds together','Dachshunds de pelo corto, largo y duro juntos'],['Dachshund explorando uma trilha na floresta','Dachshund exploring a forest trail','Dachshund explorando un sendero del bosque'],['Dachshund sendo escovado com cuidado em casa','Dachshund being gently brushed at home','Dachshund recibiendo un cepillado cuidadoso en casa'],['Filhote de dachshund vermelho descansando em uma manta macia','Red dachshund puppy resting on a soft blanket','Cachorro dachshund rojo descansando sobre una manta suave'],['Escovação delicada em dachshund','Gentle dachshund grooming','Cepillado delicado de un dachshund'],['Dachshund em passeio seguro na natureza','Dachshund on a safe nature walk','Dachshund en un paseo seguro por la naturaleza'],['Filhote de dachshund em casa','Dachshund puppy at home','Cachorro dachshund en casa'],['Dachshunds atentos e curiosos','Alert, curious dachshunds','Dachshunds atentos y curiosos'],
  ['Ateliê de retratos', 'Portrait studio', 'Taller de retratos'],
  ['Perfil do seu dachshund', 'Your dachshund profile', 'Perfil de tu dachshund'],
  ['Português do Brasil', 'Brazilian Portuguese', 'Portugués de Brasil'],
  ['English', 'English', 'Inglés'],
  ['Español', 'Spanish', 'Español'],
  ['Desenvolvido por', 'Developed by', 'Desarrollado por'],
  ['Luana Morais de Almeida no LinkedIn', 'Luana Morais de Almeida on LinkedIn', 'Luana Morais de Almeida en LinkedIn'],
  ['Ateliê IA + Ecrã ao vivo', 'AI Studio + Live Screen', 'Estudio IA + Pantalla en vivo'],
  ['ELEGÂNCIA EM TRÊS PELAGENS', 'ELEGANCE IN THREE COATS', 'ELEGANCIA EN TRES PELAJES'],
  ['Cada pelagem, uma presença inesquecível.', 'Every coat, an unforgettable presence.', 'Cada pelaje, una presencia inolvidable.'],
  ['Pelo curto, pelo longo e pelo duro reunidos em um retrato de estúdio.', 'Smooth, long, and wire coats gathered in a studio portrait.', 'Pelo corto, largo y duro reunidos en un retrato de estudio.'],
  ['Três dachshunds em um sofá verde-floresta sob luz dourada', 'Three dachshunds on a forest-green sofa under golden light', 'Tres dachshunds en un sofá verde bosque bajo luz dorada'],
  ['IA EM TEMPO REAL · ECRÃ PÚBLICO AO VIVO', 'REAL-TIME AI · LIVE PUBLIC SCREEN', 'IA EN TIEMPO REAL · PANTALLA PÚBLICA EN VIVO'],
  ['Sua foto vira caricatura.', 'Your photo becomes a caricature.', 'Tu foto se vuelve caricatura.'],
  ['Ao vivo no ecrã.', 'Live on the screen.', 'En vivo en la pantalla.'],
  ['Envie uma foto sua com seu dachshund — ou só do seu pet — crie uma arte em tempo real com Gemini Nano Banana 3 e exiba no Ecrã Público com legenda opcional.', 'Upload a photo of you and your dachshund—or just your pet—create real-time art with Gemini Nano Banana 3 and showcase it on the Public Screen with an optional caption.', 'Sube una foto tuya con tu dachshund —o solo de tu mascota— crea arte en tiempo real con Gemini Nano Banana 3 y muéstrala en la Pantalla Pública con leyenda opcional.'],
  ['Abrir Ateliê IA agora', 'Open AI Studio now', 'Abrir Estudio IA ahora'],
  ['Ver ecrã público', 'View public screen', 'Ver pantalla pública'],
  ['Prévia do Ecrã Público ao Vivo', 'Live Public Screen preview', 'Vista previa de la Pantalla Pública en Vivo'],
  ['ECRÃ PÚBLICO · AO VIVO', 'PUBLIC SCREEN · LIVE', 'PANTALLA PÚBLICA · EN VIVO'],
  ['Caricatura em destaque no ecrã público', 'Featured caricature on the public screen', 'Caricatura destacada en la pantalla pública'],
  ['Capa Urbana · Criada no Ateliê IA', 'Urban Cover · Created in the AI Studio', 'Portada Urbana · Creada en el Estudio IA']
];

const translationMap = index => new Map(phraseRows.map(row => [row[0], row[index]]));

/* 19 retratos de dachshunds: 9 clássicos + 10 novas pelagens raras e lindas */
const galleryPhotos = [
  {
    id: '10',
    src: '/images/gallery/10.webp',
    fallback: '/images/gallery/03.webp',
    categories: ['rare', 'dilute'],
    rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Isabella e Canela', en: 'Isabella & Tan', es: 'Isabella y Fuego' },
    note: {
      pt: 'Diluição genética rara do marrom chocolate com brilho prata-avelã e marcações creme-canela.',
      en: 'Rare genetic dilution of chocolate brown with a luminous silver-fawn sheen and warm tan points.',
      es: 'Dilución genética poco común del marrón chocolate con brillo plata-avellana y marcas fuego.'
    }
  },
  {
    id: '11',
    src: '/images/gallery/11.webp',
    fallback: '/images/gallery/02.webp',
    categories: ['rare', 'dilute'],
    rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Azul e Canela', en: 'Blue & Tan', es: 'Azul y Fuego' },
    note: {
      pt: 'Diluição rara do pigmento preto em tom cinza-aço aveludado com sobrancelhas mogno-canela.',
      en: 'Rare dilution of black pigment into sleek steel-blue grey with crisp mahogany-tan points.',
      es: 'Dilución rara del pigmento negro en gris acero aterciopelado con marcas fuego definidas.'
    }
  },
  {
    id: '12',
    src: '/images/gallery/12.webp',
    fallback: '/images/gallery/06.webp',
    categories: ['rare', 'dapple'],
    rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Dapple Prateado', en: 'Silver Dapple', es: 'Dapple Plateado' },
    note: {
      pt: 'Padrão merle marmorizado em preto profundo e prata luminoso sobre pelagem longa com franjas.',
      en: 'Dramatic black-and-silver marbled merle pattern across a flowing silky long coat.',
      es: 'Patrón merle marmolado en negro intenso y plata luminoso sobre pelaje largo sedoso.'
    }
  },
  {
    id: '13',
    src: '/images/gallery/13.webp',
    fallback: '/images/gallery/03.webp',
    categories: ['rare', 'dapple'],
    rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Dapple Chocolate', en: 'Chocolate Dapple', es: 'Dapple Chocolate' },
    note: {
      pt: 'Base chocolate expresso entrelaçada por manchas suaves em caramelo e creme com olhos âmbar.',
      en: 'Rich espresso-brown silk swirled with warm caramel and cream merle dappling and amber eyes.',
      es: 'Base chocolate intenso entretejida con manchas suaves en caramelo y crema con ojos ámbar.'
    }
  },
  {
    id: '14',
    src: '/images/gallery/14.webp',
    fallback: '/images/gallery/01.webp',
    categories: ['rare', 'pattern'],
    rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Branco e Vermelho', en: 'Red & White Piebald', es: 'Piebald Blanco y Rojo' },
    note: {
      pt: 'Padrão malhado artístico combinando branco marfim nítido com placas simétricas castanho-avermelhadas.',
      en: 'Striking piebald pattern combining crisp ivory-white with symmetrical chestnut-red patches.',
      es: 'Llamativo patrón pío que combina blanco marfil nítido con parches simétricos castaño-rojizos.'
    }
  },
  {
    id: '15',
    src: '/images/gallery/15.webp',
    fallback: '/images/gallery/04.webp',
    categories: ['rare', 'cream'],
    rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Creme Inglês Sombreado', en: 'Shaded English Cream', es: 'Crema Inglés Sombreado' },
    note: {
      pt: 'Linhagem creme champanhe sedosa com delicadas pontas escuras nas orelhas longas e na cauda.',
      en: 'Luminous champagne-platinum long coat finished with delicate charcoal tipping on ears and tail.',
      es: 'Pelaje largo champán sedoso con delicadas puntas oscuras en orejas largas y cola.'
    }
  },
  {
    id: '16',
    src: '/images/gallery/16.webp',
    fallback: '/images/gallery/01.webp',
    categories: ['rare', 'pattern'],
    rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Zibelina (Sable)', en: 'Long-Haired Sable', es: 'Cibelina (Sable)' },
    note: {
      pt: 'Pelagem dourado-avermelhada velada por um manto dramático de fios com pontas pretas.',
      en: 'Glowing golden-red silky coat veiled by a dramatic black-tipped overlay along back and ears.',
      es: 'Manto dorado-rojizo sedoso velado por una capa dramática de pelos con puntas negras.'
    }
  },
  {
    id: '17',
    src: '/images/gallery/17.webp',
    fallback: '/images/gallery/02.webp',
    categories: ['rare', 'dilute', 'dapple'],
    rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple Azul e Canela', en: 'Blue & Tan Dapple', es: 'Dapple Azul y Fuego' },
    note: {
      pt: 'Combinação raríssima de azul-aço diluído com marmorizado gelo-prata e pontos cobre.',
      en: 'Extraordinarily rare combination of diluted steel-blue with silver-ice merle and copper points.',
      es: 'Combinación muy rara de azul acero diluido con marmolado plata hielo y puntos cobrizos.'
    }
  },
  {
    id: '18',
    src: '/images/gallery/18.webp',
    fallback: '/images/gallery/07.webp',
    categories: ['rare', 'wire', 'pattern'],
    rare: true,
    coat: { pt: 'Pelo duro', en: 'Wire-haired', es: 'Pelo duro' },
    title: { pt: 'Tigrado Chocolate (Pelo Duro)', en: 'Chocolate Brindle Wirehair', es: 'Atigrado Chocolate (Pelo Duro)' },
    note: {
      pt: 'Teckel de pelo duro com barba expressiva e listras tigradas em bronze sobre base cacau.',
      en: 'Bearded wire-haired teckel featuring warm bronze tiger brindle striping over rich cocoa.',
      es: 'Teckel de pelo duro con barba expresiva y rayas atigradas bronce sobre base cacao.'
    }
  },
  {
    id: '19',
    src: '/images/gallery/19.webp',
    fallback: '/images/gallery/04.webp',
    categories: ['rare', 'cream'],
    rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Creme Platina Miniatura', en: 'Platinum English Cream', es: 'Crema Platino Miniatura' },
    note: {
      pt: 'Creme claro marfim-dourado quase luminescente com olhos escuros bem delineados e nariz preto.',
      en: 'Luminescent pale ivory-gold clear cream coat framed by dark eyes and a jet-black nose.',
      es: 'Pelaje crema claro marfil-dorado casi luminiscente con ojos oscuros y trufa negra.'
    }
  },
  {
    id: '01', src: '/images/gallery/01.webp', fallback: '/images/gallery/01.webp', categories: ['red', 'solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Vermelho sólido', en: 'Red solid', es: 'Rojo sólido' },
    note: { pt: 'O clássico mais icônico da raça, variando do dourado quente ao mogno profundo.', en: 'The breed’s iconic classic coat, ranging from warm honey gold to deep mahogany.', es: 'El clásico más icónico de la raza, desde el dorado cálido hasta el caoba profundo.' }
  },
  {
    id: '02', src: '/images/gallery/02.webp', fallback: '/images/gallery/02.webp', categories: ['solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Preto e canela', en: 'Black & Tan', es: 'Negro y fuego' },
    note: { pt: 'Preto brilhante com marcações castanhas precisas sobre os olhos, focinho, peito e patas.', en: 'Glossy jet-black coat with crisp tan points over eyes, muzzle, chest, and paws.', es: 'Negro brillante con marcas fuego nítidas sobre ojos, hocico, pecho y patas.' }
  },
  {
    id: '03', src: '/images/gallery/03.webp', fallback: '/images/gallery/03.webp', categories: ['solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Chocolate e canela', en: 'Chocolate & Tan', es: 'Chocolate y fuego' },
    note: { pt: 'Marrom chocolate intenso com marcações canela quentes e trufa combinando.', en: 'Rich chocolate-brown coat paired with warm tan markings and matching brown nose.', es: 'Marrón chocolate intenso con marcas fuego cálidas y trufa a juego.' }
  },
  {
    id: '04', src: '/images/gallery/04.webp', fallback: '/images/gallery/04.webp', categories: ['cream', 'solid'], rare: false,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Creme de pelo longo', en: 'Long-haired Cream', es: 'Crema de pelo largo' },
    note: { pt: 'Pelagem creme dourada longa e fluida com franjas macias nas orelhas.', en: 'Flowing golden-cream long coat with silky feathering along the ears.', es: 'Pelaje crema dorado largo y fluido con flecos suaves en las orejas.' }
  },
  {
    id: '05', src: '/images/gallery/05.webp', fallback: '/images/gallery/05.webp', categories: ['cream', 'solid'], rare: false,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Preto e creme', en: 'Black & Cream', es: 'Negro y crema' },
    note: { pt: 'Contraste elegante entre preto profundo e pontos creme suaves no rosto e no peito.', en: 'Elegant contrast between deep black and soft cream markings on face and chest.', es: 'Contraste elegante entre negro profundo y puntos crema suaves en rostro y pecho.' }
  },
  {
    id: '06', src: '/images/gallery/06.webp', fallback: '/images/gallery/06.webp', categories: ['dapple'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple vermelho', en: 'Red Dapple', es: 'Dapple rojo' },
    note: { pt: 'Base vermelha salpicada por manchas sutis mais claras; requer criação ética (nunca dapple × dapple).', en: 'Red base dappled with lighter merle spots; requires ethical breeding (never dapple × dapple).', es: 'Base roja salpicada con manchas claras; exige cría responsable (nunca dapple × dapple).' }
  },
  {
    id: '07', src: '/images/gallery/07.webp', fallback: '/images/gallery/07.webp', categories: ['wire'], rare: false,
    coat: { pt: 'Pelo duro', en: 'Wire-haired', es: 'Pelo duro' },
    title: { pt: 'Javali (Pelo duro)', en: 'Wild Boar Wirehair', es: 'Jabalí (Pelo duro)' },
    note: { pt: 'Padrão tradicional europeu do wirehair com fios mesclados, sobrancelhas fartas e barba rústica.', en: 'Traditional European wirehair pattern with agouti banding, bushy eyebrows, and rugged beard.', es: 'Patrón tradicional europeo del pelo duro con cejas pobladas y barba rústica.' }
  },
  {
    id: '08', src: '/images/gallery/08.webp', fallback: '/images/gallery/08.webp', categories: ['pattern'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Tigrado vermelho', en: 'Red Brindle', es: 'Atigrado rojo' },
    note: { pt: 'Listras escuras verticais sutis sobre fundo vermelho vibrante.', en: 'Crisp dark tiger-like striping layered over a warm red base coat.', es: 'Rayas oscuras sutiles distribuidas sobre un manto rojo vibrante.' }
  },
  {
    id: '09', src: '/images/gallery/09.webp', fallback: '/images/gallery/09.webp', categories: ['wire'], rare: false,
    coat: { pt: 'Pelo duro', en: 'Wire-haired', es: 'Pelo duro' },
    title: { pt: 'Preto e canela (Pelo duro)', en: 'Black & Tan Wirehair', es: 'Negro y fuego (Pelo duro)' },
    note: { pt: 'Expressão espirituosa de pelo duro combinada com marcações clássicas preto e canela.', en: 'Spirited wire-haired expression paired with classic black-and-tan markings.', es: 'Expresión vivaz de pelo duro combinada con marcas clásicas negro y fuego.' }
  }
];

const varietyShowcaseData = {
  smooth: {
    img: '/manus-storage/public/async-images/LrF8hBHZAuSQhzEjhuGK25/image-2.webp',
    fallback: '/images/varieties.jpg',
    tag: { pt: 'PELO CURTO · CLÁSSICO & BRILHANTE', en: 'SMOOTH-HAIRED · CLASSIC & GLOSSY', es: 'PELO CORTO · CLÁSICO Y BRILLANTE' },
    caption: { pt: 'PELO CURTO · SILHUETA ESCULTURAL E BRILHO NATURAL', en: 'SMOOTH COAT · SCULPTURAL SILHOUETTE & NATURAL SHINE', es: 'PELO CORTO · SILUETA ESCULTURAL Y BRILLO NATURAL' },
    title: { pt: 'Pelo curto:<br />elegância em<br /><em>cada curva.</em>', en: 'Smooth coat:<br />sleek lines in<br /><em>every stride.</em>', es: 'Pelo corto:<br />elegancia en<br /><em>cada línea.</em>' },
    desc: { pt: 'A variedade original da raça: pelos curtos, densos e lustrosos que exigem escovação semanal simples e realçam tanto cores clássicas quanto diluições raras como Isabella e Azul.', en: 'The breed’s original variety: dense, glossy short fur that needs light weekly brushing and spotlights both classic shades and rare Isabella or Blue dilutions.', es: 'La variedad original: pelo corto, denso y brillante que requiere cepillado semanal sencillo y resalta tanto tonos clásicos como diluciones raras.' }
  },
  long: {
    img: '/manus-storage/public/async-images/LrF8hBHZAuSQhzEjhuGK25/image-4.webp',
    fallback: '/images/gallery/04.webp',
    tag: { pt: 'PELO LONGO · SEDOSO & ARISTOCRÁTICO', en: 'LONG-HAIRED · SILKY & ARISTOCRATIC', es: 'PELO LARGO · SEDOSO Y ARISTOCRÁTICO' },
    caption: { pt: 'PELO LONGO · FRANJAS SEDOSA NAS ORELHAS E CAUDA', en: 'LONG COAT · SILKY FEATHERING ON EARS & TAIL', es: 'PELO LARGO · FLECOS SEDOSOS EN OREJAS Y COLA' },
    title: { pt: 'Pelo longo:<br />movimento leve<br /><em>como seda.</em>', en: 'Long coat:<br />flowing silk<br /><em>in motion.</em>', es: 'Pelo largo:<br />movimiento suave<br /><em>como seda.</em>' },
    desc: { pt: 'Fios macios e ligeiramente ondulados com franjas elegantes nas orelhas, peito e cauda. Pede escovação 2 a 3 vezes por semana para evitar nós atrás das orelhas.', en: 'Soft, gently waved strands with feathered ears, chest, and tail. Benefits from brushing 2–3 times weekly to keep behind the ears tangle-free.', es: 'Hebras suaves con flecos elegantes en orejas, pecho y cola. Conviene cepillar 2 a 3 veces por semana para evitar nudos detrás de las orejas.' }
  },
  wire: {
    img: '/manus-storage/public/async-images/nNo6eUnVB6dZW0ulnXNvEZ/image-5.webp',
    fallback: '/images/gallery/07.webp',
    tag: { pt: 'PELO DURO · BARBA & SOBRANCELHAS EXPRESSIVAS', en: 'WIRE-HAIRED · EXPRESSIVE BEARD & BROWS', es: 'PELO DURO · BARBA Y CEJAS EXPRESIVAS' },
    caption: { pt: 'PELO DURO · PERSONALIDADE RÚSTICA E ESPIRITUOSA', en: 'WIRE COAT · RUGGED, SPIRITED PERSONALITY', es: 'PELO DURO · PERSONALIDAD RÚSTICA Y VIVAZ' },
    title: { pt: 'Pelo duro:<br />charme rústico<br /><em>e olhar vivo.</em>', en: 'Wire coat:<br />rugged charm<br /><em>& lively eyes.</em>', es: 'Pelo duro:<br />encanto rústico<br /><em>y mirada viva.</em>' },
    desc: { pt: 'Pelagem dupla resistente ao clima, com barba e sobrancelhas inconfundíveis. O trimming (hand-stripping) periódico preserva a textura correta e as cores ricas.', en: 'Weather-resistant double coat with unmistakable beard and brows. Periodic hand-stripping preserves the proper wiry texture and rich pigment.', es: 'Doble manto resistente al clima con barba y cejas inconfundibles. El stripping periódico preserva su textura áspera y pigmentación rica.' }
  }
};

const sourceLinks = {
  fci: 'https://www.fci.be/en/nomenclature/DACHSHUND-148.html',
  standard: 'http://www.fci.be/Nomenclature/Standards/148g04-en.pdf',
  ivdd: 'https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/intervertebral-disc-disease',
  estrus: 'https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-topics/dog-estrous-cycles',
  avma: 'https://www.avma.org/resources-tools/pet-owners/petcare/spaying-and-neutering',
  neuterStudy: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6236875/',
  colors: 'https://vgl.ucdavis.edu/breed/dachshund',
  merle: 'https://vgl.ucdavis.edu/test/merle',
  dilute: 'https://vgl.ucdavis.edu/test/dilute-dog',
  aahaLife: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/',
  avmaSocialization: 'https://www.avma.org/resources-tools/animal-health-and-welfare/socialization-dogs-and-cats',
  ucDavisSocialization: 'https://healthtopics.vetmed.ucdavis.edu/health-topics/canine/puppy-socialization',
  food: 'https://wsava.org/wp-content/uploads/2021/04/Selecting-a-pet-food-for-your-pet-updated-2021_WSAVA-Global-Nutrition-Toolkit.pdf',
  nutrition: 'https://wsava.org/global-guidelines/global-nutrition-guidelines/'
};

const guideCopy = {
  pt: {
    eyebrow:'GUIAS DE SAÚDE E BEM-ESTAR', title:'Informação prática, cuidado responsável.',
    intro:'Conteúdo educativo baseado em referências veterinárias e cinológicas. Use-o para preparar conversas com seu médico-veterinário, não para diagnosticar ou tratar seu cão em casa.',
    colorsTitle:'Cores e padrões: o que são — e o que não significam', colorsIntro:'A cor descreve a pelagem, não a qualidade, saúde ou temperamento do cão. O padrão oficial depende da entidade cinológica e da variedade de pelo. A FCI descreve vermelho, preto ou marrom com marcações castanhas, dapple/merle, tigrado e, no pelo duro, padrões como javali.',
    commonTitle:'Cores e padrões comuns', commonText:'Vermelho pode variar de claro a escuro; preto e canela e chocolate e canela têm marcações definidas; javali é mais frequente no pelo duro. Creme, sombreado, arlequim, piebald e nomes de diluições aparecem em algumas linhagens ou registros, mas não são aceitos da mesma forma por todas as entidades. Confirme o padrão local antes de interpretar rótulos de criadores.',
    rareTitle:'Azul e isabella: diluições raras', rareText:'“Azul” costuma designar a diluição do pigmento preto; “isabella” é um termo usado para tons diluídos de marrom em algumas raças e registros. A nomenclatura não é uniforme. A diluição pode estar associada à alopecia por diluição de cor, que causa perda de pelo e alterações cutâneas em alguns cães; isso não ocorre em todos. Não selecione um cão apenas pela raridade da cor e peça histórico de saúde e genética aos criadores.',
    dappleTitle:'Dapple/merle e criação responsável', dappleText:'Dapple é um padrão de manchas de pigmento diluído. Cruzar dois cães portadores de merle pode produzir filhotes com duas cópias, associados a maior risco de alterações auditivas, oculares e outras. Não se deve planejar acasalamento dapple × dapple; testes genéticos podem ajudar na avaliação reprodutiva. O padrão não deve ser confundido com “duplo dapple” como objetivo estético.',
    colorsNote:'As imagens são exemplos visuais gerados para fins editoriais. A pelagem real varia; a foto não confirma pedigree, genótipo ou conformidade com um padrão.',
    cycleTitle:'Cio: sinais e manejo', cycleIntro:'O primeiro ciclo pode começar entre 6 e 24 meses; cães menores tendem a entrar no cio mais cedo. Muitos ciclos se repetem a cada 5–11 meses, com variação individual.',
    cycleSigns:'O proestro pode causar vulva inchada e secreção sanguinolenta; a cadela pode atrair machos sem aceitar a monta. No estro, pode tornar-se receptiva e a secreção pode clarear. Cornell descreve médias aproximadas de 6–11 dias para proestro e 5–9 dias para estro, mas a duração varia. O ciclo também inclui diestro e anestro.',
    cycleCare:'Durante o cio, mantenha supervisão direta, passeios na guia e separação física de machos inteiros. Fraldas ajudam a conter secreção, mas não evitam acasalamento. Em caso de secreção anormal, apatia, dor ou dúvida sobre risco de prenhez, procure orientação veterinária.',
    sterilizeTitle:'Castração: decisão individual', sterilizeText:'A esterilização pode prevenir ninhadas não planejadas e, conforme o procedimento, reduzir riscos reprodutivos. A cirurgia e a retirada de hormônios também têm riscos, como ganho de peso e outros efeitos que variam entre cães. A AVMA recomenda discutir espécie, raça, sexo, idade, saúde e contexto de vida com o veterinário; para cães, não há uma idade única apropriada a todos.',
    studyText:'Um estudo observacional específico de dachshunds encontrou associação entre castração antes de 12 meses e maior ocorrência de hérnia de disco. Questionários retrospectivos e fatores de confusão limitam a interpretação; associação não demonstra causa. Use esse dado como assunto para discutir a decisão e o momento com seu veterinário, não como regra universal.',
    ivddTitle:'Coluna e doença do disco intervertebral', ivddIntro:'Dachshunds têm predisposição a IVDD. Discos degenerados ou lesionados podem pressionar a medula e causar desde dor até perda de movimento. A gravidade e a evolução diferem entre cães.',
    ivddSigns:'Sinais de alerta incluem dor nas costas ou pescoço, relutância em se mover, postura rígida, fraqueza, andar cambaleante, arrastar patas, incapacidade de caminhar, paralisia ou perda de controle urinário/fecal. Se notar dor súbita, fraqueza ou alteração de marcha, contate um serviço veterinário prontamente; incapacidade de caminhar é emergência. Não espere para ver se melhora.',
    ivddPrevention:'Mantenha condição corporal magra e musculatura adequada. Caminhadas regulares e atividade controlada ajudam o condicionamento. Reduza saltos repetidos de móveis e o uso frequente de escadas; rampas, piso aderente e manejo cuidadoso diminuem impactos. Mudanças de rotina não eliminam o risco, então conheça os sinais e procure atendimento cedo.',
    foodTitle:'Como escolher uma ração', foodIntro:'Não existe uma marca universalmente ideal para todo dachshund. Comece por um alimento completo e balanceado para a fase de vida e necessidades do cão, com calorias conhecidas e fabricante capaz de explicar formulação e controle de qualidade.',
    foodChecklist:'Confira no rótulo a declaração de adequação nutricional e a fase de vida. Pergunte quem formula a dieta, quais qualificações possui, como a empresa controla ingredientes e produto final, se há pesquisa publicada e como obter análise nutricional típica e calorias. Termos de marketing como “premium” não substituem esses dados.',
    foodBody:'Ajuste porções ao gasto energético e acompanhe peso, escore de condição corporal e massa muscular com o veterinário. Petiscos entram no total diário. Filhotes, adultos, idosos, cães esterilizados e animais com doenças podem ter necessidades distintas. Dietas terapêuticas ou caseiras devem ser formuladas ou acompanhadas por profissional qualificado.',
    galleryEyebrow:'ECRÃ VITRINE · 19 RETRATOS & 10 CORES RARAS',
    galleryTitle:'19 pelagens no ecrã — incluindo 10 cores raras',
    galleryIntro:'Explore 10 variações raras e 9 clássicas da raça. Toque em qualquer retrato abaixo para projetá-lo em destaque no Ecrã de Pelagens com detalhes genéticos.',
    screenBrand:'ECRÃ DE PELAGENS RARAS · AO VIVO',
    rareBadge:'PELAGEM RARA',
    classicBadge:'PELAGEM CLÁSSICA',
    filters:{all:'Todas (19)',rare:'Raras (10)',dilute:'Diluições',dapple:'Dapple',cream:'Creme',pattern:'Padrões',solid:'Sólidas',red:'Vermelhos',wire:'Pelo duro'},
    referencesTitle:'Fontes veterinárias e cinológicas', referencesText:'Referências usadas para elaborar os guias. Consulte as publicações originais e converse com um veterinário sobre decisões para seu cão.',
    sourceNames:{fci:'FCI — descrição da raça',standard:'FCI — padrão oficial da raça',ivdd:'Cornell — doença do disco intervertebral',estrus:'Cornell — ciclo estral canino',avma:'AVMA — esterilização de cães e gatos',neuterStudy:'Estudo observacional sobre castração e hérnia de disco em dachshunds',colors:'UC Davis VGL — genética de cores do dachshund',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — diluição de cor',aahaLife:'AAHA — fases da vida canina',avmaSocialization:'AVMA — socialização de cães e gatos',ucDavisSocialization:'UC Davis — socialização de filhotes',food:'WSAVA — seleção de alimentos para pets',nutrition:'WSAVA — diretrizes globais de nutrição'},
    actionTitle:'Sinais que pedem ação', preventionTitle:'Redução de risco no dia a dia', foodChecks:'O que conferir', foodFollow:'Porção e acompanhamento', galleryFilter:'Filtrar fotos'
  },
  en: {
    eyebrow:'HEALTH AND WELLNESS GUIDES', title:'Practical information. Responsible care.',
    intro:'Educational content based on veterinary and kennel-club references. Use it to prepare for a conversation with your veterinarian, not to diagnose or treat your dog at home.',
    colorsTitle:'Coat colors and patterns: what they are—and are not', colorsIntro:'Color describes a coat, not a dog’s quality, health, or temperament. Official recognition depends on the kennel organization and coat variety. The FCI standard lists red, black or brown with tan markings, dapple/merle, brindle, and, in wire-haired dachshunds, patterns such as wild boar.',
    commonTitle:'Common colors and patterns', commonText:'Red ranges from light to dark; black and tan and chocolate and tan have distinct markings; wild boar is more common in wire-haired coats. Cream, shaded cream, harlequin, piebald, and dilution terms appear in some lines or registries, but recognition differs. Check the local standard before relying on a breeder’s label.',
    rareTitle:'Blue and isabella: rare dilutions', rareText:'“Blue” usually refers to diluted black pigment. “Isabella” is used for diluted brown shades in some breeds and registries. Naming is not consistent. Dilution can be associated with color dilution alopecia, which causes hair loss and skin changes in some dogs; it does not affect every dilute dog. Do not choose a dog only for a rare color; ask breeders about health history and genetics.',
    dappleTitle:'Dapple/merle and responsible breeding', dappleText:'Dapple is a pattern of diluted-pigment patches. Mating two merle dogs can produce puppies with two copies, associated with increased risk of hearing, eye, and other abnormalities. Do not plan dapple-to-dapple matings; genetic testing can support breeding decisions. Double dapple should not be pursued as an aesthetic goal.',
    colorsNote:'These are generated editorial examples. Real coats vary; a photo cannot confirm pedigree, genotype, or compliance with a breed standard.',
    cycleTitle:'Heat: signs and management', cycleIntro:'A first heat can begin between 6 and 24 months; smaller dogs tend to cycle earlier. Many dogs cycle every 5–11 months, with individual variation.',
    cycleSigns:'Proestrus can cause vulvar swelling and bloody discharge; a female may attract males without accepting mating. During estrus she may become receptive and the discharge may lighten. Cornell reports approximate averages of 6–11 days for proestrus and 5–9 days for estrus, but duration varies. The cycle also includes diestrus and anestrus.',
    cycleCare:'During heat, provide direct supervision, leash walks, and secure physical separation from intact males. Diapers can contain discharge but do not prevent mating. Contact a veterinarian about abnormal discharge, lethargy, pain, or possible pregnancy.',
    sterilizeTitle:'Spaying and neutering: an individual decision', sterilizeText:'Sterilization can prevent unplanned litters and, depending on the procedure, reduce reproductive health risks. Surgery and removal of reproductive hormones also carry risks, including weight gain and other effects that vary by dog. AVMA recommends discussing breed, sex, age, health, and lifestyle with a veterinarian; there is no single best age for every dog.',
    studyText:'An observational study of dachshunds found an association between neutering before 12 months and higher occurrence of disc herniation. Retrospective questionnaires and confounding factors limit interpretation; association does not establish cause. Use this finding as a topic to discuss with your veterinarian, not as a universal rule.',
    ivddTitle:'Back health and intervertebral disc disease', ivddIntro:'Dachshunds are predisposed to IVDD. Degenerated or injured discs may press on the spinal cord and cause pain or loss of movement. Severity and progression differ among dogs.',
    ivddSigns:'Warning signs include back or neck pain, reluctance to move, a stiff posture, weakness, wobbling, dragging paws, inability to walk, paralysis, or loss of bladder/bowel control. Contact a veterinary service promptly for sudden pain, weakness, or gait changes; inability to walk is an emergency. Do not wait to see if it improves.',
    ivddPrevention:'Keep your dog lean and maintain appropriate muscle condition. Regular walks and controlled activity support fitness. Reduce repeated furniture jumps and frequent stair use; ramps, traction, and careful handling can reduce impact. Lifestyle changes do not eliminate risk, so learn the warning signs and seek care early.',
    foodTitle:'How to choose dog food', foodIntro:'There is no universally ideal brand for every dachshund. Start with a complete and balanced food for the dog’s life stage and needs, with known calorie content and a manufacturer that can explain formulation and quality control.',
    foodChecklist:'Check the label’s nutritional adequacy statement and life stage. Ask who formulates the diet and their qualifications, how ingredients and finished products are quality-checked, whether research is published, and how to obtain typical nutrient analysis and calorie information. Marketing terms such as “premium” do not replace these details.',
    foodBody:'Adjust portions for energy needs and monitor weight, body condition, and muscle condition with your veterinarian. Treats count toward daily intake. Puppies, adults, seniors, sterilized dogs, and dogs with disease may have different needs. Therapeutic and home-prepared diets should be formulated or supervised by a qualified professional.',
    galleryEyebrow:'SHOWCASE SCREEN · 19 PORTRAITS & 10 RARE COATS',
    galleryTitle:'19 coats on screen — including 10 rare colors',
    galleryIntro:'Explore 10 rare variations and 9 breed classics. Tap any portrait below to project it onto the live Coat Showcase Screen with genetic notes.',
    screenBrand:'RARE COATS SCREEN · LIVE',
    rareBadge:'RARE COAT',
    classicBadge:'CLASSIC COAT',
    filters:{all:'All (19)',rare:'Rare (10)',dilute:'Dilute',dapple:'Dapple',cream:'Cream',pattern:'Patterns',solid:'Solid',red:'Red',wire:'Wire-haired'},
    referencesTitle:'Veterinary and kennel-club sources', referencesText:'Sources used to prepare these guides. Read the original publications and discuss decisions for your dog with a veterinarian.',
    sourceNames:{fci:'FCI — breed description',standard:'FCI — official breed standard',ivdd:'Cornell — intervertebral disc disease',estrus:'Cornell — canine estrous cycle',avma:'AVMA — spaying and neutering',neuterStudy:'Observational study of neutering and disc herniation in dachshunds',colors:'UC Davis VGL — dachshund coat genetics',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — coat dilution',aahaLife:'AAHA — canine life stages',avmaSocialization:'AVMA — socialization of dogs and cats',ucDavisSocialization:'UC Davis — puppy socialization',food:'WSAVA — selecting pet foods',nutrition:'WSAVA — global nutrition guidelines'},
    actionTitle:'Signs that need prompt action', preventionTitle:'Everyday risk reduction', foodChecks:'What to check', foodFollow:'Portions and follow-up', galleryFilter:'Filter photos'
  },
  es: {
    eyebrow:'GUÍAS DE SALUD Y BIENESTAR', title:'Información práctica, cuidado responsable.',
    intro:'Contenido educativo basado en referencias veterinarias y cinológicas. Úsalo para preparar una conversación con tu veterinario, no para diagnosticar ni tratar a tu perro en casa.',
    colorsTitle:'Colores y patrones: qué son y qué no significan', colorsIntro:'El color describe el pelaje, no la calidad, salud ni temperamento del perro. El reconocimiento oficial depende de la entidad cinológica y del tipo de pelo. La FCI enumera rojo, negro o marrón con marcas fuego, dapple/merle, atigrado y, en pelo duro, patrones como jabalí.',
    commonTitle:'Colores y patrones comunes', commonText:'El rojo va de tonos claros a oscuros; negro y fuego y chocolate y fuego tienen marcas definidas; el color jabalí es más común en el pelo duro. Crema, crema sombreado, arlequín, piebald y términos de dilución aparecen en algunas líneas o registros, pero su reconocimiento varía. Consulta el estándar local antes de confiar en la etiqueta de un criador.',
    rareTitle:'Azul e isabella: diluciones poco comunes', rareText:'“Azul” suele describir la dilución del pigmento negro. “Isabella” se usa para tonos marrones diluidos en algunas razas y registros. La nomenclatura no es uniforme. La dilución puede asociarse con alopecia por dilución del color, que causa pérdida de pelo y cambios cutáneos en algunos perros; no afecta a todos. No elijas un perro solo por un color raro y pide antecedentes de salud y genética.',
    dappleTitle:'Dapple/merle y cría responsable', dappleText:'Dapple es un patrón de manchas con pigmento diluido. El cruce de dos perros merle puede producir cachorros con dos copias, asociadas a mayor riesgo de alteraciones auditivas, oculares y otras. No planifiques cruces dapple × dapple; las pruebas genéticas pueden apoyar la evaluación reproductiva. El doble dapple no debe perseguirse como objetivo estético.',
    colorsNote:'Son ejemplos visuales generados con fines editoriales. El pelaje real varía; una foto no confirma pedigree, genotipo ni conformidad con un estándar.',
    cycleTitle:'Celo: señales y manejo', cycleIntro:'El primer celo puede comenzar entre los 6 y 24 meses; las razas pequeñas suelen empezar antes. Muchos ciclos se repiten cada 5–11 meses, con variación individual.',
    cycleSigns:'El proestro puede causar inflamación vulvar y secreción sanguinolenta; la hembra puede atraer machos sin aceptar la monta. En el estro puede volverse receptiva y la secreción aclararse. Cornell informa promedios aproximados de 6–11 días para proestro y 5–9 para estro, aunque la duración varía. El ciclo también incluye diestro y anestro.',
    cycleCare:'Durante el celo, mantén supervisión directa, paseos con correa y separación física segura de machos enteros. Los pañales contienen secreción, pero no evitan el apareamiento. Consulta al veterinario ante secreción anormal, apatía, dolor o posible gestación.',
    sterilizeTitle:'Esterilización: una decisión individual', sterilizeText:'La esterilización puede prevenir camadas no planificadas y, según el procedimiento, reducir riesgos reproductivos. La cirugía y la retirada hormonal también tienen riesgos, como aumento de peso y otros efectos que varían entre perros. La AVMA recomienda conversar sobre raza, sexo, edad, salud y estilo de vida con el veterinario; no hay una edad única adecuada para todos.',
    studyText:'Un estudio observacional de dachshunds encontró una asociación entre la castración antes de los 12 meses y una mayor frecuencia de hernia discal. Los cuestionarios retrospectivos y los factores de confusión limitan la interpretación; asociación no demuestra causalidad. Coméntalo con tu veterinario, no lo tomes como una regla universal.',
    ivddTitle:'Espalda y enfermedad del disco intervertebral', ivddIntro:'Los dachshunds tienen predisposición a la IVDD. Los discos degenerados o lesionados pueden presionar la médula y causar dolor o pérdida de movimiento. La gravedad y evolución varían entre perros.',
    ivddSigns:'Las señales incluyen dolor de espalda o cuello, resistencia a moverse, postura rígida, debilidad, marcha tambaleante, arrastrar las patas, incapacidad para caminar, parálisis o pérdida del control urinario/fecal. Contacta pronto con un servicio veterinario ante dolor súbito, debilidad o cambios al caminar; no poder caminar es una urgencia. No esperes a que se resuelva solo.',
    ivddPrevention:'Mantén una condición corporal delgada y una musculatura adecuada. Los paseos y la actividad controlada ayudan a conservar la forma física. Reduce los saltos repetidos desde muebles y el uso frecuente de escaleras; rampas, suelos antideslizantes y manejo cuidadoso reducen impactos. Los cambios de rutina no eliminan el riesgo: aprende las señales y busca atención pronto.',
    foodTitle:'Cómo elegir un alimento para perros', foodIntro:'No existe una marca ideal para todos los dachshunds. Empieza con un alimento completo y equilibrado para la etapa de vida y necesidades del perro, con calorías conocidas y un fabricante que explique su formulación y control de calidad.',
    foodChecklist:'Revisa la declaración de adecuación nutricional y la etapa de vida. Pregunta quién formula la dieta y sus cualificaciones, cómo se controlan los ingredientes y el producto final, si hay estudios publicados y cómo obtener el análisis nutricional y las calorías. Términos comerciales como “premium” no sustituyen esos datos.',
    foodBody:'Ajusta las porciones a las necesidades energéticas y controla peso, condición corporal y masa muscular con tu veterinario. Los premios cuentan dentro de la ingesta diaria. Cachorros, adultos, mayores, perros esterilizados y animales con enfermedades pueden tener necesidades distintas. Las dietas terapéuticas y caseras deben formularse o supervisarse por un profesional cualificado.',
    galleryEyebrow:'PANTALLA VITRINA · 19 RETRATOS Y 10 COLORES RAROS',
    galleryTitle:'19 pelajes en pantalla — incluidos 10 colores raros',
    galleryIntro:'Explora 10 variaciones raras y 9 clásicos de la raza. Toca cualquier retrato abajo para proyectarlo en la Pantalla de Pelajes con notas genéticas.',
    screenBrand:'PANTALLA DE PELAJES RAROS · EN VIVO',
    rareBadge:'PELAJE RARO',
    classicBadge:'PELAJE CLÁSICO',
    filters:{all:'Todos (19)',rare:'Raros (10)',dilute:'Diluidos',dapple:'Dapple',cream:'Crema',pattern:'Patrones',solid:'Sólidos',red:'Rojos',wire:'Pelo duro'},
    referencesTitle:'Fuentes veterinarias y cinológicas', referencesText:'Fuentes utilizadas para preparar estas guías. Consulta las publicaciones originales y habla con un veterinario sobre las decisiones para tu perro.',
    sourceNames:{fci:'FCI — descripción de la raza',standard:'FCI — estándar oficial',ivdd:'Cornell — enfermedad del disco intervertebral',estrus:'Cornell — ciclo estral canino',avma:'AVMA — esterilización',neuterStudy:'Estudio observacional sobre castración y hernia discal en dachshunds',colors:'UC Davis VGL — genética del color',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — dilución del color',aahaLife:'AAHA — etapas de vida canina',avmaSocialization:'AVMA — socialización de perros y gatos',ucDavisSocialization:'UC Davis — socialización de cachorros',food:'WSAVA — selección de alimentos',nutrition:'WSAVA — guías globales de nutrición'},
    actionTitle:'Señales que requieren atención', preventionTitle:'Cómo reducir riesgos a diario', foodChecks:'Qué conviene revisar', foodFollow:'Porciones y seguimiento', galleryFilter:'Filtrar fotos'
  }
};

let rareScreenTimer = null;

function makeGuideSection(locale) {
  const c = guideCopy[locale];
  const first = galleryPhotos[0];
  const photos = galleryPhotos.map((photo, idx) => {
    const badge = photo.rare ? `<span class="gallery-rare-pill">${c.rareBadge}</span>` : '';
    return `<figure class="gallery-card${idx === 0 ? ' is-projected' : ''}" data-gallery-idx="${idx}" data-gallery-categories="${photo.categories.join(' ')}" tabindex="0" role="button" aria-label="${photo.title[locale]}">
      <div class="gallery-card-media">
        <img src="${photo.src}" alt="${photo.title[locale]} — ${photo.coat[locale]}" loading="lazy" onerror="this.src='${photo.fallback}'" />
        ${badge}
      </div>
      <figcaption>
        <strong>${photo.id} · ${photo.title[locale]}</strong>
        <small>${photo.coat[locale]}</small>
      </figcaption>
    </figure>`;
  }).join('');

  const refs = Object.entries(sourceLinks).map(([key, url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${c.sourceNames[key]}</a></li>`).join('');
  const filterButtons = Object.entries(c.filters).map(([key, label], i) => `<button type="button" class="gallery-filter${i === 0 ? ' active' : ''}" data-gallery-filter="${key}">${label}</button>`).join('');

  return `<section class="expert-guides" id="guias" aria-labelledby="guide-heading"><div class="section-wrap guide-wrap"><div class="guide-heading"><p class="eyebrow">${c.eyebrow}</p><h2 id="guide-heading">${c.title}</h2><p class="guide-intro">${c.intro}</p></div>
    <section class="gallery-section" id="galeria">
      <div class="gallery-head">
        <div><p class="eyebrow">${c.galleryEyebrow}</p><h3>${c.galleryTitle}</h3><p>${c.galleryIntro}</p></div>
        <div class="gallery-filters" aria-label="${c.galleryFilter}">${filterButtons}</div>
      </div>

      <!-- ECRÃ VITRINE INTERATIVO DE PELAGENS RARAS -->
      <div class="rare-coat-screen" id="rare-coat-screen">
        <div class="rare-screen-bezel">
          <div class="rare-screen-topbar">
            <span class="screen-top-label"><span class="live-pulse-dot" aria-hidden="true"></span><span>${c.screenBrand}</span></span>
            <span class="rare-screen-counter" id="rare-screen-counter">01 / ${galleryPhotos.length}</span>
          </div>
          <div class="rare-screen-body">
            <div class="rare-screen-visual">
              <img id="rare-screen-img" src="${first.src}" alt="${first.title[locale]}" onerror="this.src='${first.fallback}'" />
              <button type="button" class="rare-nav rare-prev" id="rare-prev" aria-label="Anterior">‹</button>
              <button type="button" class="rare-nav rare-next" id="rare-next" aria-label="Próxima">›</button>
            </div>
            <div class="rare-screen-info">
              <div class="rare-screen-badges">
                <span class="rare-badge-pill is-rare" id="rare-screen-rarity">${c.rareBadge}</span>
                <span class="rare-badge-pill" id="rare-screen-coat">${first.coat[locale]}</span>
              </div>
              <h4 id="rare-screen-title">${first.title[locale]}</h4>
              <p id="rare-screen-note">${first.note[locale]}</p>
              <div class="rare-screen-controls">
                <button type="button" class="rare-ctrl-btn" id="rare-toggle-play" aria-label="Play/Pause">❚❚</button>
                <span class="rare-screen-hint" id="rare-screen-hint">#${first.id}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="photo-gallery">${photos}</div>
    </section>
    <section class="guide-panel" id="cores"><p class="eyebrow">01 · ${c.colorsTitle}</p><h3>${c.colorsTitle}</h3><p>${c.colorsIntro}</p><div class="guide-columns"><article><h4>${c.commonTitle}</h4><p>${c.commonText}</p></article><article><h4>${c.rareTitle}</h4><p>${c.rareText}</p></article><article class="guide-callout"><h4>${c.dappleTitle}</h4><p>${c.dappleText}</p></article></div><p class="guide-note">${c.colorsNote}</p></section>
    <section class="guide-panel" id="cio-castracao"><p class="eyebrow">02 · ${c.cycleTitle}</p><h3>${c.cycleTitle}</h3><p>${c.cycleIntro}</p><div class="guide-columns"><article><h4>${c.cycleTitle}</h4><p>${c.cycleSigns}</p><p>${c.cycleCare}</p></article><article><h4>${c.sterilizeTitle}</h4><p>${c.sterilizeText}</p><p>${c.studyText}</p></article></div></section>
    <section class="guide-panel" id="coluna"><p class="eyebrow">03 · ${c.ivddTitle}</p><h3>${c.ivddTitle}</h3><p>${c.ivddIntro}</p><div class="guide-columns"><article class="guide-alert"><h4>${c.actionTitle}</h4><p>${c.ivddSigns}</p></article><article><h4>${c.preventionTitle}</h4><p>${c.ivddPrevention}</p></article></div></section>
    <section class="guide-panel" id="alimentacao"><p class="eyebrow">04 · ${c.foodTitle}</p><h3>${c.foodTitle}</h3><p>${c.foodIntro}</p><div class="guide-columns"><article><h4>${c.foodChecks}</h4><p>${c.foodChecklist}</p></article><article><h4>${c.foodFollow}</h4><p>${c.foodBody}</p></article></div></section>
    <section class="source-panel" id="fontes"><p class="eyebrow">${c.referencesTitle}</p><h3>${c.referencesTitle}</h3><p>${c.referencesText}</p><ul class="source-list">${refs}</ul></section></div></section>`;
}

function installGuides() {
  if (document.querySelector('#guide-mount')) return;
  const mount = document.createElement('div');
  mount.id = 'guide-mount';
  document.querySelector('#saude')?.insertAdjacentElement('afterend', mount);
}

function renderGuides(locale) {
  installGuides();
  const mount = document.querySelector('#guide-mount');
  if (!mount) return;
  if (rareScreenTimer) { clearInterval(rareScreenTimer); rareScreenTimer = null; }
  mount.innerHTML = makeGuideSection(locale);

  const c = guideCopy[locale];
  const imgEl = mount.querySelector('#rare-screen-img');
  const titleEl = mount.querySelector('#rare-screen-title');
  const noteEl = mount.querySelector('#rare-screen-note');
  const rarityEl = mount.querySelector('#rare-screen-rarity');
  const coatEl = mount.querySelector('#rare-screen-coat');
  const counterEl = mount.querySelector('#rare-screen-counter');
  const hintEl = mount.querySelector('#rare-screen-hint');
  const playBtn = mount.querySelector('#rare-toggle-play');
  const cards = [...mount.querySelectorAll('.gallery-card')];
  let visibleIndices = galleryPhotos.map((_, i) => i);
  let activePos = 0;
  let playing = true;

  function project(galleryIdx) {
    const item = galleryPhotos[galleryIdx] || galleryPhotos[0];
    if (!item || !imgEl) return;
    imgEl.onerror = () => { imgEl.src = item.fallback; };
    imgEl.src = item.src;
    imgEl.alt = item.title[locale];
    if (titleEl) titleEl.textContent = item.title[locale];
    if (noteEl) noteEl.textContent = item.note[locale];
    if (rarityEl) {
      rarityEl.textContent = item.rare ? c.rareBadge : c.classicBadge;
      rarityEl.classList.toggle('is-rare', item.rare);
    }
    if (coatEl) coatEl.textContent = item.coat[locale];
    if (hintEl) hintEl.textContent = `#${item.id}`;
    const posInVisible = visibleIndices.indexOf(galleryIdx);
    if (posInVisible >= 0) activePos = posInVisible;
    if (counterEl) {
      counterEl.textContent = `${String(activePos + 1).padStart(2, '0')} / ${String(visibleIndices.length).padStart(2, '0')}`;
    }
    cards.forEach(card => card.classList.toggle('is-projected', Number(card.dataset.galleryIdx) === galleryIdx));
  }

  function step(delta) {
    if (!visibleIndices.length) return;
    activePos = (activePos + delta + visibleIndices.length) % visibleIndices.length;
    project(visibleIndices[activePos]);
  }

  mount.querySelector('#rare-prev')?.addEventListener('click', () => step(-1));
  mount.querySelector('#rare-next')?.addEventListener('click', () => step(1));
  playBtn?.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '❚❚' : '▶';
  });

  cards.forEach(card => {
    const open = () => {
      const idx = Number(card.dataset.galleryIdx);
      project(idx);
      mount.querySelector('#rare-coat-screen')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });

  mount.querySelectorAll('.gallery-filter').forEach(button => button.addEventListener('click', () => {
    mount.querySelectorAll('.gallery-filter').forEach(item => item.classList.toggle('active', item === button));
    const selected = button.dataset.galleryFilter || 'all';
    visibleIndices = [];
    cards.forEach((card, idx) => {
      const cats = (card.dataset.galleryCategories || '').split(' ');
      const show = selected === 'all' || cats.includes(selected);
      card.hidden = !show;
      if (show) visibleIndices.push(idx);
    });
    if (visibleIndices.length) {
      activePos = 0;
      project(visibleIndices[0]);
    }
  }));

  project(0);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rareScreenTimer = setInterval(() => {
      if (playing && !document.hidden) step(1);
    }, 5200);
  }
}

/* Ecrã 2: Seletor interativo de variedades (#variedades) */
let activeVarietyCoat = null;
function updateVarietyScreen(coatKey, locale) {
  const data = varietyShowcaseData[coatKey];
  if (!data) return;
  activeVarietyCoat = coatKey;
  const img = document.querySelector('#variety-screen-img');
  const tag = document.querySelector('#variety-screen-tag');
  const caption = document.querySelector('#variety-screen-caption');
  const eyebrow = document.querySelector('#variety-screen-eyebrow');
  const title = document.querySelector('#variety-screen-title');
  const desc = document.querySelector('#variety-screen-desc');
  if (img) { img.onerror = () => { img.src = data.fallback; }; img.src = data.img; }
  if (tag) tag.textContent = data.tag[locale];
  if (caption) caption.textContent = data.caption[locale];
  if (eyebrow) eyebrow.textContent = data.tag[locale];
  if (title) title.innerHTML = data.title[locale];
  if (desc) desc.textContent = data.desc[locale];
  document.querySelectorAll('.variety-chip-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.coat === coatKey);
  });
}

document.querySelectorAll('.variety-chip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = document.documentElement.lang.toLowerCase();
    const loc = lang.startsWith('en') ? 'en' : lang.startsWith('es') ? 'es' : 'pt';
    updateVarietyScreen(btn.dataset.coat, loc);
  });
});

function applyLocale(locale) {
  if (!['pt','en','es'].includes(locale)) locale = 'pt';
  const column = locale === 'pt' ? 0 : locale === 'en' ? 1 : 2;
  const map = translationMap(column);
  document.documentElement.lang = locale === 'pt' ? 'pt-BR' : locale;
  document.title = ({pt:'Dachshund — O guia completo da raça',en:'Dachshund — Complete breed guide',es:'Dachshund — Guía completa de la raza'})[locale];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = ({
    pt:'Um guia acolhedor e confiável sobre dachshunds: pelagens raras em ecrã, cuidados, saúde da coluna, perfil de idade e ateliê IA em tempo real.',
    en:'A welcoming, evidence-informed guide to dachshunds: rare coats on interactive screens, care, spinal health, age profile, and a real-time AI studio.',
    es:'Una guía cercana y basada en evidencia sobre dachshunds: pelajes raros en pantalla, cuidados, salud espinal, perfil de edad y estudio IA en tiempo real.'
  })[locale];
  if (languageSelect) languageSelect.value = locale;
  languageButtons.forEach(button => {
    const active = button.dataset.locale === locale;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderGuides(locale);
  if (activeVarietyCoat) updateVarietyScreen(activeVarietyCoat, locale);

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement?.closest('#guide-mount,script,style')) return;
    if (activeVarietyCoat && node.parentElement?.closest('#variety-screen-tag,#variety-screen-caption,#variety-screen-eyebrow,#variety-screen-title,#variety-screen-desc')) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    const source = originalText.get(node);
    const trimmed = source.trim();
    if (!map.has(trimmed)) return;
    const leading = source.match(/^\s*/)?.[0] || '';
    const trailing = source.match(/\s*$/)?.[0] || '';
    node.nodeValue = `${leading}${map.get(trimmed)}${trailing}`;
  });

  document.querySelectorAll('[alt],[placeholder],[aria-label],[data-title]').forEach(element => {
    ['alt','placeholder','aria-label','data-title'].forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      const datasetKey = `original${attribute.split('-').map((part,index)=>index===0?part:part.charAt(0).toUpperCase()+part.slice(1)).join('')}`;
      if (!element.dataset[datasetKey]) element.dataset[datasetKey] = element.getAttribute(attribute);
      const source = element.dataset[datasetKey];
      if (map.has(source)) element.setAttribute(attribute, map.get(source));
    });
  });
  if (menuButton && menuButton.getAttribute('aria-expanded') !== 'true') {
    menuButton.setAttribute('aria-label', locale === 'en' ? 'Open menu' : locale === 'es' ? 'Abrir menú' : 'Abrir menu');
  }
  try { localStorage.setItem('dachshund-language', locale); } catch (error) { /* Ignore storage errors */ }
  updateArticles();
  document.dispatchEvent(new CustomEvent('localechange', { detail: { locale } }));
}

function updateArticles() {
  const cards = [...document.querySelectorAll('.article-card')];
  const filters = [...document.querySelectorAll('.filter-button')];
  const search = document.querySelector('#article-search');
  const noResults = document.querySelector('.no-results');
  if (!cards.length || !noResults) return;
  const activeFilter = filters.find(button => button.classList.contains('active'))?.dataset.filter || 'todos';
  const lang = document.documentElement.lang.startsWith('en') ? 'en' : document.documentElement.lang === 'es' ? 'es' : 'pt-BR';
  const query = (search?.value || '').trim().toLocaleLowerCase(lang);
  let visible = 0;
  cards.forEach(card => {
    const categoryMatches = activeFilter === 'todos' || card.dataset.category === activeFilter;
    const textMatches = !query || card.textContent.toLocaleLowerCase(lang).includes(query);
    card.hidden = !(categoryMatches && textMatches);
    if (!card.hidden) visible++;
  });
  noResults.hidden = visible !== 0;
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  const locale = document.documentElement.lang;
  const openText = locale === 'en' ? 'Close menu' : locale === 'es' ? 'Cerrar menú' : 'Fechar menu';
  const closeText = locale === 'en' ? 'Open menu' : locale === 'es' ? 'Abrir menú' : 'Abrir menu';
  menuButton.setAttribute('aria-label', open ? openText : closeText);
  nav?.classList.toggle('open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
languageSelect?.addEventListener('change', event => applyLocale(event.target.value));
languageButtons.forEach(button => button.addEventListener('click', () => {
  if (!languageSelect) return;
  languageSelect.value = button.dataset.locale;
  languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
}));
document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-button').forEach(filter => filter.classList.toggle('active', filter === button));
  updateArticles();
}));
document.querySelector('#article-search')?.addEventListener('input', updateArticles);

document.querySelector('#newsletter-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  const message = document.querySelector('#form-message');
  if (!email.reportValidity()) return;
  const locale = document.documentElement.lang === 'en' ? 'en' : document.documentElement.lang === 'es' ? 'es' : 'pt';
  message.textContent = ({pt:'Esta demonstração não envia seu endereço de e-mail.',en:'This demo does not send your email address.',es:'Esta demostración no envía tu correo electrónico.'})[locale];
  message.setAttribute('role', 'status');
  email.value = '';
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.intro, .variety-screen-shell, .story-inner, .care, .health-telemetry-screen, .health-cards, .puppy, .age-heading, .age-form-card, .age-screen-shell, .article-card').forEach(el => {
    el.classList.add('reveal'); observer.observe(el);
  });
}

const readingProgress = document.querySelector('#reading-progress');
const backToTopButton = document.querySelector('#back-to-top');
function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  if (readingProgress) readingProgress.style.transform = `scaleX(${progress})`;
  if (backToTopButton) backToTopButton.hidden = window.scrollY < 700;
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('resize', updateScrollUI);
backToTopButton?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateScrollUI();

let savedLocale = 'pt';
try { savedLocale = localStorage.getItem('dachshund-language') || 'pt'; } catch (error) { /* fallback */ }
const initialLocale = new URLSearchParams(location.search).get('lang') || savedLocale;

/* Mini Ecrã Público ao vivo na página inicial */
(function initHomeLiveScreen() {
  const imgEl = document.querySelector('#home-screen-img');
  const titleEl = document.querySelector('#home-screen-title');
  const captionEl = document.querySelector('#home-screen-caption');
  const countEl = document.querySelector('#home-screen-count');
  const thumbsEl = document.querySelector('#home-screen-thumbs');
  if (!imgEl || !titleEl || !captionEl || !thumbsEl) return;

  const fallbackSamples = [
    {
      petName: 'Amora & Luana',
      caption: { pt: 'Capa Urbana · Criada no Ateliê IA', en: 'Urban Cover · Created in the AI Studio', es: 'Portada Urbana · Creada en el Estudio IA' },
      imageUrl: '/images/studio/style-urban.webp',
      fallbackUrl: '/images/hero.jpg'
    },
    {
      petName: 'Theo · Super Teckel',
      caption: { pt: 'Quadrinhos Pop · Criada no Ateliê IA', en: 'Pop Comic · Created in the AI Studio', es: 'Cómic Pop · Creada en el Estudio IA' },
      imageUrl: '/images/studio/style-comic.webp',
      fallbackUrl: '/images/gallery/06.webp'
    },
    {
      petName: 'Mel · Conto de Inverno',
      caption: { pt: 'Conto Ilustrado · Criada no Ateliê IA', en: 'Illustrated Tale · Created in the AI Studio', es: 'Cuento Ilustrado · Creada en el Estudio IA' },
      imageUrl: '/images/studio/style-storybook.webp',
      fallbackUrl: '/images/gallery/04.webp'
    }
  ];

  let items = [...fallbackSamples];
  let idx = 0;

  function currentLang() {
    const l = document.documentElement.lang.toLowerCase();
    return l.startsWith('en') ? 'en' : l.startsWith('es') ? 'es' : 'pt';
  }

  function renderHomeScreen() {
    const lang = currentLang();
    const item = items[idx] || items[0];
    if (!item) return;
    imgEl.onerror = () => { if (item.fallbackUrl) imgEl.src = item.fallbackUrl; };
    imgEl.src = item.imageUrl;
    titleEl.textContent = item.petName || 'Dachshund Studio';
    const rawCap = typeof item.caption === 'object' ? (item.caption[lang] || item.caption.pt) : (item.caption || '');
    captionEl.textContent = rawCap || (lang === 'en' ? 'Shared live on the Public Screen' : lang === 'es' ? 'Compartida en la Pantalla Pública' : 'Publicada ao vivo no Ecrã Público');
    if (countEl) {
      const label = lang === 'en' ? `${items.length} live` : lang === 'es' ? `${items.length} en vivo` : `${items.length} ao vivo`;
      countEl.textContent = label;
    }
    thumbsEl.replaceChildren();
    items.slice(0, 3).forEach((entry, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mini-thumb${i === idx ? ' is-active' : ''}`;
      btn.setAttribute('aria-label', `${entry.petName || 'Dachshund'} ${i + 1}`);
      const im = document.createElement('img');
      im.src = entry.imageUrl;
      im.alt = '';
      im.onerror = () => { if (entry.fallbackUrl) im.src = entry.fallbackUrl; };
      btn.append(im);
      btn.addEventListener('click', () => { idx = i; renderHomeScreen(); });
      thumbsEl.append(btn);
    });
  }

  fetch('/api/gallery?limit=6', { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (data && Array.isArray(data.items) && data.items.length) {
        items = [...data.items, ...fallbackSamples].slice(0, 6);
        idx = 0;
        renderHomeScreen();
      }
    })
    .catch(() => {});

  document.addEventListener('localechange', renderHomeScreen);
  renderHomeScreen();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!document.hidden) {
        idx = (idx + 1) % Math.min(items.length, 3);
        renderHomeScreen();
      }
    }, 6000);
  }
})();

applyLocale(initialLocale);
