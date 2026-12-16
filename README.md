# Dachshund — guia para VS Code e Python

Site editorial responsivo sobre dachshunds, em português brasileiro, inglês e espanhol. Inclui perfil de idade, tema natalino opcional, Ateliê IA de caricaturas em tempo real (com foto da pessoa com o pet ou somente do pet), comparador Antes & Depois, Ecrã Público ao vivo com legendas opcionais e mural privado no navegador. O frontend usa HTML, CSS e JavaScript nativos; o servidor Python (`server.py`) serve as páginas, mantém a chave Gemini fora do navegador e persiste a galeria pública em SQLite (`data/public_gallery.db`).

## Estrutura do projeto

```text
dachshund/
├── .env.example
├── .gitignore
├── .vscode/extensions.json
├── server.py
├── requirements.txt
├── tests/
│   ├── test_studio_server.py
│   ├── age-calculator.test.cjs
│   └── seasonal-theme.test.cjs
└── public/
    ├── index.html
    ├── styles.css
    ├── site.js
    ├── age-calculator.js
    ├── age-profile.js
    ├── seasonal-theme.js
    ├── caricatura.html
    ├── portrait-studio.css
    ├── portrait-studio.js
    ├── manus-routes.json
    └── images/
        ├── hero.jpg, varieties.jpg, adventure.jpg, care.jpg, puppy.jpg
        ├── dogmark.svg, icon.png
        ├── gallery/01.webp … 09.webp
        └── studio/
            ├── style-urban.webp, style-comic.webp, style-storybook.webp
            └── home-studio-banner.webp, home-lifestyle-luxury.webp, studio-dark-stage.webp
```

Mantenha os caminhos e nomes. Abra a pasta `dachshund` inteira no VS Code, não apenas `public`. Assim o Python encontra `server.py`, `requirements.txt` e o `.env` na raiz.

## Extensões recomendadas do VS Code

- **Python** (`ms-python.python`) e **Pylance** (`ms-python.vscode-pylance`) para Python, ambientes virtuais e diagnósticos.
- **Prettier** (`esbenp.prettier-vscode`) para HTML, CSS e JavaScript.
- **HTMLHint** (`HTMLHint.vscode-htmlhint`) e **Stylelint** (`stylelint.vscode-stylelint`) como verificações opcionais.

As recomendações também estão em `.vscode/extensions.json`. Live Server não é necessário: ele entrega arquivos estáticos e não atende `/api/generate`. Para testar o ateliê, rode o servidor Python descrito abaixo.

## Preparar Python e a chave Gemini

Instale Python 3.10 ou superior. Na raiz do projeto, crie e ative um ambiente virtual.

**Windows (PowerShell):**

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

**macOS ou Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
cp .env.example .env
```

Abra `.env` e cole sua própria chave Gemini depois de `GEMINI_API_KEY=`. Crie a chave no Google AI Studio, conforme a documentação oficial do [Gemini API para geração de imagens](https://ai.google.dev/gemini-api/docs/image-generation). Nunca cole a chave em `public/`, `site.js`, capturas de tela, GitHub público ou mensagens para visitantes. O `.gitignore` exclui `.env` e `.venv`.

`GEMINI_IMAGE_MODEL` é opcional. O padrão é `gemini-nano-banana-3`. O backend só comunica ao navegador se a geração está configurada; não devolve nem registra a chave.

## Iniciar o site

Com o ambiente virtual ativo, execute na raiz:

**Windows:**

```powershell
python server.py --host 127.0.0.1 --port 3000
```

**macOS ou Linux:**

```bash
python3 server.py --host 127.0.0.1 --port 3000
```

Abra `http://localhost:3000/` para a página principal e `http://localhost:3000/caricatura.html` para o ateliê. `http://localhost:3000/api/health` mostra apenas se o serviço está configurado. Deixe o terminal aberto. Para parar, pressione `Ctrl+C`.

Se a porta 3000 estiver ocupada, escolha outra, como 3001, e use o mesmo número nos endereços. Para uma prévia acessível na rede da sandbox, o comando usa `--host 0.0.0.0`; para seu computador pessoal, mantenha `127.0.0.1`.

## Como funciona o ateliê

1. A pessoa escolhe uma foto dela com o dachshund — ou somente do pet — escolhe um dos 4 acabamentos (`urban`, `comic`, `storybook`, `neon`), pode escrever o nome do pet e uma legenda opcional (até 160 caracteres) e marca o consentimento antes do envio.
2. O navegador reduz a imagem para envio. O servidor aceita JPEG, PNG ou WebP, valida o arquivo e não grava a foto original em disco.
3. A chave fica somente no servidor Python. A foto é enviada em tempo real ao Gemini (`gemini-nano-banana-3`) para criar uma caricatura original, enquanto o Ecrã mostra a telemetria de geração ao vivo e depois libera o comparador interativo Antes & Depois.
4. A caricatura gerada é guardada automaticamente no mural privado (IndexedDB) do navegador.
5. Com consentimento explícito (automático ou após revisar a arte), a caricatura e sua legenda opcional são publicadas em `POST /api/gallery` (armazenadas em `data/public_gallery.db` + `data/gallery_uploads/`) para aparecer imediatamente no Ecrã Público ao vivo ao lado do console, no Mural Comunitário e no Mini Ecrã da página inicial. Quem publicou também recebe um token local para remover a própria arte em `DELETE /api/gallery/<id>`.

A foto original não é guardada pelo servidor, mas é transmitida ao Google Gemini após o consentimento explícito. Consulte os termos de privacidade do serviço Google que você usar. A geração depende da disponibilidade do modelo, da chave e dos limites da conta.

## Tema de Natal

O visual clássico é o padrão. De 3 a 26 de dezembro, inclusive, todos os anos, no fuso `America/Sao_Paulo`, um controle opt-in aparece perto dos idiomas. Ele pode ser ligado ou desligado e não memoriza a escolha entre visitas. Fora desse período, o controle some. O servidor só acrescenta elementos natalinos à geração quando a opção está ativa e a data também está dentro da janela.

## Testes e verificações

Com Python e Node.js instalados, rode na raiz:

```bash
python -m unittest discover -s tests -p 'test_*.py' -v
node --check public/site.js
node --check public/age-calculator.js
node --check public/age-profile.js
node --check public/seasonal-theme.js
node --check public/portrait-studio.js
node --test tests/*.test.cjs
```

Não é necessário `npm install` ou um processo de build. Para checar rotas em execução, abra `/`, `/caricatura.html`, `/manus-routes.json` e `/api/health`.

## Publicação

Hospedagem estática sozinha não consegue executar `server.py` nem a rota `/api/generate`. Para manter a geração Gemini, publique o frontend e o backend Python em um host que execute Python e configure `GEMINI_API_KEY` como segredo do ambiente. Não publique uma chave dentro de JavaScript. Sem backend, as páginas editoriais continuam estáticas, mas a geração de imagens não funciona.

## Privacidade do perfil de idade

O nome e a data de nascimento do dachshund ficam no navegador se a pessoa escolher “Lembrar neste dispositivo”. Um link de perfil compartilhável inclui nome e data na URL somente após ação explícita. A ferramenta não substitui orientação veterinária.

## Arquivos de referência

Consulte [ENTREGA.md](ENTREGA.md) para os links individuais dos códigos, imagens, testes e documentos; [architecture.md](architecture.md) para arquitetura e visual; e [research_notes.md](research_notes.md) para fontes registradas. Não há arquivo ZIP nesta entrega.
