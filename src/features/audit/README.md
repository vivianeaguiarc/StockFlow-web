# `src/features/audit/`

Feature de **Audit Trail** — visualização de logs de auditoria registrados pelo backend.

## Estrutura

| Pasta         | Responsabilidade                                               |
| ------------- | -------------------------------------------------------------- |
| `types/`      | `AuditLog`, filtros e resposta paginada                        |
| `services/`   | `auditService.findAll()` → `GET /v1/audit/logs`                |
| `utils/`      | Validação da resposta (zod) e tradução da entidade do contrato |
| `hooks/`      | `useAuditLogs`, `useAuditFilters` (URL sync)                   |
| `components/` | Filtros, tabela, paginação, dialog de detalhes                 |
| `constants/`  | Query keys e labels de ação/entidade                           |

## Contrato

- Paginação por `pageSize`; filtros `action` (enum do spec, incluindo ações compostas como
  `CREATE_PRODUCT` e `STOCK_ENTRY`) e `entity` (nome gravado pelo backend, ex.: `Product`,
  `StockMovement`).
- A API não filtra por período nem por nome de usuário, e o log não traz o nome do usuário.

## RBAC (futuro)

Quando `user.role` estiver disponível no frontend, restringir navegação e rota `/audit` a perfis `ADMIN`.
