import { z } from 'zod'

export const cryptoPriceSchema = z.record(
  z.string(),
  z.record(z.string(), z.number().nonnegative()),
)

export type CryptoPriceResponse = z.infer<typeof cryptoPriceSchema>
