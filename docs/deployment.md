# Deploy — StockFlow

Guia de deploy do **frontend** (Vercel) e referência do **backend** (Render), variáveis de ambiente e troubleshooting.

---

## Visão geral

| Camada        | Plataforma                             | URL (produção)                                                                                       |
| ------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Frontend      | Vercel                                 | _[preencher após deploy]_                                                                            |
| Backend (API) | Render                                 | [https://stockflow-api-l4x4.onrender.com/api](https://stockflow-api-l4x4.onrender.com/api)           |
| Swagger       | Render                                 | [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) |
| PostgreSQL    | Render / Docker                        | Gerenciado pelo backend                                                                              |
| Redis         | Render / Docker                        | Gerenciado pelo backend                                                                              |
| Storybook     | Vercel (projeto `stockflow-storybook`) | [https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)                     |

---

## Deploy do frontend (Vercel)

### Pré-requisitos

- Conta na [Vercel](https://vercel.com)
- Repositório GitHub conectado (`stockflow-web`)
- Build local validado:

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

### Passo a passo

1. **Importar projeto**
   - Acesse [vercel.com/new](https://vercel.com/new)
   - Selecione o repositório `stockflow-web`
   - Framework Preset: **Next.js** (detectado automaticamente)

2. **Configuração de build**

   | Campo            | Valor                             |
   | ---------------- | --------------------------------- |
   | Build Command    | `npm run build`                   |
   | Output Directory | _(padrão Next.js — deixar vazio)_ |
   | Install Command  | `npm install`                     |
   | Node.js Version  | **20.x**                          |

3. **Variáveis de ambiente** (Settings → Environment Variables)

   | Variável                       | Production                                    | Preview  | Development |
   | ------------------------------ | --------------------------------------------- | -------- | ----------- |
   | `NEXT_PUBLIC_API_URL`          | `https://stockflow-api-l4x4.onrender.com/api` | igual    | igual       |
   | `NEXT_PUBLIC_ENABLE_DEMO_AUTH` | `true` ou `false`                             | `true`   | `true`      |
   | `ENABLE_DEMO_AUTH`             | `true` (runtime — recomendado)                | `true`   | `true`      |
   | `NEXT_PUBLIC_SENTRY_DSN`       | DSN do projeto Sentry                         | opcional | opcional    |

   > **Modo demo na Vercel:** defina `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` **e/ou** `ENABLE_DEMO_AUTH=true` em **Production** e **Preview**.  
   > O layout lê as variáveis em **runtime** (`force-dynamic`) — alterações em `ENABLE_DEMO_AUTH` refletem após redeploy (sem depender só do cache de build).  
   > **Recrutadores:** mantenha demo `true`. **Produção estrita:** use `false` em ambas.

4. **Deploy**
   - Clique em **Deploy**
   - Aguarde o build (~2–4 min)
   - Anote a URL gerada: `https://stockflow-web-*.vercel.app`

5. **Domínio customizado** _(opcional)_
   - Settings → Domains → adicionar domínio próprio

6. **Atualizar README**
   - Substitua `[URL_VERCEL]` na seção **Live Demo**
   - Marque [`release-checklist.md`](./release-checklist.md)

### Deploy via CLI (alternativa)

```bash
npm i -g vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_API_URL production
vercel env add NEXT_PUBLIC_ENABLE_DEMO_AUTH production
vercel --prod
```

---

## Deploy do backend (Render)

O backend é um repositório separado (NestJS + Prisma). Já publicado em:

- **API:** `https://stockflow-api-l4x4.onrender.com/api`
- **Swagger:** `https://stockflow-api-l4x4.onrender.com/api/docs`

### Checklist pós-deploy do frontend

- [ ] **CORS** — backend deve permitir origem explícita da Vercel (`https://stock-flow-web-six.vercel.app`) e `http://localhost:3000` — ver [`backend-cors.md`](./backend-cors.md)
- [ ] **Cold start** — primeiro request após inatividade pode levar 30–60 s no plano free
- [ ] **Health check** — testar `GET /api/docs` ou endpoint de health antes de demo ao vivo

---

## Variáveis de ambiente

### Frontend

| Variável                       | Obrigatória | Descrição                                                                |
| ------------------------------ | ----------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL`          | Sim         | Base da API **com** `/api` no final                                      |
| `NEXT_PUBLIC_ENABLE_DEMO_AUTH` | Não         | `true` ou `1` — embutida no build + lida no servidor                     |
| `ENABLE_DEMO_AUTH`             | Não         | `true` ou `1` — **runtime** no servidor (Vercel)                         |
| `NEXT_PUBLIC_SENTRY_DSN`       | Não         | DSN público do Sentry — habilita error tracking no browser               |
| `SENTRY_ORG`                   | Não         | Slug da org — **somente CI/CD** (upload de source maps)                  |
| `SENTRY_PROJECT`               | Não         | Slug do projeto — **somente CI/CD**                                      |
| `SENTRY_AUTH_TOKEN`            | Não         | Token de upload — **secrets do GitHub Actions / Vercel**, nunca commitar |

Arquivo de referência: [`.env.example`](../.env.example)

> **Source maps:** sem `SENTRY_AUTH_TOKEN`, o Sentry ainda captura erros, mas stack traces em produção ficam minificados. Configure os três secrets (`SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`) no CI para uploads automáticos via `withSentryConfig` — melhoria **recomendada**, não bloqueante para divulgação.

**Local:**

```bash
cp .env.example .env.local
# Preencha os valores e reinicie: npm run dev
```

**Vercel:** Settings → Environment Variables → marque **Production**, **Preview** e **Development**.

> O layout raiz usa `force-dynamic` e `EnvConfigProvider` para ler demo auth em **runtime** via `ENABLE_DEMO_AUTH` e `NEXT_PUBLIC_ENABLE_DEMO_AUTH`.  
> Após alterar variáveis, faça **Redeploy** (desmarque "Use existing Build Cache" se o botão não aparecer).

### Backend (referência)

| Variável         | Descrição                                                                             |
| ---------------- | ------------------------------------------------------------------------------------- |
| `DATABASE_URL`   | PostgreSQL                                                                            |
| `REDIS_URL`      | Redis                                                                                 |
| `JWT_SECRET`     | Assinatura dos tokens                                                                 |
| `JWT_EXPIRES_IN` | Expiração do access token                                                             |
| `CORS_ORIGIN`    | Origens permitidas separadas por vírgula — ver [`backend-cors.md`](./backend-cors.md) |
| `PORT`           | Porta (ex.: `8080`)                                                                   |

Consulte o `.env.example` do repositório backend.

---

## CI/CD

Pipeline GitHub Actions: [`.github/workflows/ci.yml`](../.github/workflows/ci.yml)

Executa em push/PR para `main` ou `master`:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run test`
4. `npm run build`

A Vercel pode conectar ao mesmo repositório para **deploy automático** a cada merge em `main` (Production) e a cada PR (Preview Deployment).

---

## Storybook em produção

O Storybook **não** faz parte do deploy Next.js na Vercel — roda em projeto separado.

| Ambiente   | URL / ação                                                                       |
| ---------- | -------------------------------------------------------------------------------- |
| **Online** | [https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app) |
| **Local**  | `npm run storybook` → http://localhost:6006                                      |
| **Build**  | `npm run build-storybook` → `storybook-static/`                                  |
| **Deploy** | `npm run deploy-storybook` ou workflow `storybook-deploy.yml`                    |

Guia completo: [`storybook-deployment.md`](./storybook-deployment.md)

---

## Validação pós-deploy

Execute após o primeiro deploy na Vercel:

### Páginas públicas

- [ ] `/login` — formulário e ThemeToggle
- [ ] `/privacy-policy` e `/terms-of-use`
- [ ] `/` — redireciona conforme sessão

### Páginas privadas (após login ou modo demo)

- [ ] `/dashboard` — métricas e gráficos
- [ ] `/products` — CRUD e filtros
- [ ] `/categories` — CRUD
- [ ] `/inventory` — movimentações
- [ ] `/audit` — logs e detalhes
- [ ] `/configuracoes` — placeholder (perfil em desenvolvimento)

### Fluxos críticos

- [ ] Login real com JWT (API Render respondendo)
- [ ] Modo demo (`NEXT_PUBLIC_ENABLE_DEMO_AUTH=true`)
- [ ] Logout e bloqueio de rotas privadas (`AuthGuard`)
- [ ] Dark Mode persistente
- [ ] Toasts em mutations (criar produto, movimentação)
- [ ] Estados loading / empty / error nas tabelas
- [ ] PWA — manifest válido em `/manifest.webmanifest`
- [ ] PWA — service worker ativo em produção (`/sw.js`)
- [ ] PWA — página `/offline` acessível

---

## Troubleshooting

### Build falha na Vercel

| Sintoma                         | Causa provável                    | Solução                                       |
| ------------------------------- | --------------------------------- | --------------------------------------------- |
| `NEXT_PUBLIC_API_URL` undefined | Variável não configurada no build | Adicionar em Environment Variables e redeploy |
| Erro TypeScript                 | Código incompatível               | Rodar `npm run typecheck` localmente          |
| OOM / timeout                   | Build pesado                      | Verificar Node 20.x; limpar cache Vercel      |

### Login não funciona em produção

1. Confirme `NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api`
2. Abra DevTools → Network → verifique requests para `/v1/auth/login`
3. Erro **CORS** → configurar origem Vercel no backend
4. Erro **502/503** → API Render em cold start; aguarde ou use modo demo
5. Erro **404** → URL duplicando `/api` (base deve terminar em `/api`, paths em `/v1/...`)

### Modo demo não aparece

1. Confirme na Vercel (**Production** + **Preview**):
   - `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` (sem aspas extras, sem espaços)
   - **ou** `ENABLE_DEMO_AUTH=true`
2. Faça **Redeploy** após salvar variáveis
3. Em `next dev` local, veja o indicador `Demo Auth: enabled/disabled` abaixo do botão Entrar
4. Nomes **incorretos** que não funcionam: `NEXT_PUBLIC_DEMO_AUTH`, `ENABLE_DEMO_MODE`, `NEXT_PUBLIC_ENABLE_DEMO_MODE`
5. Valores aceitos: `true` ou `1` (case-insensitive)
6. Se ainda falhar: Deployments → ⋮ → Redeploy → desmarque **Use existing Build Cache**

### Dados não carregam após login

- Token JWT expirado — faça logout e login novamente
- API offline — verifique Swagger
- 401 em cascata — interceptor limpa sessão; volte ao `/login`

### Dark Mode inconsistente

- Limpe `localStorage` (`stockflow-theme`) e recarregue
- Verifique flash na primeira carga (script anti-flash no layout)

### PWA na Vercel

- O **service worker** (`public/sw.js`) é registrado apenas em **produção** (`NODE_ENV=production`)
- Após deploy, valide em Chrome DevTools → **Application** → Manifest / Service Workers
- O manifest é servido em `/manifest.webmanifest` (headers configurados em `next.config.ts`)
- **HTTPS** na Vercel é obrigatório para instalação PWA e service workers
- Preview deployments também suportam PWA se acessados via HTTPS
- Em `next dev`, o SW **não** é registrado — use `npm run build && npm run start` para testar offline
- Instalação (`beforeinstallprompt`) depende de critérios do navegador (HTTPS, manifest válido, SW ativo)
- Dados da API **não** são cacheados; offline mostra `/offline` apenas para navegação sem rede

### Turbopack / cache local (desenvolvimento)

```bash
npm run dev:clean
```

---

## Observabilidade

| Ferramenta               | Uso recomendado                                           |
| ------------------------ | --------------------------------------------------------- |
| **Sentry**               | Error tracking, performance e Error Boundary em produção  |
| **Vercel Analytics**     | Métricas de visitantes e Web Vitals (ativar no dashboard) |
| **Vercel Logs**          | Erros de build e runtime serverless                       |
| **Browser DevTools**     | Network tab para debug de API                             |
| **React Query Devtools** | Apenas em `NODE_ENV=development`                          |

### Sentry

1. Crie um projeto em [sentry.io](https://sentry.io) (plataforma **Next.js**).
2. Configure `NEXT_PUBLIC_SENTRY_DSN` na Vercel (Production + Preview).
3. **Source maps (recomendado):** adicione nos **secrets do CI** (GitHub Actions) ou variáveis de build na Vercel:
   - `SENTRY_AUTH_TOKEN` — token com escopo `project:releases` (criar em Sentry → Settings → Auth Tokens)
   - `SENTRY_ORG` — slug da organização
   - `SENTRY_PROJECT` — slug do projeto
4. **Nunca** commite `SENTRY_AUTH_TOKEN` no repositório ou em `.env.local` versionado.
5. Valide em desenvolvimento: `/pt-BR/sentry-test` (rota oculta em produção).

**Privacidade:** tokens, senhas e headers `Authorization` são filtrados antes do envio (`src/lib/sentry/sanitize-event.ts`).

Sem source maps configurados, o error tracking funciona; stacks em produção aparecem minificados até os secrets serem adicionados.

---

## Referências

- [`release-checklist.md`](./release-checklist.md) — checklist antes de cada release
- [`frontend-backend-integration.md`](./frontend-backend-integration.md) — endpoints e payloads
- [`recruiter-checklist.md`](./recruiter-checklist.md) — apresentação para recrutadores
- [Documentação Vercel — Next.js](https://vercel.com/docs/frameworks/nextjs)
