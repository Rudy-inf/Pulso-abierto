import '@testing-library/jest-dom/vitest'
import { act, cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { useFavoritesStore } from '../stores/favoritesStore'

const quote = () => ({ ok: true, json: async () => ({ bitcoin: { usd: 500 }, ethereum: { usd: 20 }, solana: { usd: 3 } }) })

function mount() {
  return render(<MemoryRouter><App /></MemoryRouter>)
}

beforeEach(() => {
  localStorage.clear()
  useFavoritesStore.setState({ favorites: [] })
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  localStorage.clear()
})

describe('Pulso Abierto', () => {
  it('marca y desmarca un favorito desde listado y detalle', async () => {
    vi.stubGlobal('fetch', vi.fn().mockImplementation(async () => quote()))
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    const favorite = await screen.findByRole('button', { name: /favorito: Bitcoin/i })
    await user.click(favorite)
    expect(favorite).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('Favoritos seleccionados: 1')).toBeInTheDocument()
    await user.click(screen.getByRole('link', { name: 'Ver detalle de Bitcoin' }))
    const detailFavorite = await screen.findByRole('button', { name: /favorito: Bitcoin/i })
    expect(detailFavorite).toHaveAttribute('aria-pressed', 'true')
    await user.click(detailFavorite)
    expect(detailFavorite).toHaveAttribute('aria-pressed', 'false')
    await user.click(screen.getByRole('link', { name: 'Volver al listado' }))
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByRole('button', { name: /favorito: Bitcoin/i })).toHaveAttribute('aria-pressed', 'false')
  })
  it('muestra carga y luego resultados', async () => {
    let resolve!: (value: ReturnType<typeof quote>) => void
    vi.stubGlobal('fetch', vi.fn().mockReturnValue(new Promise<ReturnType<typeof quote>>((done) => { resolve = done })))
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(screen.getByText('Consultando criptomonedas...')).toBeInTheDocument()
    await act(async () => { resolve(quote()) })
    expect(await screen.findByText('Resultados encontrados: 3')).toBeInTheDocument()
  })
  it('muestra ausencia de resultados cuando la API devuelve un objeto vacío', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) }))
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText('No se encontraron criptomonedas.')).toBeInTheDocument()
  })
  it('muestra error y permite recuperar la consulta mediante reintento', async () => {
    const fetchMock = vi.fn().mockRejectedValueOnce(new Error('Sin conexión')).mockResolvedValueOnce(quote())
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    mount()
    await user.click(screen.getByRole('button', { name: 'Consultar' }))
    expect(await screen.findByText(/No se pudo realizar la consulta/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByText('Resultados encontrados: 3')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
  it('guarda únicamente los favoritos y restaura la selección almacenada', async () => {
    useFavoritesStore.getState().toggleFavorite('bitcoin')
    const raw = localStorage.getItem('pulso-abierto-favorites')
    expect(JSON.parse(raw!).state).toEqual({ favorites: ['bitcoin'] })
    useFavoritesStore.setState({ favorites: [] })
    localStorage.setItem('pulso-abierto-favorites', raw!)
    await useFavoritesStore.persist.rehydrate()
    mount()
    expect(screen.getByText('Favoritos seleccionados: 1')).toBeInTheDocument()
    act(() => useFavoritesStore.getState().toggleFavorite('bitcoin'))
    expect(screen.getByText('Favoritos seleccionados: 0')).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem('pulso-abierto-favorites')!).state).toEqual({ favorites: [] })
  })
})
