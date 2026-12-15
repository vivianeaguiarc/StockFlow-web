import type { Category } from "@/features/categories/types/category";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import type { Product } from "@/features/products/types/product";

/**
 * Alterações feitas durante uma sessão demo (criar, editar, excluir,
 * movimentar). Ficam por cima dos dados fixos de `src/demo/*`, que continuam
 * traduzidos pelo idioma atual.
 *
 * Não há estado global: cada sessão demo recebe uma instância nova, criada e
 * descartada pelo `DataRepositoriesProvider`. Recarregar a página volta aos
 * dados iniciais, como uma demonstração deve fazer.
 */
export type DemoCollection<T extends { id: string }> = {
  /** Itens criados na sessão, do mais novo para o mais antigo. */
  created: Array<T & { tenantId: string }>;
  /** Campos alterados de itens existentes (fixos ou criados). */
  patches: Map<string, Partial<T>>;
  deleted: Set<string>;
};

export type DemoStore = {
  products: DemoCollection<Product>;
  categories: DemoCollection<Category>;
  /** Movimentações só são criadas: o backend não edita nem exclui histórico. */
  movements: DemoCollection<StockMovement>;
};

function createCollection<T extends { id: string }>(): DemoCollection<T> {
  return { created: [], patches: new Map(), deleted: new Set() };
}

export function createDemoStore(): DemoStore {
  return {
    products: createCollection(),
    categories: createCollection(),
    movements: createCollection(),
  };
}

/**
 * Aplica as alterações da sessão sobre os itens fixos. `finalize` recebe os
 * itens que mudaram, para recalcular campos derivados (status, nome da
 * categoria...).
 */
export function applyDemoCollection<T extends { id: string }>(
  seeded: T[],
  collection: DemoCollection<T> | undefined,
  tenantId: string | undefined,
  finalize: (item: T) => T = (item) => item,
): T[] {
  if (!collection) return seeded;

  const created = collection.created
    .filter((item) => !tenantId || item.tenantId === tenantId)
    .map((item) => {
      const copy: Partial<T & { tenantId: string }> = { ...item };
      delete copy.tenantId;
      return copy as unknown as T;
    });

  return [...created, ...seeded]
    .filter((item) => !collection.deleted.has(item.id))
    .map((item) => {
      const patch = collection.patches.get(item.id);
      const isCreated = created.some((createdItem) => createdItem.id === item.id);
      if (!patch && !isCreated) return item;

      return finalize({ ...item, ...patch });
    });
}

let sequence = 0;

/** Identificador local; não precisa ser globalmente único, só dentro da sessão. */
export function createDemoId(prefix: string): string {
  sequence += 1;
  return `${prefix}-demo-${Date.now().toString(36)}-${sequence}`;
}
