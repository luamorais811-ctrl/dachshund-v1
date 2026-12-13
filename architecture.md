# Arquitetura e direção visual

## Produto
Revista digital responsiva em português brasileiro, sobre a raça dachshund. Aplicação web estática de página única com navegação por âncoras, cartões editoriais e controles acessíveis. Sem autenticação, backend ou banco neste estágio.

## Design
**Movimento:** editorial naturalista contemporâneo, inspirado na hierarquia arejada e fotografia de produto/editorial da referência fornecida.
**Princípios:** fotografia realista como elemento editorial principal; conteúdo fácil de percorrer; tipografia expressiva mas legível; interface acolhedora sem infantilização.
**Paleta:** fundo marfim quente, tinta verde-floresta profunda, terracota e acentos dourados sutis evocam pelo, campo e ambientes domésticos acolhedores.
**Layout:** cabeçalho discreto e fixo; manchete de revista com fotografia ampla; faixas editoriais alternando texto e imagem; mosaico de temas e rodapé em bloco de cor.
**Elementos assinatura:** wordmark tipográfico “Dachshund.” com pequeno selo circular; etiquetas editoriais em caixa alta; bordas suaves e enquadramentos fotográficos naturais.
**Interação:** links de navegação com rolagem suave, menu compacto para telas pequenas, busca que filtra artigos e formulário de novidades com confirmação local.
**Animação:** transições breves em hover e aparecimento discreto por IntersectionObserver; respeitar `prefers-reduced-motion`.
**Tipografia:** DM Serif Display para títulos e Manrope para interface/texto, fallback para Georgia e system-ui.
**Essência:** guia editorial caloroso e responsável para pessoas que convivem ou querem conviver com dachshunds. Personalidade: curiosa, acolhedora, confiável.
**Voz:** clara e próxima, afetuosa sem exagero. Exemplos: “Pequeno no tamanho. Gigante em personalidade.” “Cuidar bem começa por conhecer.”
**Marca:** wordmark serifado e selo circular com silhueta linear simples de cão comprido; cor proprietária verde profundo #263F37.

## Estrutura técnica
HTML sem framework e CSS/JavaScript nativos para manter leve; assets fotográficos em `public/images/`; aplicação servida por Vite na porta 3000; manifesto de rotas `public/manus-routes.json`. O conteúdo é estático nesta versão.
