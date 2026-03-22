import { z } from 'zod';

export const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Título é obrigatório")
    .email("Título inválido"),

  content: z
    .string()
    .min(1, "Mínimo 6 caracteres"),
})