Você é um Frontend Engineer Sênior especialista em Next.js, React, TypeScript, dashboards, UX, arquitetura frontend escalável, componentização e boas práticas de produtos SaaS.

Quero implementar a tela inicial de Dashboard do projeto StockFlow.

Contexto:

- O projeto já possui autenticação JWT, proteção de rotas, layout privado, Design System e tela de login.
- O dashboard será a primeira tela privada após o login.
- Ainda não quero consumir dados reais da API nesta tarefa.
- Quero criar uma estrutura visual profissional e escalável.

Fundamentos aplicados nesta tarefa:

1. Dashboard Pattern.
2. Card-based UI.
3. Responsive Grid.
4. Component Composition.
5. Loading, Empty e Error States.
6. Separação de responsabilidades.
7. UX orientada a sistemas administrativos.

Tarefas:

1. Criar página:

src/app/(private)/dashboard/page.tsx

2. Criar componentes:

src/features/dashboard/components/DashboardHeader.tsx
src/features/dashboard/components/MetricCard.tsx
src/features/dashboard/components/RecentActivityCard.tsx
src/features/dashboard/components/StockAlertCard.tsx
src/features/dashboard/components/DashboardSummary.tsx

3. Criar dados mockados temporários em:

src/features/dashboard/mocks/dashboard-mock.ts

Com métricas como:

- total de produtos
- produtos com baixo estoque
- categorias ativas
- movimentações recentes

4. A tela deve conter:

- Saudação inicial
- Cards de métricas
- Área de alertas de estoque
- Área de atividades recentes
- Grid responsivo
- Estados visuais simples para loading/empty/error, mesmo usando mock

5. Usar componentes do Design System já criados:

- Card
- Badge
- Skeleton
- EmptyState
- Alert

6. Não consumir API ainda.
7. Não criar gráficos complexos ainda.
8. Não implementar regras de negócio nesta tarefa.

Ao final:

- Explique arquivos criados/alterados.
- Explique o conceito de Dashboard Pattern.
- Explique por que usar mocks antes da API.
- Explique como essa tela será conectada à API futuramente.
- Liste comandos para validar:
  - npm run lint
  - npm run typecheck
  - npm run dev
