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
} from "@/components/ui";
import { useStockMovementColumns } from "@/features/inventory/components/stock-movement-columns";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import type { NormalizedApiError } from "@/services/api";

export type StockMovementTableProps = {
  movements?: StockMovement[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  hasActiveFilters?: boolean;
  onRetry?: () => void;
  onResetFilters?: () => void;
  className?: string;
};

function MovementEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16v10H4V7zm3 3h4M7 14h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StockMovementTable({
  movements = [],
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  hasActiveFilters = false,
  onRetry,
  onResetFilters,
  className,
}: StockMovementTableProps) {
  const t = useTranslations("inventory");
  const tTable = useTranslations("common.table");
  const columns = useStockMovementColumns();

  return (
    <DataTable
      className={className}
      data={movements}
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
        icon: <MovementEmptyIcon />,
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

export function StockMovementTableCard({
  movements,
  isLoading,
  isFetching,
  isError,
  error,
  hasActiveFilters,
  onRetry,
  onResetFilters,
  total,
  footer,
}: StockMovementTableProps & { total?: number; footer?: ReactNode }) {
  const t = useTranslations("inventory");
  const tTable = useTranslations("common.table");
  const resolvedTotal = total ?? movements?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <CardTitle>{t("listTitle")}</CardTitle>
          <CardDescription>
            {isLoading && !movements?.length
              ? t("loading")
              : isError && !movements?.length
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
        <StockMovementTable
          movements={movements}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          error={error}
          hasActiveFilters={hasActiveFilters}
          onRetry={onRetry}
          onResetFilters={onResetFilters}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
