# Integração Frontend ↔ Backend — StockFlow

Documento de auditoria da integração entre **stockflow-web** (Next.js) e a API publicada em  
`https://stockflow-api-l4x4.onrender.com/api`.

**Base URL (frontend):** `NEXT_PUBLIC_API_URL` → `https://stockflow-api-l4x4.onrender.com/api`

**Documentação OpenAPI:** [https://stockflow-api-l4x4.onrender.com/api/docs](https://stockflow-api-l4x4.onrender.com/api/docs)

---

## Resumo executivo

| Área                               | Status       | Observação                                                         |
| ---------------------------------- | ------------ | ------------------------------------------------------------------ |
| Autenticação (login/logout/sessão) | ✅ Funcional | Requer `.env.local` e reinício do dev server                       |
| Produtos (CRUD)                    | ✅ Funcional | Rotas v1 + `PATCH` + mapeamento de campos                          |
| Categorias (CRUD)                  | ✅ Funcional | Rotas v1 + `PATCH`                                                 |
| Estoque (movimentações)            | ✅ Corrigido | Era `/stock-movements` (404); agora `/v1/inventory/movements`      |
| Dashboard                          | ✅ Funcional | Endpoint dedicado `/v1/dashboard/summary` + fallback por agregação |
| React Query                        | ✅ OK        | Queries, mutations e invalidação configuradas                      |
| Tratamento de erros                | ⚠️ Parcial   | 401/404/500/rede cobertos; refresh token ausente                   |
| Cadastro (`/register`)             | ❌ Ausente   | Backend expõe `POST /v1/auth/register`; frontend não implementa    |

---

## Configuração obrigatória

```env
# .env.local
NEXT_PUBLIC_API_URL=https://stockflow-api-l4x4.onrender.com/api
```

Sem essa variável, o Axios envia requisições para o próprio Next.js (`localhost:3000`), gerando **404** no login.

Após criar ou alterar `.env.local`, reinicie o servidor:

```bash
npm run dev:clean
```

---

## 1. Autenticação

### Rotas consumidas

| Operação | Método | Path relativo     | URL final                |
| -------- | ------ | ----------------- | ------------------------ |
| Login    | `POST` | `/v1/auth/login`  | `.../api/v1/auth/login`  |
| Logout   | `POST` | `/v1/auth/logout` | `.../api/v1/auth/logout` |
| Sessão   | `GET`  | `/v1/me`          | `.../api/v1/me`          |

**Arquivos:** `src/features/auth/services/auth-service.ts`, `src/constants/api-paths.ts`, `src/services/api/api-client.ts`, `src/providers/auth-provider.tsx`

### Payload — Login

```json
{
  "email": "usuario@empresa.com",
  "password": "senha"
}
```

### Response — Login (normalizada pelo frontend)

```json
{
  "accessToken": "jwt...",
  "refreshToken": "jwt...",
  "user": {
    "id": "uuid",
    "email": "usuario@empresa.com",
    "name": "Nome"
  }
}
```

O `auth-service` aceita também: `tokens.accessToken`, wrapper `data`, `id` numérico e `fullName`.

### Persistência da sessão

- Tokens em `localStorage` (`stockflow_accessToken`, `stockflow_refreshToken`)
- `AuthProvider` restaura sessão via `GET /v1/me` ao carregar o app
- `AuthGuard` / `GuestGuard` controlam redirecionamentos

### Interceptors JWT

- **Request:** adiciona `Authorization: Bearer <accessToken>`
- **Response 401:** limpa sessão e redireciona para `/login` (exceto tentativa de login)

### Problemas encontrados e correções

| Problema                                                                   | Correção                                            |
| -------------------------------------------------------------------------- | --------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` ausente → login em `localhost:3000/auth/login` (404) | Criado `.env.local.example` e documentação          |
| `GET /auth/me` retornava 404 no backend                                    | Alterado para `GET /v1/me`                          |
| Login em rota legada `/auth/login`                                         | Migrado para `/v1/auth/login` (canônico no Swagger) |

### Pendências

- Refresh token automático (`POST /v1/auth/refresh`) não implementado
- Tela de cadastro (`POST /v1/auth/register`) não implementada

---

## 2. Produtos

### Rotas consumidas

| Operação | Método   | Path               |
| -------- | -------- | ------------------ |
| Listar   | `GET`    | `/v1/products`     |
| Detalhe  | `GET`    | `/v1/products/:id` |
| Criar    | `POST`   | `/v1/products`     |
| Editar   | `PATCH`  | `/v1/products/:id` |
| Excluir  | `DELETE` | `/v1/products/:id` |

**Arquivo:** `src/features/products/services/product-service.ts`

### Query params (listagem)

`page`, `limit`, `search`, `status`, `categoryId`, `minStock`, `maxStock`

### Payload — Criar/Editar (frontend → API)

```json
{
  "name": "Notebook Pro",
  "sku": "NB-001",
  "description": "Opcional",
  "categoryId": "uuid",
  "quantity": 10,
  "minQuantity": 2,
  "price": 4999.9,
  "status": "active",
  "stockQuantity": 10,
  "minimumStock": 2,
  "unitPrice": 4999.9
}
```

O service envia aliases (`stockQuantity`, `minimumStock`, `unitPrice`) para compatibilidade com o contrato NestJS.

### Response — Listagem (normalizada)

```json
{
  "data": [ { "id": "...", "name": "...", "sku": "...", "quantity": 10, ... } ],
  "total": 42,
  "page": 1,
  "limit": 10,
  "totalPages": 5
}
```

Suporta também: `items`, `content`, `products`, objeto `meta` com paginação.

### React Query

| Hook               | Tipo     | Invalidação                    |
| ------------------ | -------- | ------------------------------ |
| `useProducts`      | Query    | —                              |
| `useCreateProduct` | Mutation | `productKeys`, `dashboardKeys` |
| `useUpdateProduct` | Mutation | `productKeys`, `dashboardKeys` |
| `useDeleteProduct` | Mutation | `productKeys`, `dashboardKeys` |

### Problemas encontrados e correções

| Problema                                                   | Correção                                                      |
| ---------------------------------------------------------- | ------------------------------------------------------------- |
| Rotas legadas `/products` (funcionavam, mas não canônicas) | Migrado para `/v1/products`                                   |
| Update com `PUT` (Swagger define `PATCH`)                  | Alterado para `PATCH`                                         |
| Campos de estoque/preço com nomes alternativos na API      | Mapeamento bidirecional no normalizer e no payload de escrita |

---

## 3. Categorias

### Rotas consumidas

| Operação | Método   | Path                 |
| -------- | -------- | -------------------- |
| Listar   | `GET`    | `/v1/categories`     |
| Detalhe  | `GET`    | `/v1/categories/:id` |
| Criar    | `POST`   | `/v1/categories`     |
| Editar   | `PATCH`  | `/v1/categories/:id` |
| Excluir  | `DELETE` | `/v1/categories/:id` |

**Arquivo:** `src/features/categories/services/category-service.ts`

### Payload — Criar

```json
{
  "name": "Eletrônicos",
  "description": "Opcional",
  "status": "active"
}
```

### React Query

| Hook                | Invalidação pós-sucesso         |
| ------------------- | ------------------------------- |
| `useCategories`     | —                               |
| `useCreateCategory` | `categoryKeys`, `dashboardKeys` |
| `useUpdateCategory` | `categoryKeys`, `dashboardKeys` |
| `useDeleteCategory` | `categoryKeys`, `dashboardKeys` |

### Problemas encontrados e correções

| Problema         | Correção                      |
| ---------------- | ----------------------------- |
| Update com `PUT` | Alterado para `PATCH`         |
| Rotas legadas    | Migrado para `/v1/categories` |

---

## 4. Estoque (movimentações)

### Rotas consumidas

| Operação | Método | Path                      |
| -------- | ------ | ------------------------- |
| Listar   | `GET`  | `/v1/inventory/movements` |
| Criar    | `POST` | `/v1/inventory/movements` |

**Arquivo:** `src/features/inventory/services/stock-movement-service.ts`

### Query params

`page`, `limit`, `search`, `type`, `movementType`, `productId`

### Payload — Criar movimentação

```json
{
  "productId": "uuid",
  "movementType": "ENTRY",
  "type": "ENTRY",
  "quantity": 5,
  "reason": "Compra de fornecedor",
  "notes": "Opcional"
}
```

Tipos: `ENTRY`, `EXIT`, `ADJUSTMENT`.

### Problemas encontrados e correções

| Problema                                              | Correção                                   |
| ----------------------------------------------------- | ------------------------------------------ |
| **`GET /stock-movements` retornava 404**              | Alterado para `/v1/inventory/movements`    |
| Filtro `movementType` possivelmente ignorado pela API | Enviado também como `type`                 |
| Payload só com `movementType`                         | Enviado também `type` para compatibilidade |

---

## 5. Dashboard

### Rotas consumidas

| Operação                                   | Método | Path                               |
| ------------------------------------------ | ------ | ---------------------------------- |
| Resumo                                     | `GET`  | `/v1/dashboard/summary`            |
| Baixo estoque (disponível na API)          | `GET`  | `/v1/dashboard/low-stock-products` |
| Movimentações recentes (disponível na API) | `GET`  | `/v1/dashboard/recent-movements`   |

**Arquivo:** `src/features/dashboard/services/dashboard-service.ts`

### Estratégia atual

1. Busca dados de produtos, categorias e movimentações (agregação no frontend)
2. Tenta `GET /v1/dashboard/summary`
3. Se o endpoint dedicado existir, mescla métricas da API com alertas/gráficos calculados localmente
4. Se retornar 404, usa apenas agregação local

### Problemas encontrados e correções

| Problema                                                | Correção                               |
| ------------------------------------------------------- | -------------------------------------- |
| **`GET /dashboard` retornava 404**                      | Alterado para `/v1/dashboard/summary`  |
| Gráficos dependiam de movimentações em rota inexistente | Corrigido ao alinhar inventory para v1 |

### Pendências

- Consumir `/v1/dashboard/low-stock-products` e `/v1/dashboard/recent-movements` diretamente (hoje calculados/agregados no frontend)

---

## 6. React Query — visão geral

### Query keys

| Feature    | Padrão                                                  |
| ---------- | ------------------------------------------------------- |
| Produtos   | `productKeys.list(filters)`, `productKeys.detail(id)`   |
| Categorias | `categoryKeys.list(filters)`, `categoryKeys.detail(id)` |
| Estoque    | `stockMovementKeys.list(filters)`                       |
| Dashboard  | `dashboardKeys.metrics()`                               |

### Invalidação em cadeia

```
Movimentação criada → invalida stock-movements, products, dashboard
Produto alterado    → invalida products, dashboard
Categoria alterada  → invalida categories, dashboard
```

### Listagens

- `placeholderData: keepPreviousData` em produtos, categorias e movimentações

---

## 7. Tratamento de erros

| Código / cenário   | Comportamento                                            |
| ------------------ | -------------------------------------------------------- |
| **401**            | Limpa sessão + redirect `/login` (exceto login)          |
| **403**            | Mensagem sanitizada: sem permissão                       |
| **404**            | Mensagem sanitizada; dashboard usa fallback de agregação |
| **422**            | Validação — mensagem amigável no login e formulários     |
| **429**            | Rate limit — mensagem específica no login                |
| **5xx**            | Mensagem genérica de servidor indisponível               |
| **Rede / timeout** | `isNetworkError` / `isCorsError` no login                |
| **API offline**    | Falha de conexão detectada pelo Axios (`ERR_NETWORK`)    |

**Arquivos:** `src/services/api/sanitize-api-error.ts`, `src/features/auth/utils/login-error.ts`, `src/components/feedback/SafeErrorMessage.tsx`

### Pendências

- Toast global para erros de mutation (não há sistema de toast ainda)
- Retry automático limitado a queries estáveis (não configurado globalmente)

---

## 8. Mapa de arquivos de integração

```
src/constants/api-paths.ts          # Rotas canônicas v1
src/constants/env.ts                # NEXT_PUBLIC_API_URL
src/services/api/api-client.ts      # Axios + interceptors
src/services/api/pagination.ts      # Normalização de listas paginadas
src/features/auth/services/         # Login, logout, me
src/features/products/services/     # CRUD produtos
src/features/categories/services/   # CRUD categorias
src/features/inventory/services/    # Movimentações
src/features/dashboard/services/    # Métricas e gráficos
```

---

## 9. Relatório — o que está funcionando

- Login, logout e restauração de sessão com JWT
- Interceptor Bearer + encerramento de sessão em 401
- Redirecionamentos (`/`, `AuthGuard`, `GuestGuard`)
- CRUD completo de produtos e categorias contra API v1
- Listagem e criação de movimentações de estoque
- Dashboard com métricas reais (endpoint dedicado ou agregação)
- Gráficos Recharts alimentados por dados da API
- Invalidação de cache React Query entre domínios relacionados
- Mensagens de erro sanitizadas e específicas no login

---

## 10. Relatório — o que ainda precisa ser corrigido / implementado

| Item                                  | Prioridade | Descrição                                               |
| ------------------------------------- | ---------- | ------------------------------------------------------- |
| Tela de cadastro                      | Alta       | `POST /v1/auth/register` — primeira experiência do SaaS |
| Refresh token                         | Alta       | `POST /v1/auth/refresh` — evitar logout abrupto         |
| Endpoints dedicados do dashboard      | Média      | Usar `low-stock-products` e `recent-movements`          |
| Rotas `/relatorios`, `/configuracoes` | Baixa      | Links na sidebar sem `page.tsx`                         |
| Toasts de feedback                    | Baixa      | UX pós-mutation                                         |
| Migrar tokens para HttpOnly cookies   | Média      | Segurança (documentado em `token-storage.ts`)           |
| Testes E2E de integração              | Média      | Validar fluxos com API real em CI                       |

---

## Histórico de correções (auditoria 2026-06)

1. Criado `src/constants/api-paths.ts` com rotas v1 canônicas
2. Estoque: `/stock-movements` → `/v1/inventory/movements`
3. Dashboard: `/dashboard` → `/v1/dashboard/summary`
4. Produtos/Categorias: migrados para `/v1/*`, update `PUT` → `PATCH`
5. Auth: login/logout em `/v1/auth/*`, sessão em `/v1/me`
6. Criado `normalizePaginatedList` para respostas com `meta`
7. Mapeamento de payloads de produto e movimentação para aliases da API
