# Integração Frontend ↔ Backend — StockFlow

Integração entre **stockflow-web** (Next.js) e a API NestJS publicada.

| Item                    | Valor                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| **Swagger**             | [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs) |
| **Base URL (produção)** | `https://stockflow-api-l4x4.onrender.com/api`                                                        |
| **Variável frontend**   | `NEXT_PUBLIC_API_URL`                                                                                |
| **Modo demo**           | `NEXT_PUBLIC_ENABLE_DEMO_AUTH`                                                                       |

---

## Variáveis de ambiente

```env
# .env.local
NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
NEXT_PUBLIC_ENABLE_DEMO_AUTH=true
```

| Variável                       | Obrigatória | Descrição                                   |
| ------------------------------ | ----------- | ------------------------------------------- |
| `NEXT_PUBLIC_API_URL`          | Sim         | Base da API **com** `/api` no final         |
| `NEXT_PUBLIC_ENABLE_DEMO_AUTH` | Não         | `true` habilita botão "Entrar em modo demo" |

**Local (backend NestJS na máquina):**

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

Após alterar `.env.local`, reinicie:

```bash
npm run dev:clean
```

### Montagem de URLs (sem duplicar `/api`)

| Correto                                                   | Errado                         |
| --------------------------------------------------------- | ------------------------------ |
| `baseURL` = `.../api` + path `/v1/auth/login`             | `.../api/api/v1/auth/login`    |
| `https://stockflow-api-l4x4.onrender.com/api/v1/products` | `https://.../api/api/products` |

Implementação: `src/services/api/api-client.ts` (`baseURL: env.apiUrl`) + `src/constants/api-paths.ts`.

---

## Endpoints consumidos

### Autenticação

| Operação   | Método | Path                | URL final                        |
| ---------- | ------ | ------------------- | -------------------------------- |
| Login      | `POST` | `/v1/auth/login`    | `.../api/v1/auth/login`          |
| Logout     | `POST` | `/v1/auth/logout`   | `.../api/v1/auth/logout`         |
| Sessão     | `GET`  | `/v1/me`            | `.../api/v1/me`                  |
| Cadastro\* | `POST` | `/v1/auth/register` | _(não implementado no frontend)_ |

> Rotas legadas `/auth/login` existem temporariamente no backend; o frontend usa **v1** (canônico no Swagger).

**Payload login:**

```json
{
  "email": "usuario@empresa.com",
  "password": "senha"
}
```

**Response aceita pelo frontend** (qualquer um dos formatos):

```json
{
  "accessToken": "jwt...",
  "refreshToken": "jwt...",
  "user": { "id": "uuid", "email": "...", "name": "..." }
}
```

```json
{
  "tokens": { "accessToken": "...", "refreshToken": "..." },
  "user": { "id": "uuid" }
}
```

```json
{
  "data": {
    "accessToken": "...",
    "refreshToken": "...",
    "user": { "id": "uuid" }
  }
}
```

Também suporta: `access_token`, `refresh_token`, `fullName`, `role`, envelope `{ status, data }`.

**Arquivo:** `src/features/auth/services/auth-service.ts`

---

### Produtos

| Operação | Método   | Path               |
| -------- | -------- | ------------------ |
| Listar   | `GET`    | `/v1/products`     |
| Detalhe  | `GET`    | `/v1/products/:id` |
| Criar    | `POST`   | `/v1/products`     |
| Editar   | `PATCH`  | `/v1/products/:id` |
| Excluir  | `DELETE` | `/v1/products/:id` |

**Query params:** `page`, `limit`, `search`, `status`, `categoryId`, `minStock`, `maxStock`

**Payload escrita** (com aliases para o NestJS):

```json
{
  "name": "Produto",
  "sku": "SKU-001",
  "categoryId": "uuid",
  "quantity": 10,
  "minQuantity": 2,
  "price": 99.9,
  "stockQuantity": 10,
  "minimumStock": 2,
  "unitPrice": 99.9
}
```

**Arquivo:** `src/features/products/services/product-service.ts`

---

### Categorias

| Operação | Método                  | Path             |
| -------- | ----------------------- | ---------------- |
| CRUD     | `GET/POST/PATCH/DELETE` | `/v1/categories` |

**Payload criar:**

```json
{
  "name": "Eletrônicos",
  "description": "Opcional",
  "status": "active"
}
```

**Arquivo:** `src/features/categories/services/category-service.ts`

---

### Estoque (movimentações)

| Operação | Método | Path                      |
| -------- | ------ | ------------------------- |
| Listar   | `GET`  | `/v1/inventory/movements` |
| Criar    | `POST` | `/v1/inventory/movements` |

**Payload criar:**

```json
{
  "productId": "uuid",
  "movementType": "ENTRY",
  "type": "ENTRY",
  "quantity": 5,
  "reason": "Compra"
}
```

**Arquivo:** `src/features/inventory/services/stock-movement-service.ts`

---

### Dashboard

| Operação                 | Método | Path                               |
| ------------------------ | ------ | ---------------------------------- |
| Resumo                   | `GET`  | `/v1/dashboard/summary`            |
| Baixo estoque\*          | `GET`  | `/v1/dashboard/low-stock-products` |
| Movimentações recentes\* | `GET`  | `/v1/dashboard/recent-movements`   |

\* Disponíveis na API; frontend ainda agrega via produtos/movimentações para gráficos.

**Estratégia:**

1. Tenta `GET /v1/dashboard/summary`
2. Busca produtos, categorias e movimentações para gráficos e fallback
3. Mescla métricas dedicadas + gráficos locais

**Arquivo:** `src/features/dashboard/services/dashboard-service.ts`

---

## JWT e interceptors

```text
Login → tokens em localStorage → apiClient interceptor → Authorization: Bearer <accessToken>
```

- **Request:** `src/services/api/api-client.ts` — adiciona Bearer
- **Response 401:** limpa sessão e redireciona para `/login` (exceto login e modo demo)
- **AuthGuard:** mantido em todas as rotas `(private)`

---

## Modo demo vs modo real

|                     | Modo real                           | Modo demo                            |
| ------------------- | ----------------------------------- | ------------------------------------ |
| **Ativação**        | Login e-mail/senha                  | Botão "Entrar em modo demo"          |
| **Variável**        | `NEXT_PUBLIC_ENABLE_DEMO_AUTH=true` | Mesma                                |
| **API**             | Obrigatória                         | Opcional                             |
| **Tokens**          | JWT do backend                      | Tokens fictícios                     |
| **Dados nas telas** | Da API                              | Podem falhar / vazios                |
| **Produção**        | Sim                                 | **Nunca** (`ENABLE_DEMO_AUTH=false`) |

**Alternar:**

1. **Real:** faça logout → use formulário de login com credenciais válidas
2. **Demo:** logout → "Entrar em modo demo"
3. **Desativar demo:** `NEXT_PUBLIC_ENABLE_DEMO_AUTH=false` + reiniciar dev server

Arquivos: `src/providers/auth-provider.tsx`, `src/services/auth/demo-session.ts`

---

## Tratamento de erros

| Cenário            | Onde                    | Mensagem                                                        |
| ------------------ | ----------------------- | --------------------------------------------------------------- |
| API offline / rede | `sanitize-api-error.ts` | API fora do ar ou inacessível                                   |
| CORS               | `sanitize-api-error.ts` | Erro de CORS — ver [`backend-cors.md`](../docs/backend-cors.md) |
| 404 endpoint       | `sanitize-api-error.ts` | Recurso/endpoint não encontrado                                 |
| 401 sessão         | `sanitize-api-error.ts` | Sessão expirada / token inválido                                |
| Login credenciais  | `login-error.ts`        | E-mail ou senha incorretos                                      |
| Login 422          | `login-error.ts`        | Dados inválidos (ex.: e-mail malformado)                        |
| 5xx                | Ambos                   | API indisponível                                                |

Erros da API NestJS: `{ "status": "error", "message": "..." }` — extraídos por `extractApiErrorMessage`.

---

## Problemas encontrados e ajustes

| Problema                                               | Ajuste                                 |
| ------------------------------------------------------ | -------------------------------------- |
| `NEXT_PUBLIC_API_URL` ausente → login no Next.js (404) | Documentação + `.env.local.example`    |
| `/stock-movements` retornava 404                       | Migrado para `/v1/inventory/movements` |
| `/dashboard` retornava 404                             | Migrado para `/v1/dashboard/summary`   |
| `GET /auth/me` inexistente                             | `GET /v1/me`                           |
| Update com `PUT`                                       | `PATCH` (contrato Swagger)             |
| Campos produto (`stockQuantity`, etc.)                 | Aliases no payload e normalizer        |
| Modo demo redirecionava ao login                       | `use-session` + `flushSync`            |
| Rate limit no Render (429)                             | Mensagem específica no login           |

---

## Como testar

### Local

```bash
npm install
# configure .env.local
npm run dev:clean
```

1. **Demo:** `/login` → "Entrar em modo demo" → navegar pelo menu
2. **Real:** `/login` → credenciais válidas do backend → verificar dados nas listagens
3. **DevTools → Network:** confirmar `Authorization: Bearer` e URLs `.../api/v1/...`

### Produção (API Render)

- Cold start: primeira requisição pode demorar ~30s
- Swagger: [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs)
- CORS: backend deve listar origens explícitas (`https://stock-flow-web-six.vercel.app`, `http://localhost:3000`) — ver [`backend-cors.md`](./backend-cors.md)

### Comandos de qualidade

```bash
npm run lint
npm run typecheck
npm run dev
```

---

## Status da integração

| Módulo                     | Integrado   | Depende do backend                       |
| -------------------------- | ----------- | ---------------------------------------- |
| Login / logout / sessão    | ✅          | Credenciais válidas                      |
| Produtos CRUD              | ✅          | Dados + permissões JWT                   |
| Categorias CRUD            | ✅          | Idem                                     |
| Movimentações              | ✅          | Idem                                     |
| Dashboard                  | ✅          | Endpoint summary + listagens             |
| Refresh token automático   | ❌          | `POST /v1/auth/refresh` não implementado |
| Cadastro (`/register`)     | ❌          | Tela não criada                          |
| Relatórios / Configurações | Placeholder | Rotas futuras                            |

---

## Arquivos-chave

```
src/constants/api-paths.ts
src/constants/env.ts
src/services/api/api-client.ts
src/services/api/api-response.ts
src/services/api/sanitize-api-error.ts
src/services/api/pagination.ts
src/features/auth/services/auth-service.ts
src/features/products/services/product-service.ts
src/features/categories/services/category-service.ts
src/features/inventory/services/stock-movement-service.ts
src/features/dashboard/services/dashboard-service.ts
src/providers/auth-provider.tsx
```
