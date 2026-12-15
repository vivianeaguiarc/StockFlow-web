"use client";

import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";

import { AuditDetailsDialog } from "@/features/audit/components/AuditDetailsDialog";
import { AuditFilters } from "@/features/audit/components/AuditFilters";
import { AuditPagination } from "@/features/audit/components/AuditPagination";
import { AuditTableCard } from "@/features/audit/components/AuditTable";
import { useAuditFilters } from "@/features/audit/hooks/use-audit-filters";
import { useAuditLogs } from "@/features/audit/hooks/use-audit-logs";
import type { AuditLog } from "@/features/audit/types/audit";
import { AUDIT_SORT } from "@/features/audit/types/audit-filters";
import { getAuditTotalPages } from "@/features/audit/utils/audit-format";
import { Can } from "@/features/auth/components/Can";
import { ExportMenu } from "@/features/export/components/ExportMenu";
import { fetchAllPages } from "@/features/export/utils/fetch-all-pages";
import { buildAuditExportSheet } from "@/features/export/utils/map-audit-export";
import { ActiveTenantBadge } from "@/features/tenant/components/ActiveTenantBadge";
import { useServerSorting } from "@/hooks/use-server-sorting";
import { useRepositories } from "@/services/repositories";

export function AuditPage() {
  const {
    filters,
    setPage,
    setLimit,
    setAction,
    setEntity,
    setSort,
    resetFilters,
    hasActiveFilters,
  } = useAuditFilters();
  const sorting = useServerSorting(filters, AUDIT_SORT, setSort);

  const { data, isLoading, isFetching, isError, error, refetch } = useAuditLogs(filters);
  const t = useTranslations("audit");
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const logs = data?.data ?? [];

  const { audit: auditRepository } = useRepositories();
  const loadExportSheet = useCallback(async () => {
    const { items, total } = await fetchAllPages((page, limit) =>
      auditRepository.findAll({ ...filters, page, limit }),
    );
    return { sheet: buildAuditExportSheet(items), total };
  }, [auditRepository, filters]);
  const total = data?.total ?? 0;
  const page = data?.page ?? filters.page;
  const limit = data?.limit ?? filters.limit;
  const totalPages = getAuditTotalPages(total, limit, data?.totalPages);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <ActiveTenantBadge />
          <p className="text-sm font-medium text-primary">{t("eyebrow")}</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {t("title")}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </div>

        <Can permission="reports:export">
          <ExportMenu loadSheet={loadExportSheet} disabled={isLoading || isFetching} />
        </Can>
      </header>

      <AuditFilters
        action={filters.action}
        entity={filters.entity}
        hasActiveFilters={hasActiveFilters}
        isFetching={isFetching}
        onActionChange={setAction}
        onEntityChange={setEntity}
        onReset={resetFilters}
      />

      <AuditTableCard
        logs={logs}
        total={total}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        hasActiveFilters={hasActiveFilters}
        onRetry={() => void refetch()}
        onResetFilters={resetFilters}
        sorting={sorting}
        onViewDetails={setSelectedLog}
        footer={
          <AuditPagination
            page={page}
            limit={limit}
            total={total}
            totalPages={totalPages}
            isFetching={isFetching}
            onPageChange={setPage}
            onLimitChange={setLimit}
          />
        }
      />

      <AuditDetailsDialog
        log={selectedLog}
        open={Boolean(selectedLog)}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null);
        }}
      />
    </div>
  );
}
