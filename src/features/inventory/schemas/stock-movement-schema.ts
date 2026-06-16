import { z } from "zod";

import type { StockMovementType } from "@/features/inventory/types/stock-movement";

export const stockMovementTypeSchema = z.enum(["ENTRY", "EXIT", "ADJUSTMENT"] satisfies [
  StockMovementType,
  ...StockMovementType[],
]);

export const stockMovementSchema = z
  .object({
    productId: z.string().trim().min(1, "Selecione um produto"),
    movementType: stockMovementTypeSchema,
    quantity: z.number({ error: "Informe uma quantidade válida" }),
    reason: z
      .string()
      .trim()
      .min(1, "Informe o motivo da movimentação")
      .max(200, "Motivo deve ter no máximo 200 caracteres"),
    notes: z.string().trim().max(500, "Observações devem ter no máximo 500 caracteres"),
  })
  .superRefine((values, ctx) => {
    if (values.movementType === "ADJUSTMENT") {
      if (!Number.isInteger(values.quantity) || values.quantity < 0) {
        ctx.addIssue({
          code: "custom",
          message: "Informe a nova quantidade em estoque (zero ou mais)",
          path: ["quantity"],
        });
      }
      return;
    }

    if (!Number.isInteger(values.quantity) || values.quantity < 1) {
      ctx.addIssue({
        code: "custom",
        message: "Quantidade deve ser pelo menos 1",
        path: ["quantity"],
      });
    }
  });

export type StockMovementFormValues = z.infer<typeof stockMovementSchema>;

export const stockMovementFormDefaultValues: StockMovementFormValues = {
  productId: "",
  movementType: "ENTRY",
  quantity: 1,
  reason: "",
  notes: "",
};

export function formValuesToCreatePayload(values: StockMovementFormValues) {
  return {
    productId: values.productId,
    movementType: values.movementType,
    quantity: values.quantity,
    reason: values.reason.trim(),
    notes: values.notes?.trim() || undefined,
  };
}

export function getQuantityFieldConfig(movementType: StockMovementType) {
  switch (movementType) {
    case "ENTRY":
      return {
        label: "Quantidade de entrada",
        hint: "Unidades que serão adicionadas ao estoque.",
        placeholder: "Ex.: 10",
        min: 1,
        step: 1,
      };
    case "EXIT":
      return {
        label: "Quantidade de saída",
        hint: "Unidades que serão retiradas do estoque.",
        placeholder: "Ex.: 5",
        min: 1,
        step: 1,
      };
    case "ADJUSTMENT":
      return {
        label: "Nova quantidade em estoque",
        hint: "Quantidade final após o ajuste de inventário.",
        placeholder: "Ex.: 42",
        min: 0,
        step: 1,
      };
    default:
      return {
        label: "Quantidade",
        hint: "",
        placeholder: "0",
        min: 0,
        step: 1,
      };
  }
}

export function getReasonPlaceholder(movementType: StockMovementType): string {
  switch (movementType) {
    case "ENTRY":
      return "Ex.: Compra de fornecedor, devolução de cliente";
    case "EXIT":
      return "Ex.: Venda, perda, consumo interno";
    case "ADJUSTMENT":
      return "Ex.: Inventário físico, correção de divergência";
    default:
      return "Descreva o motivo";
  }
}
