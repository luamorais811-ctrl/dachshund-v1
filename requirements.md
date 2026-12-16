# Requisitos do produto

## Objetivo

Manter um site editorial premium e responsivo sobre dachshunds e acrescentar um ateliê que transforme, com consentimento, uma foto da pessoa com o pet em uma caricatura original. Disponibilizar português brasileiro, inglês e espanhol em todas as páginas e controles.

## Página editorial

- Abrir a página inicial com um Ecrã Cinematográfico exibindo um dachshund raro (Isabella & Canela Dapple de pelo longo) emergindo progressivamente em foco enquanto as informações e CTAs se sobrepõem, respeitando `prefers-reduced-motion`.
- Aplicar estética de Ecrã interativo ao longo de toda a página inicial: Hero Ecrã, Ecrã de Variedades (`#variedades`), Ecrã Preventivo de Saúde & Coluna (`#saude`), Ecrã Vitrine das 19 Pelagens (`#galeria`), Mini Ecrã Público do Ateliê IA (`#retratos`) e Ecrã Biológico de Idade & Momento (`#idade`).
- Expandir a galeria de variedades/cores com 10 novas fotos de pelagens raras e lindas (`gallery/10.webp` a `gallery/19.webp`), totalizando 19 retratos navegáveis com filtros (`Raras (10)`, `Dapple`, `Diluídas`, `Creme`, `Pelo duro`, `Clássicas`), projeção no ecrã e reprodução automática com pausa.
- Transformar “Descubra a idade do seu cão e o momento” em um Ecrã Biológico interativo atualizado com 6 janelas detalhadas de vida (Neonatal, Socialização, Crescimento, Adulto Jovem, Adulto Maduro e Cuidado Sênior), estimativa educativa em anos humanos, telemetria em 4 pilares (Coluna/IVDD, Nutrição/Peso ideal, Veterinário/Prevenção e Mente/Enriquecimento), presets rápidos, total de dias completos e próximo marco mensal.
- Localizar texto, rótulos, mensagens, metadados e controles em PT-BR, EN e ES.
- Manter a opção de lembrar o perfil somente mediante consentimento e gerar URL compartilhável somente após clique explícito. A URL inclui nome e data.
- Manter o crédito centralizado “Desenvolvido por Luana Morais de Almeida” e o link do LinkedIn no rodapé.

## Ateliê de caricaturas

- Oferecer página própria (`caricatura.html`) com estética escura de estúdio de alta tecnologia, upload de foto da pessoa com o dachshund ou somente do dachshund, consentimento explícito antes de enviar, 4 estilos selecionáveis (`urban`, `comic`, `storybook`, `neon`), geração IA em tempo real com telemetria de progresso e comparador interativo Antes & Depois.
- Exibir um Ecrã interativo ao vivo ao lado do console de criação, com modo “Ecrã público” (vitrine geral rotativa + faixa de miniaturas com ampliação ao aproximar) e modo “Minha criação”, além de um Mural Público completo com filtro por estilo e visualização em tela cheia.
- Permitir publicar a caricatura gerada no Ecrã Público geral mediante consentimento explícito, com legenda opcional (até 160 caracteres) e opção de remover a própria publicação pelo mesmo navegador.
- Enriquecer a página inicial com maior contraste visual (menos áreas brancas contínuas), novas fotografias editoriais em `public/images/studio/` e um Mini Ecrã Público ao vivo na seção do Ateliê.
- Gerar uma caricatura original, preservando as características reconhecíveis da pessoa e do pet. O estilo urbano pode evocar em termos gerais capas cinematográficas de jogos, sem copiar franquias, logos, personagens ou arte protegida.
- Redimensionar a imagem no navegador e validar tipo e tamanho no backend antes de chamar a Gemini API.
- Guardar automaticamente a imagem gerada em IndexedDB no aparelho e navegador atuais. Não guardar a foto original em disco no servidor.
- Exibir o mural em painel sobreposto; permitir selecionar miniaturas, abrir a imagem ampliada, navegar lateralmente e usar setas do teclado.
- Disponibilizar salvar e compartilhamento nativo quando compatível e ação explícita para apagar o mural.
- Mostrar estado de carregamento, erro, sucesso e quantidade do mural em regiões acessíveis.

## Idiomas e sazonalidade

- Toda a interface da home e do ateliê deve oferecer PT-BR, inglês e espanhol.
- O idioma deve considerar `?lang=` e a preferência existente no navegador, com PT-BR como padrão.
- A edição natalina começa desligada. De 3 a 26 de dezembro, inclusive, todos os anos, também em 2026, mostrar botão opt-in junto aos idiomas; fora dessa janela, ocultá-lo.
- Calcular a janela no fuso `America/Sao_Paulo`. Não guardar a escolha entre visitas.
- A mesma janela vale para acrescentar detalhes natalinos ao prompt Gemini. Não gerar conteúdo sazonal fora da janela.

## Privacidade e segurança

- Nunca incluir `GEMINI_API_KEY` no frontend ou em arquivos versionados.
- O usuário deve consentir antes da transmissão da imagem ao serviço Gemini.
- Informar que a foto é enviada ao Google Gemini após o consentimento; a aplicação não persiste o original no servidor.
- Guardar caricaturas apenas no IndexedDB local, sem sincronização; permitir apagar. A limpeza de dados do navegador pode remover o mural.
- Limitar tipos e tamanhos aceitos, aplicar limite de solicitações e evitar registrar corpos, prompt ou chaves.
- O link compartilhável do perfil expõe nome e data na URL; indicar isso antes de compartilhar.

## Setup e entrega

- Usar HTML, CSS e JavaScript sem framework; backend Python executável localmente.
- Documentar árvore de arquivos, criação de pastas no VS Code, Python virtualenv, `requirements.txt`, `.env`, testes e extensões recomendadas.
- Hospedagem estática isolada não é suficiente para executar `/api/generate`; explicar necessidade de backend Python com segredo protegido.
- Entregar arquivos e imagens individualmente, sem arquivo ZIP.

## Tema e direção visual

- Clássico premium como padrão; clareza e acabamento refinados sem reproduzir marcas ou ativos Apple.
- Tema natalino mais alegre, opt-in, com contraste legível e movimento reduzido quando solicitado pelo sistema.
- Corrigir o controle de data do perfil para caber no cartão em iPhone, preservar o seletor nativo e evitar overflow horizontal.

## Restrições editoriais

- Conteúdo de saúde é educativo e não substitui veterinário.
- Não apresentar cor, marca de ração ou idade fixa de castração como recomendação universal.
- Distinguir correlação de causalidade e não alegar credenciais ou autoria não informadas.
