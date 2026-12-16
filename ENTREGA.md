# Entrega individual — Site Dachshund (Edição Ouro Comercial · Conversão Direta)

Todos os arquivos estão organizados individualmente (sem pasta ZIP) para abrir e rodar sem erros no **VS Code + Python + Node.js**.

## Nova sequência das páginas (Jornada de Conversão)

1. **Página 01 (`#inicio`) — Abertura limpa**: Dachshund branco de olhos azuis sem textos sobre a foto, novo botão chamativo **"Calcular idade & fase do meu cão"** e botão intuitivo **"Criar caricatura do meu pet"**.
2. **Página 02 (`#contato-canil`) — Pronto para encontrar o seu Dachshund?**: Concierge Comercial (`Canil Filhotes do Vale`, protocolo `FV-`) logo após a abertura para atrair e converter visitantes de imediato (sem valores, com pré-seleção de pelagens, protocolo e WhatsApp direto).
3. **Página 03 (`#idade`) — Calculadora de Idade & Comportamento**: Nome + data de nascimento em **padrão brasileiro (`DD/MM/AAAA`)** com máscara automática ou 4 exemplos rápidos, leitura animada com 4 medidores de comportamento e cuidados recomendados da fase.
4. **Página 04 (`#retratos`) — Caricatura do Pet + Galeria ao Vivo**: Textos diretos e fáceis de entender com prévia das 4 caricaturas somente com Dachshunds e link direto para criar na hora (`/caricatura.html`).
5. **Página 05 em diante — Guia completo da raça + Aba Exclusiva Royal Canin**: História (`#sobre`, `#historia`), variedades de pelagem (`#variedades`), cuidados (`#cuidados`), saúde e coluna (`#saude`), galeria interativa das **39 pelagens e Piebalds** (`#guias` / `#galeria`), **Aba Exclusiva Royal Canin (`#nutricao-royal`)** com nutrição preparada (Filhote, Adulto e Patê Úmido), redirecionamento direto e espaço para inserir cupom de desconto, filhotes (`#filhotes`) e artigos (`#artigos`).

## Estrutura completa de pastas

```text
dachshund/
├── .env                    # Você cria a partir de .env.example (com GEMINI_API_KEY)
├── .env.example            # Modelo de variáveis de ambiente
├── .gitignore              # Ignora .venv, .env e bancos locais no Git
├── requirements.txt        # Dependências do Python (google-genai, python-dotenv)
├── server.py               # Servidor web Python + API Gemini + SQLite (/api/generate, /api/gallery, /api/leads)
├── .vscode/
│   └── extensions.json     # Extensões recomendadas para o VS Code
├── data/                   # Criada automaticamente pelo server.py
│   └── public_gallery.db   # Banco SQLite local (galeria pública e pedidos do concierge)
├── public/                 # Todo o front-end (HTML, CSS, JavaScript e imagens)
│   ├── index.html          # Página inicial (Páginas 01 a 05+)
│   ├── caricatura.html     # Estúdio de Caricatura do Pet + Galeria ao Vivo
│   ├── styles.css          # Estilos principais, tema Natalino e blindagem mobile
│   ├── portrait-studio.css # Estilos do Estúdio de Caricatura
│   ├── site.js             # Traduções PT-BR/EN/ES, 39 pelagens, Lightbox e Concierge
│   ├── age-calculator.js   # Motor matemático de cálculo exato de idade e fases
│   ├── age-profile.js      # Painel animado de idade e comportamento do momento
│   ├── seasonal-theme.js   # Regra sazonal do Natal (03/12 a 26/12, America/Sao_Paulo)
│   ├── portrait-studio.js  # Lógica da página de caricaturas e Galeria ao Vivo
│   └── images/
│       ├── (9 imagens raiz: hero-white-blue-eyes.webp, hero-rare.webp, hero.jpg, varieties.jpg, adventure.jpg, care.jpg, puppy.jpg, dogmark.svg, studio-example.jpg)
│       ├── studio/         # 7 imagens do Estúdio (style-urban, style-comic, style-storybook, style-neon, home-studio-banner, home-lifestyle-luxury, studio-dark-stage)
│       └── gallery/        # 39 pelagens (01.webp até 39.webp)
└── tests/                  # Testes automatizados (Python + Node.js)
    ├── test_studio_server.py
    ├── age-calculator.test.cjs
    └── seasonal-theme.test.cjs
```

## Personalização rápida do Canil (White-Label em 10 segundos)

Edite apenas o bloco `KENNEL_BRAND` no topo de `public/site.js`:

```javascript
const KENNEL_BRAND = {
  name: 'Canil Filhotes do Vale',   // Nome oficial do cliente
  shortTag: 'CONCIERGE DE FILHOTES · CANIL FILHOTES DO VALE',
  whatsappDigits: '5511999990000',  // WhatsApp com DDI + DDD (somente números)
  city: 'Sua Cidade · UF'
};
```

## Passo a passo completo (VS Code + Python + Node.js)

### 1. Instalar pré-requisitos
- **VS Code**: https://code.visualstudio.com/
- **Python 3.11+**: https://www.python.org/downloads/ (no Windows, marque **"Add python.exe to PATH"**)
- **Node.js 20+ LTS**: https://nodejs.org/ (usado para validar a sintaxe dos arquivos JavaScript e rodar os 21 testes unitários)

### 2. Abrir no VS Code e instalar extensões
1. Crie a pasta `dachshund` no seu computador com as subpastas `.vscode`, `public`, `public/images`, `public/images/studio`, `public/images/gallery` e `tests`.
2. Cole cada arquivo no seu respectivo caminho.
3. No VS Code, clique em **File → Open Folder** e abra `dachshund`.
4. Instale as extensões sugeridas em `.vscode/extensions.json`: **Python**, **Pylance**, **Prettier**, **ESLint** e **Live Preview**.

### 3. Configurar o ambiente Python
Abra o terminal integrado do VS Code (`Ctrl + '` ou `Terminal → New Terminal`) e execute:

```bash
# Criar ambiente virtual isolado
python -m venv .venv

# Ativar o ambiente virtual:
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# Windows (CMD):
# .venv\Scripts\activate.bat
# Mac / Linux:
# source .venv/bin/activate

# Instalar as dependências Python
pip install -r requirements.txt
```

### 4. Configurar a chave da IA Gemini (`.env`)
Copie `.env.example` para `.env` na raiz da pasta `dachshund` e preencha sua chave:

```env
GEMINI_API_KEY=SUA_CHAVE_DO_GOOGLE_AI_STUDIO_AQUI
```

*(Opcional: sem a chave, todo o site, a calculadora de idade, as 39 pelagens e o Concierge de Filhotes funcionam 100% normalmente; a chave é usada apenas na geração ao vivo de novas caricaturas com Gemini.)*

### 5. Rodar o site localmente (Python)
```bash
python server.py --host 127.0.0.1 --port 3000
```
Abra no navegador:
- Home: `http://127.0.0.1:3000/`
- Estúdio de Caricaturas: `http://127.0.0.1:3000/caricatura.html`

### 6. Validar todos os códigos com Node.js e Python
```bash
# Conferir sintaxe de todos os arquivos JavaScript com Node.js
node --check public/site.js
node --check public/age-calculator.js
node --check public/age-profile.js
node --check public/seasonal-theme.js
node --check public/portrait-studio.js

# Rodar os 21 testes automatizados em Node.js (idade + regra de Natal)
node --test tests/age-calculator.test.cjs tests/seasonal-theme.test.cjs

# Conferir sintaxe e rodar os 9 testes automatizados em Python (servidor + galeria + leads)
python -m py_compile server.py
python -m unittest discover -s tests -v
```
