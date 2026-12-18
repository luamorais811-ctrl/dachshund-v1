# 🐾 Dachshund — Portal Editorial, Estúdio de Caricaturas IA & Concierge

![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-10b981?style=for-the-badge&logo=render&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-Image%20API-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-PT--BR%20%7C%20EN%20%7C%20ES-0f172a?style=for-the-badge)

Plataforma web editorial e comercial dedicada à raça **Dachshund (Teckel)**, projetada com design minimalista de alto contraste, suporte trilíngue nativo (**PT-BR, EN, ES**), geração de caricaturas em tempo real com **Google Gemini**, galeria pública em **SQLite** e jornada completa de conversão comercial.

🔗 **Acesse o projeto ao vivo:** [dachshund-v1.onrender.com](https://dachshund-v1.onrender.com)

---

## 🖼️ Preview da Interface

<img width="1260" height="643" alt="image" src="https://github.com/user-attachments/assets/86ab8e5c-4b95-4079-a59d-a8f5d3ff51e2" />


---

## ✨ Principais Funcionalidades

* **🌐 Experiência Trilíngue Nativa (PT-BR / EN / ES):** Troca instantânea de idioma em toda a interface, calculadora, galeria e concierge sem recarregar a página.
* **🎨 Estúdio de Caricaturas com IA (Google Gemini):** Upload de fotos com validação de tamanho/formato e geração de ilustrações em 4 estilos exclusivos (*Urban*, *Comic*, *Storybook* e *Neon*), com modo sazonal natalino automático (`America/Sao_Paulo`).
* **🖼️ Galeria Pública ao Vivo (SQLite):** Publicação com consentimento explícito, armazenamento em banco SQLite, exibição imediata e remoção segura autenticada por token com hash `SHA-256` (`hmac.compare_digest`).
* **🧮 Calculadora de Idade & Comportamento:** Cálculo preciso a partir da data de nascimento (`DD/MM/AAAA`), classificação por fase da vida (baseada em diretrizes da AAHA) e painel animado com medidores comportamentais e cuidados preventivos.
* **💎 Guia Completo da Raça & 39 Pelagens:** Conteúdo embasado em referências veterinárias e cinológicas (FCI, Cornell, UC Davis, WSAVA), cobrindo saúde da coluna (IVDD), genética de cores raras (*dapple*, diluídas, *piebald*) e galeria interativa com *lightbox*.
* **📩 Concierge Comercial & Geração de Protocolos:** Fluxo de interesse em filhotes com pré-seleção de pelagem/porte, persistência em banco SQLite, geração automática de protocolo único e redirecionamento direto para WhatsApp.
* **🎄 Tema Sazonal Inteligente:** Ativação automática do modo natalino entre `03/12` e `26/12` com opção de alternância manual na barra superior.

---

## 🛠️ Arquitetura & Stack Técnica

| Camada | Tecnologias e Práticas |
| :--- | :--- |
| **Front-end** | HTML5 Semântico, CSS3 (Design System responsivo & blindagem mobile), JavaScript Vanilla modular |
| **Back-end** | Python 3 (`ThreadingHTTPServer` concorrente), API REST (`/api/health`, `/api/generate`, `/api/gallery`, `/api/leads`) |
| **Inteligência Artificial** | Google GenAI SDK (`google-genai`) para geração de caricaturas em tempo real |
| **Banco de Dados** | SQLite (`public_gallery.db`) com queries parametrizadas e controle de concorrência (`threading.Lock`) |
| **Segurança** | Variáveis de ambiente (`.env`), *rate limiting* por janela de tempo, proteção contra *path traversal*, headers `X-Content-Type-Options` e `Referrer-Policy` |
| **Testes & Deploy** | 30 testes automatizados (21 em Node.js + 9 em Python `unittest`), deploy contínuo no **Render** via `render.yaml` |

---

## 📁 Estrutura do Projeto

```text
dachshund-v1/
├── server.py               # Servidor HTTP concorrente + Proxy Gemini + API SQLite
├── requirements.txt        # Dependências Python (google-genai, python-dotenv)
├── render.yaml             # Blueprint de deploy no Render (com health check)
├── .env.example            # Modelo de variáveis de ambiente
├── previews/               # Capturas de interface para documentação
├── public/                 # Front-end completo (HTML, CSS, JS e assets otimizados .webp)
│   ├── index.html          # Página principal (Jornada editorial e comercial)
│   ├── caricatura.html     # Estúdio de Caricaturas IA & Galeria ao Vivo
│   ├── styles.css          # Estilos globais e tema sazonal
│   ├── site.js             # Traduções i18n, 39 pelagens, lightbox e concierge
│   ├── age-calculator.js   # Motor de cálculo de idade e fases
│   ├── seasonal-theme.js   # Regras de calendário sazonal
│   └── images/             # Assets otimizados (hero, estúdio e 39 pelagens)
└── tests/                  # Suíte de testes automatizados (Python + Node.js)
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
* **Python 3.11+**
* **Node.js 20+ LTS** *(opcional, para executar os testes unitários de front-end)*

### Passo a passo

```bash
# 1. Clone o repositório
git clone [https://github.com/luamorais811-ctrl/dachshund-v1.git](https://github.com/luamorais811-ctrl/dachshund-v1.git)
cd dachshund-v1

# 2. Crie e ative o ambiente virtual Python
python -m venv .venv
# Windows (PowerShell):
.venv\Scripts\Activate.ps1
# Linux / macOS:
# source .venv/bin/activate

# 3. Instale as dependências
pip install -r requirements.txt

# 4. Configure as variáveis de ambiente (opcional para rodar sem IA)
cp .env.example .env
# Adicione sua GEMINI_API_KEY no arquivo .env

# 5. Inicie o servidor
python server.py --host 127.0.0.1 --port 3000
```

Acesse no navegador: `http://127.0.0.1:3000`

---

## 🧪 Testes Automatizados

```bash
# Testes do servidor, galeria e leads (Python)
python -m unittest discover -s tests -v

# Testes da calculadora de idade e regra sazonal (Node.js)
node --test tests/age-calculator.test.cjs tests/seasonal-theme.test.cjs
```

---

## 👩‍💻 Autora

Desenvolvido por **Luana Morais de Almeida**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Luana%20Morais%20de%20Almeida-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/luana-morais-almeida/)
[![GitHub](https://img.shields.io/badge/GitHub-luamorais811--ctrl-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/luamorais811-ctrl)
