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
import { getProductColumns } from "@/features/products/components/product-columns";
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
}: ProductTableProps) {
  const columns = useMemo(() => getProductColumns({ onEdit, onDelete }), [onEdit, onDelete]);

  return (
    <DataTable
      className={className}
      data={products}
      columns={columns}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      getRowId={(row) => row.id}
      errorState={{
        title: "Erro ao carregar produtos",
        message: error?.message,
        onRetry,
      }}
      emptyState={{
        icon: <ProductEmptyIcon />,
        title: hasActiveFilters ? "Nenhum produto encontrado" : "Nenhum produto cadastrado",
        description: hasActiveFilters
          ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste a busca ou limpe os filtros."
          : "Quando produtos forem adicionados ao sistema, eles aparecerão nesta listagem com status e quantidade em estoque.",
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
}: ProductTableProps & { total?: number; footer?: ReactNode }) {
  const resolvedTotal = total ?? products?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Listagem de produtos</CardTitle>
          <CardDescription>
            {isLoading && !products?.length
              ? "Carregando produtos..."
              : isError && !products?.length
                ? "Não foi possível obter os dados."
                : isFetching
                  ? "Atualizando resultados..."
                  : `${resolvedTotal} produto(s) encontrado(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {resolvedTotal} itens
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
          onEdit={onEdit}
          onDelete={onDelete}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
