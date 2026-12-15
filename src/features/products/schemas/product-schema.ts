import { z } from "zod";

import type {
  CreateProductDTO,
  Product,
  ProductEditableStatus,
  UpdateProductDTO,
} from "@/features/products/types/product";

/** Maior preço aceito pelo backend (`products.price` é DECIMAL(10,2)). */
export const PRODUCT_MAX_PRICE = 99_999_999.99;

/** Só o que o backend persiste: estoque baixo/sem estoque são derivados da quantidade. */
export const productStatusSchema = z.enum(["active", "inactive"] satisfies [
  ProductEditableStatus,
  ...ProductEditableStatus[],
]);

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório")
    .max(200, "Nome deve ter no máximo 200 caracteres"),
  sku: z
    .string()
    .trim()
    .min(1, "SKU é obrigatório")
    .max(80, "SKU deve ter no máximo 80 caracteres"),
  description: z.string().trim().max(1000, "Descrição deve ter no máximo 1000 caracteres"),
  categoryId: z.string().trim().min(1, "Selecione uma categoria"),
  quantity: z
    .number({ error: "Informe uma quantidade válida" })
    .int("Quantidade deve ser um número inteiro")
    .min(0, "Quantidade não pode ser negativa"),
  minQuantity: z
    .number({ error: "Informe um estoque mínimo válido" })
    .int("Estoque mínimo deve ser um número inteiro")
    .min(0, "Estoque mínimo não pode ser negativo"),
  price: z
    .number({ error: "Informe um preço válido" })
    .positive("Preço deve ser maior que zero")
    .max(PRODUCT_MAX_PRICE, "Preço acima do limite permitido"),
  status: productStatusSchema,
});

export type ProductFormValues = z.infer<typeof productSchema>;

export const productFormDefaultValues: ProductFormValues = {
  name: "",
  sku: "",
  description: "",
  categoryId: "",
  quantity: 0,
  minQuantity: 0,
  price: 0,
  status: "active",
};

export function productToFormValues(product: Product): ProductFormValues {
  return {
    name: product.name,
    sku: product.sku,
    description: product.description ?? "",
    categoryId: product.categoryId ?? "",
    quantity: product.quantity,
    minQuantity: product.minQuantity ?? 0,
    price: product.price ?? 0,
    // Estoque baixo/sem estoque continuam ativos no backend.
    status: product.status === "inactive" ? "inactive" : "active",
  };
}

export function formValuesToCreatePayload(values: ProductFormValues): CreateProductDTO {
  return {
    name: values.name,
    sku: values.sku,
    description: values.description?.trim() || undefined,
    categoryId: values.categoryId,
    quantity: values.quantity,
    minQuantity: values.minQuantity,
    price: values.price,
    status: values.status,
  };
}

/**
 * Edição: sem `quantity` (o estoque só muda por movimentação) e com descrição
 * vazia enviada como "" para que o backend a limpe.
 */
export function formValuesToUpdatePayload(values: ProductFormValues): UpdateProductDTO {
  return {
    name: values.name,
    sku: values.sku,
    description: values.description?.trim() ?? "",
    categoryId: values.categoryId,
    minQuantity: values.minQuantity,
    price: values.price,
    status: values.status,
  };
}
