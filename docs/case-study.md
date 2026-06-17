# StockFlow — Case Study

> Plataforma SaaS de gestão de estoque e catálogo de produtos, desenvolvida como produto fullstack com foco em arquitetura escalável, experiência de recrutador e prontidão para produção.

**Links ao vivo**

| Ambiente  | URL                                                                                          |
| --------- | -------------------------------------------------------------------------------------------- |
| Frontend  | [stock-flow-web-six.vercel.app](https://stock-flow-web-six.vercel.app/dashboard)             |
| API       | [stockflow-api-l4x4.onrender.com/api](https://stockflow-api-l4x4.onrender.com/api)           |
| Swagger   | [stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) |
| Storybook | [stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)                     |

---

## Problema

Pequenas e médias empresas frequentemente controlam estoque em **planilhas** ou **sistemas fragmentados**. Isso gera:

- inconsistência entre catálogo, saldo e movimentações;
- pouca visibilidade operacional para gestores;
- dificuldade para **auditar** quem alterou o quê e quando;
- barreiras para escalar o produto em modelo **B2B multi-empresa**.

O StockFlow foi concebido para centralizar produtos, categorias, movimentações de estoque e indicadores gerenciais em uma única plataforma web, com autenticação segura e rastreabilidade de operações.

---

## Objetivos

1. **Operacional** — permitir cadastro de produtos, organização por categorias e registro de entradas, saídas e ajustes de estoque.
2. **Gerencial** — oferecer dashboard operacional e **Dashboard Executivo** com KPIs e insights para tomada de decisão.
3. **SaaS** — preparar a UI para **multi-tenant** (várias empresas por usuário) e **RBAC** (perfis de acesso distintos).
4. **Confiança** — auditoria de ações, conformidade com **LGPD** e observabilidade em produção.
5. **Portfólio** — produto publicado, documentado e demonstrável sem depender sempre da API (modo demo).

---

## Arquitetura

### Visão geral

```
┌─────────────────────────────────────────────────────────────┐
│  Frontend (Next.js 16 · React 19 · TypeScript)              │
│  App Router · React Query · Feature-Based Architecture      │
└─────────────────────────────┬───────────────────────────────┘
                              │ HTTPS · JSON · JWT Bearer
                              │ Header X-Tenant-Id (multi-tenant)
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

### Frontend

| Aspecto         | Decisão                                                               |
| --------------- | --------------------------------------------------------------------- |
| Framework       | Next.js 16 (App Router), React 19, TypeScript                         |
| Organização     | Feature-based (`src/features/<domínio>/`)                             |
| Estado servidor | TanStack React Query v5 — cache, mutations, invalidação por query key |
| UI              | Design System próprio (`src/components/ui/`), Tailwind CSS v4         |
| i18n            | next-intl — rotas `/pt-BR/*` e `/en-US/*`                             |
| Deploy          | Vercel (Production + Preview por PR)                                  |

### Backend

| Aspecto   | Decisão                                             |
| --------- | --------------------------------------------------- |
| Framework | NestJS                                              |
| API       | REST versionada (`/v1/...`), documentada no Swagger |
| Validação | DTOs + pipes de validação                           |
| Auditoria | Middleware de audit trail no backend                |
| Deploy    | Render                                              |

### Database

- **PostgreSQL** como banco relacional principal.
- **Prisma** como ORM — modelagem de produtos, categorias, movimentações, usuários, tenants e logs de auditoria.

### Cache

- **Redis** no backend para cache e sessões, reduzindo carga no PostgreSQL e melhorando latência em operações frequentes.

Documentação de integração: [`frontend-backend-integration.md`](./frontend-backend-integration.md)

---

## Principais Funcionalidades

### Multi-Tenant

- `TenantProvider` com empresa ativa e lista de memberships.
- **Tenant Switcher** no header; badge de empresa nas telas principais.
- Header `X-Tenant-Id` enviado automaticamente pelo `apiClient`.
- No modo demo, dados isolados por tenant (produtos, categorias, estoque, auditoria, notificações e dashboard).

### RBAC

- Perfis `ADMIN`, `MANAGER` e `OPERATOR`.
- Menus, rotas e ações condicionais via `usePermissions()` e componente `<Can />`.
- Simulação de perfis no modo demo (seletor no header).
- **Importante:** RBAC visual complementa — não substitui — a autorização no backend.

### Dashboard Executivo

- KPIs: valor total em estoque, produtos em risco, categorias/produtos mais movimentados, taxa de movimentação.
- Gráficos executivos (valor por categoria, ranking, tendência entradas vs saídas).
- **Executive Summary** com insights automáticos agregados no client.
- Lazy load de gráficos Recharts para performance.

### Auditoria

- Módulo `/audit` com filtros, paginação e detalhes de cada log.
- Rastreabilidade de ações (quem, o quê, quando, entidade afetada).
- Integração com notificações e exportação.

### Notificações

- Central estilo activity feed: sino no header, drawer lateral e página `/notifications`.
- Persistência em `localStorage` (sem alterar contrato da API).
- Eventos disparados por mutations de produtos, categorias, estoque, auditoria e exportação.

### Exportação

- Exportação CSV/PDF de produtos, movimentações e logs de auditoria.
- Relatórios com filtros e metadados de tenant quando aplicável.

### PWA

- Web App Manifest, service worker, página `/offline`.
- Modo `standalone` para instalação em dispositivos móveis.
- Cache apenas de assets estáticos — dados autenticados não são cacheados pelo SW.

### i18n

- Locales `pt-BR` (padrão) e `en-US`.
- Dicionários JSON, `LanguageSwitcher`, formatação com `Intl`.
- Playwright E2E configurado com base URL localizada.

---

## Desafios Técnicos

### Autenticação JWT

- Tokens `accessToken` e `refreshToken` com interceptors Axios.
- Refresh automático, logout em 401 e redirect com locale preservado.
- Sessão demo separada da sessão real (localStorage + flags de ambiente).

### Tenant Context

- Manter estado de empresa ativa sincronizado entre UI, React Query e requisições HTTP.
- Invalidar caches ao trocar tenant para evitar vazamento visual de dados entre empresas.
- Segmentar fixtures demo por `tenantId` sem duplicar toda a base de código.

### React Query

- Query keys incluem `tenantId` e filtros para cache correto por contexto.
- Invalidação cruzada entre módulos (ex.: movimentação → dashboard + produtos).
- Modo demo serve fixtures locais com paginação e filtros funcionais.

### Dados Demo

- Permitir avaliação do produto por recrutadores sem depender do cold start da API no Render.
- Dados realistas por tenant, RBAC simulável e notificações seedadas sem side effects no render (`useSyncExternalStore`).

### Deploy

- Frontend e Storybook em projetos Vercel separados do app Next.js.
- Variáveis de ambiente runtime para modo demo (`ENABLE_DEMO_AUTH`).
- CI com lint, typecheck, test, build e build do Storybook.
- CORS documentado para configuração no backend NestJS.

---

## Soluções Aplicadas

| Desafio               | Solução                                                                    |
| --------------------- | -------------------------------------------------------------------------- |
| JWT + sessão          | `AuthProvider`, interceptors, `clearSession()` com locale no redirect      |
| Multi-tenant          | `TenantProvider`, `X-Tenant-Id`, query keys com `activeTenantId`           |
| Demo sem API          | Fixtures em `src/demo/`, hooks demo-aware, botão na tela de login          |
| Notificações estáveis | Snapshot read-only + seed em `useEffect` (sem dispatch no `getSnapshot`)   |
| Performance dashboard | `dynamic()` para Recharts; grids responsivos no mobile                     |
| Hardening produção    | Headers OWASP/CSP, `SafeErrorMessage`, sanitização Sentry                  |
| Documentação visual   | Storybook publicado com mocks de auth, i18n e realtime para layout stories |
| Qualidade contínua    | Husky + lint-staged + commitlint + GitHub Actions                          |

---

## Segurança

### JWT

- Bearer token em requisições autenticadas; refresh controlado no client.
- Logout limpa tokens e estado demo; 401 dispara cleanup e redirect.

### RBAC

- UI oculta ações não permitidas; guards em rotas sensíveis (`/audit`).
- Backend deve validar permissões independentemente da UI.

### LGPD

- Banner de consentimento de cookies (`CookieConsentBanner`).
- Políticas em `/privacy-policy` e `/terms-of-use`.
- Minimização de dados nos formulários; dados demo fictícios (sem PII real).

### Sanitização

- `SafeErrorMessage` e `getSafeErrorMessage` — erros da API não expõem detalhes internos na UI.
- Sentry `sanitize-event.ts` redige tokens, senhas e campos sensíveis antes do envio.

### Sentry

- Error tracking client/server/edge, Error Boundary global, tunnel `/monitoring` em produção.
- Performance monitoring com amostragem configurável.

---

## Qualidade

| Ferramenta     | Uso no projeto                                           |
| -------------- | -------------------------------------------------------- |
| **ESLint**     | Regras TypeScript/React; 0 erros no CI                   |
| **Prettier**   | Formatação consistente via lint-staged                   |
| **Husky**      | Pre-commit (lint-staged) e commit-msg (commitlint)       |
| **Commitlint** | Conventional Commits — histórico legível                 |
| **Vitest**     | 43 testes unitários/integração com RTL e mocks de i18n   |
| **Playwright** | E2E com locale `pt-BR`; fluxos de login demo e navegação |
| **Storybook**  | Design System documentado e publicado online             |

Pipeline CI: `.github/workflows/ci.yml` — lint, typecheck, test, build Next.js e build Storybook.

---

## Resultados

O StockFlow entregou um **produto fullstack publicado** e utilizável como case de portfólio:

- **Frontend** responsivo (mobile-first), dark mode, PWA e i18n completo.
- **API** documentada no Swagger, integrada ao frontend em produção.
- **Modo demo** que permite explorar multi-tenant, RBAC, dashboard executivo, auditoria e notificações sem login real.
- **Storybook** online para avaliação do Design System de forma isolada.
- **Documentação técnica** abrangente: deploy, prontidão para produção, integração API, roteiro para recrutadores.

O projeto demonstra capacidade de:

- arquitetar frontend escalável (features, providers, services);
- integrar com API REST autenticada;
- aplicar preocupações de segurança, LGPD e observabilidade;
- entregar UX SaaS (tenant, RBAC, notificações, exportação);
- manter qualidade com testes, CI e documentação visual.

---

## Próximos Passos

Funcionalidades e melhorias planejadas (não bloqueiam o case atual):

| Item                   | Descrição                                                   |
| ---------------------- | ----------------------------------------------------------- |
| HttpOnly cookies       | Migrar tokens de `localStorage` (requer suporte no backend) |
| CSP com nonces         | Política mais restritiva quando o Next.js permitir          |
| Source maps no CI      | Stacks Sentry legíveis via `SENTRY_AUTH_TOKEN` nos secrets  |
| WebSockets em produção | Estoque em tempo real (infra parcial já existe no frontend) |
| Perfil completo        | Edição de dados e alteração de senha na UI                  |
| E2E no CI              | Playwright contra Preview Deployments da Vercel             |
| Chromatic (opcional)   | Visual regression testing em PRs                            |

---

## Documentação relacionada

| Documento                                                              | Conteúdo                             |
| ---------------------------------------------------------------------- | ------------------------------------ |
| [`README.md`](../README.md)                                            | Visão geral, funcionalidades e guias |
| [`production-readiness.md`](./production-readiness.md)                 | Checklist de prontidão para produção |
| [`deployment.md`](./deployment.md)                                     | Deploy Vercel + Render               |
| [`storybook-deployment.md`](./storybook-deployment.md)                 | Storybook online                     |
| [`frontend-backend-integration.md`](./frontend-backend-integration.md) | Contratos API e JWT                  |
| [`demo-script.md`](./demo-script.md)                                   | Roteiro de apresentação ao vivo      |
| [`recruiter-checklist.md`](./recruiter-checklist.md)                   | Checklist pré-publicação             |

---

**Autor:** Viviane Aguiar · [LinkedIn](https://www.linkedin.com/in/vivianeaguiarc/) · [GitHub](https://github.com/vivianeaguiarc)
