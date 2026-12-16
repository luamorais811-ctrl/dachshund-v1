# Entrega individual — Site Dachshund (Edição Ouro Comercial)

Todos os arquivos estão organizados de forma individual (sem pasta ZIP) para abrir e rodar diretamente no **VS Code + Python**.

- **Prévia temporária (Home):** https://8328-i3uj6zcvz40zw6ylsahru-02932223.us5.manus.computer/
- **Prévia temporária (Ateliê IA + Ecrã Público):** https://8328-i3uj6zcvz40zw6ylsahru-02932223.us5.manus.computer/caricatura.html

## Personalização rápida do Canil (White-Label em 10 segundos)

O Concierge Comercial usa atualmente o nome fictício **`Canil Casa Teckel`** para você apresentar o projeto a diferentes clientes. Quando fechar a venda com o **Canil Filhotes do Vale** (ou qualquer outro canil), basta editar **as primeiras linhas de `public/site.js`**:

```javascript
const KENNEL_BRAND = {
  name: 'Canil Filhotes do Vale',   // Nome oficial do cliente
  whatsappDigits: '5511999990000',  // WhatsApp com DDI + DDD (somente números)
  city: 'Sua Cidade · UF'           // Cidade/Estado do canil
};
```

Todo o site (títulos, mensagens, protocolos e links de WhatsApp nos 3 idiomas) se atualiza automaticamente — sem precisar alterar o HTML.

## Arquivos de código (Front-end & Back-end)

- [Página inicial `public/index.html`](/home/ubuntu/dachshund/public/index.html)
- [Estilos principais e blindagem mobile `public/styles.css`](/home/ubuntu/dachshund/public/styles.css)
- [Lógica da Home, 39 pelagens, Lightbox e Concierge `public/site.js`](/home/ubuntu/dachshund/public/site.js)
- [Cálculo de idade `public/age-calculator.js`](/home/ubuntu/dachshund/public/age-calculator.js)
- [Ecrã Biológico + Comportamento do Momento `public/age-profile.js`](/home/ubuntu/dachshund/public/age-profile.js)
- [Tema sazonal de Natal `public/seasonal-theme.js`](/home/ubuntu/dachshund/public/seasonal-theme.js)
- [Ateliê IA + Ecrã Público `public/caricatura.html`](/home/ubuntu/dachshund/public/caricatura.html)
- [Estilos do Ateliê IA `public/portrait-studio.css`](/home/ubuntu/dachshund/public/portrait-studio.css)
- [Lógica do Ateliê IA e Scanner Holográfico `public/portrait-studio.js`](/home/ubuntu/dachshund/public/portrait-studio.js)
- [Servidor Python (`server.py` — `/api/generate`, `/api/gallery`, `/api/leads`)](/home/ubuntu/dachshund/server.py)
- [Dependências Python `requirements.txt`](/home/ubuntu/dachshund/requirements.txt)
- [Modelo de variáveis `.env.example`](/home/ubuntu/dachshund/.env.example)
- [Testes Python `tests/test_studio_server.py`](/home/ubuntu/dachshund/tests/test_studio_server.py)
- [Testes Node — Idade `tests/age-calculator.test.cjs`](/home/ubuntu/dachshund/tests/age-calculator.test.cjs)
- [Testes Node — Natal `tests/seasonal-theme.test.cjs`](/home/ubuntu/dachshund/tests/seasonal-theme.test.cjs)

## Como rodar no VS Code + Python

1. Abra a pasta do projeto no **VS Code** e aceite instalar as extensões sugeridas em `.vscode/extensions.json` (Python, Pylance, ESLint, Prettier, Live Preview).
2. No terminal integrado do VS Code:
   ```bash
   python -m venv .venv
   # Windows PowerShell: .venv\Scripts\Activate.ps1
   # Mac/Linux: source .venv/bin/activate
   pip install -r requirements.txt
   ```
3. Copie `.env.example` para `.env` e preencha `GEMINI_API_KEY` (para o Ateliê IA funcionar localmente).
4. Inicie o servidor:
   ```bash
   python server.py --host 127.0.0.1 --port 3000
   ```
5. Acesse `http://localhost:3000/` (Home) e `http://localhost:3000/caricatura.html` (Ateliê IA).
6. Para validar tudo a qualquer momento:
   ```bash
   python -m unittest discover -s tests -v
   node --test tests/*.cjs
   ```
7. Todos os pedidos enviados no Concierge Comercial ficam salvos automaticamente no banco SQLite local em `data/public_gallery.db` (tabela `puppy_inquiries`).
