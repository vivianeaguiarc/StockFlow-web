import { z } from "zod";

/** Mínimo alinhado ao contrato usual do backend StockFlow. */
export const LOGIN_MIN_PASSWORD_LENGTH = 6;

export const loginSchema = z.object({
  email: z.string().trim().min(1, "E-mail é obrigatório").email("Informe um e-mail válido"),
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(
      LOGIN_MIN_PASSWORD_LENGTH,
      `A senha deve ter pelo menos ${LOGIN_MIN_PASSWORD_LENGTH} caracteres`,
    ),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
