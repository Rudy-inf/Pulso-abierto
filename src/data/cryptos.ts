export type Currency = 'usd' | 'ars' | 'eur'

export const criptomonedas = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
]

export type Crypto = (typeof criptomonedas)[number] & { price: number }

export function formatPrice(price: number, currency: Currency) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: currency.toUpperCase(),
    currencyDisplay: 'code',
    maximumFractionDigits: 6,
  }).format(price)
}
