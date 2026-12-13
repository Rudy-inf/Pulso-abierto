export type QueryStatusValue = 'idle' | 'loading' | 'success' | 'empty' | 'error'

type QueryStatusProps = {
  status: QueryStatusValue
  count?: number
  onRetry?: () => void
}

function QueryStatus({ status, count = 0, onRetry }: QueryStatusProps) {
  return (
    <div id="estado" aria-live="polite" aria-atomic="true">
      {status === 'idle' && <p>Escribe una criptomoneda o «todas» y presiona Consultar.</p>}
      {status === 'loading' && <p>Consultando criptomonedas...</p>}
      {status === 'success' && <p>Resultados encontrados: {count}</p>}
      {status === 'empty' && <p>No se encontraron criptomonedas.</p>}
      {status === 'error' && (
        <>
          <p>No se pudo realizar la consulta. Revisa tu conexión o vuelve a intentarlo.</p>
          {onRetry && <button type="button" onClick={onRetry}>Reintentar</button>}
        </>
      )}
    </div>
  )
}
export default QueryStatus
