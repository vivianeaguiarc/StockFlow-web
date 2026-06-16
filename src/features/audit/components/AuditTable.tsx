"use client";

import type { ReactNode } from "react";
import { useMemo } from "react";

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
} from "@/components/ui";
import { getAuditColumns } from "@/features/audit/components/audit-columns";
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
}: AuditTableProps) {
  const columns = useMemo(() => getAuditColumns({ onViewDetails }), [onViewDetails]);

  return (
    <div className="flex flex-col gap-4">
      {isError && error ? (
        <SafeErrorMessage
          error={error}
          title="Não foi possível carregar os logs de auditoria"
          className="mb-1"
        />
      ) : null}

      <DataTable
        className={className}
        data={logs}
        columns={columns}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        getRowId={(row) => row.id}
        errorState={{
          title: "Erro ao carregar auditoria",
          message: error?.message,
          onRetry,
        }}
        emptyState={{
          icon: <AuditEmptyIcon />,
          title: hasActiveFilters ? "Nenhum log encontrado" : "Nenhum registro de auditoria",
          description: hasActiveFilters
            ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste os critérios ou limpe os filtros."
            : "Quando operações forem registradas pelo backend, elas aparecerão aqui para rastreabilidade.",
          action:
            hasActiveFilters && onResetFilters ? (
              <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
                Limpar filtros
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
}: AuditTableProps & { total?: number; footer?: ReactNode }) {
  const resolvedTotal = total ?? logs?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Logs de auditoria</CardTitle>
          <CardDescription>
            {isLoading && !logs?.length
              ? "Carregando registros..."
              : isError && !logs?.length
                ? "Não foi possível obter os dados."
                : isFetching
                  ? "Atualizando resultados..."
                  : `${resolvedTotal} registro(s) encontrado(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {resolvedTotal} itens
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
          onViewDetails={onViewDetails}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
