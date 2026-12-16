# Requisitos do produto

## Objetivo

Entregar um aplicativo web editorial e comercial nível ouro sobre a raça Dachshund, combinando autoridade educativa, vitrine interativa de pelagens raras, perfil biológico animado de idade e comportamento, ateliê de caricaturas com IA em tempo real e um Concierge Comercial de reserva de filhotes pronto para demonstração e venda a canis (white-label). Disponibilizar português brasileiro (padrão), inglês e espanhol em todas as páginas e controles.

## Página editorial e comercial (`public/index.html`)

- Abrir a página inicial com um Ecrã Cinematográfico exibindo o Dachshund raro de **pelo curto branco com olhos azuis** (`hero-white-blue-eyes.webp`) emergindo progressivamente em foco enquanto as informações e CTAs se sobrepõem, respeitando `prefers-reduced-motion`.
- Aplicar estética de Ecrã interativo ao longo de toda a página inicial: Hero Ecrã, Ecrã de Variedades (`#variedades`), Ecrã Preventivo de Saúde & Coluna (`#saude`), Ecrã Vitrine das **39 Pelagens** (`#galeria`), Mini Ecrã Público do Ateliê IA (`#retratos`), Ecrã Biológico de Idade & Comportamento do Momento (`#idade`) e Ecrã Concierge Comercial de Filhotes (`#contato-canil`).
- Expandir a galeria de pelagens para **39 retratos fotorrealistas** (`gallery/01.webp` a `gallery/39.webp`), incluindo o Branco Olhos Azuis (`20.webp`), 10 modelos Piebald (`14`, `21`–`29`) e ampla variedade de cores no Pelo Curto (`30`–`39`), com filtros (`Todas (39)`, `Raras (28)`, `Piebald (10)`, `Pelo curto (29)`, `Dapple`, `Diluições`, `Creme`, `Pelo duro`), projeção no ecrã e **Lightbox em tela cheia** (`#coat-lightbox`) com botão de interesse conectado ao Concierge.
- Enriquecer o Ecrã Biológico de Idade (`#idade`) com **scanner animado de leitura**, 4 presets rápidos (`Filhote · 4m`, `Jovem · 1a 6m`, `Adulto · 3a`, `Sênior · 9a`), contagem numérica progressiva e painel animado **Comportamento & Energia do Momento** (humor, resumo comportamental, 4 medidores luminosos animados — Energia, Curiosidade/Faro, Apego/Vínculo e Atenção à Coluna IVDD — e 3 sinais típicos da fase), além da telemetria de cuidados e próximo marco mensal.
- Substituir a antiga seção de newsletter/e-mail pelo **Concierge Comercial `#contato-canil`** (“Entre em contato para ter seu amigo de 4 patas”), em formato white-label com nome fictício personalizável (`Canil Casa Teckel` em `KENNEL_BRAND` no topo de `public/site.js`), **sem exibir preços ou valores**, demonstrando a jornada real de um interessado em adquirir um Dachshund: 4 diferenciais do canil, 3 cards clicáveis de ninhadas/disponibilidade, formulário expansível com envio real para `POST /api/leads` (gerando protocolo `#CT-YYYY-XXXX`), botão direto para WhatsApp com resumo pronto, copiar resumo e botão flutuante discreto no canto inferior esquerdo.
- Garantir **zero deslizamento horizontal no celular** (mobile `scrollWidth <= innerWidth`), preservando a correção da caixa de data no iPhone e a rolagem vertical fluida.
- Localizar texto, rótulos, mensagens, metadados, Lightbox, comportamento e Concierge em PT-BR, EN e ES.
- Manter a opção de lembrar o perfil de idade somente mediante consentimento e gerar URL compartilhável somente após clique explícito.
- Manter o crédito centralizado “Desenvolvido por Luana Morais de Almeida” com ícone e link para o LinkedIn no rodapé de todas as páginas.

## Ateliê de caricaturas (`public/caricatura.html`)

- Exibir **4 modelos refinados de exemplo contendo somente Dachshunds (zero pessoas/humanos)** no quarteto interativo do Hero, nas miniaturas dos 4 cards de estilo (`Capa Urbana`, `Quadrinhos Pop`, `Conto Ilustrado`, `Noite Neon`), no Ecrã Público e no Mini Ecrã da página inicial.
- Oferecer upload de foto da pessoa com o dachshund ou somente do dachshund, consentimento explícito antes de enviar, geração IA em tempo real com **scanner holográfico animado** (grade técnica, cantos de visor, barra de progresso percentual e mensagens dinâmicas por etapa) e **flash de revelação + varredura demonstrativa** no comparador interativo Antes & Depois.
- Manter Ecrã Público ao vivo com barra de progresso de rotação automática, faixa de miniaturas com ampliação ao aproximar, publicação opcional com legenda (até 160 caracteres), mural privado em IndexedDB, download, compartilhamento nativo e remoção segura da própria publicação.

## Idiomas e sazonalidade

- Toda a interface da home e do ateliê oferece PT-BR (padrão), inglês e espanhol sincronizados entre páginas.
- A edição natalina começa desligada; entre 3 e 26 de dezembro (inclusive, em 2026 e todos os anos, fuso `America/Sao_Paulo`), exibe o botão opt-in junto aos idiomas e se oculta fora dessa janela, sem persistir entre visitas.
- A mesma janela vale para acrescentar detalhes natalinos ao prompt Gemini.

## Privacidade e segurança

- Nunca incluir `GEMINI_API_KEY` no frontend ou em arquivos versionados.
- Consentimento explícito antes de transmitir fotos à IA; fotos originais nunca são salvas em disco.
- Validar tipos, tamanhos, sanitizar campos e aplicar rate limiting em `/api/generate`, `/api/gallery` e `/api/leads`.

## Setup e entrega

- HTML, CSS e JavaScript nativos + backend Python (`server.py`) executável no VS Code sem frameworks pesados.
- Entregar prévia temporária e todos os códigos e imagens como arquivos individuais (sem ZIP), com guia atualizado para VS Code, Python e personalização rápida da marca do canil.
