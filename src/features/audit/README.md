# `src/features/audit/`

Feature de **Audit Trail** — visualização de logs de auditoria registrados pelo backend.

## Estrutura

| Pasta         | Responsabilidade                                |
| ------------- | ----------------------------------------------- |
| `types/`      | `AuditLog`, filtros e resposta paginada         |
| `services/`   | `auditService.findAll()` → `GET /v1/audit-logs` |
| `hooks/`      | `useAuditLogs`, `useAuditFilters` (URL sync)    |
| `components/` | Filtros, tabela, paginação, dialog de detalhes  |
| `schemas/`    | Validação Zod dos filtros (período)             |
| `constants/`  | Query keys e labels de ação/entidade            |

## RBAC (futuro)

Quando `user.role` estiver disponível no frontend, restringir navegação e rota `/audit` a perfis `ADMIN`.
