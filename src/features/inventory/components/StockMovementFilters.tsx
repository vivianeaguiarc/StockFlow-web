"use client";

import { useTranslations } from "next-intl";

import { Button, Label } from "@/components/ui";
import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import { cn } from "@/utils/cn";

const MOVEMENT_TYPES: StockMovementType[] = ["ENTRY", "EXIT", "ADJUSTMENT"];

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type ProductFilterOption = { id: string; label: string };

export type StockMovementFiltersProps = {
  productId?: string;
  products: ProductFilterOption[];
  movementType?: StockMovementType;
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onProductChange: (productId?: string) => void;
  onMovementTypeChange: (movementType?: StockMovementType) => void;
  onReset: () => void;
};

export function StockMovementFilters({
  productId,
  products,
  movementType,
  hasActiveFilters = false,
  isFetching = false,
  onProductChange,
  onMovementTypeChange,
  onReset,
}: StockMovementFiltersProps) {
  const t = useTranslations("inventory");
  const tTable = useTranslations("common.table");

  return (
    <section
      className="flex flex-col gap-4 rounded-xl border border-border/80 bg-surface/50 p-4 shadow-sm"
      aria-label={t("filtersAria")}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">{tTable("filters")}</h2>
          <p className="text-xs text-muted-foreground">{t("filtersDescription")}</p>
        </div>

        {hasActiveFilters ? (
          <Button type="button" variant="outline" size="sm" onClick={onReset} disabled={isFetching}>
            {tTable("clearFilters")}
          </Button>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          {/* A API não tem busca textual no histórico: o filtro é por produto. */}
          <Label htmlFor="stock-movement-product-filter">{t("productFilter")}</Label>
          <select
            id="stock-movement-product-filter"
            value={productId ?? ""}
            onChange={(event) => onProductChange(event.target.value || undefined)}
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{t("allProducts")}</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="stock-movement-type-filter">{tTable("type")}</Label>
          <select
            id="stock-movement-type-filter"
            value={movementType ?? ""}
            onChange={(event) =>
              onMovementTypeChange(
                event.target.value ? (event.target.value as StockMovementType) : undefined,
              )
            }
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{tTable("allTypes")}</option>
            {MOVEMENT_TYPES.map((value) => (
              <option key={value} value={value}>
                {t(`movementTypes.${value}`)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
