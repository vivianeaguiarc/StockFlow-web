Você é um Frontend Engineer Sênior especialista em React, Next.js, TypeScript, dashboards SaaS, visualização de dados, Recharts, UX analítica e documentação técnica.

Quero adicionar gráficos e analytics ao Dashboard do projeto StockFlow.

Contexto:

- O projeto já possui dashboard conectado a dados reais ou métricas calculadas.
- Já possui módulos de Produtos, Categorias e Movimentações de Estoque.
- Já possui React Query.
- Já possui práticas iniciais de Segurança e LGPD.
- O README principal deve continuar evoluindo junto com o projeto.

Fundamentos aplicados nesta tarefa:

1. Data Visualization.
2. Dashboard Analytics.
3. Chart Components.
4. Responsive Charts.
5. Data Transformation.
6. Business Intelligence básico.
7. Separation of Concerns.
8. Documentação incremental.

Tarefas:

1. Instalar Recharts:

npm install recharts

2. Criar estrutura:

src/features/dashboard/components/charts

3. Criar componentes:

- StockByCategoryChart.tsx
- StockMovementChart.tsx
- LowStockChart.tsx

4. Os gráficos devem mostrar:

- produtos por categoria
- entradas e saídas de estoque
- produtos com baixo estoque

5. Criar helpers de transformação de dados:

src/features/dashboard/utils/dashboard-chart-mappers.ts

Responsável por transformar dados da API em formato aceito pelos gráficos.

6. Atualizar Dashboard page para exibir os gráficos em grid responsivo.

7. Criar estados:

- loading com Skeleton
- empty quando não houver dados suficientes
- error amigável usando SafeErrorMessage

8. Garantir responsividade:

- desktop com grid
- mobile com gráficos empilhados

9. Não criar endpoint novo.
10. Se os dados ainda não vierem prontos da API, calcular temporariamente no frontend com comentário técnico indicando melhoria futura.

11. Atualizar README principal com:

## Analytics & Charts

O dashboard utiliza Recharts para visualização de dados operacionais.

### Gráficos implementados

- Estoque por categoria
- Movimentações de entrada e saída
- Produtos com baixo estoque

### Conceitos aplicados

- Data Visualization
- Responsive Charts
- Data Transformation
- Dashboard Analytics

### Future Improvements

- Endpoint agregado para analytics
- Filtros por período
- Exportação de relatórios

Ao final:

- Explique arquivos criados/alterados.
- Explique por que usar gráficos em dashboards.
- Explique o que é data transformation.
- Explique por que nem toda métrica deve ser calculada no frontend.
- Explique como o README foi atualizado.
- Liste comandos:
  - npm run lint
  - npm run typecheck
  - npm run dev
