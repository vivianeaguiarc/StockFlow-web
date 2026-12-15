# `src/features/inventory/`

Módulo de movimentação de estoque do StockFlow.

## Estrutura

- `types/` — movimentações e filtros de listagem
- `constants/` — query keys e filtros de integração com produtos
- `services/stock-movement-service.ts` — histórico em `GET /v1/stock-movements` e criação em `POST /v1/products/{productId}/stock-movements`
- `hooks/` — listagem, criação e controle de filtros na URL
- `schemas/` — validação Zod do formulário de movimentação
- `components/` — tabela, filtros, paginação, formulário e dialog
- `pages/InventoryPage.tsx` — container da página

## Rota

`/inventory` — protegida pelo layout privado (`AuthGuard`).

## Tipos de movimentação

A interface usa `ENTRY`/`EXIT`/`ADJUSTMENT`; o serviço traduz para o contrato da API.

| Interface    | API          | Descrição                    |
| ------------ | ------------ | ---------------------------- |
| `ENTRY`      | `IN`         | Entrada de estoque           |
| `EXIT`       | `OUT`        | Saída de estoque             |
| `ADJUSTMENT` | `ADJUSTMENT` | Ajuste para quantidade final |

## Relacionamento com Produtos

Movimentações alteram a `quantity` dos produtos via API. Após criar uma movimentação, o cache de produtos é invalidado para manter consistência.
