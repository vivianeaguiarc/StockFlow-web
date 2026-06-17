"use client";

import { useState } from "react";

import { AuditDetailsDialog } from "@/features/audit/components/AuditDetailsDialog";
import { AuditFilters } from "@/features/audit/components/AuditFilters";
import { AuditPagination } from "@/features/audit/components/AuditPagination";
import { AuditTableCard } from "@/features/audit/components/AuditTable";
import { useAuditFilters } from "@/features/audit/hooks/use-audit-filters";
import { useAuditLogs } from "@/features/audit/hooks/use-audit-logs";
import type { AuditLog } from "@/features/audit/types/audit";
import { getAuditTotalPages } from "@/features/audit/utils/audit-format";
import { Can } from "@/features/auth/components/Can";
import { ExportMenu } from "@/features/export/components/ExportMenu";
import { buildAuditExportSheet } from "@/features/export/utils/map-audit-export";

export function AuditPage() {
  const {
    filters,
    userInput,
    setUserInput,
    setPage,
    setLimit,
    setAction,
    setEntity,
    setStartDate,
    setEndDate,
    resetFilters,
    hasActiveFilters,
  } = useAuditFilters();

  const { data, isLoading, isFetching, isError, error, refetch } = useAuditLogs(filters);
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

  const logs = data?.data ?? [];
  const total = data?.total ?? 0;
  const page = data?.page ?? filters.page;
  const limit = data?.limit ?? filters.limit;
  const totalPages = getAuditTotalPages(total, limit, data?.totalPages);

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4 border-b border-border/70 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-primary">Segurança e conformidade</p>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Auditoria
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Visualize a trilha de operações registradas pelo backend para rastreabilidade,
            transparência de segurança e suporte a requisitos de conformidade (LGPD). Os registros
            podem incluir ação, entidade afetada, usuário, metadados e informações técnicas como IP
            e user agent.
          </p>
        </div>

        <Can permission="reports:export">
          <ExportMenu sheet={buildAuditExportSheet(logs)} disabled={isLoading || isFetching} />
        </Can>
      </header>

      <AuditFilters
        user={userInput}
        action={filters.action}
        entity={filters.entity}
        startDate={filters.startDate}
        endDate={filters.endDate}
        hasActiveFilters={hasActiveFilters}
        isFetching={isFetching}
        onUserChange={setUserInput}
        onActionChange={setAction}
        onEntityChange={setEntity}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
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
