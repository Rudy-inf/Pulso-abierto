
import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <section className="pagina-no-encontrada">
      <h2>404 — Página no encontrada</h2>

      <p>La dirección que intentas visitar no existe.</p>

      <p>
        Puedes regresar al inicio para continuar
        consultando criptomonedas.
      </p>

      <Link to="/">Volver al inicio</Link>
    </section>
  )
}

export default NotFoundPage
