# StockFlow Web

Frontend do **StockFlow** — sistema de gestão de estoque e catálogo de produtos. Interface administrativa construída com Next.js, React e TypeScript, consumindo uma API REST com autenticação JWT.

---

## Stack tecnológica

| Camada       | Tecnologia                                             |
| ------------ | ------------------------------------------------------ |
| Framework    | Next.js 16 (App Router)                                |
| UI           | React 19, Tailwind CSS v4                              |
| Linguagem    | TypeScript                                             |
| Server state | TanStack React Query v5                                |
| Tabelas      | TanStack Table v8                                      |
| Gráficos     | Recharts                                               |
| Formulários  | React Hook Form + Zod                                  |
| HTTP         | Axios                                                  |
| Qualidade    | ESLint, Prettier, Husky, Commitlint, Vitest, Storybook |

---

## Funcionalidades implementadas

### Autenticação

- Login com e-mail e senha (`/login`)
- Proteção de rotas privadas (`AuthGuard`) e redirecionamento de visitantes autenticados (`GuestGuard`)
- Sessão via JWT (`accessToken`) com interceptor no cliente HTTP
- Limpeza de sessão no logout e em respostas 401 (exceto tentativa de login)
- Mensagens de erro sanitizadas antes de exibir na UI
- Redirecionamento de `/` para `/login` ou `/dashboard`

### Dashboard

- Visão geral com métricas, alertas de estoque baixo e atividades recentes
- Gráficos analíticos com Recharts (estoque por categoria, movimentações, baixo estoque)
- Dados reais via React Query (`useDashboardMetrics` + `dashboardService.getMetrics()`)
- Agregação temporária no frontend a partir de produtos, categorias e movimentações quando `GET /v1/dashboard/summary` retorna 404

### Produtos (`/products`)

- Listagem paginada com busca, filtros (status, categoria, faixa de estoque) e sincronização com URL
- CRUD completo: criar, editar e excluir
- Formulário com validação Zod (nome, SKU, descrição, categoria, quantidade, estoque mínimo, preço, status)
- Select de categorias carregado da API de categorias ativas

### Categorias (`/categories`)

- Listagem paginada com busca e filtro por status
- CRUD completo: criar, editar e excluir
- Campos: nome, descrição, status (ativa/inativa)

### Movimentação de estoque (`/inventory`)

- Histórico de movimentações com filtros, busca e paginação
- Registro de novas movimentações via modal
- Tipos suportados:
  - **ENTRY** — entrada de estoque
  - **EXIT** — saída de estoque
  - **ADJUSTMENT** — ajuste para quantidade final
- Formulário condicional por tipo (labels, validação, saldo previsto, alerta de estoque insuficiente)
- Integração com produtos ativos no select do formulário
- Invalidação de cache de produtos após movimentação (quantidade atualizada)

### Layout e navegação

- Shell autenticado: sidebar, header, menu do usuário e área principal responsiva
- Design System com componentes reutilizáveis (Button, Input, Select, Card, Table, **DataTable**, Modal, Alert, Badge, etc.)
- Alternância de tema claro/escuro no header e na tela de login (`ThemeToggle`)
- Notificações globais (toasts) para sucesso, erro, aviso e informação nas ações principais
- Banner de consentimento de cookies e páginas legais (`/privacy-policy`, `/terms-of-use`)

### Relatórios e Configurações

- Páginas placeholder (`/relatorios`, `/configuracoes`) — em desenvolvimento

### Auditoria (`/audit`)

- Listagem paginada de logs de auditoria com filtros (ação, entidade, usuário, período)
- Tabela com ação, entidade, usuário, data e botão de detalhes
- Modal com metadados formatados, IP, user agent e entidade afetada
- Sincronização de filtros com URL e preparação para RBAC visual (ADMIN)

---

## Rotas

| Rota              | Acesso  | Descrição                      |
| ----------------- | ------- | ------------------------------ |
| `/`               | Público | Redireciona conforme sessão    |
| `/login`          | Público | Tela de login                  |
| `/dashboard`      | Privado | Painel inicial                 |
| `/products`       | Privado | Catálogo de produtos           |
| `/categories`     | Privado | Categorias                     |
| `/inventory`      | Privado | Movimentação de estoque        |
| `/audit`          | Privado | Logs de auditoria              |
| `/privacy-policy` | Público | Política de Privacidade (LGPD) |
| `/terms-of-use`   | Público | Termos de Uso                  |

Route groups `(public)` e `(private)` organizam layouts; **não entram na URL**.

---

## Theme System

O projeto possui suporte a tema claro e escuro com `ThemeProvider`.

### Recursos

- Dark Mode
- Persistência da preferência
- CSS Variables
- Design Tokens
- Acessibilidade visual

### Conceitos aplicados

- Context API
- Theme Provider
- CSS Variables
- Responsive UI

### Implementação

| Arquivo                                 | Responsabilidade                                                     |
| --------------------------------------- | -------------------------------------------------------------------- |
| `src/providers/theme-provider.tsx`      | Contexto, persistência e classe `.dark` no `<html>`                  |
| `src/hooks/use-theme.ts`                | Hook `useTheme()` (`theme`, `setTheme`, `toggleTheme`, `isDarkMode`) |
| `src/components/layout/ThemeToggle.tsx` | Botão acessível para alternar tema                                   |
| `src/app/globals.css`                   | Tokens em `:root` (light) e `.dark` (dark)                           |
| `src/constants/theme.ts`                | Chave de storage e script anti-flash                                 |

A preferência é salva em `localStorage` (`stockflow-theme`). Sem valor salvo, o tema segue `prefers-color-scheme` do sistema operacional.

---

## Global Notifications

O projeto utiliza um sistema global de notificações para feedbacks de ações do usuário.

### Recursos

- Toasts de sucesso
- Toasts de erro
- Toasts de aviso
- Toasts informativos
- Integração com mutations
- Compatibilidade com Dark Mode

### Conceitos aplicados

- Toast Notification Pattern
- UX Feedback
- Centralized Error Handling

### Implementação

| Arquivo                                             | Responsabilidade                                                              |
| --------------------------------------------------- | ----------------------------------------------------------------------------- |
| `src/providers/toast-provider.tsx`                  | `Toaster` do Sonner integrado ao tema                                         |
| `src/components/feedback/toast.ts`                  | Helpers `showSuccess`, `showError`, `showWarning`, `showInfo`, `showApiError` |
| `src/components/feedback/toast-messages.ts`         | Mensagens amigáveis padronizadas                                              |
| `src/components/feedback/SafeErrorMessage.tsx`      | Erros inline em formulários e modais                                          |
| Hooks de mutation (`use-login`, `use-logout`, CRUD) | Feedback automático em `onSuccess` / `onError`                                |

Erros exibidos via toast passam por `sanitize-api-error` (direta ou indiretamente via `normalizeApiError`). Resolvers de domínio (`getLoginErrorMessage`, `getProductErrorMessage`, etc.) enriquecem mensagens quando necessário.

---

## Frontend Testing

### Tools

- Vitest
- React Testing Library
- Jest DOM
- User Event

### Test Coverage

- UI Components
- Auth Flow
- Forms
- Tables
- Hooks

### Estrutura

| Arquivo                   | Responsabilidade                              |
| ------------------------- | --------------------------------------------- |
| `vitest.config.ts`        | Configuração do runner, alias `@/` e coverage |
| `src/test/setup.ts`       | `jest-dom`, cleanup e mocks de ambiente       |
| `src/test/test-utils.tsx` | `renderWithProviders` (React Query + Theme)   |
| `src/test/mocks/`         | Mocks de navegação e sessão                   |

Comandos:

```bash
npm run test
npm run test:watch
npm run test:coverage
```

---

## Storybook

O projeto utiliza Storybook para documentação visual dos componentes.

### Recursos

- Catálogo de componentes
- Teste visual manual
- Suporte a ThemeProvider
- Stories para Design System
- Stories para layout e feedback

### Conceitos aplicados

- Component Driven Development
- Design System Documentation
- UI Playground

### Estrutura

| Caminho                  | Descrição                                         |
| ------------------------ | ------------------------------------------------- |
| `.storybook/main.ts`     | Configuração do framework Next.js + Vite          |
| `.storybook/preview.tsx` | Decorators (Theme, Toast, globals.css, dark mode) |
| `src/**/*.stories.tsx`   | Stories dos componentes UI, feedback e layout     |

Comandos:

```bash
npm run storybook
npm run build-storybook
```

---

## Audit Trail

O projeto possui interface para visualização de logs de auditoria.

### Recursos

- Listagem de operações
- Filtros por ação, entidade e período
- Visualização de metadados
- Preparação para RBAC visual

### Conceitos aplicados

- Audit Trail
- Compliance UX
- Observability Frontend
- Security Transparency

### Implementação

| Arquivo                                                | Responsabilidade                            |
| ------------------------------------------------------ | ------------------------------------------- |
| `src/features/audit/services/audit-service.ts`         | `GET /v1/audit-logs` com normalização       |
| `src/features/audit/hooks/use-audit-logs.ts`           | React Query para listagem                   |
| `src/features/audit/components/AuditTable.tsx`         | Tabela, loading, empty e `SafeErrorMessage` |
| `src/features/audit/components/AuditDetailsDialog.tsx` | Metadados, IP, user agent                   |
| `src/app/(private)/audit/page.tsx`                     | Rota privada `/audit`                       |

---

## Arquitetura

O projeto segue **Feature-Based Architecture**: cada domínio de negócio vive em `src/features/<domínio>/` com responsabilidades separadas.

```
src/
├── app/                    # Rotas Next.js (App Router)
│   ├── (public)/           # Login e páginas públicas
│   └── (private)/          # Páginas autenticadas
├── components/
│   ├── ui/                 # Design System
│   └── layout/             # AppShell, Sidebar, Header, etc.
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── products/
│   ├── categories/
│   ├── inventory/
│   └── audit/
├── hooks/                  # Hooks compartilhados (ex.: useDebounce, useTheme)
├── providers/              # React Query, Auth, Theme, Toast
├── services/
│   ├── api/                # Cliente Axios
│   └── auth/               # Armazenamento de token
├── styles/                 # Tokens de design
└── constants/              # Navegação, env
```

### Padrão por feature

| Pasta         | Responsabilidade                      |
| ------------- | ------------------------------------- |
| `types/`      | Entidades, DTOs e filtros             |
| `services/`   | Chamadas HTTP e normalização da API   |
| `hooks/`      | React Query (queries e mutations)     |
| `schemas/`    | Validação Zod dos formulários         |
| `components/` | UI específica do domínio              |
| `pages/`      | Container da página (composição)      |
| `constants/`  | Query keys e constantes de integração |

As rotas em `src/app/` são finas: importam a página da feature e aplicam `Suspense` quando necessário.

---

## Frontend ↔ Backend Integration

Documentação detalhada: [`docs/frontend-backend-integration.md`](docs/frontend-backend-integration.md)

### API Base URL

| Ambiente  | Variável              | Exemplo                                                                                              |
| --------- | --------------------- | ---------------------------------------------------------------------------------------------------- |
| Produção  | `NEXT_PUBLIC_API_URL` | `https://stockflow-api-l4x4.onrender.com/api`                                                        |
| Local API | `NEXT_PUBLIC_API_URL` | `http://localhost:8080/api`                                                                          |
| Swagger   | —                     | [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) |

Rotas canônicas em `src/constants/api-paths.ts`. A base **já inclui** `/api` — os services usam paths relativos (`/v1/products`), evitando `/api/api/...`.

```env
# .env.local
NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true
```

### Integrated Modules

| Módulo         | Endpoints principais                                           |
| -------------- | -------------------------------------------------------------- |
| Authentication | `POST /v1/auth/login`, `POST /v1/auth/logout`, `GET /v1/me`    |
| Products       | `GET\|POST /v1/products`, `PATCH\|DELETE /v1/products/:id`     |
| Categories     | `GET\|POST /v1/categories`, `PATCH\|DELETE /v1/categories/:id` |
| Inventory      | `GET\|POST /v1/inventory/movements`                            |
| Dashboard      | `GET /v1/dashboard/summary` (+ agregação frontend)             |
| Audit          | `GET /v1/audit-logs`                                           |

- **JWT Bearer** — interceptor Axios em `api-client.ts`
- **React Query** — queries, mutations e invalidação entre módulos
- **Response mapping** — normalizers em cada `*-service.ts` e `api-response.ts`

### Demo Mode

O modo demo (`NEXT_PUBLIC_ENABLE_DEMO_AUTH=true`) permite navegar pela interface **sem depender da API** durante desenvolvimento ou apresentação. Use o botão **"Entrar em modo demo"** na tela de login.

| Modo | Como ativar                 | API necessária? |
| ---- | --------------------------- | --------------- |
| Real | Login com e-mail/senha      | Sim             |
| Demo | Botão "Entrar em modo demo" | Não             |

Para desativar o demo: `NEXT_PUBLIC_ENABLE_DEMO_AUTH=false` e reinicie o servidor.

### Validation

- [ ] Login real com credenciais do backend
- [ ] JWT Bearer nas rotas privadas
- [ ] Listagem e CRUD de produtos e categorias
- [ ] Movimentações de estoque
- [ ] Dashboard com métricas da API
- [ ] Modo demo como fallback local

Comandos:

```bash
npm run lint
npm run typecheck
npm run dev
```

---

## Como rodar

### Pré-requisitos

- Node.js 20+
- npm
- API StockFlow em execução (variável `NEXT_PUBLIC_API_URL`)

### Instalação

```bash
npm install
```

### Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Se houver erro de cache, **Internal Server Error (500)** ou mensagens do Turbopack como `Unable to open static sorted file` / `Compaction failed`:

```bash
npm run dev:clean
```

O script encerra processos Node órfãos nas portas 3000–3005, remove `.next` e reinicia o servidor. Para apenas limpar o cache sem subir o dev:

```bash
npm run clean:cache
```

> **Importante:** não rode mais de um `npm run dev` no mesmo projeto ao mesmo tempo — isso corrompe o cache do Turbopack no Windows.

> **Importante:** use **apenas** `src/app/` como App Router. Não crie `app/` na raiz do projeto — o Next.js prioriza essa pasta e ignora `src/app/`, causando 404/500. O script `ensure-app-router.mjs` bloqueia esse conflito no `npm run dev`.

### Build e produção

```bash
npm run build
npm run start
```

### Qualidade de código

```bash
npm run lint          # ESLint
npm run lint:fix      # ESLint com correção automática
npm run typecheck     # TypeScript (tsc --noEmit)
npm run format        # Prettier
npm run format:check  # Verificar formatação
```

---

## Conceitos aplicados

- **Feature-Based Architecture** — domínios isolados e escaláveis
- **Server State** — TanStack React Query para cache, mutations e invalidação
- **Form Validation** — React Hook Form + Zod
- **URL State** — filtros e paginação sincronizados com query params
- **Debounce** — busca com atraso de 300ms
- **CRUD Pattern** — dialogs de criação, edição e exclusão
- **Domain Driven Frontend** — formulários condicionais por regra de negócio (movimentação de estoque)
- **Data Table Pattern** — TanStack Table com colunas por feature e `DataTable` reutilizável

---

## Dashboard

O dashboard consome dados reais da API usando **React Query**.

### Métricas exibidas

- Total de produtos
- Produtos com baixo estoque
- Categorias cadastradas
- Movimentações recentes
- Valor estimado em estoque (quando produtos possuem preço)
- Alertas operacionais

### Conceitos aplicados

- Server State
- Aggregated Data
- React Query Cache
- Loading/Error/Empty States

### Fluxo de dados

1. `useDashboardMetrics` dispara `dashboardService.getMetrics()`
2. O service tenta `GET /dashboard`; se retornar 404, agrega dados de `/products`, `/categories` e `/stock-movements`
3. `dashboard-mappers` transforma a resposta em cards, alertas e atividades
4. `DashboardSummary` renderiza métricas, gráficos, `StockAlertCard` e `RecentActivityCard`

---

## Analytics & Charts

O dashboard utiliza **Recharts** para visualização de dados operacionais.

### Gráficos implementados

- Estoque por categoria
- Movimentações de entrada e saída
- Produtos com baixo estoque

### Componentes

| Arquivo                                                             | Gráfico                            |
| ------------------------------------------------------------------- | ---------------------------------- |
| `src/features/dashboard/components/charts/StockByCategoryChart.tsx` | Produtos por categoria             |
| `src/features/dashboard/components/charts/StockMovementChart.tsx`   | Entradas, saídas e ajustes         |
| `src/features/dashboard/components/charts/LowStockChart.tsx`        | Estoque atual vs. mínimo           |
| `src/features/dashboard/utils/dashboard-chart-mappers.ts`           | Transformação de dados para séries |

### Conceitos aplicados

- Data Visualization
- Responsive Charts
- Data Transformation
- Dashboard Analytics

### Future Improvements

- Endpoint agregado para analytics
- Filtros por período
- Exportação de relatórios

---

## Data Tables

O projeto utiliza **TanStack Table** para criação de tabelas reutilizáveis, performáticas e desacopladas das regras de negócio.

### Recursos implementados

- Colunas tipadas
- Ordenação client-side por coluna
- Estados de loading, vazio e erro
- Ações por linha
- Reuso em múltiplas features

### Componentes

| Arquivo                                       | Responsabilidade                                 |
| --------------------------------------------- | ------------------------------------------------ |
| `src/components/ui/DataTable.tsx`             | Tabela genérica (headless + UI do Design System) |
| `src/components/ui/DataTableColumnHeader.tsx` | Cabeçalho sortable com indicador visual          |

### Definição de colunas por feature

| Arquivo                                                        | Módulo                   |
| -------------------------------------------------------------- | ------------------------ |
| `src/features/products/components/product-columns.tsx`         | Produtos                 |
| `src/features/categories/components/category-columns.tsx`      | Categorias               |
| `src/features/inventory/components/stock-movement-columns.tsx` | Movimentações de estoque |

### Módulos que utilizam DataTable

- Produtos
- Categorias
- Movimentações de estoque

---

## Security & Privacy

### Security Practices

- JWT Authentication
- Protected Routes
- Session cleanup on logout
- 401 handling
- Sanitized API errors
- Safe UI error messages

### LGPD Practices

- Privacy Policy page
- Terms of Use page
- Cookie consent banner
- Data minimization
- Privacy notice components

### Future Improvements

- Move tokens to HttpOnly cookies
- Add role-based access control in UI
- Add security headers review
- Exportação de logs de auditoria (CSV/PDF)

---

## Relacionamento entre entidades

```
Categorias ──< Produtos ──< Movimentações de estoque
                  │
                  └── quantity (atualizada via API ao registrar movimentação)
```

- Produtos referenciam categorias via `categoryId`
- Movimentações referenciam produtos via `productId`
- O formulário de produtos consome categorias ativas da API de categorias
- O formulário de movimentação consome produtos ativos da API de produtos

---

## Documentação adicional

- [`src/README.md`](src/README.md) — visão da arquitetura frontend
- [`src/app/README.md`](src/app/README.md) — convenções do App Router
- [`src/features/*/README.md`](src/features/) — detalhes por módulo
- [`prompt/`](prompt/) — especificações e prompts de implementação do projeto

---

## Autora

**Viviane Aguiar** — [LinkedIn](https://www.linkedin.com/in/vivianeaguiarc/)

---

## Licença

Projeto privado (`private: true` no `package.json`).
