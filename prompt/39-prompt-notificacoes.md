Você é um Staff Frontend Engineer especialista em React, Next.js, TypeScript, UX de produtos SaaS, Notification Centers e Activity Feeds.

Quero implementar uma Central de Notificações no projeto StockFlow.

Contexto:

- O projeto já possui Dashboard Executivo.
- Possui Auditoria.
- Possui Exportação.
- Possui Perfil.
- Possui sistema global de Toasts.
- Possui modo demo.
- O projeto está publicado na Vercel.

Objetivo:
Criar uma central de notificações persistente semelhante ao GitHub e Jira.

Fundamentos aplicados:

1. Notification Center.
2. Event-Driven UI.
3. Activity Feed.
4. Read/Unread State.
5. UX de SaaS.
6. Separation of Concerns.

Tarefas:

1. Criar estrutura:

src/features/notifications/
├── components
├── hooks
├── services
├── types
└── constants

2. Criar tipos:

Notification
NotificationType
NotificationPriority

3. Tipos:

SUCCESS
INFO
WARNING
ERROR

4. Prioridades:

LOW
MEDIUM
HIGH

5. Criar:

NotificationBell.tsx

6. Adicionar no Header.

7. Criar:

NotificationDrawer.tsx

Abrir ao clicar no sino.

8. Exibir:

- título
- descrição
- data
- status lida/não lida

9. Criar:

NotificationsPage

Rota:

/notifications

10. Funcionalidades:

- marcar como lida
- marcar todas como lidas
- filtrar
- pesquisar

11. Integrar com:

Produtos
Categorias
Estoque
Auditoria

Exemplos:

"Produto criado."

"Categoria atualizada."

"Movimentação registrada."

12. Modo demo:

Gerar:

20 notificações fake.

13. Criar badge:

🔴 3

No sino.

14. Atualizar README:

## Notification Center

### Recursos

- Notificações persistentes
- Lidas e não lidas
- Activity Feed
- Busca e filtros

### Conceitos Aplicados

- Event Driven UI
- Notification Center
- Activity Feed

15. Não remover Toasts.
16. Não alterar backend.

Ao final:

- Explicar arquitetura criada.
- Explicar diferença entre Toast e Notificação Persistente.
- Explicar Activity Feed.
