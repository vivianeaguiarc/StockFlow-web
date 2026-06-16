export type ProductStatus = "active" | "inactive" | "out_of_stock" | "low_stock";

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  status: ProductStatus;
  categoryId?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateProductDTO = {
  name: string;
  sku: string;
  categoryId: string;
  quantity: number;
  status?: ProductStatus;
};

export type UpdateProductDTO = Partial<CreateProductDTO>;

export type ProductResponse = Product;

export type ProductListResponse = {
  data: Product[];
  total?: number;
};
