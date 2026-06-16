# `src/features/dashboard/`

Feature do **dashboard** — primeira tela privada após o login.

## Estrutura

```
features/dashboard/
├── components/
│   ├── DashboardHeader.tsx
│   ├── DashboardSummary.tsx
│   ├── MetricCard.tsx
│   ├── RecentActivityCard.tsx
│   └── StockAlertCard.tsx
├── constants/
│   ├── dashboard.ts           # Limites de fetch e path da API
│   └── query-keys.ts
├── hooks/
│   └── use-dashboard-metrics.ts
├── mocks/
│   └── dashboard-mock.ts      # Referência para dev/testes visuais
├── services/
│   └── dashboard-service.ts
├── types/
│   └── dashboard.ts
└── utils/
    └── dashboard-mappers.ts
```

## Estados suportados

- **loading** — Skeletons nos cards
- **success** — Métricas e listas com dados da API
- **empty** — Nenhum produto, categoria ou movimentação cadastrada
- **error** — Alert com botão "Tentar novamente"

## Integração com API

`dashboardService.getMetrics()` tenta `GET /dashboard`. Se o endpoint não existir (404), agrega métricas a partir dos domínios existentes. Essa agregação no frontend é temporária — o ideal é migrar para um endpoint dedicado no backend.
