export type ProductStatus = "active" | "inactive" | "out_of_stock" | "low_stock";

export type Product = {
  id: string;
  name: string;
  sku: string;
  description?: string;
  category: string;
  quantity: number;
  minQuantity?: number;
  price?: number;
  status: ProductStatus;
  categoryId?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateProductDTO = {
  name: string;
  sku: string;
  description?: string;
  categoryId: string;
  quantity: number;
  minQuantity: number;
  price: number;
  status?: ProductStatus;
};

export type UpdateProductDTO = Partial<CreateProductDTO>;

export type ProductResponse = Product;

export type ProductListResponse = {
  data: Product[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
