import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nome é obrigatório")
    .min(3, "O nome deve ter pelo menos 3 caracteres"),

  email: z
    .string()
    .trim()
    .min(1, "E-mail é obrigatório")
    .email("Email inválido"),

  password: z
    .string()
    .min(6, "Mínimo 6 caracteres"),
})