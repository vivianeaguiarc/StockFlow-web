import { getDemoAuditLogs } from "@/demo/audit";
import { buildDemoCategories, getDemoCategories } from "@/demo/categories";
import { getDemoDashboardMetrics } from "@/demo/dashboard";
import { createDemoId, type DemoCollection, type DemoStore } from "@/demo/demo-store";
import { buildDemoStockMovements, getDemoStockMovements } from "@/demo/inventory";
import { resolveDemoLocale } from "@/demo/locale";
import { buildDemoProducts, getDemoProducts } from "@/demo/products";
import { DEMO_PROFILE } from "@/demo/profile";
import { DEFAULT_DEMO_TENANT_ID } from "@/demo/tenants";
import type { Category } from "@/features/categories/types/category";
import type { StockMovement } from "@/features/inventory/types/stock-movement";
import type { Product } from "@/features/products/types/product";
import type { NormalizedApiError } from "@/services/api";
import type { DataRepositories } from "@/services/repositories/types";

type DemoRepositoryContext = {
  store: DemoStore;
  locale: string;
  tenantId: string | null;
};

/** Mesmo formato de erro da API, para que mensagens e toasts funcionem igual. */
function demoError(statusCode: number, message: string): NormalizedApiError {
  return { statusCode, message, isNotFound: statusCode === 404 };
}

function sameText(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

/**
 * Repositórios do modo demo. Leem os dados fixos com as alterações da sessão
 * aplicadas e gravam alterações em `store`, reproduzindo as regras do backend
 * que o usuário veria na API real:
 * - SKU de produto e nome de categoria únicos por empresa (409);
 * - saída maior que o estoque é recusada (409);
 * - item inexistente responde 404.
 */
export function createDemoRepositories({
  store,
  locale: rawLocale,
  tenantId: activeTenantId,
}: DemoRepositoryContext): DataRepositories {
  const locale = resolveDemoLocale(rawLocale);
  const tenantId = activeTenantId ?? undefined;
  const ownerTenantId = activeTenantId ?? DEFAULT_DEMO_TENANT_ID;

  const currentProducts = () => buildDemoProducts(locale, tenantId, store);
  const currentCategories = () => buildDemoCategories(locale, tenantId, store);

  function findProduct(id: string): Product {
    const product = currentProducts().find((item) => item.id === id);
    if (!product) throw demoError(404, "Produto não encontrado.");
    return product;
  }

  function findCategory(id: string): Category {
    const category = currentCategories().find((item) => item.id === id);
    if (!category) throw demoError(404, "Categoria não encontrada.");
    return category;
  }

  function assertUniqueSku(sku: string, exceptId?: string) {
    const duplicate = currentProducts().some(
      (product) => product.id !== exceptId && sameText(product.sku, sku),
    );
    if (duplicate) throw demoError(409, "Já existe um produto com este SKU.");
  }

  function assertUniqueCategoryName(name: string, exceptId?: string) {
    const duplicate = currentCategories().some(
      (category) => category.id !== exceptId && sameText(category.name, name),
    );
    if (duplicate) throw demoError(409, "Já existe uma categoria com este nome.");
  }

  function patch<T extends { id: string }>(
    collection: DemoCollection<T>,
    id: string,
    changes: Partial<T>,
  ) {
    const current = collection.patches.get(id) ?? {};
    collection.patches.set(id, { ...current, ...changes });
  }

  return {
    source: "demo",

    products: {
      async findAll(filters) {
        return getDemoProducts(filters, locale, tenantId, store);
      },

      async create(payload) {
        assertUniqueSku(payload.sku);
        const now = new Date().toISOString();

        store.products.created.unshift({
          id: createDemoId("prod"),
          tenantId: ownerTenantId,
          name: payload.name,
          sku: payload.sku,
          description: payload.description,
          categoryId: payload.categoryId,
          quantity: payload.quantity,
          minQuantity: payload.minQuantity,
          price: payload.price,
          status: payload.status,
          createdAt: now,
          updatedAt: now,
        });

        return currentProducts()[0] as Product;
      },

      async update(id, payload) {
        findProduct(id);
        if (payload.sku !== undefined) assertUniqueSku(payload.sku, id);

        patch<Product>(store.products, id, {
          ...(payload.name !== undefined ? { name: payload.name } : {}),
          ...(payload.sku !== undefined ? { sku: payload.sku } : {}),
          ...(payload.description !== undefined
            ? { description: payload.description || undefined }
            : {}),
          ...(payload.categoryId !== undefined ? { categoryId: payload.categoryId } : {}),
          ...(payload.minQuantity !== undefined ? { minQuantity: payload.minQuantity } : {}),
          ...(payload.price !== undefined ? { price: payload.price } : {}),
          ...(payload.status !== undefined ? { status: payload.status } : {}),
          updatedAt: new Date().toISOString(),
        });

        return findProduct(id);
      },

      async delete(id) {
        findProduct(id);
        store.products.deleted.add(id);
      },
    },

    categories: {
      async findAll(filters) {
        return getDemoCategories(filters, locale, tenantId, store);
      },

      async create(payload) {
        assertUniqueCategoryName(payload.name);
        const now = new Date().toISOString();

        store.categories.created.unshift({
          id: createDemoId("cat"),
          tenantId: ownerTenantId,
          name: payload.name,
          description: payload.description,
          status: "active",
          createdAt: now,
          updatedAt: now,
        });

        return currentCategories()[0] as Category;
      },

      async update(id, payload) {
        findCategory(id);
        if (payload.name !== undefined) assertUniqueCategoryName(payload.name, id);

        patch<Category>(store.categories, id, {
          ...(payload.name !== undefined ? { name: payload.name } : {}),
          ...(payload.description !== undefined
            ? { description: payload.description || undefined }
            : {}),
          ...(payload.status !== undefined ? { status: payload.status } : {}),
          updatedAt: new Date().toISOString(),
        });

        return findCategory(id);
      },

      async delete(id) {
        findCategory(id);
        store.categories.deleted.add(id);
      },
    },

    stockMovements: {
      async findAll(filters) {
        return getDemoStockMovements(filters, locale, tenantId, store);
      },

      async create(payload) {
        const product = findProduct(payload.productId);
        const previousQuantity = product.quantity;

        const newQuantity =
          payload.movementType === "ENTRY"
            ? previousQuantity + payload.quantity
            : payload.movementType === "EXIT"
              ? previousQuantity - payload.quantity
              : payload.quantity;

        if (newQuantity < 0) {
          throw demoError(409, "Estoque insuficiente para concluir a movimentação.");
        }

        patch<Product>(store.products, product.id, {
          quantity: newQuantity,
          updatedAt: new Date().toISOString(),
        });

        const movement: StockMovement = {
          id: createDemoId("mov"),
          productId: product.id,
          movementType: payload.movementType,
          quantity: payload.quantity,
          reason: payload.reason,
          previousQuantity,
          newQuantity,
          createdAt: new Date().toISOString(),
          createdBy: DEMO_PROFILE.name,
        };
        store.movements.created.unshift({ ...movement, tenantId: ownerTenantId });

        return buildDemoStockMovements(locale, tenantId, store)[0] ?? movement;
      },
    },

    audit: {
      async findAll(filters) {
        return getDemoAuditLogs(filters, locale, tenantId);
      },
    },

    dashboard: {
      async getMetrics() {
        return getDemoDashboardMetrics(locale, tenantId, store);
      },
    },
  };
}
