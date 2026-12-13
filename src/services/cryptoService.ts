import { cryptoPriceSchema } from '../schemas/cryptoPriceSchema'
import { criptomonedas } from '../data/cryptos'
import type { Crypto, Currency } from '../data/cryptos'

const API_URL = 'https://api.coingecko.com/api/v3'

export async function getCryptoPrices(
  ids: string[],
  currency: Currency,
  signal?: AbortSignal,
): Promise<Crypto[]> {
  const params = new URLSearchParams({
    ids: ids.join(','),
    vs_currencies: currency,
  })
  const response = await fetch(`${API_URL}/simple/price?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`)
  }
  const data: unknown = await response.json()
  const result = cryptoPriceSchema.safeParse(data)
  if (!result.success) {
    throw new Error('La respuesta de CoinGecko no es válida.')
  }
  // Normalize the external dictionary into the application's card model.
  return criptomonedas.flatMap((crypto) => {
    if (!ids.includes(crypto.id)) return []
    const price = result.data[crypto.id]?.[currency]
    return price === undefined ? [] : [{ ...crypto, price }]
  })
}
