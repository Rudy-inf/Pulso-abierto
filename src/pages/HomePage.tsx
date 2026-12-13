import { useFavoritesStore } from '../stores/favoritesStore'
import { useEffect, useRef, useState } from 'react'
import CryptoList from '../components/CryptoList'
import SearchForm from '../components/SearchForm'
import QueryStatus from '../components/QueryStatus'
import type { QueryStatusValue } from '../components/QueryStatus'
import { searchSchema } from '../schemas/searchSchema'
import type { SearchData, SearchErrors } from '../schemas/searchSchema'
import { criptomonedas } from '../data/cryptos'
import type { Crypto } from '../data/cryptos'
import { getCryptoPrices } from '../services/cryptoService'

function HomePage() {
  const favorites = useFavoritesStore((state) => state.favorites)
  const [search, setSearch] = useState('todas')
  const [currency, setCurrency] = useState('usd')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [errors, setErrors] = useState<SearchErrors>({})
  const [status, setStatus] = useState<QueryStatusValue>('idle')
  const [rows, setRows] = useState<Crypto[]>([])
  const [lastQuery, setLastQuery] = useState<SearchData | null>(null)
  const controllerRef = useRef<AbortController | null>(null)

  useEffect(() => () => controllerRef.current?.abort(), [])

  async function runQuery(query: SearchData) {
    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller
    setLastQuery(query)
    setRows([])
    const term = query.search.toLowerCase()
    const matches = criptomonedas.filter((crypto) =>
      term === 'todas' || crypto.name.toLowerCase().includes(term) || crypto.symbol.toLowerCase().includes(term),
    )
    if (matches.length === 0) {
      setStatus('empty')
      return
    }
    setStatus('loading')
    try {
      const results = await getCryptoPrices(matches.map((crypto) => crypto.id), query.currency, controller.signal)
      if (controller.signal.aborted) return
      setRows(results)
      setStatus(results.length === 0 ? 'empty' : 'success')
    } catch (error) {
      if (controller.signal.aborted) return
      console.error(error)
      setStatus('error')
    }
  }

  function handleSearch() {
    const result = searchSchema.safeParse({ search, currency })
    if (!result.success) {
      const newErrors: SearchErrors = {}
      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (field === 'search' || field === 'currency') newErrors[field] = issue.message
      }
      setErrors(newErrors)
      return
    }
    setErrors({})
    void runQuery(result.data)
  }

  const results = rows.filter((crypto) => !onlyFavorites || favorites.includes(crypto.id))
  const visibleStatus = status === 'success' && results.length === 0 ? 'empty' : status

  function retry() {
    if (!lastQuery) return
    setSearch(lastQuery.search)
    setCurrency(lastQuery.currency)
    setErrors({})
    void runQuery(lastQuery)
  }

  return (
    <section>
      <h2>Mercado de criptomonedas</h2>
      <p>Consulta cotizaciones de CoinGecko. Escribe «todas» para consultar las tres criptomonedas.</p>
      <SearchForm search={search} onSearchChange={setSearch} currency={currency} onCurrencyChange={setCurrency} onSearch={handleSearch} errors={errors} />
      <label htmlFor="solo-favoritos">
        <input id="solo-favoritos" type="checkbox" checked={onlyFavorites} onChange={(event) => setOnlyFavorites(event.target.checked)} />
        Mostrar solo favoritos
      </label>
      <QueryStatus status={visibleStatus} count={results.length} onRetry={retry} />
      {status === 'success' && results.length > 0 && lastQuery && (
        <CryptoList criptomonedas={results} currency={lastQuery.currency} />
      )}
    </section>
  )
}
export default HomePage
