# Production Readiness — StockFlow Web

Checklist de prontidão para divulgação pública do frontend. Use junto com [`release-checklist.md`](./release-checklist.md) antes de cada deploy em Production.

**Última revisão:** 2026-06-16  
**Ambiente alvo:** Vercel (Production) + API Render

---

## Segurança

| Item                                        | Status | Notas                                                                     |
| ------------------------------------------- | ------ | ------------------------------------------------------------------------- |
| `.env.local` ignorado pelo Git              | ✅     | `.gitignore`: `.env*` com exceção `.env.example`                          |
| `.env.example` atualizado                   | ✅     | Documenta `NEXT_PUBLIC_*` vs variáveis server-only                        |
| Secrets fora do bundle                      | ✅     | `SENTRY_AUTH_TOKEN` apenas CI; DSN é público por design                   |
| Sem `console.log` em produção (`src/`)      | ✅     | Apenas `dev-log.ts` (dev-only)                                            |
| Sem log de tokens/senhas/payloads sensíveis | ✅     | Sentry `sanitize-event.ts` redige campos sensíveis                        |
| Sem `dangerouslySetInnerHTML`               | ✅     | Registro usa `t.rich()` do next-intl                                      |
| Erros sanitizados na UI                     | ✅     | `SafeErrorMessage`, `getSafeErrorMessage`                                 |
| Formulários validados com Zod               | ✅     | Login, produtos, categorias, movimentações                                |
| Logout limpa sessão local                   | ✅     | `clearSession()` remove tokens e marcador demo                            |
| 401 encerra sessão e redireciona            | ✅     | `handleUnauthorizedSession` + redirect com locale                         |
| Headers OWASP (Next.js)                     | ✅     | X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, CSP básica |
| AuthGuard em rotas privadas                 | ✅     | `(private)` layout                                                        |
| RBAC visual na UI                           | ✅     | Oculta ações por perfil                                                   |
| CORS configurado no backend                 | ⚠️     | Validar origem Vercel no Render                                           |

### Headers de segurança

Configurados em `src/constants/security-headers.ts` e aplicados via `next.config.ts` em `/:path*`.

A CSP permite `unsafe-inline` / `unsafe-eval` em scripts (requisito do Next.js em runtime). `connect-src` inclui API (`NEXT_PUBLIC_API_URL`), ingest Sentry e WebSocket.

---

## LGPD

| Item                               | Status | Notas                                         |
| ---------------------------------- | ------ | --------------------------------------------- |
| Banner de consentimento de cookies | ✅     | `CookieConsentBanner`                         |
| Política de privacidade            | ✅     | `/privacy`                                    |
| Termos de uso                      | ✅     | `/terms`                                      |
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
| Lazy load de gráficos (Recharts)        | ⚠️     | Oportunidade: `dynamic()` no dashboard       |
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

| Item                    | Status | Notas                                            |
| ----------------------- | ------ | ------------------------------------------------ |
| `npm run lint`          | ✅     | 0 erros (6 warnings conhecidos)                  |
| `npm run typecheck`     | ✅     | tsc --noEmit                                     |
| `npm run test` (Vitest) | ✅     | 43 testes unitários/integração                   |
| `npm run build`         | ✅     | Turbopack production (2026-06-16)                |
| E2E Playwright          | ⚠️     | `test:e2e` — ajustar base URL com prefixo locale |
| Storybook stories       | ✅     | Design system documentado localmente             |
| Storybook publicado     | 🔜     | URL pendente (Chromatic / Pages)                 |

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
| Source maps no CI             | ⚠️     | Requer `SENTRY_AUTH_TOKEN` nos secrets              |
| Logs estruturados server      | ⚠️     | Sem APM dedicado além do Sentry                     |

---

## Comandos de validação

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

Preview local de produção:

```bash
npm run build && npm run start
```

---

## Pendências conhecidas (pós-MVP)

1. **HttpOnly cookies** — tokens hoje em `localStorage` (XSS surface); migrar quando o backend suportar cookie-based auth.
2. **CSP mais restritiva** — remover `unsafe-eval` quando o framework permitir nonces/hashes.
3. **Storybook hospedado** — publicar URL no README Live Demo.
4. **E2E com locale** — atualizar `PLAYWRIGHT_BASE_URL` para `/pt-BR/login`.
5. **Lazy load Recharts** — reduzir JS inicial do dashboard.
6. **Auditoria a11y automatizada** — axe no CI ou Lighthouse CI.
7. **Rate limiting / WAF** — camada na Vercel ou edge middleware se necessário.

---

## Referências

- [`deployment.md`](./deployment.md)
- [`release-checklist.md`](./release-checklist.md)
- [`frontend-backend-integration.md`](./frontend-backend-integration.md)
- [`.env.example`](../.env.example)
- [`src/constants/security-headers.ts`](../src/constants/security-headers.ts)
