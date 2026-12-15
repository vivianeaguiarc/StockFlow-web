import { auditService } from "@/features/audit/services/audit-service";
import { categoryService } from "@/features/categories/services/category-service";
import { dashboardService } from "@/features/dashboard/services/dashboard-service";
import { stockMovementService } from "@/features/inventory/services/stock-movement-service";
import { productService } from "@/features/products/services/product-service";

import type { DataRepositories } from "./types";

/**
 * Implementação real: delega aos serviços, que são a fronteira com o contrato
 * da API. As funções são chamadas por referência ao serviço (e não copiadas)
 * para que os testes que fazem `vi.mock` dos serviços continuem valendo.
 */
export const apiRepositories: DataRepositories = {
  source: "api",
  products: {
    findAll: (filters) => productService.findAll(filters),
    create: (payload) => productService.create(payload),
    update: (id, payload) => productService.update(id, payload),
    delete: (id) => productService.delete(id),
  },
  categories: {
    findAll: (filters) => categoryService.findAll(filters),
    create: (payload) => categoryService.create(payload),
    update: (id, payload) => categoryService.update(id, payload),
    delete: (id) => categoryService.delete(id),
  },
  stockMovements: {
    findAll: (filters) => stockMovementService.findAll(filters),
    create: (payload) => stockMovementService.create(payload),
  },
  audit: {
    findAll: (filters) => auditService.findAll(filters),
  },
  dashboard: {
    getMetrics: () => dashboardService.getMetrics(),
  },
};
