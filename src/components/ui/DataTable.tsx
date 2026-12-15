"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  type SortingState,
  type Updater,
  useReactTable,
} from "@tanstack/react-table";
import { type ReactNode, useCallback, useMemo } from "react";

import {
  Alert,
  Button,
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
import { cn } from "@/utils/cn";

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    align?: "left" | "right" | "center";
    hideOnMobile?: boolean;
  }
}

export type DataTableEmptyState = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

export type DataTableErrorState = {
  title: string;
  message?: string;
  onRetry?: () => void;
};

/**
 * Ordenação feita no servidor. As listagens são paginadas na API: ordenar no
 * navegador reorganizaria só a página na tela, dando a impressão de ordenar
 * tudo. Sem esta prop, nenhuma coluna é ordenável.
 */
export type DataTableSorting = {
  state: SortingState;
  onChange: (state: SortingState) => void;
  /** Ids das colunas que a API sabe ordenar (`sortBy`). */
  sortableColumnIds: readonly string[];
};

function getColumnId<TData>(column: ColumnDef<TData, unknown>): string | undefined {
  if (column.id) return column.id;
  return "accessorKey" in column && typeof column.accessorKey === "string"
    ? column.accessorKey
    : undefined;
}

export type DataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData, unknown>[];
  isLoading?: boolean;
  isFetching?: boolean;
  isError?: boolean;
  errorState?: DataTableErrorState;
  emptyState?: DataTableEmptyState;
  skeletonRowCount?: number;
  className?: string;
  getRowId?: (row: TData, index: number) => string;
  sorting?: DataTableSorting;
};

function getAlignClassName(align?: "left" | "right" | "center") {
  switch (align) {
    case "right":
      return "text-right";
    case "center":
      return "text-center";
    default:
      return "text-left";
  }
}

function getColumnClassName(meta?: {
  align?: "left" | "right" | "center";
  hideOnMobile?: boolean;
}) {
  return cn(getAlignClassName(meta?.align), meta?.hideOnMobile && "hidden md:table-cell");
}

function DataTableSkeleton({ columnCount, rowCount }: { columnCount: number; rowCount: number }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          {Array.from({ length: columnCount }).map((_, index) => (
            <TableHead key={index}>
              <Skeleton variant="text" className="h-4 w-20" />
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rowCount }).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {Array.from({ length: columnCount }).map((__, cellIndex) => (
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

export function DataTable<TData>({
  data,
  columns,
  isLoading = false,
  isFetching = false,
  isError = false,
  errorState,
  emptyState,
  skeletonRowCount = 6,
  className,
  getRowId,
  sorting,
}: DataTableProps<TData>) {
  const tableColumns = useMemo(() => {
    if (!sorting) return columns;

    return columns.map((column) => {
      const id = getColumnId(column);
      return id && sorting.sortableColumnIds.includes(id)
        ? column
        : { ...column, enableSorting: false };
    });
  }, [columns, sorting]);

  const handleSortingChange = useCallback(
    (updater: Updater<SortingState>) => {
      if (!sorting) return;
      sorting.onChange(typeof updater === "function" ? updater(sorting.state) : updater);
    },
    [sorting],
  );

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: { sorting: sorting?.state ?? [] },
    onSortingChange: handleSortingChange,
    manualSorting: true,
    enableSorting: Boolean(sorting),
    // Sempre há uma ordem no servidor: o clique alterna asc/desc em vez de "sem ordem".
    enableSortingRemoval: false,
    enableMultiSort: false,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
  });

  const showInitialLoading = isLoading && data.length === 0;
  const columnCount = columns.length;

  if (showInitialLoading) {
    return (
      <div className={cn("flex flex-col gap-4", className)} aria-busy="true" aria-live="polite">
        <DataTableSkeleton columnCount={columnCount} rowCount={skeletonRowCount} />
      </div>
    );
  }

  if (isError && data.length === 0 && errorState) {
    return (
      <div className={cn("flex flex-col gap-4", className)}>
        <Alert variant="error" title={errorState.title}>
          {errorState.message ?? "Não foi possível carregar os dados. Tente novamente."}
        </Alert>
        {errorState.onRetry ? (
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={errorState.onRetry}>
              Tentar novamente
            </Button>
          </div>
        ) : null}
      </div>
    );
  }

  if (data.length === 0 && emptyState) {
    return (
      <EmptyState
        className={cn("py-14", className)}
        icon={emptyState.icon}
        title={emptyState.title}
        description={emptyState.description}
        action={emptyState.action}
      />
    );
  }

  return (
    <div
      className={cn("relative flex flex-col gap-4", className)}
      aria-busy={isFetching || undefined}
      aria-live={isFetching ? "polite" : undefined}
    >
      {isFetching ? (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-background/70 backdrop-blur-[1px]"
          role="status"
          aria-label="Atualizando listagem"
        >
          <Spinner size="md" label="Atualizando listagem" />
        </div>
      ) : null}

      <div className="flex flex-col gap-2">
        <p className="text-xs text-muted-foreground md:hidden" aria-hidden="true">
          Deslize horizontalmente para ver mais colunas
        </p>
        <Table className="min-w-[36rem]">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta;

                  return (
                    <TableHead key={header.id} className={getColumnClassName(meta)}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => {
                  const meta = cell.column.columnDef.meta;

                  return (
                    <TableCell key={cell.id} className={getColumnClassName(meta)}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
