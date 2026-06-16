export type CategoryStatus = "active" | "inactive";

export type Category = {
  id: string;
  name: string;
  description?: string;
  status: CategoryStatus;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateCategoryDTO = {
  name: string;
  description?: string;
  status?: CategoryStatus;
};

export type UpdateCategoryDTO = Partial<CreateCategoryDTO>;

export type CategoryResponse = Category;

export type CategoryListResponse = {
  data: Category[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
