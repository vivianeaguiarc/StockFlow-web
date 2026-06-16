# `src/features/inventory/`

Módulo de movimentação de estoque do StockFlow.

## Estrutura

- `types/` — movimentações e filtros de listagem
- `constants/` — query keys e filtros de integração com produtos
- `services/stock-movement-service.ts` — `GET/POST /stock-movements`
- `hooks/` — listagem, criação e controle de filtros na URL
- `schemas/` — validação Zod do formulário de movimentação
- `components/` — tabela, filtros, paginação, formulário e dialog
- `pages/InventoryPage.tsx` — container da página

## Rota

`/inventory` — protegida pelo layout privado (`AuthGuard`).

## Tipos de movimentação

| Tipo         | Descrição                    |
| ------------ | ---------------------------- |
| `ENTRY`      | Entrada de estoque           |
| `EXIT`       | Saída de estoque             |
| `ADJUSTMENT` | Ajuste para quantidade final |

## Relacionamento com Produtos

Movimentações alteram a `quantity` dos produtos via API. Após criar uma movimentação, o cache de produtos é invalidado para manter consistência.
