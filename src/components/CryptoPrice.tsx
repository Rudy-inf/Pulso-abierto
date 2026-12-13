
import { formatPrice } from '../data/cryptos'
import type { Currency } from '../data/cryptos'

type CryptoPriceProps = {
  price: number
  currency: Currency
}

function CryptoPrice({ price, currency }: CryptoPriceProps) {
  return <p>Precio: {formatPrice(price, currency)}</p>
}

export default CryptoPrice
