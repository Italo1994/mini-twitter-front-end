import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "E-mail é obrigatório")
    .email("Email inválido"),

  password: z
    .string()
    .min(6, "Mínimo 6 caracteres"),
})