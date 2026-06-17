"use client";

import { useTranslations } from "next-intl";

import { Button, Input, Label } from "@/components/ui";
import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import { cn } from "@/utils/cn";

const MOVEMENT_TYPES: StockMovementType[] = ["ENTRY", "EXIT", "ADJUSTMENT"];

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type StockMovementFiltersProps = {
  search: string;
  movementType?: StockMovementType;
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onSearchChange: (value: string) => void;
  onMovementTypeChange: (movementType?: StockMovementType) => void;
  onReset: () => void;
};

function SearchIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM16.5 16.5L21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StockMovementFilters({
  search,
  movementType,
  hasActiveFilters = false,
  isFetching = false,
  onSearchChange,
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
          <Label htmlFor="stock-movement-search">{tTable("search")}</Label>
          <Input
            id="stock-movement-search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchAria")}
            leftIcon={<SearchIcon />}
            disabled={isFetching}
          />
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
