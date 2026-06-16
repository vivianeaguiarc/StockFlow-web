Você é um QA Engineer Sênior especialista em Playwright, Next.js, testes E2E, fluxos críticos de usuário e qualidade de aplicações SaaS.

Quero implementar testes E2E no frontend do StockFlow usando Playwright.

Contexto:

- O projeto está publicado na Vercel.
- Existe modo demo.
- Existem páginas públicas e privadas.
- O objetivo é garantir que os principais fluxos funcionem de ponta a ponta.

Fundamentos aplicados:

1. E2E Testing.
2. User Journey Testing.
3. Regression Testing.
4. QA Automation.
5. Fluxos críticos.
6. README evolutivo.

Tarefas:

1. Instalar Playwright:

npm install -D @playwright/test
npx playwright install

2. Criar configuração:

playwright.config.ts

3. Criar estrutura:

e2e/
├── auth.spec.ts
├── navigation.spec.ts
├── products.spec.ts
├── categories.spec.ts
├── inventory.spec.ts
└── accessibility.spec.ts

4. Criar testes para:

### Auth

- acessar /login
- entrar em modo demo
- redirecionar para /dashboard
- fazer logout

### Navigation

- navegar entre Dashboard, Produtos, Categorias, Estoque, Auditoria e Perfil

### Products

- visualizar tabela de produtos
- abrir modal de novo produto
- validar campos obrigatórios

### Categories

- visualizar tabela de categorias
- abrir modal de nova categoria
- validar campos obrigatórios

### Inventory

- visualizar histórico de movimentações
- abrir modal de nova movimentação

### Accessibility básica

- verificar títulos principais
- botões com nomes acessíveis
- navegação por links principais

5. Adicionar scripts no package.json:

- "test:e2e"
- "test:e2e:ui"
- "test:e2e:headed"

6. Configurar baseURL para:

- local: http://localhost:3000
- produção: https://stock-flow-web-six.vercel.app

7. Atualizar README:

## E2E Testing

O projeto utiliza Playwright para testar fluxos críticos.

### Fluxos cobertos

- Login demo
- Navegação interna
- Produtos
- Categorias
- Estoque
- Acessibilidade básica

8. Não alterar regras de negócio.
9. Não remover modo demo.

Ao final:

- Explique arquivos criados.
- Explique o que são testes E2E.
- Explique como rodar localmente.
- Explique como testar a versão da Vercel.
