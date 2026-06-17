"use client";

import { useTranslations } from "next-intl";

import { Button, Input, Label } from "@/components/ui";
import type { ProductStatus } from "@/features/products/types/product";
import type { CategoryFilterOption } from "@/features/products/utils/product-list";
import { cn } from "@/utils/cn";

const PRODUCT_STATUSES: ProductStatus[] = ["active", "inactive", "low_stock", "out_of_stock"];

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type ProductFiltersProps = {
  search: string;
  status?: ProductStatus;
  categoryId?: string;
  minStock?: number;
  maxStock?: number;
  categories?: CategoryFilterOption[];
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (status?: ProductStatus) => void;
  onCategoryChange: (categoryId?: string) => void;
  onMinStockChange: (value?: number) => void;
  onMaxStockChange: (value?: number) => void;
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

function parseStockInput(value: string): number | undefined {
  if (!value.trim()) return undefined;

  const parsed = Number.parseInt(value, 10);

  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export function ProductFilters({
  search,
  status,
  categoryId,
  minStock,
  maxStock,
  categories = [],
  hasActiveFilters = false,
  isFetching = false,
  onSearchChange,
  onStatusChange,
  onCategoryChange,
  onMinStockChange,
  onMaxStockChange,
  onReset,
}: ProductFiltersProps) {
  const t = useTranslations("products");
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

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="flex flex-col gap-2 md:col-span-2 xl:col-span-1">
          <Label htmlFor="product-search">{tTable("search")}</Label>
          <Input
            id="product-search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchAria")}
            leftIcon={<SearchIcon />}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="product-status-filter">{tTable("status")}</Label>
          <select
            id="product-status-filter"
            value={status ?? ""}
            onChange={(event) =>
              onStatusChange(event.target.value ? (event.target.value as ProductStatus) : undefined)
            }
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{tTable("allStatuses")}</option>
            {PRODUCT_STATUSES.map((value) => (
              <option key={value} value={value}>
                {t(`status.${value}`)}
              </option>
            ))}
          </select>
        </div>

        {categories.length > 0 ? (
          <div className="flex flex-col gap-2">
            <Label htmlFor="product-category-filter">{tTable("category")}</Label>
            <select
              id="product-category-filter"
              value={categoryId ?? ""}
              onChange={(event) => onCategoryChange(event.target.value || undefined)}
              className={selectClassName}
              disabled={isFetching}
            >
              <option value="">{tTable("allCategories")}</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="flex flex-col gap-2">
          <Label htmlFor="product-min-stock">{tTable("minStock")}</Label>
          <Input
            id="product-min-stock"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={minStock ?? ""}
            onChange={(event) => onMinStockChange(parseStockInput(event.target.value))}
            placeholder={tTable("from")}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="product-max-stock">{tTable("maxStock")}</Label>
          <Input
            id="product-max-stock"
            type="number"
            min={0}
            step={1}
            inputMode="numeric"
            value={maxStock ?? ""}
            onChange={(event) => onMaxStockChange(parseStockInput(event.target.value))}
            placeholder={tTable("to")}
            disabled={isFetching}
          />
        </div>
      </div>
    </section>
  );
}
