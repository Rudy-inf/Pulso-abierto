import FavoriteButton from './FavoriteButton'
import { Link } from 'react-router'
import CryptoPrice from './CryptoPrice'
import type { Currency } from '../data/cryptos'

type CryptoCardProps = {
  id: string
  name: string
  symbol: string
  price: number
  currency: Currency
}

function CryptoCard({ id, name, symbol, price, currency }: CryptoCardProps) {
  return (
    <article className="tarjeta">
      <h3>{name}</h3>
      <p>Símbolo: {symbol}</p>
      <CryptoPrice price={price} currency={currency} />
      <div className="acciones-tarjeta">
        <FavoriteButton id={id} name={name} />
        <Link to={`/criptomonedas/${id}?moneda=${currency}`} className="enlace-detalle" aria-label={`Ver detalle de ${name}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}
export default CryptoCard
