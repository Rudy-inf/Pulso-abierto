import FavoriteButton from '../components/FavoriteButton'
import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { criptomonedas } from '../data/cryptos'
import CryptoPrice from '../components/CryptoPrice'
import type { Currency } from '../data/cryptos'
import { getCryptoPrices } from '../services/cryptoService'
import QueryStatus from '../components/QueryStatus'

type DetailState = { status: 'loading' | 'error' | 'empty' } | { status: 'success'; price: number }

type QuoteProps = {
  crypto: (typeof criptomonedas)[number]
  currency: Currency
}

function DetailQuote({ crypto, currency }: QuoteProps) {
  const [state, setState] = useState<DetailState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        const prices = await getCryptoPrices([crypto.id], currency, controller.signal)
        if (!controller.signal.aborted) {
          const quote = prices[0]
          setState(quote ? { status: 'success', price: quote.price } : { status: 'empty' })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(error)
          setState({ status: 'error' })
        }
      }
    }
    void load()
    return () => controller.abort()
  }, [crypto.id, currency, attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((previous) => previous + 1)
  }

  return (
    <>
      <QueryStatus status={state.status} count={1} onRetry={retry} />
      <article className="tarjeta">
        <h3>{crypto.name}</h3>
        <p>Símbolo: {crypto.symbol}</p>
        <p>Identificador: {crypto.id}</p>
        <FavoriteButton id={crypto.id} name={crypto.name} />
        {state.status === 'success' && (
          <CryptoPrice price={state.price} currency={currency} />
        )}
      </article>
    </>
  )
}

function DetailPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const selected = params.get('moneda')
  const currency: Currency = selected === 'ars' || selected === 'eur' ? selected : 'usd'
  const crypto = criptomonedas.find((item) => item.id === id)
  if (!crypto) {
    return (
      <section>
        <h2>Criptomoneda no encontrada</h2>
        <p>La criptomoneda solicitada no existe.</p>
        <Link to="/">Volver al inicio</Link>
      </section>
    )
  }
  return (
    <section>
      <h2>Detalle de criptomoneda</h2>
      <DetailQuote key={`${crypto.id}:${currency}`} crypto={crypto} currency={currency} />
      <p><Link to="/">Volver al listado</Link></p>
    </section>
  )
}
export default DetailPage
