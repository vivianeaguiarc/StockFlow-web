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
import { useCategoryColumns } from "@/features/categories/components/category-columns";
import type { Category } from "@/features/categories/types/category";
import type { NormalizedApiError } from "@/services/api";

export type CategoryTableProps = {
  categories?: Category[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  hasActiveFilters?: boolean;
  onRetry?: () => void;
  onResetFilters?: () => void;
  onEdit?: (category: Category) => void;
  onDelete?: (category: Category) => void;
  className?: string;
  /** Ordenação no servidor; sem ela, nenhuma coluna é ordenável. */
  sorting?: DataTableSorting;
};

function CategoryEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h10M4 17h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CategoryTable({
  categories = [],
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
}: CategoryTableProps) {
  const t = useTranslations("categories");
  const tTable = useTranslations("common.table");
  const columns = useCategoryColumns({ onEdit, onDelete });

  return (
    <DataTable
      className={className}
      sorting={sorting}
      data={categories}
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
        icon: <CategoryEmptyIcon />,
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

export function CategoryTableCard({
  categories,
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
}: CategoryTableProps & { total?: number; footer?: ReactNode }) {
  const t = useTranslations("categories");
  const tTable = useTranslations("common.table");
  const resolvedTotal = total ?? categories?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <CardTitle>{t("listTitle")}</CardTitle>
          <CardDescription>
            {isLoading && !categories?.length
              ? t("loading")
              : isError && !categories?.length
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
        <CategoryTable
          categories={categories}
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
