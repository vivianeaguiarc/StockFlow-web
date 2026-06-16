import type { ReactNode } from "react";

import {
  Alert,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
  Skeleton,
  Spinner,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";
import type { Category, CategoryStatus } from "@/features/categories/types/category";
import type { NormalizedApiError } from "@/services/api";
import { cn } from "@/utils/cn";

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

const statusConfig: Record<CategoryStatus, { label: string; variant: "success" | "secondary" }> = {
  active: { label: "Ativa", variant: "success" },
  inactive: { label: "Inativa", variant: "secondary" },
};

const TABLE_COLUMNS = 4;
const SKELETON_ROWS = 6;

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

function CategoryTableSkeleton() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>Descrição</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Ações</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
          <TableRow key={index}>
            {Array.from({ length: TABLE_COLUMNS }).map((__, cellIndex) => (
              <TableCell key={cellIndex}>
                <Skeleton variant="text" />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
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
  const showInitialLoading = isLoading && categories.length === 0;

  if (showInitialLoading) {
    return (
      <div className={cn("flex flex-col gap-4", className)} aria-busy="true" aria-live="polite">
        <CategoryTableSkeleton />
      </div>
    );
  }

  if (isError && categories.length === 0) {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        <Alert variant="error" title="Erro ao carregar categorias">
          {error?.message ?? "Não foi possível carregar a listagem de categorias. Tente novamente."}
        </Alert>
        {onRetry ? (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={onRetry}>
              Tentar novamente
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <EmptyState
        className={cn("py-14", className)}
        icon={<CategoryEmptyIcon />}
        title={hasActiveFilters ? "Nenhuma categoria encontrada" : "Nenhuma categoria cadastrada"}
        description={
          hasActiveFilters
            ? "Nenhum resultado corresponde aos filtros aplicados. Ajuste a busca ou limpe os filtros."
            : "Cadastre categorias para organizar o catálogo de produtos do StockFlow."
        }
        action={
          hasActiveFilters && onResetFilters ? (
            <Button type="button" variant="outline" size="sm" onClick={onResetFilters}>
              Limpar filtros
            </Button>
          ) : undefined
        }
      />
    );
  }

  return (
    <div
      className={cn("relative flex flex-col gap-4", className)}
      aria-busy={isFetching || undefined}
    >
      {isFetching ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/60 backdrop-blur-[1px]">
          <Spinner size="md" label="Atualizando listagem" />
        </div>
      ) : null}

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>Descrição</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category) => {
            const status = statusConfig[category.status];

            return (
              <TableRow key={category.id}>
                <TableCell>
                  <span className="font-medium text-foreground">{category.name}</span>
                </TableCell>
                <TableCell className="max-w-xs truncate text-muted-foreground">
                  {category.description?.trim() || "—"}
                </TableCell>
                <TableCell>
                  <Badge variant={status.variant} dot>
                    {status.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-1">
                    {onEdit ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onEdit(category)}
                        aria-label={`Editar ${category.name}`}
                      >
                        Editar
                      </Button>
                    ) : null}
                    {onDelete ? (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => onDelete(category)}
                        aria-label={`Excluir ${category.name}`}
                      >
                        Excluir
                      </Button>
                    ) : null}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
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
