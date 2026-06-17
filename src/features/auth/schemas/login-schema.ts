import { z } from "zod";

/** Mínimo alinhado ao contrato usual do backend StockFlow. */
export const LOGIN_MIN_PASSWORD_LENGTH = 6;

export function createLoginSchema(messages: {
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordMinLength: string;
}) {
  return z.object({
    email: z.string().trim().min(1, messages.emailRequired).email(messages.emailInvalid),
    password: z
      .string()
      .min(1, messages.passwordRequired)
      .min(LOGIN_MIN_PASSWORD_LENGTH, messages.passwordMinLength),
  });
}

export const loginSchema = createLoginSchema({
  emailRequired: "E-mail é obrigatório",
  emailInvalid: "Informe um e-mail válido",
  passwordRequired: "Senha é obrigatória",
  passwordMinLength: `A senha deve ter pelo menos ${LOGIN_MIN_PASSWORD_LENGTH} caracteres`,
});

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;
