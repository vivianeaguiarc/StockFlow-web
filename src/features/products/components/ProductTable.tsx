"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  DataTable,
  type DataTableSorting,
} from "@/components/ui";
import { useProductColumns } from "@/features/products/components/product-columns";
import type { Product } from "@/features/products/types/product";
import type { NormalizedApiError } from "@/services/api";

export type ProductTableProps = {
  products?: Product[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  hasActiveFilters?: boolean;
  onRetry?: () => void;
  onResetFilters?: () => void;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  className?: string;
  /** Ordenação no servidor; sem ela, nenhuma coluna é ordenável. */
  sorting?: DataTableSorting;
};

function ProductEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 8l-9-5-9 5v8l9 5 9-5V8zm-9 10L6 14.5V9.5l6 3.3 6-3.3v5l-6 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductTable({
  products = [],
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  hasActiveFilters = false,
  onRetry,
  onResetFilters,
  onEdit,
  onDelete,
  className,
  sorting,
}: ProductTableProps) {
  const t = useTranslations("products");
  const tTable = useTranslations("common.table");
  const columns = useProductColumns({ onEdit, onDelete });

  return (
    <DataTable
      className={className}
      sorting={sorting}
      data={products}
      columns={columns}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      getRowId={(row) => row.id}
      errorState={{
        title: t("errorTitle"),
        message: error?.message,
        onRetry,
      }}
      emptyState={{
        icon: <ProductEmptyIcon />,
        title: hasActiveFilters ? t("emptyFilteredTitle") : t("emptyTitle"),
        description: hasActiveFilters ? tTable("noResultsFiltered") : t("emptyDescription"),
        action:
          hasActiveFilters && onResetFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
              {tTable("clearFilters")}
            </Button>
          ) : undefined,
      }}
    />
  );
}

export function ProductTableCard({
  products,
  isLoading,
  isFetching,
  isError,
  error,
  hasActiveFilters,
  onRetry,
  onResetFilters,
  onEdit,
  onDelete,
  total,
  footer,
  sorting,
}: ProductTableProps & { total?: number; footer?: ReactNode }) {
  const t = useTranslations("products");
  const tTable = useTranslations("common.table");
  const resolvedTotal = total ?? products?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <CardTitle>{t("listTitle")}</CardTitle>
          <CardDescription>
            {isLoading && !products?.length
              ? t("loading")
              : isError && !products?.length
                ? tTable("loadError")
                : isFetching
                  ? tTable("updating")
                  : t("countFound", { count: resolvedTotal })}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {tTable("itemsBadge", { count: resolvedTotal })}
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ProductTable
          products={products}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          error={error}
          hasActiveFilters={hasActiveFilters}
          onRetry={onRetry}
          onResetFilters={onResetFilters}
          sorting={sorting}
          onEdit={onEdit}
          onDelete={onDelete}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
