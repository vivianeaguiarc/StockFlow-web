import { z } from "zod";

import type { Category, CategoryStatus } from "@/features/categories/types/category";

export const categoryStatusSchema = z.enum(["active", "inactive"] satisfies [
  CategoryStatus,
  ...CategoryStatus[],
]);

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório")
    .max(120, "Nome deve ter no máximo 120 caracteres"),
  description: z.string().trim().max(500, "Descrição deve ter no máximo 500 caracteres"),
  status: categoryStatusSchema,
});

export type CategoryFormValues = z.infer<typeof categorySchema>;

export const categoryFormDefaultValues: CategoryFormValues = {
  name: "",
  description: "",
  status: "active",
};

export function categoryToFormValues(category: Category): CategoryFormValues {
  return {
    name: category.name,
    description: category.description ?? "",
    status: category.status,
  };
}

export function formValuesToCreatePayload(values: CategoryFormValues) {
  return {
    name: values.name,
    description: values.description?.trim() || undefined,
    status: values.status,
  };
}
