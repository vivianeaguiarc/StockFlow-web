"use client";

import { useMemo } from "react";

import type { DataTableSorting } from "@/components/ui";
import {
  fromSortingState,
  type ListSort,
  type ListSortConfig,
  type SortOrder,
  toSortingState,
} from "@/utils/list-sort";

/**
 * Liga a ordenação guardada nos filtros da URL ao `DataTable`: o cabeçalho
 * mostra a ordem atual e o clique pede a nova ordem ao servidor.
 */
export function useServerSorting<Field extends string>(
  current: { sortBy?: Field; sortOrder?: SortOrder },
  config: ListSortConfig<Field>,
  onSortChange: (sort: ListSort<Field>) => void,
): DataTableSorting {
  const sortBy = current.sortBy ?? config.defaultSort.sortBy;
  const sortOrder = current.sortOrder ?? config.defaultSort.sortOrder;

  return useMemo(
    () => ({
      state: toSortingState({ sortBy, sortOrder }),
      onChange: (state) => onSortChange(fromSortingState(state, config)),
      sortableColumnIds: config.fields,
    }),
    [config, onSortChange, sortBy, sortOrder],
  );
}
