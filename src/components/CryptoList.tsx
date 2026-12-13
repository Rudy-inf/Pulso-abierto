import CryptoCard from './CryptoCard'
import type { Crypto, Currency } from '../data/cryptos'

type CryptoListProps = {
  criptomonedas: Crypto[]
  currency: Currency
}

function CryptoList({ criptomonedas, currency }: CryptoListProps) {
  return (
    <div id="resultados">
      {criptomonedas.map((crypto) => (
        <CryptoCard key={crypto.id} {...crypto} currency={currency} />
      ))}
    </div>
  )
}
export default CryptoList
