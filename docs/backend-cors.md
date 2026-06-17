# CORS — Backend StockFlow API

O frontend (`stockflow-web`) depende de CORS correto no backend NestJS (`stockflow-api` no Render). Este documento descreve a configuração **recomendada em produção**.

---

## Origens permitidas

| Ambiente     | Origem                                                           |
| ------------ | ---------------------------------------------------------------- |
| **Produção** | `https://stock-flow-web-six.vercel.app`                          |
| **Preview**  | URLs de preview da Vercel (adicionar por deploy ou domínio fixo) |
| **Local**    | `http://localhost:3000`                                          |

> **Não use `*` em produção** quando `credentials: true` estiver habilitado no CORS — o navegador rejeita wildcard com credenciais.

---

## Variável de ambiente (Render)

No painel do backend (Render → Environment):

```env
CORS_ORIGIN=https://stock-flow-web-six.vercel.app,http://localhost:3000
```

Para previews Vercel, inclua a URL específica do preview ou um domínio de staging dedicado — evite `https://*.vercel.app` se o framework não suportar wildcard de subdomínio de forma confiável.

---

## Exemplo NestJS (`main.ts`)

```typescript
const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.enableCors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error(`Origin ${origin} not allowed by CORS`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
});
```

---

## Validação

1. Abra o frontend na Vercel e faça **login real** (não demo).
2. No DevTools → Network, confirme que requisições para `stockflow-api-l4x4.onrender.com` retornam **sem** erro CORS.
3. O header `Access-Control-Allow-Origin` deve refletir a origem exata do frontend (não `*`).

---

## Sintomas de CORS incorreto

- Login falha com mensagem genérica na UI
- `sanitize-api-error.ts` exibe: _"Erro de CORS: o navegador bloqueou a requisição à API"_
- Console do browser: `blocked by CORS policy`

---

## Referências

- [`deployment.md`](./deployment.md) — deploy Vercel + Render
- [`frontend-backend-integration.md`](./frontend-backend-integration.md) — integração REST/JWT
