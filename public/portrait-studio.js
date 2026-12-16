(() => {
  'use strict';

  const SHOWCASE_SAMPLES = [
    {
      id: 'sample-urban',
      sample: true,
      petName: { pt: 'Amora · Capa Urbana', en: 'Amora · Urban Cover', es: 'Amora · Portada Urbana' },
      caption: {
        pt: 'Dachshund preto e canela na orla ao pôr do sol — acabamento Capa Urbana.',
        en: 'Black & tan dachshund on the sunset boardwalk — Urban Cover finish.',
        es: 'Dachshund negro y fuego en el paseo al atardecer — acabado Portada Urbana.'
      },
      style: 'urban',
      imageUrl: '/images/studio/style-urban.webp',
      fallbackUrl: '/images/hero-white-blue-eyes.webp',
      createdAt: '2026-12-16T09:00:00-03:00'
    },
    {
      id: 'sample-comic',
      sample: true,
      petName: { pt: 'Theo · Piebald Pop', en: 'Theo · Pop Piebald', es: 'Theo · Piebald Pop' },
      caption: {
        pt: 'Piebald pelo curto trotando feliz no jardim em edição Quadrinhos Pop.',
        en: 'Smooth piebald trotting joyfully through the garden in Pop Comic edition.',
        es: 'Piebald de pelo corto trotando feliz en el jardín en edición Cómic Pop.'
      },
      style: 'comic',
      imageUrl: '/images/studio/style-comic.webp',
      fallbackUrl: '/images/gallery/21.webp',
      createdAt: '2026-12-16T08:45:00-03:00'
    },
    {
      id: 'sample-storybook',
      sample: true,
      petName: { pt: 'Mel · Creme Inglês', en: 'Mel · English Cream', es: 'Mel · Crema Inglés' },
      caption: {
        pt: 'Pelo longo creme inglês na biblioteca dourada em pintura Conto Ilustrado.',
        en: 'Long-haired English cream in a golden library in Illustrated Tale style.',
        es: 'Pelo largo crema inglés en biblioteca dorada estilo Cuento Ilustrado.'
      },
      style: 'storybook',
      imageUrl: '/images/studio/style-storybook.webp',
      fallbackUrl: '/images/gallery/15.webp',
      createdAt: '2026-12-16T08:30:00-03:00'
    },
    {
      id: 'sample-neon',
      sample: true,
      petName: { pt: 'Luna · Olhos Azuis', en: 'Luna · Blue Eyes', es: 'Luna · Ojos Azules' },
      caption: {
        pt: 'Dachshund branco pelo curto de olhos azuis no terraço noturno — Noite Neon.',
        en: 'Rare white smooth dachshund with blue eyes on a city terrace — Neon Night.',
        es: 'Dachshund blanco de pelo corto y ojos azules en terraza nocturna — Noche Neón.'
      },
      style: 'neon',
      imageUrl: '/images/studio/style-neon.webp',
      fallbackUrl: '/images/gallery/20.webp',
      createdAt: '2026-12-16T08:15:00-03:00'
    }
  ];

  const COPY = {
    pt: {
      skip: 'Pular para o conteúdo',
      backHome: 'Voltar ao guia',
      navCreate: 'Criar agora',
      navPublicWall: 'Galeria ao vivo',
      languageLabel: 'Idioma',
      enginePill: 'CARICATURA DO PET · PRONTA NA HORA',
      title: 'Transforme a foto do seu pet.<br /><em>Em uma caricatura única.</em>',
      intro: 'Envie uma foto sua com seu dachshund — ou só do seu pet — crie uma caricatura exclusiva em segundos e exiba na Galeria de Clientes com legenda opcional.',
      start: 'Criar minha caricatura',
      seePublicScreen: 'Ver galeria de clientes',
      specStyles: 'estilos artísticos',
      specRealtime: 'geração em tempo real',
      specPublic: 'artes na galeria ao vivo',
      styleNote: 'Ilustração original inspirada em capas cinematográficas de jogos urbanos — sem logotipos, armas ou franquias registradas.',
      workspaceEyebrow: 'ESTÚDIO DE CARICATURA + GALERIA AO VIVO',
      workspaceTitle: 'Envie sua foto.<br /><em>Veja a arte pronta na hora.</em>',
      workspaceIntro: 'Envie sua foto com o pet ou somente do seu dachshund. Acompanhe a ilustração ficando pronta em segundos, compare o antes e depois e escolha se deseja publicar na Galeria de Clientes com legenda.',
      uploadTitle: 'Console de criação',
      uploadSubtitle: 'Foto sua com o pet ou foto só do seu dachshund',
      uploadPrompt: 'Toque ou arraste sua foto aqui',
      uploadHint: 'JPEG, PNG, WebP ou imagem do celular · Até 12 MB',
      photoPreviewAlt: 'Prévia da foto escolhida',
      photoReady: 'Pronta para o motor Gemini',
      removePhoto: 'Trocar',
      styleLabel: 'Escolha o acabamento artístico',
      styleUrban: 'Capa Urbana',
      styleUrbanDesc: 'Clima cinematográfico de jogo',
      styleComic: 'Quadrinhos Pop',
      styleComicDesc: 'Traço vibrante e meio-tom',
      styleStorybook: 'Conto Ilustrado',
      styleStorybookDesc: 'Luz dourada e pintura fina',
      styleNeon: 'Noite Neon',
      styleNeonDesc: 'Editorial futurista noturno',
      petNameLabel: 'Nome do dachshund (opcional)',
      petNamePlaceholder: 'Ex.: Amora',
      captionLabel: 'Legenda para o ecrã (opcional)',
      captionPlaceholder: 'Ex.: Nosso pôr do sol favorito depois do passeio!',
      consent: 'Autorizo o envio temporário desta foto à IA Gemini para criar a caricatura. A foto original nunca é salva nem publicada.',
      autoPublishConsent: 'Publicar automaticamente a caricatura gerada no Ecrã Público geral (com minha legenda, se preenchida).',
      generate: 'Gerar caricatura em tempo real',
      generating: 'Gerando em tempo real…',
      displayTitle: 'ECRÃ AO VIVO · DACHSHUND STUDIO',
      tabPublic: 'Galeria ao vivo',
      tabLive: 'Minha criação',
      expandBtn: 'Ampliar ↗',
      filmstripLabel: 'NAVEGUE PELA GALERIA AO VIVO',
      liveIdleTitle: 'Motor Gemini pronto',
      resultEmpty: 'Escolha sua foto no console ao lado e toque em gerar. O processamento aparece aqui em tempo real com comparador Antes & Depois.',
      processingLabel: 'IA GERANDO EM TEMPO REAL',
      pipeStep1: 'Otimizando retrato',
      pipeStep2: 'Mapeando traços & pelagem',
      pipeStep3: 'Ilustrando no Gemini',
      pipeStep4: 'Acabamento de alta definição',
      stageNotes: [
        'Preparando iluminação e nitidez do retrato…',
        'Mapeando expressão, orelhas e brilho da pelagem…',
        'Sintetizando pinceladas artísticas em tempo real…',
        'Refinando textura final para o Ecrã ao Vivo…'
      ],
      beforeLabel: 'Original',
      afterLabel: 'Caricatura IA',
      resultAlt: 'Caricatura gerada',
      saveImage: 'Salvar',
      shareImage: 'Compartilhar',
      publishBoxTitle: 'Exibir no Ecrã Público Geral',
      postCaptionPlaceholder: 'Escreva uma legenda opcional para todos verem...',
      publishNowBtn: 'Publicar no ecrã ✦',
      publishingBtn: 'Publicando…',
      publishedLiveBadge: '✦ Publicada no Ecrã Público para todos verem',
      viewOnPublicBtn: 'Ver no ecrã',
      removePublicBtn: 'Remover do público',
      resultFootnote: 'A caricatura também entra automaticamente no seu mural privado deste aparelho. Confira o resultado antes de publicar ou compartilhar.',
      publicWallEyebrow: 'GALERIA PÚBLICA EM TEMPO REAL',
      publicWallTitle: 'Mural de todos os <em>dachshunds.</em>',
      publicWallIntro: 'Veja todas as caricaturas publicadas pelos visitantes com seus pets e suas legendas. Passe o mouse para aproximar ou toque para abrir em tela cheia.',
      filterAll: 'Todos',
      privacyBand: 'Privacidade transparente: a foto original enviada ao Gemini nunca é salva ou exposta. Somente a caricatura vai para o Ecrã Público quando você autoriza; você também pode apagar suas publicações pelo mesmo navegador.',
      muralButton: 'Meu mural privado',
      muralEyebrow: 'GUARDADO NESTE APARELHO',
      muralTitle: 'Meu mural privado',
      closeMural: 'Fechar mural',
      muralIntro: 'Todas as caricaturas que você gerou ficam salvas aqui neste navegador, mesmo que você não as publique no Ecrã Público.',
      muralEmpty: 'Seu mural privado está esperando a primeira aventura.',
      muralGridLabel: 'Caricaturas salvas',
      clearMural: 'Apagar mural privado',
      storageNote: 'Armazenado somente neste dispositivo.',
      closeViewer: 'Fechar imagem',
      previousImage: 'Imagem anterior',
      nextImage: 'Próxima imagem',
      viewerAlt: 'Caricatura selecionada',
      selectImage: 'Selecionar imagem',
      developedBy: 'Desenvolvido por',
      footerCopy: 'Um estúdio de arte em tempo real para celebrar a vida com seu dachshund.',
      badgeCommunity: 'COMUNIDADE AO VIVO',
      badgeShowcase: 'VITRINE DO ATELIÊ',
      openFull: 'Abrir em tela cheia ↗',
      noFilterMatch: 'Ainda não há caricaturas públicas neste estilo. Crie a primeira acima!',
      choosePhoto: 'Escolha uma foto primeiro.',
      consentRequired: 'Marque a autorização para enviar a foto à IA Gemini.',
      fileTooLarge: 'Esta foto passa de 12 MB. Escolha outra ou exporte uma versão menor.',
      invalidPhoto: 'Escolha um arquivo de imagem válido.',
      photoDecodeFailed: 'Não consegui abrir esta foto neste navegador. Tente JPEG, PNG ou WebP.',
      preparing: 'Enviando ao motor Gemini em tempo real…',
      serverUnavailable: 'O motor de IA não está configurado neste servidor. Confira o arquivo .env e as instruções do projeto.',
      generationFailed: 'Não foi possível gerar agora. Tente novamente em instantes.',
      rateLimited: 'Muitas solicitações seguidas. Aguarde um pouco e tente novamente.',
      saved: 'Caricatura pronta! Arraste o comparador no ecrã ou publique no Ecrã Público.',
      savedAndPublished: 'Caricatura pronta e publicada no Ecrã Público geral!',
      savedMemoryOnly: 'Caricatura pronta! Você já pode salvar, compartilhar ou publicar no Ecrã Público.',
      publishSuccess: 'Sua caricatura já está brilhando no Ecrã Público geral!',
      publishError: 'Não foi possível publicar agora. Tente novamente em instantes.',
      removePublicConfirm: 'Remover esta caricatura do Ecrã Público geral?',
      removedPublic: 'Caricatura removida do Ecrã Público.',
      removePublicError: 'Não foi possível remover esta publicação.',
      deleteConfirm: 'Apagar todas as caricaturas salvas no seu mural privado?',
      deleted: 'O mural privado foi apagado deste dispositivo.',
      shareUnsupported: 'Este navegador não compartilha imagens diretamente. Use “Salvar” para enviar pelo aparelho.',
      shareCancelled: 'Compartilhamento cancelado.',
      shareFailed: 'Não foi possível compartilhar. Salve a imagem e envie pelo menu do aparelho.',
      shared: 'Imagem pronta para compartilhar.',
      localStorageOnly: 'Mural salvo apenas neste navegador.',
      countOne: '1 retrato',
      countMany: n => `${n} retratos`,
      imageNumber: (i, n) => `${i + 1} / ${n}`,
      downloadName: 'caricatura-dachshund.jpg',
      generatedTitle: 'Dachshund no Ateliê',
      itemAlt: 'Caricatura salva no mural',
      pauseLabel: 'Pausar apresentação automática',
      playLabel: 'Retomar apresentação automática',
      pageTitle: 'Ateliê IA & Ecrã Público — Dachshund',
      pageDescription: 'Transforme uma foto sua com seu dachshund em uma caricatura exclusiva na hora e compartilhe na Galeria de Clientes.'
    },
    en: {
      skip: 'Skip to content',
      backHome: 'Back to the guide',
      navCreate: 'Create now',
      navPublicWall: 'Live gallery',
      languageLabel: 'Language',
      enginePill: 'PET CARICATURE · READY IN SECONDS',
      title: 'Turn your pet’s photo.<br /><em>Into a custom caricature.</em>',
      intro: 'Upload a photo of you with your dachshund—or just your pet—create a custom caricature in seconds and showcase it in the Customer Gallery with an optional caption.',
      start: 'Create my caricature',
      seePublicScreen: 'View customer gallery',
      specStyles: 'artistic finishes',
      specRealtime: 'real-time generation',
      specPublic: 'works in the live gallery',
      styleNote: 'Original illustration inspired by cinematic urban game covers—no franchise logos, weapons, or trademarked characters.',
      workspaceEyebrow: 'CARICATURE STUDIO + LIVE GALLERY',
      workspaceTitle: 'Upload your photo.<br /><em>See your art ready live.</em>',
      workspaceIntro: 'Upload a photo with your pet or of your dachshund alone. Watch your illustration appear in seconds, slide Before & After, and choose whether to share it in the Customer Gallery.',
      uploadTitle: 'Creator console',
      uploadSubtitle: 'A photo of you with your pet or just your dachshund',
      uploadPrompt: 'Tap or drop your photo here',
      uploadHint: 'JPEG, PNG, WebP, or phone photo · Up to 12 MB',
      photoPreviewAlt: 'Preview of the selected photo',
      photoReady: 'Ready for the Gemini engine',
      removePhoto: 'Change',
      styleLabel: 'Choose an artistic finish',
      styleUrban: 'Urban Cover',
      styleUrbanDesc: 'Cinematic game-cover vibe',
      styleComic: 'Pop Comic',
      styleComicDesc: 'Bold ink & halftone pop',
      styleStorybook: 'Illustrated Tale',
      styleStorybookDesc: 'Golden light & painterly detail',
      styleNeon: 'Neon Night',
      styleNeonDesc: 'Futuristic nocturnal editorial',
      petNameLabel: 'Dachshund’s name (optional)',
      petNamePlaceholder: 'e.g., Poppy',
      captionLabel: 'Public screen caption (optional)',
      captionPlaceholder: 'e.g., Our favorite sunset after the park walk!',
      consent: 'I authorize sending this photo temporarily to Gemini AI to create the caricature. The original photo is never saved or published.',
      autoPublishConsent: 'Automatically publish the generated caricature to the general Public Screen (with my optional caption).',
      generate: 'Generate caricature in real time',
      generating: 'Generating live…',
      displayTitle: 'LIVE SCREEN · DACHSHUND STUDIO',
      tabPublic: 'Live gallery',
      tabLive: 'My creation',
      expandBtn: 'Expand ↗',
      filmstripLabel: 'BROWSE THE LIVE GALLERY',
      liveIdleTitle: 'Gemini engine ready',
      resultEmpty: 'Pick your photo on the left console and press generate. Real-time processing appears here along with a Before & After slider.',
      processingLabel: 'AI GENERATING IN REAL TIME',
      pipeStep1: 'Optimizing portrait',
      pipeStep2: 'Mapping features & coat',
      pipeStep3: 'Illustrating with Gemini',
      pipeStep4: 'High-definition polish',
      stageNotes: [
        'Balancing portrait light and framing…',
        'Mapping expression, ears, and coat shine…',
        'Rendering artistic strokes in real time…',
        'Polishing high-definition studio finish…'
      ],
      beforeLabel: 'Original',
      afterLabel: 'AI Caricature',
      resultAlt: 'Generated caricature',
      saveImage: 'Save',
      shareImage: 'Share',
      publishBoxTitle: 'Showcase on the General Public Screen',
      postCaptionPlaceholder: 'Write an optional caption for everyone to see...',
      publishNowBtn: 'Publish to screen ✦',
      publishingBtn: 'Publishing…',
      publishedLiveBadge: '✦ Published live on the Public Screen for everyone',
      viewOnPublicBtn: 'View on screen',
      removePublicBtn: 'Remove from public',
      resultFootnote: 'Your caricature is also saved automatically to this device’s private mural. Review the result before publishing or sharing.',
      publicWallEyebrow: 'REAL-TIME PUBLIC GALLERY',
      publicWallTitle: 'Wall of every <em>dachshund.</em>',
      publicWallIntro: 'Browse caricatures shared by visitors with their pets and captions. Hover to zoom or click any piece for full-screen carousel mode.',
      filterAll: 'All',
      privacyBand: 'Transparent privacy: the original photo sent to Gemini is never stored or displayed. Only the caricature enters the Public Screen when you opt in, and you can delete your own post from this browser.',
      muralButton: 'My private mural',
      muralEyebrow: 'SAVED ON THIS DEVICE',
      muralTitle: 'My private mural',
      closeMural: 'Close mural',
      muralIntro: 'Every caricature you create stays saved here in this browser, even if you do not publish it publicly.',
      muralEmpty: 'Your private mural is waiting for its first adventure.',
      muralGridLabel: 'Saved caricatures',
      clearMural: 'Clear private mural',
      storageNote: 'Stored only on this device.',
      closeViewer: 'Close image',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      viewerAlt: 'Selected caricature',
      selectImage: 'Select image',
      developedBy: 'Developed by',
      footerCopy: 'A real-time art studio celebrating life with your dachshund.',
      badgeCommunity: 'LIVE COMMUNITY',
      badgeShowcase: 'STUDIO SHOWCASE',
      openFull: 'Open full screen ↗',
      noFilterMatch: 'No public caricatures in this style yet. Create the first one above!',
      choosePhoto: 'Choose a photo first.',
      consentRequired: 'Please check the authorization box before sending the photo to Gemini.',
      fileTooLarge: 'This photo exceeds 12 MB. Pick a smaller file.',
      invalidPhoto: 'Please choose a valid image file.',
      photoDecodeFailed: 'This browser could not open the photo. Try JPEG, PNG, or WebP.',
      preparing: 'Sending to Gemini engine in real time…',
      serverUnavailable: 'The AI engine is not configured on this server. Check your .env file.',
      generationFailed: 'Could not generate right now. Please try again shortly.',
      rateLimited: 'Too many requests in a row. Please wait a moment and try again.',
      saved: 'Caricature ready! Drag the Before/After slider or publish it to the Public Screen.',
      savedAndPublished: 'Caricature ready and published live to the Public Screen!',
      savedMemoryOnly: 'Caricature ready! You can save, share, or publish it to the Public Screen.',
      publishSuccess: 'Your caricature is now live on the Public Screen!',
      publishError: 'Could not publish right now. Please try again.',
      removePublicConfirm: 'Remove this caricature from the Public Screen?',
      removedPublic: 'Caricature removed from the Public Screen.',
      removePublicError: 'Could not remove this publication.',
      deleteConfirm: 'Delete all caricatures saved in your private mural?',
      deleted: 'Private mural cleared from this device.',
      shareUnsupported: 'This browser cannot share images directly. Use “Save” instead.',
      shareCancelled: 'Sharing cancelled.',
      shareFailed: 'Could not share. Save the image and share from your device menu.',
      shared: 'Image ready to share.',
      localStorageOnly: 'Mural stored only in this browser.',
      countOne: '1 portrait',
      countMany: n => `${n} portraits`,
      imageNumber: (i, n) => `${i + 1} / ${n}`,
      downloadName: 'dachshund-caricature.jpg',
      generatedTitle: 'Studio Dachshund',
      itemAlt: 'Saved caricature',
      pauseLabel: 'Pause auto-showcase',
      playLabel: 'Resume auto-showcase',
      pageTitle: 'Real-Time AI Studio & Public Screen — Dachshund',
      pageDescription: 'Turn a photo of you and your dachshund into a real-time Gemini caricature and showcase it on the Public Screen.'
    },
    es: {
      skip: 'Saltar al contenido',
      backHome: 'Volver a la guía',
      navCreate: 'Crear ahora',
      navPublicWall: 'Galería en vivo',
      languageLabel: 'Idioma',
      enginePill: 'CARICATURA DE MASCOTA · LISTA AL INSTANTE',
      title: 'Transforma la foto de tu mascota.<br /><em>En una caricatura única.</em>',
      intro: 'Sube una foto tuya con tu dachshund —o solo de tu mascota— crea una caricatura exclusiva en segundos y compártela en la Galería de Clientes con leyenda opcional.',
      start: 'Crear mi caricatura',
      seePublicScreen: 'Ver galería de clientes',
      specStyles: 'estilos artísticos',
      specRealtime: 'generación en tiempo real',
      specPublic: 'obras en la galería en vivo',
      styleNote: 'Ilustración original inspirada en portadas cinematográficas urbanas, sin logotipos, armas ni franquicias registradas.',
      workspaceEyebrow: 'ESTUDIO DE CARICATURA + GALERÍA EN VIVO',
      workspaceTitle: 'Sube tu foto.<br /><em>Mira el arte listo al instante.</em>',
      workspaceIntro: 'Sube una foto con tu mascota o solo de tu dachshund. Mira cómo cobra vida en segundos, desliza Antes y Después y decide si publicarla en la Galería de Clientes.',
      uploadTitle: 'Consola de creación',
      uploadSubtitle: 'Foto tuya con tu mascota o solo de tu dachshund',
      uploadPrompt: 'Toca o arrastra tu foto aquí',
      uploadHint: 'JPEG, PNG, WebP o imagen del móvil · Hasta 12 MB',
      photoPreviewAlt: 'Vista previa de la foto elegida',
      photoReady: 'Lista para el motor Gemini',
      removePhoto: 'Cambiar',
      styleLabel: 'Elige el acabado artístico',
      styleUrban: 'Portada Urbana',
      styleUrbanDesc: 'Estilo cinematográfico de juego',
      styleComic: 'Cómic Pop',
      styleComicDesc: 'Trazo vibrante y semitono',
      styleStorybook: 'Cuento Ilustrado',
      styleStorybookDesc: 'Luz dorada y pintura fina',
      styleNeon: 'Noche Neón',
      styleNeonDesc: 'Editorial futurista nocturno',
      petNameLabel: 'Nombre del dachshund (opcional)',
      petNamePlaceholder: 'Ej.: Mora',
      captionLabel: 'Leyenda para la pantalla (opcional)',
      captionPlaceholder: 'Ej.: ¡Nuestro atardecer favorito después del paseo!',
      consent: 'Autorizo el envío temporal de esta foto a la IA Gemini para crear la caricatura. La foto original nunca se guarda ni se publica.',
      autoPublishConsent: 'Publicar automáticamente la caricatura en la Pantalla Pública general (con mi leyenda si la escribí).',
      generate: 'Generar caricatura en tiempo real',
      generating: 'Generando en vivo…',
      displayTitle: 'PANTALLA EN VIVO · DACHSHUND STUDIO',
      tabPublic: 'Galería en vivo',
      tabLive: 'Mi creación',
      expandBtn: 'Ampliar ↗',
      filmstripLabel: 'RECORRE LA GALERÍA EN VIVO',
      liveIdleTitle: 'Motor Gemini listo',
      resultEmpty: 'Elige tu foto en la consola de al lado y pulsa generar. El proceso aparece aquí en tiempo real con comparador Antes y Después.',
      processingLabel: 'IA GENERANDO EN TIEMPO REAL',
      pipeStep1: 'Optimizando retrato',
      pipeStep2: 'Mapeando rasgos y pelaje',
      pipeStep3: 'Ilustrando con Gemini',
      pipeStep4: 'Acabado de alta definición',
      stageNotes: [
        'Ajustando luz y nitidez del retrato…',
        'Mapeando expresión, orejas y brillo del pelaje…',
        'Ilustrando trazos artísticos en tiempo real…',
        'Puliendo el acabado final en alta definición…'
      ],
      beforeLabel: 'Original',
      afterLabel: 'Caricatura IA',
      resultAlt: 'Caricatura generada',
      saveImage: 'Guardar',
      shareImage: 'Compartir',
      publishBoxTitle: 'Mostrar en la Pantalla Pública General',
      postCaptionPlaceholder: 'Escribe una leyenda opcional para que todos la vean...',
      publishNowBtn: 'Publicar en pantalla ✦',
      publishingBtn: 'Publicando…',
      publishedLiveBadge: '✦ Publicada en la Pantalla Pública para todos',
      viewOnPublicBtn: 'Ver en pantalla',
      removePublicBtn: 'Quitar de público',
      resultFootnote: 'La caricatura también se guarda automáticamente en tu mural privado de este dispositivo. Revísala antes de publicar o compartir.',
      publicWallEyebrow: 'GALERÍA PÚBLICA EN TIEMPO REAL',
      publicWallTitle: 'Mural de todos los <em>dachshunds.</em>',
      publicWallIntro: 'Descubre las caricaturas publicadas por visitantes con sus mascotas y leyendas. Pasa el cursor para ampliar o toca para abrir a pantalla completa.',
      filterAll: 'Todos',
      privacyBand: 'Privacidad transparente: la foto original enviada a Gemini nunca se guarda ni se muestra. Solo la caricatura entra en la Pantalla Pública cuando lo autorizas, y puedes borrar tus publicaciones desde este navegador.',
      muralButton: 'Mi mural privado',
      muralEyebrow: 'GUARDADO EN ESTE DISPOSITIVO',
      muralTitle: 'Mi mural privado',
      closeMural: 'Cerrar mural',
      muralIntro: 'Todas las caricaturas que crees se guardan en este navegador, incluso si no las publicas en la Pantalla Pública.',
      muralEmpty: 'Tu mural privado espera su primera aventura.',
      muralGridLabel: 'Caricaturas guardadas',
      clearMural: 'Borrar mural privado',
      storageNote: 'Guardado solo en este dispositivo.',
      closeViewer: 'Cerrar imagen',
      previousImage: 'Imagen anterior',
      nextImage: 'Imagen siguiente',
      viewerAlt: 'Caricatura seleccionada',
      selectImage: 'Seleccionar imagen',
      developedBy: 'Desarrollado por',
      footerCopy: 'Un estudio de arte en tiempo real para celebrar la vida con tu dachshund.',
      badgeCommunity: 'COMUNIDAD EN VIVO',
      badgeShowcase: 'VITRINA DEL ESTUDIO',
      openFull: 'Abrir pantalla completa ↗',
      noFilterMatch: 'Aún no hay caricaturas públicas en este estilo. ¡Crea la primera arriba!',
      choosePhoto: 'Elige una foto primero.',
      consentRequired: 'Marca la autorización antes de enviar la foto a Gemini.',
      fileTooLarge: 'Esta foto supera los 12 MB. Elige una más pequeña.',
      invalidPhoto: 'Elige un archivo de imagen válido.',
      photoDecodeFailed: 'Este navegador no pudo abrir la foto. Prueba con JPEG, PNG o WebP.',
      preparing: 'Enviando al motor Gemini en tiempo real…',
      serverUnavailable: 'El motor de IA no está configurado en este servidor. Revisa .env.',
      generationFailed: 'No se pudo generar ahora. Inténtalo nuevamente en unos segundos.',
      rateLimited: 'Demasiadas solicitudes seguidas. Espera un momento e inténtalo de nuevo.',
      saved: '¡Caricatura lista! Desliza el comparador o publícala en la Pantalla Pública.',
      savedAndPublished: '¡Caricatura lista y publicada en la Pantalla Pública!',
      savedMemoryOnly: '¡Caricatura lista! Puedes guardarla, compartirla o publicarla en la Pantalla Pública.',
      publishSuccess: '¡Tu caricatura ya brilla en la Pantalla Pública!',
      publishError: 'No se pudo publicar ahora. Inténtalo otra vez.',
      removePublicConfirm: '¿Quitar esta caricatura de la Pantalla Pública?',
      removedPublic: 'Caricatura eliminada de la Pantalla Pública.',
      removePublicError: 'No se pudo eliminar esta publicación.',
      deleteConfirm: '¿Borrar todas las caricaturas guardadas en tu mural privado?',
      deleted: 'El mural privado se borró de este dispositivo.',
      shareUnsupported: 'Este navegador no comparte imágenes directamente. Usa “Guardar”.',
      shareCancelled: 'Uso compartido cancelado.',
      shareFailed: 'No se pudo compartir. Guarda la imagen e inténtalo desde tu dispositivo.',
      shared: 'Imagen lista para compartir.',
      localStorageOnly: 'Mural guardado solo en este navegador.',
      countOne: '1 retrato',
      countMany: n => `${n} retratos`,
      imageNumber: (i, n) => `${i + 1} / ${n}`,
      downloadName: 'caricatura-dachshund.jpg',
      generatedTitle: 'Dachshund de Estudio',
      itemAlt: 'Caricatura guardada',
      pauseLabel: 'Pausar presentación automática',
      playLabel: 'Reanudar presentación automática',
      pageTitle: 'Estudio IA & Pantalla Pública — Dachshund',
      pageDescription: 'Convierte una foto tuya con tu dachshund en una caricatura en tiempo real con Gemini y compártela en la Pantalla Pública.'
    }
  };

  const STYLE_KEYS = { urban: 'styleUrban', comic: 'styleComic', storybook: 'styleStorybook', neon: 'styleNeon' };
  const TOKENS_STORAGE_KEY = 'dachshund-public-tokens';

  // DOM References
  const languageButtons = [...document.querySelectorAll('.language-option')];
  const fileInput = document.querySelector('#portrait-photo');
  const uploadZone = document.querySelector('#upload-zone');
  const consentInput = document.querySelector('#photo-consent');
  const autoPublishInput = document.querySelector('#auto-publish-consent');
  const form = document.querySelector('#portrait-form');
  const uploadError = document.querySelector('#upload-error');
  const generateStatus = document.querySelector('#generate-status');
  const generateButton = document.querySelector('#generate-button');
  const generateLabel = generateButton.querySelector('[data-i18n="generate"]');
  const previewWrap = document.querySelector('#selected-photo');
  const previewImage = document.querySelector('#photo-preview');
  const photoFilename = document.querySelector('#photo-filename');
  const petNameInput = document.querySelector('#pet-name');
  const captionInput = document.querySelector('#public-caption');
  const captionCounter = document.querySelector('#caption-counter');
  const styleInput = document.querySelector('#portrait-style');
  const styleCards = [...document.querySelectorAll('.style-card')];
  const heroStyleButtons = [...document.querySelectorAll('[data-hero-style]')];
  const seasonToggle = document.querySelector('.seasonal-toggle');

  // Display / Screen tabs & stages
  const tabPublic = document.querySelector('#tab-public');
  const tabLive = document.querySelector('#tab-live');
  const panelPublic = document.querySelector('#panel-public');
  const panelLive = document.querySelector('#panel-live');
  const heroPublicCount = document.querySelector('#hero-public-count');
  const screenImage = document.querySelector('#screen-featured-image');
  const screenOriginBadge = document.querySelector('#screen-origin-badge');
  const screenStyleBadge = document.querySelector('#screen-style-badge');
  const screenTitle = document.querySelector('#screen-featured-title');
  const screenCaption = document.querySelector('#screen-featured-caption');
  const screenCounter = document.querySelector('#screen-counter');
  const screenFilmstrip = document.querySelector('#screen-filmstrip');
  const screenPlayBtn = document.querySelector('#screen-toggle-play');
  const publicStage = document.querySelector('#public-screen-stage');
  const screenAutoFill = document.querySelector('#screen-auto-fill');

  // Live generation & Before/After elements
  const resultEmpty = document.querySelector('#result-empty');
  const liveGenerating = document.querySelector('#live-generating');
  const scanSourceImage = document.querySelector('#scan-source-image');
  const scanTimer = document.querySelector('#scan-timer');
  const scanProgressFill = document.querySelector('#scan-progress-fill');
  const scanProgressPct = document.querySelector('#scan-progress-pct');
  const scanStageNote = document.querySelector('#scan-stage-note');
  const compareRevealFlash = document.querySelector('#compare-reveal-flash');
  const pipelineItems = [...document.querySelectorAll('#pipeline-steps li')];
  const resultFigure = document.querySelector('#result-figure');
  const resultImage = document.querySelector('#result-image');
  const compareBeforeImage = document.querySelector('#compare-before-image');
  const compareBeforeWrap = document.querySelector('#compare-before-wrap');
  const compareDivider = document.querySelector('#compare-divider');
  const compareRange = document.querySelector('#compare-range');
  const resultCaption = document.querySelector('#result-caption');
  const resultMetaCaption = document.querySelector('#result-meta-caption');
  const publishControls = document.querySelector('#publish-controls');
  const postPublishCaption = document.querySelector('#post-publish-caption');
  const publishNowButton = document.querySelector('#publish-now-button');
  const publishDoneRow = document.querySelector('#publish-done-row');
  const publishStatus = document.querySelector('#publish-status');

  // Community Wall
  const publicWallGrid = document.querySelector('#public-wall-grid');
  const wallFilterButtons = [...document.querySelectorAll('.wall-filter')];

  // Private Mural & Lightbox
  const muralDialog = document.querySelector('#mural-dialog');
  const muralGrid = document.querySelector('#mural-grid');
  const muralEmpty = document.querySelector('#mural-empty');
  const muralStatus = document.querySelector('#mural-status');
  const muralCount = document.querySelector('#mural-count');
  const viewerDialog = document.querySelector('#portrait-viewer');
  const viewerImage = document.querySelector('#viewer-image');
  const viewerCaption = document.querySelector('#viewer-caption');
  const viewerSubcaption = document.querySelector('#viewer-subcaption');
  const viewerThumbnails = document.querySelector('#viewer-thumbnails');
  const viewerDeleteBtn = document.querySelector('#viewer-delete-public');
  const viewerStatus = document.querySelector('#viewer-status');

  // State
  let locale = 'pt';
  let selectedFile = null;
  let previewUrl = null;
  let resultUrl = null;
  let lastGenerated = null; // { blob, dataUrl, petName, caption, style, season, publishedId }
  let publicItems = [];
  let activeScreenIndex = 0;
  let activeWallFilter = 'all';
  let screenAutoPlay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let screenTimerId = null;
  let screenHovered = false;
  let pipelineIntervalId = null;

  let muralItems = [];
  let muralThumbnailUrls = [];
  let viewerSource = 'public'; // 'public' | 'private'
  let viewerList = [];
  let viewerIndex = 0;
  let viewerTempUrls = [];

  const copy = () => COPY[locale] || COPY.pt;
  const localeFromHtml = () => {
    const lang = document.documentElement.lang.toLowerCase();
    return lang.startsWith('en') ? 'en' : lang.startsWith('es') ? 'es' : 'pt';
  };

  function setStatus(element, message, tone = '') {
    if (!element) return;
    element.textContent = message;
    element.classList.toggle('is-error', tone === 'error');
    element.classList.toggle('is-success', tone === 'success');
  }

  function loadOwnedTokens() {
    try {
      return JSON.parse(localStorage.getItem(TOKENS_STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveOwnedToken(id, token) {
    try {
      const tokens = loadOwnedTokens();
      tokens[id] = token;
      localStorage.setItem(TOKENS_STORAGE_KEY, JSON.stringify(tokens));
    } catch { /* ignore */ }
  }

  function removeOwnedToken(id) {
    try {
      const tokens = loadOwnedTokens();
      delete tokens[id];
      localStorage.setItem(TOKENS_STORAGE_KEY, JSON.stringify(tokens));
    } catch { /* ignore */ }
  }

  function styleLabel(style) {
    return copy()[STYLE_KEYS[style]] || copy().styleUrban;
  }

  function getItemTitle(item) {
    if (!item) return copy().generatedTitle;
    if (typeof item.petName === 'object') return item.petName[locale] || item.petName.pt;
    return item.petName || item.name || copy().generatedTitle;
  }

  function getItemCaption(item) {
    if (!item) return '';
    if (typeof item.caption === 'object') return item.caption[locale] || item.caption.pt;
    return item.caption || '';
  }

  function applyLocale(nextLocale, persist = true) {
    locale = COPY[nextLocale] ? nextLocale : 'pt';
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : locale;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const text = copy()[el.dataset.i18n];
      if (typeof text === 'string') el.innerHTML = text;
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      const text = copy()[el.dataset.i18nAriaLabel];
      if (text) el.setAttribute('aria-label', text);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const text = copy()[el.dataset.i18nAlt];
      if (text) el.alt = text;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const text = copy()[el.dataset.i18nPlaceholder];
      if (text) el.placeholder = text;
    });
    languageButtons.forEach(button => {
      const active = button.dataset.locale === locale;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.title = copy().pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = copy().pageDescription;
    if (persist) {
      try { localStorage.setItem('dachshund-language', locale); } catch { /* ignore */ }
    }
    document.dispatchEvent(new CustomEvent('localechange', { detail: { locale } }));
    renderPublicScreen();
    renderPublicWall();
    refreshMuralButton();
    if (viewerDialog.open) renderViewer();
  }

  languageButtons.forEach(btn => btn.addEventListener('click', () => applyLocale(btn.dataset.locale)));

  // Style card selection
  function selectStyle(styleKey, syncScreen = true) {
    const targetCard = styleCards.find(c => c.dataset.style === styleKey) || styleCards[0];
    if (!targetCard) return;
    styleCards.forEach(c => {
      const selected = c === targetCard;
      c.classList.toggle('is-selected', selected);
      c.setAttribute('aria-checked', String(selected));
    });
    styleInput.value = targetCard.dataset.style;
    if (syncScreen && !panelPublic.hidden) {
      const list = getDisplayItems();
      const matchIdx = list.findIndex(it => it.style === targetCard.dataset.style);
      if (matchIdx >= 0 && matchIdx !== activeScreenIndex) {
        activeScreenIndex = matchIdx;
        renderPublicScreen(true);
      }
    }
  }

  styleCards.forEach(card => {
    card.addEventListener('click', () => selectStyle(card.dataset.style, true));
  });

  heroStyleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = btn.dataset.heroStyle;
      switchDisplayMode('public');
      selectStyle(chosen, true);
      document.querySelector('#studio-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Caption character counter
  captionInput.addEventListener('input', () => {
    captionCounter.textContent = `${captionInput.value.length}/160`;
  });

  // Display mode tabs
  function switchDisplayMode(mode) {
    const isPublic = mode === 'public';
    tabPublic.classList.toggle('is-active', isPublic);
    tabPublic.setAttribute('aria-selected', String(isPublic));
    panelPublic.hidden = !isPublic;

    tabLive.classList.toggle('is-active', !isPublic);
    tabLive.setAttribute('aria-selected', String(!isPublic));
    panelLive.hidden = isPublic;
  }

  tabPublic.addEventListener('click', () => switchDisplayMode('public'));
  tabLive.addEventListener('click', () => switchDisplayMode('live'));

  // Before / After Slider
  function updateCompareSlider(percent) {
    const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
    compareBeforeWrap.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    compareDivider.style.left = `${clamped}%`;
  }
  compareRange.addEventListener('input', () => updateCompareSlider(compareRange.value));

  // File Selection & Drag-and-Drop
  function resetSelectedPhoto() {
    selectedFile = null;
    fileInput.value = '';
    previewWrap.hidden = true;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = null;
    previewImage.removeAttribute('src');
    photoFilename.textContent = '';
  }

  function handleSelectedFile(file) {
    setStatus(uploadError, '');
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      resetSelectedPhoto();
      setStatus(uploadError, copy().invalidPhoto, 'error');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      resetSelectedPhoto();
      setStatus(uploadError, copy().fileTooLarge, 'error');
      return;
    }
    selectedFile = file;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    previewImage.src = previewUrl;
    photoFilename.textContent = file.name || 'foto-dachshund.jpg';
    previewWrap.hidden = false;
  }

  fileInput.addEventListener('change', () => handleSelectedFile(fileInput.files?.[0]));
  document.querySelector('#clear-photo').addEventListener('click', resetSelectedPhoto);

  ['dragenter', 'dragover'].forEach(evt => {
    uploadZone.addEventListener(evt, e => {
      e.preventDefault();
      uploadZone.classList.add('is-dragover');
    });
  });
  ['dragleave', 'drop'].forEach(evt => {
    uploadZone.addEventListener(evt, e => {
      e.preventDefault();
      uploadZone.classList.remove('is-dragover');
    });
  });
  uploadZone.addEventListener('drop', e => {
    const file = e.dataTransfer?.files?.[0];
    if (file) handleSelectedFile(file);
  });

  // Image Compaction
  function loadImage(file) {
    if ('createImageBitmap' in window) return createImageBitmap(file);
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  async function compactPhoto(file) {
    const image = await loadImage(file);
    const width = image.width || image.naturalWidth;
    const height = image.height || image.naturalHeight;
    const scale = Math.min(1, 1600 / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    if (typeof image.close === 'function') image.close();
    return new Promise((resolve, reject) =>
      canvas.toBlob(val => (val ? resolve(val) : reject(new Error('encode'))), 'image/jpeg', 0.9)
    );
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error('read'));
      reader.readAsDataURL(blob);
    });
  }

  // Real-Time Pipeline Telemetry UI
  function startPipelineAnimation(sourceUrl) {
    resultEmpty.hidden = true;
    resultFigure.hidden = true;
    liveGenerating.hidden = false;
    scanSourceImage.src = sourceUrl;
    const startedAt = Date.now();
    pipelineItems.forEach((li, idx) => {
      li.classList.toggle('is-active', idx === 0);
      li.classList.remove('is-done');
    });
    scanTimer.textContent = '00:00s';
    if (scanProgressFill) scanProgressFill.style.width = '6%';
    if (scanProgressPct) scanProgressPct.textContent = '6%';
    if (scanStageNote && copy().stageNotes) scanStageNote.textContent = copy().stageNotes[0];
    clearInterval(pipelineIntervalId);
    pipelineIntervalId = setInterval(() => {
      const elapsedMs = Date.now() - startedAt;
      const elapsed = Math.floor(elapsedMs / 1000);
      scanTimer.textContent = `00:${String(elapsed).padStart(2, '0')}s`;
      const activeIdx = elapsed < 2 ? 0 : elapsed < 5 ? 1 : elapsed < 11 ? 2 : 3;
      const progress = Math.min(96, Math.round(6 + 90 * (1 - Math.exp(-elapsedMs / 7200))));
      if (scanProgressFill) scanProgressFill.style.width = `${progress}%`;
      if (scanProgressPct) scanProgressPct.textContent = `${progress}%`;
      if (scanStageNote && copy().stageNotes?.[activeIdx]) {
        scanStageNote.textContent = copy().stageNotes[activeIdx];
      }
      pipelineItems.forEach((li, idx) => {
        li.classList.toggle('is-done', idx < activeIdx);
        li.classList.toggle('is-active', idx === activeIdx);
      });
    }, 240);
  }

  function stopPipelineAnimation() {
    clearInterval(pipelineIntervalId);
    pipelineIntervalId = null;
    if (scanProgressFill) scanProgressFill.style.width = '100%';
    if (scanProgressPct) scanProgressPct.textContent = '100%';
    liveGenerating.hidden = true;
  }

  function playRevealShowcase() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (compareRevealFlash) {
      compareRevealFlash.classList.remove('is-flashing');
      void compareRevealFlash.offsetWidth;
      compareRevealFlash.classList.add('is-flashing');
    }
    let frame = 0;
    const keyframes = [0, 8, 22, 38, 46, 36, 22, 12];
    const sweep = setInterval(() => {
      if (frame >= keyframes.length) {
        clearInterval(sweep);
        return;
      }
      compareRange.value = String(keyframes[frame]);
      updateCompareSlider(keyframes[frame]);
      frame++;
    }, 75);
  }

  // Public Gallery Feed (Server SQLite + Curated Studio Samples)
  function getDisplayItems() {
    return [...publicItems, ...SHOWCASE_SAMPLES];
  }

  async function fetchPublicGallery() {
    try {
      const res = await fetch('/api/gallery?limit=48', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.items)) {
        publicItems = data.items;
        if (activeScreenIndex >= getDisplayItems().length) activeScreenIndex = 0;
        renderPublicScreen();
        renderPublicWall();
      }
    } catch {
      // Keep existing items + curated samples
    }
  }

  function restartAutoProgressBar() {
    if (!screenAutoFill) return;
    screenAutoFill.classList.remove('is-running');
    void screenAutoFill.offsetWidth;
    if (screenAutoPlay && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      screenAutoFill.classList.add('is-running');
    }
  }

  function renderPublicScreen(animate = false) {
    const list = getDisplayItems();
    if (!list.length) return;
    if (heroPublicCount) heroPublicCount.textContent = String(list.length);
    if (activeScreenIndex >= list.length || activeScreenIndex < 0) activeScreenIndex = 0;
    const item = list[activeScreenIndex];

    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      screenImage.classList.remove('is-switching');
      void screenImage.offsetWidth;
      screenImage.classList.add('is-switching');
    }
    screenImage.onerror = () => {
      if (item.fallbackUrl && screenImage.src !== item.fallbackUrl) screenImage.src = item.fallbackUrl;
    };
    screenImage.src = item.imageUrl;
    screenImage.alt = getItemTitle(item);
    screenTitle.textContent = getItemTitle(item);
    const cap = getItemCaption(item);
    screenCaption.textContent = cap || styleLabel(item.style);
    screenOriginBadge.textContent = item.sample ? copy().badgeShowcase : copy().badgeCommunity;
    screenOriginBadge.classList.toggle('screen-badge-community', !item.sample);
    screenStyleBadge.textContent = styleLabel(item.style);
    screenCounter.textContent = `${activeScreenIndex + 1} / ${list.length}`;
    restartAutoProgressBar();

    screenPlayBtn.textContent = screenAutoPlay ? '❚❚' : '▶';
    screenPlayBtn.setAttribute('aria-label', screenAutoPlay ? copy().pauseLabel : copy().playLabel);

    screenFilmstrip.replaceChildren();
    list.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filmstrip-tile${idx === activeScreenIndex ? ' is-current' : ''}`;
      btn.setAttribute('aria-label', `${getItemTitle(entry)} (${idx + 1}/${list.length})`);
      const img = document.createElement('img');
      img.src = entry.imageUrl;
      img.alt = '';
      img.loading = 'lazy';
      img.onerror = () => {
        if (entry.fallbackUrl) img.src = entry.fallbackUrl;
      };
      btn.append(img);
      btn.addEventListener('click', () => {
        activeScreenIndex = idx;
        renderPublicScreen(true);
      });
      screenFilmstrip.append(btn);
    });
  }

  function renderPublicWall() {
    const all = getDisplayItems();
    const filtered = activeWallFilter === 'all' ? all : all.filter(it => it.style === activeWallFilter);
    publicWallGrid.replaceChildren();

    if (!filtered.length) {
      const empty = document.createElement('p');
      empty.className = 'studio-status';
      empty.textContent = copy().noFilterMatch;
      publicWallGrid.append(empty);
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('article');
      card.className = 'public-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', getItemTitle(item));

      const media = document.createElement('div');
      media.className = 'public-card-media';
      const img = document.createElement('img');
      img.src = item.imageUrl;
      img.alt = getItemTitle(item);
      img.loading = 'lazy';
      img.onerror = () => {
        if (item.fallbackUrl) img.src = item.fallbackUrl;
      };

      const badges = document.createElement('div');
      badges.className = 'public-card-badges';
      const origin = document.createElement('span');
      origin.className = `screen-badge${item.sample ? '' : ' screen-badge-community'}`;
      origin.textContent = item.sample ? copy().badgeShowcase : copy().badgeCommunity;
      const st = document.createElement('span');
      st.className = 'screen-badge';
      st.textContent = styleLabel(item.style);
      badges.append(origin, st);
      media.append(img, badges);

      const body = document.createElement('div');
      body.className = 'public-card-body';
      const title = document.createElement('h3');
      title.className = 'public-card-title';
      title.textContent = getItemTitle(item);
      body.append(title);

      const capText = getItemCaption(item);
      if (capText) {
        const cap = document.createElement('p');
        cap.className = 'public-card-caption';
        cap.textContent = `“${capText}”`;
        body.append(cap);
      }

      const foot = document.createElement('div');
      foot.className = 'public-card-foot';
      foot.innerHTML = `<span>${copy().openFull}</span>`;
      body.append(foot);

      card.append(media, body);
      const openCard = () => {
        const fullIdx = all.findIndex(x => x.id === item.id);
        openPublicLightbox(fullIdx >= 0 ? fullIdx : 0);
      };
      card.addEventListener('click', openCard);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCard();
        }
      });
      publicWallGrid.append(card);
    });
  }

  function stepScreen(delta) {
    const list = getDisplayItems();
    if (!list.length) return;
    activeScreenIndex = (activeScreenIndex + delta + list.length) % list.length;
    renderPublicScreen(true);
  }

  document.querySelector('#screen-prev').addEventListener('click', () => stepScreen(-1));
  document.querySelector('#screen-next').addEventListener('click', () => stepScreen(1));
  screenPlayBtn.addEventListener('click', () => {
    screenAutoPlay = !screenAutoPlay;
    renderPublicScreen();
    restartScreenTimer();
  });
  document.querySelector('#screen-open-lightbox').addEventListener('click', () => openPublicLightbox(activeScreenIndex));
  publicStage.addEventListener('mouseenter', () => { screenHovered = true; });
  publicStage.addEventListener('mouseleave', () => { screenHovered = false; });

  function restartScreenTimer() {
    clearInterval(screenTimerId);
    if (!screenAutoPlay) return;
    screenTimerId = setInterval(() => {
      if (!document.hidden && !screenHovered && !panelPublic.hidden && !viewerDialog.open) {
        stepScreen(1);
      }
    }, 6500);
  }

  wallFilterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      wallFilterButtons.forEach(b => b.classList.toggle('is-active', b === btn));
      activeWallFilter = btn.dataset.filter;
      renderPublicWall();
    });
  });

  // Publish to Public Gallery (Explicit Consent)
  async function publishToPublicGallery(captionText) {
    if (!lastGenerated || lastGenerated.publishedId) return null;
    publishNowButton.disabled = true;
    publishNowButton.textContent = copy().publishingBtn;
    setStatus(publishStatus, '');
    try {
      const response = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl: lastGenerated.dataUrl,
          petName: lastGenerated.petName,
          caption: (captionText || '').trim(),
          style: lastGenerated.style,
          season: lastGenerated.season,
          publicConsent: true
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok || !payload.item) {
        throw new Error(payload.error === 'rate_limited' ? copy().rateLimited : copy().publishError);
      }
      lastGenerated.publishedId = payload.item.id;
      if (payload.deleteToken) saveOwnedToken(payload.item.id, payload.deleteToken);
      publishControls.hidden = true;
      publishDoneRow.hidden = false;
      setStatus(publishStatus, copy().publishSuccess, 'success');
      await fetchPublicGallery();
      activeScreenIndex = 0;
      renderPublicScreen();
      return payload.item;
    } catch (err) {
      setStatus(publishStatus, err.message || copy().publishError, 'error');
      return null;
    } finally {
      publishNowButton.disabled = false;
      publishNowButton.textContent = copy().publishNowBtn;
    }
  }

  publishNowButton.addEventListener('click', () => publishToPublicGallery(postPublishCaption.value));
  document.querySelector('#view-on-public-btn').addEventListener('click', () => {
    activeScreenIndex = 0;
    renderPublicScreen();
    switchDisplayMode('public');
  });

  // Real-Time Generation Submit
  form.addEventListener('submit', async event => {
    event.preventDefault();
    setStatus(uploadError, '');
    setStatus(generateStatus, '');
    setStatus(publishStatus, '');
    if (!selectedFile) return setStatus(uploadError, copy().choosePhoto, 'error');
    if (!consentInput.checked) return setStatus(generateStatus, copy().consentRequired, 'error');

    generateButton.disabled = true;
    generateLabel.textContent = copy().generating;
    setStatus(generateStatus, copy().preparing);
    switchDisplayMode('live');
    startPipelineAnimation(previewUrl);

    try {
      const compacted = await compactPhoto(selectedFile);
      const photoDataUrl = await blobToDataUrl(compacted);
      const holidayActive = document.documentElement.classList.contains('holiday-season') && !seasonToggle.hidden;
      const chosenStyle = styleInput.value || 'urban';

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          photoDataUrl,
          style: chosenStyle,
          holidayOptIn: holidayActive
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const msg =
          payload.error === 'gemini_not_configured'
            ? copy().serverUnavailable
            : payload.error === 'rate_limited'
              ? copy().rateLimited
              : copy().generationFailed;
        throw new Error(msg);
      }

      const dataUrl = payload.dataUrl;
      if (!dataUrl || !/^data:image\/(?:jpeg|png|webp);base64,/.test(dataUrl)) {
        throw new Error(copy().generationFailed);
      }

      const imageBlob = await (await fetch(dataUrl)).blob();
      const petName = petNameInput.value.trim();
      const caption = captionInput.value.trim();
      const season = holidayActive ? 'holiday' : 'classic';

      lastGenerated = {
        blob: imageBlob,
        dataUrl,
        petName,
        caption,
        style: chosenStyle,
        season,
        publishedId: null
      };

      stopPipelineAnimation();
      if (resultUrl) URL.revokeObjectURL(resultUrl);
      resultUrl = URL.createObjectURL(imageBlob);
      resultImage.src = resultUrl;
      compareBeforeImage.src = previewUrl;
      compareRange.value = '0';
      updateCompareSlider(0);
      resultCaption.textContent = petName || copy().generatedTitle;
      resultMetaCaption.textContent = `${styleLabel(chosenStyle)}${caption ? ` · “${caption}”` : ''}`;
      postPublishCaption.value = caption;
      publishControls.hidden = false;
      publishDoneRow.hidden = true;
      resultFigure.hidden = false;
      resultEmpty.hidden = true;
      playRevealShowcase();

      // Save to private local IndexedDB mural
      let savedPrivate = false;
      try {
        await storePortrait({
          id: `portrait-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: petName || copy().generatedTitle,
          caption,
          style: chosenStyle,
          imageBlob,
          createdAt: Date.now(),
          locale,
          season
        });
        savedPrivate = true;
        await loadMural();
      } catch { /* keep memory copy */ }

      // Optional auto-publish if user explicitly opted in
      if (autoPublishInput.checked) {
        const published = await publishToPublicGallery(caption);
        setStatus(generateStatus, published ? copy().savedAndPublished : copy().saved, 'success');
      } else {
        setStatus(generateStatus, savedPrivate ? copy().saved : copy().savedMemoryOnly, 'success');
      }
    } catch (error) {
      stopPipelineAnimation();
      if (!lastGenerated) resultEmpty.hidden = false;
      else resultFigure.hidden = false;
      const known = [copy().serverUnavailable, copy().rateLimited, copy().generationFailed];
      const msg = known.includes(error.message)
        ? error.message
        : ['decode', 'encode', 'read'].includes(error.message)
          ? copy().photoDecodeFailed
          : copy().generationFailed;
      setStatus(generateStatus, msg, 'error');
    } finally {
      generateButton.disabled = false;
      generateLabel.textContent = copy().generate;
    }
  });

  // IndexedDB Private Mural
  function openDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('indexeddb'));
      const req = indexedDB.open('dachshund-portrait-mural', 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('portraits')) db.createObjectStore('portraits', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('indexeddb'));
    });
  }

  async function storePortrait(item) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('portraits', 'readwrite');
      tx.objectStore('portraits').put(item);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { const err = tx.error; db.close(); reject(err || new Error('write')); };
    });
  }

  async function getPortraits() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const req = db.transaction('portraits', 'readonly').objectStore('portraits').getAll();
      req.onsuccess = () => {
        const rows = req.result || [];
        db.close();
        resolve(rows.sort((a, b) => b.createdAt - a.createdAt));
      };
      req.onerror = () => { const err = req.error; db.close(); reject(err || new Error('read')); };
    });
  }

  async function clearPortraits() {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('portraits', 'readwrite');
      tx.objectStore('portraits').clear();
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { const err = tx.error; db.close(); reject(err || new Error('clear')); };
    });
  }

  function revokeMuralUrls() {
    muralThumbnailUrls.forEach(u => URL.revokeObjectURL(u));
    muralThumbnailUrls = [];
  }

  function revokeViewerUrls() {
    viewerTempUrls.forEach(u => URL.revokeObjectURL(u));
    viewerTempUrls = [];
  }

  function refreshMuralButton() {
    const n = muralItems.length;
    muralCount.textContent = String(n);
    document.querySelector('#open-mural').setAttribute(
      'aria-label',
      `${copy().muralButton} · ${n === 1 ? copy().countOne : copy().countMany(n)}`
    );
  }

  function renderMural() {
    revokeMuralUrls();
    muralGrid.replaceChildren();
    muralEmpty.hidden = muralItems.length > 0;
    muralItems.forEach((item, index) => {
      const url = URL.createObjectURL(item.imageBlob);
      muralThumbnailUrls.push(url);
      const btn = document.createElement('button');
      btn.className = 'mural-thumbnail';
      btn.type = 'button';
      btn.dataset.id = item.id;
      btn.setAttribute('aria-label', `${copy().itemAlt} ${index + 1}`);
      const img = document.createElement('img');
      img.src = url;
      img.alt = item.name || copy().generatedTitle;
      img.loading = 'lazy';
      const cap = document.createElement('span');
      cap.textContent = item.name || copy().generatedTitle;
      btn.append(img, cap);
      muralGrid.append(btn);
    });
    refreshMuralButton();
  }

  async function loadMural() {
    try { muralItems = await getPortraits(); }
    catch { muralItems = []; }
    renderMural();
  }

  // Save & Share helpers (work for both Blob and URL)
  async function itemToBlob(item) {
    if (!item) return null;
    if (item.imageBlob) return item.imageBlob;
    if (item.blob) return item.blob;
    if (item.imageUrl) {
      const res = await fetch(item.imageUrl);
      if (!res.ok) throw new Error('fetch');
      return res.blob();
    }
    return null;
  }

  function saveBlob(blob) {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = copy().downloadName;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  async function shareBlob(blob, statusEl) {
    if (!blob) return;
    const file = new File([blob], copy().downloadName, { type: blob.type || 'image/jpeg' });
    try {
      if (!navigator.share || !navigator.canShare?.({ files: [file] })) {
        setStatus(statusEl, copy().shareUnsupported);
        return;
      }
      await navigator.share({ files: [file], title: copy().generatedTitle, text: copy().footerCopy });
      setStatus(statusEl, copy().shared, 'success');
    } catch (error) {
      setStatus(statusEl, error.name === 'AbortError' ? copy().shareCancelled : copy().shareFailed);
    }
  }

  document.querySelector('#result-download').addEventListener('click', () => saveBlob(lastGenerated?.blob));
  document.querySelector('#result-share').addEventListener('click', () => shareBlob(lastGenerated?.blob, generateStatus));

  // Private Mural Dialog
  document.querySelector('#open-mural').addEventListener('click', () => {
    if (!muralDialog.open) muralDialog.showModal();
  });
  document.querySelector('#close-mural').addEventListener('click', () => muralDialog.close());
  muralDialog.addEventListener('click', e => { if (e.target === muralDialog) muralDialog.close(); });

  document.querySelector('#clear-mural').addEventListener('click', async () => {
    if (!muralItems.length || !window.confirm(copy().deleteConfirm)) return;
    try {
      await clearPortraits();
      muralItems = [];
      renderMural();
      setStatus(muralStatus, copy().deleted, 'success');
    } catch {
      setStatus(muralStatus, copy().localStorageOnly);
    }
  });

  // Unified Full-Screen Lightbox Carousel
  function openPublicLightbox(index) {
    viewerSource = 'public';
    viewerList = getDisplayItems();
    viewerIndex = Math.max(0, Math.min(index, viewerList.length - 1));
    renderViewer();
    if (!viewerDialog.open) viewerDialog.showModal();
  }

  function openPrivateLightbox(index) {
    viewerSource = 'private';
    viewerList = muralItems;
    viewerIndex = Math.max(0, Math.min(index, viewerList.length - 1));
    renderViewer();
    if (!viewerDialog.open) viewerDialog.showModal();
  }

  function resolveViewerUrl(item) {
    if (item.imageBlob) {
      const url = URL.createObjectURL(item.imageBlob);
      viewerTempUrls.push(url);
      return url;
    }
    return item.imageUrl;
  }

  function renderViewer() {
    if (!viewerList.length) {
      viewerDialog.close();
      return;
    }
    revokeViewerUrls();
    const item = viewerList[viewerIndex];
    if (!item) return;

    viewerImage.onerror = () => {
      if (item.fallbackUrl) viewerImage.src = item.fallbackUrl;
    };
    viewerImage.src = resolveViewerUrl(item);
    viewerCaption.textContent = `${copy().imageNumber(viewerIndex, viewerList.length)} · ${getItemTitle(item)}`;
    const sub = getItemCaption(item);
    viewerSubcaption.textContent = sub ? `“${sub}” · ${styleLabel(item.style)}` : styleLabel(item.style);

    const ownedTokens = loadOwnedTokens();
    const canDeletePublic = viewerSource === 'public' && !item.sample && Boolean(ownedTokens[item.id]);
    viewerDeleteBtn.hidden = !canDeletePublic;

    viewerThumbnails.replaceChildren();
    viewerList.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `viewer-thumbnail${idx === viewerIndex ? ' is-current' : ''}`;
      btn.setAttribute('aria-label', copy().imageNumber(idx, viewerList.length));
      const img = document.createElement('img');
      img.src = resolveViewerUrl(entry);
      img.alt = '';
      img.onerror = () => { if (entry.fallbackUrl) img.src = entry.fallbackUrl; };
      btn.append(img);
      btn.addEventListener('click', () => { viewerIndex = idx; renderViewer(); });
      viewerThumbnails.append(btn);
    });
    setStatus(viewerStatus, '');
  }

  muralGrid.addEventListener('click', e => {
    const btn = e.target.closest('.mural-thumbnail');
    if (!btn) return;
    const idx = muralItems.findIndex(it => it.id === btn.dataset.id);
    if (idx >= 0) openPrivateLightbox(idx);
  });

  document.querySelector('#viewer-previous').addEventListener('click', () => {
    if (!viewerList.length) return;
    viewerIndex = (viewerIndex - 1 + viewerList.length) % viewerList.length;
    renderViewer();
  });
  document.querySelector('#viewer-next').addEventListener('click', () => {
    if (!viewerList.length) return;
    viewerIndex = (viewerIndex + 1) % viewerList.length;
    renderViewer();
  });
  document.querySelector('#close-viewer').addEventListener('click', () => viewerDialog.close());
  viewerDialog.addEventListener('click', e => { if (e.target === viewerDialog) viewerDialog.close(); });
  viewerDialog.addEventListener('close', () => {
    viewerImage.removeAttribute('src');
    revokeViewerUrls();
  });

  document.addEventListener('keydown', e => {
    if (!viewerDialog.open || !viewerList.length) return;
    if (e.key === 'ArrowLeft') {
      viewerIndex = (viewerIndex - 1 + viewerList.length) % viewerList.length;
      renderViewer();
    } else if (e.key === 'ArrowRight') {
      viewerIndex = (viewerIndex + 1) % viewerList.length;
      renderViewer();
    }
  });

  document.querySelector('#viewer-download').addEventListener('click', async () => {
    try { saveBlob(await itemToBlob(viewerList[viewerIndex])); }
    catch { setStatus(viewerStatus, copy().shareFailed, 'error'); }
  });
  document.querySelector('#viewer-share').addEventListener('click', async () => {
    try { await shareBlob(await itemToBlob(viewerList[viewerIndex]), viewerStatus); }
    catch { setStatus(viewerStatus, copy().shareFailed, 'error'); }
  });

  viewerDeleteBtn.addEventListener('click', async () => {
    const item = viewerList[viewerIndex];
    if (!item || item.sample) return;
    const token = loadOwnedTokens()[item.id];
    if (!token || !window.confirm(copy().removePublicConfirm)) return;
    try {
      const res = await fetch(`/api/gallery/${encodeURIComponent(item.id)}`, {
        method: 'DELETE',
        headers: { 'X-Delete-Token': token }
      });
      if (!res.ok) throw new Error('delete');
      removeOwnedToken(item.id);
      if (lastGenerated?.publishedId === item.id) {
        lastGenerated.publishedId = null;
        publishControls.hidden = false;
        publishDoneRow.hidden = true;
      }
      await fetchPublicGallery();
      viewerList = getDisplayItems();
      viewerIndex = Math.min(viewerIndex, Math.max(0, viewerList.length - 1));
      renderViewer();
      setStatus(viewerStatus, copy().removedPublic, 'success');
    } catch {
      setStatus(viewerStatus, copy().removePublicError, 'error');
    }
  });

  // Boot
  let savedLocale = null;
  try { savedLocale = localStorage.getItem('dachshund-language'); } catch { /* ignore */ }
  applyLocale(new URLSearchParams(location.search).get('lang') || savedLocale || localeFromHtml(), false);
  loadMural();
  fetchPublicGallery();
  restartScreenTimer();
  setInterval(() => {
    if (!document.hidden) fetchPublicGallery();
  }, 45000);
})();
