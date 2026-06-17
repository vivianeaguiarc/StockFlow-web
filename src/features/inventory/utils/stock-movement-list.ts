import type { StockMovementType } from "@/features/inventory/types/stock-movement";

export const movementTypeLabels: Record<StockMovementType, string> = {
  ENTRY: "Entrada",
  EXIT: "Saída",
  ADJUSTMENT: "Ajuste",
};

export const movementTypeBadgeVariant: Record<StockMovementType, "success" | "danger" | "warning"> =
  {
    ENTRY: "success",
    EXIT: "danger",
    ADJUSTMENT: "warning",
  };

export function getStockMovementPageRange(page: number, limit: number, total: number) {
  if (total <= 0) {
    return { from: 0, to: 0, total: 0 };
  }

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return { from, to, total };
}

export function getTotalPages(total: number, limit: number, apiTotalPages?: number) {
  if (apiTotalPages && apiTotalPages > 0) return apiTotalPages;
  if (limit <= 0) return 1;

  return Math.max(1, Math.ceil(total / limit));
}

export function formatMovementDate(value?: string, locale = "pt-BR"): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}
