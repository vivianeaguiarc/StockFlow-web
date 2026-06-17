# Storybook — deploy e documentação visual

Catálogo online do Design System StockFlow, publicado separadamente do app Next.js.

---

## URL pública

| Ambiente   | URL                                                                              |
| ---------- | -------------------------------------------------------------------------------- |
| Production | [https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app) |

Projeto Vercel: `stockflow-storybook` (independente de `stock-flow-web-six`).

---

## Rodar localmente

```bash
npm install
npm run storybook
```

Abre em [http://localhost:6006](http://localhost:6006).

### O que está configurado

- **Framework:** Storybook 10 + `@storybook/nextjs-vite`
- **Addons:** Docs, a11y, Themes (light/dark)
- **Decorators globais:** `ThemeProvider`, `ToastProvider`, `globals.css`
- **Mock:** `use-session` para stories de layout sem API
- **Providers globais:** `NextIntlClientProvider` (pt-BR), `QueryClientProvider`, `DemoRoleProvider`, `TenantProvider`
- **Mocks Vite:** `auth-provider`, `use-auth`, `use-session`, `realtime-provider`, `use-realtime`, `@/i18n/routing`

---

## Build estático

```bash
npm run build-storybook
```

Saída em `storybook-static/` (gitignored).

Validar o build localmente:

```bash
npx serve storybook-static
```

---

## Estratégia de publicação

**Vercel (projeto separado)** — escolhida porque:

- O frontend já está na Vercel
- Sem custo extra de Chromatic para documentação estática
- URL estável (`stockflow-storybook.vercel.app`)
- Deploy independente do app Next.js (sem impacto no build de produção)

Chromatic permanece opcional para **visual regression testing** em PRs; não é necessário só para hospedar docs.

---

## Publicar manualmente (CLI)

Pré-requisitos: [Vercel CLI](https://vercel.com/docs/cli) e login (`npx vercel login`).

```bash
npm run build-storybook
npx vercel deploy storybook-static --prod --yes
```

Ou use o script npm:

```bash
npm run deploy-storybook
```

Na primeira vez, vincule ao projeto `stockflow-storybook` quando o CLI solicitar.

### Configuração do projeto na Vercel

| Campo            | Valor                     |
| ---------------- | ------------------------- |
| Framework        | Other                     |
| Build Command    | `npm run build-storybook` |
| Output Directory | `storybook-static`        |
| Install Command  | `npm ci`                  |
| Node.js          | 20.x                      |

Referência: [`vercel.storybook.json`](../vercel.storybook.json) na raiz do repositório.

---

## Deploy automático (GitHub Actions)

Workflow: [`.github/workflows/storybook-deploy.yml`](../.github/workflows/storybook-deploy.yml)

Dispara em push para `main` quando arquivos de Storybook ou componentes mudam.

### Secrets necessários

| Secret                        | Descrição                           |
| ----------------------------- | ----------------------------------- |
| `VERCEL_TOKEN`                | Token em Vercel → Settings → Tokens |
| `VERCEL_ORG_ID`               | ID da equipe/conta                  |
| `VERCEL_STORYBOOK_PROJECT_ID` | ID do projeto `stockflow-storybook` |

Sem os secrets, o workflow ainda **builda** o Storybook e emite aviso; o deploy é ignorado.

Obter IDs:

```bash
npx vercel link --project stockflow-storybook
cat .vercel/project.json
```

---

## Stories documentadas

| Categoria    | Stories                                                                            |
| ------------ | ---------------------------------------------------------------------------------- |
| **UI**       | Button, Input, Card, Badge, Alert, Modal, Spinner, Skeleton, EmptyState, DataTable |
| **Layout**   | Header, Sidebar, ThemeToggle                                                       |
| **Feedback** | SafeErrorMessage, CookieConsentBanner                                              |

Alternância **light/dark** via toolbar do addon Themes.

---

## Validação pós-deploy

1. Abra [https://stockflow-storybook.vercel.app](https://stockflow-storybook.vercel.app)
2. Navegue **Layout → Header** e **Layout → Sidebar**
3. Alterne tema claro/escuro na toolbar
4. Rode addon **Accessibility** em Button e Modal
5. Confirme que não há erros no console do navegador

---

## Comandos úteis

```bash
npm run storybook
npm run build-storybook
npm run deploy-storybook
```
