import { loc, pickLocalized } from "@/demo/messages/types";
import type { AppLocale } from "@/i18n/config";

export const DEMO_DASHBOARD_COPY = {
  metrics: {
    "total-products": loc("Total de produtos", "Total products"),
    "low-stock": loc("Produtos com baixo estoque", "Low-stock products"),
    "total-categories": loc("Categorias cadastradas", "Registered categories"),
    "recent-movements": loc("Movimentações recentes", "Recent movements"),
    "estimated-stock-value": loc("Valor estimado do estoque", "Estimated stock value"),
  },
  metricsHelper: {
    critical: loc("{count} em nível crítico", "{count} at critical level"),
    noLowStock: loc("Nenhum produto abaixo do mínimo", "No products below minimum"),
    movementsTotal: loc("Total registrado no sistema", "Total recorded in the system"),
    stockValue: loc("Soma de preço × quantidade", "Sum of price × quantity"),
  },
  activities: {
    entryWithReason: loc(
      "Entrada de estoque — {product} ({reason})",
      "Stock inbound — {product} ({reason})",
    ),
    entry: loc("Entrada de estoque — {product}", "Stock inbound — {product}"),
    exitWithReason: loc(
      "Saída de estoque — {product} ({reason})",
      "Stock outbound — {product} ({reason})",
    ),
    exit: loc("Saída de estoque — {product}", "Stock outbound — {product}"),
    adjustmentWithReason: loc(
      "Ajuste de inventário — {product} ({reason})",
      "Inventory adjustment — {product} ({reason})",
    ),
    adjustment: loc("Ajuste de inventário — {product}", "Inventory adjustment — {product}"),
  },
  indicatorsTitle: loc("Indicadores", "Indicators"),
  updating: loc("Atualizando…", "Updating…"),
  trend: {
    positive: loc("Em alta", "Trending up"),
    negative: loc("Em queda", "Trending down"),
    warning: loc("Atenção", "Attention"),
    neutral: loc("Estável", "Stable"),
  },
} as const;

export function getDemoDashboardMetricLabel(
  metricId: string,
  locale: AppLocale,
): string | undefined {
  const entry = DEMO_DASHBOARD_COPY.metrics[metricId as keyof typeof DEMO_DASHBOARD_COPY.metrics];
  return entry ? pickLocalized(entry, locale) : undefined;
}

export function getDemoDashboardCopy<T>(
  section: keyof typeof DEMO_DASHBOARD_COPY,
  key: string,
  locale: AppLocale,
): T | undefined {
  const group = DEMO_DASHBOARD_COPY[section] as Record<string, ReturnType<typeof loc<string>>>;
  const entry = group[key];
  return entry ? (pickLocalized(entry, locale) as T) : undefined;
}

export function formatDemoTemplate(
  template: string,
  values: Record<string, string | number>,
): string {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
