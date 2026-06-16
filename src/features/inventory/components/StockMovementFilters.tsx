"use client";

import { Button, Input, Label } from "@/components/ui";
import type { StockMovementType } from "@/features/inventory/types/stock-movement";
import { movementTypeLabels } from "@/features/inventory/utils/stock-movement-list";
import { cn } from "@/utils/cn";

const movementTypeFilterOptions: { value: StockMovementType; label: string }[] = [
  { value: "ENTRY", label: movementTypeLabels.ENTRY },
  { value: "EXIT", label: movementTypeLabels.EXIT },
  { value: "ADJUSTMENT", label: movementTypeLabels.ADJUSTMENT },
];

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
  return (
    <section
      className="flex flex-col gap-4 rounded-xl border border-border/80 bg-surface/50 p-4 shadow-sm"
      aria-label="Filtros de movimentações"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Filtros</h2>
          <p className="text-xs text-muted-foreground">
            Busque por produto ou filtre pelo tipo de movimentação.
          </p>
        </div>

        {hasActiveFilters ? (
          <Button type="button" variant="outline" size="sm" onClick={onReset} disabled={isFetching}>
            Limpar filtros
          </Button>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="stock-movement-search">Buscar</Label>
          <Input
            id="stock-movement-search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Produto ou SKU..."
            aria-label="Buscar movimentações por produto"
            leftIcon={<SearchIcon />}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="stock-movement-type-filter">Tipo</Label>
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
            <option value="">Todos os tipos</option>
            {movementTypeFilterOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
