# Release Checklist — StockFlow Web

Use antes de cada deploy em **Production** na Vercel ou ao publicar uma release para recrutadores.

---

## Qualidade de código

- [ ] **Build passando** — `npm run build`
- [ ] **Testes passando** — `npm run test` (43 testes)
- [ ] **Lint sem erros** — `npm run lint`
- [ ] **Typecheck OK** — `npm run typecheck`
- [ ] **CI verde** — GitHub Actions (`.github/workflows/ci.yml`)

---

## Storybook e documentação

- [ ] **Storybook funcionando** — `npm run storybook` (http://localhost:6006)
- [ ] **Build Storybook** — `npm run build-storybook` (se publicar docs)
- [ ] **README atualizado** — seção Live Demo com URL Vercel real
- [ ] **Screenshots/GIFs** — atualizados em `docs/screenshots/` e `docs/gifs/` _(opcional)_

---

## Variáveis e segurança

- [ ] **Variáveis configuradas** na Vercel (ver [`.env.example`](../.env.example))
  - `NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api`
  - `NEXT_PUBLIC_ENABLE_DEMO_AUTH` (`true` para demo / `false` para JWT exclusivo)
  - `NEXT_PUBLIC_SENTRY_DSN` (opcional — observabilidade)
- [ ] **Headers de segurança** — CSP com nonce (`src/proxy.ts`) e headers OWASP (`src/constants/security-headers.ts`)
- [ ] **Prontidão para produção** — [`production-readiness.md`](./production-readiness.md) revisado
- [ ] **Nenhuma credencial** no repositório
- [ ] **CORS no backend** — aplicar [`backend-cors.md`](./backend-cors.md) no repositório API (Render)

---

## Deploy validado

- [ ] **Deploy validado** — URL Vercel acessível
- [ ] **Login real** testado (API Render respondendo)
- [ ] **Modo demo** testado (se `ENABLE_DEMO_AUTH=true`)
- [ ] **Rotas privadas** — AuthGuard redireciona sem sessão
- [ ] **CRUD produtos/categorias** funcional
- [ ] **Movimentação de estoque** funcional
- [ ] **Dashboard** carrega métricas ou fallback de agregação
- [ ] **Auditoria** lista logs (se API expuser endpoint)
- [ ] **Dark Mode** alterna corretamente
- [ ] **Toasts** aparecem em sucesso/erro
- [ ] **Estados UI** — loading, empty e error visíveis onde aplicável

---

## Pós-release

- [ ] Atualizar **Live Demo** no README com URL final
- [ ] Atualizar **Changelog** no README
- [ ] Compartilhar link no LinkedIn / portfólio
- [ ] Marcar data em [`recruiter-checklist.md`](./recruiter-checklist.md)

---

## Comandos rápidos

```bash
npm run lint && npm run typecheck && npm run test && npm run build
```

```bash
# Preview local de produção
npm run build && npm run start
```

---

## Referências

- [`deployment.md`](./deployment.md) — guia completo de deploy Vercel + Render
- [`production-readiness.md`](./production-readiness.md) — checklist segurança, LGPD, performance, a11y
- [`.env.example`](../.env.example) — template de variáveis

**Versão:** _preencher (ex.: 0.1.0)_  
**Data do release:** _preencher_
