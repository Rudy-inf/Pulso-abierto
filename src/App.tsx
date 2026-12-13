import { useFavoritesStore } from './stores/favoritesStore'
import { Routes, Route, NavLink } from 'react-router'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const favoriteCount = useFavoritesStore((state) => state.favorites.length)
  return (
    <>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Consulta de criptomonedas</p>
        <p>Favoritos seleccionados: {favoriteCount}</p>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Inicio</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/criptomonedas/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer><p>Datos de mercado proporcionados por <a href="https://www.coingecko.com/">CoinGecko</a>.</p></footer>
    </>
  )
}
export default App
