"use client";

import { Button, Label } from "@/components/ui";
import { PRODUCT_PAGE_SIZE_OPTIONS } from "@/features/products/types/product-filters";
import { getProductPageRange } from "@/features/products/utils/product-list";
import { cn } from "@/utils/cn";

export type ProductPaginationProps = {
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

export function ProductPagination({
  page,
  limit,
  total,
  totalPages,
  isFetching = false,
  onPageChange,
  onLimitChange,
  className,
}: ProductPaginationProps) {
  const { from, to } = getProductPageRange(page, limit, total);
  const canGoPrevious = page > 1;
  const canGoNext = page < totalPages;

  if (total <= 0) return null;

  return (
    <nav
      className={cn(
        "flex flex-col gap-4 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
      aria-label="Paginação de produtos"
    >
      <p className="text-sm text-muted-foreground">
        Exibindo <span className="font-medium text-foreground">{from}</span>–
        <span className="font-medium text-foreground">{to}</span> de{" "}
        <span className="font-medium text-foreground">{total}</span> produto(s)
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <Label htmlFor="product-page-size" className="sr-only">
            Itens por página
          </Label>
          <span className="text-sm text-muted-foreground">Por página</span>
          <select
            id="product-page-size"
            value={limit}
            onChange={(event) => onLimitChange(Number(event.target.value))}
            className={selectClassName}
            disabled={isFetching}
            aria-label="Itens por página"
          >
            {PRODUCT_PAGE_SIZE_OPTIONS.map((option) => (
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
            aria-label="Página anterior"
            leftIcon={<ChevronLeftIcon />}
          >
            Anterior
          </Button>

          <span className="min-w-[5.5rem] text-center text-sm text-muted-foreground">
            Página {page} de {totalPages}
          </span>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={!canGoNext || isFetching}
            aria-label="Próxima página"
            rightIcon={<ChevronRightIcon />}
          >
            Próxima
          </Button>
        </div>
      </div>
    </nav>
  );
}
