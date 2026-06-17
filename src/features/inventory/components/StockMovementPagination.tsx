"use client";

import { useTranslations } from "next-intl";

import { Button, Label } from "@/components/ui";
import { STOCK_MOVEMENT_PAGE_SIZE_OPTIONS } from "@/features/inventory/types/stock-movement-filters";
import { getStockMovementPageRange } from "@/features/inventory/utils/stock-movement-list";
import { cn } from "@/utils/cn";

export type StockMovementPaginationProps = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  isFetching?: boolean;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  className?: string;
};

function ChevronLeftIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const selectClassName = cn(
  "h-9 rounded-lg border border-border bg-surface px-2.5 text-sm text-foreground shadow-sm",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-60",
);

export function StockMovementPagination({
  page,
  limit,
  total,
  totalPages,
  isFetching = false,
  onPageChange,
  onLimitChange,
  className,
}: StockMovementPaginationProps) {
  const t = useTranslations("inventory");
  const tTable = useTranslations("common.table");
  const { from, to } = getStockMovementPageRange(page, limit, total);
  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;

  if (total <= 0) return null;

  return (
    <nav
      className={cn(
        "flex flex-col gap-4 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
      aria-label={t("paginationAria")}
    >
      <p className="text-sm text-muted-foreground">
        {tTable("showing", { from, to, total })} ({t("paginationCount", { count: total })})
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Label htmlFor="stock-movement-page-size" className="sr-only">
            {tTable("perPageAria")}
          </Label>
          <span className="text-sm text-muted-foreground">{tTable("perPage")}</span>
          <select
            id="stock-movement-page-size"
            value={limit}
            onChange={(event) => onLimitChange(Number(event.target.value))}
            className={selectClassName}
            disabled={isFetching}
            aria-label={tTable("perPageAria")}
          >
            {STOCK_MOVEMENT_PAGE_SIZE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={!canGoPrevious || isFetching}
            aria-label={tTable("previousPage")}
            leftIcon={<ChevronLeftIcon />}
          >
            {tTable("previous")}
          </Button>

          <span className="min-w-[5.5rem] text-center text-sm text-muted-foreground">
            {tTable("pageOf", { page, totalPages })}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={!canGoNext || isFetching}
            aria-label={tTable("nextPage")}
            rightIcon={<ChevronRightIcon />}
          >
            {tTable("next")}
          </Button>
        </div>
      </div>
    </nav>
  );
}
