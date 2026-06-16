# `src/features/categories/`

Módulo de categorias do StockFlow.

## Estrutura

- `types/` — entidades, DTOs e filtros
- `constants/query-keys.ts` — cache keys do React Query
- `services/category-service.ts` — integração HTTP (`/categories`)
- `hooks/` — queries, mutations e controle de filtros
- `schemas/` — validação Zod dos formulários
- `components/` — UI (tabela, filtros, formulário, dialogs)
- `pages/CategoriesPage.tsx` — container da página

## Rota

`/categories` — protegida pelo layout privado (`AuthGuard`).

## Relacionamento com Produtos

Produtos referenciam categorias via `categoryId`. Este módulo é a fonte de verdade para cadastro e manutenção das categorias.
