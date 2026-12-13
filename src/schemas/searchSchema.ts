
import { z } from 'zod'

export const searchSchema = z.object({
  search: z
    .string()
    .trim()
    .min(2, 'La búsqueda debe contener al menos 2 caracteres.'),

  currency: z.enum(['usd', 'ars', 'eur'], {
    error: 'Selecciona una moneda válida.',
  }),
})

export type SearchData = z.infer<typeof searchSchema>
export type SearchErrors = {
  search?: string
  currency?: string
}