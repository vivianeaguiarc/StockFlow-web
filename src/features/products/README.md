# `src/features/products/`

Módulo de **produtos** — primeiro módulo de negócio com dados reais da API.

## Estrutura

```
features/products/
├── constants/
│   └── query-keys.ts       # Chaves de cache do React Query
├── services/
│   └── product-service.ts  # Comunicação HTTP (findAll, findById, CRUD)
├── hooks/
│   └── use-products.ts     # useQuery para listagem
├── types/
│   └── product.ts          # Product, DTOs, ProductResponse
├── components/
│   └── ProductTable.tsx    # Tabela com loading/error/empty
└── pages/
    └── ProductsPage.tsx    # Container da página de listagem
```

## Rota

- `src/app/(private)/products/page.tsx` → `/products`

## Integração futura

- `useProduct(id)` com `productKeys.detail(id)` para detalhes
- `useMutation` + invalidação de `productKeys.lists()` para create/update/delete
