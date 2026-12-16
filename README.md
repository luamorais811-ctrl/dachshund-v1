# Dachshund — V1

**Um projeto independente feito para celebrar a raça Dachshund e transformar curiosidade em experiências digitais.**

Dachshund — V1 reúne conteúdo sobre a raça, ferramentas úteis para tutores e uma experiência visual pensada para funcionar em português brasileiro, inglês e espanhol. A ideia é que a pessoa não apenas leia sobre seu cão: ela possa acompanhar etapas da vida, explorar cuidados e criar uma lembrança ilustrada com seu pet.

Este projeto nasceu do desejo de aprender construindo. Cada tela, recurso e interação foi reunido para dar forma a uma experiência própria — acolhedora para quem ama Dachshunds e prática para quem quer conhecer melhor a raça.

> **Criadora:** Luana Morais de Almeida

> **Projeto:** Dachshund — V1

> **Canil demonstrativo:** Canil Filhotes do Vale (conteúdo fictício e personalizável)

## O que você encontra

- **Conteúdo trilíngue:** navegação em português brasileiro, inglês e espanhol.
- **Perfil de idade:** informa idade em dias, meses e anos e apresenta uma leitura educativa da fase do cão. A ferramenta não substitui avaliação veterinária.
- **Conteúdo editorial:** páginas sobre características, variedade de pelagens, cuidados, coluna, alimentação e bem-estar.
- **Tema sazonal opcional:** visual clássico como padrão; opção natalina disponível de 3 a 26 de dezembro, inclusive, todos os anos, no fuso `America/Sao_Paulo`. A escolha não fica gravada entre visitas.
- **Ateliê de caricaturas:** envia a imagem ao servidor Python, que encaminha a solicitação ao serviço de geração de imagens configurado. A pessoa pode escolher entre estilos visuais e, com consentimento explícito, publicar a arte no mural comunitário.
- **Mural local e mural público:** a arte pode ser mantida no dispositivo ou compartilhada no mural público com legenda opcional e opção de remoção para quem publicou.
- **Contato demonstrativo:** formulário de interesse por filhotes, apresentado como exemplo personalizável para um canil.
- **Experiência responsiva:** interface em HTML, CSS e JavaScript nativos, com atenção especial a telas de celular.

## Tecnologias

- **Frontend:** HTML, CSS e JavaScript nativos em `public/`.
- **Backend:** Python (`server.py`), usando `http.server` e endpoints JSON.
- **Persistência:** SQLite e arquivos de galeria sob o diretório `STUDIO_DATA_DIR` (por padrão `data/`).
- **IA de imagem:** integração pelo servidor, sem expor a chave ao navegador.
- **Testes:** `unittest` para o servidor e `node:test` para as ferramentas do frontend.

## Começar no computador

Requisitos: Python 3.10 ou superior e Node.js para rodar os testes JavaScript. Não é necessário `npm install`.

### Windows (PowerShell)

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

Abra `http://localhost:3000/` para a página inicial ou `http://localhost:3000/caricatura.html` para o Ateliê. O endpoint `http://localhost:3000/api/health` verifica se o backend está respondendo. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

### Configurar a geração de imagens

A geração precisa de uma chave própria do Google Gemini. Coloque-a no arquivo `.env` local, na variável `GEMINI_API_KEY`, seguindo o exemplo em `.env.example`. O backend lê a chave no servidor; não a copie para arquivos em `public/`, JavaScript, capturas de tela ou para um repositório público. O `.gitignore` exclui `.env`, `.venv`, caches e `data/`.

A geração depende da disponibilidade e dos limites da conta Google configurada. Como chamadas de IA podem ter custo, monitore os limites e o uso dessa conta antes de disponibilizar a função publicamente.

## Dados e privacidade

- A foto original enviada para criar uma caricatura é encaminhada ao serviço de IA configurado e não é gravada pelo backend deste projeto.
- A publicação no mural público é uma ação separada e requer consentimento explícito. A arte, nome opcional e legenda ficam no armazenamento do servidor até serem removidos.
- A galeria privada no navegador é armazenada localmente no dispositivo.
- Os dados digitados no formulário de interesse são salvos pelo backend. Antes de usar o formulário em um negócio real, configure aviso de privacidade, canal seguro de acesso aos contatos e rotina de retenção/exclusão.
- O nome, a data de nascimento e as informações exibidas no perfil de idade são tratados no dispositivo, exceto quando a pessoa decide compartilhar um link com esses dados.
- O conteúdo sobre saúde e nutrição tem caráter informativo e não substitui orientação profissional veterinária.

## Testes

Na raiz do projeto:

```bash
python -m unittest discover -s tests -p 'test_*.py' -v
node --check public/site.js
node --check public/age-calculator.js
node --check public/age-profile.js
node --check public/seasonal-theme.js
node --check public/portrait-studio.js
node --test tests/*.test.cjs
```

## Publicação e hospedagem

O projeto precisa de um ambiente que execute Python para oferecer o Ateliê e os endpoints da API; hospedagem somente de arquivos estáticos não executa `server.py`. Em Render, o serviço deve escutar em `0.0.0.0` e na porta fornecida pela variável `PORT`.

**Importante sobre o plano gratuito:** serviços gratuitos podem suspender após períodos sem acesso, e o armazenamento local pode ser apagado em reinícios ou implantações. Isso significa que mural público e contatos mantidos apenas em SQLite local não devem ser tratados como armazenamento durável nesse plano. Para uma demonstração, isso pode ser aceitável; para uso real com dados, configure armazenamento persistente ou banco/armazenamento gerenciado e confirme previamente os custos do plano escolhido. Não foi incluída neste repositório nenhuma chave Gemini.

## Estrutura principal

```text
.
├── server.py
├── requirements.txt
├── .env.example
├── tests/
└── public/
    ├── index.html
    ├── caricatura.html
    ├── styles.css
    ├── site.js
    └── images/
```

Consulte [ENTREGA.md](ENTREGA.md) para o inventário dos arquivos e recursos, [architecture.md](architecture.md) para a arquitetura e [research_notes.md](research_notes.md) para as referências reunidas durante o desenvolvimento.
