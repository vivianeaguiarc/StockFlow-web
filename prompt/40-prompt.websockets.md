Você é um Staff Fullstack Engineer especialista em Next.js, React, TypeScript, WebSockets, Socket.IO, arquitetura orientada a eventos, React Query e aplicações SaaS em tempo real.

Quero preparar o frontend do StockFlow para atualizações em tempo real usando WebSockets.

Contexto:

- O projeto já possui Dashboard Executivo.
- Possui Produtos, Categorias, Estoque, Auditoria, Perfil e Notificações.
- Possui React Query.
- Possui modo demo.
- O backend pode ainda não possuir WebSocket implementado.
- Não quero quebrar a integração REST atual.

Objetivo:
Criar uma camada frontend preparada para eventos em tempo real.

Fundamentos aplicados:

1. Real-time UI.
2. WebSockets.
3. Event-driven Architecture.
4. Live Updates.
5. React Query Invalidation.
6. Notification Events.
7. Separation of Concerns.

Tarefas:

1. Instalar dependência:

npm install socket.io-client

2. Criar estrutura:

src/services/realtime/
├── socket-client.ts
├── realtime-events.ts
└── realtime-provider.tsx

3. Criar tipos de eventos:

STOCK_MOVEMENT_CREATED
PRODUCT_CREATED
PRODUCT_UPDATED
PRODUCT_DELETED
CATEGORY_CREATED
CATEGORY_UPDATED
AUDIT_LOG_CREATED
LOW_STOCK_ALERT
NOTIFICATION_CREATED

4. Criar RealtimeProvider:

Responsável por:

- conectar ao WebSocket quando houver usuário autenticado
- desconectar no logout
- evitar conexão duplicada
- expor status da conexão
- suportar fallback quando WebSocket não existir

5. Criar hook:

src/hooks/use-realtime.ts

Deve expor:

- isConnected
- connectionStatus
- reconnect()

6. Integrar eventos com React Query:

Quando receber evento:

- PRODUCT_CREATED ou PRODUCT_UPDATED:
  invalidar products
- CATEGORY_CREATED:
  invalidar categories
- STOCK_MOVEMENT_CREATED:
  invalidar inventory e dashboard
- LOW_STOCK_ALERT:
  invalidar dashboard e criar notificação
- AUDIT_LOG_CREATED:
  invalidar audit

7. Integrar com Notification Center:

Eventos importantes devem gerar notificação persistente.

8. Criar badge no Header:

- Online
- Offline
- Reconnecting

9. Modo demo:

- simular eventos a cada 20–30 segundos em desenvolvimento/demo
- criar notificações fake
- atualizar dados demo quando possível

10. Criar variáveis de ambiente:

NEXT_PUBLIC_WS_URL=

11. Atualizar README:

## Real-time Updates

### Recursos

- WebSocket client
- Status de conexão
- Invalidação automática do React Query
- Notificações em tempo real
- Fallback sem WebSocket

### Eventos suportados

- Produtos
- Categorias
- Estoque
- Auditoria
- Alertas de baixo estoque

12. Não remover REST API.
13. Não quebrar modo demo.
14. Não exigir backend WebSocket funcionando para o frontend rodar.

Ao final:

- Explique arquivos criados.
- Explique diferença entre REST e WebSocket.
- Explique por que invalidar React Query ao receber eventos.
- Explique como o fallback funciona.
