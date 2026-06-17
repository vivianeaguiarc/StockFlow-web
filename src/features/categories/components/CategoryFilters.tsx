"use client";

import { useTranslations } from "next-intl";

import { Button, Input, Label } from "@/components/ui";
import type { CategoryStatus } from "@/features/categories/types/category";
import { cn } from "@/utils/cn";

const CATEGORY_STATUSES: CategoryStatus[] = ["active", "inactive"];

const selectClassName = cn(
  "flex h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground shadow-sm",
  "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:bg-muted/50 disabled:opacity-60",
  "hover:border-muted-foreground/30",
);

export type CategoryFiltersProps = {
  search: string;
  status?: CategoryStatus;
  hasActiveFilters?: boolean;
  isFetching?: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (status?: CategoryStatus) => void;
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

export function CategoryFilters({
  search,
  status,
  hasActiveFilters = false,
  isFetching = false,
  onSearchChange,
  onStatusChange,
  onReset,
}: CategoryFiltersProps) {
  const t = useTranslations("categories");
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
          <Label htmlFor="category-search">{tTable("search")}</Label>
          <Input
            id="category-search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchAria")}
            leftIcon={<SearchIcon />}
            disabled={isFetching}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="category-status-filter">{tTable("status")}</Label>
          <select
            id="category-status-filter"
            value={status ?? ""}
            onChange={(event) =>
              onStatusChange(
                event.target.value ? (event.target.value as CategoryStatus) : undefined,
              )
            }
            className={selectClassName}
            disabled={isFetching}
          >
            <option value="">{tTable("allStatuses")}</option>
            {CATEGORY_STATUSES.map((value) => (
              <option key={value} value={value}>
                {t(`status.${value}`)}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
}
