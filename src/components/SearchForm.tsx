
import type { SearchErrors } from '../schemas/searchSchema'

type SearchFormProps = {
  search: string
  onSearchChange: (value: string) => void
  currency: string
  onCurrencyChange: (value: string) => void
  onSearch: () => void
  errors: SearchErrors
}

function SearchForm({
  search,
  onSearchChange,
  currency,
  onCurrencyChange,
  onSearch,
  errors,
}: SearchFormProps) {
  return (
    <form
      className="formulario-consulta"
      role="search"
      aria-label="Consulta de criptomonedas"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch()
      }}
    >
      <div className="campo-formulario">
        <label htmlFor="busqueda">
          Buscar criptomoneda
        </label>

        <input
          id="busqueda"
          name="busqueda"
          type="search"
          placeholder="Ej.: Bitcoin"
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          aria-invalid={Boolean(errors.search)}
          aria-describedby={
            errors.search ? 'error-busqueda' : undefined
          }
        />

        {errors.search && (
          <p id="error-busqueda" role="alert">
            {errors.search}
          </p>
        )}
      </div>

      <div className="campo-formulario">
        <label htmlFor="moneda">
          Moneda de cotización
        </label>

        <select
          id="moneda"
          name="moneda"
          value={currency}
          onChange={(event) =>
            onCurrencyChange(event.target.value)
          }
          aria-invalid={Boolean(errors.currency)}
          aria-describedby={
            errors.currency ? 'error-moneda' : undefined
          }
        >
          <option value="usd">Dólar estadounidense (USD)</option>
          <option value="ars">Peso argentino (ARS)</option>
          <option value="eur">Euro (EUR)</option>
        </select>

        {errors.currency && (
          <p id="error-moneda" role="alert">
            {errors.currency}
          </p>
        )}
      </div>

      <button type="submit">
        Consultar
      </button>
    </form>
  )
}

export default SearchForm
