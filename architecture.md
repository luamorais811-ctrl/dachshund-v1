# Arquitetura e direção visual

## Produto e limites

Aplicativo web editorial e comercial sobre a raça Dachshund com duas páginas coordenadas: o guia completo + vitrine de 39 pelagens + ecrã biológico + concierge comercial de filhotes (`public/index.html`) e o Ateliê IA com Ecrã Público em tempo real (`public/caricatura.html`). Ambas as páginas suportam PT-BR, EN e ES, edição natalina opt-in (3 a 26 de dezembro, `America/Sao_Paulo`) e crédito centralizado para Luana Morais de Almeida com link do LinkedIn.

## Direção visual

- **Movimento:** minimalismo editorial dark-luxury aliado à clareza e refinamento tipográfico de produtos digitais premium.
- **Paleta:** contraste equilibrado entre fundos quentes em pedra/marfim (`#ece8de`) e ecrãs em verde-floresta profundo (`#10201a`, `#172b23`), obsidiana (`#0b1310`), dourado champanhe (`#e7c082`), terracota (`#d47a55`) e indicador ao vivo esmeralda (`#41e29d`).
- **Layout:** sistema de 6 Ecrãs interativos na página inicial (Hero Branco Olhos Azuis, Ecrã de Variedades, Telemetria Preventiva de Saúde/IVDD, Ecrã Vitrine + Lightbox de 39 Pelagens, Mini Ecrã do Ateliê IA com 4 caricaturas somente de cães, Ecrã Biológico com Comportamento do Momento e Ecrã Concierge Comercial `#contato-canil`) com blindagem `overflow-x: clip` e grids `minmax(0, 1fr)` garantindo zero deslizamento horizontal no celular.
- **Animação:** surgimento em foco `heroRareEmerge`, varredura de scanner biológico e barras de comportamento animadas em `#idade`, crossfade nos ecrãs, quarteto 2×2 interativo, scanner holográfico com progresso contínuo e flash de revelação no comparador Antes/Depois do Ateliê — tudo compatível com `prefers-reduced-motion`.

## Arquitetura técnica

### Frontend (`public/`)
- `index.html` + `styles.css`: estrutura editorial/comercial, 6 ecrãs, Lightbox `#coat-lightbox` e botão flutuante `#floating-concierge-btn`.
- `site.js`: constante `KENNEL_BRAND` white-label no topo do arquivo (marca fictícia `Canil Casa Teckel`), catálogo trilíngue de 39 pelagens com filtros, Lightbox conectado ao Concierge, Mini Ecrã da Home e controlador completo do Concierge (`POST /api/leads`, protocolo, link WhatsApp dinâmico e copiar resumo).
- `age-calculator.js` + `age-profile.js`: cálculo preciso de idade sem limite máximo, 6 janelas detalhadas, estimativa educativa em anos humanos, scanner animado, contagem progressiva e painel **Comportamento & Energia do Momento** em PT-BR/EN/ES.
- `caricatura.html` + `portrait-studio.css` + `portrait-studio.js`: quarteto 2×2 de modelos somente com cães, cards de estilo com miniaturas reais, scanner holográfico com progresso, revelação Antes/Depois, Ecrã Público + Mural Público e mural privado em IndexedDB.
- `seasonal-theme.js`: lógica determinística da janela natalina (3–26/12, `America/Sao_Paulo`, opt-in sem persistência).

### Backend (`server.py`)
Servidor HTTP Python usando biblioteca padrão + `sqlite3` (`data/public_gallery.db`):
- Arquivos estáticos de `public/` e manifesto `public/manus-routes.json`.
- `GET /api/health`: status do motor IA, contagem da galeria pública e status/contagem do Concierge (`conciergeEnabled`, `inquiryCount`).
- `POST /api/generate`: validação, rate limit e geração em tempo real via Gemini Nano Banana 3 (ImageService no Manus ou `google-genai` com `GEMINI_API_KEY` localmente).
- `GET /api/gallery`, `POST /api/gallery`, `GET /api/gallery/image/<arquivo>`, `DELETE /api/gallery/<id>`: persistência e moderação via token SHA-256 do Ecrã Público.
- `POST /api/leads`: validação de nome e WhatsApp, sanitização de campos (pelagem, cor, porte, sexo, cidade, mensagem), rate limit por IP, gravação na tabela SQLite `puppy_inquiries` e retorno HTTP `201` com protocolo único `CT-YYYY-XXXX`.

## Verificação

- **Python (`tests/test_studio_server.py`):** 9 testes cobrindo validação de imagem, janela natalina, prompt, galeria pública, rate limit e gravação/validação de leads no Concierge (`POST /api/leads`).
- **Node.js (`tests/age-calculator.test.cjs`, `tests/seasonal-theme.test.cjs`):** 21 testes cobrindo cálculo de idade, marcos, janelas de momento e janela sazonal.
- **Navegador real:** inspeção desktop (`1280×720`) e mobile (`375×812` e `393×852`) validando `scrollWidth <= innerWidth`, troca de idiomas, comportamento animado, 39 pelagens + Lightbox, 4 caricaturas somente de cães e envio real do Concierge.
