# `src/features/dashboard/`

Feature do **dashboard** — primeira tela privada após o login.

## Estrutura

```
features/dashboard/
├── components/
│   ├── DashboardHeader.tsx      # Saudação personalizada
│   ├── DashboardSummary.tsx     # Composição principal da página
│   ├── MetricCard.tsx           # Card de métrica + grid
│   ├── RecentActivityCard.tsx   # Lista de atividades
│   └── StockAlertCard.tsx       # Alertas de estoque baixo
├── hooks/
│   └── use-dashboard.ts         # Carregamento (mock → API futura)
├── mocks/
│   └── dashboard-mock.ts        # Dados temporários
└── types/
    └── dashboard.ts             # Tipagens compartilhadas
```

## Estados suportados

- **loading** — Skeletons nos cards
- **success** — Dados mockados
- **empty** — Métricas zeradas + EmptyState nas listas
- **error** — Alert + botão "Tentar novamente"

Para testar cenários, altere `DASHBOARD_MOCK_SCENARIO` em `mocks/dashboard-mock.ts`.

## Integração futura com API

Substituir `useDashboard` por `useQuery` + `dashboardService.getSummary()` mantendo os mesmos tipos e componentes.
