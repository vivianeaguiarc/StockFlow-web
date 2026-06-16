"use client";

import type { ReactNode } from "react";
import { useMemo } from "react";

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
import { getStockMovementColumns } from "@/features/inventory/components/stock-movement-columns";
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
  const columns = useMemo(() => getStockMovementColumns(), []);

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
        title: "Erro ao carregar movimentações",
        message: error?.message,
        onRetry,
      }}
      emptyState={{
        icon: <MovementEmptyIcon />,
        title: hasActiveFilters
          ? "Nenhuma movimentação encontrada"
          : "Nenhuma movimentação registrada",
        description: hasActiveFilters
          ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste a busca ou limpe os filtros."
          : "Registre entradas, saídas e ajustes para acompanhar o histórico de estoque.",
        action:
          hasActiveFilters && onResetFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
              Limpar filtros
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
  const resolvedTotal = total ?? movements?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Histórico de movimentações</CardTitle>
          <CardDescription>
            {isLoading && !movements?.length
              ? "Carregando movimentações..."
              : isError && !movements?.length
                ? "Não foi possível obter os dados."
                : isFetching
                  ? "Atualizando resultados..."
                  : `${resolvedTotal} movimentação(ões) encontrada(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {resolvedTotal} itens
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
