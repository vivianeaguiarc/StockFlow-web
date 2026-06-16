Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, React Query, dashboards SaaS, métricas operacionais, UX de sistemas administrativos e documentação técnica.

Quero integrar o Dashboard do projeto StockFlow com dados reais da API.

Contexto:

- O projeto já possui dashboard visual com dados mockados.
- Já existem módulos de Produtos, Categorias e Movimentações de Estoque.
- Já existe React Query configurado.
- Agora quero substituir os mocks por dados reais vindos da API.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Data Fetching.
2. Server State.
3. Dashboard Analytics.
4. Aggregated Data.
5. React Query Cache.
6. Loading, Error e Empty States.
7. Separation of Concerns.
8. Documentação incremental no README.

Tarefas:

1. Criar estrutura de dashboard, caso ainda não exista:

src/features/dashboard/
├── components
├── hooks
├── services
├── types
└── constants

2. Criar tipos:

DashboardMetrics
StockAlert
RecentActivity
DashboardResponse

3. Criar service:

src/features/dashboard/services/dashboard-service.ts

Com função:

- getMetrics()

Essa função deve consumir o endpoint real do backend, se existir.

Caso o backend ainda não tenha endpoint específico de dashboard:

- consumir produtos e movimentações existentes
- calcular métricas no frontend temporariamente
- deixar comentário técnico explicando que isso deve ser migrado para endpoint agregado no backend

4. Criar query keys:

src/features/dashboard/constants/query-keys.ts

5. Criar hook:

src/features/dashboard/hooks/use-dashboard-metrics.ts

Usando React Query.

6. Atualizar:

src/app/(private)/dashboard/page.tsx

Para remover mocks e usar dados reais.

7. Atualizar componentes:

- DashboardSummary
- MetricCard
- StockAlertCard
- RecentActivityCard

8. Exibir métricas:

- total de produtos
- produtos com baixo estoque
- total de categorias
- movimentações recentes
- valor estimado em estoque, se os dados existirem

9. Implementar:

- loading com Skeleton
- error state com Alert
- empty state quando não houver dados

10. Remover ou manter mocks apenas como fallback de desenvolvimento, se necessário.

11. Não implementar gráficos ainda.
12. Não alterar endpoints do backend nesta tarefa.

13. Atualizar README principal.

Adicionar seção:

## Dashboard

O dashboard consome dados reais da API usando React Query.

### Métricas exibidas

- Total de produtos
- Produtos com baixo estoque
- Categorias cadastradas
- Movimentações recentes
- Alertas operacionais

### Conceitos aplicados

- Server State
- Aggregated Data
- React Query Cache
- Loading/Error/Empty States

Ao final:

- Explique arquivos criados/alterados.
- Explique o fluxo dos dados reais no dashboard.
- Explique quando calcular métricas no frontend é aceitável e quando deve ir para o backend.
- Explique como React Query melhora a experiência do dashboard.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
