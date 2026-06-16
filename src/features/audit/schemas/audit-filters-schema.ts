import { z } from "zod";

const auditActionSchema = z.enum([
  "CREATE",
  "UPDATE",
  "DELETE",
  "LOGIN",
  "LOGOUT",
  "READ",
  "EXPORT",
  "OTHER",
]);

const auditEntitySchema = z.enum([
  "PRODUCT",
  "CATEGORY",
  "INVENTORY_MOVEMENT",
  "USER",
  "AUTH",
  "COMPANY",
  "OTHER",
]);

const dateParamSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use o formato AAAA-MM-DD.")
  .optional();

export const auditFiltersSchema = z
  .object({
    page: z.number().int().positive().default(1),
    limit: z.number().int().positive().max(100).default(10),
    action: auditActionSchema.optional(),
    entity: auditEntitySchema.optional(),
    user: z.string().trim().max(120).optional(),
    startDate: dateParamSchema,
    endDate: dateParamSchema,
  })
  .refine(
    (value) => {
      if (!value.startDate || !value.endDate) return true;

      return value.startDate <= value.endDate;
    },
    {
      message: "A data inicial deve ser anterior ou igual à data final.",
      path: ["endDate"],
    },
  );

export type AuditFiltersSchemaValues = z.infer<typeof auditFiltersSchema>;
