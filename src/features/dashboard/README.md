# `src/features/dashboard/`

Feature do **dashboard** — primeira tela privada após o login.

## Estrutura

```
features/dashboard/
├── components/
│   ├── charts/
│   │   ├── DashboardChartsGrid.tsx
│   │   ├── LowStockChart.tsx
│   │   ├── StockByCategoryChart.tsx
│   │   ├── StockMovementChart.tsx
│   │   └── chart-shared.tsx
│   ├── DashboardHeader.tsx
│   ├── DashboardSummary.tsx
│   ├── MetricCard.tsx
│   ├── RecentActivityCard.tsx
│   └── StockAlertCard.tsx
├── constants/
├── hooks/
├── services/
├── types/
└── utils/
    ├── dashboard-mappers.ts
    └── dashboard-chart-mappers.ts
```

## Estados suportados

- **loading** — Skeletons nos cards e gráficos
- **success** — Métricas, gráficos e listas com dados da API
- **empty** — Nenhum produto, categoria ou movimentação cadastrada
- **error** — Alert com botão "Tentar novamente"

## Gráficos (Recharts)

Os gráficos consomem `DashboardResponse.charts`, montado via `dashboard-chart-mappers.ts` a partir de produtos e movimentações. Agregação temporária no frontend — migrar para endpoint dedicado de analytics no backend.
