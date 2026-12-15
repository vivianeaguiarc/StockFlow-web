import type { AuditLogResponse } from "@/features/audit/types/audit";
import type { AuditFilters } from "@/features/audit/types/audit-filters";
import type {
  CategoryListResponse,
  CategoryResponse,
  CreateCategoryDTO,
  UpdateCategoryDTO,
} from "@/features/categories/types/category";
import type { CategoryFilters } from "@/features/categories/types/category-filters";
import type { DashboardResponse } from "@/features/dashboard/types/dashboard";
import type {
  CreateStockMovementDTO,
  StockMovementListResponse,
  StockMovementResponse,
} from "@/features/inventory/types/stock-movement";
import type { StockMovementFilters } from "@/features/inventory/types/stock-movement-filters";
import type {
  CreateProductDTO,
  ProductListResponse,
  ProductResponse,
  UpdateProductDTO,
} from "@/features/products/types/product";
import type { ProductFilters } from "@/features/products/types/product-filters";

/**
 * Operações de dados que as telas usam, independentes da origem. Há duas
 * implementações: a API real (`api-repositories.ts`) e o modo demo
 * (`src/demo/demo-repositories.ts`). Os hooks só conhecem esta interface.
 *
 * Erros seguem `NormalizedApiError` nas duas, para que as mensagens e os
 * toasts funcionem igual.
 */
export type ProductRepository = {
  findAll(filters?: ProductFilters): Promise<ProductListResponse>;
  create(payload: CreateProductDTO): Promise<ProductResponse>;
  update(id: string, payload: UpdateProductDTO): Promise<ProductResponse>;
  delete(id: string): Promise<void>;
};

export type CategoryRepository = {
  findAll(filters?: CategoryFilters): Promise<CategoryListResponse>;
  create(payload: CreateCategoryDTO): Promise<CategoryResponse>;
  update(id: string, payload: UpdateCategoryDTO): Promise<CategoryResponse>;
  delete(id: string): Promise<void>;
};

export type StockMovementRepository = {
  findAll(filters?: StockMovementFilters): Promise<StockMovementListResponse>;
  create(payload: CreateStockMovementDTO): Promise<StockMovementResponse>;
};

export type AuditRepository = {
  findAll(filters?: AuditFilters): Promise<AuditLogResponse>;
};

export type DashboardRepository = {
  getMetrics(): Promise<DashboardResponse>;
};

export type DataRepositories = {
  /** Origem dos dados. O cache não mistura as duas: o logout limpa o QueryClient. */
  source: "api" | "demo";
  products: ProductRepository;
  categories: CategoryRepository;
  stockMovements: StockMovementRepository;
  audit: AuditRepository;
  dashboard: DashboardRepository;
};
