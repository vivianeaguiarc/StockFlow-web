"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { SafeErrorMessage } from "@/components/feedback/SafeErrorMessage";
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
import { useAuditColumns } from "@/features/audit/components/audit-columns";
import type { AuditLog } from "@/features/audit/types/audit";
import type { NormalizedApiError } from "@/services/api";

export type AuditTableProps = {
  logs?: AuditLog[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  error?: NormalizedApiError | null;
  hasActiveFilters?: boolean;
  onRetry?: () => void;
  onResetFilters?: () => void;
  onViewDetails?: (log: AuditLog) => void;
  className?: string;
  /** Ordenação no servidor; sem ela, nenhuma coluna é ordenável. */
  sorting?: DataTableSorting;
};

function AuditEmptyIcon() {
  return (
    <svg className="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AuditTable({
  logs = [],
  isLoading = false,
  isFetching = false,
  isError = false,
  error,
  hasActiveFilters = false,
  onRetry,
  onResetFilters,
  onViewDetails,
  className,
  sorting,
}: AuditTableProps) {
  const t = useTranslations("audit");
  const tTable = useTranslations("common.table");
  const columns = useAuditColumns({ onViewDetails });

  return (
    <div className="flex flex-col gap-4">
      {isError && error ? (
        <SafeErrorMessage error={error} title={t("errorTitle")} className="mb-1" />
      ) : null}

      <DataTable
        className={className}
        sorting={sorting}
        data={logs}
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
          icon: <AuditEmptyIcon />,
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
    </div>
  );
}

export function AuditTableCard({
  logs,
  isLoading,
  isFetching,
  isError,
  error,
  hasActiveFilters,
  onRetry,
  onResetFilters,
  onViewDetails,
  total,
  footer,
  sorting,
}: AuditTableProps & { total?: number; footer?: ReactNode }) {
  const t = useTranslations("audit");
  const tTable = useTranslations("common.table");
  const resolvedTotal = total ?? logs?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-col gap-3 space-y-0 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <CardTitle>{t("listTitle")}</CardTitle>
          <CardDescription>
            {isLoading && !logs?.length
              ? t("loading")
              : isError && !logs?.length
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
        <AuditTable
          logs={logs}
          isLoading={isLoading}
          isFetching={isFetching}
          isError={isError}
          error={error}
          hasActiveFilters={hasActiveFilters}
          onRetry={onRetry}
          onResetFilters={onResetFilters}
          sorting={sorting}
          onViewDetails={onViewDetails}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
