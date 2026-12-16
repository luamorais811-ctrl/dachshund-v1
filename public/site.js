/* ==========================================================================
   CONFIGURAÇÃO WHITE-LABEL DO CANIL (PERSONALIZE EM 10 SEGUNDOS PARA O CLIENTE)
   Troque apenas os campos abaixo quando fechar com o canil comprador.
   ========================================================================== */
const KENNEL_BRAND = {
  name: 'Canil Filhotes do Vale',
  shortTag: 'CONCIERGE DE FILHOTES · CANIL FILHOTES DO VALE',
  whatsappDigits: '5511999990000', // Substituir pelo WhatsApp real do canil com DDI+DDD
  city: 'São Paulo & Entregas Assistidas no Brasil'
};

/* ==========================================================================
   CONFIGURAÇÃO DA ABA EXCLUSIVA DE NUTRIÇÃO · ROYAL CANIN DACHSHUND
   Troque os links de redirecionamento e o cupom padrão do canil abaixo.
   ========================================================================== */
const NUTRITION_PARTNER = {
  brand: 'Royal Canin',
  suggestedCoupon: 'FILHOTESDOVALE',
  utmSource: 'canil-filhotes-do-vale',
  products: {
    puppy: {
      url: 'https://www.royalcanin.com/br/dogs/products/retail-products/dachshund-puppy-3004'
    },
    adult: {
      url: 'https://www.royalcanin.com/br/dogs/products/retail-products/dachshund-adult-3005'
    },
    wet: {
      url: 'https://www.royalcanin.com/br/dogs/products/retail-products/dachshund-adult-wet-3006'
    }
  }
};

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
  ['A raça','The breed','La raza'],['Cores','Colors','Colores'],['Cores raras','Rare colors','Colores raros'],['Cuidados','Care','Cuidados'],['Saúde','Health','Salud'],['Idade e fases','Life stages','Etapas de vida'],['Idade do cão','Dog’s age','Edad del perro'],['Caricatura','Caricature','Caricatura'],['Artigos','Articles','Artículos'],['Saiba mais','Learn more','Más información'],
  ['Ateliê IA','AI Studio','Estudio IA'],['Ter meu Dachshund','Get my Dachshund','Tener mi Dachshund'],
  ['Seu primeiro dachshund','Your first dachshund','Tu primer dachshund'],['Dachshund — início','Dachshund — home','Dachshund — inicio'],
  ['UM GUIA FEITO COM CARINHO','A GUIDE MADE WITH CARE','UNA GUÍA HECHA CON CARIÑO'],
  ['Pequeno no tamanho.','Small in size.','Pequeño de tamaño.'],['Gigante em personalidade.','Big on personality.','Gigante en personalidad.'],
  ['Tudo sobre o dachshund — pelagens raras em ecrã ao vivo, saúde da coluna, perfil biológico da idade e ateliê de caricaturas com IA em tempo real.','Everything about dachshunds—rare coats on live screens, spinal health, biological age profile, and a real-time AI caricature studio.','Todo sobre el dachshund: pelajes raros en pantallas en vivo, salud de la columna, perfil biológico de edad y estudio de caricaturas IA en tiempo real.'],
  ['Encontre seu futuro filhote, calcule a idade e o comportamento do seu cão, crie uma caricatura exclusiva do seu pet e conheça tudo sobre saúde e cores raras.','Meet your future puppy, check your dog’s age and behavior, create a custom pet caricature, and explore spinal health and 39 rare coats.','Encuentra a tu futuro cachorro, calcula la edad y conducta de tu perro, crea una caricatura exclusiva de tu mascota y descubre todo sobre salud y 39 colores raros.'],
  ['ECRÃ EDITORIAL · PELAGEM RARA EM FOCO','EDITORIAL SCREEN · RARE COAT IN FOCUS','PANTALLA EDITORIAL · PELAJE RARO EN FOCO'],
  ['BRANCO · PELO CURTO · OLHOS AZUIS','WHITE · SMOOTH-HAIRED · BLUE EYES','BLANCO · PELO CORTO · OJOS AZULES'],
  ['Dachshund raro de pelo curto branco puro com olhos azuis cristalinos sob iluminação cinematográfica','Rare pure-white smooth-haired dachshund with crystal-blue eyes under cinematic lighting','Dachshund raro de pelo corto blanco puro con ojos azules cristalinos bajo iluminación cinematográfica'],
  ['Dachshund branco de olhos azuis sob iluminação cinematográfica de estúdio','White blue-eyed dachshund under cinematic studio lighting','Dachshund blanco de ojos azules bajo iluminación cinematográfica de estudio'],
  ['Descubra a idade e o momento','Discover age and life moment','Descubre la edad y el momento'],
  ['Calcular idade & fase do meu cão','Check my dog’s age & stage','Calcular edad y etapa de mi perro'],
  ['Teste interativo gratuito','Free interactive check','Prueba interactiva gratis'],
  ['Calcular idade do cão','Check dog’s age','Calcular edad del perro'],
  ['Criar caricatura do meu pet','Create my pet caricature','Crear caricatura de mi mascota'],
  ['Ver 39 cores raras','See 39 rare coats','Ver 39 colores raros'],
  ['Explorar 39 pelagens','Explore 39 coats','Explorar 39 pelajes'],
  ['Ficha da pelagem rara em destaque','Featured rare coat card','Ficha del pelaje raro destacado'],
  ['EDIÇÃO RARÍSSIMA','ULTRA-RARE EDITION','EDICIÓN MUY RARA'],
  ['Branco · Olhos Azuis','White · Blue Eyes','Blanco · Ojos Azules'],
  ['Pelo curto branco puro de brilho acetinado com olhar azul cristalino — destaque editorial.','Satin-smooth pure white coat with luminous blue eyes—editorial spotlight.','Pelaje corto blanco puro satinado con mirada azul cristalina — destacado editorial.'],
  ['Ver 39 pelagens no ecrã','See 39 coats on screen','Ver 39 pelajes en pantalla'],
  ['TECKEL · DACHSHUND · SALSICHA','TECKEL · DACHSHUND · SAUSAGE DOG','TECKEL · DACHSHUND · PERRO SALCHICHA'],
  ['DESDE 1888 · EDIÇÃO ECRÃ INTERATIVO','SINCE 1888 · INTERACTIVE SCREEN EDITION','DESDE 1888 · EDICIÓN PANTALLA INTERACTIVA'],
  ['DESDE 1888','SINCE 1888','DESDE 1888'],
  ['ANTES DE TUDO,','FIRST AND FOREMOST,','ANTES QUE NADA,'],['UM GRANDE COMPANHEIRO','A GREAT COMPANION','UN GRAN COMPAÑERO'],
  ['UMA RAÇA, MUITAS HISTÓRIAS','ONE BREED, MANY STORIES','UNA RAZA, MUCHAS HISTORIAS'],['Corajoso por natureza.','Brave by nature.','Valiente por naturaleza.'],['Companheiro por escolha.','A companion by choice.','Compañero por elección.'],
  ['Com corpo comprido, patas curtinhas e curiosidade sem fim, o dachshund nasceu para explorar. Hoje, conquista corações com sua inteligência, lealdade e uma personalidade que nunca cabe no tamanho.','With a long body, short legs, and endless curiosity, the dachshund was born to explore. Today, this clever, loyal dog wins hearts with a personality that is anything but small.','Con cuerpo alargado, patas cortas y curiosidad sin fin, el dachshund nació para explorar. Hoy conquista corazones con su inteligencia, lealtad y una personalidad enorme.'],
  ['Uma história que vem de longe','A story with deep roots','Una historia de larga data'],['tamanhos reconhecidos','recognized sizes','tamaños reconocidos'],['tipos de pelagem','coat types','tipos de pelaje'],['retratos e cores raras','portraits & rare colors','retratos y colores raros'],['retratos, piebalds e cores','portraits, piebalds & colors','retratos, piebalds y colores'],
  ['UM MUNDO DE VARIEDADES','A WORLD OF VARIETY','UN MUNDO DE VARIEDADES'],['Qual é o seu','Which one is your','¿Cuál es tu'],['teckel?','dachshund?','teckel?'],
  ['ECRÃ DE VARIEDADES · PELAGENS & PORTES','VARIETIES SCREEN · COATS & SIZES','PANTALLA DE VARIEDADES · PELAJES Y TAMAÑOS'],
  ['VITRINE DE VARIEDADES · PELAGENS & PORTES','VARIETIES SHOWCASE · COATS & SIZES','VITRINA DE VARIEDADES · PELAJES Y TAMAÑOS'],
  ['TÃO DIFERENTES. TÃO DACHSHUND.','SO DIFFERENT. SO DACHSHUND.','TAN DIFERENTES. TAN DACHSHUND.'],['O GUIA','THE','LA GUÍA'],['DA RAÇA','BREED GUIDE','DE LA RAZA'],['3 PELAGENS · 3 TAMANHOS','3 COATS · 3 SIZES','3 PELAJES · 3 TAMAÑOS'],
  ['Uma família','One family','Una familia'],['de grandes','of big','de grandes'],['personalidades.','personalities.','personalidades.'],
  ['Do pelo sedoso ao ar desalinhado do wirehair, cada variedade tem seu charme — e seus próprios cuidados. Toque em uma pelagem abaixo para projetar no ecrã.','From silky long coats to the wiry, bearded look, each variety has its charm—and its own care needs. Tap a coat below to project it onto the screen.','Del pelo sedoso al aspecto áspero y barbudo, cada variedad tiene su encanto y cuidados propios. Toca un pelaje abajo para proyectarlo en pantalla.'],
  ['Explorar cores raras no ecrã','Explore rare colors on screen','Explorar colores raros en pantalla'],
  ['Tipos de pelagem','Coat types','Tipos de pelaje'],['Pelo curto','Smooth-haired','Pelo corto'],['Clássico e brilhante','Classic and glossy','Clásico y brillante'],['Pelo longo','Long-haired','Pelo largo'],['Elegante e sedoso','Elegant and silky','Elegante y sedoso'],['Pelo duro','Wire-haired','Pelo duro'],['Espirituoso e rústico','Lively and rugged','Vivaz y rústico'],['TAMBÉM EM TRÊS PORTES','ALSO IN THREE SIZES','TAMBIÉN EN TRES TAMAÑOS'],['Standard','Standard','Estándar'],['Miniatura','Miniature','Miniatura'],['Kaninchen','Rabbit','Kaninchen'],['A classificação de porte segue padrões cinológicos próprios; critérios podem variar entre entidades.','Size classes follow registry standards; criteria can differ between organizations.','Las categorías de tamaño siguen los estándares de cada entidad cinológica.'],
  ['UMA RAÇA COM RAÍZES','A BREED WITH ROOTS','UNA RAZA CON RAÍCES'],['Feito para a toca.','Built for the burrow.','Hecho para la madriguera.'],['Pronto para o sofá.','Ready for the sofa.','Listo para el sofá.'],['O nome vem do alemão Dachs (texugo) e Hund (cão). Criado para farejar e acompanhar caçadores, o dachshund acabou encontrando uma missão igualmente importante: ser o centro das atenções da família.','The name comes from the German words Dachs (badger) and Hund (dog). Bred to scent and work alongside hunters, dachshunds found another important role: becoming the center of family life.','El nombre procede de las palabras alemanas Dachs (tejón) y Hund (perro). La raza se desarrolló para rastrear y acompañar a cazadores, y con el tiempo encontró otra misión: ser el centro de la vida familiar.'],['Conheça sua história','Discover its history','Conoce su historia'],['CURIOSO DESDE SEMPRE','CURIOUS FROM THE START','CURIOSO DESDE SIEMPRE'],
  ['ROTINA DE BEM-ESTAR','A WELLNESS ROUTINE','RUTINA DE BIENESTAR'],['CARINHO TAMBÉM É CUIDADO','CARE IS LOVE TOO','EL CUIDADO TAMBIÉN ES AMOR'],['Cuidar bem começa','Good care begins','Cuidar bien empieza'],['por','with','por'],['conhecer.','understanding.','conocer.'],['Uma vida feliz para o dachshund passa por pequenos hábitos: movimento na medida, atenção ao peso, escovação adequada e um lar preparado para seu corpinho tão especial.','A happy life for a dachshund is built on everyday habits: appropriate activity, weight management, suitable grooming, and a home adapted to its body.','La vida feliz de un dachshund se construye con hábitos diarios: actividad adecuada, control del peso, cepillado y un hogar adaptado a su cuerpo.'],['Higiene e pelagem','Grooming and coat care','Higiene y pelaje'],['Alimentação equilibrada','Balanced nutrition','Alimentación equilibrada'],['Movimento com segurança','Safe activity','Movimiento seguro'],['Ver todos os cuidados','See all care guides','Ver todos los cuidados'],
  ['INFORMAÇÃO QUE FAZ BEM','INFORMATION THAT HELPS','INFORMACIÓN QUE AYUDA'],['Saúde em primeiro','Health comes','La salud va primero'],['lugar.','first.','.'],['Conhecer as particularidades da raça ajuda a conversar melhor com seu veterinário e a cuidar com mais tranquilidade.','Knowing breed-related health considerations can help you have informed conversations with your veterinarian.','Conocer las particularidades de la raza ayuda a conversar con el veterinario y cuidar con más tranquilidad.'],
  ['Ecrã de prevenção da coluna e longevidade','Spine prevention and longevity screen','Pantalla de prevención espinal y longevidad'],
  ['Painel de prevenção da coluna e longevidade','Spine prevention and longevity panel','Panel de prevención espinal y longevidad'],
  ['ECRÃ PREVENTIVO · MONITOR DA RAÇA','PREVENTIVE SCREEN · BREED MONITOR','PANTALLA PREVENTIVA · MONITOR DE LA RAZA'],
  ['PAINEL PREVENTIVO · MONITOR DA RAÇA','PREVENTIVE PANEL · BREED MONITOR','PANEL PREVENTIVO · MONITOR DE LA RAZA'],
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
  ['CARICATURA DO PET · GALERIA AO VIVO', 'PET CARICATURE · LIVE GALLERY', 'CARICATURA DE MASCOTA · GALERÍA EN VIVO'],
  ['Sua foto vira caricatura.', 'Your photo becomes a caricature.', 'Tu foto se vuelve caricatura.'],
  ['Ao vivo no ecrã.', 'Live on the screen.', 'En vivo en la pantalla.'],
  ['Transforme a foto do seu pet.', 'Turn your pet’s photo.', 'Transforma la foto de tu mascota.'],
  ['Em uma caricatura única.', 'Into a custom caricature.', 'En una caricatura única.'],
  ['Envie uma foto do seu dachshund (ou sua com ele), escolha um dos 4 acabamentos refinados com Gemini Nano Banana 3 e exiba no Ecrã Público com legenda opcional.', 'Upload a photo of your dachshund (or together with you), pick one of 4 refined Gemini Nano Banana 3 finishes, and display it on the Public Screen with an optional caption.', 'Sube una foto de tu dachshund (o contigo), elige uno de los 4 acabados refinados con Gemini Nano Banana 3 y exhíbela en la Pantalla Pública con leyenda opcional.'],
  ['Envie uma foto do seu dachshund (ou sua com ele), escolha um dos 4 estilos ilustrados na hora e exiba sua arte na Galeria de Clientes com legenda opcional.', 'Upload a photo of your dachshund (or together with you), pick one of 4 illustrated styles in real time, and display your art in the Customer Gallery with an optional caption.', 'Sube una foto de tu dachshund (o contigo), elige uno de los 4 estilos ilustrados al instante y muestra tu arte en la Galería de Clientes con leyenda opcional.'],
  ['Abrir Ateliê IA agora', 'Open AI Studio now', 'Abrir Estudio IA ahora'],
  ['Criar minha caricatura agora', 'Create my caricature now', 'Crear mi caricatura ahora'],
  ['Ver ecrã público', 'View public screen', 'Ver pantalla pública'],
  ['Ver galeria de clientes', 'View customer gallery', 'Ver galería de clientes'],
  ['Prévia do Ecrã Público ao Vivo', 'Live Public Screen preview', 'Vista previa de la Pantalla Pública en Vivo'],
  ['Prévia da Galeria de Caricaturas ao Vivo', 'Live Caricature Gallery preview', 'Vista previa de la Galería de Caricaturas en Vivo'],
  ['ECRÃ PÚBLICO · AO VIVO', 'PUBLIC SCREEN · LIVE', 'PANTALLA PÚBLICA · EN VIVO'],
  ['GALERIA DE CARICATURAS · AO VIVO', 'CARICATURE GALLERY · LIVE', 'GALERÍA DE CARICATURAS · EN VIVO'],
  ['Caricatura em destaque no ecrã público', 'Featured caricature on the public screen', 'Caricatura destacada en la pantalla pública'],
  ['Caricatura em destaque na galeria ao vivo', 'Featured caricature in the live gallery', 'Caricatura destacada en la galería en vivo'],
  ['Capa Urbana · Criada no Ateliê IA', 'Urban Cover · Created in the AI Studio', 'Portada Urbana · Creada en el Estudio IA']
];

const translationMap = index => new Map(phraseRows.map(row => [row[0], row[index]]));

/* 39 retratos de Dachshunds: Branco Olhos Azuis + 10 Piebalds + 29 Pelo Curto + Raras & Clássicas */
const galleryPhotos = [
  {
    id: '20', src: '/images/gallery/20.webp', fallback: '/images/hero-white-blue-eyes.webp',
    categories: ['rare', 'smooth', 'cream'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Branco Puro · Olhos Azuis', en: 'Pure White · Blue Eyes', es: 'Blanco Puro · Ojos Azules' },
    note: {
      pt: 'Destaque raríssimo em pelo curto branco acetinado com olhos azuis cristalinos — avaliação genética ética é fundamental.',
      en: 'Ultra-rare satin-smooth pure white coat paired with luminous crystal-blue eyes—ethical genetic screening is essential.',
      es: 'Destacado muy raro de pelo corto blanco satinado con ojos azules cristalinos; exige selección genética responsable.'
    }
  },
  {
    id: '21', src: '/images/gallery/21.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Preto e Canela', en: 'Black & Tan Piebald', es: 'Piebald Negro y Fuego' },
    note: {
      pt: 'Base branco-marfim limpa contrastada por placas nítidas em preto brilhante e marcações canela acima dos olhos.',
      en: 'Crisp ivory-white coat balanced with glossy black patches and expressive warm tan eyebrow points.',
      es: 'Base blanco marfil limpia contrastada por parches nítidos negro brillante y puntos fuego en el rostro.'
    }
  },
  {
    id: '22', src: '/images/gallery/22.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Chocolate e Canela', en: 'Chocolate & Tan Piebald', es: 'Piebald Chocolate y Fuego' },
    note: {
      pt: 'Malhado elegante unindo branco puro, placas chocolate profundo e delicado sombreado caramelo.',
      en: 'Artistic piebald pairing pure white with rich espresso-chocolate patches and warm caramel accents.',
      es: 'Elegante patrón pío que combina blanco puro, parches chocolate intenso y matices caramelo.'
    }
  },
  {
    id: '23', src: '/images/gallery/23.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'pattern', 'red'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Vermelho com Ticking', en: 'Red Piebald with Ticking', es: 'Piebald Rojo con Ticking' },
    note: {
      pt: 'Pelagem branca salpicada por sardas delicadas (ticking) nas patas e placas ruivas vibrantes no dorso.',
      en: 'White coat speckled with fine red ticking across the legs and vibrant chestnut-red saddle patches.',
      es: 'Manto blanco salpicado de motas delicadas (ticking) en las patas y parches rojizos vibrantes.'
    }
  },
  {
    id: '24', src: '/images/gallery/24.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'dilute', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Isabella e Canela', en: 'Isabella & Tan Piebald', es: 'Piebald Isabella y Fuego' },
    note: {
      pt: 'Fusão raríssima do padrão piebald branco com manchas cinza-avelã diluído (Isabella) e olhos claros.',
      en: 'Exceptionally rare fusion of white piebald spotting with diluted silver-fawn Isabella patches.',
      es: 'Fusión muy rara del patrón piebald blanco con parches Isabella avellana diluido.'
    }
  },
  {
    id: '25', src: '/images/gallery/25.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'dilute', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Azul e Canela', en: 'Blue & Tan Piebald', es: 'Piebald Azul y Fuego' },
    note: {
      pt: 'Placas azul-aço acetinadas sobre branco luminoso com pequenos toques cobre-canela nas bochechas.',
      en: 'Sleek steel-blue patches over luminous white with crisp copper-tan cheek markings.',
      es: 'Parches azul acero satinados sobre blanco luminoso con delicados toques cobrizos.'
    }
  },
  {
    id: '26', src: '/images/gallery/26.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'cream', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Creme Champanhe', en: 'Cream & White Piebald', es: 'Piebald Crema Champán' },
    note: {
      pt: 'Suavidade absoluta em branco neve e placas creme-douradas com nariz escuro bem desenhado.',
      en: 'Soft snow-white coat decorated with warm champagne-cream patches and crisp dark pigment.',
      es: 'Suavidad en blanco nieve y parches crema champán con trufa oscura bien definida.'
    }
  },
  {
    id: '27', src: '/images/gallery/27.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'dapple', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Dapple Prateado', en: 'Silver Dapple Piebald', es: 'Piebald Dapple Plateado' },
    note: {
      pt: 'Placas marmorizadas em preto e prata sobre base branca — exige testes genéticos responsáveis no plantel.',
      en: 'Black-and-silver marbled merle patches over crisp white—requires responsible genetic screening.',
      es: 'Parches marmolados en negro y plata sobre base blanca; requiere pruebas genéticas responsables.'
    }
  },
  {
    id: '28', src: '/images/gallery/28.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'dapple', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Dapple Chocolate', en: 'Chocolate Dapple Piebald', es: 'Piebald Dapple Chocolate' },
    note: {
      pt: 'Combinação artística de branco puro com áreas marmorizadas chocolate, caramelo e café com leite.',
      en: 'Artistic blend of crisp white with chocolate, caramel, and latte marbled patches.',
      es: 'Combinación artística de blanco puro con áreas marmoladas chocolate y caramelo.'
    }
  },
  {
    id: '29', src: '/images/gallery/29.webp', fallback: '/images/gallery/14.webp',
    categories: ['rare', 'piebald', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Tigrado (Brindle)', en: 'Brindle Piebald', es: 'Piebald Atigrado (Brindle)' },
    note: {
      pt: 'Manchas tigradas em listras bronze e ébano desenhadas sobre a pelagem curta branca brilhante.',
      en: 'Tiger-striped bronze and ebony brindle patches placed cleanly over a glossy white smooth coat.',
      es: 'Manchas atigradas en bronce y ébano trazadas sobre un brillante pelo corto blanco.'
    }
  },
  {
    id: '30', src: '/images/gallery/30.webp', fallback: '/images/gallery/01.webp',
    categories: ['smooth', 'red', 'solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Vermelho Mogno Profundo', en: 'Deep Mahogany Red', es: 'Rojo Caoba Profundo' },
    note: {
      pt: 'Pelo curto espelhado em tom mogno intenso quase acobreado, um dos tons mais nobres da variedade smooth.',
      en: 'Mirror-gloss smooth coat in deep burnished mahogany red—one of the most prized classic shades.',
      es: 'Pelo corto con brillo espejo en rojo caoba intenso, uno de los tonos más admirados.'
    }
  },
  {
    id: '31', src: '/images/gallery/31.webp', fallback: '/images/gallery/01.webp',
    categories: ['smooth', 'red', 'pattern'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Vermelho Sombreado (Shaded Red)', en: 'Shaded Red Smooth', es: 'Rojo Sombreado (Pelo Corto)' },
    note: {
      pt: 'Fundo vermelho dourado sombreado por fino véu escuro ao longo da linha dorsal e das orelhas.',
      en: 'Warm golden-red base lightly shaded with dark-tipped guard hairs along the back and ears.',
      es: 'Base rojo dorado suavemente sombreada con puntas oscuras a lo largo del dorso y orejas.'
    }
  },
  {
    id: '32', src: '/images/gallery/32.webp', fallback: '/images/gallery/04.webp',
    categories: ['rare', 'smooth', 'cream', 'solid'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Creme Claro de Pelo Curto', en: 'Clear Cream Smooth', es: 'Crema Claro de Pelo Corto' },
    note: {
      pt: 'Pelagem curta aveludada em creme marfim uniforme com contraste marcante de olhos escuros.',
      en: 'Velvety smooth ivory-cream coat framed by expressive dark eyes and crisp black nose leather.',
      es: 'Pelaje corto aterciopelado en crema marfil uniforme con expresivos ojos oscuros.'
    }
  },
  {
    id: '33', src: '/images/gallery/33.webp', fallback: '/images/gallery/05.webp',
    categories: ['rare', 'smooth', 'cream'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Preto e Creme (Pelo Curto)', en: 'Black & Cream Smooth', es: 'Negro y Crema (Pelo Corto)' },
    note: {
      pt: 'Preto ônix lustroso contrastado por sobrancelhas, peito e patas em creme champanhe claríssimo.',
      en: 'Lustrous jet-black smooth coat accented with pale champagne-cream points on face and paws.',
      es: 'Negro ónix brillante contrastado con puntos crema champán muy claro en rostro y patas.'
    }
  },
  {
    id: '34', src: '/images/gallery/34.webp', fallback: '/images/gallery/03.webp',
    categories: ['rare', 'smooth', 'cream'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Chocolate e Creme (Pelo Curto)', en: 'Chocolate & Cream Smooth', es: 'Chocolate y Crema (Pelo Corto)' },
    note: {
      pt: 'Harmonia quente entre marrom cacau acetinado e pontos creme suaves no focinho e no peito.',
      en: 'Warm harmony between satin cocoa-brown fur and pale cream markings across muzzle and chest.',
      es: 'Armonía cálida entre marrón cacao satinado y marcas crema suaves en hocico y pecho.'
    }
  },
  {
    id: '35', src: '/images/gallery/35.webp', fallback: '/images/gallery/06.webp',
    categories: ['rare', 'smooth', 'dapple'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple Prateado (Pelo Curto)', en: 'Silver Dapple Smooth', es: 'Dapple Plateado (Pelo Corto)' },
    note: {
      pt: 'Marmorização nítida em preto e prata metálico realçada pelo brilho espelhado do pelo curto.',
      en: 'Crisp black-and-silver marbling amplified by the sleek sheen of a smooth coat.',
      es: 'Marmolado nítido en negro y plata metálico realzado por el brillo del pelo corto.'
    }
  },
  {
    id: '36', src: '/images/gallery/36.webp', fallback: '/images/gallery/03.webp',
    categories: ['rare', 'smooth', 'dapple'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple Chocolate (Pelo Curto)', en: 'Chocolate Dapple Smooth', es: 'Dapple Chocolate (Pelo Corto)' },
    note: {
      pt: 'Padrão merle em chocolate amargo, caramelo e creme com brilho escultórico no pelo curto.',
      en: 'Espresso, caramel, and cream merle dappling sculpted cleanly across a short glossy coat.',
      es: 'Patrón merle en chocolate amargo, caramelo y crema con acabado brillante de pelo corto.'
    }
  },
  {
    id: '37', src: '/images/gallery/37.webp', fallback: '/images/gallery/10.webp',
    categories: ['rare', 'smooth', 'dilute', 'dapple'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple Isabella (Pelo Curto)', en: 'Isabella Dapple Smooth', es: 'Dapple Isabella (Pelo Corto)' },
    note: {
      pt: 'Diluição Isabella em lilás-avelã salpicada por nuvens pérola-prateadas sobre pelagem curta.',
      en: 'Lilac-fawn Isabella dilution swirled with pearl-silver merle clouds on a smooth coat.',
      es: 'Dilución Isabella avellana-lila salpicada por nubes plata perla en pelaje corto.'
    }
  },
  {
    id: '38', src: '/images/gallery/38.webp', fallback: '/images/gallery/08.webp',
    categories: ['rare', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Tigrado Chocolate (Pelo Curto)', en: 'Chocolate Brindle Smooth', es: 'Atigrado Chocolate (Pelo Corto)' },
    note: {
      pt: 'Listras verticais finas em cacau escuro sobre fundo canela-dourado no acabamento liso.',
      en: 'Fine vertical dark-cocoa tiger stripes brushed across a warm golden-tan smooth base.',
      es: 'Rayas verticales finas en cacao oscuro sobre base canela dorada en pelo corto.'
    }
  },
  {
    id: '39', src: '/images/gallery/39.webp', fallback: '/images/gallery/07.webp',
    categories: ['rare', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Javali de Pelo Curto (Wild Boar)', en: 'Smooth Wild Boar', es: 'Jabalí de Pelo Corto' },
    note: {
      pt: 'Raridade marcante: padrão agouti mesclado em dourado, terra e preto — clássico do duro, surpreendente no curto.',
      en: 'Distinctive rarity: banded agouti wild-boar coloration presented on a sleek smooth coat.',
      es: 'Rareza llamativa: coloración jabalí agutí tradicional presentada en pelo corto brillante.'
    }
  },
  {
    id: '10', src: '/images/gallery/10.webp', fallback: '/images/gallery/03.webp',
    categories: ['rare', 'dilute', 'smooth'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Isabella e Canela', en: 'Isabella & Tan', es: 'Isabella y Fuego' },
    note: {
      pt: 'Diluição genética rara do marrom chocolate com brilho prata-avelã e marcações creme-canela.',
      en: 'Rare genetic dilution of chocolate brown with a luminous silver-fawn sheen and warm tan points.',
      es: 'Dilución genética poco común del marrón chocolate con brillo plata-avellana y marcas fuego.'
    }
  },
  {
    id: '11', src: '/images/gallery/11.webp', fallback: '/images/gallery/02.webp',
    categories: ['rare', 'dilute', 'smooth'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Azul e Canela', en: 'Blue & Tan', es: 'Azul y Fuego' },
    note: {
      pt: 'Diluição rara do pigmento preto em tom cinza-aço aveludado com sobrancelhas mogno-canela.',
      en: 'Rare dilution of black pigment into sleek steel-blue grey with crisp mahogany-tan points.',
      es: 'Dilución rara del pigmento negro en gris acero aterciopelado con marcas fuego definidas.'
    }
  },
  {
    id: '12', src: '/images/gallery/12.webp', fallback: '/images/gallery/06.webp',
    categories: ['rare', 'dapple'], rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Dapple Prateado (Pelo Longo)', en: 'Silver Dapple Longhair', es: 'Dapple Plateado (Pelo Largo)' },
    note: {
      pt: 'Padrão merle marmorizado em preto profundo e prata luminoso sobre pelagem longa com franjas.',
      en: 'Dramatic black-and-silver marbled merle pattern across a flowing silky long coat.',
      es: 'Patrón merle marmolado en negro intenso y plata luminoso sobre pelaje largo sedoso.'
    }
  },
  {
    id: '13', src: '/images/gallery/13.webp', fallback: '/images/gallery/03.webp',
    categories: ['rare', 'dapple'], rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Dapple Chocolate (Pelo Longo)', en: 'Chocolate Dapple Longhair', es: 'Dapple Chocolate (Pelo Largo)' },
    note: {
      pt: 'Base chocolate expresso entrelaçada por manchas suaves em caramelo e creme com olhos âmbar.',
      en: 'Rich espresso-brown silk swirled with warm caramel and cream merle dappling and amber eyes.',
      es: 'Base chocolate intenso entretejida con manchas suaves en caramelo y crema con ojos ámbar.'
    }
  },
  {
    id: '14', src: '/images/gallery/14.webp', fallback: '/images/gallery/01.webp',
    categories: ['rare', 'piebald', 'smooth', 'pattern'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Piebald Branco e Vermelho', en: 'Red & White Piebald', es: 'Piebald Blanco y Rojo' },
    note: {
      pt: 'Padrão malhado artístico combinando branco marfim nítido com placas simétricas castanho-avermelhadas.',
      en: 'Striking piebald pattern combining crisp ivory-white with symmetrical chestnut-red patches.',
      es: 'Llamativo patrón pío que combina blanco marfil nítido con parches simétricos castaño-rojizos.'
    }
  },
  {
    id: '15', src: '/images/gallery/15.webp', fallback: '/images/gallery/04.webp',
    categories: ['rare', 'cream'], rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Creme Inglês Sombreado', en: 'Shaded English Cream', es: 'Crema Inglés Sombreado' },
    note: {
      pt: 'Linhagem creme champanhe sedosa com delicadas pontas escuras nas orelhas longas e na cauda.',
      en: 'Luminous champagne-platinum long coat finished with delicate charcoal tipping on ears and tail.',
      es: 'Pelaje largo champán sedoso con delicadas puntas oscuras en orejas largas y cola.'
    }
  },
  {
    id: '16', src: '/images/gallery/16.webp', fallback: '/images/gallery/01.webp',
    categories: ['rare', 'pattern'], rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Zibelina (Sable)', en: 'Long-Haired Sable', es: 'Cibelina (Sable)' },
    note: {
      pt: 'Pelagem dourado-avermelhada velada por um manto dramático de fios com pontas pretas.',
      en: 'Glowing golden-red silky coat veiled by a dramatic black-tipped overlay along back and ears.',
      es: 'Manto dorado-rojizo sedoso velado por una capa dramática de pelos con puntas negras.'
    }
  },
  {
    id: '17', src: '/images/gallery/17.webp', fallback: '/images/gallery/02.webp',
    categories: ['rare', 'dilute', 'dapple', 'smooth'], rare: true,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Dapple Azul e Canela', en: 'Blue & Tan Dapple', es: 'Dapple Azul y Fuego' },
    note: {
      pt: 'Combinação raríssima de azul-aço diluído com marmorizado gelo-prata e pontos cobre.',
      en: 'Extraordinarily rare combination of diluted steel-blue with silver-ice merle and copper points.',
      es: 'Combinación muy rara de azul acero diluido con marmolado plata hielo y puntos cobrizos.'
    }
  },
  {
    id: '18', src: '/images/gallery/18.webp', fallback: '/images/gallery/07.webp',
    categories: ['rare', 'wire', 'pattern'], rare: true,
    coat: { pt: 'Pelo duro', en: 'Wire-haired', es: 'Pelo duro' },
    title: { pt: 'Tigrado Chocolate (Pelo Duro)', en: 'Chocolate Brindle Wirehair', es: 'Atigrado Chocolate (Pelo Duro)' },
    note: {
      pt: 'Teckel de pelo duro com barba expressiva e listras tigradas em bronze sobre base cacau.',
      en: 'Bearded wire-haired teckel featuring warm bronze tiger brindle striping over rich cocoa.',
      es: 'Teckel de pelo duro con barba expresiva y rayas atigradas bronce sobre base cacao.'
    }
  },
  {
    id: '19', src: '/images/gallery/19.webp', fallback: '/images/gallery/04.webp',
    categories: ['rare', 'cream'], rare: true,
    coat: { pt: 'Pelo longo', en: 'Long-haired', es: 'Pelo largo' },
    title: { pt: 'Creme Platina Miniatura', en: 'Platinum English Cream', es: 'Crema Platino Miniatura' },
    note: {
      pt: 'Creme claro marfim-dourado quase luminescente com olhos escuros bem delineados e nariz preto.',
      en: 'Luminescent pale ivory-gold clear cream coat framed by dark eyes and a jet-black nose.',
      es: 'Pelaje crema claro marfil-dorado casi luminiscente con ojos oscuros y trufa negra.'
    }
  },
  {
    id: '01', src: '/images/gallery/01.webp', fallback: '/images/gallery/01.webp', categories: ['smooth', 'red', 'solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Vermelho sólido', en: 'Red solid', es: 'Rojo sólido' },
    note: { pt: 'O clássico mais icônico da raça, variando do dourado quente ao mogno profundo.', en: 'The breed’s iconic classic coat, ranging from warm honey gold to deep mahogany.', es: 'El clásico más icónico de la raza, desde el dorado cálido hasta el caoba profundo.' }
  },
  {
    id: '02', src: '/images/gallery/02.webp', fallback: '/images/gallery/02.webp', categories: ['smooth', 'solid'], rare: false,
    coat: { pt: 'Pelo curto', en: 'Smooth-haired', es: 'Pelo corto' },
    title: { pt: 'Preto e canela', en: 'Black & Tan', es: 'Negro y fuego' },
    note: { pt: 'Preto brilhante com marcações castanhas precisas sobre os olhos, focinho, peito e patas.', en: 'Glossy jet-black coat with crisp tan points over eyes, muzzle, chest, and paws.', es: 'Negro brillante con marcas fuego nítidas sobre ojos, hocico, pecho y patas.' }
  },
  {
    id: '03', src: '/images/gallery/03.webp', fallback: '/images/gallery/03.webp', categories: ['smooth', 'solid'], rare: false,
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
    id: '06', src: '/images/gallery/06.webp', fallback: '/images/gallery/06.webp', categories: ['smooth', 'dapple'], rare: false,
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
    id: '08', src: '/images/gallery/08.webp', fallback: '/images/gallery/08.webp', categories: ['smooth', 'pattern'], rare: false,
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
    img: '/images/gallery/20.webp',
    fallback: '/images/varieties.jpg',
    tag: { pt: 'PELO CURTO · CLÁSSICO, PIEBALD & BRANCO OLHOS AZUIS', en: 'SMOOTH-HAIRED · CLASSIC, PIEBALD & BLUE-EYED WHITE', es: 'PELO CORTO · CLÁSICO, PIEBALD Y BLANCO OJOS AZULES' },
    caption: { pt: 'PELO CURTO · SILHUETA ESCULTURAL E BRILHO ACETINADO', en: 'SMOOTH COAT · SCULPTURAL SILHOUETTE & SATIN SHINE', es: 'PELO CORTO · SILUETA ESCULTURAL Y BRILLO SATINADO' },
    title: { pt: 'Pelo curto:<br />elegância em<br /><em>cada curva.</em>', en: 'Smooth coat:<br />sleek lines in<br /><em>every stride.</em>', es: 'Pelo corto:<br />elegancia en<br /><em>cada línea.</em>' },
    desc: { pt: 'A variedade original da raça: pelos curtos, densos e lustrosos que exigem escovação semanal simples e exibem desde cores clássicas até Piebalds, Isabella, Azul e Branco de Olhos Azuis.', en: 'The breed’s original variety: dense, glossy short fur that needs light weekly brushing and spotlights classic shades, Piebalds, Isabella, Blue, and rare Blue-Eyed White.', es: 'La variedad original: pelo corto, denso y brillante que requiere cepillado semanal sencillo y resalta tonos clásicos, Piebalds, diluciones raras y blanco de ojos azules.' }
  },
  long: {
    img: '/images/gallery/15.webp',
    fallback: '/images/gallery/04.webp',
    tag: { pt: 'PELO LONGO · SEDOSO & ARISTOCRÁTICO', en: 'LONG-HAIRED · SILKY & ARISTOCRATIC', es: 'PELO LARGO · SEDOSO Y ARISTOCRÁTICO' },
    caption: { pt: 'PELO LONGO · FRANJAS SEDOSAS NAS ORELHAS E CAUDA', en: 'LONG COAT · SILKY FEATHERING ON EARS & TAIL', es: 'PELO LARGO · FLECOS SEDOSOS EN OREJAS Y COLA' },
    title: { pt: 'Pelo longo:<br />movimento leve<br /><em>como seda.</em>', en: 'Long coat:<br />flowing silk<br /><em>in motion.</em>', es: 'Pelo largo:<br />movimiento suave<br /><em>como seda.</em>' },
    desc: { pt: 'Fios macios e ligeiramente ondulados com franjas elegantes nas orelhas, peito e cauda. Pede escovação 2 a 3 vezes por semana para evitar nós atrás das orelhas.', en: 'Soft, gently waved strands with feathered ears, chest, and tail. Benefits from brushing 2–3 times weekly to keep behind the ears tangle-free.', es: 'Hebras suaves con flecos elegantes en orejas, pecho y cola. Conviene cepillar 2 a 3 veces por semana para evitar nudos detrás de las orejas.' }
  },
  wire: {
    img: '/images/gallery/18.webp',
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
    rareTitle:'Azul, isabella e branco: genética responsável', rareText:'“Azul” costuma designar a diluição do pigmento preto; “isabella” é um termo usado para tons diluídos de marrom em algumas raças e registros. A diluição pode estar associada à alopecia por diluição de cor em alguns cães. Pelagens brancas extensas ou com olhos claros também pedem exames auditivos e oftalmológicos e seleção genética transparente. Nunca escolha um cão apenas pela raridade da cor.',
    dappleTitle:'Dapple/merle e criação responsável', dappleText:'Dapple é um padrão de manchas de pigmento diluído. Cruzar dois cães portadores de merle pode produzir filhotes com duas cópias, associados a maior risco de alterações auditivas, oculares e outras. Não se deve planejar acasalamento dapple × dapple; testes genéticos podem ajudar na avaliação reprodutiva.',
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
    galleryEyebrow:'ECRÃ VITRINE · 39 RETRATOS · COLEÇÃO PIEBALD & PELO CURTO',
    galleryTitle:'39 pelagens no ecrã — Piebalds, pelo curto e cores raras',
    galleryIntro:'Explore 39 retratos curados, incluindo Branco de Olhos Azuis, 10 variações Piebald e ampla diversidade de cores no pelo curto. Toque em qualquer foto para projetar no ecrã ou abrir em tela cheia.',
    screenBrand:'ECRÃ DE PELAGENS RARAS · AO VIVO',
    rareBadge:'PELAGEM RARA',
    classicBadge:'PELAGEM CLÁSSICA',
    zoomLabel:'Ampliar ↗',
    interestLabel:'Tenho interesse nesta pelagem →',
    filters:{all:'Todas (39)',rare:'Raras (28)',piebald:'Piebald (10)',smooth:'Pelo curto (29)',dapple:'Dapple',dilute:'Diluições',cream:'Creme',wire:'Pelo duro'},
    referencesTitle:'Fontes veterinárias e cinológicas', referencesText:'Referências usadas para elaborar os guias. Consulte as publicações originais e converse com um veterinário sobre decisões para seu cão.',
    sourceNames:{fci:'FCI — descrição da raça',standard:'FCI — padrão oficial da raça',ivdd:'Cornell — doença do disco intervertebral',estrus:'Cornell — ciclo estral canino',avma:'AVMA — esterilização de cães e gatos',neuterStudy:'Estudo observacional sobre castração e hérnia de disco em dachshunds',colors:'UC Davis VGL — genética de cores do dachshund',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — diluição de cor',aahaLife:'AAHA — fases da vida canina',avmaSocialization:'AVMA — socialização de cães e gatos',ucDavisSocialization:'UC Davis — socialização de filhotes',food:'WSAVA — seleção de alimentos para pets',nutrition:'WSAVA — diretrizes globais de nutrição'},
    actionTitle:'Sinais que pedem ação', preventionTitle:'Redução de risco no dia a dia', foodChecks:'O que conferir', foodFollow:'Porção e acompanhamento', galleryFilter:'Filtrar fotos'
  },
  en: {
    eyebrow:'HEALTH AND WELLNESS GUIDES', title:'Practical information. Responsible care.',
    intro:'Educational content based on veterinary and kennel-club references. Use it to prepare for a conversation with your veterinarian, not to diagnose or treat your dog at home.',
    colorsTitle:'Coat colors and patterns: what they are—and are not', colorsIntro:'Color describes a coat, not a dog’s quality, health, or temperament. Official recognition depends on the kennel organization and coat variety. The FCI standard lists red, black or brown with tan markings, dapple/merle, brindle, and, in wire-haired dachshunds, patterns such as wild boar.',
    commonTitle:'Common colors and patterns', commonText:'Red ranges from light to dark; black and tan and chocolate and tan have distinct markings; wild boar is more common in wire-haired coats. Cream, shaded cream, harlequin, piebald, and dilution terms appear in some lines or registries, but recognition differs. Check the local standard before relying on a breeder’s label.',
    rareTitle:'Blue, isabella, and white: responsible genetics', rareText:'“Blue” usually refers to diluted black pigment and “isabella” to diluted brown shades. Dilution can be associated with color dilution alopecia in some dogs. Extensive white coats or blue eyes also warrant hearing/eye screening and transparent genetic testing. Never choose a dog solely for coat rarity.',
    dappleTitle:'Dapple/merle and responsible breeding', dappleText:'Dapple is a pattern of diluted-pigment patches. Mating two merle dogs can produce puppies with two copies, associated with increased risk of hearing, eye, and other abnormalities. Do not plan dapple-to-dapple matings; genetic testing can support breeding decisions.',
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
    galleryEyebrow:'SHOWCASE SCREEN · 39 PORTRAITS · PIEBALD & SMOOTH COLLECTION',
    galleryTitle:'39 coats on screen — Piebalds, smooth variety & rare colors',
    galleryIntro:'Explore 39 curated portraits including Blue-Eyed White, 10 Piebald models, and wide smooth-coat variety. Tap any portrait to project it on screen or open full-screen view.',
    screenBrand:'RARE COATS SCREEN · LIVE',
    rareBadge:'RARE COAT',
    classicBadge:'CLASSIC COAT',
    zoomLabel:'Expand ↗',
    interestLabel:'Inquire about this coat →',
    filters:{all:'All (39)',rare:'Rare (28)',piebald:'Piebald (10)',smooth:'Smooth (29)',dapple:'Dapple',dilute:'Dilute',cream:'Cream',wire:'Wire-haired'},
    referencesTitle:'Veterinary and kennel-club sources', referencesText:'Sources used to prepare these guides. Read the original publications and discuss decisions for your dog with a veterinarian.',
    sourceNames:{fci:'FCI — breed description',standard:'FCI — official breed standard',ivdd:'Cornell — intervertebral disc disease',estrus:'Cornell — canine estrous cycle',avma:'AVMA — spaying and neutering',neuterStudy:'Observational study of neutering and disc herniation in dachshunds',colors:'UC Davis VGL — dachshund coat genetics',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — coat dilution',aahaLife:'AAHA — canine life stages',avmaSocialization:'AVMA — socialization of dogs and cats',ucDavisSocialization:'UC Davis — puppy socialization',food:'WSAVA — selecting pet foods',nutrition:'WSAVA — global nutrition guidelines'},
    actionTitle:'Signs that need prompt action', preventionTitle:'Everyday risk reduction', foodChecks:'What to check', foodFollow:'Portions and follow-up', galleryFilter:'Filter photos'
  },
  es: {
    eyebrow:'GUÍAS DE SALUD Y BIENESTAR', title:'Información práctica, cuidado responsable.',
    intro:'Contenido educativo basado en referencias veterinarias y cinológicas. Úsalo para preparar una conversación con tu veterinario, no para diagnosticar ni tratar a tu perro en casa.',
    colorsTitle:'Colores y patrones: qué son y qué no significan', colorsIntro:'El color describe el pelaje, no la calidad, salud ni temperamento del perro. El reconocimiento oficial depende de la entidad cinológica y del tipo de pelo. La FCI enumera rojo, negro o marrón con marcas fuego, dapple/merle, atigrado y, en pelo duro, patrones como jabalí.',
    commonTitle:'Colores y patrones comunes', commonText:'El rojo va de tonos claros a oscuros; negro y fuego y chocolate y fuego tienen marcas definidas; el color jabalí es más común en el pelo duro. Crema, crema sombreado, arlequín, piebald y términos de dilución aparecen en algunas líneas o registros, pero su reconocimiento varía. Consulta el estándar local antes de confiar en la etiqueta de un criador.',
    rareTitle:'Azul, isabella y blanco: genética responsable', rareText:'“Azul” suele describir la dilución del pigmento negro e “isabella” tonos marrones diluidos. La dilución puede asociarse con alopecia por dilución del color en algunos perros. Pelajes blancos extensos o de ojos azules también requieren exámenes auditivos y oftalmológicos responsables.',
    dappleTitle:'Dapple/merle y cría responsable', dappleText:'Dapple es un patrón de manchas con pigmento diluido. El cruce de dos perros merle puede producir cachorros con dos copias, asociadas a mayor riesgo de alteraciones auditivas, oculares y otras. No planifiques cruces dapple × dapple; las pruebas genéticas apoyan la evaluación reproductiva.',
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
    galleryEyebrow:'PANTALLA VITRINA · 39 RETRATOS · COLECCIÓN PIEBALD Y PELO CORTO',
    galleryTitle:'39 pelajes en pantalla — Piebalds, pelo corto y colores raros',
    galleryIntro:'Explora 39 retratos curados, incluido Blanco de Ojos Azules, 10 modelos Piebald y gran variedad de pelo corto. Toca cualquier retrato para proyectarlo o ampliarlo a pantalla completa.',
    screenBrand:'PANTALLA DE PELAJES RAROS · EN VIVO',
    rareBadge:'PELAJE RARO',
    classicBadge:'PELAJE CLÁSICO',
    zoomLabel:'Ampliar ↗',
    interestLabel:'Consultar este pelaje →',
    filters:{all:'Todos (39)',rare:'Raros (28)',piebald:'Piebald (10)',smooth:'Pelo corto (29)',dapple:'Dapple',dilute:'Diluidos',cream:'Crema',wire:'Pelo duro'},
    referencesTitle:'Fuentes veterinarias y cinológicas', referencesText:'Fuentes utilizadas para preparar estas guías. Consulta las publicaciones originales y habla con un veterinario sobre las decisiones para tu perro.',
    sourceNames:{fci:'FCI — descripción de la raza',standard:'FCI — estándar oficial',ivdd:'Cornell — enfermedad del disco intervertebral',estrus:'Cornell — ciclo estral canino',avma:'AVMA — esterilización',neuterStudy:'Estudio observacional sobre castración y hernia discal en dachshunds',colors:'UC Davis VGL — genética del color',merle:'UC Davis VGL — merle/dapple',dilute:'UC Davis VGL — dilución del color',aahaLife:'AAHA — etapas de vida canina',avmaSocialization:'AVMA — socialización de perros y gatos',ucDavisSocialization:'UC Davis — socialización de cachorros',food:'WSAVA — selección de alimentos',nutrition:'WSAVA — guías globales de nutrición'},
    actionTitle:'Señales que requieren atención', preventionTitle:'Cómo reducir riesgos a diario', foodChecks:'Qué conviene revisar', foodFollow:'Porciones y seguimiento', galleryFilter:'Filtrar fotos'
  }
};

/* Aba Exclusiva Royal Canin — Nutrição Preparada + Redirecionamento + Cupom de Desconto */
const royalNutritionCopy = {
  pt: {
    eyebrow: 'ABA EXCLUSIVA · ROYAL CANIN DACHSHUND',
    badge: 'NUTRIÇÃO PREPARADA · PARCEIRO INDICADO',
    title: 'Nutrição preparada para a coluna e o metabolismo do Dachshund.',
    lead: 'Escolha a linha Royal Canin adequada à fase do seu cão, insira seu cupom de desconto abaixo e siga direto para a página oficial com o benefício pronto para uso.',
    tabs: {
      puppy: {
        label: 'Filhote · até 10m',
        title: 'Royal Canin Dachshund Puppy',
        desc: 'Formulada para os primeiros 10 meses de crescimento rápido: aporte equilibrado de cálcio e fósforo para ossos curtos e coluna, além de suporte às defesas naturais.',
        highlights: ['Suporte ósseo & articular', 'Croquete adaptado ao filhote', 'Digestão saudável e fezes firmes'],
        cta: 'Ir para Royal Canin Filhote'
      },
      adult: {
        label: 'Adulto · 10m+',
        title: 'Royal Canin Dachshund Adult',
        desc: 'Desenvolvida para proteger articulações e manter o peso magro ideal da raça, ajudando a reduzir a sobrecarga na coluna com croquete desenhado para a mandíbula longa.',
        highlights: ['Proteção de ossos e coluna', 'Controle do peso ideal', 'Redução de tártaro e odor fecal'],
        cta: 'Ir para Royal Canin Adulto'
      },
      wet: {
        label: 'Patê Úmido',
        title: 'Royal Canin Dachshund Wet (Patê)',
        desc: 'Textura macia e altamente palatável para combinar com a ração seca (mix feeding), auxiliando na hidratação diária e na manutenção do tônus muscular.',
        highlights: ['Alta palatabilidade', 'Hidratação complementar', 'Ideal para mix feeding controlado'],
        cta: 'Ir para Royal Canin Úmido'
      }
    },
    couponTitle: 'Espaço para cupom de desconto',
    couponLabel: 'Digite ou aplique seu cupom de desconto',
    couponPlaceholder: 'Ex.: FILHOTESDOVALE',
    applyBtn: 'Aplicar cupom',
    usePartnerBtn: `Usar cupom ${NUTRITION_PARTNER.suggestedCoupon}`,
    copyBtn: 'Copiar código',
    redirectWithCoupon: code => `Ir para a loja com cupom ${code}`,
    statusApplied: code => `Cupom “${code}” aplicado ao redirecionamento. Cole no carrinho caso a loja solicite confirmação.`,
    statusCopied: code => `Cupom “${code}” copiado! Pronto para colar no checkout.`,
    statusEmpty: 'Digite um código de cupom ou toque no cupom sugerido do canil.',
    disclaimer: 'Redirecionamento externo seguro. Consulte sempre o médico-veterinário para ajustar a porção diária ideal ao porte do seu Dachshund.'
  },
  en: {
    eyebrow: 'EXCLUSIVE TAB · ROYAL CANIN DACHSHUND',
    badge: 'TAILORED NUTRITION · PARTNER SELECTION',
    title: 'Tailored nutrition for Dachshund spine and weight care.',
    lead: 'Choose the Royal Canin Dachshund formula for your dog’s stage, enter your discount coupon below, and head straight to the official store page.',
    tabs: {
      puppy: {
        label: 'Puppy · up to 10m',
        title: 'Royal Canin Dachshund Puppy',
        desc: 'Crafted for the first 10 months of rapid growth with balanced calcium and phosphorus for short limbs, spine support, and immune development.',
        highlights: ['Bone & joint support', 'Puppy-adapted kibble', 'Digestive balance'],
        cta: 'Go to Royal Canin Puppy'
      },
      adult: {
        label: 'Adult · 10m+',
        title: 'Royal Canin Dachshund Adult',
        desc: 'Designed to support joint and spinal health while maintaining lean body condition, with an exclusive kibble shape for the dachshund’s elongated jaw.',
        highlights: ['Joint & spine support', 'Lean weight maintenance', 'Dental & stool support'],
        cta: 'Go to Royal Canin Adult'
      },
      wet: {
        label: 'Wet Loaf',
        title: 'Royal Canin Dachshund Wet',
        desc: 'Soft, appetizing loaf crafted for mix feeding with dry kibble, supporting daily hydration and healthy muscle tone.',
        highlights: ['High palatability', 'Extra hydration', 'Great for controlled mix feeding'],
        cta: 'Go to Royal Canin Wet'
      }
    },
    couponTitle: 'Discount coupon area',
    couponLabel: 'Enter or apply your discount coupon',
    couponPlaceholder: 'e.g., FILHOTESDOVALE',
    applyBtn: 'Apply coupon',
    usePartnerBtn: `Use ${NUTRITION_PARTNER.suggestedCoupon}`,
    copyBtn: 'Copy code',
    redirectWithCoupon: code => `Go to store with coupon ${code}`,
    statusApplied: code => `Coupon “${code}” attached to redirect link. Paste it at checkout if requested.`,
    statusCopied: code => `Coupon “${code}” copied and ready for checkout.`,
    statusEmpty: 'Enter a coupon code or tap the suggested kennel coupon.',
    disclaimer: 'Safe external redirect. Always confirm daily portions with your veterinarian.'
  },
  es: {
    eyebrow: 'PESTAÑA EXCLUSIVA · ROYAL CANIN DACHSHUND',
    badge: 'NUTRICIÓN PREPARADA · ALIADO RECOMENDADO',
    title: 'Nutrición preparada para la columna y el peso del Dachshund.',
    lead: 'Elige la línea Royal Canin según la etapa de tu perro, ingresa tu cupón de descuento abajo y ve directo a la página oficial con el beneficio listo.',
    tabs: {
      puppy: {
        label: 'Cachorro · hasta 10m',
        title: 'Royal Canin Dachshund Puppy',
        desc: 'Formulada para los primeros 10 meses de crecimiento rápido con aporte equilibrado de calcio y fósforo para huesos cortos, columna y defensas naturales.',
        highlights: ['Soporte óseo y articular', 'Croqueta adaptada al cachorro', 'Digestión saludable'],
        cta: 'Ir a Royal Canin Cachorro'
      },
      adult: {
        label: 'Adulto · 10m+',
        title: 'Royal Canin Dachshund Adult',
        desc: 'Pensada para cuidar articulaciones y mantener el peso magro ideal de la raza, con croqueta diseñada para la mandíbula alargada del dachshund.',
        highlights: ['Cuidado de huesos y columna', 'Control del peso ideal', 'Soporte dental y digestivo'],
        cta: 'Ir a Royal Canin Adulto'
      },
      wet: {
        label: 'Alimento Húmedo',
        title: 'Royal Canin Dachshund Wet (Paté)',
        desc: 'Textura suave y muy palatable para combinar con alimento seco (mix feeding), apoyando la hidratación diaria y el tono muscular.',
        highlights: ['Alta palatabilidad', 'Hidratación complementaria', 'Ideal para mix feeding'],
        cta: 'Ir a Royal Canin Húmedo'
      }
    },
    couponTitle: 'Espacio para cupón de descuento',
    couponLabel: 'Ingresa o aplica tu cupón de descuento',
    couponPlaceholder: 'Ej.: FILHOTESDOVALE',
    applyBtn: 'Aplicar cupón',
    usePartnerBtn: `Usar cupón ${NUTRITION_PARTNER.suggestedCoupon}`,
    copyBtn: 'Copiar código',
    redirectWithCoupon: code => `Ir a la tienda con cupón ${code}`,
    statusApplied: code => `Cupón “${code}” aplicado al enlace. Pégalo en el carrito si la tienda lo solicita.`,
    statusCopied: code => `Cupón “${code}” copiado y listo para el checkout.`,
    statusEmpty: 'Ingresa un código de cupón o toca el cupón sugerido del criadero.',
    disclaimer: 'Redirección externa segura. Consulta siempre con tu veterinario la ración diaria ideal.'
  }
};

let activeRoyalTab = 'adult';
let activeRoyalCoupon = '';

function buildRoyalRedirectUrl(tabKey, couponCode) {
  const product = NUTRITION_PARTNER.products[tabKey] || NUTRITION_PARTNER.products.adult;
  const url = new URL(product.url);
  url.searchParams.set('utm_source', NUTRITION_PARTNER.utmSource);
  url.searchParams.set('utm_medium', 'referral');
  if (couponCode) url.searchParams.set('coupon', couponCode);
  return url.toString();
}

/* Traduções do Concierge Comercial White-Label (Sem Valores) */
const conciergeCopy = {
  pt: {
    brandBar: `CONCIERGE DE FILHOTES · ${KENNEL_BRAND.name.toUpperCase()}`,
    demoPill: 'ATENDIMENTO PERSONALIZADO · SEM INTERMEDIÁRIOS',
    eyebrow: 'SEU NOVO MELHOR AMIGO DE 4 PATAS',
    heading: 'Pronto para encontrar o <em>seu Dachshund?</em>',
    lead: 'Conte qual pelagem, porte e temperamento combinam com a sua família. Nosso atendimento apresenta a disponibilidade atual, próximas ninhadas selecionadas e todo o acompanhamento de origem ética — direto com o criador.',
    pillars: [
      'Linhagem ética & pedigree oficial',
      'Acompanhamento veterinário completo',
      'Socialização gentil desde o ninho',
      'Suporte vitalício ao tutor & guia de coluna'
    ],
    ctaLabel: 'Quero meu amigo de 4 patas',
    ctaLabelOpen: 'Ocultar formulário de reserva',
    waDirectLabel: 'Atendimento direto no WhatsApp',
    littersTitle: 'DISPONIBILIDADE & PRÓXIMAS NINHADAS',
    littersHint: 'Toque em uma pelagem para pré-selecionar',
    litterBadges: { exclusive: 'Lista de espera', open: 'Entrevista aberta', soon: 'Próxima ninhada' },
    litterNames: { white: 'Branco · Olhos Azuis', piebald: 'Coleção Piebald', cream: 'Creme Inglês & Dapple' },
    litterMetas: {
      white: 'Pelo curto · Miniatura · Seleção genética',
      piebald: 'Pelo curto · Preto, Chocolate & Dapple',
      cream: 'Pelo longo · Miniatura & Kaninchen'
    },
    formKicker: 'SOLICITAÇÃO DE DISPONIBILIDADE · SEM COMPROMISSO',
    formTitle: 'Monte o perfil do seu futuro Dachshund',
    fields: {
      coat: 'Tipo de pelagem',
      color: 'Cor ou padrão desejado',
      colorPh: 'Ex.: Piebald, Branco Olhos Azuis, Dapple...',
      size: 'Porte preferido',
      sex: 'Preferência de sexo',
      name: 'Seu nome completo *',
      namePh: 'Ex.: Mariana Souza',
      whatsapp: 'WhatsApp com DDD *',
      whatsappPh: 'Ex.: (11) 99999-8888',
      city: 'Cidade e Estado',
      cityPh: 'Ex.: São Paulo — SP',
      message: 'Conte um pouco sobre seu lar (opcional)',
      messagePh: 'Ex.: Moramos em apartamento, é nosso primeiro Dachshund e queremos saber das próximas ninhadas.'
    },
    coatOptions: { smooth: 'Pelo curto (Smooth)', long: 'Pelo longo (Long-haired)', wire: 'Pelo duro (Wire-haired)', any: 'Aberto a recomendações' },
    sizeOptions: { miniature: 'Miniatura', kaninchen: 'Kaninchen (Anão)', standard: 'Standard (Padrão)', any: 'Tanto faz / Quero orientação' },
    sexOptions: { any: 'Indiferente (o que der mais match)', female: 'Fêmea', male: 'Macho' },
    privacyNote: 'Atendimento consultivo direto com o criador — condições e disponibilidade são apresentadas individualmente na conversa.',
    submitLabel: 'Enviar interesse & consultar disponibilidade',
    submittingLabel: 'Registrando seu interesse…',
    errName: 'Informe seu nome completo para prepararmos o atendimento.',
    errWhatsapp: 'Informe um WhatsApp válido com DDD para retorno.',
    successTitle: 'Seu interesse foi registrado com carinho!',
    successCopy: (name, coat, color) => `${name}, recebemos o perfil desejado (${coat}${color ? ` · ${color}` : ''}). Toque abaixo para enviar seu protocolo direto no WhatsApp do ${KENNEL_BRAND.name} e conversar sobre disponibilidade e próximas ninhadas.`,
    successWaLabel: 'Continuar no WhatsApp com este perfil',
    copyBtn: 'Copiar resumo',
    copiedBtn: 'Resumo copiado ✓',
    newRequestBtn: 'Nova consulta',
    floatingLabel: 'Quero meu Dachshund',
    lbInterest: 'Tenho interesse nesta pelagem',
    waIntroDirect: `Olá, ${KENNEL_BRAND.name}! Vim pelo site oficial e gostaria de conversar sobre a disponibilidade de filhotes Dachshund.`
  },
  en: {
    brandBar: `PUPPY CONCIERGE · ${KENNEL_BRAND.name.toUpperCase()}`,
    demoPill: 'PERSONALIZED SERVICE · DIRECT WITH THE BREEDER',
    eyebrow: 'YOUR NEW FOUR-LEGGED BEST FRIEND',
    heading: 'Ready to meet <em>your Dachshund?</em>',
    lead: 'Tell us which coat, size, and temperament fit your home. Our breeder concierge shares current availability, upcoming carefully planned litters, and complete ethical pedigree guidance.',
    pillars: [
      'Ethical lineage & official pedigree',
      'Full veterinary wellness care',
      'Gentle early socialization',
      'Lifetime owner support & spine guide'
    ],
    ctaLabel: 'Find my four-legged friend',
    ctaLabelOpen: 'Hide inquiry form',
    waDirectLabel: 'Chat directly on WhatsApp',
    littersTitle: 'AVAILABILITY & UPCOMING LITTERS',
    littersHint: 'Tap a coat to pre-fill your profile',
    litterBadges: { exclusive: 'Waitlist open', open: 'Inquiries open', soon: 'Upcoming litter' },
    litterNames: { white: 'White · Blue Eyes', piebald: 'Piebald Collection', cream: 'English Cream & Dapple' },
    litterMetas: {
      white: 'Smooth coat · Miniature · Genetic selection',
      piebald: 'Smooth coat · Black, Chocolate & Dapple',
      cream: 'Long coat · Miniature & Kaninchen'
    },
    formKicker: 'AVAILABILITY INQUIRY · NO OBLIGATION',
    formTitle: 'Build your future Dachshund profile',
    fields: {
      coat: 'Coat variety',
      color: 'Desired color or pattern',
      colorPh: 'e.g., Piebald, Blue-Eyed White, Dapple...',
      size: 'Preferred size',
      sex: 'Sex preference',
      name: 'Your full name *',
      namePh: 'e.g., Claire Bennett',
      whatsapp: 'WhatsApp / Phone *',
      whatsappPh: 'e.g., +1 (555) 234-5678',
      city: 'City & State',
      cityPh: 'e.g., Austin, TX',
      message: 'Tell us a bit about your home (optional)',
      messagePh: 'e.g., First-time dachshund family looking to learn about upcoming litters.'
    },
    coatOptions: { smooth: 'Smooth-haired', long: 'Long-haired', wire: 'Wire-haired', any: 'Open to recommendations' },
    sizeOptions: { miniature: 'Miniature', kaninchen: 'Kaninchen (Rabbit)', standard: 'Standard', any: 'Open / Need guidance' },
    sexOptions: { any: 'Either (best temperament match)', female: 'Female', male: 'Male' },
    privacyNote: 'Direct consultative breeder care—availability and reservation details are shared privately during our conversation.',
    submitLabel: 'Send inquiry & check availability',
    submittingLabel: 'Registering inquiry…',
    errName: 'Please enter your full name so we can assist you.',
    errWhatsapp: 'Please enter a valid WhatsApp or phone number.',
    successTitle: 'Your inquiry has been registered!',
    successCopy: (name, coat, color) => `${name}, we recorded your desired profile (${coat}${color ? ` · ${color}` : ''}). Tap below to send your protocol directly via WhatsApp to ${KENNEL_BRAND.name} and discuss upcoming litters.`,
    successWaLabel: 'Continue on WhatsApp with this profile',
    copyBtn: 'Copy summary',
    copiedBtn: 'Summary copied ✓',
    newRequestBtn: 'New inquiry',
    floatingLabel: 'Find my Dachshund',
    lbInterest: 'Inquire about this coat',
    waIntroDirect: `Hello ${KENNEL_BRAND.name}! I visited the website and would love to check Dachshund puppy availability.`
  },
  es: {
    brandBar: `CONCIERGE DE CACHORROS · ${KENNEL_BRAND.name.toUpperCase()}`,
    demoPill: 'ATENCIÓN PERSONALIZADA · DIRECTO CON EL CRIADOR',
    eyebrow: 'TU NUEVO MEJOR AMIGO DE 4 PATAS',
    heading: '¿Listo para encontrar a <em>tu Dachshund?</em>',
    lead: 'Cuéntanos qué pelaje, tamaño y temperamento encajan con tu hogar. Nuestro equipo te orienta sobre disponibilidad actual, próximas camadas seleccionadas y todo el respaldo de cría ética.',
    pillars: [
      'Linaje ético y pedigree oficial',
      'Seguimiento veterinario completo',
      'Socialización temprana y respetuosa',
      'Soporte de por vida y guía de columna'
    ],
    ctaLabel: 'Quiero mi amigo de 4 patas',
    ctaLabelOpen: 'Ocultar formulario de reserva',
    waDirectLabel: 'Atención directa por WhatsApp',
    littersTitle: 'DISPONIBILIDAD Y PRÓXIMAS CAMADAS',
    littersHint: 'Toca un pelaje para preseleccionarlo',
    litterBadges: { exclusive: 'Lista de espera', open: 'Entrevista abierta', soon: 'Próxima camada' },
    litterNames: { white: 'Blanco · Ojos Azules', piebald: 'Colección Piebald', cream: 'Crema Inglés y Dapple' },
    litterMetas: {
      white: 'Pelo corto · Miniatura · Selección genética',
      piebald: 'Pelo corto · Negro, Chocolate y Dapple',
      cream: 'Pelo largo · Miniatura y Kaninchen'
    },
    formKicker: 'CONSULTA DE DISPONIBILIDAD · SIN COMPROMISO',
    formTitle: 'Arma el perfil de tu futuro Dachshund',
    fields: {
      coat: 'Tipo de pelaje',
      color: 'Color o patrón deseado',
      colorPh: 'Ej.: Piebald, Blanco Ojos Azules, Dapple...',
      size: 'Tamaño preferido',
      sex: 'Preferencia de sexo',
      name: 'Tu nombre completo *',
      namePh: 'Ej.: Camila Herrera',
      whatsapp: 'WhatsApp con código *',
      whatsappPh: 'Ej.: +54 9 11 5555-6666',
      city: 'Ciudad y Provincia',
      cityPh: 'Ej.: Madrid / Buenos Aires',
      message: 'Cuéntanos un poco sobre tu hogar (opcional)',
      messagePh: 'Ej.: Vivimos en piso, es nuestro primer Dachshund y queremos conocer las próximas camadas.'
    },
    coatOptions: { smooth: 'Pelo corto (Smooth)', long: 'Pelo largo', wire: 'Pelo duro', any: 'Abierto a recomendaciones' },
    sizeOptions: { miniature: 'Miniatura', kaninchen: 'Kaninchen (Enano)', standard: 'Estándar', any: 'Indiferente / Quiero guía' },
    sexOptions: { any: 'Indiferente (mejor afinidad)', female: 'Hembra', male: 'Macho' },
    privacyNote: 'Atención consultiva directa con el criador: la disponibilidad y condiciones se conversan de forma personalizada.',
    submitLabel: 'Enviar interés y consultar disponibilidad',
    submittingLabel: 'Registrando tu consulta…',
    errName: 'Por favor escribe tu nombre completo.',
    errWhatsapp: 'Por favor indica un número de WhatsApp válido.',
    successTitle: '¡Tu interés fue registrado con cariño!',
    successCopy: (name, coat, color) => `${name}, registramos tu perfil deseado (${coat}${color ? ` · ${color}` : ''}). Pulsa abajo para enviar tu protocolo por WhatsApp a ${KENNEL_BRAND.name} y conversar sobre las próximas camadas.`,
    successWaLabel: 'Continuar en WhatsApp con este perfil',
    copyBtn: 'Copiar resumen',
    copiedBtn: 'Resumen copiado ✓',
    newRequestBtn: 'Nueva consulta',
    floatingLabel: 'Quiero mi Dachshund',
    lbInterest: 'Consultar este pelaje',
    waIntroDirect: `¡Hola, ${KENNEL_BRAND.name}! Vengo del sitio web y me gustaría consultar disponibilidad de cachorros Dachshund.`
  }
};

let rareScreenTimer = null;
let currentGalleryProjectedIdx = 0;
let currentVisibleGalleryIndices = galleryPhotos.map((_, i) => i);
let lightboxOpenIdx = 0;

function currentSiteLocale() {
  const l = document.documentElement.lang.toLowerCase();
  return l.startsWith('en') ? 'en' : l.startsWith('es') ? 'es' : 'pt';
}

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

      <!-- ECRÃ VITRINE INTERATIVO DE 39 PELAGENS -->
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
              <button type="button" class="rare-zoom-btn" id="rare-open-lightbox">${c.zoomLabel}</button>
            </div>
            <div class="rare-screen-info">
              <div class="rare-screen-badges">
                <span class="rare-badge-pill is-rare" id="rare-screen-rarity">${c.rareBadge}</span>
                <span class="rare-badge-pill" id="rare-screen-coat">${first.coat[locale]}</span>
              </div>
              <h4 id="rare-screen-title">${first.title[locale]}</h4>
              <p id="rare-screen-note">${first.note[locale]}</p>
              <div class="rare-screen-controls">
                <div class="rare-controls-left">
                  <button type="button" class="rare-ctrl-btn" id="rare-toggle-play" aria-label="Play/Pause">❚❚</button>
                  <button type="button" class="rare-interest-btn" id="rare-interest-btn">${c.interestLabel}</button>
                </div>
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
    ${(() => {
      const rc = royalNutritionCopy[locale] || royalNutritionCopy.pt;
      const tabData = rc.tabs[activeRoyalTab] || rc.tabs.adult;
      const redirectUrl = buildRoyalRedirectUrl(activeRoyalTab, activeRoyalCoupon);
      const tabButtons = ['puppy', 'adult', 'wet'].map(key => `
        <button type="button" class="royal-tab-btn${key === activeRoyalTab ? ' is-active' : ''}" data-royal-tab="${key}" role="tab" aria-selected="${key === activeRoyalTab ? 'true' : 'false'}">${rc.tabs[key].label}</button>
      `).join('');
      const chips = tabData.highlights.map(item => `<span>✦ ${item}</span>`).join('');
      return `
      <section class="guide-panel royal-nutrition-hub" id="nutricao-royal" aria-labelledby="royal-nutrition-title">
        <div class="royal-hub-topbar">
          <p class="eyebrow royal-eyebrow">${rc.eyebrow}</p>
          <span class="royal-partner-badge">${rc.badge}</span>
        </div>
        <h3 id="royal-nutrition-title">${rc.title}</h3>
        <p class="royal-lead">${rc.lead}</p>

        <div class="royal-tabs" role="tablist" aria-label="${rc.eyebrow}">${tabButtons}</div>

        <div class="royal-hub-grid">
          <article class="royal-product-card">
            <span class="royal-brand-kicker">ROYAL CANIN · BREED HEALTH NUTRITION</span>
            <h4 id="royal-tab-title">${tabData.title}</h4>
            <p id="royal-tab-desc">${tabData.desc}</p>
            <div class="royal-highlights" id="royal-tab-highlights">${chips}</div>
            <a class="button royal-redirect-cta" id="royal-redirect-btn" href="${redirectUrl}" target="_blank" rel="noopener noreferrer">
              <span id="royal-redirect-label">${activeRoyalCoupon ? rc.redirectWithCoupon(activeRoyalCoupon) : tabData.cta}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </article>

          <aside class="royal-coupon-card" aria-label="${rc.couponTitle}">
            <span class="royal-coupon-kicker">${rc.couponTitle}</span>
            <label for="royal-coupon-input" class="royal-coupon-label">${rc.couponLabel}</label>
            <div class="royal-coupon-row">
              <input id="royal-coupon-input" type="text" maxlength="32" autocomplete="off" value="${activeRoyalCoupon}" placeholder="${rc.couponPlaceholder}" />
              <button type="button" class="royal-apply-btn" id="royal-coupon-apply">${rc.applyBtn}</button>
            </div>
            <div class="royal-coupon-helpers">
              <button type="button" class="royal-chip-btn" id="royal-coupon-preset">${rc.usePartnerBtn}</button>
              <button type="button" class="royal-chip-btn" id="royal-coupon-copy">${rc.copyBtn}</button>
            </div>
            <p class="royal-coupon-status" id="royal-coupon-status" role="status" aria-live="polite">${activeRoyalCoupon ? rc.statusApplied(activeRoyalCoupon) : ''}</p>
          </aside>
        </div>
        <p class="royal-disclaimer">${rc.disclaimer}</p>
      </section>`;
    })()}
    <section class="source-panel" id="fontes"><p class="eyebrow">${c.referencesTitle}</p><h3>${c.referencesTitle}</h3><p>${c.referencesText}</p><ul class="source-list">${refs}</ul></section></div></section>`;
}

function installGuides() {
  if (document.querySelector('#guide-mount')) return;
  const mount = document.createElement('div');
  mount.id = 'guide-mount';
  document.querySelector('#saude')?.insertAdjacentElement('afterend', mount);
}

/* Lightbox da Galeria de 39 Pelagens */
const coatLightbox = document.querySelector('#coat-lightbox');
const coatLbImg = document.querySelector('#coat-lb-img');
const coatLbMeta = document.querySelector('#coat-lb-meta');
const coatLbTitle = document.querySelector('#coat-lb-title');
const coatLbNote = document.querySelector('#coat-lb-note');
const coatLbCtaLabel = document.querySelector('#coat-lb-cta-label');

function renderCoatLightbox() {
  if (!coatLightbox || !coatLbImg) return;
  const loc = currentSiteLocale();
  const c = guideCopy[loc];
  const item = galleryPhotos[lightboxOpenIdx] || galleryPhotos[0];
  coatLbImg.onerror = () => { coatLbImg.src = item.fallback; };
  coatLbImg.src = item.src;
  coatLbImg.alt = item.title[loc];
  const pos = currentVisibleGalleryIndices.indexOf(lightboxOpenIdx);
  const labelPos = pos >= 0 ? `${String(pos + 1).padStart(2, '0')} / ${String(currentVisibleGalleryIndices.length).padStart(2, '0')}` : `#${item.id}`;
  if (coatLbMeta) coatLbMeta.textContent = `${labelPos} · ${item.rare ? c.rareBadge : c.classicBadge} · ${item.coat[loc]}`;
  if (coatLbTitle) coatLbTitle.textContent = item.title[loc];
  if (coatLbNote) coatLbNote.textContent = item.note[loc];
  if (coatLbCtaLabel) coatLbCtaLabel.textContent = conciergeCopy[loc].lbInterest;
}

function openCoatLightbox(galleryIdx) {
  if (!coatLightbox) return;
  lightboxOpenIdx = galleryIdx;
  renderCoatLightbox();
  if (typeof coatLightbox.showModal === 'function') coatLightbox.showModal();
  else coatLightbox.setAttribute('open', 'true');
}

function stepCoatLightbox(delta) {
  const list = currentVisibleGalleryIndices.length ? currentVisibleGalleryIndices : galleryPhotos.map((_, i) => i);
  const pos = Math.max(0, list.indexOf(lightboxOpenIdx));
  const next = list[(pos + delta + list.length) % list.length];
  lightboxOpenIdx = next;
  renderCoatLightbox();
}

document.querySelector('#coat-lb-close')?.addEventListener('click', () => coatLightbox?.close());
document.querySelector('#coat-lb-prev')?.addEventListener('click', () => stepCoatLightbox(-1));
document.querySelector('#coat-lb-next')?.addEventListener('click', () => stepCoatLightbox(1));
coatLightbox?.addEventListener('click', e => { if (e.target === coatLightbox) coatLightbox.close(); });
document.querySelector('#coat-lb-interest')?.addEventListener('click', () => {
  const item = galleryPhotos[lightboxOpenIdx] || galleryPhotos[0];
  coatLightbox?.close();
  openConciergeWithCoat(item);
});

function inferCoatKey(photo) {
  if (photo.categories.includes('wire')) return 'wire';
  if (photo.categories.includes('smooth')) return 'smooth';
  return 'long';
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
  currentVisibleGalleryIndices = visibleIndices;
  let activePos = 0;
  let playing = true;

  function project(galleryIdx, animate = false) {
    const item = galleryPhotos[galleryIdx] || galleryPhotos[0];
    if (!item || !imgEl) return;
    currentGalleryProjectedIdx = galleryIdx;
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      imgEl.classList.remove('is-switching');
      void imgEl.offsetWidth;
      imgEl.classList.add('is-switching');
    }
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
    project(visibleIndices[activePos], true);
  }

  mount.querySelector('#rare-prev')?.addEventListener('click', () => step(-1));
  mount.querySelector('#rare-next')?.addEventListener('click', () => step(1));
  mount.querySelector('#rare-open-lightbox')?.addEventListener('click', () => openCoatLightbox(currentGalleryProjectedIdx));
  mount.querySelector('#rare-interest-btn')?.addEventListener('click', () => {
    openConciergeWithCoat(galleryPhotos[currentGalleryProjectedIdx] || galleryPhotos[0]);
  });
  playBtn?.addEventListener('click', () => {
    playing = !playing;
    playBtn.textContent = playing ? '❚❚' : '▶';
  });

  cards.forEach(card => {
    const open = () => {
      const idx = Number(card.dataset.galleryIdx);
      if (idx === currentGalleryProjectedIdx) {
        openCoatLightbox(idx);
      } else {
        project(idx, true);
        mount.querySelector('#rare-coat-screen')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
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
    currentVisibleGalleryIndices = visibleIndices;
    if (visibleIndices.length) {
      activePos = 0;
      project(visibleIndices[0], true);
    }
  }));

  project(0, false);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rareScreenTimer = setInterval(() => {
      if (playing && !document.hidden && !coatLightbox?.open) step(1);
    }, 5200);
  }

  /* Interatividade da Aba Exclusiva Royal Canin (abas + cupom + redirecionamento) */
  const rc = royalNutritionCopy[locale] || royalNutritionCopy.pt;
  const royalTitleEl = mount.querySelector('#royal-tab-title');
  const royalDescEl = mount.querySelector('#royal-tab-desc');
  const royalHighlightsEl = mount.querySelector('#royal-tab-highlights');
  const royalRedirectBtn = mount.querySelector('#royal-redirect-btn');
  const royalRedirectLabel = mount.querySelector('#royal-redirect-label');
  const royalCouponInput = mount.querySelector('#royal-coupon-input');
  const royalCouponStatus = mount.querySelector('#royal-coupon-status');

  function syncRoyalPanel() {
    const data = rc.tabs[activeRoyalTab] || rc.tabs.adult;
    if (royalTitleEl) royalTitleEl.textContent = data.title;
    if (royalDescEl) royalDescEl.textContent = data.desc;
    if (royalHighlightsEl) {
      royalHighlightsEl.innerHTML = data.highlights.map(item => `<span>✦ ${item}</span>`).join('');
    }
    if (royalRedirectBtn) royalRedirectBtn.href = buildRoyalRedirectUrl(activeRoyalTab, activeRoyalCoupon);
    if (royalRedirectLabel) {
      royalRedirectLabel.textContent = activeRoyalCoupon ? rc.redirectWithCoupon(activeRoyalCoupon) : data.cta;
    }
    mount.querySelectorAll('.royal-tab-btn').forEach(btn => {
      const isCurrent = btn.dataset.royalTab === activeRoyalTab;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });
  }

  mount.querySelectorAll('.royal-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeRoyalTab = btn.dataset.royalTab || 'adult';
      syncRoyalPanel();
    });
  });

  function applyRoyalCoupon(rawCode) {
    const cleaned = String(rawCode || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 32);
    if (royalCouponInput) royalCouponInput.value = cleaned;
    activeRoyalCoupon = cleaned;
    syncRoyalPanel();
    if (royalCouponStatus) {
      royalCouponStatus.textContent = cleaned ? rc.statusApplied(cleaned) : rc.statusEmpty;
      royalCouponStatus.classList.toggle('is-applied', Boolean(cleaned));
    }
  }

  mount.querySelector('#royal-coupon-apply')?.addEventListener('click', () => {
    applyRoyalCoupon(royalCouponInput?.value || '');
  });

  royalCouponInput?.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      applyRoyalCoupon(royalCouponInput.value);
    }
  });

  mount.querySelector('#royal-coupon-preset')?.addEventListener('click', () => {
    applyRoyalCoupon(NUTRITION_PARTNER.suggestedCoupon);
  });

  mount.querySelector('#royal-coupon-copy')?.addEventListener('click', async () => {
    const code = (royalCouponInput?.value || activeRoyalCoupon || NUTRITION_PARTNER.suggestedCoupon)
      .trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 32);
    if (!code) {
      if (royalCouponStatus) royalCouponStatus.textContent = rc.statusEmpty;
      return;
    }
    applyRoyalCoupon(code);
    try {
      await navigator.clipboard.writeText(code);
      if (royalCouponStatus) {
        royalCouponStatus.textContent = rc.statusCopied(code);
        royalCouponStatus.classList.add('is-applied');
      }
    } catch { /* clipboard optional */ }
  });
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
  btn.addEventListener('click', () => updateVarietyScreen(btn.dataset.coat, currentSiteLocale()));
});

/* Ecrã 6: Concierge Comercial de Filhotes (Sem Valores, Marca Fictícia Personalizável) */
const conciergeDrawer = document.querySelector('#concierge-drawer');
const openConciergeBtn = document.querySelector('#open-concierge-form');
const closeConciergeBtn = document.querySelector('#close-concierge-form');
const conciergeForm = document.querySelector('#concierge-form');
const conciergeSuccess = document.querySelector('#concierge-success');
const conciergeStatus = document.querySelector('#concierge-status');
const floatingConciergeBtn = document.querySelector('#floating-concierge-btn');
let lastInquirySummaryText = '';

function buildWhatsappUrl(message) {
  return `https://wa.me/${KENNEL_BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

function toggleConciergeDrawer(show, scrollIntoView = false) {
  if (!conciergeDrawer || !openConciergeBtn) return;
  const loc = currentSiteLocale();
  const c = conciergeCopy[loc];
  conciergeDrawer.hidden = !show;
  openConciergeBtn.setAttribute('aria-expanded', String(show));
  const lbl = document.querySelector('#concierge-cta-label');
  if (lbl) lbl.textContent = show ? c.ctaLabelOpen : c.ctaLabel;
  if (show && scrollIntoView) {
    conciergeDrawer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function openConciergeWithSelection({ coat = 'smooth', color = '', size = 'miniature' } = {}) {
  const coatEl = document.querySelector('#lead-coat');
  const colorEl = document.querySelector('#lead-color');
  const sizeEl = document.querySelector('#lead-size');
  if (coatEl) coatEl.value = coat;
  if (colorEl && color) colorEl.value = color;
  if (sizeEl) sizeEl.value = size;
  if (conciergeSuccess) conciergeSuccess.hidden = true;
  if (conciergeForm) conciergeForm.hidden = false;
  toggleConciergeDrawer(true, false);
  document.querySelector('#contato-canil')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => {
    if (!conciergeForm?.contains(document.activeElement)) {
      document.querySelector('#lead-name')?.focus({ preventScroll: true });
    }
  }, 420);
}

function openConciergeWithCoat(photo) {
  if (!photo) return openConciergeWithSelection();
  const loc = currentSiteLocale();
  openConciergeWithSelection({
    coat: inferCoatKey(photo),
    color: photo.title[loc],
    size: 'miniature'
  });
}

function applyConciergeLocale(locale) {
  const c = conciergeCopy[locale] || conciergeCopy.pt;
  const set = (sel, text) => { const el = document.querySelector(sel); if (el) el.textContent = text; };
  const setHtml = (sel, html) => { const el = document.querySelector(sel); if (el) el.innerHTML = html; };

  set('#concierge-brand-bar', c.brandBar);
  set('#concierge-demo-pill', c.demoPill);
  set('#concierge-eyebrow', c.eyebrow);
  setHtml('#concierge-heading', c.heading);
  set('#concierge-lead', c.lead);
  c.pillars.forEach((p, idx) => set(`#pillar-${idx + 1}`, p));
  const isOpen = conciergeDrawer && !conciergeDrawer.hidden;
  set('#concierge-cta-label', isOpen ? c.ctaLabelOpen : c.ctaLabel);
  set('#concierge-wa-label', c.waDirectLabel);
  const waDirect = document.querySelector('#concierge-wa-direct');
  if (waDirect) waDirect.href = buildWhatsappUrl(c.waIntroDirect);

  set('#concierge-litters-title', c.littersTitle);
  set('#concierge-litters-hint', c.littersHint);
  document.querySelectorAll('[data-litter-badge]').forEach(el => {
    const key = el.dataset.litterBadge;
    if (c.litterBadges[key]) el.textContent = c.litterBadges[key];
  });
  document.querySelectorAll('[data-litter-name]').forEach(el => {
    const key = el.dataset.litterName;
    if (c.litterNames[key]) el.textContent = c.litterNames[key];
  });
  document.querySelectorAll('[data-litter-meta]').forEach(el => {
    const key = el.dataset.litterMeta;
    if (c.litterMetas[key]) el.textContent = c.litterMetas[key];
  });

  set('#concierge-form-kicker', c.formKicker);
  set('#concierge-form-title', c.formTitle);
  set('#lead-coat-label', c.fields.coat);
  set('#lead-color-label', c.fields.color);
  set('#lead-size-label', c.fields.size);
  set('#lead-sex-label', c.fields.sex);
  set('#lead-name-label', c.fields.name);
  set('#lead-whatsapp-label', c.fields.whatsapp);
  set('#lead-city-label', c.fields.city);
  set('#lead-message-label', c.fields.message);
  const setPh = (sel, ph) => { const el = document.querySelector(sel); if (el) el.placeholder = ph; };
  setPh('#lead-color', c.fields.colorPh);
  setPh('#lead-name', c.fields.namePh);
  setPh('#lead-whatsapp', c.fields.whatsappPh);
  setPh('#lead-city', c.fields.cityPh);
  setPh('#lead-message', c.fields.messagePh);

  const fillOpts = (sel, mapObj) => {
    const select = document.querySelector(sel);
    if (!select) return;
    [...select.options].forEach(opt => { if (mapObj[opt.value]) opt.textContent = mapObj[opt.value]; });
  };
  fillOpts('#lead-coat', c.coatOptions);
  fillOpts('#lead-size', c.sizeOptions);
  fillOpts('#lead-sex', c.sexOptions);

  set('#concierge-privacy-note', c.privacyNote);
  set('#concierge-submit-label', c.submitLabel);
  set('#concierge-success-title', c.successTitle);
  set('#concierge-success-wa-label', c.successWaLabel);
  set('#concierge-copy-summary', c.copyBtn);
  set('#concierge-new-request', c.newRequestBtn);
  set('#floating-concierge-label', c.floatingLabel);
}

openConciergeBtn?.addEventListener('click', () => {
  const nextOpen = conciergeDrawer.hidden;
  toggleConciergeDrawer(nextOpen, nextOpen);
  if (nextOpen) setTimeout(() => document.querySelector('#lead-name')?.focus(), 320);
});

closeConciergeBtn?.addEventListener('click', () => toggleConciergeDrawer(false, false));

floatingConciergeBtn?.addEventListener('click', () => {
  openConciergeWithSelection({ coat: 'smooth', size: 'miniature' });
});

/* Exibir botão flutuante apenas fora do Hero e fora da própria seção de contato */
function updateFloatingConciergeVisibility() {
  if (!floatingConciergeBtn) return;
  const heroSection = document.querySelector('#inicio');
  const contactSection = document.querySelector('#contato-canil');
  const heroBottom = heroSection ? heroSection.getBoundingClientRect().bottom : 0;
  const contactRect = contactSection ? contactSection.getBoundingClientRect() : null;
  const inHero = heroBottom > 120;
  const inContactView = contactRect ? (contactRect.top < window.innerHeight - 80 && contactRect.bottom > 90) : false;
  floatingConciergeBtn.classList.toggle('is-hidden', inHero || inContactView);
}
window.addEventListener('scroll', updateFloatingConciergeVisibility, { passive: true });
window.addEventListener('resize', updateFloatingConciergeVisibility, { passive: true });
updateFloatingConciergeVisibility();

document.querySelectorAll('.litter-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.litter-card').forEach(c => c.classList.toggle('is-selected', c === card));
    openConciergeWithSelection({
      coat: card.dataset.litterCoat || 'smooth',
      color: card.dataset.litterColor || '',
      size: card.dataset.litterSize || 'miniature'
    });
  });
});

conciergeForm?.addEventListener('submit', async event => {
  event.preventDefault();
  const loc = currentSiteLocale();
  const c = conciergeCopy[loc];
  const tutorName = (document.querySelector('#lead-name')?.value || '').trim();
  const whatsapp = (document.querySelector('#lead-whatsapp')?.value || '').trim();
  const city = (document.querySelector('#lead-city')?.value || '').trim();
  const coatType = document.querySelector('#lead-coat')?.value || 'any';
  const colorPref = (document.querySelector('#lead-color')?.value || '').trim();
  const sizePref = document.querySelector('#lead-size')?.value || 'any';
  const sexPref = document.querySelector('#lead-sex')?.value || 'any';
  const message = (document.querySelector('#lead-message')?.value || '').trim();

  if (conciergeStatus) {
    conciergeStatus.textContent = '';
    conciergeStatus.classList.remove('is-error');
  }
  if (tutorName.length < 2) {
    if (conciergeStatus) { conciergeStatus.textContent = c.errName; conciergeStatus.classList.add('is-error'); }
    document.querySelector('#lead-name')?.focus();
    return;
  }
  if (whatsapp.replace(/\D+/g, '').length < 8) {
    if (conciergeStatus) { conciergeStatus.textContent = c.errWhatsapp; conciergeStatus.classList.add('is-error'); }
    document.querySelector('#lead-whatsapp')?.focus();
    return;
  }

  const submitBtn = document.querySelector('#concierge-submit-btn');
  const submitLbl = document.querySelector('#concierge-submit-label');
  if (submitBtn) submitBtn.disabled = true;
  if (submitLbl) submitLbl.textContent = c.submittingLabel;

  let protocol = `CT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tutorName, whatsapp, city, coatType, colorPref, sizePref, sexPref, message, locale: loc })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.inquiry?.protocol) protocol = data.inquiry.protocol;
  } catch { /* fallback local protocol preserved */ }

  if (submitBtn) submitBtn.disabled = false;
  if (submitLbl) submitLbl.textContent = c.submitLabel;

  const coatText = c.coatOptions[coatType] || coatType;
  const sizeText = c.sizeOptions[sizePref] || sizePref;
  const sexText = c.sexOptions[sexPref] || sexPref;
  lastInquirySummaryText = [
    `Protocolo #${protocol} — ${KENNEL_BRAND.name}`,
    `Nome: ${tutorName}`,
    `WhatsApp: ${whatsapp}`,
    city ? `Cidade: ${city}` : null,
    `Pelagem: ${coatText}`,
    colorPref ? `Cor/Padrão: ${colorPref}` : null,
    `Porte: ${sizeText} · Sexo: ${sexText}`,
    message ? `Sobre o lar: ${message}` : null
  ].filter(Boolean).join('\n');

  const protoEl = document.querySelector('#concierge-protocol-display');
  const copyEl = document.querySelector('#concierge-success-copy');
  const waBtn = document.querySelector('#concierge-success-wa');
  if (protoEl) protoEl.textContent = `PROTOCOLO #${protocol}`;
  if (copyEl) copyEl.textContent = c.successCopy(tutorName, coatText, colorPref);
  if (waBtn) waBtn.href = buildWhatsappUrl(`Olá, ${KENNEL_BRAND.name}! Acabei de registrar meu interesse pelo site:\n\n${lastInquirySummaryText}`);

  conciergeForm.hidden = true;
  if (conciergeSuccess) conciergeSuccess.hidden = false;
});

document.querySelector('#concierge-copy-summary')?.addEventListener('click', async e => {
  const btn = e.currentTarget;
  const c = conciergeCopy[currentSiteLocale()];
  if (!lastInquirySummaryText) return;
  try {
    await navigator.clipboard.writeText(lastInquirySummaryText);
    btn.textContent = c.copiedBtn;
    setTimeout(() => { btn.textContent = c.copyBtn; }, 2200);
  } catch { /* ignore */ }
});

document.querySelector('#concierge-new-request')?.addEventListener('click', () => {
  conciergeForm?.reset();
  if (conciergeSuccess) conciergeSuccess.hidden = true;
  if (conciergeForm) conciergeForm.hidden = false;
  document.querySelector('#lead-name')?.focus();
});

function applyLocale(locale) {
  if (!['pt','en','es'].includes(locale)) locale = 'pt';
  const column = locale === 'pt' ? 0 : locale === 'en' ? 1 : 2;
  const map = translationMap(column);
  document.documentElement.lang = locale === 'pt' ? 'pt-BR' : locale;
  document.title = ({pt:'Dachshund — O guia completo da raça',en:'Dachshund — Complete breed guide',es:'Dachshund — Guía completa de la raza'})[locale];
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = ({
    pt:'Um guia acolhedor e confiável sobre dachshunds: pelagens raras em ecrã, cuidados, saúde da coluna, perfil de idade, ateliê IA em tempo real e reserva de filhotes.',
    en:'A welcoming, evidence-informed guide to dachshunds: rare coats on interactive screens, care, spinal health, age profile, real-time AI studio, and puppy concierge.',
    es:'Una guía cercana y basada en evidencia sobre dachshunds: pelajes raros en pantalla, cuidados, salud espinal, perfil de edad, estudio IA y concierge de cachorros.'
  })[locale];
  if (languageSelect) languageSelect.value = locale;
  languageButtons.forEach(button => {
    const active = button.dataset.locale === locale;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderGuides(locale);
  applyConciergeLocale(locale);
  if (activeVarietyCoat) updateVarietyScreen(activeVarietyCoat, locale);
  if (coatLightbox?.open) renderCoatLightbox();

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement?.closest('#guide-mount,#contato-canil,#coat-lightbox,#floating-concierge-btn,script,style')) return;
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
    if (element.closest('#guide-mount,#contato-canil,#coat-lightbox,#floating-concierge-btn')) return;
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

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.intro, .variety-screen-shell, .story-inner, .care, .health-telemetry-screen, .health-cards, .puppy, .age-heading, .age-form-card, .age-screen-shell, .article-card, .kennel-concierge-shell').forEach(el => {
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

/* Mini Ecrã Público ao vivo na página inicial (4 exemplos refinados somente com cães) */
(function initHomeLiveScreen() {
  const imgEl = document.querySelector('#home-screen-img');
  const titleEl = document.querySelector('#home-screen-title');
  const captionEl = document.querySelector('#home-screen-caption');
  const countEl = document.querySelector('#home-screen-count');
  const thumbsEl = document.querySelector('#home-screen-thumbs');
  if (!imgEl || !titleEl || !captionEl || !thumbsEl) return;

  const fallbackSamples = [
    {
      petName: 'Amora · Capa Urbana',
      caption: { pt: 'Capa Urbana · Galeria de Caricaturas', en: 'Urban Cover · Caricature Gallery', es: 'Portada Urbana · Galería de Caricaturas' },
      imageUrl: '/images/studio/style-urban.webp',
      fallbackUrl: '/images/hero-white-blue-eyes.webp'
    },
    {
      petName: 'Theo · Piebald Pop',
      caption: { pt: 'Quadrinhos Pop · Galeria de Caricaturas', en: 'Pop Comic · Caricature Gallery', es: 'Cómic Pop · Galería de Caricaturas' },
      imageUrl: '/images/studio/style-comic.webp',
      fallbackUrl: '/images/gallery/21.webp'
    },
    {
      petName: 'Mel · Creme Inglês',
      caption: { pt: 'Conto Ilustrado · Galeria de Caricaturas', en: 'Illustrated Tale · Caricature Gallery', es: 'Cuento Ilustrado · Galería de Caricaturas' },
      imageUrl: '/images/studio/style-storybook.webp',
      fallbackUrl: '/images/gallery/15.webp'
    },
    {
      petName: 'Luna · Olhos Azuis',
      caption: { pt: 'Noite Neon · Galeria de Caricaturas', en: 'Neon Night · Caricature Gallery', es: 'Noche Neón · Galería de Caricaturas' },
      imageUrl: '/images/studio/style-neon.webp',
      fallbackUrl: '/images/gallery/20.webp'
    }
  ];

  let items = [...fallbackSamples];
  let idx = 0;

  function renderHomeScreen(animate = false) {
    const lang = currentSiteLocale();
    const item = items[idx] || items[0];
    if (!item) return;
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      imgEl.classList.remove('is-switching');
      void imgEl.offsetWidth;
      imgEl.classList.add('is-switching');
    }
    imgEl.onerror = () => { if (item.fallbackUrl) imgEl.src = item.fallbackUrl; };
    imgEl.src = item.imageUrl;
    titleEl.textContent = item.petName || 'Dachshund Studio';
    const rawCap = typeof item.caption === 'object' ? (item.caption[lang] || item.caption.pt) : (item.caption || '');
    captionEl.textContent = rawCap || (lang === 'en' ? 'Shared live in the Customer Gallery' : lang === 'es' ? 'Compartida en la Galería de Clientes' : 'Publicada ao vivo na Galeria de Clientes');
    if (countEl) {
      const label = lang === 'en' ? `${items.length} live` : lang === 'es' ? `${items.length} en vivo` : `${items.length} ao vivo`;
      countEl.textContent = label;
    }
    thumbsEl.replaceChildren();
    items.slice(0, 4).forEach((entry, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mini-thumb${i === idx ? ' is-active' : ''}`;
      btn.setAttribute('aria-label', `${entry.petName || 'Dachshund'} ${i + 1}`);
      const im = document.createElement('img');
      im.src = entry.imageUrl;
      im.alt = '';
      im.onerror = () => { if (entry.fallbackUrl) im.src = entry.fallbackUrl; };
      btn.append(im);
      btn.addEventListener('click', () => { idx = i; renderHomeScreen(true); });
      thumbsEl.append(btn);
    });
  }

  fetch('/api/gallery?limit=8', { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(data => {
      if (data && Array.isArray(data.items) && data.items.length) {
        items = [...data.items, ...fallbackSamples].slice(0, 8);
        idx = 0;
        renderHomeScreen(false);
      }
    })
    .catch(() => {});

  document.addEventListener('localechange', () => renderHomeScreen(false));
  renderHomeScreen(false);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!document.hidden) {
        idx = (idx + 1) % Math.min(items.length, 4);
        renderHomeScreen(true);
      }
    }, 5500);
  }
})();

applyLocale(initialLocale);
  let protocol = `FV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
