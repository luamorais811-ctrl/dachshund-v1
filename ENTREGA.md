# Entrega individual — site Dachshund

Os arquivos abaixo são independentes e mantêm a estrutura necessária para abrir o projeto no VS Code. Não foi criado arquivo ZIP. A prévia ao vivo está em [Dachshund — prévia completa](https://8328-i3uj6zcvz40zw6ylsahru-02932223.us5.manus.computer/) e o ateliê em tempo real em [Ateliê IA + Ecrã Público](https://8328-i3uj6zcvz40zw6ylsahru-02932223.us5.manus.computer/caricatura.html). O backend da prévia usa Python com geração em tempo real ativa e galeria pública em SQLite.

## Páginas, estilos e lógica

- [Página editorial `public/index.html`](/home/ubuntu/dachshund/public/index.html)
- [Estilos compartilhados `public/styles.css`](/home/ubuntu/dachshund/public/styles.css)
- [Localização, navegação e conteúdo `public/site.js`](/home/ubuntu/dachshund/public/site.js)
- [Cálculo de idade `public/age-calculator.js`](/home/ubuntu/dachshund/public/age-calculator.js)
- [Perfil de idade `public/age-profile.js`](/home/ubuntu/dachshund/public/age-profile.js)
- [Tema natalino `public/seasonal-theme.js`](/home/ubuntu/dachshund/public/seasonal-theme.js)
- [Página do ateliê `public/caricatura.html`](/home/ubuntu/dachshund/public/caricatura.html)
- [Estilos do ateliê `public/portrait-studio.css`](/home/ubuntu/dachshund/public/portrait-studio.css)
- [Lógica do ateliê, mural e carrossel `public/portrait-studio.js`](/home/ubuntu/dachshund/public/portrait-studio.js)
- [Manifesto de rotas `public/manus-routes.json`](/home/ubuntu/dachshund/public/manus-routes.json)

## Backend, ambiente e extensões

- [Servidor Python e endpoint Gemini `server.py`](/home/ubuntu/dachshund/server.py)
- [Dependências Python `requirements.txt`](/home/ubuntu/dachshund/requirements.txt)
- [Modelo de configuração `.env.example`](/home/ubuntu/dachshund/.env.example) — copie para `.env` localmente e insira sua chave; nunca compartilhe esse arquivo com a chave preenchida.
- [Proteção de arquivos `.gitignore`](/home/ubuntu/dachshund/.gitignore)
- [Extensões recomendadas do VS Code `.vscode/extensions.json`](/home/ubuntu/dachshund/.vscode/extensions.json)

## Imagens individuais

Imagens editoriais:

- [Hero Cinematográfico — Dachshund Raro Isabella & Canela Dapple `hero-rare.webp`](/home/ubuntu/dachshund/public/images/hero-rare.webp)
- [Hero `hero.jpg`](/home/ubuntu/dachshund/public/images/hero.jpg)
- [Variedades `varieties.jpg`](/home/ubuntu/dachshund/public/images/varieties.jpg)
- [Aventura `adventure.jpg`](/home/ubuntu/dachshund/public/images/adventure.jpg)
- [Cuidados `care.jpg`](/home/ubuntu/dachshund/public/images/care.jpg)
- [Filhote `puppy.jpg`](/home/ubuntu/dachshund/public/images/puppy.jpg)
- [Símbolo `dogmark.svg`](/home/ubuntu/dachshund/public/images/dogmark.svg)
- [Ícone `icon.png`](/home/ubuntu/dachshund/public/images/icon.png)

Novas imagens de estúdio e vitrine de estilos (`public/images/studio/`):

- [Estilo Capa Urbana `style-urban.webp`](/home/ubuntu/dachshund/public/images/studio/style-urban.webp)
- [Estilo Quadrinhos Pop `style-comic.webp`](/home/ubuntu/dachshund/public/images/studio/style-comic.webp)
- [Estilo Conto Ilustrado `style-storybook.webp`](/home/ubuntu/dachshund/public/images/studio/style-storybook.webp)
- [Banner escuro do Ateliê na Home `home-studio-banner.webp`](/home/ubuntu/dachshund/public/images/studio/home-studio-banner.webp)
- [Editorial 3 pelagens no sofá `home-lifestyle-luxury.webp`](/home/ubuntu/dachshund/public/images/studio/home-lifestyle-luxury.webp)
- [Palco escuro do Ateliê `studio-dark-stage.webp`](/home/ubuntu/dachshund/public/images/studio/studio-dark-stage.webp)

10 Novas fotos de pelagens raras e lindas (`public/images/gallery/10.webp` a `19.webp`):

- [10.webp — Isabella e Canela (pelo curto)](/home/ubuntu/dachshund/public/images/gallery/10.webp)
- [11.webp — Azul e Canela (pelo curto)](/home/ubuntu/dachshund/public/images/gallery/11.webp)
- [12.webp — Dapple Prateado (pelo longo)](/home/ubuntu/dachshund/public/images/gallery/12.webp)
- [13.webp — Dapple Chocolate (pelo longo)](/home/ubuntu/dachshund/public/images/gallery/13.webp)
- [14.webp — Piebald Branco e Vermelho (pelo curto)](/home/ubuntu/dachshund/public/images/gallery/14.webp)
- [15.webp — Creme Inglês Sombreado (pelo longo)](/home/ubuntu/dachshund/public/images/gallery/15.webp)
- [16.webp — Zibelina / Sable (pelo longo)](/home/ubuntu/dachshund/public/images/gallery/16.webp)
- [17.webp — Dapple Azul e Canela (pelo curto)](/home/ubuntu/dachshund/public/images/gallery/17.webp)
- [18.webp — Tigrado Chocolate (pelo duro)](/home/ubuntu/dachshund/public/images/gallery/18.webp)
- [19.webp — Creme Platina Miniatura (pelo longo)](/home/ubuntu/dachshund/public/images/gallery/19.webp)

9 Retratos clássicos da galeria — legendas em PT-BR, EN e ES em [IMAGE_ASSETS.md](IMAGE_ASSETS.md):

- [01.webp — vermelho sólido](/home/ubuntu/dachshund/public/images/gallery/01.webp)
- [02.webp — preto e canela, pelo curto](/home/ubuntu/dachshund/public/images/gallery/02.webp)
- [03.webp — chocolate e canela](/home/ubuntu/dachshund/public/images/gallery/03.webp)
- [04.webp — creme, pelo longo](/home/ubuntu/dachshund/public/images/gallery/04.webp)
- [05.webp — preto e creme](/home/ubuntu/dachshund/public/images/gallery/05.webp)
- [06.webp — dapple vermelho](/home/ubuntu/dachshund/public/images/gallery/06.webp)
- [07.webp — pelo duro, padrão javali](/home/ubuntu/dachshund/public/images/gallery/07.webp)
- [08.webp — tigrado vermelho](/home/ubuntu/dachshund/public/images/gallery/08.webp)
- [09.webp — preto e canela, pelo duro](/home/ubuntu/dachshund/public/images/gallery/09.webp)

## Documentação e testes

- [Guia de instalação e execução no VS Code/Python `README.md`](/home/ubuntu/dachshund/README.md)
- [Arquitetura `architecture.md`](/home/ubuntu/dachshund/architecture.md)
- [Requisitos `requirements.md`](/home/ubuntu/dachshund/requirements.md)
- [Fontes e notas `research_notes.md`](/home/ubuntu/dachshund/research_notes.md)
- [Legendas e inventário visual `IMAGE_ASSETS.md`](/home/ubuntu/dachshund/IMAGE_ASSETS.md)
- [Testes backend `tests/test_studio_server.py`](/home/ubuntu/dachshund/tests/test_studio_server.py)
- [Testes do cálculo de idade `tests/age-calculator.test.cjs`](/home/ubuntu/dachshund/tests/age-calculator.test.cjs)
- [Testes do tema sazonal `tests/seasonal-theme.test.cjs`](/home/ubuntu/dachshund/tests/seasonal-theme.test.cjs)

## Arquivo conceitual do Canva

[Open generated image](https://www.canva.com/M/MAHd2SJTgsc?utm_source=OC-AZb1vOWcedZR&utm_campaign=agent_connector_create_image_asset_opened)

## Passo essencial para executar

Na raiz do projeto, crie ambiente virtual e instale `requirements.txt`; copie `.env.example` para `.env` e configure `GEMINI_API_KEY`. Rode `python server.py --host 127.0.0.1 --port 3000` (Windows também pode usar `py server.py --host 127.0.0.1 --port 3000`). Abra `http://localhost:3000/` ou `/caricatura.html`. O guia completo está em [README.md](README.md). Hospedagem estática sozinha não executa o backend Python.
