/**
 * Status exibido na interface. O backend só guarda `active` (boolean): os
 * estados de estoque são derivados de `quantity` e `minimumStock` na leitura
 * (ver `deriveProductStatus`).
 */
export type ProductStatus = "active" | "inactive" | "out_of_stock" | "low_stock";

/** Status que o usuário pode escolher no formulário: os únicos que o backend persiste. */
export type ProductEditableStatus = Extract<ProductStatus, "active" | "inactive">;

export type Product = {
  id: string;
  name: string;
  sku: string;
  description?: string;
  /**
   * Nome da categoria. O contrato devolve só `categoryId`; o nome é preenchido
   * pela tela a partir da lista de categorias (ver `withCategoryNames`).
   */
  category?: string;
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
  status: ProductEditableStatus;
};

/**
 * A edição não inclui `quantity`: o backend recusa o campo (422) e o estoque
 * só muda por movimentação.
 */
export type UpdateProductDTO = Partial<Omit<CreateProductDTO, "quantity">>;

export type ProductResponse = Product;

export type ProductListResponse = {
  data: Product[];
  total?: number;
  page?: number;
  limit?: number;
  totalPages?: number;
};
