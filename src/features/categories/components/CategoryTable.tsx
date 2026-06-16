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
import { getCategoryColumns } from "@/features/categories/components/category-columns";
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
}: CategoryTableProps) {
  const columns = useMemo(() => getCategoryColumns({ onEdit, onDelete }), [onEdit, onDelete]);

  return (
    <DataTable
      className={className}
      data={categories}
      columns={columns}
      isLoading={isLoading}
      isFetching={isFetching}
      isError={isError}
      getRowId={(row) => row.id}
      errorState={{
        title: "Erro ao carregar categorias",
        message: error?.message,
        onRetry,
      }}
      emptyState={{
        icon: <CategoryEmptyIcon />,
        title: hasActiveFilters ? "Nenhuma categoria encontrada" : "Nenhuma categoria cadastrada",
        description: hasActiveFilters
          ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste a busca ou limpe os filtros."
          : "Cadastre categorias para organizar o catálogo de produtos do StockFlow.",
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
}: CategoryTableProps & { total?: number; footer?: ReactNode }) {
  const resolvedTotal = total ?? categories?.length ?? 0;

  return (
    <Card elevated>
      <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex flex-col gap-1.5">
          <CardTitle>Listagem de categorias</CardTitle>
          <CardDescription>
            {isLoading && !categories?.length
              ? "Carregando categorias..."
              : isError && !categories?.length
                ? "Não foi possível obter os dados."
                : isFetching
                  ? "Atualizando resultados..."
                  : `${resolvedTotal} categoria(s) encontrada(s)`}
          </CardDescription>
        </div>
        {!isLoading && !isError ? (
          <Badge variant="outline" size="md">
            {resolvedTotal} itens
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
          onEdit={onEdit}
          onDelete={onDelete}
        />
        {footer}
      </CardContent>
    </Card>
  );
}
