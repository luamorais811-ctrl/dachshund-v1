# Arquitetura e direção visual

## Produto e limites

Site editorial responsivo sobre dachshunds, com páginas para o guia da raça e para um ateliê de caricaturas. As duas páginas oferecem português brasileiro, inglês e espanhol, tema natalino opcional durante a janela anual e crédito centralizado para Luana Morais de Almeida com link do LinkedIn.

## Direção visual

**Movimento:** minimalismo editorial premium com identidade própria para o dachshund. Usa princípios gerais de clareza, legibilidade, consistência e acabamento associados a produtos digitais Apple, sem copiar seus layouts, ativos ou identidade visual.

**Princípios:** hierarquia clara; imagens com presença e recortes deliberados; superfícies limpas e respiro; contraste acessível; interação previsível e movimento discreto.

**Paleta:** alto contraste editorial — na página inicial, superfícies quentes em pedra/marfim alternadas com blocos escuros em verde-pinho profundo (`#172b23`), obsidiana (`#0d1713`), dourado champanhe (`#e7c082`) e terracota (`#d47a55`); no Ateliê IA (`caricatura.html`), estética de estúdio noturno em obsidiana, vidro fosco, LED esmeralda ao vivo (`#41e29d`) e moldura metálica de ecrã; o Natal opt-in acrescenta aura carmim festiva, brilho dourado e neve sutil.

**Layout:** cabeçalho compacto com idioma e controle sazonal; abertura em Ecrã Cinematográfico com dachshund raro emergindo em foco e informações sobrepostas; arquitetura de múltiplos ecrãs ao longo de toda a página inicial (Hero Ecrã, Ecrã de Variedades interativo, Ecrã Preventivo de Saúde/IVDD, Ecrã Vitrine das 19 pelagens com 10 cores raras, Mini Ecrã Público do Ateliê IA e Ecrã Biológico de Idade & Momento em duas colunas com console esquerdo e monitor com base à direita). O ateliê (`/caricatura.html`) mantém área de trabalho escura em duas colunas com Ecrã Público ao vivo e comparador Antes/Depois.

**Elementos assinatura:** wordmark “Dachshund.”, botões em cápsula, fotografia editorial, contorno arredondado e pequenos detalhes de pata/aventura.

**Interação:** localização sincronizada via `localStorage` e parâmetro `lang`; idade calculada no navegador; upload consentido; geração por endpoint Python; mural em IndexedDB; visualizador acessível com miniaturas, setas e gesto lateral; download e compartilhamento; botão sazonal sem persistência.

**Animação:** abertura cinematográfica `heroRareEmerge` (foco e escala suaves do dachshund raro com brilho diagonal sutil e entrada escalonada dos textos sobrepostos), transições fluidas nos ecrãs de variedades e pelagens, totalmente desativadas sob `prefers-reduced-motion`. O tema sazonal usa acentos alegres sem esconder conteúdo ou interferir na leitura.

**Essência:** guia editorial acolhedor e ateliê para celebrar a convivência com dachshunds. Personalidade curiosa, afetuosa e confiável.

## Arquitetura técnica

Frontend sem framework, em HTML, CSS e JavaScript nativos dentro de `public/`. `index.html` é a página editorial e `caricatura.html` é o ateliê. `site.js` traduz a home; `seasonal-theme.js` controla a personalização sazonal; `age-calculator.js` calcula idade e marcos; `age-profile.js` administra o perfil; `portrait-studio.js` gerencia envio, mural, carrossel, compartilhamento e localização do ateliê.

`server.py` usa a biblioteca padrão do Python + `sqlite3` para servir os arquivos de `public/` e fornecer `/api/health`, `/api/generate`, `GET/POST /api/gallery`, `GET /api/gallery/image/<arquivo>` e `DELETE /api/gallery/<id>`. O backend gera caricaturas em tempo real com Gemini Nano Banana 3 (via ImageService no ambiente Manus e fallback automático via SDK `google-genai` com `GEMINI_API_KEY` localmente no VS Code), sem nunca expor credenciais ao navegador.

As fotos originais são reduzidas no navegador antes do envio e nunca são gravadas em disco. A caricatura gerada vai automaticamente para o mural privado (IndexedDB) e, mediante consentimento explícito do usuário, pode ser publicada no Ecrã Público geral (com nome e legenda opcional sanitizada em `data/public_gallery.db` e `data/gallery_uploads/`), recebendo um token SHA-256 para exclusão posterior pelo mesmo navegador.

## Regras do produto

O perfil de idade é calculado localmente. Dados só são guardados por escolha explícita; uma URL compartilhável contém nome e data apenas após solicitação da pessoa. O cálculo não impõe limite máximo de idade e rejeita datas futuras.

O Natal é opt-in e disponível entre 3 e 26 de dezembro, inclusive, no fuso `America/Sao_Paulo`. A escolha não persiste entre visitas. O servidor aplica a mesma janela antes de inserir instruções natalinas à geração.

A solicitação urbana usa apenas princípios visuais gerais de capas de jogos de ação em mundo aberto. Não pede logotipos, personagens reconhecíveis, textos, armas, violência ou reprodução exata de uma franquia.

## Desenvolvimento e publicação

Execute `python server.py --host 127.0.0.1 --port 3000` após instalar `requirements.txt` e configurar `.env`. O `public/manus-routes.json` registra as páginas para a prévia do projeto. Hospedagem estática isolada não executa o backend; a geração exige um ambiente Python com o segredo `GEMINI_API_KEY` configurado como variável de ambiente. Não commitar `.env`.

## Verificação

Os testes Python cobrem validação de imagem, janela natalina, construção de prompt e limite de requisições. Os testes Node cobrem cálculo de idade e disponibilidade do tema sazonal. A verificação manual inclui ambas as páginas nos três idiomas, o campo de data em viewport móvel e as rotas do servidor.
