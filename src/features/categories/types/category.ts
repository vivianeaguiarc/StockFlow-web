export type CategoryStatus = "active" | "inactive";

export type Category = {
  id: string;
  name: string;
  description?: string;
  status: CategoryStatus;
  createdAt?: string;
  updatedAt?: string;
};

/** Toda categoria nasce ativa: o contrato da API não aceita status na criação. */
export type CreateCategoryDTO = {
  name: string;
  description?: string;
};

export type UpdateCategoryDTO = {
  name?: string;
  /** Texto vazio limpa a descrição. */
  description?: string;
  status?: CategoryStatus;
};

export type CategoryResponse = Category;

export type CategoryListResponse = {
  data: Category[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
