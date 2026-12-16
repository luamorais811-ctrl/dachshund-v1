# Portal Canil Filhotes do Vale

Portal web demonstrativo para apresentar Dachshunds, orientar tutores e receber contatos de pessoas interessadas em filhotes. O projeto combina conteúdo editorial, ferramentas interativas e um fluxo de atendimento comercial personalizável para o canil.

> **Nome do projeto:** Dachshund — V1
> **Marca demonstrativa configurada:** Canil Filhotes do Vale
> **Criadora:** Luana Morais de Almeida

## 1. Visão geral e funcionalidades

- **Concierge de Filhotes:** apresenta perfis demonstrativos de pelagem e disponibilidade. A pessoa pode pré-selecionar preferências, enviar uma consulta pelo formulário e continuar o atendimento pelo WhatsApp.
- **Calculadora de Idade e Comportamento:** calcula a idade cronológica em dias, meses e anos e oferece informações educativas sobre etapas de vida e marcos mensais.
- **Gerador de Caricaturas + Galeria ao Vivo:** envia uma foto ao backend, que solicita a criação de uma ilustração à API configurada. Com consentimento, a pessoa pode publicar a caricatura no mural público, usar legenda, compartilhar, baixar ou remover a própria publicação com o token recebido.
- **Galeria privada no dispositivo:** mantém criações locais no navegador, separadas do mural público.
- **Aba Royal Canin:** mostra opções de nutrição, links de redirecionamento e espaço para aplicação de cupom.
- **Suporte multilíngue:** português brasileiro, inglês e espanhol.
- **Botão flutuante de conversão:** leva a pessoa ao concierge de filhotes e ao atendimento do canil.
- **Tema natalino opcional:** aparece entre 3 e 26 de dezembro, inclusive, no fuso `America/Sao_Paulo`. O tema clássico continua como padrão e a preferência natalina não persiste entre visitas.
- **Layout responsivo:** inclui ajustes para navegação em celulares e telas maiores.

A calculadora e os textos de saúde têm caráter informativo e não substituem avaliação de médico-veterinário. Os cartões de ninhadas e as informações comerciais são demonstrativos; atualize-os antes de apresentar disponibilidade real.

## 2. Stack tecnológica

| Camada | Tecnologia |
|---|---|
| Interface | HTML5, CSS3 e JavaScript nativo |
| Backend e APIs próprias | Python 3.10+ com `http.server` e `ThreadingHTTPServer` |
| Geração de imagens | Google Gemini API pela biblioteca `google-genai`; integração Manus Image Service opcional |
| Banco de dados | SQLite para mural público e consultas do concierge |
| Arquivos de galeria | Sistema de arquivos sob `STUDIO_DATA_DIR` |
| Testes | Python `unittest` e Node.js `node:test` |

Não há framework frontend, etapa de compilação nem `package.json`. O frontend é servido pelo próprio backend Python. A API Gemini é externa e pode ter limites ou cobrança conforme a conta e o modelo; consulte os termos e o painel de uso da conta antes de liberar o recurso ao público.

## 3. Estrutura de pastas

```text
.
├── server.py                    # Servidor web, endpoints, Gemini e persistência
├── requirements.txt             # Dependências Python do backend
├── .python-version              # Fixa Python 3.12 no Render
├── render.yaml                  # Blueprint Render em plano gratuito, sem disco
├── .env.example                 # Modelo sem chaves secretas
├── .gitignore                   # Exclui segredos, dados e caches
├── tests/
│   ├── test_studio_server.py    # Testes de API, galeria e validações
│   ├── age-calculator.test.cjs  # Testes da calculadora
│   └── seasonal-theme.test.cjs  # Testes do tema sazonal
└── public/
    ├── index.html               # Página, seções do canil e cartões de ninhadas
    ├── caricatura.html          # Ateliê de caricaturas e galeria
    ├── styles.css               # Estilos globais e responsivos
    ├── site.js                  # Idiomas, dados do canil, WhatsApp e Royal Canin
    ├── age-calculator.js        # Cálculo de idade
    ├── age-profile.js           # Perfil e marcos da idade
    ├── seasonal-theme.js       # Opção sazonal de Natal
    ├── portrait-studio.js      # Fluxo visual de caricaturas e mural
    ├── portrait-studio.css     # Estilos do Ateliê
    └── images/                  # Imagens do portal, galeria e Ateliê
```

### Onde alterar informações comuns

| Tarefa | Arquivo e local |
|---|---|
| Trocar fotos das ninhadas | Substitua as imagens em `public/images/` e atualize os caminhos/descrições nos cartões de `public/index.html`. Mantenha nomes de arquivo ou corrija o `src` correspondente. |
| Alterar nome, cidade ou WhatsApp | Edite `KENNEL_BRAND` no início de `public/site.js`. Use somente dígitos no WhatsApp, com código do país e DDD. |
| Atualizar status e detalhes das ninhadas | Edite os cartões e atributos `data-litter-*` em `public/index.html`; atualize também as traduções correspondentes em `public/site.js`. |
| Alterar textos e traduções | Edite o HTML em `public/index.html` ou `public/caricatura.html` e atualize as traduções em `public/site.js`. Consulte também `public/portrait-studio.js` para textos exclusivos do Ateliê. |
| Atualizar cupom ou links Royal Canin | Edite `NUTRITION_PARTNER` no início de `public/site.js`. O campo `suggestedCoupon` define o cupom sugerido; cada `products.*.url` define um destino. |
| Alterar comportamento visual | Edite `public/styles.css` ou `public/portrait-studio.css`. |
| Alterar validações e limites da API | Edite `server.py` e rode os testes Python. |

Os dados demonstrativos em `public/index.html` não devem ser apresentados como disponibilidade real de filhotes. Substitua fotos apenas por imagens que você tem autorização para usar.

## 4. Variáveis de ambiente

Copie `.env.example` para `.env` no computador local. O exemplo deixa os campos sem valores secretos. Variáveis numéricas, de porta e de armazenamento têm valores padrão no servidor; deixe-as vazias para usar esses padrões.

| Variável | Uso | Obrigatória? |
|---|---|---|
| `GEMINI_API_KEY` | Chave privada da Google Gemini API, usada pelo backend para gerar caricaturas. Obtenha no [Google AI Studio](https://aistudio.google.com/apikey). | Para gerar imagens via Gemini |
| `GEMINI_IMAGE_MODEL` | Identificador do modelo de geração de imagem. Padrão do código: `gemini-nano-banana-3`. | Não |
| `GEMINI_MANUS_MODEL` | Identificador do modelo no serviço Manus Image Service. | Não; somente com serviço Manus |
| `MANUS_API_URL` | URL-base do serviço Manus Image Service. | Não; alternativa à Gemini direta |
| `MANUS_API_KEY` | Token de acesso ao serviço Manus Image Service. | Não; somente com serviço Manus |
| `STUDIO_DATA_DIR` | Pasta para o SQLite e os arquivos de caricaturas publicadas. Padrão local: `data/`. | Não |
| `STUDIO_RATE_LIMIT` | Máximo de solicitações de geração por endereço IP em uma janela de uma hora. Padrão: `12`. | Não |
| `GALLERY_POST_LIMIT` | Máximo de publicações de galeria por endereço IP em uma janela de uma hora. Padrão: `20`. | Não |
| `LEAD_POST_LIMIT` | Máximo de consultas do concierge por endereço IP em uma janela de uma hora. Padrão: `25`. | Não |
| `HOST` | Endereço de escuta do servidor. O padrão atual é `0.0.0.0`, necessário em serviços como Render. | Não |
| `PORT` | Porta de escuta. Render define essa variável automaticamente; localmente, o padrão é `3000`. | Não |

**Proteja as chaves:** não publique `.env`, não coloque segredos em arquivos de `public/` e não inclua chaves em commits. No Render, configure cada segredo na seção de variáveis de ambiente do serviço. Não use uma chave pessoal sem configurar limites de uso e monitoramento adequados.

## 5. Como rodar localmente

### Pré-requisitos

- Python 3.10 ou superior.
- Node.js 20 LTS recomendado para executar os testes JavaScript. Node não é necessário para servir o site.
- Git e Visual Studio Code são recomendados para desenvolvimento.

### Windows (PowerShell)

Na pasta raiz do projeto:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
python server.py --host 127.0.0.1 --port 3000
```

### macOS ou Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r requirements.txt
cp .env.example .env
python3 server.py --host 127.0.0.1 --port 3000
```

Se for testar a geração de caricaturas, edite `.env` e adicione a chave em `GEMINI_API_KEY`. Sem ela, as páginas e demais recursos continuam acessíveis, mas a geração de imagens retorna indisponibilidade de configuração.

Acesse `http://localhost:3000/` e `http://localhost:3000/caricatura.html`. O endpoint `http://localhost:3000/api/health` verifica o backend. Pare o servidor com `Ctrl+C`.

### Rodar os testes

```bash
python -m unittest discover -s tests -p 'test_*.py' -v
node --test tests/*.test.cjs
```

## 6. Deploy no Render

O repositório já inclui `render.yaml` e `.python-version`. No painel Render, crie um Blueprint e conecte o repositório privado `luamorais811-ctrl/dachshund-v1`. Autorize o acesso desse repositório na integração GitHub do Render. O Blueprint usa a raiz do repositório, cria um Web Service gratuito e não configura disco nem chave Gemini.

Se preferir criar o serviço manualmente em **New → Web Service**, use estes valores:

- **Runtime:** Python 3.12 (compatível com a aplicação; não há dependência de Node para a execução).
- **Root Directory:** deixar em branco, usando a raiz do repositório.
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:** `python server.py`
- **Health Check Path:** `/api/health`

O arquivo `.python-version` seleciona Python 3.12. O servidor usa `HOST=0.0.0.0` por padrão e lê a porta `PORT` fornecida pelo Render. Configure `GEMINI_API_KEY` como variável secreta no serviço somente quando decidir ativar geração de caricaturas. Chamadas à Gemini podem ter custo por uso; defina limites e acompanhe o painel da sua conta. O Blueprint não recebe nem configura essa chave.

Documentação oficial: [Blueprints](https://render.com/docs/blueprint-spec), [versões Python](https://render.com/docs/python-version), [Web Services](https://render.com/docs/web-services) e [limitações do plano gratuito](https://render.com/docs/free).

### Persistência e plano gratuito

O aplicativo grava o mural público, as caricaturas publicadas e as consultas do concierge em SQLite e em arquivos locais. O disco efêmero de um serviço gratuito pode ser apagado durante reinícios, suspensões ou implantações; nesse plano, esses dados não são persistentes. O plano gratuito também pode suspender o serviço após inatividade. Use-o apenas para demonstração se puder aceitar essas limitações.

Para conservar dados em produção, configure um disco persistente compatível com o serviço escolhido e defina `STUDIO_DATA_DIR` para o caminho montado, por exemplo `/var/data`. No Render, discos persistentes e certos serviços podem gerar cobrança. Confirme preço e condições diretamente no painel antes de selecionar plano pago ou anexar disco. Para maior escala, considere migrar SQLite e imagens para serviços gerenciados de banco e armazenamento.

### Opção de VPS

Em uma VPS Linux, instale Python 3.12, clone o repositório, crie um ambiente virtual e instale `requirements.txt`. Configure as variáveis secretas no serviço de sistema ou em arquivo de ambiente fora do repositório. Execute `python server.py` por um gerenciador de processos e coloque Nginx ou Caddy com HTTPS na frente do servidor. Configure `STUDIO_DATA_DIR` em armazenamento durável e faça cópias de segurança do banco e das imagens. A administração de atualizações, firewall, backups, HTTPS e monitoramento fica por conta de quem opera a VPS.

## Segurança e privacidade

- A chave Gemini fica no backend e nunca deve ser enviada ao navegador.
- A foto enviada para geração é encaminhada à API de imagem configurada; o backend não grava a foto original.
- Uma caricatura só é enviada ao mural público após consentimento explícito.
- Formulários de interesse são salvos no armazenamento configurado. Antes do uso comercial, defina aviso de privacidade, controle de acesso e retenção desses dados.
- A aplicação limita solicitações por endereço IP, mas esse controle em memória não substitui proteção contra abuso em produção.
