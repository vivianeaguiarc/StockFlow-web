Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, sistemas SaaS, segurança, auditoria, LGPD, UX administrativa e integração com APIs REST.

Quero implementar a tela de Auditoria no frontend do StockFlow.

Contexto:

- O backend do StockFlow possui auditoria de operações.
- O frontend já possui autenticação, layout privado, modo demo, integração com API, DataTable, Dark Mode, notificações globais e práticas de segurança/LGPD.
- Quero criar uma interface para visualizar logs de auditoria.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Audit Trail.
2. Observability Frontend.
3. Security Transparency.
4. Compliance UX.
5. Data Table Pattern.
6. Filtering.
7. Documentação incremental.

Tarefas:

1. Criar estrutura:

src/features/audit/
├── components
├── constants
├── hooks
├── services
├── types
└── schemas

2. Criar tipos:

AuditLog
AuditAction
AuditEntity
AuditFilters
AuditLogResponse

Campos esperados:

- id
- action
- entity
- entityId
- userId
- userName
- companyId
- metadata
- ipAddress
- userAgent
- createdAt

3. Criar service:

src/features/audit/services/audit-service.ts

Com função:

- findAll(filters)

4. Criar query keys:

src/features/audit/constants/query-keys.ts

5. Criar hook:

src/features/audit/hooks/use-audit-logs.ts

Usando React Query.

6. Criar componentes:

src/features/audit/components/AuditTable.tsx
src/features/audit/components/audit-columns.tsx
src/features/audit/components/AuditFilters.tsx
src/features/audit/components/AuditDetailsDialog.tsx

7. Criar página:

src/app/(private)/audit/page.tsx

8. A página deve conter:

- título
- descrição
- filtros
- tabela
- paginação
- botão/ver ação para detalhes
- loading state
- error state usando SafeErrorMessage
- empty state

9. Filtros sugeridos:

- ação
- entidade
- usuário
- data inicial
- data final

10. A tabela deve exibir:

- ação
- entidade
- usuário
- data
- detalhes

11. O dialog de detalhes deve exibir:

- metadados formatados
- user agent, se existir
- IP, se existir
- data/hora
- entidade afetada

12. Atualizar navigation:

Adicionar item:

- Auditoria → /audit

13. Tratar permissões visualmente:

- Se futuramente RBAC estiver disponível no frontend, preparar o item para aparecer apenas para ADMIN.
- Por enquanto, apenas deixar comentário técnico.

14. Atualizar README principal com:

## Audit Trail

O projeto possui interface para visualização de logs de auditoria.

### Recursos

- Listagem de operações
- Filtros por ação, entidade e período
- Visualização de metadados
- Preparação para RBAC visual

### Conceitos aplicados

- Audit Trail
- Compliance UX
- Observability Frontend
- Security Transparency

15. Não alterar endpoints.
16. Não implementar exportação nesta tarefa.
17. Não alterar regras de negócio.

Ao final:

- Explique arquivos criados/alterados.
- Explique o que é Audit Trail.
- Explique por que auditoria é importante para segurança e LGPD.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
