# Production Readiness — StockFlow Web

Checklist de prontidão para divulgação pública do frontend. Use junto com [`release-checklist.md`](./release-checklist.md) antes de cada deploy em Production.

**Última revisão:** 2026-06-16  
**Ambiente alvo:** Vercel (Production) + API Render  
**Status geral:** ✅ **Pronto para divulgação** (com melhorias futuras documentadas abaixo)

---

## Segurança

| Item                                        | Status | Notas                                                                        |
| ------------------------------------------- | ------ | ---------------------------------------------------------------------------- |
| `.env.local` ignorado pelo Git              | ✅     | `.gitignore`: `.env*` com exceção `.env.example`                             |
| `.env.example` atualizado                   | ✅     | Documenta `NEXT_PUBLIC_*` vs variáveis server-only                           |
| Secrets fora do bundle                      | ✅     | `SENTRY_AUTH_TOKEN` apenas CI; DSN é público por design                      |
| Sem `console.log` em produção (`src/`)      | ✅     | Apenas `dev-log.ts` (dev-only)                                               |
| Sem log de tokens/senhas/payloads sensíveis | ✅     | Sentry `sanitize-event.ts` redige campos sensíveis                           |
| Sem `dangerouslySetInnerHTML`               | ✅     | Registro usa `t.rich()` do next-intl                                         |
| Erros sanitizados na UI                     | ✅     | `SafeErrorMessage`, `getSafeErrorMessage`                                    |
| Formulários validados com Zod               | ✅     | Login, produtos, categorias, movimentações                                   |
| Logout limpa sessão local                   | ✅     | `clearSession()` remove tokens e marcador demo                               |
| 401 encerra sessão e redireciona            | ✅     | `handleUnauthorizedSession` + redirect com locale                            |
| Headers OWASP (Next.js)                     | ✅     | X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, CSP com nonce |
| AuthGuard em rotas privadas                 | ✅     | `(private)` layout                                                           |
| RBAC visual na UI                           | ✅     | Oculta ações por perfil                                                      |
| CORS documentado para o backend             | ✅     | [`backend-cors.md`](./backend-cors.md) — aplicar no repositório API          |

### Headers de segurança

Configurados em `src/constants/security-headers.ts` e aplicados via `next.config.ts` em `/:path*`.

A CSP é montada por requisição em `src/proxy.ts`: `script-src` aceita só scripts com o nonce da resposta (`'strict-dynamic'` cobre os chunks carregados por eles), sem `unsafe-inline` e sem `unsafe-eval` em produção. `style-src` mantém `unsafe-inline` (atributos `style` não aceitam nonce). `connect-src` inclui API (`NEXT_PUBLIC_API_URL`), ingest Sentry e WebSocket.

---

## LGPD

| Item                               | Status | Notas                                         |
| ---------------------------------- | ------ | --------------------------------------------- |
| Banner de consentimento de cookies | ✅     | `CookieConsentBanner`                         |
| Política de privacidade            | ✅     | `/privacy-policy`                             |
| Termos de uso                      | ✅     | `/terms-of-use`                               |
| Aviso de dados / minimização       | ✅     | Formulários coletam apenas campos necessários |
| Links legais no rodapé/login       | ✅     | Footer público e autenticado                  |
| Dados demo fictícios               | ✅     | Sem PII real no modo demonstração             |

---

## Performance

| Item                                    | Status | Notas                                        |
| --------------------------------------- | ------ | -------------------------------------------- |
| `npm run build` production OK           | ✅     | Validado em 2026-06-16                       |
| Imagens via `next/image` onde aplicável | ✅     | Ícones PWA estáticos em `/public`            |
| Fontes self-hosted (`next/font`)        | ✅     | Geist — sem CDN externo em runtime           |
| Code splitting / App Router             | ✅     | Rotas por segmento                           |
| Lazy load de gráficos (Recharts)        | ✅     | `dynamic()` em `lazy-dashboard-charts.tsx`   |
| Bundle analysis                         | ⚠️     | Rodar `@next/bundle-analyzer` periodicamente |
| Service Worker / PWA                    | ✅     | Cache estático; SW com `no-cache`            |

---

## Acessibilidade

| Item                          | Status | Notas                                         |
| ----------------------------- | ------ | --------------------------------------------- |
| Labels em formulários         | ✅     | Login e CRUDs                                 |
| `aria-label` em ícones/botões | ✅     | Theme toggle, sidebar, ações de tabela        |
| Navegação por teclado         | ✅     | Componentes Radix/shadcn base                 |
| Contraste tema claro/escuro   | ✅     | Tokens CSS semânticos                         |
| Mensagens de erro associadas  | ✅     | `aria-invalid`, `aria-describedby` nos inputs |
| Auditoria axe/Lighthouse      | ⚠️     | Rodar manualmente antes de divulgação         |

---

## Testes

| Item                    | Status | Notas                                                                    |
| ----------------------- | ------ | ------------------------------------------------------------------------ |
| `npm run lint`          | ✅     | 0 erros (warnings conhecidos)                                            |
| `npm run typecheck`     | ✅     | tsc --noEmit                                                             |
| `npm run test` (Vitest) | ✅     | 43 testes unitários/integração                                           |
| `npm run build`         | ✅     | Turbopack production                                                     |
| E2E Playwright          | ✅     | `localePath()` + baseURL com `/pt-BR`                                    |
| Storybook stories       | ✅     | Design system documentado localmente                                     |
| Storybook publicado     | ✅     | [stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app) |

---

## Deploy

| Item                             | Status | Notas                                                                              |
| -------------------------------- | ------ | ---------------------------------------------------------------------------------- |
| Frontend Vercel                  | ✅     | [stock-flow-web-six.vercel.app](https://stock-flow-web-six.vercel.app)             |
| API Render                       | ✅     | [stockflow-api-l4x4.onrender.com/api](https://stockflow-api-l4x4.onrender.com/api) |
| Swagger                          | ✅     | `/api/docs`                                                                        |
| Env vars Production documentadas | ✅     | `.env.example`, `deployment.md`                                                    |
| Preview deployments              | ✅     | Vercel Preview por PR                                                              |
| i18n com `localePrefix: always`  | ✅     | `/pt-BR/*`, `/en-US/*`                                                             |

---

## Observabilidade

| Item                          | Status | Notas                                               |
| ----------------------------- | ------ | --------------------------------------------------- |
| Sentry client/server/edge     | ✅     | `@sentry/nextjs`                                    |
| Tunnel `/monitoring` (prod)   | ✅     | Contorna bloqueadores de ads                        |
| Sanitização de eventos Sentry | ✅     | `sanitize-event.ts`                                 |
| Error Boundary global         | ✅     | `AppErrorBoundary`, `error.tsx`, `global-error.tsx` |
| Source maps no CI             | ⚠️     | Requer secrets — ver `deployment.md` § Sentry       |
| Logs estruturados server      | ⚠️     | Sem APM dedicado além do Sentry                     |

---

## Pendências por prioridade

### Critical

Nenhum bloqueador identificado para divulgação do frontend, desde que:

- Login real funcione na Vercel (CORS aplicado no backend conforme [`backend-cors.md`](./backend-cors.md))
- `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` para demos a recrutadores

### Recommended

| Item                         | Ação                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| **CORS no backend (Render)** | Aplicar `CORS_ORIGIN` com origem explícita da Vercel — guia em [`backend-cors.md`](./backend-cors.md) |
| **Source maps Sentry**       | `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` nos secrets do CI/Vercel                          |
| **Auditoria a11y**           | Lighthouse / axe antes de apresentações ao vivo                                                       |
| **Bundle analysis**          | `@next/bundle-analyzer` em release maior                                                              |

### Future Improvements

| Item                         | Descrição                                                                   |
| ---------------------------- | --------------------------------------------------------------------------- |
| **HttpOnly cookies**         | Migrar tokens de `localStorage` quando o backend suportar cookie-based auth |
| **WebSockets em tempo real** | Atualizações live de estoque (infra parcial em `src/services/realtime/`)    |
| **Perfil completo**          | Edição de dados e alteração de senha na UI                                  |
| **Rate limiting / WAF**      | Camada edge se o tráfego público exigir                                     |
| **E2E no CI**                | Rodar Playwright no GitHub Actions contra Preview URL                       |

---

## Comandos de validação

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

Preview local de produção:

```bash
npm run build && npm run start
```

E2E (locale `pt-BR` por padrão):

```bash
npm run test:e2e
PLAYWRIGHT_BASE_URL=https://stock-flow-web-six.vercel.app npm run test:e2e
```

---

## Referências

- [`deployment.md`](./deployment.md)
- [`backend-cors.md`](./backend-cors.md)
- [`release-checklist.md`](./release-checklist.md)
- [`frontend-backend-integration.md`](./frontend-backend-integration.md)
- [`.env.example`](../.env.example)
- [`src/constants/security-headers.ts`](../src/constants/security-headers.ts)
