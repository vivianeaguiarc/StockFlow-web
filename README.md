# StockFlow

> Plataforma SaaS de **gestão de estoque** e catálogo de produtos — do cadastro ao rastreamento de movimentações, com dashboard analítico, auditoria e práticas de segurança alinhadas à LGPD.

[TypeScript](https://www.typescriptlang.org/)
[Next.js](https://nextjs.org/)
[React](https://react.dev/)
[Vitest](https://vitest.dev/)
[Storybook](https://storybook.js.org/)

---

## Visão Geral

### Problema resolvido

Pequenas e médias empresas frequentemente controlam estoque em planilhas ou sistemas fragmentados, o que gera inconsistências, falta de visibilidade operacional e dificuldade para auditar alterações. O **StockFlow** centraliza produtos, categorias e movimentações em uma interface web moderna, conectada a uma API REST segura.

### Público-alvo

- Equipes de operações e estoque
- Gestores que precisam de métricas e alertas em tempo real
- Desenvolvedores que buscam referência de arquitetura frontend escalável

### Objetivo do sistema

Oferecer um painel administrativo completo para **cadastrar produtos**, **organizar categorias**, **registrar entradas, saídas e ajustes de estoque**, **acompanhar indicadores no dashboard** e **consultar logs de auditoria** — com autenticação JWT, UX responsiva e suporte a tema claro/escuro.

---

## Live Demo

| Ambiente         | URL                                                                                                  | Status        |
| ---------------- | ---------------------------------------------------------------------------------------------------- | ------------- |
| 🌐 **Frontend**  | [https://stock-flow-web-six.vercel.app/dashboard](https://stock-flow-web-six.vercel.app/dashboard)   | ✅ Publicado  |
| ⚙️ **Backend**   | [https://stockflow-api-l4x4.onrender.com/api](https://stockflow-api-l4x4.onrender.com/api)           | ✅ Publicado  |
| 📖 **Swagger**   | [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) | ✅ Disponível |
| 🎨 **Storybook** | [https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)                     | ✅ Publicado  |

> **Modo demo:** configure `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` na Vercel para recrutadores explorarem a UI sem depender da API (cold start Render). Guia completo: `[docs/deployment.md](docs/deployment.md)` · Prontidão para produção: `[docs/production-readiness.md](docs/production-readiness.md)` · Auditoria pós-deploy: `[docs/visual-audit-report.md](docs/visual-audit-report.md)`

📋 **[Case Study completo](docs/case-study.md)** — problema de negócio, arquitetura, desafios técnicos e soluções (ideal para recrutadores e portfólio).

---

## Status do projeto

| Área                     | Status                                                                        |
| ------------------------ | ----------------------------------------------------------------------------- |
| **Frontend (Vercel)**    | ✅ Publicado e funcional                                                      |
| **API (Render)**         | ✅ Publicada — Swagger disponível                                             |
| **Modo demo**            | ✅ Ativo para avaliação sem API                                               |
| **i18n (pt-BR / en-US)** | ✅ Implementado                                                               |
| **PWA**                  | ✅ Manifest, SW e página offline                                              |
| **Segurança / LGPD**     | ✅ Headers OWASP, políticas, consentimento                                    |
| **Observabilidade**      | ✅ Sentry configurado                                                         |
| **Testes**               | ✅ 43 Vitest · E2E Playwright com locale                                      |
| **Storybook**            | ✅ Publicado — [storybook.vercel.app](https://stockflow-storybook.vercel.app) |

**Veredito:** pronto para **divulgação pública** e portfólio. Melhorias futuras (HttpOnly cookies, CSP com nonces) estão em [Future Improvements](#future-improvements).

---

## Demo Mode

O projeto possui **modo demonstração** com dados simulados para avaliação sem dependência da API.

| Recurso             | Descrição                                                                            |
| ------------------- | ------------------------------------------------------------------------------------ |
| **Ativação**        | Botão "Entrar em modo demo" em `/login` (requer `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true`) |
| **Dados simulados** | Produtos, categorias, estoque, auditoria e dashboard em `src/demo/`                  |
| **Badge**           | "Demo Mode" no header quando a sessão demo está ativa                                |
| **Login real**      | Continua disponível — integração com API Render inalterada                           |

Após entrar em modo demo, os hooks React Query servem fixtures locais (paginação e filtros funcionam). Mutations reais da API não são substituídas — o foco é visualização para recrutadores.

---

## Internationalization

O frontend usa **[next-intl](https://next-intl.dev/)** com roteamento por locale, dicionários de tradução e persistência de preferência no cookie `NEXT_LOCALE`.

### Locales

| Locale  | Idioma    | Padrão |
| ------- | --------- | ------ |
| `pt-BR` | Português | ✅     |
| `en-US` | English   |        |

URLs seguem o prefixo de locale: `/pt-BR/dashboard`, `/en-US/products`. O middleware redireciona rotas sem prefixo para o locale padrão ou o salvo no cookie.

### Concepts

| Conceito                     | Aplicação no StockFlow                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| **i18n**                     | Infraestrutura (`next-intl`, middleware, `[locale]` routing, `LanguageSwitcher`)     |
| **Localization (l10n)**      | Formatação de datas/números com `Intl` e cópia adaptada por locale                   |
| **Translation dictionaries** | Arquivos JSON em `src/i18n/messages/` (`pt-BR.json`, `en-US.json`)                   |
| **Scalable UI copy**         | Chaves namespaced (`auth.loginTitle`, `products.newProduct`) — sem strings hardcoded |

### Estrutura

```
src/i18n/
├── messages/
│   ├── pt-BR.json
│   └── en-US.json
├── config.ts      # locales, defaultLocale, cookie
├── request.ts     # getRequestConfig (server)
└── routing.ts     # Link, redirect, useRouter, usePathname
```

O seletor de idioma (`src/components/layout/LanguageSwitcher.tsx`) está no header autenticado e nas telas públicas (login/registro).

### Adicionar novo idioma

1. Criar `src/i18n/messages/<locale>.json` (copiar `en-US.json` como base).
2. Registrar o locale em `src/i18n/config.ts` (`locales` e `localeLabels`).
3. Traduzir as chaves do dicionário.
4. O middleware e o `LanguageSwitcher` passam a oferecer o novo idioma automaticamente.

---

## Visual Tour

Screenshots e GIFs deste repositório demonstram **funcionalidades reais** do StockFlow — não são mockups estáticos. Cada imagem reflete telas implementadas no frontend, integradas à API REST (ou ao modo demo para apresentações offline).

| Tipo           | Pasta                                    | Uso                                                          |
| -------------- | ---------------------------------------- | ------------------------------------------------------------ |
| 📸 Screenshots | `[docs/screenshots/](docs/screenshots/)` | Visão estática de cada módulo — ideal para README e LinkedIn |
| 🎬 GIFs        | `[docs/gifs/](docs/gifs/)`               | Fluxos interativos — CRUD, login, movimentação de estoque    |
| 🎨 Assets      | `[docs/assets/](docs/assets/)`           | Logos, banners e material auxiliar                           |

**Guias:**

- `[docs/screenshots-guide.md](docs/screenshots-guide.md)` — quais telas capturar e como nomear
- `[docs/demo-script.md](docs/demo-script.md)` — roteiro para demo ao vivo ou gravação
- `[docs/recruiter-checklist.md](docs/recruiter-checklist.md)` — checklist antes de publicar

> Após adicionar imagens, descomente as linhas `![...]` nas seções abaixo.

---

## Screenshots

Capturas estáticas das principais telas. Salve os arquivos em `docs/screenshots/` e descomente as referências.

### Login

_Placeholder — `docs/screenshots/login.png` · rota `/login`_

### Dashboard

_Placeholder — `docs/screenshots/dashboard.png` · rota `/dashboard`_

### Produtos

_Placeholder — `docs/screenshots/products.png` · rota `/products`_

### Categorias

_Placeholder — `docs/screenshots/categories.png` · rota `/categories`_

### Estoque

_Placeholder — `docs/screenshots/inventory.png` · rota `/inventory`_

### Auditoria

_Placeholder — `docs/screenshots/audit.png` · rota `/audit`_

### Perfil

_Placeholder — `docs/screenshots/profile.png` · menu do usuário no header_

---

## Demonstrações

GIFs animados dos fluxos principais. Salve os arquivos em `docs/gifs/` e descomente as referências.

### Fluxo de Login

_Placeholder — `docs/gifs/login-flow.gif` · autenticação JWT ou modo demo_

### CRUD de Produtos

_Placeholder — `docs/gifs/products-crud.gif` · criar, editar, filtrar e excluir_

### CRUD de Categorias

_Placeholder — `docs/gifs/categories-crud.gif` · gestão de categorias_

### Movimentação de Estoque

_Placeholder — `docs/gifs/inventory-movement.gif` · entrada, saída e ajuste_

### Dashboard

_Placeholder — `docs/gifs/dashboard-tour.gif` · métricas, alertas e gráficos_

---

## Funcionalidades

### Authentication

- JWT Authentication com interceptor Axios (`Bearer` token)
- Protected Routes via `AuthGuard` e redirecionamento com `GuestGuard`
- Session Management — login, logout, persistência de token e limpeza em 401
- Modo demo para navegação offline da UI

### Dashboard

- Métricas operacionais (produtos, categorias, movimentações, valor em estoque)
- Alertas de estoque baixo com cards dedicados
- Analytics com gráficos Recharts (estoque por categoria, movimentações, produtos críticos)

### Products

- CRUD completo (criar, editar, excluir)
- Busca com debounce
- Paginação server-side
- Filtros por status, categoria e faixa de estoque (sincronizados com URL)

### Categories

- CRUD completo
- Busca e filtro por status
- Paginação com query params na URL

### Inventory

- **Entrada** (`ENTRY`) — incremento de quantidade
- **Saída** (`EXIT`) — decremento com validação de saldo
- **Ajustes** (`ADJUSTMENT`) — correção para quantidade final
- Histórico paginado, filtros e invalidação automática de cache de produtos

### Audit Trail

- Logs de operações com listagem paginada
- Rastreabilidade — ação, entidade, usuário, IP, user agent e metadados
- Filtros por ação, entidade, usuário e período
- Preparação para RBAC visual (restrito a ADMIN)

### User Profile

- Exibição de dados do usuário autenticado no header (`GET /v1/me`)
- Menu do usuário com logout e limpeza de sessão
- Página de configurações (perfil e alteração de senha) — _em desenvolvimento_

### Security & Privacy

- LGPD — Política de Privacidade (`/privacy-policy`) e Termos de Uso (`/terms-of-use`)
- Consentimento — banner de cookies com armazenamento local
- Sanitização de erros — mensagens seguras via `sanitize-api-error` e `SafeErrorMessage`

### UI/UX

- Dark Mode com persistência e tokens CSS
- Design System — Button, Input, Card, Badge, Alert, Modal, DataTable, Skeleton e mais
- Storybook — catálogo visual com suporte a tema claro/escuro (local)
- Toasts globais (Sonner) para feedback de ações
- Layout responsivo com sidebar, header e estados loading/empty/error

### Internationalization (i18n)

- **next-intl** com rotas `/pt-BR/*` e `/en-US/*`
- Dicionários em `src/i18n/messages/`
- `LanguageSwitcher` no header e telas públicas
- Cookie `NEXT_LOCALE` para persistência de idioma

### Progressive Web App (PWA)

- Web App Manifest e ícones de instalação
- Service worker com cache apenas de assets estáticos
- Página offline (`/offline`) e `InstallPrompt` em Configurações
- Dados autenticados **não** cacheados pelo SW

### Multi-Tenant

Suporte visual a múltiplas empresas (B2B SaaS) com contexto de tenant isolado na UI.

#### Recursos

- **Tenant Switcher** — seletor no header para trocar a empresa ativa
- **Tenant Context** — `TenantProvider` com empresa ativa e lista de memberships
- **Empresa ativa** — badge nas telas de Dashboard, Produtos, Categorias, Estoque e Auditoria
- **Preparado para `X-Tenant-Id`** — header HTTP enviado automaticamente pelo `apiClient`

#### Conceitos Aplicados

- **Multi-Tenant Architecture** — um usuário, várias empresas
- **B2B SaaS** — fluxo típico de troca de organização
- **Tenant Isolation** — contexto e requisições escopadas por tenant (frontend)

**Implementação:** `src/features/tenant/` · demo: `src/demo/tenants.ts`

### Multi-Tenant Demo Data

O modo demo segmenta dados por empresa ativa — trocar no `TenantSwitcher` altera produtos, categorias, estoque, auditoria, notificações e métricas do dashboard.

#### Recursos

- Produtos por tenant
- Categorias por tenant
- Movimentações por tenant
- Auditoria por tenant
- Notificações por tenant (storage isolado por empresa)
- Dashboard recalculado por tenant

#### Conceitos Aplicados

- **Tenant Data Isolation** — fixtures com `tenantId` e `filterByTenant()`
- **Tenant Context** — `activeTenantId` nos hooks e query keys do React Query
- **Multi-Tenant UX** — invalidação de cache ao trocar empresa

**Helpers:** `src/demo/filter-by-tenant.ts` · `src/demo/get-demo-data-by-tenant.ts`

## Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│  Frontend (Next.js 16 · React 19 · TypeScript)              │
│  App Router · React Query · Feature-Based Architecture      │
└─────────────────────────────┬───────────────────────────────┘
                              │ HTTPS · JSON · JWT Bearer
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  API REST (NestJS · TypeScript)                             │
│  Swagger · Validação · Autenticação · Audit Middleware      │
└─────────────────────────────┬───────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌─────────────────────────┐     ┌─────────────────────────┐
│  PostgreSQL (Prisma)    │     │  Redis                  │
│  Dados persistentes     │     │  Cache · Sessões        │
└─────────────────────────┘     └─────────────────────────┘
```

**Fluxo resumido:** o frontend consome endpoints versionados (`/v1/...`) via Axios e React Query. O backend persiste entidades relacionais no PostgreSQL e utiliza Redis para cache e sessões. Logs de auditoria registram operações sensíveis para compliance e observabilidade.

Documentação detalhada de integração: `[docs/frontend-backend-integration.md](docs/frontend-backend-integration.md)`

---

## Tecnologias

### Frontend

| Categoria       | Stack                                          |
| --------------- | ---------------------------------------------- |
| Framework       | Next.js 16 (App Router), React 19              |
| Linguagem       | TypeScript                                     |
| Estilo          | Tailwind CSS v4, CSS Variables (Design Tokens) |
| Server State    | TanStack React Query v5                        |
| Formulários     | React Hook Form + Zod                          |
| Tabelas         | TanStack Table v8                              |
| Gráficos        | Recharts                                       |
| HTTP            | Axios                                          |
| Documentação UI | Storybook 10                                   |
| Testes          | Vitest, React Testing Library, Jest DOM        |
| Qualidade       | ESLint, Prettier, Husky, Commitlint            |

### Backend

| Categoria    | Stack             |
| ------------ | ----------------- |
| Runtime      | Node.js           |
| Framework    | NestJS            |
| Linguagem    | TypeScript        |
| ORM          | Prisma            |
| Banco        | PostgreSQL        |
| Cache        | Redis             |
| Documentação | Swagger (OpenAPI) |

### Infraestrutura

| Ferramenta     | Uso                            |
| -------------- | ------------------------------ |
| Docker         | Containerização local e CI     |
| GitHub Actions | Pipeline de qualidade e deploy |
| Render         | Hospedagem da API em produção  |

---

## Conceitos Aplicados

| Conceito                       | Aplicação no StockFlow                                                |
| ------------------------------ | --------------------------------------------------------------------- |
| **SOLID**                      | Serviços desacoplados, hooks e componentes com responsabilidade única |
| **Clean Architecture**         | Camadas separadas: UI → hooks → services → API                        |
| **Separation of Concerns**     | Features isoladas, providers globais, Design System independente      |
| **React Query**                | Cache, mutations, invalidação cruzada entre módulos                   |
| **Feature-Based Architecture** | Domínios em `src/features/<módulo>/`                                  |
| **Domain-Driven Frontend**     | Formulários condicionais por regra de negócio (ex.: movimentação)     |
| **Design System**              | Componentes reutilizáveis em `src/components/ui/`                     |
| **Storybook**                  | Component Driven Development e documentação visual                    |
| **LGPD**                       | Consentimento, políticas legais e minimização de dados                |
| **JWT**                        | Autenticação stateless com interceptors                               |
| **Audit Trail**                | Rastreabilidade de operações para compliance                          |

---

## Estrutura do Projeto

Este repositório contém o **frontend** (`stockflow-web`). Estrutura simplificada:

```
stockflow-web/
├── .github/workflows/          # CI — lint, typecheck, test, build
├── .storybook/                 # Configuração Storybook
├── docs/                       # Documentação técnica e visual
│   ├── deployment.md           # Deploy Vercel + Render
│   ├── release-checklist.md    # Checklist de release
│   ├── screenshots/            # Capturas estáticas (README, LinkedIn)
│   ├── gifs/                   # Demonstrações animadas
│   ├── assets/                 # Logos e material auxiliar
│   ├── screenshots-guide.md    # Guia de capturas
│   ├── demo-script.md          # Roteiro de apresentação
│   └── recruiter-checklist.md  # Checklist pré-publicação
├── public/                     # Assets estáticos
├── src/
│   ├── app/                    # Rotas Next.js (App Router)
│   │   ├── (public)/           # Login, políticas legais
│   │   └── (private)/          # Dashboard, produtos, estoque…
│   ├── components/
│   │   ├── ui/                 # Design System + stories
│   │   ├── layout/             # Shell, Sidebar, Header
│   │   └── feedback/           # Toasts, erros seguros
│   ├── features/               # Módulos de negócio
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── inventory/
│   │   └── audit/
│   ├── hooks/                  # Hooks compartilhados
│   ├── providers/              # Theme, Auth, Query, Toast
│   ├── services/               # Cliente HTTP e sessão
│   └── test/                   # Setup Vitest e utilitários
├── vitest.config.ts
└── package.json
```

**Padrão por feature:** `types/` · `services/` · `hooks/` · `schemas/` · `components/` · `pages/`

---

## Como Executar

### Pré-requisitos

- Node.js 20+
- npm
- API StockFlow acessível (produção ou local)

### Frontend

```bash
# Clonar e instalar
git clone <url-do-repositorio>
cd stockflow-web
npm install

# Configurar ambiente
cp .env.example .env.local   # ou crie manualmente (ver seção abaixo)

# Desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Se houver erro de cache do Turbopack no Windows:

```bash
npm run dev:clean
```

**Build de produção:**

```bash
npm run build
npm run start
```

### Backend

O backend é um serviço separado (NestJS + Prisma). Para desenvolvimento local:

```bash
# No repositório da API
git clone <url-do-repositorio-backend>
cd stockflow-api
npm install
cp .env.example .env

# Subir PostgreSQL e Redis (Docker)
docker compose up -d

# Migrar banco e iniciar
npx prisma migrate dev
npm run start:dev
```

API local padrão: `http://localhost:8080/api` · Swagger: `http://localhost:8080/api/docs`

> Em produção, utilize a API publicada: [stockflow-api-l4x4.onrender.com](https://stockflow-api-l4x4.onrender.com/api/docs)

---

## Variáveis de Ambiente

### Frontend (`.env.local`)

Template: `[.env.example](.env.example)`

| Variável                       | Obrigatória | Descrição                                     |
| ------------------------------ | ----------- | --------------------------------------------- |
| `NEXT_PUBLIC_API_URL`          | Sim         | Base da API **com** `/api` no final           |
| `NEXT_PUBLIC_ENABLE_DEMO_AUTH` | Não         | `true` habilita o botão "Entrar em modo demo" |
| `NEXT_PUBLIC_SENTRY_DSN`       | Não         | DSN do projeto Sentry para error tracking     |

```bash
cp .env.example .env.local
# Preencha NEXT_PUBLIC_API_URL e NEXT_PUBLIC_ENABLE_DEMO_AUTH
```

```env
# Exemplo — produção (API Render)
NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true
NEXT_PUBLIC_SENTRY_DSN=
```

> **Vercel:** configure as mesmas variáveis em Settings → Environment Variables. Alterações exigem **redeploy**. Ver `[docs/deployment.md](docs/deployment.md)`.

### Backend (`.env` — repositório da API)

| Variável         | Descrição                          |
| ---------------- | ---------------------------------- |
| `DATABASE_URL`   | Connection string PostgreSQL       |
| `REDIS_URL`      | Connection string Redis            |
| `JWT_SECRET`     | Chave para assinatura dos tokens   |
| `JWT_EXPIRES_IN` | Tempo de expiração do access token |
| `PORT`           | Porta do servidor (ex.: `8080`)    |
| `NODE_ENV`       | `development` · `production`       |

> Consulte o `.env.example` do repositório backend para a lista completa.

---

## Deployment

| Camada       | Plataforma                   | Descrição                                                                |
| ------------ | ---------------------------- | ------------------------------------------------------------------------ |
| **Frontend** | [Vercel](https://vercel.com) | Next.js 16 — deploy automático via GitHub                                |
| **Backend**  | [Render](https://render.com) | API NestJS — [Swagger](https://stockflow-api-l4x4.onrender.com/api/docs) |
| **Database** | PostgreSQL                   | Persistência via Prisma ORM                                              |
| **Cache**    | Redis                        | Cache e sessões no backend                                               |

### Deploy rápido (Vercel)

1. Importe o repositório em [vercel.com/new](https://vercel.com/new)
2. Framework: **Next.js** · Node.js **20.x**
3. Configure variáveis: `NEXT_PUBLIC_API_URL` e `NEXT_PUBLIC_ENABLE_DEMO_AUTH`
4. Deploy → atualize a URL na seção **Live Demo**

```bash
# Validar localmente antes do deploy
npm run lint && npm run typecheck && npm run test && npm run build
```

**Documentação completa:** `[docs/deployment.md](docs/deployment.md)` · **Checklist de release:** `[docs/release-checklist.md](docs/release-checklist.md)`

**CI/CD:** GitHub Actions (lint, typecheck, test, build) em `[.github/workflows/ci.yml](.github/workflows/ci.yml)`

---

## Testes

O frontend possui suíte automatizada com **Vitest** e **React Testing Library** (38 testes).

```bash
npm run lint           # ESLint
npm run typecheck      # TypeScript (tsc --noEmit)
npm run test           # Vitest (run once)
npm run test:watch     # Vitest (watch mode)
npm run test:coverage  # Relatório de cobertura
```

**Cobertura atual:** componentes UI, fluxo de autenticação, formulários, tabelas e hooks de mutation.

---

## RBAC Visual

O frontend possui **renderização condicional baseada em permissões** (authorization UI). Menus, botões e ações respeitam o perfil do usuário autenticado.

### Roles

| Role       | Descrição resumida                                      |
| ---------- | ------------------------------------------------------- |
| `ADMIN`    | Acesso total — inclui auditoria e exclusões             |
| `MANAGER`  | Gestão de catálogo e estoque (sem delete nem auditoria) |
| `OPERATOR` | Visualização e registro de movimentações                |

### Recursos

- Menus condicionais na sidebar
- Botões de criação protegidos com `<Can permission="...">`
- Ações de editar/excluir condicionais nas tabelas
- Rota `/audit` protegida com `PermissionGuard`
- Simulação de roles no modo demo (seletor no header)

### Observação de segurança

O RBAC visual **não substitui** validação no backend. Ocultar um botão melhora a UX, mas a API deve continuar rejeitando operações não autorizadas.

**Implementação:** `src/features/auth/constants/permissions.ts` · hook `usePermissions()` · componente `<Can />`

---

## Executive Dashboard

Camada analítica gerencial acima da visão operacional — KPIs, insights automáticos e gráficos executivos.

### KPIs

- Valor total do estoque
- Produtos em risco (atenção / crítico)
- Categoria e produto mais movimentados
- Total de entradas e saídas
- Taxa de movimentação (% do estoque)

### Analytics

- Valor financeiro por categoria
- Ranking de produtos movimentados
- Tendência entradas vs saídas
- Risco operacional (estoque abaixo do mínimo)
- **Executive Summary** com insights automáticos

### Conceitos Aplicados

- **Business Intelligence** — agregação client-side de produtos e movimentações
- **KPI** — indicadores com níveis visual (positivo · atenção · crítico)
- **Analytics Dashboard** — suporte à decisão gerencial sem alterar o backend

**Implementação:** `src/features/dashboard/components/executive/` · agregação em `executive-dashboard-mappers.ts`

---

## Notification Center

Central de notificações persistente no estilo GitHub/Jira — sino no header, drawer lateral e página `/notifications`.

### Recursos

- Notificações persistentes (localStorage, sem alteração no backend)
- Lidas e não lidas com badge no sino
- Activity Feed com histórico consultável
- Busca e filtros (status, tipo, origem)
- Integração com produtos, categorias, estoque, auditoria e exportação

### Conceitos Aplicados

- **Event Driven UI** — mutations disparam `recordNotificationEvent` além dos toasts
- **Notification Center** — drawer + página dedicada com estado read/unread
- **Activity Feed** — linha do tempo de eventos do sistema

**Implementação:** `src/features/notifications/` · helper `notification-events.ts`

---

## Real-time Updates

Camada frontend preparada para eventos em tempo real via Socket.IO, sem substituir a API REST.

### Recursos

- WebSocket client (`socket.io-client`) com conexão única por sessão
- Status de conexão no header (Online · Offline · Reconnecting)
- Invalidação automática do React Query ao receber eventos
- Notificações persistentes integradas ao Notification Center
- Fallback seguro quando `NEXT_PUBLIC_WS_URL` não está configurada ou o backend ainda não expõe WebSocket
- Simulação de eventos em modo demo / desenvolvimento (intervalo de 20–30s)

### Eventos suportados

- Produtos (`PRODUCT_CREATED`, `PRODUCT_UPDATED`, `PRODUCT_DELETED`)
- Categorias (`CATEGORY_CREATED`, `CATEGORY_UPDATED`)
- Estoque (`STOCK_MOVEMENT_CREATED`)
- Auditoria (`AUDIT_LOG_CREATED`)
- Alertas (`LOW_STOCK_ALERT`, `NOTIFICATION_CREATED`)

### Variáveis de ambiente

```env
NEXT_PUBLIC_WS_URL=
```

Deixe vazio para operar somente via REST. A aplicação continua funcionando normalmente.

**Implementação:** `src/services/realtime/` · hook `src/hooks/use-realtime.ts`

---

## Mobile Experience

O frontend foi refinado para telas pequenas, touch e instalação PWA, mantendo o mesmo fluxo de negócio e modo demo.

### Recursos

- Layout responsivo
- Sidebar mobile
- Tabelas adaptáveis
- Modais otimizados
- PWA-ready UX

### Detalhes

| Área                 | Comportamento mobile                                                                 |
| -------------------- | ------------------------------------------------------------------------------------ |
| **Sidebar**          | Drawer com overlay, fecha ao navegar, `Escape`, bloqueio de scroll e foco no painel  |
| **Header**           | Controles compactos, alvos de toque ≥ 44px, tenant/idioma no menu em telas estreitas |
| **Tabelas**          | Scroll horizontal com dica visual; colunas secundárias ocultas abaixo de `md`        |
| **Dashboard**        | Cards empilhados, gráficos com altura adaptativa                                     |
| **Modais / drawers** | Quase tela cheia no mobile, rodapé fixo e `safe-area` em notificações                |
| **PWA**              | `viewport-fit: cover`, zoom permitido, padding lateral para notch/home indicator     |

**Implementação:** `src/components/layout/` · `src/components/ui/DataTable.tsx` · `src/components/ui/modal.tsx` · `src/app/layout.tsx`

---

## Progressive Web App

O StockFlow pode ser instalado como aplicativo web (PWA) com melhor experiência mobile.

### Recursos

- Web App Manifest (`public/manifest.webmanifest`)
- Ícones de instalação (`public/icons/`)
- Modo `standalone` ao abrir da tela inicial
- Página offline (`/offline`) com fallback amigável
- Service worker com cache apenas de assets estáticos
- `InstallPrompt` em Configurações quando o navegador suporta instalação

### Cuidados de segurança

- Dados autenticados **não** são cacheados pelo service worker
- Requests com header `Authorization` são ignorados pelo SW
- Chamadas à API REST (origem externa) não passam por cache
- Apenas `/_next/static/`, ícones e manifest são cacheados localmente

**Implementação:** `public/sw.js` · `src/components/pwa/` · metadata em `src/app/layout.tsx`

---

## Observability

Monitoramento de erros e performance em produção com foco em privacidade e confiabilidade.

### Tools

- Sentry (`@sentry/nextjs`)

### Recursos

- Error tracking (client, server e edge)
- Performance monitoring (`tracesSampleRate`)
- Error Boundary global (`AppErrorBoundary`)
- Sanitização de dados sensíveis (`beforeSend` / `beforeBreadcrumb`)
- Páginas de erro customizadas (`error.tsx`, `not-found.tsx`, `global-error.tsx`)
- Página de teste em desenvolvimento (`/pt-BR/sentry-test`)

### Privacy

- Tokens **não** são enviados (`Authorization`, `accessToken`, `refreshToken`)
- Senhas **não** são enviadas
- Cookies e payloads completos são filtrados
- Usuário identificado apenas com `id` / `email` quando autenticado (demo usa `demo-user`)

**Variável:** `NEXT_PUBLIC_SENTRY_DSN` · ver [`docs/deployment.md`](docs/deployment.md)

**Implementação:** `src/lib/sentry/` · `src/instrumentation.ts` · `src/sentry.*.config.ts`

---

## Reporting & Export

Exportação client-side dos dados visíveis na página atual (paginação aplicada), sem novos endpoints.

### Supported Formats

| Formato          | Biblioteca         | Uso típico                             |
| ---------------- | ------------------ | -------------------------------------- |
| **CSV**          | Browser API + Blob | Planilhas, integrações, análise rápida |
| **Excel (XLSX)** | SheetJS (`xlsx`)   | Relatórios corporativos editáveis      |
| **PDF**          | jsPDF + AutoTable  | Impressão e compartilhamento formal    |

### Modules

- Produtos (`/products`)
- Categorias (`/categories`)
- Estoque (`/inventory`)
- Auditoria (`/audit`)

### Concepts Applied

- **Reporting** — snapshots tabulares dos módulos operacionais
- **File Generation** — geração no navegador via Blob / ArrayBuffer
- **Data Transformation** — mapeamento de entidades para colunas exportáveis

Componente reutilizável: `ExportMenu` em `src/features/export/components/`. Permissão RBAC: `reports:export` (ADMIN e MANAGER; OPERATOR não exporta).

---

## E2E Testing

O projeto utiliza **Playwright** para testar fluxos críticos de ponta a ponta no navegador.

### Fluxos cobertos

- Login demo
- Navegação interna
- Produtos
- Categorias
- Estoque
- Acessibilidade básica

### Executar localmente

Com o app em `http://localhost:3000` (o Playwright pode iniciar o dev server automaticamente):

```bash
npm run test:e2e           # headless (padrão)
npm run test:e2e:headed    # navegador visível
npm run test:e2e:ui        # modo interativo (UI do Playwright)
```

Variável `PLAYWRIGHT_BASE_URL` — origem do app (padrão: `http://localhost:3000`). O locale padrão dos testes é **`pt-BR`** (`PLAYWRIGHT_LOCALE` para alterar). Rotas usam `localePath()` → ex.: `/pt-BR/login`.

### Testar a versão publicada (Vercel)

```bash
# PowerShell
$env:PLAYWRIGHT_BASE_URL="https://stock-flow-web-six.vercel.app"; npm run test:e2e

# Bash
PLAYWRIGHT_BASE_URL=https://stock-flow-web-six.vercel.app npm run test:e2e
```

> Requer `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` na Vercel para os testes de login demo.

**Estrutura:** `[e2e/](e2e/)` · configuração em `[playwright.config.ts](playwright.config.ts)`

---

## Storybook

Catálogo visual do Design System publicado em **[https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)**.

### Rodar localmente

```bash
npm run storybook          # http://localhost:6006
npm run build-storybook    # Build estático em storybook-static/
npm run deploy-storybook   # Build + deploy na Vercel (projeto stockflow-storybook)
```

### Componentes documentados

| Categoria    | Stories                                                                            |
| ------------ | ---------------------------------------------------------------------------------- |
| **UI**       | Button, Input, Card, Badge, Alert, Modal, Spinner, Skeleton, EmptyState, DataTable |
| **Layout**   | Header, Sidebar, ThemeToggle                                                       |
| **Feedback** | SafeErrorMessage, CookieConsentBanner                                              |

Decorators globais: `ThemeProvider`, `ToastProvider`, CSS global e alternância light/dark (addon Themes).

Guia completo de deploy: [`docs/storybook-deployment.md`](docs/storybook-deployment.md)

---

## Roadmap

Funcionalidades já entregues:

- [x] **RBAC visual** — controle de acesso por perfil na UI
- [x] **Exportação CSV** — produtos, movimentações e logs de auditoria
- [x] **Relatórios avançados** — filtros por período e dashboards customizáveis
- [x] **Multi-language (i18n)** — `pt-BR` e `en-US` com next-intl
- [x] **PWA** — manifest, service worker, página offline e install prompt
- [x] **Observabilidade** — Sentry com sanitização de dados sensíveis
- [x] **Hardening de produção** — headers OWASP/CSP, checklist de prontidão

## Future Improvements

Itens planejados — não bloqueiam divulgação:

- [ ] **HttpOnly cookies** — migrar tokens de `localStorage` (requer suporte no backend)
- [ ] **CSP com nonces** — política mais restritiva quando o Next.js permitir
- [x] **Deploy Storybook** — [stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)
- [ ] **Source maps Sentry no CI** — `SENTRY_AUTH_TOKEN` nos secrets para stacks legíveis
- [ ] **WebSockets** — atualizações em tempo real de estoque
- [ ] **Perfil completo** — edição de dados e alteração de senha na UI
- [ ] **E2E no CI** — Playwright contra Preview Deployments

---

## Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

### [Unreleased]

#### Added

- Pós-hardening: lazy load Recharts, Playwright com locale, docs CORS/Sentry, status do projeto no README

#### Added

- Hardening de produção: headers OWASP/CSP, redirect 401 com locale, `.env.example` documentado
- Checklist de prontidão: [`docs/production-readiness.md`](docs/production-readiness.md)

#### Added

- Observabilidade com Sentry (error tracking, performance, Error Boundary, sanitização de dados sensíveis)
- Storybook com stories do Design System, feedback e layout
- Suíte de testes Vitest + React Testing Library
- Módulo de Auditoria (`/audit`) com filtros e detalhes
- Dark Mode com ThemeProvider e persistência
- Notificações globais (Sonner)

#### Added

- Pipeline CI GitHub Actions (lint, typecheck, test, build)
- Guia de deploy Vercel (`[docs/deployment.md](docs/deployment.md)`)
- Checklist de release (`[docs/release-checklist.md](docs/release-checklist.md)`)
- `.env.example` padronizado para Vercel e desenvolvimento local
- Seções **Live Demo** e **Deployment** no README

#### Changed

- `.gitignore` permite commit de `.env.example` (credenciais locais continuam ignoradas)

---

### [0.1.0] — 2026-06-XX

#### Added

- Autenticação JWT e rotas protegidas
- Dashboard com métricas e gráficos Recharts
- CRUD de Produtos e Categorias
- Movimentação de estoque (entrada, saída, ajuste)
- Design System com TanStack Table
- Integração com API REST publicada no Render
- Práticas LGPD (políticas, consentimento, sanitização de erros)

---

## Documentação adicional

| Recurso                                                                        | Descrição                                         |
| ------------------------------------------------------------------------------ | ------------------------------------------------- |
| `[docs/case-study.md](docs/case-study.md)`                                     | Case study — problema, arquitetura e soluções     |
| `[docs/backend-cors.md](docs/backend-cors.md)`                                 | Configuração CORS do backend NestJS               |
| `[docs/production-readiness.md](docs/production-readiness.md)`                 | Checklist segurança, LGPD, performance, deploy    |
| `[docs/visual-audit-report.md](docs/visual-audit-report.md)`                   | Auditoria visual pós-deploy para recrutadores     |
| `[docs/deployment.md](docs/deployment.md)`                                     | Deploy Vercel + Render, env vars, troubleshooting |
| `[docs/storybook-deployment.md](docs/storybook-deployment.md)`                 | Storybook online, build local e deploy Vercel     |
| `[docs/release-checklist.md](docs/release-checklist.md)`                       | Checklist antes de cada release                   |
| `[docs/screenshots-guide.md](docs/screenshots-guide.md)`                       | Guia de capturas de tela                          |
| `[docs/demo-script.md](docs/demo-script.md)`                                   | Roteiro de demonstração ao vivo                   |
| `[docs/recruiter-checklist.md](docs/recruiter-checklist.md)`                   | Checklist antes de publicar no GitHub             |
| `[docs/frontend-backend-integration.md](docs/frontend-backend-integration.md)` | Endpoints, JWT, payloads e troubleshooting        |
| `[src/README.md](src/README.md)`                                               | Visão da arquitetura frontend                     |
| `[src/features/*/README.md](src/features/)`                                    | Detalhes por módulo de negócio                    |

---

## Autor

**Viviane Aguiar**

Desenvolvedora Fullstack com foco em React, Next.js, TypeScript e arquitetura de software escalável.

- 💼 [LinkedIn](https://www.linkedin.com/in/vivianeaguiarc/)
- 🐙 [GitHub](https://github.com/vivianeaguiarc)

---

## Licença

Projeto privado — uso restrito (`private: true`).
