# StockFlow

**SaaS Multi-Tenant para gestão de estoque**, desenvolvido com foco em arquitetura escalável, segurança, experiência de usuário e boas práticas de engenharia de software.

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Redis](https://img.shields.io/badge/Redis-Cache-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-000?logo=vercel&logoColor=white)](https://vercel.com/)
[![Render](https://img.shields.io/badge/Render-API-46E3B7?logo=render&logoColor=black)](https://render.com/)
[![License](https://img.shields.io/badge/License-Private-lightgrey)](#licença)

---

## Visão Geral

Pequenas e médias empresas frequentemente controlam estoque em planilhas ou sistemas fragmentados — gerando inconsistências, pouca visibilidade operacional e dificuldade para auditar alterações.

O **StockFlow** centraliza **produtos**, **categorias**, **movimentações de estoque** e **indicadores gerenciais** em uma plataforma web B2B, com suporte a **múltiplas empresas (multi-tenant)**, **dashboard executivo** e trilha de auditoria para conformidade.

**Objetivo do projeto:** demonstrar um produto SaaS completo — do frontend publicado à API documentada — com modo demo para avaliação imediata por recrutadores e stakeholders técnicos.

---

## Demo Online

| Ambiente      | URL                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------- |
| **Frontend**  | [stock-flow-web-six.vercel.app](https://stock-flow-web-six.vercel.app)                       |
| **Backend**   | [stockflow-api-l4x4.onrender.com/api](https://stockflow-api-l4x4.onrender.com/api)           |
| **Swagger**   | [stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) |
| **Storybook** | [stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)                     |

### Acesso demo

1. Acesse o [frontend](https://stock-flow-web-six.vercel.app/login)
2. Clique em **Entrar em modo demo**
3. Perfil sugerido: **Administrador** (via menu ☰ → Perfil demo)
4. Tenant sugerido: **Tech Solutions** (via menu ☰ → trocar empresa)

> O modo demo usa dados simulados segmentados por tenant — ideal para explorar a UI sem depender do cold start da API no Render. Detalhes em [`docs/deployment.md`](docs/deployment.md).

---

## Screenshots

### Login

Autenticação com dark/light mode, i18n (pt-BR / en-US), LGPD e modo demo.

![Tela de login — dark mode](docs/screenshots/1-login-dark.png)

### Dashboard Executivo

KPIs gerenciais, valor total em estoque, produtos críticos e insights automáticos.

![Dashboard executivo](docs/screenshots/3-dashboard-0.png)

### Produtos

Listagem com busca, filtros, status de estoque, exportação e ações administrativas.

![Módulo de produtos](docs/screenshots/5-products.png)

### Categorias

Organização do catálogo por categorias com CRUD e paginação.

![Módulo de categorias](docs/screenshots/4-categories.png)

### Estoque

Histórico de entradas, saídas e ajustes com rastreabilidade operacional.

![Módulo de estoque](docs/screenshots/7-inventory.png)

### Auditoria

Rastreabilidade de ações para conformidade e suporte à LGPD.

![Módulo de auditoria](docs/screenshots/6-audity.png)

### Notificações

Central de eventos persistentes com leitura e filtros.

![Central de notificações](docs/screenshots/9-notifications.png)

---

## Funcionalidades

### Authentication

- Login com JWT e interceptor Axios
- Rotas protegidas (`AuthGuard` / `GuestGuard`)
- Modo demo com sessão local
- Session management (login, logout, limpeza em 401)

### Dashboard Executivo

- KPIs gerenciais com níveis visual (positivo · atenção · crítico)
- Valor total em estoque e produtos críticos
- Insights automáticos e gráficos analíticos (Recharts)
- Agregação client-side em modo demo

### Produtos

- CRUD completo
- Busca com debounce, filtros e paginação
- Exportação CSV, Excel e PDF

### Categorias

- CRUD completo
- Busca, filtros e paginação
- Exportação de todos os registros dos filtros atuais (até 1.000 por arquivo)

### Estoque

- Entrada, saída e ajuste de quantidade
- Histórico de movimentações com filtros
- Invalidação automática de cache de produtos

### Auditoria

- Logs de ações com detalhes (entidade, usuário, metadados)
- Filtros por período, ação e entidade
- Apoio à conformidade LGPD

### Notificações

- Central persistente (drawer + página dedicada)
- Lidas / não lidas com badge no header
- Eventos de produtos, estoque, auditoria e exportação

### Multi-Tenant

- Tenant Switcher e badge de empresa ativa
- Dados demo isolados por tenant
- Header `X-Tenant-Id` preparado no `apiClient`

### Segurança e LGPD

- RBAC visual (ADMIN · MANAGER · OPERATOR)
- Sanitização de erros e dados sensíveis (Sentry)
- Política de Privacidade e Termos de Uso
- Banner de consentimento de cookies

### UI/UX

- Dark mode com persistência
- i18n pt-BR / en-US (next-intl)
- PWA (manifest, service worker, página offline)
- Design System + Storybook publicado
- Layout responsivo (mobile drawer, tabelas adaptáveis)

> Detalhes técnicos por módulo: [`src/features/`](src/features/) · case study: [`docs/case-study.md`](docs/case-study.md)

---

## Arquitetura

```
Frontend (Next.js)
        ↓
    API REST (HTTPS · JSON · JWT)
        ↓
Backend (Node.js · NestJS)
        ↓
PostgreSQL (Prisma)  +  Redis
```

O **frontend** segue arquitetura **feature-based** (`src/features/`), com React Query para server state, providers globais e Design System reutilizável. O **backend** expõe API REST versionada (`/v1/...`), documentada no Swagger, com autenticação JWT, suporte multi-tenant e auditoria de operações sensíveis. **Redis** atua em cache e sessões; **PostgreSQL** persiste o domínio relacional via Prisma.

Integração frontend ↔ API: [`docs/frontend-backend-integration.md`](docs/frontend-backend-integration.md)

---

## Tecnologias

### Frontend

Next.js · React · TypeScript · TanStack React Query · React Hook Form · Zod · TanStack Table · Recharts · next-intl · Axios · Tailwind CSS v4 · Storybook · Vitest · Playwright · PWA

### Backend

Node.js · NestJS · TypeScript · Prisma · PostgreSQL · Redis · Swagger/OpenAPI · Docker

### Qualidade e DevOps

ESLint · Prettier · Husky · Commitlint · GitHub Actions · Vercel · Render · Sentry

---

## Conceitos Aplicados

- Clean Architecture
- SOLID
- Separation of Concerns
- Feature-Based Architecture
- Domain-Driven Frontend
- Server State com React Query
- Multi-Tenant Architecture
- RBAC
- Audit Trail
- LGPD
- Observability
- Design System
- Component Driven Development

---

## Estrutura do Projeto

Este repositório contém o **frontend** (`stockflow-web`).

```
src/
├── app/              # Rotas Next.js (App Router)
├── components/       # Design System, layout, feedback
├── features/         # Módulos de negócio (auth, dashboard, products…)
├── providers/        # Theme, Auth, Query, Toast, Tenant, repositórios de dados
├── services/         # HTTP client, sessão, realtime, repositórios (API/demo)
├── demo/             # Fixtures e repositórios do modo demo por tenant
├── hooks/            # Hooks compartilhados
├── i18n/             # Locales, mensagens, routing
└── styles/           # Tokens e estilos globais

docs/
├── screenshots/      # Capturas para README e portfólio
├── case-study.md
├── production-readiness.md
├── deployment.md
└── storybook-deployment.md
```

---

## Como Executar

**Pré-requisitos:** Node.js 20+ · npm

```bash
git clone https://github.com/vivianeaguiarc/StockFlow-web.git
cd stockflow-web
npm install
cp .env.example .env.local   # configure as variáveis
npm run dev                  # http://localhost:3000
```

```bash
npm run build      # build de produção
npm run start      # servidor de produção
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run test       # Vitest
```

Cache Turbopack no Windows: `npm run dev:clean`

---

## Variáveis de Ambiente

Template completo: [`.env.example`](.env.example)

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_ENABLE_DEMO_AUTH=
NEXT_PUBLIC_WS_URL=
NEXT_PUBLIC_SENTRY_DSN=
```

Não inclua valores sensíveis no repositório. Configure na Vercel para produção — ver [`docs/deployment.md`](docs/deployment.md).

---

## Testes

| Ferramenta     | Escopo                                   |
| -------------- | ---------------------------------------- |
| **Vitest**     | Componentes, hooks, utilitários          |
| **Playwright** | Fluxos E2E (login demo, CRUD, navegação) |

```bash
npm run test              # unitários / componentes
npm run test:coverage     # cobertura
npm run test:e2e          # E2E headless
npm run test:e2e:headed   # E2E com navegador visível
```

---

## Storybook

Design System documentado e publicado em [stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app).

```bash
npm run storybook          # http://localhost:6006
npm run build-storybook    # gera storybook-static/
```

Guia de deploy: [`docs/storybook-deployment.md`](docs/storybook-deployment.md)

---

## Documentação

| Documento                                                                      | Conteúdo                                  |
| ------------------------------------------------------------------------------ | ----------------------------------------- |
| [`docs/case-study.md`](docs/case-study.md)                                     | Case study completo para portfólio        |
| [`docs/production-readiness.md`](docs/production-readiness.md)                 | Segurança, LGPD, performance, deploy      |
| [`docs/deployment.md`](docs/deployment.md)                                     | Vercel, Render, env vars, troubleshooting |
| [`docs/storybook-deployment.md`](docs/storybook-deployment.md)                 | Storybook online e CI                     |
| [`docs/frontend-backend-integration.md`](docs/frontend-backend-integration.md) | Endpoints, JWT, payloads                  |
| [`docs/demo-script.md`](docs/demo-script.md)                                   | Roteiro de demonstração ao vivo           |

---

## Roadmap

Melhorias futuras reais — funcionalidades já entregues (i18n, PWA, dark mode, multi-tenant visual, dashboard executivo, Storybook online) foram removidas desta lista.

- [ ] Migração de tokens para **HttpOnly cookies** (requer suporte no backend)
- [ ] **CSP mais restritiva** com nonces
- [ ] **WebSocket real** no backend (frontend já preparado com Socket.IO)
- [ ] Módulo de **Relatórios** (rota ainda em _coming soon_)
- [ ] **Configurações** completas (perfil e alteração de senha na UI)
- [ ] Upload de **imagens de produto**
- [ ] Exportação avançada de relatórios
- [ ] Permissões RBAC vindas **100% da API**
- [ ] E2E no CI contra Preview Deployments

---

## Autor

**Viviane Aguiar**  
Desenvolvedora Fullstack

- GitHub: [github.com/vivianeaguiarc](https://github.com/vivianeaguiarc)
- LinkedIn: [linkedin.com/in/vivianeaguiarc](https://www.linkedin.com/in/vivianeaguiarc/)

---

## Licença

Projeto privado — uso restrito (`private: true`).
